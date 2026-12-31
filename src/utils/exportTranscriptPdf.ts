import { jsPDF } from 'jspdf';
import { PRESENTATION_META, SLIDE_TRANSCRIPTS } from '../data/transcriptData';

export type TranscriptPdfMode = 'en' | 'fa' | 'both';

/* ============================================================================
   1. Native Vector A4 PDF for English (crisp, selectable text, lightweight)
   ============================================================================ */
function exportEnglishVectorPdf(): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = 210;
  const pageH = 297;
  const marginX = 18;
  const contentW = pageW - marginX * 2;
  let y = 20;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageH - 18) {
      doc.addPage();
      y = 20;
    }
  };

  // Document Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(PRESENTATION_META.paperTitle.en, contentW);
  doc.text(titleLines, marginX, y);
  y += titleLines.length * 7 + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const citeLines = doc.splitTextToSize(PRESENTATION_META.citation.en, contentW);
  doc.text(citeLines, marginX, y);
  y += citeLines.length * 4.5 + 1.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(2, 132, 199);
  doc.text(`Presentation Transcript (${SLIDE_TRANSCRIPTS.length} slides)  |  ${PRESENTATION_META.totalDuration.en}`, marginX, y);
  y += 5;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(marginX, y, pageW - marginX, y);
  y += 8;

  // Slide Sections
  for (const item of SLIDE_TRANSCRIPTS) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const scriptLines = doc.splitTextToSize(item.script.en, contentW);
    const cueLines = doc.splitTextToSize(`Presenter cue · ${item.demoCue.en}`, contentW - 6);
    const transLines = doc.splitTextToSize(`Discussion · ${item.transition.en}`, contentW);

    const estimatedBlock = 14 + cueLines.length * 4.4 + 6 + scriptLines.length * 4.8 + 4 + transLines.length * 4.4 + 9;
    ensureSpace(Math.min(estimatedBlock, 120));

    // Slide Header Row
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(2, 132, 199);
    const badge = `Slide ${String(item.slideNumber).padStart(2, '0')}`;
    doc.text(badge, marginX, y);

    doc.setTextColor(15, 23, 42);
    doc.text(`—  ${item.title.en}`, marginX + 18, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(`~${item.duration.en}`, pageW - marginX, y, { align: 'right' });
    y += 5.5;

    // Interactive Cue Box
    const cueBoxH = cueLines.length * 4.3 + 4;
    ensureSpace(cueBoxH + 10);
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(marginX, y - 1, contentW, cueBoxH, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.8);
    doc.setTextColor(51, 65, 85);
    doc.text(cueLines, marginX + 3, y + 3.2);
    y += cueBoxH + 4.5;

    // Spoken Script
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    for (const line of scriptLines) {
      ensureSpace(6);
      doc.text(line, marginX, y);
      y += 4.9;
    }
    y += 2;

    // Transition
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    for (const line of transLines) {
      ensureSpace(5);
      doc.text(line, marginX, y);
      y += 4.3;
    }

    y += 4;
    if (item.slideNumber < SLIDE_TRANSCRIPTS.length) {
      ensureSpace(4);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.line(marginX, y, pageW - marginX, y);
      y += 7;
    }
  }

  // Page numbers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text('Gong et al. (IEEE TSE 2021) — Presentation Transcript', marginX, pageH - 10);
    doc.text(`Page ${p} of ${totalPages}`, pageW - marginX, pageH - 10, { align: 'right' });
  }

  doc.save('dependency-network-transcript-en.pdf');
}

/* ============================================================================
   2. High-DPI Native HarfBuzz Canvas -> A4 PDF for Persian & Bilingual
      (Guarantees flawless Persian RTL letter joining, Vazirmatn shaping & BiDi)
   ============================================================================ */
interface PageCanvas {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

const A4_PX_W = 1240; // ~150 DPI crisp print quality
const A4_PX_H = 1754;
const PAD_X = 88;
const CONTENT_W = A4_PX_W - PAD_X * 2;
const TOP_Y = 84;
const BOTTOM_LIMIT = A4_PX_H - 96;

function createA4Canvas(): PageCanvas {
  const canvas = document.createElement('canvas');
  canvas.width = A4_PX_W;
  canvas.height = A4_PX_H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, A4_PX_W, A4_PX_H);
  return { canvas, ctx };
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function exportShapedCanvasPdf(mode: 'fa' | 'both'): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const pages: PageCanvas[] = [];
  let page = createA4Canvas();
  pages.push(page);
  let y = TOP_Y;

  const nextPage = () => {
    page = createA4Canvas();
    pages.push(page);
    y = TOP_Y;
  };

  const ensureSpace = (needed: number) => {
    if (y + needed > BOTTOM_LIMIT) {
      nextPage();
    }
  };

  const drawTextLines = (
    text: string,
    opts: {
      font: string;
      color: string;
      rtl: boolean;
      lineHeight: number;
      maxWidth?: number;
      insetX?: number;
    }
  ) => {
    const { ctx } = page;
    ctx.font = opts.font;
    const width = opts.maxWidth ?? CONTENT_W;
    const lines = wrapText(ctx, text, width);

    for (const line of lines) {
      ensureSpace(opts.lineHeight + 8);
      const curCtx = page.ctx;
      curCtx.font = opts.font;
      curCtx.fillStyle = opts.color;
      curCtx.direction = opts.rtl ? 'rtl' : 'ltr';
      curCtx.textAlign = opts.rtl ? 'right' : 'left';
      curCtx.textBaseline = 'top';
      const x = opts.rtl ? A4_PX_W - PAD_X - (opts.insetX ?? 0) : PAD_X + (opts.insetX ?? 0);
      curCtx.fillText(line, x, y);
      y += opts.lineHeight;
    }
  };

  // Document Cover Header
  if (mode === 'fa') {
    drawTextLines(PRESENTATION_META.paperTitle.fa, {
      font: '700 32px Vazirmatn, sans-serif',
      color: '#0F172A',
      rtl: true,
      lineHeight: 48,
    });
    y += 6;
    drawTextLines(PRESENTATION_META.citation.fa, {
      font: '400 18px Vazirmatn, sans-serif',
      color: '#475569',
      rtl: true,
      lineHeight: 28,
    });
    drawTextLines(`متن کامل ارائه (${SLIDE_TRANSCRIPTS.length.toLocaleString('fa-IR')} اسلاید)  ·  ${PRESENTATION_META.totalDuration.fa}`, {
      font: '600 18px Vazirmatn, sans-serif',
      color: '#0284C7',
      rtl: true,
      lineHeight: 30,
    });
  } else {
    drawTextLines(PRESENTATION_META.paperTitle.en, {
      font: '700 28px "Plus Jakarta Sans", sans-serif',
      color: '#0F172A',
      rtl: false,
      lineHeight: 38,
    });
    y += 4;
    drawTextLines(PRESENTATION_META.paperTitle.fa, {
      font: '700 26px Vazirmatn, sans-serif',
      color: '#0F172A',
      rtl: true,
      lineHeight: 40,
    });
    y += 4;
    drawTextLines(`${PRESENTATION_META.citation.en}  |  ${PRESENTATION_META.totalDuration.en}`, {
      font: '500 16px "Plus Jakarta Sans", sans-serif',
      color: '#0284C7',
      rtl: false,
      lineHeight: 24,
    });
  }

  y += 12;
  page.ctx.strokeStyle = '#CBD5E1';
  page.ctx.lineWidth = 2;
  page.ctx.beginPath();
  page.ctx.moveTo(PAD_X, y);
  page.ctx.lineTo(A4_PX_W - PAD_X, y);
  page.ctx.stroke();
  y += 28;

  // Render Each Slide Transcript
  for (const item of SLIDE_TRANSCRIPTS) {
    ensureSpace(mode === 'both' ? 690 : 420);

    // Slide Heading Bar
    const { ctx } = page;
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(PAD_X, y, CONTENT_W, 48);

    if (mode === 'fa') {
      ctx.font = '700 22px Vazirmatn, sans-serif';
      ctx.fillStyle = '#0284C7';
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`اسلاید ${item.slideNumber} — ${item.title.fa}`, A4_PX_W - PAD_X - 16, y + 25);

      ctx.font = '500 17px Vazirmatn, sans-serif';
      ctx.fillStyle = '#64748B';
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.fillText(`~${item.duration.fa}`, PAD_X + 16, y + 25);
    } else {
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#0284C7';
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Slide ${String(item.slideNumber).padStart(2, '0')} — ${item.title.en}`, PAD_X + 16, y + 25);

      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#64748B';
      ctx.textAlign = 'right';
      ctx.fillText(`~${item.duration.en}`, A4_PX_W - PAD_X - 16, y + 25);
    }
    y += 64;

    if (mode === 'both') {
      // English Section
      drawTextLines(`Presenter cue · ${item.demoCue.en}`, {
        font: '600 16px "Plus Jakarta Sans", sans-serif',
        color: '#0369A1',
        rtl: false,
        lineHeight: 24,
      });
      y += 4;
      drawTextLines(item.script.en, {
        font: '400 18px "Plus Jakarta Sans", sans-serif',
        color: '#1E293B',
        rtl: false,
        lineHeight: 28,
      });
      y += 6;
      drawTextLines(`Discussion · ${item.transition.en}`, {
        font: 'italic 16px "Plus Jakarta Sans", sans-serif',
        color: '#475569',
        rtl: false,
        lineHeight: 24,
      });
      y += 14;

      // Subtle Divider before Persian block
      ensureSpace(160);
      page.ctx.strokeStyle = '#E2E8F0';
      page.ctx.lineWidth = 1;
      page.ctx.beginPath();
      page.ctx.moveTo(PAD_X, y);
      page.ctx.lineTo(A4_PX_W - PAD_X, y);
      page.ctx.stroke();
      y += 14;

      drawTextLines(`اسلاید ${item.slideNumber}: ${item.title.fa}`, {
        font: '700 20px Vazirmatn, sans-serif',
        color: '#0F172A',
        rtl: true,
        lineHeight: 32,
      });
    }

    // Persian Section
    drawTextLines(`راهنمای ارائه · ${item.demoCue.fa}`, {
      font: '600 17px Vazirmatn, sans-serif',
      color: '#0369A1',
      rtl: true,
      lineHeight: 28,
    });
    y += 6;
    drawTextLines(item.script.fa, {
      font: '400 19px Vazirmatn, sans-serif',
      color: '#1E293B',
      rtl: true,
      lineHeight: 34,
    });
    y += 6;
    drawTextLines(`بحث · ${item.transition.fa}`, {
      font: '500 17px Vazirmatn, sans-serif',
      color: '#475569',
      rtl: true,
      lineHeight: 28,
    });
    y += 28;
  }

  // Stamp Footers & Build PDF
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const total = pages.length;

  pages.forEach((p, idx) => {
    const { ctx } = p;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(PAD_X, A4_PX_H - 68);
    ctx.lineTo(A4_PX_W - PAD_X, A4_PX_H - 68);
    ctx.stroke();

    ctx.font = '500 15px Vazirmatn, "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#94A3B8';
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Gong et al. (IEEE TSE 2021) — Presentation Transcript', PAD_X, A4_PX_H - 44);

    ctx.textAlign = 'right';
    ctx.fillText(
      mode === 'fa' ? `صفحه ${idx + 1} از ${total}` : `Page ${idx + 1} of ${total}`,
      A4_PX_W - PAD_X,
      A4_PX_H - 44
    );

    if (idx > 0) doc.addPage();
    const imgData = p.canvas.toDataURL('image/jpeg', 0.92);
    doc.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
  });

  const fileName =
    mode === 'fa'
      ? 'dependency-network-transcript-fa.pdf'
      : 'dependency-network-transcript-bilingual.pdf';
  doc.save(fileName);
}

export async function downloadTranscriptPdf(mode: TranscriptPdfMode): Promise<void> {
  if (mode === 'en') {
    exportEnglishVectorPdf();
  } else {
    await exportShapedCanvasPdf(mode);
  }
}

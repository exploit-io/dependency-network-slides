import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Loader2, X } from 'lucide-react';
import { Lang } from '../data/presentationData';
import { PRESENTATION_META, SLIDE_TRANSCRIPTS } from '../data/transcriptData';
import { downloadTranscriptPdf, TranscriptPdfMode } from '../utils/exportTranscriptPdf';

interface TranscriptModalProps {
  lang: Lang;
  onClose: () => void;
  onJumpToSlide: (slideIndex: number) => void;
}

export function TranscriptModal({ lang, onClose, onJumpToSlide }: TranscriptModalProps) {
  const isFa = lang === 'fa';
  const [pdfMode, setPdfMode] = useState<TranscriptPdfMode>(lang === 'fa' ? 'fa' : 'en');
  const [exporting, setExporting] = useState<boolean>(false);

  const handleExport = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await downloadTranscriptPdf(pdfMode);
    } finally {
      setExporting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {isFa ? 'متن کامل ارائه به تفکیک هر اسلاید (PDF)' : 'Slide-by-Slide Presentation Transcript (PDF)'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PRESENTATION_META.totalDuration[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Scope Selector */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
              {(
                [
                  { id: 'en', label: 'English' },
                  { id: 'fa', label: 'فارسی' },
                  { id: 'both', label: isFa ? 'دوزبانه' : 'Bilingual' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPdfMode(tab.id)}
                  className={`px-2.5 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    pdfMode === tab.id
                      ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Download PDF CTA */}
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-semibold hover:bg-sky-700 dark:hover:bg-sky-400 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {exporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
              <span>{isFa ? 'دانلود PDF' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label={isFa ? 'بستن' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Transcript Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {SLIDE_TRANSCRIPTS.map((item) => (
            <section
              key={item.slideNumber}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    onJumpToSlide(item.slideNumber - 1);
                    onClose();
                  }}
                  className="text-start font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-sky-700 dark:hover:text-sky-400 transition-colors cursor-pointer"
                >
                  <span className="font-mono-data text-sky-700 dark:text-sky-400">
                    {String(item.slideNumber).padStart(2, '0')}
                  </span>{' '}
                  · {pdfMode === 'fa' ? item.title.fa : item.title.en}
                </button>
                <span className="font-mono-data text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  ~{pdfMode === 'fa' ? item.duration.fa : item.duration.en}
                </span>
              </div>

              {(pdfMode === 'en' || pdfMode === 'both') && (
                <div dir="ltr" className="space-y-2 text-start">
                  <div className="text-xs text-sky-700 dark:text-sky-400 font-medium">
                    Interactive Cue: {item.demoCue.en}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{item.script.en}</p>
                  <div className="text-xs italic text-slate-500 dark:text-slate-400">
                    Transition: {item.transition.en}
                  </div>
                </div>
              )}

              {pdfMode === 'both' && <hr className="border-slate-200 dark:border-slate-800" />}

              {(pdfMode === 'fa' || pdfMode === 'both') && (
                <div dir="rtl" className="space-y-2 text-start font-[Vazirmatn,sans-serif]">
                  <div className="text-xs text-sky-700 dark:text-sky-400 font-medium">
                    راهنمای تعامل زنده: {item.demoCue.fa}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-loose">{item.script.fa}</p>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    گذار به اسلاید بعد: {item.transition.fa}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

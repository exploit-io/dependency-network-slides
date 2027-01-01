import { BilingualText, SLIDES_META } from './deck';

export interface SlideTranscript {
  slideNumber: number;
  duration: BilingualText;
  title: BilingualText;
  demoCue: BilingualText;
  script: BilingualText;
  transition: BilingualText;
}

const minutes = Math.round(SLIDES_META.reduce((sum, slide) => sum + slide.seconds, 0) / 60);

export const PRESENTATION_META = {
  paperTitle: {
    en: 'Revisiting the Impact of Dependency Network Metrics on Software Defect Prediction',
    fa: 'بازنگری تأثیر معیارهای شبکه وابستگی بر پیش‌بینی خطاهای نرم‌افزاری',
  },
  citation: {
    en: 'Lina Gong, Gopi Krishnan Rajbahadur, Ahmed E. Hassan, Shujuan Jiang — IEEE Transactions on Software Engineering (2021), DOI: 10.1109/TSE.2021.3131950',
    fa: 'لینا گونگ، گوپی کریشنان راجبهادر، احمد ای. حسن، شوجوان جیانگ — نشریه IEEE TSE (۲۰۲۱)',
  },
  totalDuration: {
    en: `About ${minutes} minutes`,
    fa: `حدود ${minutes.toLocaleString('fa')} دقیقه`,
  },
};

export const SLIDE_TRANSCRIPTS: SlideTranscript[] = SLIDES_META.map(slide => {
  const duration = `${Math.floor(slide.seconds / 60)}:${String(slide.seconds % 60).padStart(2, '0')}`;
  return {
    slideNumber: slide.id,
    title: slide.title,
    duration: { en: duration, fa: duration.replace(/\d/g, digit => Number(digit).toLocaleString('fa')) },
    demoCue: slide.demoCue,
    script: slide.speakerNotes,
    transition: slide.transition,
  };
});

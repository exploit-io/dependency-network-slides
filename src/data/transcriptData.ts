import { BilingualText, SLIDES_META } from './deck';

export interface SlideTranscript {
  slideNumber: number;
  duration: BilingualText;
  title: BilingualText;
  demoCue: BilingualText;
  script: BilingualText;
  transition: BilingualText;
}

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
    en: 'About 7 minutes',
    fa: 'حدود ۷ دقیقه',
  },
};

const prompts = [
  {
    duration: { en: '0:20', fa: '۰:۲۰' },
    demoCue: { en: 'Point to Orders in the diagram.', fa: 'فایل Orders را در شکل نشان دهید.' },
    transition: { en: 'What does the diagram add to the code?', fa: 'نمودار چه اطلاعاتی به کد اضافه می‌کند؟' },
  },
  {
    duration: { en: '0:40', fa: '۰:۴۰' },
    demoCue: { en: 'Select each view and follow the highlighted calls.', fa: 'هر دید را انتخاب کنید و فراخوانی‌های مشخص‌شده را دنبال کنید.' },
    transition: { en: 'How many links connect the neighbors?', fa: 'چند یال بین همسایه‌ها وجود دارد؟' },
  },
  {
    duration: { en: '0:50', fa: '۰:۵۰' },
    demoCue: { en: 'Add the call from Web to Billing and compare the density.', fa: 'فراخوانی مستقیم Billing از Web را اضافه کنید و چگالی را مقایسه کنید.' },
    transition: { en: 'Can a file lose influence while keeping the same neighbors?', fa: 'آیا نقش یک فایل بدون تغییر همسایه‌هایش تغییر می‌کند؟' },
  },
  {
    duration: { en: '1:00', fa: '۱:۰۰' },
    demoCue: { en: 'Trace the shortest route from Web to Bank before and after the shortcut.', fa: 'کوتاه‌ترین مسیر Web به Bank را قبل و بعد از میان‌بُر دنبال کنید.' },
    transition: { en: 'How do we turn these measurements into model inputs?', fa: 'چگونه این اندازه‌ها را به ورودی مدل تبدیل کنیم؟' },
  },
  {
    duration: { en: '1:00', fa: '۱:۰۰' },
    demoCue: { en: 'Compare the 64 network metrics with the full set of 118.', fa: '۶۴ معیار شبکه را با مجموعهٔ کامل ۱۱۸ معیاری مقایسه کنید.' },
    transition: { en: 'What should the model predict?', fa: 'مدل باید چه چیزی را پیش‌بینی کند؟' },
  },
  {
    duration: { en: '0:30', fa: '۰:۳۰' },
    demoCue: { en: 'Compare the two file sizes.', fa: 'اندازهٔ دو فایل را مقایسه کنید.' },
    transition: { en: 'Now change where the model learns from.', fa: 'حالا منبع داده‌های آموزش را تغییر دهیم.' },
  },
  {
    duration: { en: '0:35', fa: '۰:۳۵' },
    demoCue: { en: 'Keep the target release fixed as you read down the rows.', fa: 'هنگام خواندن ردیف‌ها به ثابت بودن نسخهٔ آزمون توجه کنید.' },
    transition: { en: 'When did dependencies improve the predictions?', fa: 'وابستگی‌ها در چه شرایطی پیش‌بینی را بهتر کردند؟' },
  },
  {
    duration: { en: '0:40', fa: '۰:۴۰' },
    demoCue: { en: 'Count the five highlighted cells in Table 8.', fa: 'پنج خانهٔ رنگی در خلاصهٔ جدول ۸ را بشمارید.' },
    transition: { en: 'Look more closely at review priority.', fa: 'اولویت بازبینی را دقیق‌تر بررسی کنیم.' },
  },
  {
    duration: { en: '0:45', fa: '۰:۴۵' },
    demoCue: { en: 'Select another project, then compare CE and ER.', fa: 'حالت پروژه‌ای دیگر را انتخاب و شاخص‌های CE و ER را مقایسه کنید.' },
    transition: { en: 'How would we test this on our own project?', fa: 'این روش را در پروژهٔ خودمان چطور بیازماییم؟' },
  },
  {
    duration: { en: '0:30', fa: '۰:۳۰' },
    demoCue: { en: 'Revisit the limits of the study.', fa: 'محدودیت‌های پژوهش را مرور کنید.' },
    transition: { en: 'Which task matters most to your team?', fa: 'کدام هدف برای تیم شما مهم‌تر است؟' },
  },
];

export const SLIDE_TRANSCRIPTS: SlideTranscript[] = SLIDES_META.map((slide, index) => ({
  ...prompts[index],
  slideNumber: slide.id,
  title: slide.title,
  script: slide.speakerNotes,
}));

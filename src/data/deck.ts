export type Lang = 'en' | 'fa';

export interface BilingualText {
  en: string;
  fa: string;
}

export interface SlideMeta {
  id: number;
  section: 'overview' | 'method' | 'results' | 'insights';
  title: BilingualText;
  shortTitle: BilingualText;
  speakerNotes: BilingualText;
}

export const UI_STRINGS = {
  brand: {
    en: 'Software defect prediction',
    fa: 'پیش‌بینی خطای نرم‌افزار',
  },
  sections: {
    overview: { en: 'Context', fa: 'مقدمه' },
    method: { en: 'Study design', fa: 'روش پژوهش' },
    results: { en: 'Findings', fa: 'نتایج' },
    insights: { en: 'Takeaways', fa: 'جمع‌بندی' },
  },
  controls: {
    prev: { en: 'Previous', fa: 'قبلی' },
    next: { en: 'Next', fa: 'بعدی' },
    notes: { en: 'Speaker Notes', fa: 'یادداشت ارائه' },
    overview: { en: 'All Slides', fa: 'فهرست اسلایدها' },
    fullscreen: { en: 'Fullscreen', fa: 'تمام‌صفحه' },
    exitFullscreen: { en: 'Exit Fullscreen', fa: 'خروج از تمام‌صفحه' },
    lightMode: { en: 'Light', fa: 'روشن' },
    darkMode: { en: 'Dark', fa: 'تیره' },
    slideOf: { en: 'of', fa: 'از' },
    close: { en: 'Close', fa: 'بستن' },
    downloadZip: { en: 'Code + Docker (.zip)', fa: 'کد و داکر (.zip)' },
    downloading: { en: 'Zipping...', fa: 'در حال ساخت...' },
    transcriptPdf: { en: 'Transcript (.pdf)', fa: 'متن ارائه (.pdf)' },
    downloadError: {
      en: 'Download is only available when running the backend server.',
      fa: 'دانلود مستقیم فقط هنگام اجرا با سرور فعال است.',
    },
    shortcuts: {
      en: 'Keys: ←/→ navigate · L language · N notes · T transcript PDF · O overview',
      fa: 'کلیدها: ←/→ جابه‌جایی · L زبان · N یادداشت · T متن PDF · O نمای کلی',
    },
  },
};


export const SLIDES_META: SlideMeta[] = [
  {
    id: 1, section: 'overview',
    shortTitle: { en: 'Research question', fa: 'پرسش پژوهش' },
    title: {
      en: 'Can dependencies help predict software defects?',
      fa: 'آیا وابستگی بین فایل‌ها به پیش‌بینی خطا کمک می‌کند؟',
    },
    speakerNotes: {
      en: 'Gong and colleagues compared models using code metrics alone with models using dependency metrics alone or alongside code. The clearest pattern was in deciding which files to inspect first under a limited review budget.',
      fa: 'گونگ و همکارانش مدل‌هایی را که فقط از معیارهای کد استفاده می‌کردند با مدل‌های مبتنی بر شبکه و مدل‌های ترکیبی مقایسه کردند. روشن‌ترین نتیجه به انتخاب فایل‌ها برای بازبینی با بودجهٔ محدود مربوط بود.',
    },
  },
  {
    id: 2, section: 'overview',
    shortTitle: { en: 'Code and network metrics', fa: 'معیارهای کد و شبکه' },
    title: {
      en: 'What can we learn about one file?',
      fa: 'از یک فایل چه می‌توان فهمید؟',
    },
    speakerNotes: {
      en: 'Each node represents a file. The study used both calls and data dependencies. This example shows calls only. The authors measured 54 code properties and 64 network properties, split into 40 local (ego) and 24 global metrics. A central position alone does not tell us whether a file has defects.',
      fa: 'هر گره یک فایل است. مقاله هم فراخوانی و هم وابستگی داده را بررسی کرد. این مثال فقط فراخوانی‌ها را نشان می‌دهد. پژوهشگران ۵۴ معیار کد و ۶۴ معیار شبکه شامل ۴۰ معیار محلی و ۲۴ معیار سراسری را سنجیدند. موقعیت مرکزی فایل به‌تنهایی نشانهٔ وجود خطا نیست.',
    },
  },
  {
    id: 3, section: 'method',
    shortTitle: { en: 'Prediction tasks', fa: 'هدف‌های پیش‌بینی' },
    title: {
      en: 'Three questions a reviewer might ask',
      fa: 'سه پرسش هنگام بازبینی کد',
    },
    speakerNotes: {
      en: 'Classification asks whether a file has a defect. Counting predicts how many defects it has. Review priority also considers effort. Imagine two files with the same chance of a defect. Reviewing the shorter one first takes fewer lines for the same chance of finding a problem. The file sizes here are illustrative.',
      fa: 'در دسته‌بندی می‌پرسیم آیا فایل خطا دارد و در شمارش، تعداد خطاها را پیش‌بینی می‌کنیم. برای اولویت‌بندی، هزینهٔ بازبینی هم مهم است. اگر احتمال خطا یکسان باشد، با انتخاب فایل کوتاه‌تر می‌توان با خواندن خطوط کمتری همان شانس کشف خطا را داشت. اندازهٔ فایل‌ها فرضی است.',
    },
  },
  {
    id: 4, section: 'method',
    shortTitle: { en: 'Training data', fa: 'داده‌های آموزش' },
    title: {
      en: 'Where did the training data come from?',
      fa: 'مدل با چه داده‌هایی آموزش دید؟',
    },
    speakerNotes: {
      en: 'The authors tested all three tasks in each setting, giving nine comparisons. They trained on a sample from the same release, on all earlier studied releases of that project, or on the latest studied release of another project. They repeated sampling 100 times. The first release has no predecessor, so only 21 releases qualify for cross-version tests.',
      fa: 'پژوهشگران هر سه هدف را در سه حالت آزمودند و به ۹ مقایسه رسیدند. آموزش با نمونه‌ای از همان نسخه، همهٔ نسخه‌های پیشینِ بررسی‌شده از همان پروژه یا آخرین نسخهٔ بررسی‌شده از پروژه‌ای دیگر انجام شد. نمونه‌گیری ۱۰۰ بار تکرار شد. با کنار گذاشتن اولین نسخهٔ هر پروژه، ۲۱ نسخه برای آزمون بین‌نسخه‌ای باقی ماند.',
    },
  },
  {
    id: 5, section: 'results',
    shortTitle: { en: 'Main finding', fa: 'نتیجهٔ اصلی' },
    title: {
      en: 'Network metrics helped in 5 of 9 comparisons',
      fa: 'معیارهای شبکه در ۵ مورد از ۹ مقایسه مفید بودند',
    },
    speakerNotes: {
      en: 'Read the last column first. Network metrics helped rank files for review in all three settings. Across releases, both local metrics and a filtered mix of code and network metrics helped. For classification and counting, combining code and network metrics helped within the same release. Across releases and projects, code alone remained competitive overall. Individual measures sometimes favored other models, and some gains were small.',
      fa: 'ابتدا ستون اولویت بازبینی را ببینید. معیارهای شبکه در هر سه حالت به رتبه‌بندی فایل‌ها کمک کردند. بین نسخه‌ها، هم معیارهای محلی و هم ترکیب گزینشی معیارهای کد و شبکه مفید بودند. برای دسته‌بندی و شمارش، ترکیب کد و شبکه در همان نسخه بهتر بود. بین نسخه‌ها و پروژه‌ها، معیارهای کد به‌تنهایی در مجموع رقابتی بودند. در برخی شاخص‌ها مدل‌های دیگر بهتر بودند و گاهی بهبود اندک بود.',
    },
  },
  {
    id: 6, section: 'results',
    shortTitle: { en: 'Review priority', fa: 'اولویت بازبینی' },
    title: {
      en: 'Which network view helped most often?',
      fa: 'کدام دید شبکه بیشتر به رتبه‌بندی کمک کرد؟',
    },
    speakerNotes: {
      en: 'Cost-effectiveness rewards finding more defects after reading fewer lines. Each bar counts datasets where a network model beat code alone on this measure with a statistically significant effect of at least medium size. Both views together led within a release, local metrics across releases and global metrics across projects. The same dataset can count toward several bars.',
      fa: 'در سنجش کارایی بازبینی، کشف خطاهای بیشتر با خواندن خطوط کمتر امتیاز بالاتری دارد. هر میله تعداد مجموعه‌داده‌هایی را نشان می‌دهد که مدل شبکه در آن‌ها با اختلاف معنادار و اندازهٔ اثر دست‌کم متوسط از مدل کد بهتر بود. در همان نسخه هر دو دید با هم، بین نسخه‌ها دید محلی و بین پروژه‌ها دید سراسری بیشترین موارد بهبود را داشتند. یک مجموعه‌داده می‌تواند در چند میله شمرده شود.',
    },
  },
  {
    id: 7, section: 'insights',
    shortTitle: { en: 'Practical takeaway', fa: 'پیشنهاد عملی' },
    title: {
      en: 'How should a team use these results?',
      fa: 'چطور از این نتایج استفاده کنیم؟',
    },
    speakerNotes: {
      en: 'Start with a code-only model. Test local and global metrics separately, together and alongside code. Compare on held-out files using the task you care about. The study covered nine open-source Java projects and approximated effort with lines of code. Real review time and other projects may give different results.',
      fa: 'ابتدا مدلی با معیارهای کد بسازید. معیارهای محلی و سراسری را جداگانه، با هم و در کنار معیارهای کد امتحان کنید. مدل‌ها را برای هدف خود روی فایل‌هایی بسنجید که در آموزش ندیده‌اند. پژوهش فقط ۹ پروژهٔ متن‌باز جاوا را بررسی کرد و هزینه را با تعداد خطوط کد تخمین زد. نتیجه برای زمان واقعی بازبینی یا پروژه‌های دیگر ممکن است متفاوت باشد.',
    },
  },
];

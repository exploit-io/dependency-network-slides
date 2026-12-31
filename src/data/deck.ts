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
    overview: { en: 'Dependency networks', fa: 'شبکه‌های وابستگی' },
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
    shortTitle: { en: 'Directed graph', fa: 'گراف جهت‌دار' },
    title: {
      en: 'How does source code become a graph?',
      fa: 'چگونه از کد، گراف می‌سازیم؟',
    },
    speakerNotes: {
      en: 'For each release, the authors used Understand to extract file dependencies and UCINET to calculate network metrics. In a graph G = (V, E), V is the set of files and E is the set of dependencies. In this call-only example, an edge starts at the caller. Repeated calls between the same two files in the same direction count once. The study also included data dependencies.',
      fa: 'پژوهشگران برای هر نسخه با ابزار Understand وابستگی فایل‌ها را استخراج کردند و با UCINET معیارهای شبکه را محاسبه کردند. در گراف G، مجموعهٔ V فایل‌ها و مجموعهٔ E وابستگی‌هاست. در مثال ما یال از فایل فراخوان شروع می‌شود و فراخوانی‌های تکراری در یک جهت فقط یک یال می‌سازند. در پژوهش وابستگی داده هم در نظر گرفته شد.',
    },
  },
  {
    id: 3, section: 'overview',
    shortTitle: { en: 'Ego network', fa: 'شبکهٔ خودمحور' },
    title: {
      en: 'How connected are the neighbors of Orders?',
      fa: 'همسایه‌های Orders چقدر به هم متصل‌اند؟',
    },
    speakerNotes: {
      en: 'Web and App call Orders, giving it in-degree two. Orders calls Billing and Stock, giving it out-degree two. The paper examines incoming, outgoing and combined neighborhoods. For this example, take all four neighbors and keep edge directions. Each can call three others. The direct Web call to Billing fills one of twelve possible links, raising neighbor density from zero to 8.3%. The degrees of Orders stay fixed.',
      fa: 'دو فایل Web و App فایل Orders را فراخوانی می‌کنند، پس درجهٔ ورودی آن دو است. Orders نیز Billing و Stock را فراخوانی می‌کند، پس درجهٔ خروجی آن دو است. مقاله همسایگی ورودی، خروجی و ترکیب هر دو را بررسی کرد. در این مثال هر چهار همسایه را با حفظ جهت یال‌ها در نظر می‌گیریم. با فراخوانی مستقیم Billing از Web، یکی از ۱۲ یال ممکن ایجاد می‌شود. چگالی از صفر به ۸٫۳ درصد می‌رسد و درجه‌های Orders تغییر نمی‌کنند.',
    },
  },
  {
    id: 4, section: 'overview',
    shortTitle: { en: 'Betweenness centrality', fa: 'مرکزیت بینابینی' },
    title: {
      en: 'One shortcut changes betweenness',
      fa: 'یک میان‌بُر چگونه بینابینی را تغییر می‌دهد؟',
    },
    speakerNotes: {
      en: 'For each reachable ordered pair excluding Orders, divide the number of shortest paths through Orders by the total number of shortest paths for that pair. Sum these fractions without normalization. Here each reachable pair has one shortest path. Two sources times four targets gives eight. The shortcut removes two contributions. This illustrates brokerage across a gap between neighbors. High betweenness alone does not establish that a file is defective.',
      fa: 'برای هر جفت مرتب که بینشان مسیر هست و هیچ‌کدام Orders نیستند، تعداد کوتاه‌ترین مسیرهای عبوری از Orders را بر کل کوتاه‌ترین مسیرهای آن جفت تقسیم می‌کنیم. جمع این سهم‌ها بینابینی خام است. در مثال ما برای هر جفتِ قابل دسترس فقط یک کوتاه‌ترین مسیر داریم. دو مبدأ و چهار مقصد، هشت سهم می‌سازند. میان‌بُر دو سهم را حذف می‌کند. این مثال نقش واسطه‌ای گره را نشان می‌دهد. بینابینی بالا به‌تنهایی دلیل وجود خطا نیست.',
    },
  },
  {
    id: 5, section: 'method',
    shortTitle: { en: 'Six metric families', fa: 'شش گروه معیار' },
    title: {
      en: 'Which metrics went into each model?',
      fa: 'ورودی هر مدل چه معیارهایی بود؟',
    },
    speakerNotes: {
      en: 'Each file becomes one row of model inputs. The 40 ego metrics include two-step reach, which describes access within two links. The 24 global metrics include closeness, based on shortest-path distances, and measures of structural holes, gaps between otherwise disconnected contacts. Table 2 groups both sets as social network analysis (SNA) metrics. SM adds all code metrics. COM filters redundant predictors using VIF = 1 / (1 - R²), where the other metrics predict each feature. The 17 common metrics apply across projects. The retained set can vary within projects.',
      fa: 'هر فایل یک ردیف از ورودی مدل است. از ۴۰ معیار محلی، دسترسی دوگامی نشان می‌دهد در حداکثر دو گام به چه گره‌هایی می‌رسیم. از ۲۴ معیار سراسری، نزدیکی به فاصلهٔ کوتاه‌ترین مسیرها مربوط است. معیارهای حفرهٔ ساختاری شکاف بین همسایه‌های نامتصل را می‌سنجند. در جدول ۲، ترکیب دو گروه را معیارهای تحلیل شبکهٔ اجتماعی یا SNA نامیده‌اند. با افزودن معیارهای کد، SM به دست می‌آید. برای COM، هر ویژگی را با بقیه پیش‌بینی می‌کنند و با ضریب تورم واریانس ویژگی‌های هم‌خط را کنار می‌گذارند. ۱۷ معیار بین همهٔ پروژه‌ها مشترک بود. تعداد معیارهای باقی‌مانده درون هر پروژه می‌تواند متفاوت باشد.',
    },
  },
  {
    id: 6, section: 'method',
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
    id: 7, section: 'method',
    shortTitle: { en: 'Training data', fa: 'داده‌های آموزش' },
    title: {
      en: 'Where did the training data come from?',
      fa: 'مدل با چه داده‌هایی آموزش دید؟',
    },
    speakerNotes: {
      en: 'The authors tested all three tasks in each setting, giving nine comparisons. They trained on a sample from the same release, on all earlier studied releases of that project, or on the latest studied release of another project. They used 100 bootstrap samples. Random forests handled same-release and cross-version tests. Across projects, they log-transformed features and used Bayesian ridge for counts and Gaussian naive Bayes for classification and ranking. The first release has no predecessor, so only 21 releases qualify for cross-version tests.',
      fa: 'پژوهشگران هر سه هدف را در سه حالت آزمودند و به ۹ مقایسه رسیدند. آموزش با نمونه‌ای از همان نسخه، همهٔ نسخه‌های پیشینِ بررسی‌شده از همان پروژه یا آخرین نسخهٔ بررسی‌شده از پروژه‌ای دیگر انجام شد. نمونه‌گیری بوت‌استرپ ۱۰۰ بار تکرار شد. درون پروژه از جنگل تصادفی استفاده کردند. بین پروژه‌ها پس از تبدیل لگاریتمی، برای شمارش از رگرسیون ریج بیزی و برای دسته‌بندی و رتبه‌بندی از بیز سادهٔ گاوسی استفاده کردند. با کنار گذاشتن اولین نسخهٔ هر پروژه، ۲۱ نسخه برای آزمون بین‌نسخه‌ای باقی ماند.',
    },
  },
  {
    id: 8, section: 'results',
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
    id: 9, section: 'results',
    shortTitle: { en: 'Review priority', fa: 'اولویت بازبینی' },
    title: {
      en: 'Which network view helped most often?',
      fa: 'کدام دید شبکه بیشتر به رتبه‌بندی کمک کرد؟',
    },
    speakerNotes: {
      en: 'CE compares the area under the defect discovery curve with random and optimal rankings. ER measures the relative reduction in lines inspected at equal recall. Bars count datasets with a corrected Wilcoxon p-value below 0.05 and an absolute Cliff’s delta of at least 0.33. Across projects, global metrics beat code alone on 10 of 30 datasets for CE and 16 for ER. Counts can overlap across bars. Table 8 also uses overall ranks, so the longest bar alone does not determine the preferred model.',
      fa: 'در شاخص CE مساحت زیر منحنی کشف خطا با رتبه‌بندی تصادفی و بهینه مقایسه می‌شود. شاخص ER کاهش نسبی خطوط خوانده‌شده برای کشف نسبت یکسانی از خطاها را می‌سنجد. میله‌ها مواردی را می‌شمارند که مقدار احتمال اصلاح‌شدهٔ آزمون ویلکاکسون کمتر از ۰٫۰۵ و قدر مطلق دلتای کلیف دست‌کم ۰٫۳۳ بوده است. بین پروژه‌ها، معیارهای سراسری در ۱۰ مجموعه از ۳۰ مجموعه برای CE و در ۱۶ مجموعه برای ER بهتر از کد بودند. یک مجموعه می‌تواند در چند میله شمرده شود. در جدول ۸ رتبهٔ کلی هم لحاظ شده است.',
    },
  },
  {
    id: 10, section: 'insights',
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

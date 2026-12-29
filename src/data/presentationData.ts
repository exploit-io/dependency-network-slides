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
    en: 'Dependency Networks · SDP',
    fa: 'شبکه‌های وابستگی · پیش‌بینی خطا',
  },
  sections: {
    overview: { en: 'Context', fa: 'مقدمه' },
    method: { en: 'Networks & Design', fa: 'شبکه و روش' },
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
    id: 1,
    section: 'overview',
    title: {
      en: 'Revisiting the Impact of Dependency Network Metrics on Software Defect Prediction',
      fa: 'بازنگری تأثیر معیارهای شبکه وابستگی بر پیش‌بینی خطاهای نرم‌افزاری',
    },
    shortTitle: { en: 'Title & Core Idea', fa: 'عنوان و ایده اصلی' },
    speakerNotes: {
      en: 'Open by framing a software codebase as a living complex network: files are nodes, calls and data references are directed edges. Gong et al. (IEEE TSE 2021) resolve a decade-long debate over whether Social Network Analysis (SNA) metrics outperform traditional static code metrics.',
      fa: 'ارائه را با این دیدگاه آغاز کنید که هر نرم‌افزار یک شبکه پیچیده است: ماژول‌ها گره‌ها و وابستگی‌های فراخوانی و داده، یال‌های جهت‌دار هستند. گونگ و همکاران (IEEE TSE 2021) به یک دهه اختلاف‌نظر درباره برتری معیارهای تحلیل شبکه اجتماعی (SNA) نسبت به معیارهای سنتی کد پاسخ می‌دهند.',
    },
  },
  {
    id: 2,
    section: 'overview',
    title: {
      en: 'The Debate & Why Complex Networks Matter',
      fa: 'اختلاف‌نظر پژوهشی و ضرورت شبکه‌های پیچیده',
    },
    shortTitle: { en: 'Motivation & Gaps', fa: 'انگیزه و خلأها' },
    speakerNotes: {
      en: 'Explain why we cannot always rely on git/process history (startups, privacy, high collection cost). When only source code exists, dependency graphs are the only extra signal. Highlight the 3 conflicting literature camps from Table 1 and the 4 research gaps.',
      fa: 'توضیح دهید چرا همیشه تاریخچه تغییرات (Process Metrics) در دسترس نیست (استارتاپ‌ها، محرمانگی، هزینه جمع‌آوری). وقتی فقط کد منبع داریم، گراف وابستگی تنها منبع اطلاعاتی اضافه است. سه اردوگاه متضاد در جدول ۱ و چهار خلأ پژوهشی را برجسته کنید.',
    },
  },
  {
    id: 3,
    section: 'method',
    title: {
      en: 'Anatomy of Software Dependency Networks',
      fa: 'کالبدشکافی شبکه‌های وابستگی نرم‌افزار',
    },
    shortTitle: { en: 'EN vs GN Sandbox', fa: 'آزمایشگاه EN و GN' },
    speakerNotes: {
      en: 'Click a node in the live graph and switch between Code, Ego Network (EN), and Global Network (GN). Emphasize that EN captures local neighborhood (In/Out/Undirected, 40 metrics) while GN captures whole-system centrality & structural holes (24 metrics). Also note VIF < 10 filtering for COM metrics.',
      fa: 'روی یک گره در گراف زنده کلیک کنید و بین نمای کد، شبکه خودمحور (EN) و شبکه سراسری (GN) جابه‌جا شوید. تأکید کنید EN همسایگی محلی (۴۰ معیار) و GN مرکزیت و حفره‌های ساختاری کل سیستم (۲۴ معیار) را می‌سنجد. همچنین به فیلتر هم‌خطی VIF < 10 برای COM اشاره کنید.',
    },
  },
  {
    id: 4,
    section: 'method',
    title: {
      en: 'Empirical Scale: 9 Projects, 30 Versions & 3×3 Matrix',
      fa: 'مقیاس تجربی: ۹ پروژه، ۳۰ نسخه و ماتریس ۳×۳',
    },
    shortTitle: { en: 'Data & Study Design', fa: 'داده و طراحی آزمایش' },
    speakerNotes: {
      en: 'Walk through the diversity of the 9 Java open-source systems (559 to 8,714 modules; up to 56,523 dependency edges in Camel). Show the 6-step pipeline: Understand + Ucinet extraction, 100× out-of-sample bootstrap, Random Forest vs Log+Naive Bayes, and Friedman-Nemenyi + Cliff’s Delta.',
      fa: 'تنوع ۹ پروژه متن‌باز جاوا را نشان دهید (از ۵۵۹ تا ۸٬۷۱۴ ماژول و تا ۵۶٬۵۲۳ یال وابستگی در Camel). سپس پایپ‌لاین ۶ مرحله‌ای شامل استخراج با Understand و Ucinet، بوت‌استرپ ۱۰۰باره، مدل‌های Random Forest و Log+Naive Bayes و آزمون‌های آماری را توضیح دهید.',
    },
  },
  {
    id: 5,
    section: 'results',
    title: {
      en: 'RQ1: Within-Project Dominance & Information Gain',
      fa: 'پرسش اول: برتری درون‌پروژه‌ای و ارزش اطلاعاتی شبکه',
    },
    shortTitle: { en: 'RQ1: Within-Project', fa: 'نتایج درون‌پروژه‌ای' },
    speakerNotes: {
      en: 'In Within-Project SDP, combining Code + SNA (SM & COM) wins Defect-Count and Defect-Classification, while pure SNA crushes Code in Effort-Aware (21/30 datasets!). Use the PCA chart (Table 5) to explain why: SM needs 38 components for 95% variance vs 22 for Code—proving complementary network information.',
      fa: 'در زمینه درون‌پروژه‌ای، ترکیب کد و شبکه (SM و COM) در شمارش و دسته‌بندی خطا برتر است، اما در سناریوی آگاه از تلاش، معیارهای خالص SNA در ۲۱ از ۳۰ مجموعه داده بر کد پیروز می‌شوند. نمودار PCA (جدول ۵) دلیل را نشان می‌دهد: شبکه اطلاعات مکمل واقعی اضافه می‌کند.',
    },
  },
  {
    id: 6,
    section: 'results',
    title: {
      en: 'RQ2: Cross-Version Prediction & The Stasis Trap',
      fa: 'پرسش دوم: پیش‌بینی بین‌نسخه‌ای و تله ایستایی (Stasis)',
    },
    shortTitle: { en: 'RQ2: Cross-Version', fa: 'نتایج بین‌نسخه‌ای' },
    speakerNotes: {
      en: 'Toggle from "All Modules" to "Changed-Status Modules". At first glance, Code wins Cross-Version Defect-Count—only because 50–87.6% of modules never change defect status and Code has 0.97 stasis! On modules whose defect status actually flips, GN & EN outperform Code on up to 21/21 datasets.',
      fa: 'نمایش را از «همه ماژول‌ها» به «ماژول‌های تغییریافته» تغییر دهید. در نگاه اول کد در شمارش خطا برتر است، اما فقط به دلیل اینکه ۵۰ تا ۸۷.۶٪ ماژول‌ها تغییر وضعیت نمی‌دهند و ایستایی کد ۰.۹۷ است! روی ماژول‌هایی که وضعیت خطایشان تغییر کرده، GN و EN تا ۲۱ از ۲۱ مجموعه داده پیروزند.',
    },
  },
  {
    id: 7,
    section: 'results',
    title: {
      en: 'RQ3: Cross-Project Transfer & Breaking the Ceiling',
      fa: 'پرسش سوم: تعمیم بین‌پروژه‌ای و شکستن اثر سقف',
    },
    shortTitle: { en: 'RQ3: Cross-Project', fa: 'نتایج بین‌پروژه‌ای' },
    speakerNotes: {
      en: 'Across completely different codebases, local code metrics hit a "ceiling effect". While Code leads Defect-Count, Global Network (GN) metrics transfer architectural risk across projects—winning Effort-Aware (ER 16/30, CE 10/30) and excelling on Brier score (24/30) and Precision (19/30).',
      fa: 'در انتقال مدل بین پروژه‌های کاملاً متفاوت، معیارهای کد به «اثر سقف» می‌رسند. با اینکه کد در شمارش خطا بهتر است، معیارهای شبکه سراسری (GN) نقش ساختاری کلان را منتقل کرده و در سناریوی آگاه از تلاش و همچنین امتیاز Brier (۲۴/۳۰) و Precision (۱۹/۳۰) پیشتازند.',
    },
  },
  {
    id: 8,
    section: 'insights',
    title: {
      en: 'Master Scorecard & Simpson’s Paradox in Networks',
      fa: 'جدول نهایی و پارادوکس سیمپسون در شبکه‌های نرم‌افزاری',
    },
    shortTitle: { en: 'Table 8 & Paradox', fa: 'جدول ۸ و پارادوکس' },
    speakerNotes: {
      en: 'This is the crowning complex-networks insight! Click cells in Table 8 (SNA helps in 5/9 scenarios). Then demonstrate Simpson’s Paradox: when prior papers lumped local EN and global GN into a single SNA bag (or used only 5–12 metrics), opposing local/global signals masked each other.',
      fa: 'این مهم‌ترین بینش شبکه‌های پیچیده در مقاله است! روی خانه‌های جدول ۸ کلیک کنید (بهبود در ۵ از ۹ سناریو). سپس پارادوکس سیمپسون را نشان دهید: ادغام کورکورانه EN محلی و GN سراسری (یا استفاده از فقط ۵ تا ۱۲ معیار) باعث تضعیف سیگنال هر دو در پژوهش‌های قبلی شده بود.',
    },
  },
  {
    id: 9,
    section: 'insights',
    title: {
      en: 'Actionable Implications & Threats to Validity',
      fa: 'کاربردهای عملی و تهدیدهای اعتبار پژوهش',
    },
    shortTitle: { en: 'Implications & Limits', fa: 'کاربردها و محدودیت‌ها' },
    speakerNotes: {
      en: 'Summarize the two key recommendations for practitioners (include SNA given low extraction cost; separate EN and GN + filter collinearity) and transparently discuss Construct, External, and Internal validity—noting that LOC correlation with defects is only 0.30.',
      fa: 'دو توصیه کلیدی برای پژوهشگران و مهندسان را خلاصه کنید (افزودن SNA با هزینه استخراج پایین؛ تفکیک EN و GN و حذف هم‌خطی) و تهدیدهای اعتبار سازه، بیرونی و درونی را شفاف بیان کنید (از جمله همبستگی پایین ۰.۳۰ بین اندازه کد و خطا).',
    },
  },
  {
    id: 10,
    section: 'insights',
    title: {
      en: 'Key Takeaways & Class Discussion',
      fa: 'جمع‌بندی نهایی و پرسش‌های بحث کلاسی',
    },
    shortTitle: { en: 'Conclusions & Q&A', fa: 'جمع‌بندی و بحث' },
    speakerNotes: {
      en: 'Close with the 4 crisp network takeaways, citation & open-science GitHub replication package, and open the floor using the 3 interactive class discussion questions.',
      fa: 'ارائه را با ۴ پیام کلیدی مبتنی بر شبکه‌های پیچیده، استناد مقاله و بسته تکرارپذیری گیت‌هاب ببندید و از ۳ پرسش تعاملی برای آغاز بحث کلاسی استفاده کنید.',
    },
  },
];

// Slide 2: Table 1 Prior Studies Camps
export interface LiteratureCamp {
  id: string;
  label: BilingualText;
  verdict: BilingualText;
  studies: string[];
  metricCountNote: BilingualText;
  examples: BilingualText;
}

export const LITERATURE_CAMPS: LiteratureCamp[] = [
  {
    id: 'positive',
    label: { en: 'Camp 1: SNA Improves SDP', fa: 'اردوگاه ۱: SNA عملکرد را بهبود می‌دهد' },
    verdict: {
      en: 'SNA + Code outperforms static code metrics',
      fa: 'ترکیب SNA و کد از معیارهای کد بهتر است',
    },
    studies: ['Zimmermann & Nagappan [105]', 'Nguyen et al. [62]'],
    metricCountNote: {
      en: 'Typically extracted > 60 SNA metrics (e.g., +10% on Windows Server 2003)',
      fa: 'معمولاً بیش از ۶۰ معیار SNA استخراج کردند (۱۰٪ بهبود در Windows Server 2003)',
    },
    examples: {
      en: 'Strong gains in Within-Project classification, count, and effort-aware models.',
      fa: 'بهبود چشمگیر در دسته‌بندی، شمارش خطا و مدل‌های آگاه از تلاش در سطح درون‌پروژه‌ای.',
    },
  },
  {
    id: 'negative',
    label: { en: 'Camp 2: No Significant Advantage', fa: 'اردوگاه ۲: بدون برتری معنادار' },
    verdict: {
      en: 'Code metrics match or beat SNA in all contexts',
      fa: 'معیارهای کد در همه زمینه‌ها برابر یا بهترند',
    },
    studies: ['Prateek et al. [68]', 'Wu [96]'],
    metricCountNote: {
      en: 'Used tiny subsets: only 12 SNA metrics [68] or 5 SNA metrics [96]',
      fa: 'تنها زیرمجموعه کوچکی به کار بردند: فقط ۱۲ معیار [68] یا ۵ معیار [96]',
    },
    examples: {
      en: 'Reported no consistent gain across Within-project, Cross-version, or Cross-project.',
      fa: 'گزارش عدم مزیت پایدار در زمینه‌های درون‌پروژه‌ای، بین‌نسخه‌ای و بین‌پروژه‌ای.',
    },
  },
  {
    id: 'conditional',
    label: { en: 'Camp 3: Effective Only in Specific Cases', fa: 'اردوگاه ۳: مؤثر فقط در موارد محدود' },
    verdict: {
      en: 'Depends heavily on project size, context, or scenario',
      fa: 'بسیار وابسته به اندازه پروژه، زمینه یا سناریو',
    },
    studies: ['Tosun et al. [91]', 'Premraj & Herzig [69]', 'Ma et al. [48]'],
    metricCountNote: {
      en: 'Merged EN + GN together; each study covered only 1 SDP scenario',
      fa: 'ادغام EN و GN با هم؛ هر پژوهش فقط یک سناریوی SDP را پوشش داد',
    },
    examples: {
      en: 'Tosun: large projects only; Ma: slight effort-aware gain in WP & CV only.',
      fa: 'توسون: فقط پروژه‌های بزرگ؛ ما: بهبود جزئی آگاه از تلاش فقط در WP و CV.',
    },
  },
];

// Slide 4: Table 3 Studied Software Projects (aggregated from exact Table 3 data)
export interface ProjectSummary {
  name: string;
  domain: BilingualText;
  versions: number;
  maxKloc: number;
  maxModules: number;
  maxEdges: number;
  avgDefectivePct: number;
  totalDefects: number;
}

export const STUDIED_PROJECTS: ProjectSummary[] = [
  {
    name: 'Camel',
    domain: { en: 'Enterprise integration framework', fa: 'چارچوب یکپارچه‌سازی سازمانی' },
    versions: 4,
    maxKloc: 480.8,
    maxModules: 8714,
    maxEdges: 56523,
    avgDefectivePct: 6.7,
    totalDefects: 1993,
  },
  {
    name: 'Derby',
    domain: { en: 'Relational database engine', fa: 'پایگاه‌داده رابطه‌ای' },
    versions: 2,
    maxKloc: 529.0,
    maxModules: 2672,
    maxEdges: 27318,
    avgDefectivePct: 24.1,
    totalDefects: 3458,
  },
  {
    name: 'ActiveMQ',
    domain: { en: 'Open-source messaging server', fa: 'سرور پیام‌رسان متن‌باز' },
    versions: 5,
    maxKloc: 228.3,
    maxModules: 2339,
    maxEdges: 18957,
    avgDefectivePct: 10.6,
    totalDefects: 2395,
  },
  {
    name: 'Hive',
    domain: { en: 'Hadoop data warehouse', fa: 'انبار داده روی Hadoop' },
    versions: 3,
    maxKloc: 463.6,
    maxModules: 2493,
    maxEdges: 16894,
    avgDefectivePct: 13.1,
    totalDefects: 1067,
  },
  {
    name: 'Wicket',
    domain: { en: 'Component web framework', fa: 'چارچوب وب مؤلفه‌محور' },
    versions: 3,
    maxKloc: 165.0,
    maxModules: 2565,
    maxEdges: 14737,
    avgDefectivePct: 5.9,
    totalDefects: 607,
  },
  {
    name: 'Lucene',
    domain: { en: 'Text search engine library', fa: 'کتابخانه موتور جستجوی متنی' },
    versions: 4,
    maxKloc: 239.5,
    maxModules: 1816,
    maxEdges: 14346,
    avgDefectivePct: 15.3,
    totalDefects: 1491,
  },
  {
    name: 'HBase',
    domain: { en: 'Distributed NoSQL database', fa: 'پایگاه‌داده توزیع‌شده NoSQL' },
    versions: 3,
    maxKloc: 503.6,
    maxModules: 1790,
    maxEdges: 14193,
    avgDefectivePct: 23.8,
    totalDefects: 3169,
  },
  {
    name: 'JRuby',
    domain: { en: 'Ruby runtime on the JVM', fa: 'اجرای زبان Ruby روی JVM' },
    versions: 3,
    maxKloc: 167.7,
    maxModules: 1063,
    maxEdges: 10094,
    avgDefectivePct: 13.2,
    totalDefects: 729,
  },
  {
    name: 'Groovy',
    domain: { en: 'Dynamic JVM language', fa: 'زبان برنامه‌نویسی پویا روی JVM' },
    versions: 3,
    maxKloc: 78.7,
    maxModules: 670,
    maxEdges: 3794,
    avgDefectivePct: 8.7,
    totalDefects: 437,
  },
];

// Metric families styling & definitions
export type MetricFamilyKey = 'Code' | 'SNA' | 'EN' | 'GN' | 'SM' | 'COM';

export const METRIC_FAMILY_META: Record<
  MetricFamilyKey,
  {
    count: number | string;
    label: BilingualText;
    color: string;
    bgClass: string;
    textClass: string;
  }
> = {
  Code: {
    count: 54,
    label: { en: 'Code (54)', fa: 'کد (۵۴)' },
    color: '#D97706',
    bgClass: 'bg-amber-600 dark:bg-amber-500',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  SNA: {
    count: 64,
    label: { en: 'SNA (64)', fa: 'SNA (۶۴)' },
    color: '#0891B2',
    bgClass: 'bg-cyan-600 dark:bg-cyan-500',
    textClass: 'text-cyan-700 dark:text-cyan-400',
  },
  EN: {
    count: 40,
    label: { en: 'Ego EN (40)', fa: 'خودمحور EN (۴۰)' },
    color: '#059669',
    bgClass: 'bg-emerald-600 dark:bg-emerald-500',
    textClass: 'text-emerald-700 dark:text-emerald-400',
  },
  GN: {
    count: 24,
    label: { en: 'Global GN (24)', fa: 'سراسری GN (۲۴)' },
    color: '#0284C7',
    bgClass: 'bg-sky-600 dark:bg-sky-500',
    textClass: 'text-sky-700 dark:text-sky-400',
  },
  SM: {
    count: 118,
    label: { en: 'Simple SM (118)', fa: 'ترکیب ساده SM (۱۱۸)' },
    color: '#4F46E5',
    bgClass: 'bg-indigo-600 dark:bg-indigo-500',
    textClass: 'text-indigo-700 dark:text-indigo-400',
  },
  COM: {
    count: 'VIF<10',
    label: { en: 'Filtered COM', fa: 'فیلترشده COM' },
    color: '#7C3AED',
    bgClass: 'bg-violet-600 dark:bg-violet-500',
    textClass: 'text-violet-700 dark:text-violet-400',
  },
};

// Slide 5: Table 4 Within-Project Rankscores & Wins (out of 30) + Table 5 PCA
export interface RankRow {
  measure: string;
  scores: Record<MetricFamilyKey, { rank: number; wins?: string }>;
}

export const WP_DATA: Record<'count' | 'classification' | 'effort', RankRow[]> = {
  count: [
    {
      measure: 'Adj R²',
      scores: {
        Code: { rank: 0.6 },
        SNA: { rank: 0.2, wins: '2/30' },
        EN: { rank: 0.4, wins: '0/30' },
        GN: { rank: 0.8, wins: '9/30' },
        SM: { rank: 0.0, wins: '1/30' },
        COM: { rank: 1.0, wins: '11/30' },
      },
    },
    {
      measure: 'RMSE',
      scores: {
        Code: { rank: 0.6 },
        SNA: { rank: 0.4, wins: '3/30' },
        EN: { rank: 0.0, wins: '0/30' },
        GN: { rank: 0.2, wins: '1/30' },
        SM: { rank: 1.0, wins: '10/30' },
        COM: { rank: 0.8, wins: '7/30' },
      },
    },
    {
      measure: 'Spearman',
      scores: {
        Code: { rank: 0.6 },
        SNA: { rank: 0.2, wins: '3/30' },
        EN: { rank: 0.0, wins: '0/30' },
        GN: { rank: 0.2, wins: '1/30' },
        SM: { rank: 1.0, wins: '8/30' },
        COM: { rank: 0.8, wins: '6/30' },
      },
    },
    {
      measure: 'MAE',
      scores: {
        Code: { rank: 0.4 },
        SNA: { rank: 0.2, wins: '7/30' },
        EN: { rank: 0.0, wins: '4/30' },
        GN: { rank: 0.6, wins: '6/30' },
        SM: { rank: 1.0, wins: '13/30' },
        COM: { rank: 0.8, wins: '10/30' },
      },
    },
  ],
  classification: [
    {
      measure: 'AUC',
      scores: {
        Code: { rank: 0.6 },
        SNA: { rank: 0.4, wins: '4/30' },
        EN: { rank: 0.0, wins: '0/30' },
        GN: { rank: 0.2, wins: '4/30' },
        SM: { rank: 1.0, wins: '19/30' },
        COM: { rank: 0.8, wins: '17/30' },
      },
    },
    {
      measure: 'MCC',
      scores: {
        Code: { rank: 0.4 },
        SNA: { rank: 0.6, wins: '7/30' },
        EN: { rank: 0.0, wins: '3/30' },
        GN: { rank: 0.2, wins: '5/30' },
        SM: { rank: 1.0, wins: '16/30' },
        COM: { rank: 0.8, wins: '14/30' },
      },
    },
    {
      measure: 'Recall',
      scores: {
        Code: { rank: 0.2 },
        SNA: { rank: 0.4, wins: '9/30' },
        EN: { rank: 0.0, wins: '7/30' },
        GN: { rank: 0.6, wins: '9/30' },
        SM: { rank: 1.0, wins: '15/30' },
        COM: { rank: 0.8, wins: '12/30' },
      },
    },
    {
      measure: 'Brier',
      scores: {
        Code: { rank: 0.6 },
        SNA: { rank: 0.4, wins: '5/30' },
        EN: { rank: 0.0, wins: '1/30' },
        GN: { rank: 0.2, wins: '3/30' },
        SM: { rank: 0.8, wins: '11/30' },
        COM: { rank: 1.0, wins: '13/30' },
      },
    },
    {
      measure: 'Precision',
      scores: {
        Code: { rank: 0.6 },
        SNA: { rank: 0.4, wins: '3/30' },
        EN: { rank: 0.0, wins: '0/30' },
        GN: { rank: 0.2, wins: '2/30' },
        SM: { rank: 0.8, wins: '9/30' },
        COM: { rank: 1.0, wins: '11/30' },
      },
    },
  ],
  effort: [
    {
      measure: 'ER',
      scores: {
        Code: { rank: 0.0 },
        SNA: { rank: 1.0, wins: '21/30' },
        EN: { rank: 0.8, wins: '18/30' },
        GN: { rank: 0.4, wins: '15/30' },
        SM: { rank: 0.2, wins: '10/30' },
        COM: { rank: 0.6, wins: '16/30' },
      },
    },
    {
      measure: 'CE',
      scores: {
        Code: { rank: 0.0 },
        SNA: { rank: 1.0, wins: '21/30' },
        EN: { rank: 0.8, wins: '19/30' },
        GN: { rank: 0.6, wins: '18/30' },
        SM: { rank: 0.2, wins: '14/30' },
        COM: { rank: 0.4, wins: '16/30' },
      },
    },
  ],
};

// Table 5: PCA components needed for 95% variance
export const PCA_COMPONENTS: { family: MetricFamilyKey; components: number }[] = [
  { family: 'GN', components: 8 },
  { family: 'EN', components: 17 },
  { family: 'SNA', components: 21 },
  { family: 'Code', components: 22 },
  { family: 'COM', components: 34 },
  { family: 'SM', components: 38 },
];

// Slide 6: Table 4 Cross-Version & Table 7 Changed-Status Defect-Count (out of 21)
export const CV_ALL_COUNT: RankRow[] = [
  {
    measure: 'Adj R²',
    scores: {
      Code: { rank: 0.5 },
      SNA: { rank: 0.0, wins: '4/21' },
      EN: { rank: 0.5, wins: '7/21' },
      GN: { rank: 0.0, wins: '4/21' },
      SM: { rank: 0.0, wins: '2/21' },
      COM: { rank: 0.5, wins: '12/21' },
    },
  },
  {
    measure: 'RMSE',
    scores: {
      Code: { rank: 1.0 },
      SNA: { rank: 0.5, wins: '5/21' },
      EN: { rank: 1.0, wins: '7/21' },
      GN: { rank: 0.5, wins: '2/21' },
      SM: { rank: 1.0, wins: '7/21' },
      COM: { rank: 1.0, wins: '7/21' },
    },
  },
  {
    measure: 'Spearman',
    scores: {
      Code: { rank: 0.5 },
      SNA: { rank: 0.0, wins: '1/21' },
      EN: { rank: 0.0, wins: '2/21' },
      GN: { rank: 0.0, wins: '4/21' },
      SM: { rank: 0.5, wins: '5/21' },
      COM: { rank: 0.5, wins: '7/21' },
    },
  },
  {
    measure: 'MAE',
    scores: {
      Code: { rank: 1.0 },
      SNA: { rank: 0.33, wins: '0/21' },
      EN: { rank: 0.67, wins: '1/21' },
      GN: { rank: 0.33, wins: '0/21' },
      SM: { rank: 0.67, wins: '1/21' },
      COM: { rank: 0.67, wins: '5/21' },
    },
  },
];

export const CV_CHANGED_COUNT: RankRow[] = [
  {
    measure: 'Adj R²',
    scores: {
      Code: { rank: 0.33 },
      SNA: { rank: 0.33, wins: '11/21' },
      EN: { rank: 0.67, wins: '18/21' },
      GN: { rank: 0.67, wins: '21/21' },
      SM: { rank: 0.0, wins: '1/21' },
      COM: { rank: 0.67, wins: '21/21' },
    },
  },
  {
    measure: 'RMSE',
    scores: {
      Code: { rank: 0.5 },
      SNA: { rank: 1.0, wins: '19/21' },
      EN: { rank: 1.0, wins: '17/21' },
      GN: { rank: 1.0, wins: '20/21' },
      SM: { rank: 1.0, wins: '19/21' },
      COM: { rank: 1.0, wins: '14/21' },
    },
  },
  {
    measure: 'Spearman',
    scores: {
      Code: { rank: 0.0 },
      SNA: { rank: 0.5, wins: '16/21' },
      EN: { rank: 0.5, wins: '18/21' },
      GN: { rank: 0.5, wins: '18/21' },
      SM: { rank: 0.0, wins: '6/21' },
      COM: { rank: 0.0, wins: '8/21' },
    },
  },
  {
    measure: 'MAE',
    scores: {
      Code: { rank: 0.5 },
      SNA: { rank: 1.0, wins: '18/21' },
      EN: { rank: 1.0, wins: '20/21' },
      GN: { rank: 1.0, wins: '18/21' },
      SM: { rank: 0.5, wins: '8/21' },
      COM: { rank: 0.5, wins: '6/21' },
    },
  },
];

export const CV_EFFORT: RankRow[] = [
  {
    measure: 'ER',
    scores: {
      Code: { rank: 0.0 },
      SNA: { rank: 0.0, wins: '6/21' },
      EN: { rank: 0.5, wins: '10/21' },
      GN: { rank: 0.0, wins: '7/21' },
      SM: { rank: 0.0, wins: '7/21' },
      COM: { rank: 0.5, wins: '11/21' },
    },
  },
  {
    measure: 'CE',
    scores: {
      Code: { rank: 0.0 },
      SNA: { rank: 0.0, wins: '5/21' },
      EN: { rank: 0.5, wins: '8/21' },
      GN: { rank: 0.0, wins: '6/21' },
      SM: { rank: 0.0, wins: '4/21' },
      COM: { rank: 0.0, wins: '6/21' },
    },
  },
];

// Slide 7: Table 4 Cross-Project Rankscores (out of 30)
export const CP_DATA: Record<'count' | 'classification' | 'effort', RankRow[]> = {
  count: [
    {
      measure: 'Adj R²',
      scores: {
        Code: { rank: 0.5 },
        SNA: { rank: 0.5, wins: '0/30' },
        EN: { rank: 0.0, wins: '0/30' },
        GN: { rank: 0.5, wins: '0/30' },
        SM: { rank: 0.5, wins: '0/30' },
        COM: { rank: 0.5, wins: '1/30' },
      },
    },
    {
      measure: 'RMSE',
      scores: {
        Code: { rank: 1.0 },
        SNA: { rank: 0.5, wins: '0/30' },
        EN: { rank: 0.5, wins: '0/30' },
        GN: { rank: 0.5, wins: '0/30' },
        SM: { rank: 1.0, wins: '0/30' },
        COM: { rank: 0.5, wins: '1/30' },
      },
    },
    {
      measure: 'Spearman',
      scores: {
        Code: { rank: 0.5 },
        SNA: { rank: 0.0, wins: '4/30' },
        EN: { rank: 0.0, wins: '4/30' },
        GN: { rank: 0.5, wins: '3/30' },
        SM: { rank: 0.5, wins: '3/30' },
        COM: { rank: 0.0, wins: '1/30' },
      },
    },
    {
      measure: 'MAE',
      scores: {
        Code: { rank: 1.0 },
        SNA: { rank: 0.5, wins: '3/30' },
        EN: { rank: 1.0, wins: '3/30' },
        GN: { rank: 1.0, wins: '1/30' },
        SM: { rank: 0.5, wins: '0/30' },
        COM: { rank: 1.0, wins: '2/30' },
      },
    },
  ],
  classification: [
    {
      measure: 'AUC',
      scores: {
        Code: { rank: 0.5 },
        SNA: { rank: 0.0, wins: '0/30' },
        EN: { rank: 0.0, wins: '1/30' },
        GN: { rank: 0.5, wins: '10/30' },
        SM: { rank: 0.0, wins: '0/30' },
        COM: { rank: 0.5, wins: '2/30' },
      },
    },
    {
      measure: 'MCC',
      scores: {
        Code: { rank: 0.5 },
        SNA: { rank: 0.0, wins: '0/30' },
        EN: { rank: 0.5, wins: '4/30' },
        GN: { rank: 0.0, wins: '0/30' },
        SM: { rank: 0.5, wins: '4/30' },
        COM: { rank: 0.5, wins: '4/30' },
      },
    },
    {
      measure: 'Recall',
      scores: {
        Code: { rank: 0.67 },
        SNA: { rank: 0.33, wins: '0/30' },
        EN: { rank: 0.33, wins: '1/30' },
        GN: { rank: 0.33, wins: '0/30' },
        SM: { rank: 0.67, wins: '3/30' },
        COM: { rank: 0.67, wins: '2/30' },
      },
    },
    {
      measure: 'Brier',
      scores: {
        Code: { rank: 0.33 },
        SNA: { rank: 0.67, wins: '12/30' },
        EN: { rank: 0.67, wins: '6/30' },
        GN: { rank: 1.0, wins: '24/30' },
        SM: { rank: 0.33, wins: '0/30' },
        COM: { rank: 0.67, wins: '5/30' },
      },
    },
    {
      measure: 'Precision',
      scores: {
        Code: { rank: 0.0 },
        SNA: { rank: 0.0, wins: '10/30' },
        EN: { rank: 0.5, wins: '13/30' },
        GN: { rank: 0.5, wins: '19/30' },
        SM: { rank: 0.0, wins: '0/30' },
        COM: { rank: 0.0, wins: '4/30' },
      },
    },
  ],
  effort: [
    {
      measure: 'ER',
      scores: {
        Code: { rank: 0.0 },
        SNA: { rank: 0.5, wins: '12/30' },
        EN: { rank: 0.5, wins: '14/30' },
        GN: { rank: 0.5, wins: '16/30' },
        SM: { rank: 0.0, wins: '1/30' },
        COM: { rank: 0.0, wins: '7/30' },
      },
    },
    {
      measure: 'CE',
      scores: {
        Code: { rank: 0.0 },
        SNA: { rank: 0.0, wins: '2/30' },
        EN: { rank: 0.0, wins: '1/30' },
        GN: { rank: 0.5, wins: '10/30' },
        SM: { rank: 0.0, wins: '0/30' },
        COM: { rank: 0.0, wins: '2/30' },
      },
    },
  ],
};

// Slide 8: Table 8 Master Scorecard
export interface Table8Cell {
  context: 'WP' | 'CV' | 'CP';
  scenario: 'D-classification' | 'D-count' | 'E-aware';
  winners: MetricFamilyKey[];
  snaImproves: boolean;
  note: BilingualText;
}

export const TABLE8_MATRIX: Table8Cell[] = [
  {
    context: 'WP',
    scenario: 'D-classification',
    winners: ['SM', 'COM'],
    snaImproves: true,
    note: {
      en: 'SM & COM outperform Code (AUC 19/30, MCC 16/30, Recall 15/30) via complementary PCA variance.',
      fa: 'SM و COM به لطف اطلاعات مکمل شبکه در AUC (۱۹/۳۰)، MCC (۱۶/۳۰) و Recall (۱۵/۳۰) بر کد پیروزند.',
    },
  },
  {
    context: 'WP',
    scenario: 'D-count',
    winners: ['SM', 'COM'],
    snaImproves: true,
    note: {
      en: 'SM (RMSE/MAE/Spearman = 1.00) & COM (Adj R² = 1.00) rank #1 across Within-Project count models.',
      fa: 'SM (در RMSE، MAE و Spearman برابر ۱.۰۰) و COM (در Adj R² برابر ۱.۰۰) رتبه اول را کسب می‌کنند.',
    },
  },
  {
    context: 'WP',
    scenario: 'E-aware',
    winners: ['SNA'],
    snaImproves: true,
    note: {
      en: 'Pure SNA achieves 1.00 on both ER & CE, beating Code on 21/30 datasets with medium+ effect size!',
      fa: 'معیارهای خالص SNA امتیاز ۱.۰۰ در ER و CE می‌گیرند و در ۲۱ از ۳۰ مجموعه داده بر کد پیروز می‌شوند!',
    },
  },
  {
    context: 'CV',
    scenario: 'D-classification',
    winners: ['Code'],
    snaImproves: false,
    note: {
      en: 'Code, SM & COM perform similarly overall, though SM beats Code on Brier (15/21) & Precision (12/21).',
      fa: 'عملکرد کلی کد، SM و COM مشابه است؛ هرچند SM در Brier (۱۵/۲۱) و Precision (۱۲/۲۱) بهتر است.',
    },
  },
  {
    context: 'CV',
    scenario: 'D-count',
    winners: ['Code'],
    snaImproves: false,
    note: {
      en: 'Code wins overall due to 0.97 stasis on unchanged modules—but GN & EN win on Changed-status modules (up to 21/21)!',
      fa: 'کد در کل به دلیل ایستایی ۰.۹۷ برتر است؛ اما روی ماژول‌های تغییریافته GN و EN تا ۲۱/۲۱ پیروزند!',
    },
  },
  {
    context: 'CV',
    scenario: 'E-aware',
    winners: ['EN', 'COM'],
    snaImproves: true,
    note: {
      en: 'Local Ego Network (EN) & COM outperform Code & merged SNA—hidden unless EN is evaluated separately!',
      fa: 'شبکه خودمحور (EN) و COM بر کد و SNA ادغام‌شده پیروزند؛ نکته‌ای که بدون تفکیک EN پنهان می‌ماند!',
    },
  },
  {
    context: 'CP',
    scenario: 'D-classification',
    winners: ['Code'],
    snaImproves: false,
    note: {
      en: 'Code leads on AUC/MCC/Recall, while GN excels on Brier score (24/30) and Precision (19/30).',
      fa: 'کد در AUC/MCC/Recall پیشتاز است، اما GN در امتیاز Brier (۲۴/۳۰) و Precision (۱۹/۳۰) برتر است.',
    },
  },
  {
    context: 'CP',
    scenario: 'D-count',
    winners: ['Code'],
    snaImproves: false,
    note: {
      en: 'Static Code metrics outperform all other families across Cross-Project defect count measures.',
      fa: 'معیارهای کد در شمارش تعداد خطا در زمینه بین‌پروژه‌ای از همه خانواده‌های دیگر برترند.',
    },
  },
  {
    context: 'CP',
    scenario: 'E-aware',
    winners: ['GN'],
    snaImproves: true,
    note: {
      en: 'Global Network (GN) breaks the ceiling effect and wins Cross-Project Effort-Aware (ER 16/30, CE 10/30).',
      fa: 'شبکه سراسری (GN) اثر سقف کد را می‌شکند و در سناریوی آگاه از تلاش بین‌پروژه‌ای (ER ۱۶/۳۰) پیروز می‌شود.',
    },
  },
];

// Slide 10: Classroom Discussion Questions
export interface DiscussionPrompt {
  id: number;
  question: BilingualText;
  insight: BilingualText;
}

export const DISCUSSION_PROMPTS: DiscussionPrompt[] = [
  {
    id: 1,
    question: {
      en: 'Why does Ego Network (EN) win in Cross-Version Effort-Aware, while Global Network (GN) wins in Cross-Project?',
      fa: 'چرا شبکه خودمحور (EN) در بین‌نسخه‌ای و شبکه سراسری (GN) در بین‌پروژه‌ای (آگاه از تلاش) پیروز می‌شوند؟',
    },
    insight: {
      en: 'Between versions of the same project, a module’s local neighborhood (who calls it & what it calls) stays structurally meaningful. Across completely different projects, local wiring differs, so only universal global roles—like high-betweenness hubs and structural holes (GN)—transfer reliably.',
      fa: 'در نسخه‌های متوالی یک پروژه، همسایگی محلی ماژول (فراخوانی‌های ورودی/خروجی) معنای ساختاری خود را حفظ می‌کند؛ اما بین پروژه‌های متفاوت، سیم‌کشی محلی فرق دارد و تنها نقش‌های کلان جهانی مانند گره‌های مرکزی و حفره‌های ساختاری (GN) قابل تعمیم هستند.',
    },
  },
  {
    id: 2,
    question: {
      en: 'How does Simpson’s Paradox change the way we should design graph-based ML features in other domains?',
      fa: 'پارادوکس سیمپسون چگونه باید شیوه طراحی ویژگی‌های گرافی را در سایر حوزه‌های یادگیری ماشین تغییر دهد؟',
    },
    insight: {
      en: 'Blindly concatenating local (ego) and global (whole-graph) topological features—even into GNNs or tabular ensembles—can dilute contrasting signals. Always evaluate local vs. global feature views separately and remove multicollinearity (e.g., VIF < 10).',
      fa: 'ادغام کورکورانه ویژگی‌های محلی و سراسری گراف می‌تواند سیگنال‌های متفاوت را خنثی کند. همیشه باید دیدگاه‌های محلی و سراسری را هم به‌صورت جداگانه و هم ترکیبی (همراه با حذف هم‌خطی مثل VIF < 10) ارزیابی کرد.',
    },
  },
  {
    id: 3,
    question: {
      en: 'If a startup has zero git history, how should its QA team prioritize code review using these findings?',
      fa: 'اگر یک استارتاپ تاریخچه گیت نداشته باشد، تیم QA بر اساس نتایج این مقاله چگونه باید بازبینی کد را اولویت‌بندی کند؟',
    },
    insight: {
      en: 'Extract both static code metrics and the full 64 dependency-network metrics (call + data graph) directly from source code. Rank high-centrality, high-brokerage modules first for Effort-Aware inspection—finding more bugs per reviewed line of code without needing historical churn.',
      fa: 'هم معیارهای کد و هم ۶۴ معیار شبکه وابستگی را مستقیماً از کد منبع استخراج کنید. سپس با رتبه‌بندی آگاه از تلاش، ماژول‌های دارای مرکزیت و واسطه‌گری بالا را ابتدا بازبینی کنید تا با کمترین خط کد، بیشترین خطا کشف شود.',
    },
  },
];

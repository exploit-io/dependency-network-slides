export type Lang = 'en' | 'fa';

export interface BilingualText {
  en: string;
  fa: string;
}

export interface SlideMeta {
  id: number;
  source: string;
  seconds: number;
  demoCue: BilingualText;
  transition: BilingualText;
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
    overview: { en: 'Research questions', fa: 'پرسش‌های پژوهش' },
    method: { en: 'Metrics & methods', fa: 'معیارها و روش‌ها' },
    results: { en: 'Findings', fa: 'نتایج' },
    insights: { en: 'Answers', fa: 'پاسخ‌ها' },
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


function text(en: string, fa: string): BilingualText {
  return { en, fa };
}

const outline: Omit<SlideMeta, 'id'>[] = [
  {
    section: 'overview', source: '§1', seconds: 30,
    shortTitle: text('The review budget', 'بودجهٔ بازبینی'),
    title: text('Do dependencies predict defects?', 'وابستگی‌ها خطا را پیش‌بینی می‌کنند؟'),
    demoCue: text('Trace the two calls into Orders.', 'دو فراخوانی ورودی Orders را نشان دهید.'),
    speakerNotes: text(
      'Imagine that we have time to review only part of a release. Orders sits between two clients and two services. Its length tells us how much to read. Its links tell us which other files rely on it. Gong and colleagues asked when that second source of evidence improves predictions over code alone.',
      'فرض کنید فقط برای بازبینی بخشی از یک نسخه وقت داریم. فایل Orders بین دو کارخواه و دو سرویس قرار دارد. اندازهٔ آن حجم مطالعه را نشان می‌دهد و پیوندهایش وابستگی فایل‌های دیگر را. گونگ و همکارانش بررسی کردند که این اطلاعات چه زمانی پیش‌بینی را نسبت به مدل مبتنی بر کد بهبود می‌دهد.'),
    transition: text('How would we test this systematically?', 'چطور این فرضیه را منظم بیازماییم؟'),
  },
  {
    section: 'overview', source: 'Fig. 2 · §4.2 · Table 4', seconds: 45,
    shortTitle: text('Study workflow', 'روند پژوهش'),
    title: text('From release files to model comparisons', 'از فایل‌های هر نسخه تا مقایسهٔ مدل‌ها'),
    demoCue: text('Follow one file through the six steps.', 'یک فایل را در شش گام دنبال کنید.'),
    speakerNotes: text(
      'Each row links a source file to its post-release defects. The researchers extract code and network features, resample training files, transform the inputs and fit a model per feature family. They score predictions on held-out files. Comparing families on the same samples helps isolate the contribution of the features.',
      'هر ردیف، یک فایل کد را به خطاهای پس از انتشار آن پیوند می‌دهد. پژوهشگران ویژگی‌های کد و شبکه را استخراج می‌کنند، از دادهٔ آموزش نمونه می‌گیرند، ورودی‌ها را تبدیل می‌کنند و برای هر خانواده یک مدل می‌سازند. ارزیابی روی فایل‌های آزمون و مقایسه روی نمونه‌های یکسان، نقش ویژگی‌ها را روشن‌تر می‌کند.'),
    transition: text('Which files can supply training data?', 'کدام فایل‌ها برای آموزش در دسترس‌اند؟'),
  },
  {
    section: 'overview', source: '§§1–2.1', seconds: 50,
    shortTitle: text('RQ1, RQ2, RQ3', 'سه پرسش پژوهش'),
    title: text('When do network metrics beat code alone?', 'معیارهای شبکه چه زمانی از کد به‌تنهایی بهترند؟'),
    demoCue: text('Keep the three tasks fixed as the training source changes.', 'با تغییر منبع آموزش، سه هدف را ثابت نگه دارید.'),
    speakerNotes: text(
      'Project history may be unavailable, expensive to collect or private. Both families studied here can be extracted from source. Each research question asks whether social network analysis improves on code metrics in one context. Each context gets three tests, covering counts, binary labels and review order. Change history and developer activity are outside the comparison.',
      'تاریخچهٔ تغییرات ممکن است در دسترس نباشد، گردآوری آن هزینه‌بر باشد یا محرمانه بماند. هر دو خانواده را می‌توان از کد منبع استخراج کرد. هر پرسش برتری تحلیل شبکهٔ اجتماعی بر معیارهای کد را در یک زمینه بررسی می‌کند. در هر زمینه، شمارش، دسته‌بندی و ترتیب بازبینی آزموده می‌شوند. فعالیت توسعه‌دهندگان و تاریخچهٔ تغییرات در این مقایسه جایی ندارند.'),
    transition: text('Why did earlier studies disagree?', 'چرا پژوهش‌های قبلی به توافق نرسیدند؟'),
  },
  {
    section: 'overview', source: 'Table 1 · §2', seconds: 55,
    shortTitle: text('Related work', 'پژوهش‌های پیشین'),
    title: text('Eight studies reached different conclusions', 'نتیجه‌های متفاوت هشت پژوهش پیشین'),
    demoCue: text('Compare the two studies of cross-version classification.', 'دو پژوهش دسته‌بندی بین نسخه‌ها را مقایسه کنید.'),
    speakerNotes: text(
      'The authors followed references and citations to find eight comparisons. Prateek and colleagues favored code for cross-version classification. Premraj and Herzig found similar results for code, network and combined features. Different datasets, learners and tasks made generalization difficult. None of the eight separated local and global features or tested defect counts across versions or projects.',
      'نویسندگان با پیگیری منابع و استنادها هشت پژوهش مقایسه‌ای یافتند. پراتیک و همکاران برای دسته‌بندی بین نسخه‌ها کد را بهتر دانستند. پرمراج و هرتسیگ برای کد، شبکه و ترکیب آن‌ها نتایج مشابهی یافتند. تفاوت داده‌ها، الگوریتم‌ها و هدف‌ها تعمیم را دشوار کرد. هیچ‌یک دو نوع معیار شبکه را جدا نکرد یا شمارش بین نسخه‌ها و پروژه‌ها را نیازمود.'),
    transition: text('What can we measure in a single file?', 'در یک فایل چه چیزهایی را می‌توان سنجید؟'),
  },
  {
    section: 'method', source: 'Table 2 · §3.1.1', seconds: 55,
    shortTitle: text('Code metrics', 'معیارهای کد'),
    title: text('54 code metrics describe each file', '۵۴ معیار کد برای توصیف هر فایل'),
    demoCue: text('Compute the mean nesting depth for Orders.', 'میانگین عمق تودرتویی را برای Orders حساب کنید.'),
    speakerNotes: text(
      'Halstead measures describe operators and operands. McCabe complexity counts independent paths. The CK suite describes class coupling and inheritance. To make one record per file, the study summarizes method measures by minimum, mean and maximum. In our example the maximum nesting depths are 1, 2 and 6. The mean is 3, which hides the deepest method.',
      'معیارهای هالستد به عملگرها و عملوندها و پیچیدگی مک‌کیب به مسیرهای مستقل می‌پردازند. مجموعهٔ CK وابستگی کلاس‌ها و وراثت را می‌سنجد. پژوهشگران برای ساختن یک ردیف به‌ازای هر فایل، کمینه، میانگین و بیشینهٔ معیارهای متدها را محاسبه کردند. در مثال ما عمق‌ها ۱، ۲ و ۶ هستند. میانگین ۳ به‌تنهایی عمیق‌ترین متد را نشان نمی‌دهد.'),
    transition: text('What if callers change while Orders stays the same?', 'اگر فقط فراخوان‌های Orders تغییر کنند چه می‌شود؟'),
  },
  {
    section: 'method', source: 'Tables 2, 4, 9 · §3.1.2', seconds: 75,
    shortTitle: text('SNA, EN and GN', 'شبکهٔ محلی و سراسری'),
    title: text('One new call changes two network measures', 'تغییر دو معیار شبکه با یک فراخوانی تازه'),
    demoCue: text('Remove the direct call, then restore it.', 'فراخوانی مستقیم را حذف و دوباره اضافه کنید.'),
    speakerNotes: text(
      'Social network analysis treats files as nodes and call or data dependencies as edges. Ego measures use incoming, outgoing or combined neighbors. The example uses directed ties among four neighbors, giving twelve possible ties. The shortcut bypasses Orders on routes from Web to Billing and Bank. Raw directed betweenness falls from eight to six while degree stays four.',
      'در تحلیل شبکهٔ اجتماعی، هر فایل یک گره و هر وابستگی داده یا فراخوانی یک یال است. شبکهٔ محلی همسایه‌های ورودی، خروجی یا هر دو را در بر می‌گیرد. بین چهار همسایه دوازده پیوند جهت‌دار ممکن است. مسیر جدید از Web به Billing و Bank دیگر از Orders نمی‌گذرد. بینابینی خام از هشت به شش می‌رسد و درجه چهار می‌ماند.'),
    transition: text('Should every feature enter the model?', 'آیا همهٔ ویژگی‌ها باید وارد مدل شوند؟'),
  },
  {
    section: 'method', source: 'Tables 2, 4 · §3.1.3', seconds: 65,
    shortTitle: text('SM, COM and VIF', 'ترکیب و پالایش ویژگی‌ها'),
    title: text('Which features survive the VIF filter?', 'کدام ویژگی‌ها از فیلتر VIF می‌گذرند؟'),
    demoCue: text('Compare the two auxiliary regressions.', 'دو رگرسیون کمکی را مقایسه کنید.'),
    speakerNotes: text(
      'SM retains every code and network feature. COM uses the variance inflation factor to remove collinear features. Predict one feature from the others. An R-squared of 0.95 gives VIF 20. The cutoff applies locally within a project, across all versions for transfer across versions and across all projects for project transfer. Only the last case gives the common set of 17. Filtering helped precision more often than keeping everything within a release, while the reverse held for AUC.',
      'ترکیب ساده همهٔ ویژگی‌ها را نگه می‌دارد. در COM عامل تورم واریانس ویژگی‌های هم‌خط را حذف می‌کند. هر ویژگی را از بقیه پیش‌بینی می‌کنیم. ضریب تعیین ۰٫۹۵ به VIF برابر ۲۰ می‌رسد. شرط فیلتر درون پروژه به‌صورت محلی، بین نسخه‌ها در تمام نسخه‌های همان پروژه و بین پروژه‌ها در همهٔ پروژه‌ها بررسی می‌شود. فقط در حالت آخر ۱۷ ویژگی مشترک می‌ماند. درون نسخه پالایش بیشتر به دقت مثبت و ترکیب کامل بیشتر به AUC کمک کرد.'),
    transition: text('What should a prediction look like?', 'خروجی پیش‌بینی چه شکلی دارد؟'),
  },
  {
    section: 'method', source: '§3.2.1', seconds: 60,
    shortTitle: text('Three SDP tasks', 'سه هدف پیش‌بینی'),
    title: text('How many defects? Which files come first?', 'چند خطا داریم؟ کدام فایل را زودتر بخوانیم؟'),
    demoCue: text('Compare Orders with the shorter Billing file.', 'فایل Orders را با فایل کوتاه‌تر Billing مقایسه کنید.'),
    speakerNotes: text(
      'Software defect prediction can estimate counts, flag files or prioritize review. Our fictional model flags files at probability 0.5. We illustrate effort-aware ordering by dividing probability by lines of code. Orders has the highest probability, yet Billing has three times its probability per line. Actual defects are revealed only for evaluation. This ranking rule and the cutoff illustrate the task.',
      'پیش‌بینی خطای نرم‌افزار می‌تواند تعداد خطا، وضعیت هر فایل یا اولویت بازبینی را بدهد. در مثال فرضی آستانهٔ هشدار ۰٫۵ است. برای نمایش اولویت‌بندی، احتمال را بر تعداد خطوط تقسیم می‌کنیم. احتمال خطای Orders بیشتر است، اما احتمال به‌ازای هر خط در Billing سه برابر است. تعداد واقعی خطاها فقط برای ارزیابی آشکار می‌شود. آستانه و شیوهٔ رتبه‌بندی برای آموزش انتخاب شده‌اند.'),
    transition: text('Where does the model learn these patterns?', 'مدل این الگوها را از کجا می‌آموزد؟'),
  },
  {
    section: 'method', source: '§§3.2.2, 4.2.2 · Table 4', seconds: 50,
    shortTitle: text('Training contexts', 'زمینه‌های آموزش'),
    title: text('Three ways to predict ActiveMQ 5.1.0', 'سه راه برای پیش‌بینی خطاهای ActiveMQ 5.1.0'),
    demoCue: text('Hold the target release fixed and change the training data.', 'نسخهٔ هدف را ثابت بگیرید و دادهٔ آموزش را تغییر دهید.'),
    speakerNotes: text(
      'Within a release, each bootstrap sample leaves some files out for testing. Across versions, pool all earlier releases of the same project and test on the full next target. Nine first releases lack a predecessor, leaving 21 targets. Across projects, each of eight other projects supplies its latest studied release separately. The test release stays fixed during transfer.',
      'در یک نسخه، فایل‌هایی که در نمونهٔ بوت‌استرپ انتخاب نشده‌اند برای آزمون می‌مانند. بین نسخه‌ها، نسخه‌های قبلی همان پروژه تجمیع می‌شوند و کل نسخهٔ هدف برای آزمون است. با حذف نه نسخهٔ نخست، ۲۱ هدف باقی می‌ماند. بین پروژه‌ها، آخرین نسخهٔ بررسی‌شده از هر یک از هشت پروژهٔ دیگر جداگانه منبع آموزش است. در هر دو حالت انتقال، آزمون ثابت می‌ماند.'),
    transition: text('How can we compare different outputs?', 'خروجی‌های متفاوت را چطور بسنجیم؟'),
  },
  {
    section: 'method', source: '§3.3 · Fig. 1 · Eqs. 1–4 · Table 10', seconds: 95,
    shortTitle: text('11 evaluation measures', '۱۱ شاخص ارزیابی'),
    title: text('What counts as a good prediction?', 'پیش‌بینی خوب را چطور می‌سنجیم؟'),
    demoCue: text('Read the curve at 50% of lines reviewed.', 'منحنی را در نقطهٔ بازبینی ۵۰٪ خطوط بخوانید.'),
    speakerNotes: text(
      'Our four absolute count errors are 1, 1, 0 and 0. MAE averages them and RMSE takes the square root of the mean squared error. The model flags Orders and Billing. Only Orders is defective, and Stock is missed. That gives 50% precision and 50% recall. Reviewing 100 of 200 lines finds three of four defects. Random review needs 75% of lines in expectation, so effort reduction is one third. Over the full curve CE equals the area above random divided by the optimal area above random.',
      'قدر مطلق خطاها ۱، ۱، ۰ و ۰ است. MAE میانگین آن‌ها و RMSE جذر میانگین مربعات خطاست. از دو هشدار Orders و Billing فقط اولی درست است و مدل Stock را از دست می‌دهد. دقت مثبت و بازخوانی هر دو ۵۰٪ هستند. خواندن ۱۰۰ خط از ۲۰۰ خط سه خطا از چهار خطا را آشکار می‌کند. بازبینی تصادفی به‌طور میانگین ۷۵٪ خطوط را لازم دارد، پس یک‌سوم تلاش کم می‌شود. در کل منحنی، CE نسبت مساحت بالای خط تصادفی به بیشترین مساحت ممکن بالای همان خط است.'),
    transition: text('How different were the real projects?', 'پروژه‌های واقعی چقدر تفاوت داشتند؟'),
  },
  {
    section: 'method', source: '§§4.1–4.2 · Tables 2–3', seconds: 65,
    shortTitle: text('Repositories and setup', 'مخزن‌ها و طراحی آزمایش'),
    title: text('30 releases from nine Java projects', '۳۰ نسخه از ۹ پروژهٔ جاوا'),
    demoCue: text('Compare the defect rates in Camel and Derby.', 'سهم فایل‌های معیوب Camel و Derby را مقایسه کنید.'),
    speakerNotes: text(
      'Yatish and colleagues linked closed JIRA issues to the earliest affected release and supplied defect labels and code metrics. Gong and colleagues could not locate source for Derby 10.3.1.4 and JRuby 1.7, leaving 30 of 32 releases. Understand extracted dependency graphs and UCINET measured each node. For each task and training dataset they trained six feature families on 100 samples drawn with replacement.',
      'یاتیش و همکاران گزارش‌های بسته‌شدهٔ جیرا را به نخستین نسخهٔ آسیب‌دیده پیوند دادند و برچسب‌ها و معیارهای کد را فراهم کردند. کد منبع Derby 10.3.1.4 و JRuby 1.7 در دسترس نبود و از ۳۲ نسخه، ۳۰ نسخه ماند. ابزار Understand گراف وابستگی را ساخت و UCINET معیارهای هر گره را سنجید. برای هر هدف و مجموعهٔ آموزش، شش خانوادهٔ ویژگی روی صد نمونهٔ با جایگذاری آزموده شدند.'),
    transition: text('What does a training record contain?', 'یک ردیف آموزش چه دارد؟'),
  },
  {
    section: 'method', source: '§§4.1, 4.2.3', seconds: 55,
    shortTitle: text('Data and scaling', 'ساختار و مقیاس داده'),
    title: text('One row per file and release', 'یک ردیف برای هر فایل در هر نسخه'),
    demoCue: text('Separate predictors from post-release labels.', 'ورودی‌ها را از برچسب‌های پس از انتشار جدا کنید.'),
    speakerNotes: text(
      'The project, release and file identify a row. Inputs are the chosen code or network features. A positive post-release count supplies a defective label. The paper scales predictors to the unit interval within projects and across versions. Across projects it uses a log transform to reduce distribution differences. The numbers shown illustrate the transforms. The paper does not specify the log base or a rule for zeros.',
      'پروژه، نسخه و فایل هر ردیف را مشخص می‌کنند. ورودی‌ها ویژگی‌های منتخب کد یا شبکه‌اند. تعداد مثبت خطا پس از انتشار برچسب معیوب می‌دهد. درون پروژه و بین نسخه‌ها ویژگی‌ها به بازهٔ صفر تا یک می‌روند. بین پروژه‌ها تبدیل لگاریتمی برای کاهش تفاوت توزیع‌ها به کار می‌رود. محاسبات اینجا نمونه‌اند. مقاله پایهٔ لگاریتم یا روش برخورد با صفر را مشخص نکرده است.'),
    transition: text('Which learners use these inputs?', 'کدام مدل‌ها از این ورودی‌ها استفاده می‌کنند؟'),
  },
  {
    section: 'method', source: '§§4.2.4–4.2.6 · Table 4', seconds: 65,
    shortTitle: text('Models and tuning', 'مدل‌ها و تنظیم آن‌ها'),
    title: text('Which model fits each task and context?', 'برای هر هدف و زمینه کدام مدل به کار رفت؟'),
    demoCue: text('Follow the regression column across contexts.', 'ستون رگرسیون را در سه زمینه دنبال کنید.'),
    speakerNotes: text(
      'The paper chose learners from earlier benchmarks and varied the feature family within each comparison. Random forests handle counts through regression and produce probabilities through classification. Across projects the authors used Bayesian ridge and Gaussian naive Bayes on logged inputs. GridSearchCV tuned forest size and depth and Bayesian ridge priors on each resample. No tuning was reported for GaussianNB. The experiment cannot establish which algorithm is best independently of context.',
      'انتخاب مدل‌ها بر پایهٔ پژوهش‌های پیشین بود. در هر مقایسه خانوادهٔ ویژگی تغییر می‌کرد. جنگل تصادفی برای شمارش از رگرسیون و برای احتمال از دسته‌بندی استفاده کرد. بین پروژه‌ها ریج بیزی و بیز سادهٔ گاوسی روی ورودی‌های لگاریتمی آموزش دیدند. در هر تکرار، GridSearchCV تعداد و عمق درخت‌ها و پارامترهای پیشین ریج بیزی را تنظیم کرد. برای GaussianNB تنظیمی گزارش نشد. از این طرح نمی‌توان برتری مستقل الگوریتم‌ها را نتیجه گرفت.'),
    transition: text('How often did network features help?', 'ویژگی‌های شبکه چند بار مفید بودند؟'),
  },
  {
    section: 'results', source: '§5 · Tables 4–7', seconds: 110,
    shortTitle: text('Results explorer', 'تحلیل نتایج'),
    title: text('Where did the gains come from?', 'بهبودها از کجا آمدند؟'),
    demoCue: text('Choose Cross-version, then All measures, MAE and Status changed.', 'در حالت بین نسخه‌ها، همهٔ شاخص‌ها، MAE و سپس تغییر وضعیت را انتخاب کنید.'),
    speakerNotes: text(
      'Friedman and Nemenyi tests on median scores give relative ranks. A rankscore of one means top rank. Separately, a win requires a corrected Wilcoxon result and at least a medium effect against Code. Within releases, PCA needed 38 components for SM versus 22 for Code at 95% variance. Across versions, EN improved MAE in one full dataset but in 20 changed-status subsets. That status is known only after release. Across projects GN improved Brier score in 24 datasets but recall in none.',
      'آزمون‌های فریدمن و نمنی روی میانه‌ها رتبهٔ نسبی می‌دهند. امتیاز یک بالاترین رتبه است. برای شمارش برتری، ویلکاکسون اصلاح‌شده و اثری دست‌کم متوسط در برابر کد لازم است. درون نسخه برای ۹۵٪ واریانس، تحلیل مؤلفه‌های اصلی برای SM به ۳۸ و برای کد به ۲۲ مؤلفه نیاز داشت. بین نسخه‌ها EN در یک مجموعهٔ کامل و در ۲۰ زیرگروه تغییر وضعیت، MAE را کاهش داد. تغییر وضعیت تنها پس از انتشار مشخص می‌شود. بین پروژه‌ها GN در ۲۴ مجموعه امتیاز بریر را بهتر کرد ولی در هیچ‌کدام بازخوانی را بهبود نداد.'),
    transition: text('Which results hold across tasks?', 'کدام نتایج بین هدف‌ها مشترک‌اند؟'),
  },
  {
    section: 'insights', source: 'Table 8 · §§6–9', seconds: 65,
    shortTitle: text('Answers to RQ1–RQ3', 'پاسخ سه پرسش'),
    title: text('Network metrics helped in 5 of 9 comparisons', 'معیارهای شبکه در ۵ مقایسه از ۹ مقایسه مفید بودند'),
    demoCue: text('Read each row as the answer to one research question.', 'هر ردیف را به‌عنوان پاسخ یک پرسش بخوانید.'),
    speakerNotes: text(
      'Within a release, combine code and network for counts and classification. Use both network views for review. Across versions, Code led counts, classification was comparable overall, and EN or COM helped review. Across projects, Code remained competitive on counts and classification while GN helped review. These are the authors’ overall judgments. Some gains were small. Validate against a code baseline on local data, especially for small samples where the combined model may overfit.',
      'درون نسخه، ترکیب کد و شبکه برای شمارش و دسته‌بندی و هر دو دید شبکه برای بازبینی مفید بودند. بین نسخه‌ها کد در شمارش بهتر بود، دسته‌بندی در کل مشابه بود و EN یا COM برای بازبینی مفید بودند. بین پروژه‌ها کد در شمارش و دسته‌بندی رقابتی ماند و GN در بازبینی مفید بود. این جمع‌بندی نویسندگان است. برخی بهبودها کوچک بودند. مدل را روی دادهٔ خود با مبنای کد بسنجید، به‌ویژه در نمونه‌های کوچک که ترکیب ویژگی‌ها خطر بیش‌برازش دارد.'),
    transition: text('Would review time change the ranking compared with lines of code?', 'اگر به جای تعداد خطوط زمان بازبینی را بسنجیم، رتبه‌بندی تغییر می‌کند؟'),
  },
];

export const SLIDES_META = outline.map((slide, i) => ({ ...slide, id: i + 1 }));

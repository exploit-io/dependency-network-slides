import { BilingualText } from './presentationData';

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
    en: 'Estimated Speaking Time: ~11 minutes + Class Q&A',
    fa: 'زمان تقریبی ارائه: حدود ۱۱ دقیقه + پرسش و پاسخ کلاسی',
  },
};

export const SLIDE_TRANSCRIPTS: SlideTranscript[] = [
  {
    slideNumber: 1,
    duration: { en: '0:45', fa: '۰:۴۵' },
    title: {
      en: 'Title & Core Complex-Networks Thesis',
      fa: 'عنوان و ایده اصلی مبتنی بر شبکه‌های پیچیده',
    },
    demoCue: {
      en: 'Click "MessageBroker" and "JournalStore" on the live graph to highlight defect-prone hubs as you introduce the network view.',
      fa: 'هنگام معرفی دیدگاه شبکه‌ای، روی گره‌های MessageBroker و JournalStore در گراف کلیک کنید تا گره‌های مرکزی مستعد خطا برجسته شوند.',
    },
    script: {
      en: 'Good morning everyone. Today I am presenting a 2021 IEEE Transactions on Software Engineering paper by Gong, Rajbahadur, Hassan, and Jiang: "Revisiting the Impact of Dependency Network Metrics on Software Defect Prediction." The core idea of this paper comes directly from complex networks. Instead of looking at a software system as an isolated pile of source files, we model it as a directed dependency network where software modules are nodes and function calls or data dependencies are edges. By applying Social Network Analysis (SNA) to this graph, we extract 64 structural metrics and compare them against 54 traditional static code metrics across 9 open-source Java projects and 30 versions.',
      fa: 'سلام و وقت بخیر خدمت همه دوستان و استاد گرامی. امروز مقاله «بازنگری تأثیر معیارهای شبکه وابستگی بر پیش‌بینی خطاهای نرم‌افزاری» از گونگ و همکاران (منتشرشده در نشریه IEEE TSE سال ۲۰۲۱) را ارائه می‌دهم. ایده محوری این پژوهش ریشه در علم شبکه‌های پیچیده دارد: به‌جای نگاه کردن به نرم‌افزار به‌عنوان مجموعه‌ای از فایل‌های جداگانه، کل سیستم را یک شبکه وابستگی جهت‌دار در نظر می‌گیریم که در آن ماژول‌ها گره‌ها و وابستگی‌های فراخوانی و داده، یال‌ها هستند. نویسندگان با اعمال تحلیل شبکه اجتماعی (SNA) روی این گراف، ۶۴ معیار شبکه‌ای استخراج کرده و آن‌ها را در ۹ پروژه متن‌باز جاوا و ۳۰ نسخه با ۵۴ معیار سنتی کد مقایسه می‌کنند.',
    },
    transition: {
      en: 'To understand why this paper was needed, let us look at the decade-long disagreement in the literature.',
      fa: 'برای اینکه ببینیم چرا این بازنگری ضروری بود، بیایید به یک دهه اختلاف‌نظر در پژوهش‌های قبلی نگاه کنیم.',
    },
  },
  {
    slideNumber: 2,
    duration: { en: '1:10', fa: '۱:۱۰' },
    title: {
      en: 'The Research Debate & Why Complex Networks Matter',
      fa: 'اختلاف‌نظر پژوهشی و ضرورت شبکه‌های پیچیده',
    },
    demoCue: {
      en: 'Click through Camp 1, Camp 2, and Camp 3 tabs while contrasting their metric counts and conflicting verdicts.',
      fa: 'به ترتیب روی تب‌های اردوگاه ۱، ۲ و ۳ کلیک کنید تا تفاوت تعداد معیارها و نتایج متضاد مطالعات پیشین دیده شود.',
    },
    script: {
      en: 'Why focus on source-code dependency networks when process metrics from Git history are often strong? Because in many real-world scenarios—such as startups without historical tracking, newly built systems, or privacy-restricted repositories—change history simply does not exist. When only source code is available, dependency networks are our richest structural signal. Back in 2008, Zimmermann and Nagappan showed a 10% gain on Windows Server 2003 using 60 SNA metrics. Yet subsequent studies split into three conflicting camps: some confirmed SNA helps, others like Prateek and Wu argued SNA adds nothing, and others found mixed results. Through a snowball literature survey of 8 prior studies, the authors pinpointed four major gaps: no clear consensus, narrow evaluation on only 1–2 scenarios, completely unexplored Cross-Version and Cross-Project defect-count tasks, and—most critically—nobody had ever separated local Ego network metrics from global whole-graph metrics.',
      fa: 'یک پرسش مهم این است که چرا زمانی که معیارهای فرآیندی (تاریخچه گیت) قدرتمندند، به سراغ شبکه وابستگی کد می‌رویم؟ زیرا در بسیاری از شرایط واقعی مانند استارتاپ‌ها، پروژه‌های تازه یا شرکت‌هایی با محدودیت حریم خصوصی، تاریخچه تغییرات در دسترس نیست و فقط کد منبع داریم. در سال ۲۰۰۸، زیمرمن و ناگاپان با ۶۰ معیار SNA روی Windows Server 2003 به ۱۰ درصد بهبود دست یافتند؛ اما پس از آن پژوهش‌ها به سه اردوگاه متضاد تقسیم شدند: عده‌ای اثر شبکه را تأیید کردند، عده‌ای مانند پراتیک و وو هیچ مزیتی ندیدند و گروه سوم فقط در موارد خاص بهبود مشاهده کردند. مرور سیستماتیک ۸ پژوهش قبلی چهار شکاف اصلی را نشان داد: نبود اجماع، پوشش محدود سناریوها، بررسی‌نشدن شمارش خطا در بین‌نسخه‌ای و بین‌پروژه‌ای، و مهم‌تر از همه، تفکیک‌نشدن معیارهای شبکه خودمحور از شبکه سراسری.',
    },
    transition: {
      en: 'Let us inspect what Ego and Global dependency metrics actually see on a real software graph.',
      fa: 'حالا بیایید روی یک گراف زنده ببینیم معیارهای کد، خودمحور و سراسری دقیقاً چه تفاوتی با هم دارند.',
    },
  },
  {
    slideNumber: 3,
    duration: { en: '1:30', fa: '۱:۳۰' },
    title: {
      en: 'Anatomy of Software Dependency Networks (Live Sandbox)',
      fa: 'کالبدشکافی شبکه‌های وابستگی نرم‌افزار (آزمایشگاه زنده)',
    },
    demoCue: {
      en: 'Select node A (CoreEngine), then switch live from "Code Metrics" -> "Ego Network (EN)" (toggle In/Out/Undir) -> "Global Network (GN)".',
      fa: 'گره A (CoreEngine) را انتخاب کنید و به ترتیب بین «معیارهای کد»، «شبکه خودمحور EN» (با تغییر جهت‌های In/Out) و «شبکه سراسری GN» جابه‌جا شوید.',
    },
    script: {
      en: 'Here is an interactive view of the six metric families evaluated in the paper. First, in Code View, we only inspect isolated file, class, and method attributes—like Lines of Code and Cyclomatic Complexity—completely blind to the edges between modules. Second, when we switch to Ego Network metrics—EN, comprising 40 metrics—we zoom into a module and its immediate 1-hop neighborhood across In-Ego (what it depends on), Out-Ego (what depends on it), and Undirected-Ego graphs, capturing local Size, Ties, Density, 2-Step Reach, and local Brokerage. Third, Global Network metrics—GN, comprising 24 metrics—look at the entire software topology to measure Betweenness, Eigenvector, Closeness, and Structural Holes. Finally, combining Code and SNA gives two hybrid families: Simple Combination (SM, all 118 metrics) and Common Filtered Metrics (COM), which removes multicollinearity using a Variance Inflation Factor threshold of VIF less than 10.',
      fa: 'در این اسلاید تعاملی، شش خانواده معیارهای مقاله را می‌بینیم. در نمای اول یعنی «معیارهای کد» (۵۴ معیار)، هر فایل به‌صورت ایزوله با شاخص‌هایی مثل تعداد خطوط کد و پیچیدگی حلقوی بررسی می‌شود و هیچ اطلاعی از یال‌های گراف ندارد. وقتی به نمای «شبکه خودمحور یا EN» (۴۰ معیار) می‌رویم، همسایگی یک‌گامی ماژول را در سه حالت ورودی، خروجی و بدون‌جهت می‌سنجیم؛ شامل اندازه همسایگی، چگالی محلی و واسطه‌گری محلی. در نمای سوم یعنی «شبکه سراسری یا GN» (۲۴ معیار)، جایگاه ماژول در توپولوژی کل سیستم با مرکزیت میانجی‌گری، بردار ویژه، نزدیکی و حفره‌های ساختاری اندازه‌گیری می‌شود. در نهایت، دو ترکیب هم داریم: ترکیب ساده SM (مجموع ۱۱۸ معیار) و ترکیب فیلترشده COM که با فیلتر عامل تورم واریانس (VIF < 10) هم‌خطی بین معیارها را حذف می‌کند.',
    },
    transition: {
      en: 'Now let us see how rigorously the authors tested these six metric families.',
      fa: 'اکنون ببینیم نویسندگان این شش خانواده معیار را در چه مقیاسی و با چه دقت آماری آزمودند.',
    },
  },
  {
    slideNumber: 4,
    duration: { en: '1:05', fa: '۱:۰۵' },
    title: {
      en: 'Empirical Scale: 9 Projects, 30 Versions & 3×3 Matrix',
      fa: 'مقیاس تجربی: ۹ پروژه، ۳۰ نسخه و ماتریس ۳×۳',
    },
    demoCue: {
      en: 'Toggle the chart sort between "Edges", "Nodes", and "Defect %" to highlight Camel (56,523 edges) and Derby (24.1% avg defects).',
      fa: 'نمودار پروژه‌ها را بین «یال‌ها»، «گره‌ها» و «درصد خطا» جابه‌جا کنید تا مقیاس Camel و نرخ خطای بالای Derby نمایش داده شود.',
    },
    script: {
      en: 'To avoid conclusion instability, the study evaluates 30 versions across 9 diverse open-source Java systems—from Camel with 8,714 modules and over 56,500 dependency edges, down to Groovy with around 670 modules, spanning defect ratios from 2.2% to 33.8%. Every metric family is evaluated across a full 3-by-3 space: three SDP contexts (Within-Project, Cross-Version, and Cross-Project) crossed with three scenarios (Defect-Count, Defect-Classification, and Effort-Aware ranking). Graphs are built with Understand, SNA metrics with Ucinet, and each dataset undergoes 100 out-of-sample bootstrap iterations with GridSearchCV tuning—using Random Forest for Within-Project and Cross-Version, and Log-transformed Naive Bayes or Bayesian Ridge for Cross-Project. Rankings are validated with Friedman plus post-hoc Nemenyi rankscores, alongside Bonferroni-corrected Wilcoxon tests and Cliff’s Delta effect sizes.',
      fa: 'برای جلوگیری از ناپایداری نتایج، آزمایش‌ها روی ۳۰ نسخه از ۹ پروژه متنوع جاوا انجام شد؛ از Camel با ۸٬۷۱۴ ماژول و بیش از ۵۶٬۵۰۰ یال وابستگی گرفته تا Groovy با حدود ۶۷۰ ماژول، و با نرخ خطا از ۲.۲ تا ۳۳.۸ درصد. ارزیابی کل فضای ۳ در ۳ را پوشش می‌دهد: سه زمینه درون‌پروژه‌ای، بین‌نسخه‌ای و بین‌پروژه‌ای در برابر سه سناریوی شمارش خطا، دسته‌بندی خطا و رتبه‌بندی آگاه از تلاش. گراف‌ها با Understand و معیارهای شبکه با Ucinet استخراج شدند، هر آزمایش ۱۰۰ بار با بوت‌استرپ خارج از نمونه تکرار شد، و مقایسه‌ها با آزمون فریدمن و نمینی و اندازه اثر دلتای کلیف (|δ| ≥ 0.33) اعتبارسنجی شدند.',
    },
    transition: {
      en: 'Let us dive into the empirical results, starting with Research Question 1: Within-Project prediction.',
      fa: 'حالا وارد نتایج تجربی شویم و از پرسش پژوهشی اول یعنی پیش‌بینی درون‌پروژه‌ای شروع کنیم.',
    },
  },
  {
    slideNumber: 5,
    duration: { en: '1:25', fa: '۱:۲۵' },
    title: {
      en: 'RQ1: Within-Project Dominance & PCA Information Gain',
      fa: 'پرسش اول: برتری درون‌پروژه‌ای و اثبات اطلاعات مکمل با PCA',
    },
    demoCue: {
      en: 'Switch between Classification, Defect-Count, and Effort-Aware tabs; then drag the Effort Budget slider on the Cost-Effectiveness curve from 10% to 40%.',
      fa: 'بین تب‌های دسته‌بندی، شمارش خطا و آگاه از تلاش جابه‌جا شوید؛ سپس اسلایدر بودجه بازبینی کد را روی منحنی شکل ۱ حرکت دهید.',
    },
    script: {
      en: 'In the Within-Project context, dependency network metrics shine across all three scenarios. For Defect-Count and Defect-Classification, combining Code and SNA—SM and COM—consistently ranks first, outperforming Code alone with medium-or-larger effect size on up to 19 of 30 datasets in AUC and 16 of 30 in MCC. Even more strikingly, in the Effort-Aware scenario, pure SNA wins outright with a perfect 1.00 rankscore on both Effort Reduction and Cost-Effectiveness, beating Code on 21 of 30 datasets while Code scores 0.00. Why does adding SNA help so much? Look at the PCA analysis from Table 5 on the right: Code alone needs 22 principal components to capture 95% of data variance, whereas SM requires 38 and COM requires 34. This mathematically confirms that dependency networks contribute orthogonal, complementary structural information that static code metrics miss.',
      fa: 'در زمینه درون‌پروژه‌ای، معیارهای شبکه در هر سه سناریو می‌درخشند. در شمارش و دسته‌بندی خطا، ترکیب کد و شبکه یعنی SM و COM رتبه اول را می‌گیرند و در AUC روی ۱۹ از ۳۰ و در MCC روی ۱۶ از ۳۰ مجموعه داده بر کد پیروز می‌شوند. نکته شگفت‌انگیزتر در سناریوی آگاه از تلاش است: در اینجا SNA خالص با امتیاز کامل ۱.۰۰ در هر دو شاخص ER و CE روی ۲۱ از ۳۰ مجموعه داده کد را شکست می‌دهد در حالی که امتیاز کد صفر است! اما چرا؟ جدول ۵ و تحلیل PCA پاسخ می‌دهد: کد به‌تنهایی با ۲۲ مؤلفه ۹۵ درصد واریانس داده را توضیح می‌دهد، اما SM به ۳۸ و COM به ۳۴ مؤلفه نیاز دارند؛ یعنی شبکه اطلاعات ساختاری غیرتکراری و مکمل به کد می‌افزاید.',
    },
    transition: {
      en: 'Things get much more surprising when we move across versions in Research Question 2.',
      fa: 'اما وقتی به پرسش دوم و پیش‌بینی بین نسخه‌های متوالی می‌رویم، یک کشف بسیار جالب رخ می‌دهد.',
    },
  },
  {
    slideNumber: 6,
    duration: { en: '1:30', fa: '۱:۳۰' },
    title: {
      en: 'RQ2: Cross-Version Prediction & The Stasis Trap',
      fa: 'پرسش دوم: پیش‌بینی بین‌نسخه‌ای و تله ایستایی (Stasis)',
    },
    demoCue: {
      en: 'Start on "Count: All Modules (Tab. 4)" showing Code winning, then dramatically click "Count: Changed-Status (Tab. 7)" to reveal GN and EN dominating!',
      fa: 'ابتدا روی تب «همه ماژول‌ها» بمانید تا برتری ظاهری کد دیده شود، سپس روی تب «ماژول‌های تغییریافته (جدول ۷)» کلیک کنید تا چرخش کامل به نفع GN و EN نمایش داده شود.',
    },
    script: {
      en: 'In Cross-Version prediction, if we look only at all modules combined, static Code metrics appear to beat SNA on Defect-Count. However, the authors dug deeper and uncovered what we can call the "Stasis Trap." Across 15 of the 21 studied versions, between 50% and 87.6% of modules never change their defective status from one release to the next. Because static code metrics have an extremely high median stasis of 0.97—barely changing between versions—compared to 0.86 for dynamic SNA metrics, Code models win mainly by memorizing unchanged modules. Watch what happens when we isolate Changed-Status modules in Table 7—the exact modules whose risk actually flips between versions: Code collapses, while GN, EN, and SNA dominate, beating Code on up to 21 of 21 datasets in Adjusted R-squared and 20 of 21 in RMSE and MAE! Meanwhile, in Effort-Aware Cross-Version prediction, local Ego Network (EN) and COM take first place.',
      fa: 'در زمینه بین‌نسخه‌ای، در نگاه اول روی کل ماژول‌ها به نظر می‌رسد معیارهای کد در شمارش خطا بهترند. اما نویسندگان با تحلیل عمیق‌تر به پدیده‌ای رسیدند که می‌توان آن را «تله ایستایی» نامید. در ۱۵ نسخه از ۲۱ نسخه، بین ۵۰ تا ۸۷.۶ درصد ماژول‌ها وضعیت خطادار بودنشان نسبت به نسخه قبل هیچ تغییری نمی‌کند. از آنجا که ایستایی میانه معیارهای کد ۰.۹۷ است (در برابر ۰.۸۶ برای شبکه)، مدل‌های کد صرفاً برچسب‌های قبلی را تکرار می‌کنند. اما وقتی در جدول ۷ فقط روی «ماژول‌های تغییریافته» تمرکز می‌کنیم—دقیقاً همان‌هایی که وضعیت خطایشان عوض شده—کد سقوط می‌کند و GN و EN تا ۲۱ از ۲۱ مجموعه داده در Adj R² و ۲۰ از ۲۱ در RMSE و MAE پیروز می‌شوند! همچنین در سناریوی آگاه از تلاش بین‌نسخه‌ای، معیارهای خودمحور EN و COM رتبه اول را می‌گیرند.',
    },
    transition: {
      en: 'What happens when we leave the project completely and predict defects on a brand-new codebase in RQ3?',
      fa: 'حالا اگر پروژه را کاملاً عوض کنیم و مدل را روی یک نرم‌افزار کاملاً جدید بیازماییم (پرسش سوم) چه اتفاقی می‌افتد؟',
    },
  },
  {
    slideNumber: 7,
    duration: { en: '1:05', fa: '۱:۰۵' },
    title: {
      en: 'RQ3: Cross-Project Transfer & Breaking the Ceiling Effect',
      fa: 'پرسش سوم: تعمیم بین‌پروژه‌ای و شکستن اثر سقف',
    },
    demoCue: {
      en: 'Show Effort-Aware (GN winning), then click Defect-Classification to highlight GN winning 24/30 on Brier score and 19/30 on Precision.',
      fa: 'ابتدا تب آگاه از تلاش (پیروزی GN) و سپس تب دسته‌بندی خطا را باز کنید تا برتری GN در Brier (۲۴/۳۰) و Precision (۱۹/۳۰) دیده شود.',
    },
    script: {
      en: 'In Cross-Project defect prediction, training on Project A and testing on a totally different Project B is notoriously hard, and static code metrics hit a well-known "ceiling effect." While Code still leads in Cross-Project Defect-Count, look at who breaks that ceiling in Effort-Aware and probability calibration: Global Network (GN) metrics! GN wins Cross-Project Effort-Aware outright—beating Code on 16 of 30 datasets in Effort Reduction and 10 of 30 in Cost-Effectiveness, while Code gets 0.00. In Classification, GN also outperforms Code on 24 of 30 datasets for Brier score and 19 of 30 for Precision. Why? Because local code styles differ across projects, but global topological roles—like central hubs and structural-hole brokers—carry universal defect risk across any architecture.',
      fa: 'در پیش‌بینی بین‌پروژه‌ای—آموزش روی پروژه A و آزمون روی پروژه کاملاً متفاوت B—معیارهای ایستا به «اثر سقف» می‌رسند. با اینکه کد در شمارش خطا همچنان برتر است، اما ببینید چه کسی این سقف را می‌شکند: معیارهای شبکه سراسری (GN)! در سناریوی آگاه از تلاش بین‌پروژه‌ای، GN برنده مطلق است و در ER روی ۱۶ از ۳۰ و در CE روی ۱۰ از ۳۰ دیتاست کد را شکست می‌دهد. در دسته‌بندی نیز GN در شاخص Brier روی ۲۴ از ۳۰ و در Precision روی ۱۹ از ۳۰ برتر است. دلیل شبکه‌ای آن روشن است: سبک کدنویسی و سیم‌کشی محلی در پروژه‌ها فرق دارد، اما نقش‌های کلان توپولوژیک مانند گره‌های مرکزی و حفره‌های ساختاری در هر معماری نرم‌افزاری گلوگاه خطا هستند.',
    },
    transition: {
      en: 'Now let us put all 9 scenarios together and uncover the deepest complex-networks lesson of this article: Simpson’s Paradox.',
      fa: 'حالا بیایید هر ۹ سناریو را کنار هم بگذاریم و عمیق‌ترین درس شبکه‌های پیچیده در این مقاله یعنی پارادوکس سیمپسون را ببینیم.',
    },
  },
  {
    slideNumber: 8,
    duration: { en: '1:25', fa: '۱:۲۵' },
    title: {
      en: 'Master Scorecard (Table 8) & Simpson’s Paradox',
      fa: 'جدول نهایی (جدول ۸) و پارادوکس سیمپسون در شبکه‌ها',
    },
    demoCue: {
      en: 'Click "CV · E-aware" and "CP · E-aware" in the 3×3 matrix, then toggle "Merged SNA (Prior Work)" vs "Separated EN / GN (This Study)" on the right.',
      fa: 'روی خانه‌های آگاه از تلاش بین‌نسخه‌ای و بین‌پروژه‌ای در ماتریس کلیک کنید، سپس در سمت راست بین «ادغام‌شده» و «تفکیک EN و GN» جابه‌جا شوید.',
    },
    script: {
      en: 'Table 8 summarizes all nine scenarios: SNA metrics—either alone or combined with Code—improve performance in 5 out of 9 scenarios, covering all three contexts. So why did earlier papers disagree so strongly? The authors identify two clear causes. First, studies that dismissed SNA only extracted tiny subsets—just 5 metrics in Wu and 12 in Prateek, compared to 64 here. Second, and most importantly for complex networks, lumping local Ego metrics (EN) and global Whole-Graph metrics (GN) into one merged SNA bucket triggers Simpson’s Paradox! Watch the toggle on the right: when EN and GN are merged, Cross-Version and Cross-Project Effort-Aware CE rankscores both collapse to 0.00—hiding the signal completely. The moment we evaluate local EN and global GN separately, EN wins Cross-Version and GN wins Cross-Project. Mixing distinct network scales can weaken or invert the true structural signal.',
      fa: 'جدول ۸ تصویر نهایی هر ۹ سناریو را نشان می‌دهد: معیارهای شبکه—به تنهایی یا همراه با کد—در ۵ از ۹ سناریو عملکرد را بهبود می‌دهند. پس چرا مطالعات قبلی این‌همه اختلاف داشتند؟ دو دلیل کلیدی وجود دارد: اول، پژوهش‌هایی که نتیجه منفی گرفتند تنها زیرمجموعه بسیار کوچکی از معیارها را استخراج کردند—مثلاً فقط ۵ معیار در وو و ۱۲ معیار در پراتیک در برابر ۶۴ معیار در اینجا. دوم و مهم‌تر از همه از دید شبکه‌های پیچیده، ادغام کورکورانه معیارهای محلی (EN) و سراسری (GN) باعث بروز «پارادوکس سیمپسون» می‌شود! در نمودار سمت راست ببینید: وقتی EN و GN ادغام می‌شوند، امتیاز هر دو به ۰.۰۰ سقوط می‌کند؛ اما به محض تفکیک آن‌ها، EN در بین‌نسخه‌ای و GN در بین‌پروژه‌ای برنده می‌شوند.',
    },
    transition: {
      en: 'Let us translate these findings into practical engineering recommendations and review the study’s limitations.',
      fa: 'اکنون ببینیم این یافته‌ها چه توصیه‌های عملی برای مهندسان دارد و محدودیت‌های پژوهش چیست.',
    },
  },
  {
    slideNumber: 9,
    duration: { en: '0:55', fa: '۰:۵۵' },
    title: {
      en: 'Actionable Implications & Threats to Validity',
      fa: 'توصیه‌های عملی و تهدیدهای اعتبار پژوهش',
    },
    demoCue: {
      en: 'Click through the Construct, External, and Internal validity tabs and point out the bottom LOC-to-defects check (Median Spearman ρ = 0.30).',
      fa: 'روی تب‌های اعتبار سازه، بیرونی و درونی کلیک کنید و به همبستگی پایین ۰.۳۰ بین اندازه کد (LOC) و تعداد خطا اشاره کنید.',
    },
    script: {
      en: 'Two clear implications emerge for researchers and practitioners. First, always consider including dependency network metrics alongside code metrics—surprisingly, recent ICSE and TSE papers omitted them even though extracting them directly from source code with Understand and Ucinet requires minimal extra effort. Second, never treat SNA as one monolithic bag: always evaluate EN and GN separately alongside VIF-filtered combinations. Regarding threats to validity, the authors transparently check construct validity—showing that median Spearman correlation between module size (LOC) and defect count is only 0.30, so models are not just flagging large files. Externally, all 9 projects are Java and effort is measured via LOC, and on small projects combining 118 metrics risks overfitting unless feature selection and bootstrap validation are applied. Internally, process metrics were intentionally excluded because the goal is history-free, source-only prediction.',
      fa: 'دو توصیه عملی روشن از این مقاله به دست می‌آید: نخست، پژوهشگران و تیم‌های نرم‌افزاری باید معیارهای شبکه را کنار کد در نظر بگیرند؛ چرا که استخراج آن‌ها مستقیم از کد با هزینه اندکی ممکن است اما در مقالات اخیر نادیده گرفته شده‌اند. دوم، هرگز EN و GN را فقط به‌صورت ادغام‌شده نسنجید و از فیلتر هم‌خطی VIF استفاده کنید. در بخش اعتبار پژوهش نیز نویسندگان با شفافیت نشان می‌دهند که همبستگی میانه اندازه فایل (LOC) با تعداد خطا فقط ۰.۳۰ است، پس مدل‌ها صرفاً فایل‌های بزرگ را انتخاب نمی‌کنند. محدودیت‌های بیرونی شامل تمرکز بر ۹ پروژه جاوا، سنجش تلاش صرفاً بر مبنای خطوط کد و خطر بیش‌برازش در پروژه‌های کوچک است؛ و در اعتبار درونی نیز حذف معیارهای فرآیندی آگاهانه بوده تا سناریوهای بدون تاریخچه گیت پوشش داده شوند.',
    },
    transition: {
      en: 'To wrap up, let us review the four core takeaways and open the floor for class discussion.',
      fa: 'برای جمع‌بندی، چهار پیام کلیدی مقاله را مرور کنیم و سپس وارد پرسش و پاسخ کلاسی شویم.',
    },
  },
  {
    slideNumber: 10,
    duration: { en: '0:55', fa: '۰:۵۵' },
    title: {
      en: 'Conclusions & Class Discussion',
      fa: 'جمع‌بندی نهایی و پرسش‌های بحث کلاسی',
    },
    demoCue: {
      en: 'Point to the GitHub replication link, then expand one of the 3 discussion questions on the right to spark audience engagement.',
      fa: 'به لینک بسته تکرارپذیری گیت‌هاب اشاره کنید و سپس یکی از ۳ پرسش سمت راست را باز کنید تا بحث کلاسی آغاز شود.',
    },
    script: {
      en: 'To summarize in four takeaways: First, dependency networks add genuine orthogonal information to static code metrics—dramatically improving Within-Project classification, count, and effort-aware inspection. Second, across versions, network metrics catch real defect-status transitions hidden behind code-metric stasis. Third, across projects, Global Network centrality breaks the ceiling effect of code metrics. And fourth, separating local Ego views from global topology resolves Simpson’s Paradox and explains a decade of conflicting literature. All replication scripts and data are openly available on GitHub. Thank you very much for listening—I would love to hear your thoughts on any of these three discussion questions!',
      fa: 'برای جمع‌بندی در چهار نکته کلیدی: اول، شبکه‌های وابستگی اطلاعات مکمل واقعی به کد می‌افزایند و در پیش‌بینی درون‌پروژه‌ای به‌ویژه آگاه از تلاش (۲۱ از ۳۰) درخشان‌اند. دوم، در گذر نسخه‌ها، معیارهای شبکه تغییرات واقعی وضعیت خطا را که پشت ایستایی کد پنهان شده‌اند آشکار می‌کنند. سوم، در انتقال بین‌پروژه‌ای، توپولوژی سراسری (GN) اثر سقف کد را می‌شکند. و چهارم، تفکیک دیدگاه محلی (EN) از سراسری (GN) با حل پارادوکس سیمپسون، یک دهه اختلاف پژوهشی را توضیح می‌دهد. کدها و داده‌های تکرارپذیری مقاله در گیت‌هاب منتشر شده‌اند. از توجه شما بسیار سپاسگزارم و آماده شنیدن دیدگاه‌ها و پرسش‌های شما هستم!',
    },
    transition: {
      en: 'End of presentation — invite questions from the class.',
      fa: 'پایان ارائه — آغاز پرسش و پاسخ با دانشجویان و استاد.',
    },
  },
];

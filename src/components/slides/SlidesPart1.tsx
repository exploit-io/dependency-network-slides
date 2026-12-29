import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  Lang,
  LITERATURE_CAMPS,
  METRIC_FAMILY_META,
  PCA_COMPONENTS,
  STUDIED_PROJECTS,
  WP_DATA,
} from '../../data/presentationData';
import { HeroDependencyGraph } from '../visuals/HeroDependencyGraph';
import { NetworkAnatomySandbox } from '../visuals/NetworkAnatomySandbox';
import { RankscoreChart } from '../visuals/RankscoreChart';
import { CostEffectivenessCurve } from '../visuals/CostEffectivenessCurve';

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
};

/* =========================================================
   SLIDE 1 — Cover & Core Complex-Networks Thesis
   ========================================================= */
export function Slide1Cover({
  lang,
  onStart,
}: {
  lang: Lang;
  onStart: () => void;
}) {
  const isFa = lang === 'fa';
  return (
    <div className="flex flex-col justify-between h-full gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch flex-1">
        {/* Left Hero Editorial Copy */}
        <motion.div {...fadeUp} className="lg:col-span-6 flex flex-col justify-center gap-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
            <span>IEEE Transactions on Software Engineering</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-data">DOI: 10.1109/TSE.2021.3131950</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.16]">
            {isFa
              ? 'بازنگری تأثیر معیارهای شبکه وابستگی بر پیش‌بینی خطاهای نرم‌افزاری'
              : 'Revisiting the Impact of Dependency Network Metrics on Software Defect Prediction'}
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            {isFa
              ? 'مدل‌سازی کد منبع به‌عنوان یک شبکه پیچیده (ماژول‌ها = گره‌ها، وابستگی‌های فراخوانی و داده = یال‌ها) برای حل یک دهه اختلاف‌نظر درباره ارزش معیارهای تحلیل شبکه اجتماعی (SNA) در برابر معیارهای سنتی کد.'
              : 'Modeling source code as a complex dependency network (modules as nodes, call & data dependencies as edges) to resolve a decade-long debate on whether Social Network Analysis (SNA) metrics outperform static code metrics.'}
          </p>

          <div className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
            <div className="font-semibold text-slate-900 dark:text-slate-100">
              {isFa
                ? 'لینا گونگ، گوپی کریشنان راجبهادر، احمد ای. حسن، شوجوان جیانگ'
                : 'Lina Gong, Gopi Krishnan Rajbahadur, Ahmed E. Hassan, Shujuan Jiang'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isFa
                ? 'دانشگاه هوانوردی و فضانوردی نانجینگ · دانشگاه کوئینز کانادا · دانشگاه معدن و فناوری چین'
                : 'NUAA & CUMT (China) · SAIL Lab, Queen’s University (Canada)'}
            </div>
          </div>

          <div className="pt-2 flex items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-sky-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{isFa ? 'آغاز ارائه تعاملی' : 'Start Presentation'}</span>
              {isFa ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {isFa ? '۱۰ اسلاید · دوزبانه فارسی و انگلیسی' : '10 slides · English & Persian'}
            </span>
          </div>
        </motion.div>

        {/* Right Interactive Network Graph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <HeroDependencyGraph lang={lang} />
        </motion.div>
      </div>

      {/* Bottom 4-Column Key Study Facts Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        {[
          {
            val: '9 / 30',
            label: isFa ? 'پروژه متن‌باز جاوا / نسخه' : 'Open-source Java projects / versions',
          },
          {
            val: '64 vs 54',
            label: isFa ? 'معیار شبکه SNA (۴۰ EN + ۲۴ GN) برابر کد' : 'SNA metrics (40 EN + 24 GN) vs Code',
          },
          {
            val: '5 / 9',
            label: isFa ? 'سناریوی SDP بهبودیافته با شبکه' : 'SDP scenarios improved by SNA',
          },
          {
            val: 'EN ≠ GN',
            label: isFa ? 'لزوم تفکیک شبکه خودمحور و سراسری' : 'Local Ego & Global topology act differently',
          },
        ].map((stat) => (
          <div key={stat.val} className="space-y-0.5">
            <div className="font-mono-data text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              {stat.val}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 2 — The Research Paradox & Why Complex Networks?
   ========================================================= */
export function Slide2Motivation({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [activeCamp, setActiveCamp] = useState<string>('positive');
  const currentCamp = LITERATURE_CAMPS.find((c) => c.id === activeCamp) ?? LITERATURE_CAMPS[0];

  const gaps = [
    {
      num: '01',
      title: isFa ? 'نبود اجماع علمی' : 'No Clear Consensus',
      body: isFa
        ? 'پژوهش‌های پیشین در زمینه‌های یکسان به نتایج کاملاً متضاد رسیدند (مثلاً Prateek در برابر Premraj).'
        : 'Prior studies on identical contexts reached contradictory verdicts (e.g., Prateek vs. Premraj).',
    },
    {
      num: '02',
      title: isFa ? 'پوشش محدود سناریوها' : 'Fragmented Scope',
      body: isFa
        ? 'اکثر مطالعات تنها ۱ یا ۲ سناریو را با مجموعه‌داده‌ها و مدل‌های متفاوت بررسی کردند.'
        : 'Most prior studies examined only 1–2 scenarios with incompatible datasets and learners.',
    },
    {
      num: '03',
      title: isFa ? 'سناریوهای بررسی‌نشده' : 'Unexplored Territory',
      body: isFa
        ? 'شمارش تعداد خطا (Defect-Count) در زمینه‌های بین‌نسخه‌ای و بین‌پروژه‌ای هرگز بررسی نشده بود.'
        : 'Defect-Count prediction in Cross-Version and Cross-Project contexts remained completely unexplored.',
    },
    {
      num: '04',
      title: isFa ? 'ادغام کورکورانه EN و GN' : 'Conflating Local & Global Networks',
      body: isFa
        ? 'هیچ‌یک از ۸ مطالعه پیشین، معیارهای شبکه خودمحور (EN) و سراسری (GN) را به‌صورت جداگانه بررسی نکرد.'
        : 'None of the 8 prior studies evaluated Ego (local) and Global (whole-system) network metrics separately.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: Why Source-Only + Conflicting Literature (Table 1) */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="space-y-2">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'جدول ۱ مقاله · مرور سیستماتیک ۸ پژوهش پیشین' : 'Paper Table 1 · Snowball Survey of 8 Prior Studies'}
          </div>
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            {isFa
              ? 'سه اردوگاه متضاد پس از مطالعه زیمرمن و ناگاپان (۲۰۰۸)'
              : 'Three Conflicting Camps Since Zimmermann & Nagappan (2008)'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isFa
              ? 'وقتی تاریخچه گیت در دسترس نیست (استارتاپ‌ها، محرمانگی یا هزینه جمع‌آوری معیارهای فرآیندی)، تنها کد منبع در اختیار ماست. آیا استخراج گراف وابستگی از کد واقعاً ارزشش را دارد؟'
              : 'When software history is unavailable (startups, privacy constraints, or process-metric cost), only source code exists. Does mining its dependency graph truly beat static code metrics?'}
          </p>
        </div>

        {/* Interactive Camp Selector */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {LITERATURE_CAMPS.map((camp) => (
              <button
                key={camp.id}
                type="button"
                onClick={() => setActiveCamp(camp.id)}
                className={`px-3 py-2 rounded-md text-xs font-medium text-start transition-colors cursor-pointer ${
                  activeCamp === camp.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {camp.label[lang]}
              </button>
            ))}
          </div>

          <motion.div
            key={currentCamp.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-sm text-slate-900 dark:text-white">
                {currentCamp.verdict[lang]}
              </span>
              <span className="font-mono-data text-xs text-sky-700 dark:text-sky-400">
                {currentCamp.studies.join(' · ')}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">{currentCamp.examples[lang]}</p>
            <div className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {isFa ? 'نکته شبکه‌ای کلیدی: ' : 'Key Network Clue: '}
              </span>
              {currentCamp.metricCountNote[lang]}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right: 4 Gaps Solved by This Study */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          {isFa ? 'چهار شکاف پژوهشی که این مقاله برطرف می‌کند' : 'Four Shortcomings Addressed by Gong et al.'}
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 flex-1 flex flex-col justify-between">
          {gaps.map((g, i) => (
            <motion.div
              key={g.num}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="py-3 first:pt-0 last:pb-0 flex gap-3.5"
            >
              <span className="font-mono-data text-sm font-semibold text-sky-600 dark:text-sky-400 shrink-0 pt-0.5">
                {g.num}.
              </span>
              <div className="space-y-0.5">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{g.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{g.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 3 — Anatomy of Software Dependency Networks (Sandbox)
   ========================================================= */
export function Slide3Anatomy({ lang }: { lang: Lang }) {
  return <NetworkAnatomySandbox lang={lang} />;
}

/* =========================================================
   SLIDE 4 — Benchmark Dataset (Table 3) & Study Design (Fig 2)
   ========================================================= */
export function Slide4StudyDesign({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [sortBy, setSortBy] = useState<'edges' | 'modules' | 'defects'>('edges');

  const sortedProjects = [...STUDIED_PROJECTS].sort((a, b) => {
    if (sortBy === 'edges') return b.maxEdges - a.maxEdges;
    if (sortBy === 'modules') return b.maxModules - a.maxModules;
    return b.avgDefectivePct - a.avgDefectivePct;
  });

  const maxVal =
    sortBy === 'edges'
      ? Math.max(...STUDIED_PROJECTS.map((p) => p.maxEdges))
      : sortBy === 'modules'
      ? Math.max(...STUDIED_PROJECTS.map((p) => p.maxModules))
      : Math.max(...STUDIED_PROJECTS.map((p) => p.avgDefectivePct));

  const pipelineSteps = [
    {
      n: '01',
      title: isFa ? 'استخراج معیارها' : 'Metrics Extraction',
      desc: isFa ? 'Understand برای گراف و کد + Ucinet برای ۶۴ معیار SNA' : 'Understand for code/graphs + Ucinet for 64 SNA metrics',
    },
    {
      n: '02',
      title: isFa ? 'بوت‌استرپ ۱۰۰باره' : '100× Out-of-Sample Bootstrap',
      desc: isFa ? 'تولید ۱۰۰ مجموعه آموزش/آزمون برای پایداری آماری' : '100 train/test resamples per dataset for statistical rigor',
    },
    {
      n: '03',
      title: isFa ? 'پیش‌پردازش و مدل‌سازی' : 'Preprocessing & Learners',
      desc: isFa
        ? 'نرمال‌سازی + Random Forest (درون‌پروژه‌ای/بین‌نسخه‌ای) · Log + NaiveBayes/BayesianRidge (بین‌پروژه‌ای)'
        : 'Normalized + Random Forest (WP/CV) · Log + NaiveBayes / BayesianRidge (CP)',
    },
    {
      n: '04',
      title: isFa ? 'آزمون‌های آماری دقیق' : 'Statistical Validation',
      desc: isFa
        ? 'فریدمن + نمینی (Rankscore) · ویلکاکسون بونفرونی (p < 0.05) + دلتای کلیف (|δ| ≥ 0.33)'
        : 'Friedman + Nemenyi Rankscore · Bonferroni Wilcoxon (p < 0.05) + Cliff’s δ ≥ 0.33',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: Interactive 9 Projects Network Scale Chart */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isFa ? 'جدول ۳ · ۹ پروژه متن‌باز جاوا (۳۰ نسخه)' : 'Table 3 · 9 Open-Source Java Systems (30 Versions)'}
            </div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {isFa ? 'مقیاس شبکه‌های وابستگی مطالعه‌شده' : 'Scale of Studied Dependency Networks'}
            </h3>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
            {[
              { id: 'edges', en: 'Edges', fa: 'یال‌ها' },
              { id: 'modules', en: 'Nodes', fa: 'گره‌ها' },
              { id: 'defects', en: 'Defect %', fa: 'درصد خطا' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSortBy(tab.id as 'edges' | 'modules' | 'defects')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  sortBy === tab.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isFa ? tab.fa : tab.en}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 py-3 flex-1 flex flex-col justify-center">
          {sortedProjects.map((proj) => {
            const val =
              sortBy === 'edges' ? proj.maxEdges : sortBy === 'modules' ? proj.maxModules : proj.avgDefectivePct;
            const ratio = val / maxVal;
            return (
              <div key={proj.name} className="grid grid-cols-12 gap-2 items-center text-xs">
                <div className="col-span-3 sm:col-span-3 flex items-baseline justify-between gap-1">
                  <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">{proj.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono-data">{proj.versions}v</span>
                </div>
                <div className="col-span-6 sm:col-span-6 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      sortBy === 'defects'
                        ? 'bg-red-500'
                        : sortBy === 'edges'
                        ? 'bg-sky-600 dark:bg-sky-500'
                        : 'bg-emerald-600 dark:bg-emerald-500'
                    }`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: Math.max(0.06, ratio) }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: isFa ? 'right' : 'left' }}
                  />
                </div>
                <div className="col-span-3 sm:col-span-3 text-end font-mono-data tabular-nums text-slate-700 dark:text-slate-300">
                  {sortBy === 'defects' ? `${proj.avgDefectivePct.toFixed(1)}%` : val.toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
          {isFa
            ? 'تنوع بالا در دامنه (پایگاه‌داده، موتور جستجو، پیام‌رسان)، اندازه (۶۳ تا ۵۲۹ هزار خط کد) و نرخ خطا (۲.۲٪ تا ۳۳.۸٪).'
            : 'High diversity in domain, size (63.5K–529K LOC), release gaps (2–51 months), and defect ratios (2.2%–33.8%).'}
        </div>
      </div>

      {/* Right: 3x3 Evaluation Space + 4-Stage Pipeline */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="space-y-2.5">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'پوشش جامع ۹ سناریوی ارزیابی (۳ زمینه × ۳ هدف)' : 'Comprehensive 3 × 3 Evaluation Space'}
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-white">
                {isFa ? '۳ زمینه (Contexts)' : '3 SDP Contexts'}
              </div>
              <ul className="space-y-0.5 text-slate-600 dark:text-slate-300">
                <li>{isFa ? '• درون‌پروژه‌ای (WP)' : '• Within-project (WP)'}</li>
                <li>{isFa ? '• بین‌نسخه‌ای (CV)' : '• Cross-version (CV)'}</li>
                <li>{isFa ? '• بین‌پروژه‌ای (CP)' : '• Cross-project (CP)'}</li>
              </ul>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-white">
                {isFa ? '۳ سناریو (Scenarios)' : '3 SDP Scenarios'}
              </div>
              <ul className="space-y-0.5 text-slate-600 dark:text-slate-300">
                <li>{isFa ? '• شمارش خطا (Count)' : '• Defect-count'}</li>
                <li>{isFa ? '• دسته‌بندی (Class)' : '• Defect-classification'}</li>
                <li>{isFa ? '• آگاه از تلاش (Effort)' : '• Effort-aware (CE/ER)'}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {isFa ? 'پایپ‌لاین آزمایشی (شکل ۲ مقاله)' : 'Experimental Pipeline (Paper Fig. 2)'}
          </div>
          <div className="space-y-2">
            {pipelineSteps.map((s) => (
              <div key={s.n} className="flex gap-2.5 text-xs">
                <span className="font-mono-data font-semibold text-sky-600 dark:text-sky-400 shrink-0">{s.n}</span>
                <div>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{s.title}: </span>
                  <span className="text-slate-600 dark:text-slate-300">{s.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 5 — RQ1: Within-Project Dominance & PCA Proof
   ========================================================= */
export function Slide5RQ1({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [scenario, setScenario] = useState<'classification' | 'count' | 'effort'>('effort');

  const scenarioLabels = {
    classification: isFa ? 'دسته‌بندی خطا' : 'Defect-Classification',
    count: isFa ? 'شمارش خطا' : 'Defect-Count',
    effort: isFa ? 'آگاه از تلاش' : 'Effort-Aware',
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: Interactive RQ1 Rankscore Explorer */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs">
            {(['classification', 'count', 'effort'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScenario(s)}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scenario === s
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {scenarioLabels[s]}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {scenario === 'effort'
              ? isFa
                ? 'برنده قاطع: SNA خالص (۲۱/۳۰)'
                : 'Winner: Pure SNA (21/30 wins)'
              : isFa
              ? 'برنده: ترکیب کد + شبکه (SM & COM)'
              : 'Winners: SM & COM (Code + SNA)'}
          </span>
        </div>

        <RankscoreChart
          rows={WP_DATA[scenario]}
          lang={lang}
          highlightFamilies={scenario === 'effort' ? ['SNA', 'EN'] : ['SM', 'COM']}
          caption={isFa ? '۳۰ نسخه درون‌پروژه‌ای' : '30 Within-Project datasets'}
        />

        {/* Takeaway Strip */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {scenario === 'effort' ? (
            isFa ? (
              <>
                <strong className="text-slate-900 dark:text-white">نتیجه ۲:</strong> در سناریوی آگاه از تلاش، مدل‌های مبتنی بر{' '}
                <strong className="text-cyan-700 dark:text-cyan-400">SNA خالص</strong> در هر دو معیار ER و CE رتبه ۱.۰۰ می‌گیرند و در{' '}
                <span className="font-mono-data font-semibold">۲۱ از ۳۰</span> مجموعه داده بر کد پیروز می‌شوند (امتیاز کد: ۰.۰۰).
              </>
            ) : (
              <>
                <strong className="text-slate-900 dark:text-white">Result 2:</strong> Pure{' '}
                <strong className="text-cyan-700 dark:text-cyan-400">SNA</strong> achieves rankscore{' '}
                <span className="font-mono-data font-semibold">1.00</span> on both ER & CE, beating Code on{' '}
                <span className="font-mono-data font-semibold">21 / 30</span> datasets (Code scores 0.00). Even EN (18–19/30) and GN (15–18/30) beat Code alone.
              </>
            )
          ) : isFa ? (
            <>
              <strong className="text-slate-900 dark:text-white">نتیجه ۱:</strong> در دسته‌بندی و شمارش خطا، ترکیب{' '}
              <strong className="text-indigo-700 dark:text-indigo-400">SM و COM</strong> بهترین عملکرد را دارند (در AUC روی ۱۹/۳۰، MCC روی ۱۶/۳۰ و Recall روی ۱۵/۳۰ برتر از کد).
            </>
          ) : (
            <>
              <strong className="text-slate-900 dark:text-white">Result 1:</strong> Combined{' '}
              <strong className="text-indigo-700 dark:text-indigo-400">SM & COM</strong> consistently top Defect-Count & Classification—outperforming Code on{' '}
              <span className="font-mono-data font-semibold">19/30</span> (AUC),{' '}
              <span className="font-mono-data font-semibold">16/30</span> (MCC), and{' '}
              <span className="font-mono-data font-semibold">15/30</span> (Recall) datasets.
            </>
          )}
        </div>
      </div>

      {/* Right: PCA Proof (Table 5) + Interactive CE Curve (Fig 1) */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        {/* Table 5 PCA Informativeness */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {isFa ? 'جدول ۵ · تحلیل PCA برای توضیح ۹۵٪ واریانس داده' : 'Table 5 · PCA Components for 95% Data Variance'}
            </div>
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              {isFa ? 'چرا ترکیب کد و شبکه برتر است؟ (اطلاعات مکمل)' : 'Why Does SNA Help? Complementary Information'}
            </h4>
          </div>
          <div className="space-y-2">
            {PCA_COMPONENTS.map((item) => {
              const meta = METRIC_FAMILY_META[item.family];
              return (
                <div key={item.family} className="grid grid-cols-12 gap-2 items-center text-xs">
                  <span className="col-span-2 font-mono-data font-semibold text-slate-800 dark:text-slate-200">
                    {item.family}
                  </span>
                  <div className="col-span-8 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: meta.color, transformOrigin: isFa ? 'right' : 'left' }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: item.components / 40 }}
                      transition={{ duration: 0.45 }}
                    />
                  </div>
                  <span className="col-span-2 text-end font-mono-data tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                    {item.components}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isFa
              ? 'کد به‌تنهایی ۲۲ مؤلفه دارد، اما SM به ۳۸ و COM به ۳۴ مؤلفه نیاز دارند؛ یعنی شبکه اطلاعات غیرتکراری اضافه می‌کند.'
              : 'Code alone needs 22 components, whereas SM needs 38 and COM 34—confirming SNA adds orthogonal structural signal.'}
          </p>
        </div>

        {/* Interactive Cost-Effectiveness Curve */}
        <CostEffectivenessCurve lang={lang} />
      </div>
    </div>
  );
}

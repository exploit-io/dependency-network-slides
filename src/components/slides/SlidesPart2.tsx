import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import {
  CP_DATA,
  CV_ALL_COUNT,
  CV_CHANGED_COUNT,
  CV_EFFORT,
  DISCUSSION_PROMPTS,
  Lang,
  TABLE8_MATRIX,
} from '../../data/presentationData';
import { RankscoreChart } from '../visuals/RankscoreChart';

/* =========================================================
   SLIDE 6 — RQ2: Cross-Version & The Stasis Trap
   ========================================================= */
export function Slide6RQ2({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [view, setView] = useState<'all' | 'changed' | 'effort'>('changed');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: Interactive Flip between All Modules vs Changed-Status Modules */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs">
            {[
              { id: 'all', en: 'Count: All Modules (Tab. 4)', fa: 'شمارش: همه ماژول‌ها (جدول ۴)' },
              { id: 'changed', en: 'Count: Changed-Status (Tab. 7)', fa: 'شمارش: ماژول‌های تغییریافته (جدول ۷)' },
              { id: 'effort', en: 'Effort-Aware (Tab. 4)', fa: 'آگاه از تلاش (جدول ۴)' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setView(t.id as 'all' | 'changed' | 'effort')}
                className={`px-2.5 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  view === t.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isFa ? t.fa : t.en}
              </button>
            ))}
          </div>
        </div>

        <RankscoreChart
          rows={view === 'all' ? CV_ALL_COUNT : view === 'changed' ? CV_CHANGED_COUNT : CV_EFFORT}
          lang={lang}
          highlightFamilies={view === 'all' ? ['Code'] : view === 'changed' ? ['GN', 'EN', 'SNA'] : ['EN', 'COM']}
          caption={isFa ? '۲۱ نسخه بین‌نسخه‌ای' : '21 Cross-Version datasets'}
        />

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {view === 'all' ? (
            isFa ? (
              <>
                <strong className="text-amber-700 dark:text-amber-400">ظاهر فریبنده (جدول ۴):</strong> در حالت کل ماژول‌ها، معیارهای کد در ۳ از ۴ شاخص شمارش خطا پیروز می‌شوند. روی تب{' '}
                <strong>«ماژول‌های تغییریافته»</strong> کلیک کنید تا دلیل پنهان را ببینید!
              </>
            ) : (
              <>
                <strong className="text-amber-700 dark:text-amber-400">Apparent Winner (Table 4):</strong> Across all modules, Code wins 3/4 Defect-Count measures. Switch to{' '}
                <strong>Changed-Status Modules</strong> to see why this is a statistical illusion!
              </>
            )
          ) : view === 'changed' ? (
            isFa ? (
              <>
                <strong className="text-sky-700 dark:text-sky-400">کشف کلیدی (نتیجه ۸ · جدول ۷):</strong> وقتی روی ماژول‌هایی تمرکز کنیم که وضعیت خطایشان بین دو نسخه واقعاً تغییر کرده،{' '}
                <strong>GN و EN و SNA</strong> کد را شکست می‌دهند: GN در Adj R² روی{' '}
                <span className="font-mono-data font-semibold">۲۱/۲۱</span> و در RMSE روی{' '}
                <span className="font-mono-data font-semibold">۲۰/۲۱</span> و EN در MAE روی{' '}
                <span className="font-mono-data font-semibold">۲۰/۲۱</span> دیتاست پیروزند!
              </>
            ) : (
              <>
                <strong className="text-sky-700 dark:text-sky-400">Breakthrough (Result 8 · Table 7):</strong> On modules whose defect status actually flips across versions,{' '}
                <strong>GN, EN & SNA</strong> decisively beat Code: GN wins Adj R² on{' '}
                <span className="font-mono-data font-semibold">21/21</span> & RMSE on{' '}
                <span className="font-mono-data font-semibold">20/21</span>; EN wins MAE on{' '}
                <span className="font-mono-data font-semibold">20/21</span>!
              </>
            )
          ) : isFa ? (
            <>
              <strong className="text-emerald-700 dark:text-emerald-400">نتیجه ۶ (آگاه از تلاش):</strong> معیارهای محلی{' '}
              <strong>EN</strong> و ترکیبی <strong>COM</strong> بهترین عملکرد را دارند، در حالی که SNA ادغام‌شده و کد هر دو امتیاز ۰.۰۰ می‌گیرند!
            </>
          ) : (
            <>
              <strong className="text-emerald-700 dark:text-emerald-400">Result 6 (Effort-Aware):</strong> Local{' '}
              <strong>EN</strong> (10/21 ER, 8/21 CE) and <strong>COM</strong> (11/21 ER) rank #1, while merged SNA and Code both drop to 0.00!
            </>
          )}
        </div>
      </div>

      {/* Right: The Stasis Trap Explainer (Table 6 + Stasis Comparison) */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="space-y-2">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'جدول ۶ و تحلیل ایستایی (بخش ۵.۲.۲)' : 'Table 6 & Stasis Analysis (Section 5.2.2)'}
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {isFa ? 'تله «ایستایی» (Stasis) در تکامل نرم‌افزار' : 'The “Stasis Trap” Across Software Versions'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {isFa
              ? 'در ۱۵ نسخه از ۲۱ نسخه مطالعه‌شده، بین ۵۰٪ تا ۸۷.۶٪ ماژول‌ها هیچ تغییر وضعیتی در خطادار بودن نمی‌دهند. معیارهای کد روی این ماژول‌ها تقریباً ثابت می‌مانند و مدل صرفاً گذشته را تکرار می‌کند.'
              : 'In 15 of 21 versions, 50%–87.6% of modules keep the exact same defect status. Static code metrics barely move, allowing Code models to simply repeat past labels.'}
          </p>
        </div>

        {/* Visual Stasis Comparison Meter */}
        <div className="space-y-4 py-3 border-t border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono-data">
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                {isFa ? 'ایستایی میانه معیارهای کد' : 'Code Metrics Median Stasis'}
              </span>
              <span className="font-bold text-slate-900 dark:text-white">0.97</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <motion.div
                className="h-full bg-amber-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 0.97 }}
                transition={{ duration: 0.5 }}
                style={{ transformOrigin: isFa ? 'right' : 'left' }}
              />
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono-data">
              {isFa ? 'بازه بسیار محدود: [0.60 , 1.00] — مقاوم به تغییر' : 'Narrow range: [0.60, 1.00] — nearly frozen'}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono-data">
              <span className="font-semibold text-sky-700 dark:text-sky-400">
                {isFa ? 'ایستایی میانه معیارهای شبکه (SNA)' : 'SNA Metrics Median Stasis'}
              </span>
              <span className="font-bold text-slate-900 dark:text-white">0.86</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <motion.div
                className="h-full bg-sky-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 0.86 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ transformOrigin: isFa ? 'right' : 'left' }}
              />
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono-data">
              {isFa ? 'بازه پویا: [-1.00 , 1.00] · p < 0.05, δ = 0.30' : 'Dynamic range: [-1.00, 1.00] · p < 0.05, δ = 0.30'}
            </div>
          </div>
        </div>

        {/* Example Version Split from Table 6 */}
        <div className="space-y-2 text-xs">
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {isFa ? 'نمونه نسبت ماژول‌ها در نسخه‌ها (جدول ۶):' : 'Sample Module Status Split (Table 6):'}
          </div>
          {[
            { name: 'Lucene 3.0.0', unch: 87.6, chg: 10.8, nw: 1.6 },
            { name: 'Camel 2.10.0', unch: 86.5, chg: 2.8, nw: 10.7 },
            { name: 'ActiveMQ 5.2.0', unch: 84.3, chg: 10.0, nw: 5.7 },
          ].map((v) => (
            <div key={v.name} className="space-y-1">
              <div className="flex justify-between font-mono-data text-[11px] text-slate-600 dark:text-slate-300">
                <span>{v.name}</span>
                <span>
                  {v.unch}% / {v.chg}% / {v.nw}%
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden flex bg-slate-100 dark:bg-slate-800">
                <div style={{ width: `${v.unch}%` }} className="bg-slate-400 dark:bg-slate-600" />
                <div style={{ width: `${v.chg}%` }} className="bg-sky-500" />
                <div style={{ width: `${v.nw}%` }} className="bg-emerald-500" />
              </div>
            </div>
          ))}
          <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
            {isFa
              ? 'خاکستری: بدون‌تغییر · آبی: تغییر وضعیت (قلمرو GN/EN) · سبز: ماژول جدید'
              : 'Slate: Unchanged · Blue: Changed-status (GN/EN win) · Green: New'}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 7 — RQ3: Cross-Project Transfer & Breaking the Ceiling
   ========================================================= */
export function Slide7RQ3({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [scenario, setScenario] = useState<'effort' | 'classification' | 'count'>('effort');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: Cross-Project Rankscores */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs">
            {[
              { id: 'effort', en: 'Effort-Aware', fa: 'آگاه از تلاش' },
              { id: 'classification', en: 'Defect-Classification', fa: 'دسته‌بندی خطا' },
              { id: 'count', en: 'Defect-Count', fa: 'شمارش خطا' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setScenario(t.id as 'effort' | 'classification' | 'count')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scenario === t.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isFa ? t.fa : t.en}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-sky-700 dark:text-sky-400">
            {scenario === 'effort'
              ? isFa
                ? 'برنده مطلق: شبکه سراسری GN'
                : 'Winner: Global Network (GN)'
              : scenario === 'classification'
              ? isFa
                ? 'GN برتر در Brier (۲۴/۳۰) و Precision (۱۹/۳۰)'
                : 'GN excels on Brier (24/30) & Precision (19/30)'
              : isFa
              ? 'برنده: معیارهای کد'
              : 'Winner: Static Code Metrics'}
          </span>
        </div>

        <RankscoreChart
          rows={CP_DATA[scenario]}
          lang={lang}
          highlightFamilies={scenario === 'effort' ? ['GN'] : scenario === 'classification' ? ['GN', 'Code'] : ['Code']}
          caption={isFa ? 'مدل Log + NaiveBayes / BayesianRidge (۸۰۰ تکرار)' : 'Log + NaiveBayes / BayesianRidge (800 runs/dataset)'}
        />

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {scenario === 'effort' ? (
            isFa ? (
              <>
                <strong className="text-sky-700 dark:text-sky-400">نتیجه ۱۱:</strong> در انتقال بین پروژه‌های کاملاً متفاوت، تنها{' '}
                <strong>شبکه سراسری (GN)</strong> در هر دو معیار ER (۱۶/۳۰) و CE (۱۰/۳۰) پیشتاز است، در حالی که کد امتیاز ۰.۰۰ می‌گیرد.
              </>
            ) : (
              <>
                <strong className="text-sky-700 dark:text-sky-400">Result 11:</strong> Across completely different projects,{' '}
                <strong>Global Network (GN)</strong> outperforms every other family in Effort-Aware ranking—beating Code on{' '}
                <span className="font-mono-data font-semibold">16/30</span> (ER) and{' '}
                <span className="font-mono-data font-semibold">10/30</span> (CE) datasets while Code scores 0.00.
              </>
            )
          ) : scenario === 'classification' ? (
            isFa ? (
              <>
                <strong className="text-slate-900 dark:text-white">نتیجه ۱۰:</strong> کد در AUC، MCC و Recall هم‌سطح یا کمی بهتر است، اما{' '}
                <strong className="text-sky-700 dark:text-sky-400">GN</strong> در کالیبراسیون احتمال (Brier روی ۲۴/۳۰) و دقت (Precision روی ۱۹/۳۰) برتری چشمگیری دارد.
              </>
            ) : (
              <>
                <strong className="text-slate-900 dark:text-white">Result 10:</strong> Code matches or leads on AUC, MCC & Recall, whereas{' '}
                <strong className="text-sky-700 dark:text-sky-400">GN</strong> achieves dramatic gains in Brier score (
                <span className="font-mono-data font-semibold">24/30</span>) and Precision (
                <span className="font-mono-data font-semibold">19/30</span>).
              </>
            )
          ) : isFa ? (
            <>
              <strong className="text-amber-700 dark:text-amber-400">نتیجه ۹:</strong> در شمارش تعداد خطا در زمینه بین‌پروژه‌ای، معیارهای کد در تمام شاخص‌ها بهتر عمل می‌کنند (برتری سایر خانواده‌ها در کمتر از ۴ دیتاست).
            </>
          ) : (
            <>
              <strong className="text-amber-700 dark:text-amber-400">Result 9:</strong> For Cross-Project Defect-Count, Code metrics outperform all other families across all 4 measures (fewer than 4/30 datasets favor SNA).
            </>
          )}
        </div>
      </div>

      {/* Right: Visual Diagram of Cross-Project Topology Transfer & Ceiling Effect */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 gap-4">
        <div className="space-y-1.5">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'تحلیل شبکه‌ای (بخش ۵.۳.۲)' : 'Complex-Network Mechanism (Section 5.3.2)'}
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {isFa ? 'چرا GN «اثر سقف» کد را می‌شکند؟' : 'How GN Breaks the Code-Metric Ceiling Effect'}
          </h3>
        </div>

        {/* SVG Transfer Diagram: Project A Topology -> Project B Topology */}
        <div className="rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-3">
          <svg viewBox="0 0 340 145" className="w-full h-auto">
            {/* Project A Graph */}
            <text x={72} y={16} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono-data text-[10px] font-semibold">
              Project A (Train)
            </text>
            <line x1={32} y1={52} x2={72} y2={76} stroke="#94A3B8" strokeWidth={1.3} />
            <line x1={32} y1={105} x2={72} y2={76} stroke="#94A3B8" strokeWidth={1.3} />
            <line x1={112} y1={52} x2={72} y2={76} stroke="#0284C7" strokeWidth={1.8} />
            <line x1={112} y1={105} x2={72} y2={76} stroke="#0284C7" strokeWidth={1.8} />
            <circle cx={32} cy={52} r={7} fill="#64748B" />
            <circle cx={32} cy={105} r={7} fill="#64748B" />
            <circle cx={112} cy={52} r={8} fill="#38BDF8" />
            <circle cx={112} cy={105} r={7} fill="#64748B" />
            <circle cx={72} cy={76} r={14} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />
            <text x={72} y={80} textAnchor="middle" className="fill-white font-mono-data text-[8.5px] font-bold">
              Hub
            </text>

            {/* Transfer Arrow */}
            <motion.line
              x1={134}
              y1={76}
              x2={204}
              y2={76}
              stroke="#0284C7"
              strokeWidth={2}
              strokeDasharray="5 3"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: 'reverse' }}
            />
            <polygon points="206,76 198,71 198,81" fill="#0284C7" />
            <text x={170} y={66} textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 font-mono-data text-[9px] font-semibold">
              GN Roles
            </text>
            <text x={170} y={92} textAnchor="middle" className="fill-slate-500 font-mono-data text-[8px]">
              Log + NB
            </text>

            {/* Project B Graph */}
            <text x={268} y={16} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono-data text-[10px] font-semibold">
              Project B (Test)
            </text>
            <line x1={230} y1={45} x2={268} y2={76} stroke="#0284C7" strokeWidth={1.8} />
            <line x1={230} y1={110} x2={268} y2={76} stroke="#94A3B8" strokeWidth={1.3} />
            <line x1={308} y1={60} x2={268} y2={76} stroke="#0284C7" strokeWidth={1.8} />
            <line x1={304} y1={108} x2={268} y2={76} stroke="#94A3B8" strokeWidth={1.3} />
            <circle cx={230} cy={45} r={7} fill="#64748B" />
            <circle cx={230} cy={110} r={7} fill="#64748B" />
            <circle cx={308} cy={60} r={8} fill="#38BDF8" />
            <circle cx={304} cy={108} r={7} fill="#64748B" />
            <circle cx={268} cy={76} r={14} fill="#DC2626" stroke="#FFFFFF" strokeWidth={2} />
            <text x={268} y={80} textAnchor="middle" className="fill-white font-mono-data text-[8.5px] font-bold">
              Risk
            </text>

            <text x={170} y={136} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">
              {isFa
                ? 'نقش‌های مرکزی و حفره‌های ساختاری بین پروژه‌های ناهمگن قابل انتقال‌اند'
                : 'Global centrality & structural holes transfer across heterogeneous architectures'}
            </text>
          </svg>
        </div>

        <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            <strong className="text-slate-900 dark:text-white">
              {isFa ? 'اثر سقف (Menzies et al. / Herbold et al.): ' : 'Ceiling Effect (Menzies / Herbold): '}
            </strong>
            {isFa
              ? 'معیارهای کد محتوای اطلاعاتی محدودی دارند و در انتقال بین پروژه‌های متفاوت به سقف دقت می‌رسند.'
              : 'Static code metrics carry limited cross-project information content and hit a performance ceiling.'}
          </p>
          <p>
            <strong className="text-slate-900 dark:text-white">
              {isFa ? 'مزیت توپولوژی سراسری (GN): ' : 'Global Topology Advantage (GN): '}
            </strong>
            {isFa
              ? 'در هر نرم‌افزاری—چه دیتابیس باشد چه موتور جستجو—ماژول‌های دارای مرکزیت میانجی‌گری و حفره ساختاری بالا گلوگاه خطا هستند؛ به همین دلیل GN در اولویت‌بندی بازبینی بین‌پروژه‌ای پیروز می‌شود.'
              : 'Whether a system is a database or search engine, high-betweenness hubs and structural-hole brokers act as universal defect bottlenecks—making GN uniquely transferable.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 8 — Master Scorecard (Table 8) & Simpson's Paradox
   ========================================================= */
export function Slide8Paradox({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [selectedCellIdx, setSelectedCellIdx] = useState<number>(5); // Default to CV E-aware (EN, COM)
  const [paradoxView, setParadoxView] = useState<'merged' | 'separated'>('separated');

  const selectedCell = TABLE8_MATRIX[selectedCellIdx];
  const contexts: { key: 'WP' | 'CV' | 'CP'; label: { en: string; fa: string } }[] = [
    { key: 'WP', label: { en: 'Within-Project', fa: 'درون‌پروژه‌ای' } },
    { key: 'CV', label: { en: 'Cross-Version', fa: 'بین‌نسخه‌ای' } },
    { key: 'CP', label: { en: 'Cross-Project', fa: 'بین‌پروژه‌ای' } },
  ];
  const scenarios: { key: 'D-classification' | 'D-count' | 'E-aware'; label: { en: string; fa: string } }[] = [
    { key: 'D-classification', label: { en: 'Classification', fa: 'دسته‌بندی' } },
    { key: 'D-count', label: { en: 'Defect-Count', fa: 'شمارش خطا' } },
    { key: 'E-aware', label: { en: 'Effort-Aware', fa: 'آگاه از تلاش' } },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: Interactive Table 8 Master Winner Matrix */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isFa ? 'جدول ۸ · نقشه کامل برندگان در ۹ سناریو (کلیک کنید)' : 'Table 8 · Master Winner Matrix Across 9 Scenarios (Click any cell)'}
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {isFa ? 'بهبود عملکرد با معیارهای شبکه در ۵ از ۹ سناریو' : 'SNA Improves Models in 5 out of 9 Scenarios'}
            </h3>
          </div>
          <span className="font-mono-data text-sm font-bold text-emerald-700 dark:text-emerald-400">5 / 9</span>
        </div>

        {/* 3x3 Interactive Grid */}
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <div />
            {scenarios.map((sc) => (
              <div key={sc.key} className="text-center">
                {sc.label[lang]}
              </div>
            ))}
          </div>

          {contexts.map((ctx) => (
            <div key={ctx.key} className="grid grid-cols-4 gap-2 items-stretch">
              <div className="flex items-center text-xs font-semibold text-slate-800 dark:text-slate-200">
                {ctx.label[lang]}
              </div>
              {scenarios.map((sc) => {
                const idx = TABLE8_MATRIX.findIndex((c) => c.context === ctx.key && c.scenario === sc.key);
                const cell = TABLE8_MATRIX[idx];
                const isSelected = idx === selectedCellIdx;
                return (
                  <button
                    key={sc.key}
                    type="button"
                    onClick={() => setSelectedCellIdx(idx)}
                    className={`p-2.5 rounded-lg border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      isSelected
                        ? 'ring-2 ring-sky-500 border-sky-500 bg-sky-50 dark:bg-sky-950/50'
                        : cell.snaImproves
                        ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 hover:border-emerald-400'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 hover:border-slate-400'
                    }`}
                  >
                    <span className="font-mono-data text-xs font-bold text-slate-900 dark:text-white">
                      {cell.winners.join(' + ')}
                    </span>
                    <span
                      className={`text-[10px] font-medium ${
                        cell.snaImproves
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {cell.snaImproves
                        ? isFa
                          ? '✓ مزیت شبکه'
                          : '✓ SNA Wins'
                        : isFa
                        ? '● برتری کد'
                        : '● Code Leads'}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Selected Cell Explanation */}
        <motion.div
          key={selectedCellIdx}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
        >
          <span className="font-mono-data font-bold text-slate-900 dark:text-white">
            [{selectedCell.context} · {selectedCell.scenario} → {selectedCell.winners.join(', ')}]{' '}
          </span>
          {selectedCell.note[lang]}
        </motion.div>
      </div>

      {/* Right: Simpson's Paradox Interactive Demo + Metric Count Reason */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="space-y-2">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'بخش ۶ · چرا پژوهش‌های قبلی دچار خطا شدند؟' : 'Section 6 · Why Prior Studies Missed SNA’s Value'}
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {isFa ? 'پارادوکس سیمپسون در شبکه‌های نرم‌افزاری' : 'Simpson’s Paradox in Dependency Networks'}
          </h3>
        </div>

        {/* Interactive Paradox Switch */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setParadoxView('merged')}
              className={`py-1.5 px-2 rounded-md font-medium transition-colors cursor-pointer ${
                paradoxView === 'merged'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {isFa ? 'ادغام‌شده (پژوهش‌های قبلی)' : 'Merged SNA (Prior Work)'}
            </button>
            <button
              type="button"
              onClick={() => setParadoxView('separated')}
              className={`py-1.5 px-2 rounded-md font-medium transition-colors cursor-pointer ${
                paradoxView === 'separated'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {isFa ? 'تفکیک EN و GN (این مقاله)' : 'Separated EN / GN (This Study)'}
            </button>
          </div>

          {/* Live Paradox Bars for Effort-Aware CE */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-3 text-xs">
            <div className="font-semibold text-slate-800 dark:text-slate-200">
              {isFa ? 'رتبه آگاه از تلاش (CE Rankscore):' : 'Effort-Aware CE Rankscore:'}
            </div>
            {paradoxView === 'merged' ? (
              <div className="space-y-2.5 font-mono-data">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">CV · Merged SNA</span>
                  <span className="text-red-600 dark:text-red-400 font-bold">0.00 (Hidden!)</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">CP · Merged SNA</span>
                  <span className="text-red-600 dark:text-red-400 font-bold">0.00 (Hidden!)</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800" />
                <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                  {isFa
                    ? 'ترکیب دیدگاه محلی (EN) و سراسری (GN) سیگنال هر دو را تضعیف می‌کند و این توهم را می‌سازد که SNA بی‌اثر است!'
                    : 'Merging local (EN) and global (GN) views cancels out individual signals—creating the illusion that SNA fails!'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 font-mono-data">
                <div className="flex justify-between">
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">CV · Local EN</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">0.50 (#1 Winner)</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    className="h-full bg-emerald-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 0.85 }}
                    style={{ transformOrigin: isFa ? 'right' : 'left' }}
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-sky-700 dark:text-sky-400 font-semibold">CP · Global GN</span>
                  <span className="text-sky-700 dark:text-sky-400 font-bold">0.50 (#1 Winner)</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    className="h-full bg-sky-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 0.85 }}
                    style={{ transformOrigin: isFa ? 'right' : 'left' }}
                  />
                </div>
                <p className="font-sans text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                  {isFa
                    ? 'تفکیک EN و GN از پارادوکس سیمپسون جلوگیری می‌کند و قدرت واقعی شبکه را در هر دو زمینه آشکار می‌سازد.'
                    : 'Separating EN and GN avoids Simpson’s paradox and reveals clear winners in both Cross-Version and Cross-Project.'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Reason 1: Metric Count */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {isFa ? 'دلیل دوم: تعداد کم معیارهای SNA در مطالعات منفی' : 'Second Cause: Under-Sampling Network Metrics'}
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono-data text-center pt-1">
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-600 dark:text-slate-400">5</div>
              <div className="text-[10px] text-slate-500">Wu [96]</div>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-600 dark:text-slate-400">12</div>
              <div className="text-[10px] text-slate-500">Prateek [68]</div>
            </div>
            <div className="p-2 rounded bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800">
              <div className="text-sm font-bold text-sky-700 dark:text-sky-400">64</div>
              <div className="text-[10px] text-sky-700 dark:text-sky-300">Gong et al.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 9 — Practical Implications & Threats to Validity
   ========================================================= */
export function Slide9Implications({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [threatTab, setThreatTab] = useState<'construct' | 'external' | 'internal'>('construct');

  const threats = {
    construct: {
      title: isFa ? 'اعتبار سازه (Construct Validity)' : 'Construct Validity',
      points: isFa
        ? [
            'نویز در برچسب‌گذاری خطاهای پس از انتشار (کاهش‌یافته با دیتاست واقع‌گرایانه Yatish et al.).',
            'تجمیع معیارها در سطح فایل با min، max، mean و sum برای کاهش خطای تجمیع صرفاً جمعی.',
            'بررسی تأثیر اندازه ماژول (LOC): همبستگی میانه اسپیرمن بین LOC و تعداد خطا تنها ۰.۳۰ است؛ بنابراین مدل‌ها صرفاً فایل‌های بزرگ را انتخاب نمی‌کنند.',
          ]
        : [
            'Post-release defect labeling noise in issue trackers (mitigated via Yatish et al.’s realistic affected-version linkage).',
            'File-level aggregation uses min, max, mean, and sum to mitigate summation bias.',
            'Module size confounder checked: median Spearman correlation between LOC and defect count is only 0.30—models do not trivially predict large files.',
          ],
    },
    external: {
      title: isFa ? 'اعتبار بیرونی (External Validity)' : 'External Validity',
      points: isFa
        ? [
            'آزمایش‌ها روی ۹ پروژه متن‌باز جاوا انجام شده و ممکن است در زبان‌ها یا معماری‌های متفاوت رفتار فرق کند.',
            'معیارهای تلاش (CE و ER) تنها بر مبنای خطوط کد (LOC) تعریف شده‌اند و مدل‌های هزینه پیچیده‌تر بررسی نشده‌اند.',
            'در پروژه‌های کوچک، ادغام کد و SNA می‌تواند باعث بیش‌برازش (Overfitting) شود؛ استفاده از انتخاب ویژگی و بوت‌استرپ توصیه می‌شود.',
          ]
        : [
            'Evaluated on 9 open-source Java projects; generalization to other languages or industrial systems warrants further study.',
            'Effort-aware evaluation relies on LOC-based CE & ER rather than broader cost models.',
            'Combining Code + SNA on small datasets risks overfitting—mitigate with VIF/feature selection and out-of-sample bootstrap.',
          ],
    },
    internal: {
      title: isFa ? 'اعتبار درونی (Internal Validity)' : 'Internal Validity',
      points: isFa
        ? [
            'مقایسه آگاهانه تنها بین معیارهای کد و SNA انجام شد و معیارهای فرآیندی (Process/Churn) وارد نشدند.',
            'دلیل: در غیاب تاریخچه تغییرات (پروژه‌های نوپا یا محدودیت حریم خصوصی)، تنها کد منبع و گراف وابستگی آن قابل استخراج است.',
            'بررسی ترکیب SNA با معیارهای فرآیندی و تغییرات کد به‌عنوان مسیر پژوهشی آینده پیشنهاد شده است.',
          ]
        : [
            'Deliberately excludes process and code-churn metrics to focus on history-free source-code-only prediction.',
            'Addresses real-world scenarios (new projects, startups, privacy limits) where only source code is accessible.',
            'Comparing and fusing EN/GN metrics with process metrics remains an open avenue for future research.',
          ],
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: Two Actionable Implications (Section 7) */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5 flex-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isFa ? 'توصیه ۱ · برای پژوهشگران و مهندسان' : 'Implication 1 · For Researchers & Practitioners'}</span>
            <span className="font-mono-data text-sky-700 dark:text-sky-400">Low Cost · High Value</span>
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {isFa
              ? 'معیارهای شبکه (SNA) را همواره در کنار کد لحاظ کنید'
              : 'Always Consider SNA Metrics Alongside Code Metrics'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isFa
              ? 'هیچ‌یک از مطالعات شاخص ICSE/TSE سال‌های ۲۰۱۸–۲۰۱۹ از معیارهای شبکه استفاده نکردند؛ با وجود اینکه استخراج آن‌ها با ابزارهای Understand و Ucinet هزینه اضافی ناچیزی دارد و در ۵ از ۹ سناریو مدل را ارتقا می‌دهد.'
              : 'Recent ICSE/TSE studies routinely omit SNA metrics despite minimal extraction overhead (Understand + Ucinet directly from source code) and proven gains in 5 of 9 SDP scenarios.'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5 flex-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isFa ? 'توصیه ۲ · طراحی ویژگی شبکه‌ای' : 'Implication 2 · Network Feature Design'}</span>
            <span className="font-mono-data text-emerald-700 dark:text-emerald-400">EN ≠ GN · VIF &lt; 10</span>
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {isFa
              ? 'شبکه خودمحور (EN) و سراسری (GN) را جداگانه ارزیابی کنید'
              : 'Evaluate Ego (EN) and Global (GN) Views Separately'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isFa
              ? 'برای پرهیز از پارادوکس سیمپسون، علاوه بر ترکیب کد و شبکه (و فیلتر هم‌خطی VIF < 10)، هر دو نمای محلی (EN برای بین‌نسخه‌ای) و کلان (GN برای بین‌پروژه‌ای و ماژول‌های تغییریافته) را مستقل بسنجید.'
              : 'To avoid Simpson’s paradox, evaluate local EN (best for Cross-Version effort-aware) and global GN (best for Cross-Project & changed-status modules) separately alongside VIF-filtered combinations.'}
          </p>
        </div>
      </div>

      {/* Right: Interactive Threats to Validity (Section 8) */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 gap-4">
        <div className="space-y-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'بخش ۸ · شفافیت علمی و محدودیت‌های پژوهش' : 'Section 8 · Scientific Rigor & Threats to Validity'}
          </div>
          <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
            {(['construct', 'external', 'internal'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setThreatTab(tab)}
                className={`py-2 px-2 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  threatTab === tab
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab === 'construct'
                  ? isFa
                    ? 'اعتبار سازه'
                    : 'Construct'
                  : tab === 'external'
                  ? isFa
                    ? 'اعتبار بیرونی'
                    : 'External'
                  : isFa
                  ? 'اعتبار درونی'
                  : 'Internal'}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={threatTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex-1 space-y-3"
        >
          <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {threats[threatTab].title}
          </h4>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {threats[threatTab].points.map((pt, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="font-mono-data text-xs font-semibold text-sky-600 dark:text-sky-400 pt-1 shrink-0">
                  0{i + 1}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{isFa ? 'بررسی همبستگی اندازه کد با خطا (LOC vs Defects)' : 'LOC-to-Defects Confounder Check'}</span>
          <span className="font-mono-data font-semibold text-slate-900 dark:text-white">
            Median Spearman ρ = 0.30
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 10 — Conclusions & Interactive Class Discussion
   ========================================================= */
export function Slide10Conclusions({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [openPrompt, setOpenPrompt] = useState<number | null>(1);

  const takeaways = [
    {
      num: '01',
      label: isFa ? 'شبکه اطلاعات واقعی می‌افزاید' : 'Dependency Graphs Add Orthogonal Signal',
      text: isFa
        ? 'درون‌پروژه‌ای: ترکیب کد و SNA بیشترین تنوع اطلاعاتی (۳۸ مؤلفه PCA) و بهترین پیش‌بینی خطا را دارد؛ SNA خالص در آگاه از تلاش روی ۲۱/۳۰ دیتاست پیروز است.'
        : 'Within-project: SM/COM capture richer variance (38 PCA components) and top Count & Classification; pure SNA wins Effort-Aware on 21/30 datasets.',
    },
    {
      num: '02',
      label: isFa ? 'آشکارسازی تغییرهای واقعی بین نسخه‌ها' : 'Detecting Real Defect Transitions',
      text: isFa
        ? 'بین‌نسخه‌ای: معیارهای کد روی ماژول‌های بدون‌تغییر (ایستایی ۰.۹۷) تکیه دارند، اما GN و EN روی ماژول‌های تغییریافته تا ۲۱/۲۱ پیروزند.'
        : 'Cross-version: Code relies on 0.97 stasis over unchanged modules, while GN & EN dominate changed-status modules (up to 21/21 datasets).',
    },
    {
      num: '03',
      label: isFa ? 'انتقال توپولوژی کلان بین پروژه‌ها' : 'Global Topology Transfers Across Projects',
      text: isFa
        ? 'بین‌پروژه‌ای: شبکه سراسری (GN) اثر سقف کد را شکسته و در اولویت‌بندی آگاه از تلاش و Brier (۲۴/۳۰) پیشتاز است.'
        : 'Cross-project: Global Network (GN) breaks the code-metric ceiling, winning Effort-Aware (16/30 ER) and Brier score (24/30).',
    },
    {
      num: '04',
      label: isFa ? 'درس اصلی شبکه‌های پیچیده: EN ≠ GN' : 'Core Complex-Networks Lesson: Separate EN & GN',
      text: isFa
        ? 'استفاده از مجموعه کامل معیارهای شبکه (۶۴ معیار) و تفکیک دیدگاه محلی و سراسری، پارادوکس سیمپسون را از میان برمی‌دارد.'
        : 'Extracting the full 64-metric dependency suite and separating local (EN) from global (GN) views resolves Simpson’s paradox.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
      {/* Left: 4 Core Takeaways + Citation */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 gap-4">
        <div className="space-y-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'جمع‌بندی نهایی مقاله (بخش ۹)' : 'Final Synthesis (Section 9)'}
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {takeaways.map((t) => (
              <div key={t.num} className="py-2.5 first:pt-0 last:pb-0 flex gap-3">
                <span className="font-mono-data text-xs font-bold text-sky-600 dark:text-sky-400 pt-0.5 shrink-0">
                  {t.num}
                </span>
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{t.label}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Citation & Replication Footer */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="text-slate-600 dark:text-slate-400">
            Gong, Rajbahadur, Hassan &amp; Jiang · <span className="font-mono-data">IEEE TSE 2021</span>
          </div>
          <a
            href="https://github.com/glnmzx888/SNA"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono-data text-sky-700 dark:text-sky-400 hover:underline"
          >
            <span>github.com/glnmzx888/SNA</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Right: Interactive Class Q&A Discussion Prompts */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 gap-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isFa ? 'پرسش و پاسخ تعاملی برای مخاطبان کلاس' : 'Interactive Prompts for Class Discussion'}
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {isFa ? 'پرسش‌های کلیدی برای گفت‌وگوی کلاسی' : 'Discussion Starters & Q&A'}
          </h3>
        </div>

        <div className="space-y-2.5 flex-1">
          {DISCUSSION_PROMPTS.map((item) => {
            const isOpen = openPrompt === item.id;
            return (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenPrompt(isOpen ? null : item.id)}
                  className="w-full p-3.5 flex items-start justify-between gap-3 text-start cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                    {item.id}. {item.question[lang]}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  )}
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="px-3.5 pb-3.5 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/70 dark:border-slate-800"
                  >
                    {item.insight[lang]}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 text-center pt-1">
          {isFa
            ? 'سپاس از توجه شما · آماده پاسخ به پرسش‌های کلاس'
            : 'Thank you for your attention · Ready for audience questions'}
        </div>
      </div>
    </div>
  );
}

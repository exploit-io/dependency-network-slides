import { useState } from 'react';
import { motion } from 'motion/react';
import { Lang, METRIC_FAMILY_META, MetricFamilyKey, RankRow } from '../../data/presentationData';

interface RankscoreChartProps {
  rows: RankRow[];
  lang: Lang;
  highlightFamilies?: MetricFamilyKey[];
  caption?: string;
}

const FAMILIES: MetricFamilyKey[] = ['Code', 'SNA', 'EN', 'GN', 'SM', 'COM'];

export function RankscoreChart({ rows, lang, highlightFamilies = [], caption }: RankscoreChartProps) {
  const [hoveredFamily, setHoveredFamily] = useState<MetricFamilyKey | null>(null);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col gap-3">
      {/* Legend / Interactive Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {FAMILIES.map((f) => {
            const meta = METRIC_FAMILY_META[f];
            const isHighlighted = hoveredFamily === f || (!hoveredFamily && highlightFamilies.includes(f));
            return (
              <button
                key={f}
                type="button"
                onMouseEnter={() => setHoveredFamily(f)}
                onMouseLeave={() => setHoveredFamily(null)}
                onClick={() => setHoveredFamily((prev) => (prev === f ? null : f))}
                className={`flex items-center gap-1.5 transition-opacity cursor-pointer ${
                  hoveredFamily && hoveredFamily !== f ? 'opacity-35' : 'opacity-100'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: meta.color }} />
                <span className={`font-mono-data ${isHighlighted ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                  {f}
                </span>
              </button>
            );
          })}
        </div>
        {caption && <span className="text-[11px] text-slate-500 dark:text-slate-400">{caption}</span>}
      </div>

      {/* Rows */}
      <div className="space-y-3">
        {rows.map((row) => {
          const maxRank = Math.max(...FAMILIES.map((f) => row.scores[f].rank));
          return (
            <div key={row.measure} className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-2 sm:col-span-2 text-xs font-mono-data font-semibold text-slate-800 dark:text-slate-200 truncate">
                {row.measure}
              </div>
              <div className="col-span-10 sm:col-span-10 grid grid-cols-6 gap-1.5">
                {FAMILIES.map((f) => {
                  const cell = row.scores[f];
                  const isTop = cell.rank === maxRank && cell.rank > 0;
                  const meta = METRIC_FAMILY_META[f];
                  const dimmed = hoveredFamily !== null && hoveredFamily !== f;

                  return (
                    <div
                      key={f}
                      onMouseEnter={() => setHoveredFamily(f)}
                      onMouseLeave={() => setHoveredFamily(null)}
                      className={`flex flex-col gap-1 transition-opacity ${dimmed ? 'opacity-30' : 'opacity-100'}`}
                    >
                      <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            backgroundColor: meta.color,
                            transformOrigin: lang === 'fa' ? 'right' : 'left',
                          }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: Math.max(0.05, cell.rank) }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <div className="flex items-baseline justify-between text-[10.5px] font-mono-data tabular-nums leading-none">
                        <span className={isTop ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}>
                          {cell.rank.toFixed(2)}
                        </span>
                        {cell.wins && (
                          <span className="text-[9.5px] text-slate-400 dark:text-slate-500 hidden sm:inline">
                            {cell.wins}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
        {lang === 'en'
          ? 'Rankscore ∈ [0, 1] from Friedman + post-hoc Nemenyi test (higher is better). Fractions (x/y) show datasets beating Code with p < 0.05 & |Cliff’s δ| ≥ 0.33.'
          : 'امتیاز رتبه در بازه [0, 1] از آزمون فریدمن و نمینی (بالاتر بهتر است). کسرها (x/y) تعداد دیتاست‌هایی است که با p < 0.05 و اندازه اثر متوسط به بالا بر کد پیروز شده‌اند.'}
      </div>
    </div>
  );
}

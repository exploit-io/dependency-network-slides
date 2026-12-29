import { useState } from 'react';
import { Lang } from '../../data/presentationData';

// Recreates Figure 1 (Cost-Effectiveness Curve) interactively so presenter can scrub % Reviewed LOC
function optimalCaught(x: number) {
  return Math.min(100, 100 * (1 - Math.exp(-x / 9.5)) / (1 - Math.exp(-100 / 9.5)));
}
function snaCaught(x: number) {
  return Math.min(100, 100 * (1 - Math.exp(-x / 23)) / (1 - Math.exp(-100 / 23)));
}
function codeCaught(x: number) {
  return Math.min(100, 100 * (1 - Math.exp(-x / 42)) / (1 - Math.exp(-100 / 42)));
}

function buildPath(fn: (x: number) => number) {
  const pts: string[] = [];
  for (let x = 0; x <= 100; x += 2) {
    const px = 38 + (x / 100) * 242;
    const py = 148 - (fn(x) / 100) * 128;
    pts.push(`${x === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function CostEffectivenessCurve({ lang }: { lang: Lang }) {
  const [locPct, setLocPct] = useState<number>(20);

  const curX = 38 + (locPct / 100) * 242;
  const yOpt = 148 - (optimalCaught(locPct) / 100) * 128;
  const ySna = 148 - (snaCaught(locPct) / 100) * 128;
  const yCode = 148 - (codeCaught(locPct) / 100) * 128;
  const yRand = 148 - (locPct / 100) * 128;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-900 dark:text-white">
          {lang === 'en' ? 'Interactive Cost-Effectiveness Curve (Fig. 1)' : 'منحنی تعاملی اثربخشی-هزینه (شکل ۱ مقاله)'}
        </span>
        <span className="text-[11px] font-mono-data text-cyan-700 dark:text-cyan-400 font-medium">
          {lang === 'en' ? 'SNA beats Code: 21/30' : 'برتری SNA بر کد: ۲۱ از ۳۰'}
        </span>
      </div>

      <svg viewBox="0 0 300 172" className="w-full h-auto max-h-[168px]">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((v) => {
          const y = 148 - (v / 100) * 128;
          return (
            <g key={v}>
              <line x1={38} y1={y} x2={280} y2={y} stroke="#E2E8F0" className="dark:stroke-slate-800" strokeWidth={0.8} />
              <text x={32} y={y + 3} textAnchor="end" className="fill-slate-400 font-mono-data text-[8.5px]">
                {v}%
              </text>
            </g>
          );
        })}

        {/* Curves */}
        <path d={buildPath((x) => x)} fill="none" stroke="#94A3B8" strokeWidth={1.3} strokeDasharray="4 3" />
        <path d={buildPath(codeCaught)} fill="none" stroke="#D97706" strokeWidth={2} />
        <path d={buildPath(snaCaught)} fill="none" stroke="#0891B2" strokeWidth={2.4} />
        <path d={buildPath(optimalCaught)} fill="none" stroke="#059669" strokeWidth={1.8} />

        {/* Vertical scrub line */}
        <line x1={curX} y1={20} x2={curX} y2={148} stroke="#64748B" strokeWidth={1} strokeDasharray="2 2" />
        <circle cx={curX} cy={yOpt} r={3.2} fill="#059669" />
        <circle cx={curX} cy={ySna} r={3.8} fill="#0891B2" />
        <circle cx={curX} cy={yCode} r={3.5} fill="#D97706" />
        <circle cx={curX} cy={yRand} r={2.8} fill="#94A3B8" />

        {/* Axis labels */}
        <text x={159} y={166} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">
          {lang === 'en' ? '% Reviewed Lines of Code (LOC)' : 'درصد خطوط کد بازبینی‌شده (LOC)'}
        </text>
      </svg>

      {/* Slider */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="ce-slider" className="text-slate-600 dark:text-slate-300">
            {lang === 'en' ? 'Inspection Effort Budget (LOC):' : 'بودجه بازبینی کد (LOC):'}
          </label>
          <span className="font-mono-data font-semibold text-slate-900 dark:text-white tabular-nums">{locPct}%</span>
        </div>
        <input
          id="ce-slider"
          type="range"
          min={5}
          max={80}
          step={5}
          value={locPct}
          onChange={(e) => setLocPct(Number(e.target.value))}
          className="w-full accent-sky-600 cursor-pointer"
        />
        <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-mono-data tabular-nums">
          <div className="text-cyan-700 dark:text-cyan-400 font-semibold">
            SNA: {Math.round(snaCaught(locPct))}%
          </div>
          <div className="text-amber-700 dark:text-amber-400">
            Code: {Math.round(codeCaught(locPct))}%
          </div>
          <div className="text-slate-500">
            Rand: {locPct}%
          </div>
        </div>
      </div>
    </div>
  );
}

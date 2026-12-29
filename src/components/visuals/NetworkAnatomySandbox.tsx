import { useState } from 'react';
import { motion } from 'motion/react';
import { Lang } from '../../data/presentationData';

type ViewMode = 'code' | 'en' | 'gn';
type EgoDirection = 'undirected' | 'in' | 'out';

interface SandboxNode {
  id: string;
  name: string;
  x: number;
  y: number;
  loc: number;
  cyclomatic: number;
  betweenness: number;
  eigenvector: number;
  structuralHole: string;
  defective: boolean;
}

const SANDBOX_NODES: SandboxNode[] = [
  { id: 'A', name: 'CoreEngine', x: 250, y: 145, loc: 920, cyclomatic: 34, betweenness: 0.48, eigenvector: 0.94, structuralHole: '0.28 (Broker)', defective: true },
  { id: 'B', name: 'NetIO', x: 115, y: 80, loc: 480, cyclomatic: 18, betweenness: 0.24, eigenvector: 0.65, structuralHole: '0.45', defective: true },
  { id: 'C', name: 'Parser', x: 115, y: 215, loc: 530, cyclomatic: 22, betweenness: 0.14, eigenvector: 0.58, structuralHole: '0.52', defective: false },
  { id: 'D', name: 'Scheduler', x: 385, y: 80, loc: 610, cyclomatic: 25, betweenness: 0.31, eigenvector: 0.72, structuralHole: '0.35 (Broker)', defective: true },
  { id: 'E', name: 'Storage', x: 385, y: 215, loc: 740, cyclomatic: 28, betweenness: 0.19, eigenvector: 0.61, structuralHole: '0.48', defective: false },
  { id: 'F', name: 'Auth', x: 40, y: 145, loc: 220, cyclomatic: 9, betweenness: 0.03, eigenvector: 0.31, structuralHole: '0.88', defective: false },
  { id: 'G', name: 'Metrics', x: 465, y: 145, loc: 190, cyclomatic: 7, betweenness: 0.02, eigenvector: 0.27, structuralHole: '0.91', defective: false },
  { id: 'H', name: 'Config', x: 250, y: 38, loc: 140, cyclomatic: 5, betweenness: 0.08, eigenvector: 0.49, structuralHole: '0.67', defective: false },
];

const SANDBOX_EDGES: { from: string; to: string; kind: 'call' | 'data' }[] = [
  { from: 'F', to: 'B', kind: 'call' },
  { from: 'F', to: 'C', kind: 'data' },
  { from: 'B', to: 'A', kind: 'call' },
  { from: 'C', to: 'A', kind: 'data' },
  { from: 'B', to: 'C', kind: 'data' },
  { from: 'H', to: 'A', kind: 'data' },
  { from: 'H', to: 'D', kind: 'data' },
  { from: 'A', to: 'D', kind: 'call' },
  { from: 'A', to: 'E', kind: 'call' },
  { from: 'D', to: 'E', kind: 'data' },
  { from: 'D', to: 'G', kind: 'call' },
  { from: 'E', to: 'G', kind: 'data' },
];

export function NetworkAnatomySandbox({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<ViewMode>('en');
  const [egoDir, setEgoDir] = useState<EgoDirection>('undirected');
  const [selectedId, setSelectedId] = useState<string>('A');

  const selected = SANDBOX_NODES.find((n) => n.id === selectedId)!;

  // Compute Ego neighbors based on direction
  const inNeighbors = SANDBOX_EDGES.filter((e) => e.from === selectedId).map((e) => e.to); // nodes it depends on
  const outNeighbors = SANDBOX_EDGES.filter((e) => e.to === selectedId).map((e) => e.from); // nodes that depend on it
  const activeEgoNeighbors =
    egoDir === 'in'
      ? new Set(inNeighbors)
      : egoDir === 'out'
      ? new Set(outNeighbors)
      : new Set([...inNeighbors, ...outNeighbors]);

  const egoNodeSet = new Set([selectedId, ...activeEgoNeighbors]);
  const egoInternalEdges = SANDBOX_EDGES.filter((e) => egoNodeSet.has(e.from) && egoNodeSet.has(e.to));
  const egoSize = activeEgoNeighbors.size;
  const maxPairs = egoSize * (egoSize - 1);
  const egoDensity = maxPairs > 0 ? Math.min(1, egoInternalEdges.length / (maxPairs + egoSize)).toFixed(2) : '0.00';

  const modeButtons: { id: ViewMode; label: { en: string; fa: string } }[] = [
    { id: 'code', label: { en: 'Code Metrics (54)', fa: 'معیارهای کد (۵۴)' } },
    { id: 'en', label: { en: 'Ego Network · EN (40)', fa: 'شبکه خودمحور · EN (۴۰)' } },
    { id: 'gn', label: { en: 'Global Network · GN (24)', fa: 'شبکه سراسری · GN (۲۴)' } },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch h-full">
      {/* Left Interactive Graph Canvas */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {modeButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setMode(btn.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === btn.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {btn.label[lang]}
              </button>
            ))}
          </div>

          {mode === 'en' && (
            <div className="flex items-center gap-1 text-xs">
              {(['undirected', 'in', 'out'] as EgoDirection[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setEgoDir(d)}
                  className={`px-2 py-1 rounded font-mono-data transition-colors cursor-pointer ${
                    egoDir === d
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {d === 'undirected' ? (lang === 'en' ? 'Undir' : 'بدون‌جهت') : d === 'in' ? 'In-Ego' : 'Out-Ego'}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* SVG Stage */}
        <div className="relative flex-1 flex items-center justify-center min-h-[235px] py-2">
          <svg viewBox="0 0 505 265" className="w-full h-full max-h-[270px] overflow-visible">
            <defs>
              <marker id="sb-arrow-en" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
              </marker>
              <marker id="sb-arrow-gn" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
              </marker>
              <marker id="sb-arrow-dim" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
              </marker>
            </defs>

            {/* Ego Halo */}
            {mode === 'en' && (
              <motion.circle
                cx={selected.x}
                cy={selected.y}
                r={105}
                fill="#059669"
                fillOpacity={0.07}
                stroke="#059669"
                strokeWidth={1.25}
                strokeDasharray="5 4"
                initial={false}
                animate={{ cx: selected.x, cy: selected.y, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}

            {/* Edges */}
            {SANDBOX_EDGES.map((edge) => {
              const src = SANDBOX_NODES.find((n) => n.id === edge.from)!;
              const dst = SANDBOX_NODES.find((n) => n.id === edge.to)!;

              if (mode === 'code') {
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={src.x}
                    y1={src.y}
                    x2={dst.x}
                    y2={dst.y}
                    stroke="#CBD5E1"
                    className="dark:stroke-slate-800"
                    strokeWidth={1}
                    strokeDasharray="3 5"
                    opacity={0.28}
                  />
                );
              }

              const inEgo = mode === 'en' && egoNodeSet.has(edge.from) && egoNodeSet.has(edge.to);
              const touchesSelected = edge.from === selectedId || edge.to === selectedId;
              const strokeColor =
                mode === 'en'
                  ? inEgo
                    ? '#059669'
                    : '#CBD5E1'
                  : touchesSelected
                  ? '#0284C7'
                  : '#64748B';

              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={src.x}
                  y1={src.y}
                  x2={dst.x}
                  y2={dst.y}
                  stroke={strokeColor}
                  strokeWidth={mode === 'en' ? (inEgo ? 2.2 : 1) : touchesSelected ? 2.4 : 1.4}
                  strokeDasharray={edge.kind === 'data' ? '4 3' : undefined}
                  opacity={mode === 'en' ? (inEgo ? 0.95 : 0.25) : touchesSelected ? 0.95 : 0.5}
                  markerEnd={
                    mode === 'en'
                      ? inEgo
                        ? 'url(#sb-arrow-en)'
                        : 'url(#sb-arrow-dim)'
                      : touchesSelected
                      ? 'url(#sb-arrow-gn)'
                      : 'url(#sb-arrow-dim)'
                  }
                />
              );
            })}

            {/* Nodes */}
            {SANDBOX_NODES.map((node) => {
              const isSelected = node.id === selectedId;
              const isEgoMember = egoNodeSet.has(node.id);
              const radius =
                mode === 'gn'
                  ? 12 + node.betweenness * 34
                  : mode === 'code'
                  ? 11 + (node.loc / 920) * 13
                  : isSelected
                  ? 21
                  : isEgoMember
                  ? 16
                  : 12;

              const fill =
                mode === 'code'
                  ? isSelected
                    ? '#D97706'
                    : '#F59E0B'
                  : mode === 'en'
                  ? isSelected
                    ? '#059669'
                    : isEgoMember
                    ? '#10B981'
                    : '#94A3B8'
                  : isSelected
                  ? '#0284C7'
                  : node.betweenness > 0.22
                  ? '#0EA5E9'
                  : '#64748B';

              const nodeOpacity = mode === 'en' && !isEgoMember ? 0.35 : 1;

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedId(node.id);
                  }}
                >
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    animate={{ r: radius, opacity: nodeOpacity }}
                    transition={{ duration: 0.25 }}
                    fill={fill}
                    stroke={isSelected ? '#0F172A' : '#FFFFFF'}
                    className={isSelected ? 'dark:stroke-white' : 'dark:stroke-slate-900'}
                    strokeWidth={isSelected ? 2.5 : 2}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    className="fill-white font-mono-data text-[10px] font-semibold pointer-events-none select-none"
                    opacity={nodeOpacity}
                  >
                    {node.id}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + radius + 13}
                    textAnchor="middle"
                    className="fill-slate-700 dark:fill-slate-300 font-mono-data text-[10px] pointer-events-none select-none"
                    opacity={nodeOpacity}
                  >
                    {node.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend Footer */}
        <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span>
            {lang === 'en'
              ? 'Solid edge: Call dependency · Dashed edge: Data dependency'
              : 'خط ممتد: وابستگی فراخوانی (Call) · خط‌چین: وابستگی داده (Data)'}
          </span>
          <span className="font-mono-data text-slate-700 dark:text-slate-300">
            {lang === 'en' ? `Selected: ${selected.name}` : `گره انتخابی: ${selected.name}`}
          </span>
        </div>
      </div>

      {/* Right Live Metric Readout & Concept Deck */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            {mode === 'code'
              ? lang === 'en'
                ? 'Isolated Static Properties · Blind to Graph Edges'
                : 'ویژگی‌های ایستا و ایزوله · بی‌اطلاع از یال‌های گراف'
              : mode === 'en'
              ? lang === 'en'
                ? 'Local Neighborhood View · 1-Hop Structural Context'
                : 'نمای همسایگی محلی · ساختار ۱-گامی پیرامون گره'
              : lang === 'en'
              ? 'Whole-System Topology · Centrality & Structural Holes'
              : 'توپولوژی کل سیستم · مرکزیت و حفره‌های ساختاری'}
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {mode === 'code'
              ? lang === 'en'
                ? 'Code Metrics (Halstead, McCabe, CK)'
                : 'معیارهای کد (هالستد، مک‌کیب، CK)'
              : mode === 'en'
              ? lang === 'en'
                ? 'Ego Network Metrics (EN · 40 Metrics)'
                : 'معیارهای شبکه خودمحور (EN · ۴۰ معیار)'
              : lang === 'en'
              ? 'Global Network Metrics (GN · 24 Metrics)'
              : 'معیارهای شبکه سراسری (GN · ۲۴ معیار)'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {mode === 'code'
              ? lang === 'en'
                ? 'Measures file, class, and method complexity independently (LOC, cyclomatic complexity, inheritance depth). Cannot see how defects cascade through module dependencies.'
                : 'پیچیدگی فایل، کلاس و متد را به‌صورت مستقل می‌سنجد (خطوط کد، پیچیدگی حلقوی، عمق وراثت) اما از انتشار خطا در شبکه وابستگی بی‌خبر است.'
              : mode === 'en'
              ? lang === 'en'
                ? 'Captures a node and its immediate neighbors across In, Out, and Undirected ego graphs: Size, Ties, Pairs, Density, 2StepReach, Brokerage, and EgoBetween.'
                : 'خود گره و همسایگان بلافصل آن را در سه حالت ورودی، خروجی و بدون‌جهت تحلیل می‌کند: اندازه، پیوندها، چگالی، واسطه‌گری محلی و دسترسی ۲-گامی.'
              : lang === 'en'
              ? 'Evaluates a module’s importance across the entire dependency graph: Degree, Eigenvector, Closeness, Betweenness, Information, Constraint, and Hierarchy.'
              : 'اهمیت ماژول را در مقیاس کل شبکه وابستگی می‌سنجد: درجه، بردار ویژه، نزدیکی، میانجی‌گری (Betweenness)، اطلاعات و حفره‌های ساختاری.'}
          </p>
        </div>

        {/* Live Node Metrics Table */}
        <div className="border-t border-b border-slate-200 dark:border-slate-800 py-3 space-y-2 text-xs font-mono-data tabular-nums">
          <div className="flex justify-between text-slate-500 dark:text-slate-400">
            <span>{lang === 'en' ? 'Inspected Module' : 'ماژول انتخاب‌شده'}</span>
            <span className="font-semibold text-slate-900 dark:text-white">{selected.name} ({selected.id})</span>
          </div>
          {mode === 'code' && (
            <>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Lines of Code (LOC)</span>
                <span className="font-semibold text-amber-700 dark:text-amber-400">{selected.loc}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">SumCyclomatic</span>
                <span className="font-semibold text-amber-700 dark:text-amber-400">{selected.cyclomatic}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Graph Awareness</span>
                <span className="text-slate-500">{lang === 'en' ? 'None (0 edges used)' : 'ندارد (۰ یال)'}</span>
              </div>
            </>
          )}
          {mode === 'en' && (
            <>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Ego Size ({egoDir})</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{egoSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Ego Ties</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{egoInternalEdges.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Local Density</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{egoDensity}</span>
              </div>
            </>
          )}
          {mode === 'gn' && (
            <>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Betweenness Centrality</span>
                <span className="font-semibold text-sky-700 dark:text-sky-400">{selected.betweenness.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Eigenvector Centrality</span>
                <span className="font-semibold text-sky-700 dark:text-sky-400">{selected.eigenvector.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Constraint (Hole)</span>
                <span className="font-semibold text-sky-700 dark:text-sky-400">{selected.structuralHole}</span>
              </div>
            </>
          )}
        </div>

        {/* Combined Metrics Callout */}
        <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {lang === 'en' ? 'Combining Code + SNA (SM vs. COM)' : 'ترکیب کد و شبکه (SM در برابر COM)'}
          </div>
          <p className="leading-relaxed">
            {lang === 'en'
              ? 'SM concatenates all 118 metrics (54 Code + 64 SNA). COM removes multicollinearity using a Variance Inflation Factor filter (VIF < 10) so collinear metrics do not mask stronger signals.'
              : 'مجموعه SM هر ۱۱۸ معیار را مستقیم ادغام می‌کند؛ اما COM با فیلتر عامل تورم واریانس (VIF < 10) هم‌خطی را حذف می‌کند تا سیگنال‌های قوی پنهان نشوند.'}
          </p>
        </div>
      </div>
    </div>
  );
}

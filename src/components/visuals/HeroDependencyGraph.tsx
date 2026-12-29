import { useState } from 'react';
import { motion } from 'motion/react';
import { Lang } from '../../data/presentationData';

interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  r: number;
  role: 'hub' | 'bridge' | 'leaf';
  defective: boolean;
  loc: number;
  betweenness: string;
  egoSize: number;
}

const NODES: GraphNode[] = [
  { id: 'broker', label: 'MessageBroker', x: 250, y: 155, r: 22, role: 'hub', defective: true, loc: 840, betweenness: '0.42', egoSize: 6 },
  { id: 'router', label: 'QueueRouter', x: 135, y: 95, r: 17, role: 'bridge', defective: true, loc: 510, betweenness: '0.28', egoSize: 4 },
  { id: 'store', label: 'JournalStore', x: 375, y: 95, r: 18, role: 'bridge', defective: true, loc: 690, betweenness: '0.26', egoSize: 4 },
  { id: 'codec', label: 'WireCodec', x: 110, y: 225, r: 14, role: 'leaf', defective: false, loc: 320, betweenness: '0.07', egoSize: 3 },
  { id: 'tx', label: 'TxManager', x: 250, y: 265, r: 16, role: 'bridge', defective: true, loc: 465, betweenness: '0.21', egoSize: 4 },
  { id: 'cache', label: 'IndexCache', x: 395, y: 225, r: 14, role: 'leaf', defective: false, loc: 295, betweenness: '0.06', egoSize: 3 },
  { id: 'auth', label: 'AuthGuard', x: 55, y: 150, r: 12, role: 'leaf', defective: false, loc: 210, betweenness: '0.02', egoSize: 2 },
  { id: 'sync', label: 'ClusterSync', x: 445, y: 155, r: 13, role: 'leaf', defective: false, loc: 360, betweenness: '0.05', egoSize: 2 },
  { id: 'log', label: 'AuditLog', x: 250, y: 45, r: 12, role: 'leaf', defective: false, loc: 180, betweenness: '0.03', egoSize: 3 },
];

const EDGES: { from: string; to: string; type: 'call' | 'data' }[] = [
  { from: 'auth', to: 'router', type: 'call' },
  { from: 'router', to: 'broker', type: 'call' },
  { from: 'router', to: 'log', type: 'data' },
  { from: 'broker', to: 'store', type: 'data' },
  { from: 'broker', to: 'tx', type: 'call' },
  { from: 'broker', to: 'log', type: 'data' },
  { from: 'codec', to: 'broker', type: 'data' },
  { from: 'codec', to: 'router', type: 'call' },
  { from: 'tx', to: 'codec', type: 'data' },
  { from: 'tx', to: 'cache', type: 'call' },
  { from: 'store', to: 'cache', type: 'data' },
  { from: 'store', to: 'sync', type: 'call' },
  { from: 'sync', to: 'cache', type: 'data' },
  { from: 'store', to: 'log', type: 'data' },
];

export function HeroDependencyGraph({ lang }: { lang: Lang }) {
  const [selectedId, setSelectedId] = useState<string>('broker');
  const selected = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  const isConnected = (nodeId: string) =>
    nodeId === selectedId ||
    EDGES.some((e) => (e.from === selectedId && e.to === nodeId) || (e.to === selectedId && e.from === nodeId));

  return (
    <div className="flex flex-col h-full justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium text-slate-700 dark:text-slate-200">
          {lang === 'en' ? 'Interactive Software Dependency Network' : 'شبکه تعاملی وابستگی ماژول‌های نرم‌افزار'}
        </span>
        <span className="tabular-nums">
          {lang === 'en' ? 'Click any module' : 'روی هر ماژول کلیک کنید'}
        </span>
      </div>

      <div className="relative my-2 flex-1 flex items-center justify-center min-h-[240px]">
        <svg viewBox="0 0 500 310" className="w-full h-full max-h-[300px] overflow-visible" role="img" aria-label="Interactive software dependency graph">
          <defs>
            <marker id="hero-arrow-active" viewBox="0 0 10 10" refX="20" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
            </marker>
            <marker id="hero-arrow-muted" viewBox="0 0 10 10" refX="20" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
            </marker>
          </defs>

          {/* Subtle structural rings around selected hub */}
          <motion.circle
            cx={selected.x}
            cy={selected.y}
            r={selected.r + 22}
            fill="none"
            stroke="#0284C7"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={false}
            animate={{ cx: selected.x, cy: selected.y, opacity: 0.45 }}
            transition={{ duration: 0.35 }}
          />

          {/* Edges */}
          {EDGES.map((edge, idx) => {
            const src = NODES.find((n) => n.id === edge.from)!;
            const dst = NODES.find((n) => n.id === edge.to)!;
            const active = edge.from === selectedId || edge.to === selectedId;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={src.x}
                  y1={src.y}
                  x2={dst.x}
                  y2={dst.y}
                  stroke={active ? (edge.type === 'call' ? '#0284C7' : '#059669') : '#CBD5E1'}
                  className={active ? '' : 'dark:stroke-slate-700'}
                  strokeWidth={active ? 2 : 1.2}
                  strokeDasharray={edge.type === 'data' ? '4 3' : undefined}
                  opacity={active ? 0.9 : 0.45}
                  markerEnd={active ? 'url(#hero-arrow-active)' : 'url(#hero-arrow-muted)'}
                />
                {active && (
                  <motion.circle
                    r={2.8}
                    fill={edge.type === 'call' ? '#0284C7' : '#059669'}
                    initial={{ cx: src.x, cy: src.y, opacity: 0 }}
                    animate={{
                      cx: [src.x, dst.x],
                      cy: [src.y, dst.y],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.9,
                      repeat: Infinity,
                      delay: idx * 0.14,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const connected = isConnected(node.id);
            const fill = node.defective
              ? isSelected
                ? '#DC2626'
                : '#EF4444'
              : isSelected
              ? '#0284C7'
              : '#334155';

            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer focus:outline-none"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedId(node.id);
                }}
                aria-label={node.label}
              >
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={fill}
                  opacity={connected ? 1 : 0.35}
                  stroke={isSelected ? '#0F172A' : '#FFFFFF'}
                  className={isSelected ? 'dark:stroke-white' : 'dark:stroke-slate-900'}
                  strokeWidth={isSelected ? 2.5 : 2}
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.16 }}
                />
                <text
                  x={node.x}
                  y={node.y + node.r + 14}
                  textAnchor="middle"
                  className="fill-slate-700 dark:fill-slate-300 font-mono-data text-[10.5px] font-medium select-none"
                  opacity={connected ? 1 : 0.45}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Selected Node Inspector */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-mono-data">
          <span className="font-semibold text-slate-900 dark:text-slate-100">{selected.label}</span>
          <span className="text-slate-400">·</span>
          <span className={selected.defective ? 'text-red-600 dark:text-red-400 font-medium' : 'text-emerald-600 dark:text-emerald-400 font-medium'}>
            {selected.defective
              ? lang === 'en'
                ? '▲ Defect-Prone'
                : '▲ مستعد خطا'
              : lang === 'en'
              ? '● Clean Module'
              : '● ماژول سالم'}
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 font-mono-data tabular-nums">
          <span>LOC: {selected.loc}</span>
          <span>EN-Size: {selected.egoSize}</span>
          <span>GN-Betw: {selected.betweenness}</span>
        </div>
      </div>
    </div>
  );
}

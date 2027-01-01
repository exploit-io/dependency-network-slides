import { useId } from 'react';
import { original, positions, withShortcut } from '../../data/callGraph';
import { FileCode2 } from 'lucide-react';
import type { Lang } from '../../data/deck';

export type View = 'code' | 'local' | 'global';

interface GraphProps {
  lang: Lang;
  view?: View;
  shortcut?: boolean;
  trace?: boolean;
  depth?: number;
}

export function DependencyExample({ lang, view = 'global', shortcut = false, trace = false, depth }: GraphProps) {
  const prefix = useId();
  const fa = lang === 'fa';
  const { files, edges, neighbors, fromWeb } = shortcut ? withShortcut : original;
  const visible = (file: typeof files[number]) =>
    depth === undefined
      ? file === 'Orders' || view === 'global' || (view === 'local' && neighbors.has(file))
      : (fromWeb.get(file)?.distance ?? Infinity) <= depth;
  const description = fa
    ? 'فایل‌های Web و App فایل Orders را فراخوانی می‌کنند. Orders به Billing و Stock وصل است. Billing به Bank و Stock به Store وصل است.'
    : 'Web and App call Orders. Orders calls Billing and Stock. Billing calls Bank. Stock calls Store.';
  const extra = fa ? ' فایل Web مستقیماً Billing را هم فراخوانی می‌کند.' : ' Web also calls Billing directly.';
  return (
    <figure className="dependency-example">
      <svg viewBox="0 0 520 410" role="img" direction="ltr" aria-label={description + (shortcut ? extra : '')}>
        <defs>
          {['call', 'highlight'].map(id => (
            <marker key={id} id={prefix + id} markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M1 1 L4 4 L1 7" fill="none" stroke={id === 'call' ? 'var(--sub)' : 'var(--accent)'} strokeWidth="1.3" strokeLinejoin="round" />
            </marker>
          ))}
        </defs>
        {edges.map(({ from, to, path }) => {
          const added = from === 'Web' && to === 'Billing';
          const highlighted = added || (trace && (from === 'Billing' ||
            (!shortcut && (from === 'Web' || to === 'Billing'))));
          return (
            <path key={path} d={path} fill="none" stroke={highlighted ? 'var(--accent)' : 'var(--sub)'}
              strokeWidth={highlighted ? 3.5 : 2.5} strokeDasharray={added ? '8 5' : undefined}
              markerEnd={'url(#' + prefix + (highlighted ? 'highlight' : 'call') + ')'}
              opacity={visible(from) && visible(to) ? 1 : 0.18} />
          );
        })}
        {files.map(label => {
          const [x, y] = positions[label];
          const selected = depth === undefined ? label === 'Orders' : fromWeb.get(label)?.distance === depth;
          return (
            <g key={label} transform={`translate(${x},${y})`} opacity={visible(label) ? 1 : 0.18}>
              {selected && <rect x="-87" y="-32" width="174" height="64" rx="17" fill="var(--ink)" opacity=".14" />}
              <rect x="-80" y="-25" width="160" height="50" rx="11"
                fill={selected ? 'var(--ink)' : 'var(--paper)'} stroke={selected ? 'var(--ink)' : 'var(--rule)'} strokeWidth="2" />
              <g fill={selected ? 'var(--paper)' : 'currentColor'}>
                <FileCode2 x="-60" y="-12" size={24} color={selected ? 'var(--paper)' : 'var(--ink)'} />
                <text x="-24" y="7.5" fontSize="22" fontWeight="600">{label}</text>
              </g>
            </g>
          );
        })}
      </svg>
      <figcaption>{depth !== undefined
        ? (fa ? 'گره‌های پررنگ در این گام برای نخستین بار دیده می‌شوند.' : 'Filled nodes are first reached at this distance.')
        : trace
        ? shortcut ? (fa ? 'با فراخوانی مستقیم Billing از Web، مسیر تا Bank از Orders نمی‌گذرد.' : 'The dashed call lets Web reach Bank without going through Orders.')
        : (fa ? 'مسیر سبز کوتاه‌ترین مسیر از Web به Bank است.' : 'Teal marks the shortest path from Web to Bank.')
        : shortcut
        ? (fa ? 'خط‌چین، فراخوانی مستقیم Billing از Web است.' : 'The dashed line is a direct call from Web to Billing.')
        : fa ? 'مثال فرضی · پیکان از فایل فراخوان به فایل مقصد است.' : 'Example only · Each arrow points to the file being called.'}</figcaption>
    </figure>
  );
}

import { FileCode2 } from 'lucide-react';
import type { Lang } from '../../data/deck';

export type View = 'code' | 'local' | 'global';

const files = [
  { label: 'Web', x: 125, y: 46 },
  { label: 'App', x: 395, y: 46 },
  { label: 'Orders', x: 260, y: 154 },
  { label: 'Billing', x: 125, y: 262 },
  { label: 'Stock', x: 395, y: 262 },
  { label: 'Bank', x: 125, y: 364 },
  { label: 'Store', x: 395, y: 364 },
];

const calls = [
  'M125 71 C125 113 222 87 222 121',
  'M395 71 C395 113 298 87 298 121',
  'M222 179 C222 218 125 193 125 229',
  'M298 179 C298 218 395 193 395 229',
  'M125 287 V331',
  'M395 287 V331',
];

export function DependencyExample({ lang, view = 'global' }: { lang: Lang; view?: View }) {
  const fa = lang === 'fa';
  const opacity = (outer: boolean) => view === 'code' || (view === 'local' && outer) ? 0.2 : 1;
  return (
    <figure className="dependency-example">
      <svg viewBox="0 0 520 410" role="img" direction="ltr" aria-label={fa
        ? 'وب و اپ، سفارش را فراخوانی می‌کنند. سفارش، پرداخت و موجودی را فراخوانی می‌کند. پرداخت به بانک و موجودی به انبار متصل است.'
        : 'Web and App call Orders. Orders calls Billing and Stock. Billing calls Bank. Stock calls Store.'}>
        <defs>
          <marker id="call" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M1 1 L4 4 L1 7" fill="none" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
          </marker>
        </defs>
        {calls.map((path, index) => (
          <path key={path} d={path} fill="none" stroke="var(--ink)" strokeWidth="2.5"
            markerEnd="url(#call)" opacity={opacity(index >= 4)} />
        ))}
        {files.map(({ label, x, y }) => {
          const selected = label === 'Orders';
          return (
            <g key={label} transform={`translate(${x},${y})`} opacity={selected ? 1 : opacity(y > 300)}>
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
      <figcaption>{fa ? 'مثال فرضی · پیکان از فایل فراخوان به فایل مقصد است.' : 'Example only · Each arrow points to the file being called.'}</figcaption>
    </figure>
  );
}

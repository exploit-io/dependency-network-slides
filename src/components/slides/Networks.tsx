import { useState } from 'react';
import { original, withShortcut } from '../../data/callGraph';
import type { Lang } from '../../data/deck';
import { DependencyExample } from '../visuals/DependencyExample';

type Props = { lang: Lang };

function NetworkMeasure({ lang, global }: Props & { global: boolean }) {
  const fa = lang === 'fa';
  const [shortcut, setShortcut] = useState(false);
  const graph = shortcut ? withShortcut : original;
  const { incoming, outgoing, ties, possible, betweenness } = graph;
  const density = (ties / possible).toLocaleString(lang, { style: 'percent', maximumFractionDigits: 1 });
  return (
    <div className="split network-measure">
      <div>
        <p>{global
          ? (fa ? 'مرکزیت بینابینی سهم هر گره را در کوتاه‌ترین مسیرهای بین جفت‌های دیگر می‌سنجد.'
            : 'Betweenness adds up the fraction of shortest paths through Orders for each pair of other files.')
          : (fa ? 'شبکهٔ خودمحور شامل Orders، همسایه‌های مستقیمش و یال‌های میان آن‌هاست.'
            : 'The ego network includes Orders, its callers, the files it calls and the links among them.')}</p>
        <div className="switcher" role="group" aria-label={fa ? 'تغییر گراف' : 'Change the graph'}>
          <button aria-pressed={!shortcut} onClick={() => setShortcut(false)}>{fa ? 'گراف اولیه' : 'Original graph'}</button>
          <button aria-pressed={shortcut} onClick={() => setShortcut(true)}>{fa ? 'فراخوانی مستقیم Billing از Web' : 'Web calls Billing directly'}</button>
        </div>
        <div aria-live="polite">
          <dl className="readout">
            <div>
              <dt>{fa ? 'درجهٔ ورودی' : 'In-degree'}</dt>
              <dd>{incoming.length.toLocaleString(lang)}</dd>
            </div>
            <div>
              <dt>{fa ? 'درجهٔ خروجی' : 'Out-degree'}</dt>
              <dd>{outgoing.length.toLocaleString(lang)}</dd>
            </div>
            <div>
              <dt>{global ? (fa ? 'بینابینی خام' : 'Raw betweenness') : (fa ? 'چگالی همسایه‌ها' : 'Neighbor density')}</dt>
              <dd>{global ? betweenness.toLocaleString(lang) : density}</dd>
            </div>
          </dl>
          {global ? (
            <>
              <p className="equation" dir="ltr">
                B(Orders) = {shortcut ? '8 − 2' : '2 × 4'} = {betweenness}
              </p>
              <p>{shortcut
                ? (fa ? 'کوتاه‌ترین مسیرهای Web به Billing و Bank دیگر از Orders نمی‌گذرند. درجهٔ Orders ثابت است.'
                  : 'The shortest routes from Web to Billing and Bank now bypass Orders. Its degree stays the same.')
                : (fa ? 'از هر یک از دو مبدأ Web و App، چهار مقصد از مسیر Orders در دسترس است.'
                  : 'From Web and App, the shortest routes to Billing, Stock, Bank and Store all pass through Orders.')}</p>
            </>
          ) : (
            <>
              <p className="equation" dir="ltr">D = {ties} / (4 × 3) = {ties} / {possible}</p>
              <p>{fa
                ? 'بین چهار همسایه، ۱۲ یال جهت‌دار ممکن است. یال‌های متصل به خود Orders را در چگالی نمی‌شماریم.'
                : 'Each neighbor can call three others. Density counts the links present out of these 12 possibilities.'}</p>
            </>
          )}
        </div>
      </div>
      <DependencyExample lang={lang} view={global ? 'global' : 'local'} shortcut={shortcut} trace={global} />
    </div>
  );
}

export function EgoNetwork({ lang }: Props) {
  return <NetworkMeasure lang={lang} global={false} />;
}

export function Betweenness({ lang }: Props) {
  return <NetworkMeasure lang={lang} global />;
}

export function MetricFamilies({ lang }: Props) {
  const fa = lang === 'fa';
  const groups = [
    ['Code', 54, fa ? 'اندازه، پیچیدگی و عمق تودرتویی کد' : 'File size, complexity and nesting depth'],
    ['EN', 40, fa ? 'شبکهٔ محلی، از جمله چگالی و دسترسی دوگامی' : 'Ego network, including density and two-step reach'],
    ['GN', 24, fa ? 'شبکهٔ سراسری، از جمله بینابینی و نزدیکی' : 'Global network, including betweenness and closeness'],
    ['SNA', 64, fa ? 'همهٔ معیارهای محلی و سراسری' : 'All local and global metrics (EN + GN)'],
    ['SM', 118, fa ? 'همهٔ معیارهای کد و شبکه' : 'All code and network metrics (Code + SNA)'],
    ['COM', null, fa ? 'معیارهای ترکیبی پس از حذف هم‌خطی شدید' : 'Combined metrics after filtering for collinearity'],
  ] as const;
  return (
    <>
      <div className="families">
        {[groups.slice(0, 3), groups.slice(3)].map((group, i) => (
          <div key={i}>
            <h3>{i === 0 ? (fa ? 'گروه‌های پایه' : 'Individual sets') : (fa ? 'گروه‌های ترکیبی' : 'Combined sets')}</h3>
            <dl>
              {group.map(([id, count, label]) => (
                <div key={id}>
                  <dt><bdi>{id}</bdi><span dir="ltr">{count === null ? 'VIF < 10' : count.toLocaleString(lang)}</span></dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="source">{fa
        ? 'جدول ۲ · ضریب تورم واریانس (VIF) بالا یعنی سایر معیارها یک ویژگی را خوب پیش‌بینی می‌کنند. ۱۷ معیار در همهٔ پروژه‌ها از فیلتر گذشتند.'
        : 'Table 2 · A high variance inflation factor (VIF) means other metrics predict a feature well. Only 17 metrics passed the filter in every project.'}</p>
    </>
  );
}

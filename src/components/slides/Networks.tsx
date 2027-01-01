import { useState } from 'react';
import { original, withShortcut } from '../../data/callGraph';
import { results } from '../../data/results';
import { DependencyExample } from '../visuals/DependencyExample';
import type { Props } from './Study';

export function CodeMetrics({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <div className="split">
      <dl className="descriptions">
        <dt>{fa ? '۱۲ معیار در سطح متد' : '12 method-level metrics'}</dt>
        <dd>{fa ? 'هالستد و مک‌کیب، عملگرها و مسیرهای مستقل اجرا را توصیف می‌کنند.' : 'Halstead measures describe operators and operands. McCabe complexity counts independent paths.'}</dd>
        <dt>{fa ? '۵ معیار در سطح کلاس' : '5 class-level metrics'}</dt>
        <dd>{fa ? 'معیارهای CK شامل وابستگی کلاس‌ها (CBO) و عمق وراثت (DIT) هستند.' : 'CK metrics include coupling between objects (CBO) and depth of inheritance (DIT).'}</dd>
        <dt>{fa ? '۳۷ معیار در سطح فایل' : '37 file-level metrics'}</dt>
        <dd>{fa ? 'تعداد خطوط کد (LOC)، تعداد دستورات و میانگین پیچیدگی.' : 'Lines of code (LOC), statement count and average cyclomatic complexity.'}</dd>
      </dl>
      <figure>
        <figcaption>{fa ? 'مثال فرضی از تودرتویی متدها' : 'Example method nesting depths'}</figcaption>
        <h3 dir="ltr">Orders.java · 80 LOC</h3>
        <div dir="ltr" className="depths">{[['read()',1],['save()',2],['checkout()',6]].map(([method,n]) =>
          <div key={method}><code>{method}</code><span style={{width: Number(n)*100/6+'%'}}/><b>{n}</b></div>)}</div>
        <p dir="ltr" className="formula">min = 1 · mean = 3 · max = 6</p>
      </figure>
    </div>
    <p className="finding">{fa ? 'در ردیف هر فایل، بیشینهٔ ۶ متد پیچیده‌ای را آشکار می‌کند که در میانگین ۳ پیدا نیست.' :
      'Each file gets one row. The maximum reveals a method nested twice as deeply as the average.'}</p>
  </>;
}

export function NetworkMetrics({ lang }: Props) {
  const fa = lang === 'fa';
  const [shortcut, setShortcut] = useState(true);
  const graph = shortcut ? withShortcut : original;
  return <div className="split network">
    <div>
      <h3>{fa ? '۶۴ معیار تحلیل شبکهٔ اجتماعی (SNA)' : '64 social network analysis (SNA) metrics'}</h3>
      <dl className="descriptions">
        <dt>{fa ? 'شبکهٔ محلی (EN) با ۴۰ معیار' : '40 ego network metrics (EN)'}</dt>
        <dd>{fa ? 'اندازه، چگالی و واسطه‌گری در همسایگی ورودی، خروجی یا هر دو.' : 'Size, density and brokerage in incoming, outgoing or combined neighborhoods.'}</dd>
        <dt>{fa ? 'شبکهٔ سراسری (GN) با ۲۴ معیار' : '24 global network metrics (GN)'}</dt>
        <dd>{fa ? 'درجه، نزدیکی، بینابینی و حفره‌های ساختاری در کل گراف.' : 'Degree, closeness, betweenness and structural holes across the graph.'}</dd>
      </dl>
      <table className="compact" aria-live="polite">
        <thead><tr><th>Orders</th><th>{fa ? 'پیش از تغییر' : 'Original'}</th><th>{fa ? 'اکنون' : 'Current'}</th></tr></thead>
        <tbody>
          <tr><th>{fa ? 'درجه' : 'Degree'}</th><td>{original.neighbors.size}</td><td>{graph.neighbors.size}</td></tr>
          <tr><th>{fa ? 'چگالی همسایه‌ها' : 'Neighbor density'}</th><td>0/12</td><td><bdi>{graph.ties}/{graph.possible}</bdi></td></tr>
          <tr><th>{fa ? 'بینابینی خام' : 'Raw betweenness'}</th><td>{original.betweenness}</td><td>{graph.betweenness}</td></tr>
        </tbody>
      </table>
      <button className="start" aria-pressed={shortcut} onClick={() => setShortcut(!shortcut)}>{shortcut
        ? (fa ? 'حذف فراخوانی مستقیم' : 'Remove the direct call')
        : (fa ? 'افزودن فراخوانی Billing از Web' : 'Add a direct call from Web to Billing')}</button>

    </div>
    <div>
      <DependencyExample lang={lang} shortcut={shortcut} trace/>
      <p className="minor">{fa ? 'در بازبینی درون پروژه، از ۳۰ نسخه، EN در ۱۹ نسخه، GN در ۱۸ نسخه و ترکیب آن‌ها در ۲۱ نسخه از نظر CE بهتر از کد بود.' :
        'Within releases, EN beat Code on review cost-effectiveness in 19 of 30 cases, GN in 18 and both together in 21.'}</p>
    </div>
  </div>;
}

export function Combined({ lang }: Props) {
  const fa = lang === 'fa';
  const data = results.within;
  return <>
    <div className="split">
      <dl className="descriptions">
        <dt>{fa ? 'ترکیب ساده (SM)' : 'Simple combination (SM)'}</dt>
        <dd>{fa ? 'تمام ویژگی‌های کد و شبکه حفظ می‌شوند.' : 'Keep all code and network features.'}</dd>
        <dd dir="ltr" className="formula">54 Code + 64 SNA = 118</dd>
        <dt>{fa ? 'معیارهای مشترک (COM)' : 'Common metrics (COM)'}</dt>
        <dd>{fa ? 'شرط VIF کمتر از ۱۰ را در پروژه، در همهٔ نسخه‌های آن یا در همهٔ پروژه‌ها بررسی کنید. بین پروژه‌ها ۱۷ ویژگی مشترک می‌ماند.' :
          'Apply VIF below 10 within a project. For transfer, features must pass in every version or every project. Just 17 pass across all projects.'}</dd>
      </dl>
      <div>
        <h3>{fa ? 'عامل تورم واریانس' : 'Variance inflation factor'}</h3>
        <p>{fa ? 'یک ویژگی را از روی بقیه پیش‌بینی می‌کنیم. ضریب تعیین بالاتر یعنی هم‌خطی بیشتر.' :
          'Regress one feature on the others. A higher R² means more overlap.'}</p>
        <p dir="ltr" className="formula">VIF = 1 / (1 − R²)</p>
        <table className="compact"><thead><tr><th>{fa ? 'مثال' : 'Example'}</th><th>R²</th><th>VIF</th><th>COM</th></tr></thead>
          <tbody><tr><th>A</th><td>0.80</td><td>5</td><td>{fa ? 'حفظ' : 'Keep'}</td></tr>
          <tr><th>B</th><td>0.95</td><td>20</td><td>{fa ? 'حذف' : 'Drop'}</td></tr></tbody></table>
      </div>
    </div>
    <p className="finding">{fa ? 'در ۳۰ نسخه، SM در ۱۹ مورد و COM در ۱۷ مورد AUC را نسبت به کد بهبود دادند. برای دقت مثبت، COM در ۱۱ مورد و SM در ۹ مورد بهتر بود.' :
      `Within 30 releases, SM beat Code on AUC more often than COM (${data.AUC.SM[1]} vs ${data.AUC.COM[1]}). COM led on precision (${data.Precision.COM[1]} vs ${data.Precision.SM[1]}).`}</p>
  </>;
}

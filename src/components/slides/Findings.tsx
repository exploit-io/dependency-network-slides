import type { Props } from './Study';
import { results } from '../../data/results';

// Table 4, effort-aware CE. ER is reported separately in the same table. Each count compares one network family against code alone.
const review = [
  ['SNA', results.within.CE.SNA[1], 30],
  ['EN', results.versions.CE.EN[1], 21],
  ['GN', results.projects.CE.GN[1], 30],
] as const;

export function Answers({ lang }: Props) {
  const fa = lang === 'fa';
  const contexts = fa ? ['درون پروژه', 'بین نسخه‌ها', 'بین پروژه‌ها'] : ['Within project', 'Cross-version', 'Cross-project'];
  const mixed = fa ? 'کد رقابتی ماند' : 'Code competitive';
  return <>
    <p className="lead">{fa ? 'فقط در اولویت‌بندی بازبینی، شبکه در هر سه زمینه کمک کرد. بهترین نوع شبکه با منبع آموزش تغییر کرد.' :
      'Review order improved in every context. The most useful network features changed with the training source.'}</p>
    <table className="answers">
      <thead><tr>{(fa ? ['پرسش','شمارش','دسته‌بندی','اولویت بازبینی','برتری در CE'] :
        ['Question', 'Count', 'Classification', 'Review order', 'CE wins']).map(t => <th key={t}>{t}</th>)}</tr></thead>
      <tbody>{review.map(([family,wins,n], i) => <tr key={family}>
        <th><bdi>RQ{i+1}</bdi> · {contexts[i]}</th>
        <td className={i===0 ? 'accent' : ''}>{i===0 ? 'SM / COM' : 'Code'}</td>
        <td className={i===0 ? 'accent' : ''}>{i===0 ? 'SM / COM' : mixed}</td>
        <td className="accent">{i===1 ? 'EN / COM' : family}</td>
        <td><bdi>{family} · {wins}/{n}</bdi></td>
      </tr>)}</tbody>
    </table>
    <p className="finding">{fa ? 'در انتقال، برتری کلی در دسته‌بندی دیده نشد. با این حال بین پروژه‌ها GN خطای احتمال را در ۲۴ مجموعه از ۳۰ مجموعه کاهش داد. بین نسخه‌ها COM در ۱۱ مجموعه از ۲۱ مجموعه تلاش را کاهش داد.' :
      'Classification gains varied by measure. Across projects, GN improved Brier score in 24 of 30 datasets. Across versions, COM reduced review effort in 11 of 21.'}</p>
    <p className="minor">{fa ? 'محدودیت‌ها شامل ۹ پروژهٔ متن‌باز جاوا، هزینه برحسب خطوط به‌جای زمان و خطر بیش‌برازش در نمونه‌های کوچک است.' :
      'Limits include nine open-source Java projects, LOC as a proxy for review time and possible overfitting on small samples.'}</p>
  </>;
}

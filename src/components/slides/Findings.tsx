import { useState } from 'react';
import { Check } from 'lucide-react';
import { Lang } from '../../data/deck';
import { PRESENTATION_META } from '../../data/transcriptData';

type Props = { lang: Lang };

// Table 4, effort-aware CE. Each count compares one network family against code alone.
const settings = [
  {
    label: { en: 'Same release', fa: 'همان نسخه' },
    training: { en: 'Other files in ActiveMQ 5.1.0', fa: 'فایل‌های دیگر از ActiveMQ 5.1.0' },
    wins: [19, 18, 21], total: 30,
  },
  {
    label: { en: 'Earlier releases', fa: 'نسخه‌های قبلی' },
    training: { en: 'Earlier versions of the same project (ActiveMQ 5.0.0)', fa: 'نسخه‌های قبلی همین پروژه (ActiveMQ 5.0.0)' },
    wins: [8, 6, 5], total: 21,
  },
  {
    label: { en: 'Another project', fa: 'پروژه‌ای دیگر' },
    training: { en: 'Latest studied release of another project (Camel 2.11.0)', fa: 'آخرین نسخهٔ بررسی‌شده از پروژه‌ای دیگر (Camel 2.11.0)' },
    wins: [1, 10, 2], total: 30,
  },
];

export function Training({ lang }: Props) {
  const fa = lang === 'fa';
  return (
    <>
      <p className="lead">{fa
        ? 'پژوهشگران هر سه هدف را روی ۳۰ نسخه از ۹ پروژهٔ متن‌باز جاوا بررسی کردند.'
        : 'The researchers tested all three tasks across 30 releases of 9 open-source Java projects.'}</p>
      <table className="training">
        <thead><tr>
          <th>{fa ? 'منبع آموزش' : 'Training source'}</th>
          <th>{fa ? 'نمونهٔ دادهٔ آموزش' : 'Example training data'}</th>
          <th>{fa ? 'نسخهٔ آزمون' : 'Test release'}</th>
        </tr></thead>
        <tbody>
          {settings.map(({ label, training }) => (
            <tr key={label.en}>
              <th scope="row">{label[lang]}</th>
              <td>{training[lang]}</td>
              <td><bdi>ActiveMQ 5.1.0</bdi></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="source">{fa
        ? 'مثال بر اساس جدول ۳ و بخش ۴٫۲٫۲ · در حالت اول، فایل‌های آموزش و آزمون جدا هستند.'
        : 'Example from Table 3 and §4.2.2 · In the same release, training and test files are kept separate.'}</p>
    </>
  );
}

export function MainResult({ lang }: Props) {
  const fa = lang === 'fa';
  const code = fa ? 'فقط کد' : 'Code only';
  const combined = fa ? 'کد و شبکه' : 'Code + network';
  const priority = fa
    ? ['محلی و سراسری', 'محلی یا ترکیب گزینشی کد و شبکه', 'سراسری']
    : ['Local + global', 'Local or a filtered mix of code and network', 'Global'];
  return (
    <>
      <p className="lead">{fa
        ? 'برای اولویت‌بندی بازبینی، معیارهای شبکه در هر سه حالت مفید بودند.'
        : 'Models ranked files for review more effectively in all three settings.'}</p>
      <table className="matrix">
        <thead><tr>
          <th>{fa ? 'منبع آموزش' : 'Training source'}</th>
          <th>{fa ? 'دسته‌بندی' : 'Classification'}</th>
          <th>{fa ? 'شمارش' : 'Count'}</th>
          <th>{fa ? 'اولویت بازبینی' : 'Review priority'}</th>
        </tr></thead>
        <tbody>
          {settings.map(({ label }, i) => (
            <tr key={label.en}>
              <th scope="row">{label[lang]}</th>
              {[i === 0 ? combined : code, i === 0 ? combined : code, priority[i]].map((value, col) => (
                <td key={col} className={value === code ? '' : 'improved'}>
                  {value !== code && <Check aria-hidden size={19} strokeWidth={3} />}
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="source">{fa
        ? 'جدول ۸ · هر خانه معیارهای برتر را نشان می‌دهد. تیک یعنی بهبود نسبت به مدل «فقط کد». گاهی بهبود اندک بود.'
        : 'Table 8 · Each cell shows the leading metrics overall. Checks mark gains over code alone. Some gains were small.'}</p>
    </>
  );
}

export function ReviewChart({ lang }: Props) {
  const fa = lang === 'fa';
  const [active, setActive] = useState(0);
  const { wins, total } = settings[active];
  const names = fa ? ['محلی', 'سراسری', 'هر دو با هم'] : ['Local', 'Global', 'Local + global'];
  return (
    <>
      <p className="lead">{fa
        ? 'معیار کارایی بازبینی به یافتن خطاهای بیشتر با خواندن خطوط کمتر امتیاز می‌دهد.'
        : 'A ranking scores better when reviewers find more defects after reading fewer lines.'}</p>
      <div className="switcher" role="group" aria-label={fa ? 'منبع آموزش' : 'Training source'}>
        {settings.map(({ label }, i) => (
          <button key={label.en} aria-pressed={active === i} onClick={() => setActive(i)}>{label[lang]}</button>
        ))}
      </div>
      <figure className="comparison" aria-live="polite">
        <figcaption>{fa ? 'تعداد مجموعه‌داده‌هایی که مدل شبکه از مدل «فقط کد» بهتر بود' : 'Datasets where network metrics beat code alone on review cost-effectiveness'}</figcaption>
        {wins.map((n, i) => (
          <div className="bar" key={i}>
            <span>{names[i]}</span>
            <div className="track">
              <div className={n === Math.max(...wins) ? 'best' : ''} style={{ width: `${100 * n / total}%` }} />
            </div>
            <strong>{fa ? `${n.toLocaleString('fa-IR')} از ${total.toLocaleString('fa-IR')}` : `${n} of ${total}`}</strong>
          </div>
        ))}
      </figure>
      <p className="source">{fa
        ? 'جدول ۴ · فقط تفاوت‌های معنادار با اندازهٔ اثر دست‌کم متوسط در شاخص کارایی بازبینی شمرده شده‌اند.'
        : 'Table 4 · Cost-effectiveness (CE). Counts include only statistically significant gains with at least a medium effect.'}</p>
    </>
  );
}

export function Takeaway({ lang }: Props) {
  const fa = lang === 'fa';
  return (
    <>
      <ol className="actions">
        {(fa ? [
          'مدلی بسازید که فقط از معیارهای کد استفاده کند.',
          'معیارهای محلی و سراسری را جداگانه، با هم و در کنار کد بیازمایید.',
          'برای هدف خود، مدل‌ها را روی فایل‌های خارج از داده‌های آموزش مقایسه کنید.',
        ] : [
          'Start with a model that uses only code metrics.',
          'Test local and global metrics separately, together and alongside code.',
          'Compare models on unseen files for the task your team cares about.',
        ]).map((text, i) => <li key={text}><span>{(i + 1).toLocaleString(lang)}</span>{text}</li>)}
      </ol>
      <p className="limit">{fa
        ? 'این مطالعه فقط پروژه‌های متن‌باز جاوا را بررسی کرد. تعداد خطوط کد تخمینی از هزینهٔ بازبینی بود.'
        : 'The study covered only open-source Java projects. Lines of code were a proxy for review effort.'}</p>
      <a className="source" href="https://doi.org/10.1109/TSE.2021.3131950" target="_blank" rel="noreferrer">
        {fa ? 'گونگ و همکاران (۲۰۲۱)' : 'Gong et al. (2021)'} · {PRESENTATION_META.paperTitle[lang]}
      </a>
    </>
  );
}

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Binary, ListOrdered, Hash } from 'lucide-react';
import { Lang, SLIDES_META } from '../../data/deck';
import { DependencyExample, View } from '../visuals/DependencyExample';

export function Cover({ lang, onStart }: { lang: Lang; onStart: () => void }) {
  const fa = lang === 'fa';
  return (
    <div className="split cover">
      <div>
        <p className="eyebrow" dir="ltr">Gong et al. &nbsp; / &nbsp; IEEE TSE &nbsp; / &nbsp; 2021</p>
        <h1 className="font-display">{SLIDES_META[0].title[lang]}</h1>
        <p className="lead">{fa
          ? 'بررسی وابستگی‌ها در هر سه حالت به تعیین اولویت بازبینی فایل‌ها کمک کرد.'
          : 'Across all three settings, dependencies helped models rank files for review.'}</p>
        <button className="start" onClick={onStart}>
          {fa ? 'دیدن مثال' : 'Explore the example'}
          {fa ? <ArrowLeft size={19} /> : <ArrowRight size={19} />}
        </button>
      </div>
      <DependencyExample lang={lang} />
    </div>
  );
}

export function FileMetrics({ lang }: { lang: Lang }) {
  const fa = lang === 'fa';
  const [view, setView] = useState<View>('global');
  const views = [
    {
      id: 'code',
      title: fa ? 'گره · یک فایل' : 'Node · One file',
      text: fa ? 'فایل Orders شامل ۸۰ خط کد است. اندازه و پیچیدگی از معیارهای کد هستند.' : 'Orders has 80 lines. Size and complexity describe the code inside a file.',
    },
    {
      id: 'local',
      title: fa ? 'یال · وابستگی جهت‌دار' : 'Edge · Directed dependency',
      text: fa ? 'فایل Web تابعی از Orders را فراخوانی می‌کند. مقاله وابستگی داده را هم در نظر گرفت.' : 'Web calls Orders. The study also linked files when one used data from another.',
    },
    {
      id: 'global',
      title: fa ? 'گراف · یک نسخه از پروژه' : 'Graph · One release',
      text: fa ? 'مثال ما ۷ گره و ۶ یال دارد. در جدول ۳، نسخهٔ ۵٫۱٫۰ پروژهٔ ActiveMQ دارای ۱٬۹۴۳ ماژول و ۹٬۶۴۰ یال است.' : 'Our example has 7 nodes and 6 calls. ActiveMQ 5.1.0 had 1,943 modules and 9,640 edges (Table 3).',
    },
  ] as const;
  return (
    <div className="split">
      <div className="choices">
        {views.map(({ id, title, text }) => (
          <button key={id} aria-pressed={view === id} onClick={() => setView(id)}>
            <strong>{title}</strong>
            <span>{text}</span>
          </button>
        ))}
      </div>
      <DependencyExample lang={lang} view={view} />
    </div>
  );
}

export function Tasks({ lang }: { lang: Lang }) {
  const fa = lang === 'fa';
  const tasks = [
    { Icon: Binary, label: fa ? 'دسته‌بندی' : 'Classification', question: fa ? 'آیا این فایل خطا دارد؟' : 'Does this file have a defect?' },
    { Icon: Hash, label: fa ? 'شمارش' : 'Count', question: fa ? 'چند خطا دارد؟' : 'How many defects does it have?' },
    { Icon: ListOrdered, label: fa ? 'اولویت بازبینی' : 'Review priority', question: fa ? 'با وقت محدود، کدام فایل را اول بخوانیم؟' : 'Which file should we review first?' },
  ];
  return (
    <div className="split">
      <dl className="task-list">
        {tasks.map(({ Icon, label, question }) => (
          <div key={label}>
            <dt><Icon aria-hidden size={22} />{label}</dt>
            <dd>{question}</dd>
          </div>
        ))}
      </dl>
      <figure className="sample">
        <figcaption>{fa ? 'مثال فرضی' : 'Illustrative example'}</figcaption>
        <h3>{fa ? 'فرض کنید احتمال خطای دو فایل برابر است.' : 'Suppose both files are equally likely to have a defect.'}</h3>
        {([['Orders', 80], ['Billing', 320]] as const).map(([name, size]) => (
          <div className="size-bar" key={name}>
            <div><bdi>{name}</bdi><span>{fa ? `${size.toLocaleString('fa-IR')} خط` : `${size} lines`}</span></div>
            <div className="track"><div style={{ width: `${size / 320 * 100}%` }} /></div>
          </div>
        ))}
        <p>{fa ? 'با انتخاب Orders فقط یک‌چهارم تعداد خطوط را می‌خوانیم.' : 'Start with Orders. It has a quarter as many lines.'}</p>
      </figure>
    </div>
  );
}

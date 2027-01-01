import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Lang, SLIDES_META } from '../../data/deck';
import { PRESENTATION_META } from '../../data/transcriptData';
import { DependencyExample } from '../visuals/DependencyExample';

export type Props = { lang: Lang };

export function Cover({ lang, onStart }: Props & { onStart: () => void }) {
  const fa = lang === 'fa';
  return <div className="split cover">
    <div>
      <a className="citation" dir="ltr" href="https://doi.org/10.1109/TSE.2021.3131950" target="_blank" rel="noreferrer">
        Gong et al. · IEEE TSE · 2021
      </a>
      <h1 className="font-display">{SLIDES_META[0].title[lang]}</h1>
      <p className="lead">{fa
        ? 'وقت بازبینی محدود است. برای انتخاب اولین فایل، دانستن اینکه کدام فایل‌ها Orders را فراخوانی می‌کنند چه چیزی به اطلاعات اندازه و پیچیدگی کد می‌افزاید؟'
        : 'We can only review part of a release. Can the calls into Orders tell us more about defect risk than file size and complexity alone?'}</p>
      <button className="start" onClick={onStart}>{fa ? 'روند پژوهش' : 'Follow the study'}{fa ? <ArrowLeft/> : <ArrowRight/>}</button>
    </div>
    <DependencyExample lang={lang}/>
    <p className="paper-title">{PRESENTATION_META.paperTitle[lang]}</p>
  </div>;
}

export function Workflow({ lang }: Props) {
  const fa = lang === 'fa';
  const steps = fa ? [
    ['استخراج', 'کد و وابستگی‌ها را به خطاهای پس از انتشار پیوند دهید.'],
    ['نمونه‌گیری', 'بسته به زمینه، ۱۰۰ نمونهٔ آموزش با جایگذاری بسازید.'],
    ['تبدیل داده', 'مقیاس ویژگی‌ها را به بازهٔ صفر تا یک ببرید یا لگاریتم بگیرید.'],
    ['آموزش', 'برای هر خانوادهٔ ویژگی یک مدل را روی همان نمونه آموزش دهید.'],
    ['سنجش', 'شمارش، هشدار و اولویت بازبینی را روی دادهٔ آزمون بسنجید.'],
    ['مقایسه', 'مدل‌ها را رتبه‌بندی و موارد برتری نسبت به کد را بشمارید.'],
  ] : [
    ['Extract', 'Link source metrics and file dependencies to post-release defects.'],
    ['Resample', 'Choose a training source. Draw 100 samples with replacement.'],
    ['Transform', 'Scale features to the unit interval or take logarithms.'],
    ['Train', 'Fit one model per feature family on the same sample.'],
    ['Score', 'Evaluate counts, alerts and review order on held-out files.'],
    ['Compare', 'Rank the models and count gains over the code baseline.'],
  ];
  return <>
    <ol className="workflow">{steps.map(([name, body], i) => <li key={name}>
      <strong><bdi>{i + 1}</bdi>{name}</strong><p>{body}</p>
    </li>)}</ol>
    <p className="finding">{fa ? 'برای فایل‌های آزمون یکسان، افزودن همهٔ معیارهای شبکه به کد در ۱۳ نسخه از ۳۰ نسخه میانگین خطای مطلق را کاهش داد.' :
      'On the same test files, adding dependencies reduced mean absolute error in 13 of 30 releases.'}</p>
  </>;
}

export function Questions({ lang }: Props) {
  const fa = lang === 'fa';
  const items = fa ? [
    ['درون پروژه', 'آیا پیوندهای فایل‌ها به پیش‌بینی برای فایل‌های دیگر همین نسخه کمک می‌کنند؟'],
    ['بین نسخه‌ها', 'آیا الگوهای شبکه در نسخه‌های پیشین برای نسخهٔ بعدی مفیدند؟'],
    ['بین پروژه‌ها', 'آیا وابستگی‌های یک پروژه به پیش‌بینی خطا در پروژه‌ای دیگر کمک می‌کنند؟'],
  ] : [
    ['Within project', 'Do dependencies help predict defects in other files of this release?'],
    ['Cross-version', 'Do network patterns in earlier releases help on the next release?'],
    ['Cross-project', 'Can dependencies in one project improve predictions in another?'],
  ];
  return <>
    <p className="lead">{fa ? 'اگر تاریخچهٔ تغییرات در دسترس نباشد، هنوز می‌توان هم ویژگی‌های کد و هم شبکهٔ وابستگی را از کد منبع استخراج کرد.' :
      'Even without change history, source files reveal both code properties and dependencies. Which evidence helps when the training data changes?'}</p>
    <div className="questions">{items.map(([name, question], i) => <div key={name}>
      <bdi>RQ{i + 1}</bdi><strong>{name}</strong><p>{question}</p>
    </div>)}</div>
    <p className="finding">{fa ? 'سه آزمون در هر زمینه، برای تعداد خطا، تشخیص فایل معیوب و اولویت بازبینی انجام شد.' :
      'Each question has three tests. Estimate defects, flag defective files and rank files for review.'}</p>
  </>;
}

export function Related({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <table><thead><tr>{(fa ? ['پژوهش', 'هدف و زمینه', 'نتیجه'] : ['Study', 'Task and context', 'Finding']).map(t => <th key={t}>{t}</th>)}</tr></thead>
      <tbody>{[
        ['Zimmermann & Nagappan [105]', fa ? 'شمارش درون پروژه' : 'Within-project count', fa ? 'ترکیب کد و شبکه بهتر بود.' : 'Code plus network performed best.'],
        ['Prateek et al. [68]', fa ? 'دسته‌بندی بین نسخه‌ها' : 'Cross-version classification', fa ? 'کد از شبکه بهتر بود.' : 'Code beat network features.'],
        ['Premraj & Herzig [69]', fa ? 'دسته‌بندی بین نسخه‌ها' : 'Cross-version classification', fa ? 'کد، شبکه و ترکیب آن‌ها مشابه بودند.' : 'Code, network and their mix performed similarly.'],
        ['Ma et al. [48]', fa ? 'اولویت بازبینی بین پروژه‌ها' : 'Cross-project review order', fa ? 'کد و شبکه مشابه بودند.' : 'Code and network performed similarly.'],
      ].map(([study, task, finding]) => <tr key={study}><th><bdi>{study}</bdi></th><td>{task}</td><td>{finding}</td></tr>)}</tbody>
    </table>
    <p className="finding">{fa ? 'در این هشت پژوهش، شمارش بین نسخه‌ها یا پروژه‌ها بررسی نشد و معیارهای محلی و سراسری جداگانه آزموده نشدند.' :
      'Two gaps remained across all eight studies. None tested defect counts across versions or projects, or separated local from global network metrics.'}</p>
  </>;
}

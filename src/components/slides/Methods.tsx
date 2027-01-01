import type { Props } from './Study';
import { sample, model, optimal, ce, er, mae, rmse, found, effort } from '../../data/example';
import { results } from '../../data/results';

export function Tasks({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <p className="lead">{fa ? 'سه خروجی پیش‌بینی خطای نرم‌افزار (SDP) برای چهار فایل فرضی' : 'Three software defect prediction (SDP) tasks applied to four fictional files.'}</p>
    <table className="sample">
      <thead><tr>{(fa ? ['فایل','خطوط','تعداد پیش‌بینی','احتمال خطا','احتمال در هر خط','خطای واقعی'] :
        ['File','LOC','Predicted count','Risk','Risk per line','Actual defects']).map(t => <th key={t}>{t}</th>)}</tr></thead>
      <tbody>{sample.map(f => <tr key={f.file}>
        <th>{f.file}</th><td>{f.loc}</td><td>{f.prediction}</td><td>{Math.round(f.probability*100)}%</td>
        <td className={f.file === 'Billing' ? 'accent' : ''}>{(100*f.probability/f.loc).toFixed(2)}%</td><td>{f.defects}</td>
      </tr>)}</tbody>
    </table>
    <div className="trio">
      <div><h3>{fa ? 'شمارش خطا' : 'Defect count'}</h3>
        <p>{fa ? 'برای Orders دو خطا پیش‌بینی شد ولی سه خطا رخ داد.' : 'Orders has 2 predicted defects and 3 observed. The model missed by 1.'}</p></div>
      <div><h3>{fa ? 'دسته‌بندی' : 'Defect classification'}</h3>
        <p>{fa ? 'در آستانهٔ ۵۰٪، مدل به Orders و Billing هشدار می‌دهد. فقط اولی درست است.' : 'At a 50% cutoff, the model flags Orders and Billing. Only the first alert is correct.'}</p></div>
      <div><h3>{fa ? 'بازبینی با لحاظ هزینه' : 'Effort-aware ranking'}</h3>
        <p>{fa ? 'با تقسیم احتمال بر تعداد خطوط، Billing سه برابر Orders امتیاز می‌گیرد و اول می‌شود.' : 'Dividing risk by LOC puts Billing first. Its score is three times that of Orders.'}</p></div>
    </div>
  </>;
}

export function Contexts({ lang }: Props) {
  const fa = lang === 'fa';
  const rows = [
    [fa ? 'درون پروژه' : 'Within project', 'ActiveMQ 5.1.0', fa ? 'فایل‌های خارج از نمونه' : 'Unsampled files', '30', 'SNA', results.within.CE.SNA[1]],
    [fa ? 'بین نسخه‌ها' : 'Cross-version', 'ActiveMQ 5.0.0', fa ? 'تمام نسخهٔ هدف' : 'Full target release', '21', 'EN', results.versions.CE.EN[1]],
    [fa ? 'بین پروژه‌ها' : 'Cross-project', 'Camel 2.11.0', fa ? 'تمام نسخهٔ هدف' : 'Full target release', '30', 'GN', results.projects.CE.GN[1]],
  ];
  return <>
    <p className="lead">{fa ? 'نسخهٔ هدف ثابت است. دادهٔ آموزش از همین نسخه، همهٔ نسخه‌های پیشین یا آخرین نسخهٔ بررسی‌شده از پروژه‌ای دیگر می‌آید.' :
      'Keep the target release fixed. Train on this release, all its predecessors or the latest studied release of a different project.'}</p>
    <table><thead><tr>{(fa ? ['زمینه','نمونهٔ آموزش','آزمون','هدف‌ها','برتری در CE'] :
      ['Context','Training example','Test files','Targets','CE wins']).map(t => <th key={t}>{t}</th>)}</tr></thead>
      <tbody>{rows.map(([setting, train, test, total, family, wins]) => <tr key={train}>
        <th>{setting}</th><td><bdi>{train}</bdi></td><td>{test}</td><td>{total}</td><td className="accent"><bdi>{family} · {wins}/{total}</bdi></td>
      </tr>)}</tbody>
    </table>
    <p className="finding">{fa ? 'ستون آخر تعداد مجموعه‌هایی را نشان می‌دهد که خانوادهٔ برتر در کارایی بازبینی (CE) از کد بهتر بود. ۹ نسخهٔ نخست پیشینه ندارند، پس فقط ۲۱ هدف بین نسخه‌ها داریم.' :
      'CE wins count datasets where the top-ranked family improved review cost-effectiveness over Code. Excluding nine first releases leaves 21 cross-version targets.'}</p>
  </>;
}

function DiscoveryCurve({ lang }: Props) {
  const fa = lang === 'fa';
  const points = (curve: typeof model) => curve.points.map(p => [50 + 340*p.x, 215 - 190*p.y].join(',')).join(' ');
  return <figure className="curve">
    <figcaption>{fa ? 'درصد خطاهای کشف‌شده' : 'Defects found (%)'}</figcaption>
    <svg viewBox="0 0 425 253" direction="ltr" role="img" aria-label={fa ? 'با خواندن نیمی از خطوط، ۷۵٪ خطاها پیدا شد.' : 'At half the lines reviewed, 75% of defects were found.'}>
      {[0, 25, 50, 75, 100].map(n => <g key={n}>
        <path d={`M50 ${215-1.9*n}h340`} stroke="var(--rule)"/>
        <text x="40" y={220-1.9*n} textAnchor="end">{n}</text>
        <text x={50+3.4*n} y="239" textAnchor="middle">{n}</text>
      </g>)}
      <path d="M50 215L390 25" stroke="var(--sub)" strokeWidth="2" strokeDasharray="5 5"/>
      <polyline points={points(optimal)} fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="9 3"/>
      <polyline points={points(model)} fill="none" stroke="var(--ink)" strokeWidth="4"/>
      <circle cx={50+340*effort} cy={215-190*found} r="6" fill="var(--ink)"/>
    </svg>
    <figcaption>{fa ? 'درصد خطوط بازبینی‌شده' : 'Lines reviewed (%)'}</figcaption>
    <div className="legend"><span>{fa ? 'مدل' : 'Model'}</span><span>{fa ? 'بهینه' : 'Optimal'}</span><span>{fa ? 'تصادفی' : 'Random'}</span></div>
    <p className="minor" dir="ltr">CE = (0.6125 − 0.5) / (0.7125 − 0.5)</p>
  </figure>;
}

export function Evaluation({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <div className="split evaluation">
      <dl className="descriptions">
        <dt>{fa ? 'شمارش خطا' : 'Count errors'}</dt>
        <dd>{fa ? 'MAE میانگین خطای مطلق است. RMSE به خطاهای بزرگ وزن بیشتری می‌دهد. هر دو هرچه کمتر بهتر. ضریب تعیین تعدیل‌شده برازش با لحاظ تعداد ویژگی‌ها و اسپیرمن توافق رتبه‌ها را می‌سنجد. هر دو هرچه بیشتر بهتر.' :
          'Minimize mean absolute error (MAE) and root mean squared error (RMSE). Maximize adjusted R² for fit penalized by feature count and Spearman for rank agreement.'}</dd>
        <dt>{fa ? 'دسته‌بندی' : 'Classification'}</dt>
        <dd>{fa ? 'AUC تفکیک و MCC همبستگی برچسب‌ها را می‌سنجد. دقت مثبت سهم هشدارهای درست و بازخوانی سهم فایل‌های معیوب کشف‌شده است. هر چهار شاخص بالاتر بهترند. بریر کمتر یعنی خطای مربعی احتمال کمتر.' :
          'Maximize ROC AUC for separation and Matthews correlation (MCC) for label agreement. Precision measures correct alerts, recall measures coverage. Minimize Brier, the mean squared probability error.'}</dd>
        <dt>{fa ? 'هزینهٔ بازبینی' : 'Review effort'}</dt>
        <dd>{fa ? 'CE مساحت زیر منحنی را بین تصادفی و بهینه مقیاس می‌کند. ER سهم خطوط صرفه‌جویی‌شده در کشف یکسان است. هر دو هرچه بیشتر بهتر.' :
          'Higher cost-effectiveness (CE) means more area between the model and random, relative to optimal. Higher effort reduction (ER) means fewer lines at equal defect recall.'}</dd>
      </dl>
      <DiscoveryCurve lang={lang}/>
    </div>
    <p className="finding">{fa ? 'چهار فایل فرضی' : 'Four files'} · <bdi>MAE {mae.toFixed(2)} · RMSE {rmse.toFixed(2)} · AUC 0.75 · MCC 0 · CE {ce.toFixed(2)} · ER {Math.round(100*er)}%</bdi></p>
  </>;
}

export function Experiment({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <div className="split">
      <div>
        <h3>{fa ? 'مخزن‌های متن‌باز' : 'Open-source repositories'}</h3>
        <p dir="ltr" className="repos">ActiveMQ · Camel · Derby · Groovy · HBase · Hive · JRuby · Lucene · Wicket</p>
        <table className="compact">
          <thead><tr><th>{fa ? 'نسخه' : 'Release'}</th><th>{fa ? 'فایل' : 'Files'}</th><th>{fa ? 'معیوب' : 'Defective'}</th></tr></thead>
          <tbody><tr><th><bdi>Camel 2.11.0</bdi></th><td>8,714</td><td>2.20%</td></tr>
          <tr><th><bdi>Derby 10.2.1.6</bdi></th><td>1,941</td><td>33.80%</td></tr></tbody>
        </table>
        <p className="minor">{fa ? 'از ۳۲ نسخه، دو نسخه به دلیل نبود کد منبع حذف شدند.' : 'Two of 32 releases lacked source code and were excluded.'}</p>
      </div>
      <dl className="descriptions">
        <dt>{fa ? 'برچسب و معیارهای کد' : 'Defect labels and code'}</dt>
        <dd>{fa ? 'داده‌های یاتیش و همکاران هر گزارش بسته‌شدهٔ JIRA را به اولین نسخهٔ آسیب‌دیده پیوند می‌دهد.' : 'Yatish et al. supplied code metrics and linked closed JIRA issues to the earliest affected release.'}</dd>
        <dt>{fa ? 'ساخت گراف و سنجش شبکه' : 'Dependency extraction'}</dt>
        <dd>{fa ? 'ابزار Understand گراف فراخوانی و داده را ساخت. UCINET معیارهای هر گره را محاسبه کرد.' :
          'Understand built the call and data dependency graph. UCINET computed metrics for each node.'}</dd>
        <dt>{fa ? 'شش آزمایش روی نمونه‌های یکسان' : 'Six families on matched samples'}</dt>
        <dd><bdi>Code · EN · GN · SNA · SM · COM</bdi></dd>
      </dl>
    </div>
    <p className="finding">{fa ? '۶ خانواده در ۱۰۰ تکرار بوت‌استرپ با جایگذاری، ۶۰۰ مدل برای هر هدف و مجموعهٔ آموزش می‌سازند.' :
      '6 families × 100 bootstrap samples with replacement = 600 fits per task and training dataset.'}</p>
  </>;
}

export function DataRows({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <table className="sample">
      <thead><tr>{(fa ? ['نمونهٔ فرضی','خطوط','درجهٔ گره','تعداد واقعی','برچسب واقعی'] : ['Example key','LOC','Node degree','Actual count','Actual label']).map(t => <th key={t}>{t}</th>)}</tr></thead>
      <tbody>{sample.slice(0,2).map(f => <tr key={f.file}><th><bdi>Shop / v1 / {f.file}</bdi></th>
        <td>{f.loc}</td><td>{f.file === 'Orders' ? 4 : 2}</td><td>{f.defects}</td><td>{f.defects ? (fa ? 'معیوب' : 'Defective') : (fa ? 'سالم' : 'Clean')}</td></tr>)}</tbody>
    </table>
    <div className="split transforms">
      <div><h3>{fa ? 'درون پروژه و بین نسخه‌ها' : 'Within project and cross-version'}</h3>
        <p>{fa ? 'ویژگی‌ها در بازهٔ صفر تا یک قرار می‌گیرند. نمونهٔ مقیاس‌بندی کمینه و بیشینه برای Stock با ۶۰ خط' : 'Normalize to [0, 1]. Min–max scaling for Stock with 60 lines gives'}</p>
        <p dir="ltr" className="formula">(60 − 20) / (80 − 20) ≈ 0.67</p>
      </div>
      <div><h3>{fa ? 'بین پروژه‌ها' : 'Cross-project'}</h3>
        <p>{fa ? 'تبدیل لگاریتمی فاصلهٔ اندازه‌های بزرگ را کاهش می‌دهد. نمونه با لگاریتم طبیعی' : 'A log transform compresses large differences in scale. Using natural logs as an example,'}</p>
        <p dir="ltr" className="formula">ln(20) ≈ 3.00 · ln(80) ≈ 4.38</p>
      </div>
    </div>
    <p className="finding">{fa ? 'ورودی شامل ویژگی‌های کد یا شبکه است. از تعداد واقعی خطاهای پس از انتشار برای ساخت برچسب استفاده می‌شود. تعداد مثبت یعنی فایل معیوب.' :
      'Only the chosen code or network features enter the model. Post-release defects supply the target. Any positive count means a defective file.'}</p>
  </>;
}

export function Algorithms({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <p className="lead">{fa ? 'الگوریتم در هر مقایسه ثابت ماند تا تأثیر تغییر خانوادهٔ ویژگی سنجیده شود.' : 'The researchers held the learner fixed within each comparison and changed the feature family.'}</p>
    <table className="models">
      <thead><tr><th>{fa ? 'زمینه' : 'Context'}</th><th>{fa ? 'شمارش' : 'Defect count'}</th><th>{fa ? 'دسته‌بندی و اولویت بازبینی' : 'Classification and review order'}</th></tr></thead>
      <tbody>{[fa ? 'درون پروژه' : 'Within project', fa ? 'بین نسخه‌ها' : 'Cross-version', fa ? 'بین پروژه‌ها' : 'Cross-project'].map((name,i) =>
        <tr key={name}><th>{name}</th><td><code>{i < 2 ? <>RandomForest<wbr/>Regressor</> : 'BayesianRidge'}</code></td>
          <td><code>{i < 2 ? <>RandomForest<wbr/>Classifier</> : 'GaussianNB'}</code></td></tr>)}</tbody>
    </table>
    <p className="finding">{fa ? 'در هر تکرار، GridSearchCV در scikit-learn تعداد و عمق درخت‌ها و پارامترهای پیشین ریج بیزی را تنظیم کرد. برای بیز سادهٔ گاوسی تنظیمی گزارش نشد.' :
      'In each resample, scikit-learn’s GridSearchCV tuned forest size and depth and Bayesian ridge priors. The authors reported no tuning for Gaussian naive Bayes.'}</p>
    <p className="minor">{fa ? 'مثال مقایسهٔ درون پروژه برای AUC با جنگل تصادفی، امتیاز رتبهٔ کد ۰٫۶۰ و ترکیب ساده ۱٫۰۰ بود.' :
      'With the same within-project forest classifier, AUC rankscore was 0.60 for Code and 1.00 for SM.'}</p>
  </>;
}

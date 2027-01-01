import { useState } from 'react';
import { families, results } from '../../data/results';
import type { Lang } from '../../data/deck';

type Context = 'within' | 'versions' | 'projects';
type Measure = keyof typeof results.within;
type Props = { lang: Lang };

const measures = {
  R2: ['Adjusted R² · Explained variation after accounting for model size', 'ضریب تعیین تعدیل‌شده · سهم واریانس توضیح‌داده‌شده با لحاظ تعداد ویژگی‌ها'],
  RMSE: ['RMSE · Root mean squared error gives large misses extra weight', 'ریشهٔ میانگین مربعات خطا · خطاهای بزرگ وزن بیشتری دارند'],
  Spearman: ['Spearman · Agreement between predicted and actual count rankings', 'اسپیرمن · توافق رتبه‌های تعداد خطای واقعی و پیش‌بینی‌شده'],
  MAE: ['MAE · Average absolute difference between actual and predicted counts', 'میانگین قدر مطلق اختلاف تعداد خطاهای واقعی و پیش‌بینی‌شده'],
  AUC: ['AUC · How well the model ranks defective files above clean files', 'سطح زیر منحنی ROC · توان مدل در رتبه‌بندی فایل معیوب بالاتر از فایل سالم'],
  MCC: ['MCC · Correlation between predicted and actual binary labels', 'ضریب همبستگی متیوز · همبستگی بین برچسب‌های واقعی و پیش‌بینی‌شده'],
  Recall: ['Recall · Share of defective files detected', 'بازخوانی · سهم فایل‌های معیوبی که مدل پیدا کرد'],
  Brier: ['Brier · Mean squared error of predicted defect probabilities', 'بریر · میانگین مربعات خطای احتمال پیش‌بینی‌شده'],
  Precision: ['Precision · Share of flagged files that actually had defects', 'دقت مثبت · سهم فایل‌های واقعاً معیوب در میان موارد علامت‌خورده'],
  ER: ['ER · Lines saved versus random review at equal recall', 'کاهش تلاش · سهم خطوط صرفه‌جویی‌شده در بازخوانی یکسان نسبت به بازبینی تصادفی'],
  CE: ['CE · Area under the defect discovery curve relative to random and optimal review', 'کارایی · مساحت زیر منحنی کشف خطا نسبت به بازبینی تصادفی و بهینه'],
} as const;

const names = {
  Code: ['Static metrics', 'معیارهای ایستای کد'], EN: ['Local', 'محلی'], GN: ['Global', 'سراسری'],
  SNA: ['Local + global', 'محلی و سراسری'], SM: ['Code + network', 'کد و شبکه'], COM: ['Filtered mix', 'ترکیب گزینشی'],
};

function DetailTable({ lang, context }: Props & { context: Context }) {
  const fa = lang === 'fa';
  const [measure, setMeasure] = useState<Measure>(context === 'within' ? 'AUC' : context === 'projects' ? 'Brier' : 'MAE');
  const [subset, setSubset] = useState<'versions' | 'changed' | 'unchanged' | 'newFiles'>('versions');
  const countMeasures = Object.keys(results.changed);
  const canSplit = context === 'versions' && countMeasures.includes(measure);
  const split = canSplit && subset !== 'versions';
  const row = split ? results[subset][measure as keyof typeof results.changed] : results[context][measure];
  const best = Math.max(...families.map(key => row[key][0]));
  return (
    <div className="detail-table">
      <div className="filters">
        <select aria-label={fa ? 'شاخص' : 'Measure'} value={measure} onChange={e => setMeasure(e.target.value as Measure)}>
          {Object.keys(measures).map(key => <option key={key} value={key}>{key === 'R2' ? 'Adjusted R²' : key}</option>)}
        </select>
        {canSplit && <select aria-label={fa ? 'گروه فایل‌ها' : 'File subset'} value={subset} onChange={e => setSubset(e.target.value as typeof subset)}>
          <option value="versions">{fa ? 'همهٔ فایل‌ها' : 'All files'}</option>
          <option value="changed">{fa ? 'تغییر وضعیت' : 'Status changed'}</option>
          <option value="unchanged">{fa ? 'وضعیت ثابت' : 'Status unchanged'}</option>
          <option value="newFiles">{fa ? 'تازه' : 'New files'}</option>
        </select>}
        <span>{measures[measure][fa ? 1 : 0]}</span>
      </div>
      <table aria-live="polite">
        <thead><tr>
          <th>{fa ? 'گروه معیارها' : 'Metric family'}</th>
          <th>{fa ? 'امتیاز رتبه' : 'Rankscore'}</th>
          <th>{fa ? 'برتری نسبت به کد' : 'Datasets beating code'}</th>
        </tr></thead>
        <tbody>{families.map(key => {
          const [rank, wins] = row[key];
          return (
            <tr key={key} className={rank === best ? 'top-score' : ''}>
              <th scope="row"><bdi>{key}</bdi> · {names[key][fa ? 1 : 0]}</th>
              <td>{rank.toLocaleString(lang, { minimumFractionDigits: 2 })}</td>
              <td>{wins === null ? (fa ? 'مبنا' : 'Baseline') : fa
                ? `${wins.toLocaleString(lang)} از ${context === 'versions' ? '۲۱' : '۳۰'}`
                : `${wins} of ${context === 'versions' ? 21 : 30}`}</td>
            </tr>
          );
        })}</tbody>
      </table>
      <p className="source">{fa
        ? `جدول ${split ? '۷' : '۴'} · ردیف رنگی بالاترین امتیاز رتبه را دارد. شمارش فقط شامل بهبود معنادار با اثر دست‌کم متوسط است.`
        : `Table ${split ? 7 : 4} · Highlighted rows share the highest rankscore. Counts require significant gains with at least a medium effect.`}</p>
    </div>
  );
}

type Bar = [label: string, count: number];
function Counts({ lang, rows, label, total = 30 }: Props & { rows: Bar[]; label: string; total?: number }) {
  const fa = lang === 'fa';
  return (
    <figure className="evidence">
      <figcaption>{label}</figcaption>
      {rows.map(([name, count]) => (
        <div className="bar" key={name}>
          <span>{name}</span>
          <div className="track"><div style={{ width: `${100 * count / total}%` }} /></div>
          <strong>{fa ? `${count.toLocaleString(lang)} از ${total.toLocaleString(lang)}` : `${count} of ${total}`}</strong>
        </div>
      ))}
    </figure>
  );
}

function WithinRelease({ lang }: Props) {
  const fa = lang === 'fa';
  const data = results.within;
  return (
    <>
      <div className="split analysis-body">
        <Counts lang={lang} label={fa ? 'برتری ترکیب کامل کد و شبکه (SM) بر کد' : 'Datasets where code + network (SM) beat code'}
          rows={[
            ['AUC', data.AUC.SM[1]], ['MCC', data.MCC.SM[1]],
            [fa ? 'بازخوانی' : 'Recall', data.Recall.SM[1]], ['MAE', data.MAE.SM[1]],
          ]} />
        <div>
          <h3>{fa ? 'دسته‌بندی و شمارش' : 'Classification and count'}</h3>
          <p>{fa ? 'ترکیب کامل در هر چهار شاخص رتبهٔ اول داشت. بهبود در تفکیک فایل‌های معیوب (AUC) بیشتر از کاهش خطای شمارش (MAE) تکرار شد.'
            : 'SM ranked first on all four measures shown. Gains were more frequent for separating defective files (AUC) than for reducing count error (MAE).'}</p>
          <h3>{fa ? 'شبکه چه اطلاعاتی اضافه کرد؟' : 'What did the network add?'}</h3>
          <p>{fa ? 'برای توضیح ۹۵٪ واریانس، میانهٔ تعداد مؤلفه‌های اصلی از ۲۲ برای کد به ۳۸ برای ترکیب کامل رسید. تنوع بیشتر به‌تنهایی بهبود پیش‌بینی را ثابت نمی‌کند.'
            : 'To explain 95% of feature variance, PCA needed a median of 22 components for code and 38 for SM. Extra variation alone cannot establish predictive value.'}</p>
        </div>
      </div>
      <p className="source">{fa ? 'جدول‌های ۴ و ۵ · برای کمترین خطای احتمال (بریر) و دقت مثبت، ترکیب گزینشی (COM) رتبهٔ اول داشت.'
        : 'Tables 4–5 · The filtered mix (COM) ranked first for Brier score and precision.'}</p>
    </>
  );
}

function AcrossReleases({ lang }: Props) {
  const fa = lang === 'fa';
  return (
    <>
      <div className="split analysis-body">
        <Counts lang={lang} total={21} label={fa ? 'موارد کاهش خطای شمارش (MAE) با معیارهای محلی نسبت به کد' : 'Datasets where local metrics reduced count error (MAE) versus code'}
          rows={[
            [fa ? 'همهٔ فایل‌ها' : 'All files', results.versions.MAE.EN[1]],
            [fa ? 'وضعیت ثابت' : 'Unchanged', results.unchanged.MAE.EN[1]],
            [fa ? 'تغییر وضعیت' : 'Changed', results.changed.MAE.EN[1]],
            [fa ? 'فایل تازه' : 'New', results.newFiles.MAE.EN[1]],
          ]} />
        <div>
          <h3>{fa ? 'کدام فایل‌ها تغییر کردند؟' : 'What changed?'}</h3>
          <p>{fa ? 'وضعیت فایل از سالم به معیوب یا برعکس تغییر کرد. در ۱۵ نسخه از ۲۱ نسخه، دست‌کم نیمی از فایل‌ها وضعیت قبلی را حفظ کردند.'
            : 'A file switched from clean to defective or vice versa. In 15 of 21 releases, at least half the files kept their prior status.'}</p>
          <h3>{fa ? 'چرا مدل کد در مجموع بهتر بود؟' : 'Why might code lead overall?'}</h3>
          <p>{fa ? 'در فایل‌های با وضعیت ثابت، میانهٔ پایداری معیارهای کد ۰٫۹۷ و شبکه ۰٫۸۶ بود. تعداد زیاد این فایل‌ها می‌تواند بر نتیجهٔ کلی اثر بگذارد.'
            : 'For stable files, median metric stability was 0.97 for code and 0.86 for networks. These common files may drive the overall result.'}</p>
        </div>
      </div>
      <p className="source">{fa ? 'جدول‌های ۴، ۶ و ۷ · وضعیت واقعی پس از انتشار مشخص می‌شود. این تحلیل برای تفسیر نتایج است.'
        : 'Tables 4, 6 and 7 · Status changes are known only after release. This split explains past performance.'}</p>
    </>
  );
}

function AcrossProjects({ lang }: Props) {
  const fa = lang === 'fa';
  const data = results.projects;
  return (
    <>
      <div className="split analysis-body">
        <Counts lang={lang} label={fa ? 'برتری شبکهٔ سراسری (GN) بر مدل کد در دسته‌بندی' : 'Datasets where global metrics (GN) beat code on classification'}
          rows={[
            [fa ? 'بریر' : 'Brier', data.Brier.GN[1]], [fa ? 'دقت مثبت' : 'Precision', data.Precision.GN[1]],
            ['AUC', data.AUC.GN[1]], [fa ? 'بازخوانی' : 'Recall', data.Recall.GN[1]], ['MCC', data.MCC.GN[1]],
          ]} />
        <div>
          <h3>{fa ? 'احتمال‌ها دقیق‌تر بودند' : 'Better probability estimates'}</h3>
          <p>{fa ? 'معیارهای سراسری در ۲۴ مجموعه خطای احتمال را کاهش دادند. در ۱۹ مجموعه، سهم فایل‌های واقعاً معیوب بین هشدارها بیشتر شد.'
            : 'Global metrics reduced probability error on 24 datasets. On 19, a larger share of flagged files actually had defects.'}</p>
          <h3>{fa ? 'پوشش بیشتر چطور؟' : 'Did recall improve?'}</h3>
          <p>{fa ? 'در هیچ مجموعه‌ای بازخوانی یا MCC به آستانهٔ بهبود نرسید. افزایش دقت مثبت لزوماً به معنی یافتن سهم بیشتری از فایل‌های معیوب نیست.'
            : 'No dataset met the improvement thresholds for recall or MCC. More reliable alerts can still miss many defective files.'}</p>
        </div>
      </div>
      <p className="source">{fa ? 'جدول ۴ · برای شمارش، معیارهای سراسری فقط در یک مجموعه از ۳۰ مجموعه MAE را بهبود دادند.'
        : 'Table 4 · The advantage did not extend to counting. Global metrics improved MAE on just 1 of 30 datasets.'}</p>
    </>
  );
}

function Comparison({ lang }: Props) {
  const fa = lang === 'fa';
  return <>
    <div className="split analysis-body">
      <Counts lang={lang} label={fa ? 'برتری نسبت به کد در ۳۰ نسخهٔ درون پروژه' : 'Within-project gains over Code in 30 releases'}
        rows={[
          ['SM · MAE', results.within.MAE.SM[1]],
          ['SM · AUC', results.within.AUC.SM[1]],
          ['SNA · CE', results.within.CE.SNA[1]],
          ['SNA · ER', results.within.ER.SNA[1]],
        ]}/>
      <div>
        <h3>{fa ? 'بین نسخه‌ها' : 'Across versions'}</h3>
        <p>{fa ? 'معیارهای محلی در ۱ مورد از ۲۱ مجموعهٔ کامل خطای مطلق را کاهش دادند. در فایل‌هایی که وضعیت خطایشان عوض شد، این تعداد ۲۰ بود. این تغییر تنها پس از انتشار معلوم می‌شود.' :
          'EN improved MAE in 1 of 21 full datasets but in 20 of 21 subsets where files switched defect status. We only know that status after release.'}</p>
        <h3>{fa ? 'بین پروژه‌ها' : 'Across projects'}</h3>
        <p>{fa ? 'معیارهای سراسری در ۲۴ مجموعه از ۳۰ مجموعه خطای احتمال را کاهش دادند و در ۱۹ مجموعه دقت مثبت را بالا بردند. بازخوانی در هیچ مجموعه‌ای به آستانهٔ بهبود نرسید.' :
          'GN improved Brier score in 24 of 30 datasets and precision in 19. No dataset showed a qualifying gain in recall.'}</p>
      </div>
    </div>
    <p className="source">{fa ? 'امتیاز رتبهٔ SM برای MAE و AUC هر دو ۱ بود، اما تعداد برتری‌ها نسبت به کد یکسان نبود.' : 'SM ranked first for both MAE and AUC, yet its gains over Code were more frequent for AUC.'}</p>
  </>;
}

const summaries = { within: WithinRelease, versions: AcrossReleases, projects: AcrossProjects };

export function Analysis({ lang }: Props) {
  const [context, setContext] = useState<Context | 'all'>('all');
  const fa = lang === 'fa';
  const [details, setDetails] = useState(false);
  const Summary = context === 'all' ? Comparison : summaries[context];
  return (
    <>
      <div className="chart-controls">
      <div className="switcher" role="group" aria-label={fa ? 'زمینه' : 'Context'}>
        {(['all','within','versions','projects'] as const).map((id, i) => <button key={id}
          aria-pressed={context === id} onClick={() => { setContext(id); if (id === 'all') setDetails(false); }}>
          {(fa ? ['مقایسه','درون پروژه','بین نسخه‌ها','بین پروژه‌ها'] : ['Compare','Within project','Cross-version','Cross-project'])[i]}
        </button>)}
      </div>
      <div className="switcher analysis-switch" role="group" aria-label={fa ? 'نمای نتایج' : 'Results view'}>
        <button aria-pressed={!details} onClick={() => setDetails(false)}>{fa ? 'تحلیل' : 'Key findings'}</button>
        <button aria-pressed={details} onClick={() => { if (context === 'all') setContext('within'); setDetails(true); }}>{fa ? 'همهٔ شاخص‌ها' : 'All measures'}</button>
      </div>
      </div>
      {details && context !== 'all' ? <DetailTable key={context} lang={lang} context={context} /> : <Summary lang={lang} />}
      <p className="stats-note">{fa
        ? 'امتیاز رتبه از صفر تا یک با فریدمن و نمنی روی میانه‌ها محاسبه شد. برتری نسبت به کد نیازمند ویلکاکسون با اصلاح بونفرونی و اثر کافی بود.'
        : 'Rankscore (0–1) compares medians using Friedman and Nemenyi tests. Wins over Code require a Bonferroni-corrected Wilcoxon test and sufficient effect size.'} <bdi>p &lt; 0.05 · |Cliff’s δ| ≥ 0.33</bdi></p>
    </>
  );
}

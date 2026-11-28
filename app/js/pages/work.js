// Work: unemployment, jobs per applicant, people in work, women and older workers.
import * as work from '../data/work.js';
import { kpi, panel, pageHead, fact } from '../ui.js';
import { lineChart } from '../charts/line.js';
import { columns } from '../charts/bars.js';

const r = (s) => ({ ...s, route: 'work' });

export function render(el) {
  el.innerHTML = `${pageHead('Work', 'A tight labour market', `Unemployment was <b>${work.unemployment.values.at(-1)}%</b> in 2024, and there were ${work.jobsRatio.values.at(-1)} job openings for every applicant. A record ${work.olderWorkers.value} million people aged 65+ were working.`)}
  <div class="kpis">
    ${kpi(r(work.unemployment), { goodWhenDown: true })}${kpi(r(work.employed))}${kpi(r(work.jobsRatio))}${kpi(r(work.womenEmployment))}
    ${fact({ label: work.olderWorkers.label, value: `${work.olderWorkers.value} million`, year: work.olderWorkers.year, source: work.olderWorkers.source })}
    ${fact({ label: work.nonRegularShare.label, value: `${work.nonRegularShare.value}%`, year: work.nonRegularShare.year, source: work.nonRegularShare.source })}
  </div>
  <div class="grid2">
    ${panel({ title: 'Unemployment rate', sub: '% of the labour force, annual average', src: `${work.SRC_LFS}, 2015–2024`, body: columns(work.unemployment, { height: 220, unit: '%', color: 'var(--accent)' }) })}
    ${panel({ title: 'Job openings per applicant', sub: 'Above 1 means more jobs than job seekers', src: 'MHLW Employment Referrals, 2015–2024', body: lineChart([{ label: 'Jobs per applicant', start: work.jobsRatio.start, values: work.jobsRatio.values, color: 'var(--indigo)' }], { height: 220, unit: 'ratio', zero: false }) })}
  </div>
  <div class="grid2">
    ${panel({ title: 'People in work', sub: 'Millions, annual average', src: `${work.SRC_LFS}, 2015–2024`, body: lineChart([{ label: 'Employed', start: work.employed.start, values: work.employed.values, color: 'var(--moss)' }], { height: 200, unit: 'million', zero: false, area: true }) })}
    ${panel({ title: 'Women in work', sub: 'Employment rate of women aged 15–64, %', src: `${work.SRC_LFS}, 2015–2024`, body: columns(work.womenEmployment, { height: 200, unit: '%', color: 'var(--moss)' }) })}
  </div>`;
}

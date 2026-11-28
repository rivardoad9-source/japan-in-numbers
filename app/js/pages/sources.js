// Sources: who publishes each figure, how often, and the notes a careful reader needs.
import { pageHead, panel } from '../ui.js';
import { esc } from '../format.js';

const PUBLISHERS = [
  ['Statistics Bureau of Japan (SBJ)', 'Population Estimates, Census, Consumer Price Index, Labour Force Survey', 'Monthly; census every 5 years (latest held October 2025)'],
  ['Cabinet Office (ESRI)', 'GDP and national accounts', 'Quarterly estimates about 6 weeks after each quarter; annual accounts each December'],
  ['Ministry of Health, Labour and Welfare (MHLW)', 'Vital statistics, life tables, Monthly Labour Survey, job openings', 'Monthly; annual vital statistics each June'],
  ['Ministry of Finance (MoF)', 'Trade statistics', 'Monthly, about 3 weeks after the month'],
  ['Bank of Japan', 'Policy rate, Tankan survey', 'Eight policy meetings a year; Tankan quarterly'],
  ['Japan National Tourism Organization (JNTO)', 'Foreign visitor arrivals', 'Monthly'],
  ['Ministry of the Environment', 'Greenhouse gas inventory', 'Yearly, about 16 months after the fiscal year'],
  ['Immigration Services Agency', 'Foreign residents', 'Twice a year (June and December)'],
  ['IMF, OECD, UN', 'International comparisons (Compare G7)', 'IMF WEO April and October; UN WPP every 2 years'],
];

const NOTES = [
  'Population figures are estimates for 1 October; 2015 and 2020 are census counts.',
  'Births, deaths and fertility count Japanese nationals in Japan (MHLW basis).',
  'Fiscal years run April to March; environment figures use fiscal years, everything else calendar years unless marked.',
  'Figures are rounded for reading; the latest annual values may be revised by their publisher.',
  'The yen value calculator chains yearly average CPI changes, so it can differ slightly from the official index.',
  'Prefecture tiles are placed on a grid to keep every prefecture the same size; they are not a scale map.',
];

export function render(el) {
  el.innerHTML = `${pageHead('Sources & methods', 'Where every number comes from', 'Kazu shows only published official figures. Each chart and card names its publisher and year; this page lists them all.')}
  <div class="grid2">
    ${panel({ title: 'Publishers and release rhythm', body: `<div class="table-wrap"><table class="tbl left"><thead><tr><th>Publisher</th><th>Used for</th><th>How often</th></tr></thead><tbody>${PUBLISHERS.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` })}
    ${panel({ title: 'Notes on method', body: `<ul class="notes">${NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}</ul><p class="callout">Want the numbers? Every series is on the <a href="#/data">Data</a> page as a table and a CSV download.</p>` })}
  </div>`;
}

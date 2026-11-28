// Every time series on the site in one list, with the page that explains it. The Data page and the answer box read this.
import * as pop from './population.js';
import * as eco from './economy.js';
import * as prices from './prices.js';
import * as work from './work.js';
import * as soc from './society.js';

const group = (topic, route, list) => list.map((s) => ({ ...s, topic, route }));

export const catalogue = [
  ...group('Population', 'population', [pop.total, pop.births, pop.deaths, pop.fertility, pop.aged65, pop.foreignResidents]),
  ...group('Economy', 'economy', [eco.nominalGdp, eco.realGrowth, eco.exportsSeries, eco.importsSeries]),
  ...group('Prices & pay', 'prices', [prices.cpi, prices.nominalWages, prices.realWages, prices.springRaise]),
  ...group('Work', 'work', [work.unemployment, work.employed, work.jobsRatio, work.womenEmployment]),
  ...group('Society', 'society', [soc.visitors]),
  ...group('Environment', 'environment', [soc.ghg]),
];

export const byId = (id) => catalogue.find((s) => s.id === id);

export const years = (s) => s.values.map((_, i) => s.start + i);
export const latest = (s) => ({ year: s.start + s.values.length - 1, value: s.values[s.values.length - 1] });

// The series as CSV text: a header, then one "year,value" row per year.
export function toCsv(s) {
  const head = `year,"${s.label} (${s.unit})"`;
  return [`# ${s.label}; unit: ${s.unit}; source: ${s.source}${s.note ? '; ' + s.note : ''}`, head,
    ...s.values.map((v, i) => `${s.start + i},${v}`)].join('\n') + '\n';
}

// Short, sourced answers to the questions people bring to a statistics site, built from the data files so the
// figures always match the charts. `findAnswers` ranks them for the search box on the overview page.
import * as pop from './population.js';
import * as eco from './economy.js';
import * as prices from './prices.js';
import * as work from './work.js';
import * as soc from './society.js';
import { prefectures } from './prefectures.js';
import { latest } from './catalogue.js';

const L = latest;
const tokyo = prefectures.find((p) => p.name === 'Tokyo');
const oldest = [...prefectures].sort((a, b) => b.aged - a.aged)[0];
const smallest = [...prefectures].sort((a, b) => a.pop - b.pop)[0];

export const answers = [
  { q: 'How many people live in Japan?', keys: 'population people live total how many inhabitants',
    a: `${L(pop.total).value} million on 1 Oct ${L(pop.total).year}, down from a peak of 128.1 million in 2010.`, src: `${pop.SRC_EST} ${L(pop.total).year}`, route: 'population' },
  { q: 'How many babies are born each year?', keys: 'births babies born birth rate',
    a: `${Math.round(L(pop.births).value * 1000).toLocaleString('en')} in ${L(pop.births).year}, the fewest on record; deaths were ${Math.round(L(pop.deaths).value * 1000).toLocaleString('en')}.`, src: `${pop.SRC_VITAL} ${L(pop.births).year}`, route: 'population' },
  { q: 'What is the fertility rate?', keys: 'fertility tfr children per woman',
    a: `${L(pop.fertility).value} births per woman in ${L(pop.fertility).year}, against about 2.07 needed to keep the population steady.`, src: `${pop.SRC_VITAL} ${L(pop.fertility).year}`, route: 'population' },
  { q: 'How old is Japan?', keys: 'ageing aging old elderly 65 seniors age',
    a: `${L(pop.aged65).value}% of residents were 65 or over in ${L(pop.aged65).year}, the highest share in the world.`, src: `${pop.SRC_EST} ${L(pop.aged65).year}`, route: 'population' },
  { q: 'How long do people live?', keys: 'life expectancy longevity live long',
    a: `Women ${pop.lifeExpectancy.women} years, men ${pop.lifeExpectancy.men} years (${pop.lifeExpectancy.year}).`, src: `${pop.lifeExpectancy.source} ${pop.lifeExpectancy.year}`, route: 'society' },
  { q: 'How big is the economy?', keys: 'gdp economy size output nominal',
    a: `¥${L(eco.nominalGdp).value} trillion of nominal GDP in ${L(eco.nominalGdp).year}; about US$${eco.gdpPerCapitaUsd.value.toLocaleString('en')} a head.`, src: `${eco.SRC_SNA} ${L(eco.nominalGdp).year}`, route: 'economy' },
  { q: 'Is the economy growing?', keys: 'growth real gdp recession economy growing',
    a: `Real GDP grew ${L(eco.realGrowth).value}% in ${L(eco.realGrowth).year} after ${eco.realGrowth.values.at(-2)}% in ${L(eco.realGrowth).year - 1}.`, src: `${eco.SRC_SNA} ${L(eco.realGrowth).year}`, route: 'economy' },
  { q: 'What is inflation?', keys: 'inflation cpi prices cost of living',
    a: `Consumer prices rose ${L(prices.cpi).value}% in ${L(prices.cpi).year}, the third year above 2% after decades near zero.`, src: `${prices.SRC_CPI} ${L(prices.cpi).year}`, route: 'prices' },
  { q: 'Are wages keeping up?', keys: 'wages pay salary earnings income real',
    a: `Nominal pay rose ${L(prices.nominalWages).value}% in ${L(prices.nominalWages).year}; after prices, real wages changed ${L(prices.realWages).value}%. Average monthly earnings: ¥${prices.avgMonthlyEarnings.value.toLocaleString('en')}.`, src: `MHLW Monthly Labour Survey ${L(prices.nominalWages).year}`, route: 'prices' },
  { q: 'What is the unemployment rate?', keys: 'unemployment jobless jobs work employment',
    a: `${L(work.unemployment).value}% in ${L(work.unemployment).year}, with ${L(work.jobsRatio).value} job openings per applicant.`, src: `${work.SRC_LFS} ${L(work.unemployment).year}`, route: 'work' },
  { q: 'How many foreign residents are there?', keys: 'foreign residents immigrants foreigners migration',
    a: `${L(pop.foreignResidents).value} million at the end of ${L(pop.foreignResidents).year}, a record and about 3% of the population.`, src: `Immigration Services Agency ${L(pop.foreignResidents).year}`, route: 'population' },
  { q: 'How many tourists visit Japan?', keys: 'tourists visitors tourism travel inbound',
    a: `${L(soc.visitors).value} million foreign visitors in ${L(soc.visitors).year}, a record above 2019's ${soc.visitors.values[4]} million.`, src: `JNTO ${L(soc.visitors).year}`, route: 'society' },
  { q: 'Which prefecture is the largest and which the oldest?', keys: 'prefecture tokyo largest oldest region akita smallest',
    a: `Tokyo has ${(tokyo.pop / 1000).toFixed(2)} million people; ${oldest.name} is the oldest (${oldest.aged}% aged 65+); ${smallest.name} is the smallest (${smallest.pop.toLocaleString('en')} thousand).`, src: 'SBJ Population Estimates 2024', route: 'prefectures' },
  { q: 'Where does electricity come from?', keys: 'electricity energy power renewable nuclear coal solar',
    a: 'In 2023: LNG 29%, coal 28.5%, solar 9.8%, nuclear 8.5%, hydro 7.6%; renewables about 25% in all.', src: 'ISEP / METI 2023', route: 'environment' },
  { q: 'How much does the government owe?', keys: 'debt government public deficit',
    a: `General government gross debt was ${eco.publicDebt.value}% of GDP in ${eco.publicDebt.year}, the highest in the G7.`, src: `IMF WEO ${eco.publicDebt.year}`, route: 'compare' },
];

// Rank answers for a free-text query: each query word that appears in an answer's keywords or question scores.
// Question words ("how many", "what is") say nothing about the topic, so they are skipped.
const STOP = new Set(['how', 'many', 'much', 'what', 'is', 'are', 'the', 'in', 'of', 'does', 'do', 'japan', 'japanese', 'per', 'a', 'an', 'there', 'which', 'and']);

export function findAnswers(query, limit = 3) {
  const words = query.toLowerCase().split(/[^a-z0-9+]+/).filter((w) => w.length > 1 && !STOP.has(w));
  if (!words.length) return [];
  return answers
    .map((x) => {
      const hay = `${x.keys} ${x.q}`.toLowerCase();
      return { x, score: words.reduce((n, w) => n + (hay.includes(w) ? (x.keys.split(' ').includes(w) ? 2 : 1) : 0), 0) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.x);
}

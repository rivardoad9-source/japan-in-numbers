// Population: totals, births, deaths, fertility, ageing and the 2024 age structure.
// Sources: Statistics Bureau of Japan (SBJ) Population Estimates (1 Oct each year; 2015 and 2020 are census years),
// MHLW Vital Statistics (Japanese nationals, calendar year), Immigration Services Agency (year-end).

export const SRC_EST = 'SBJ Population Estimates';
export const SRC_VITAL = 'MHLW Vital Statistics';

export const total = {
  id: 'pop-total', label: 'Total population', unit: 'million', source: SRC_EST, note: '1 October each year',
  start: 2010,
  values: [128.06, 127.83, 127.59, 127.41, 127.24, 127.09, 127.04, 126.92, 126.75, 126.17, 126.15, 125.50, 124.95, 124.35, 123.80],
};

export const births = {
  id: 'births', label: 'Live births', unit: 'thousand', source: SRC_VITAL, note: 'Japanese nationals in Japan',
  start: 2015,
  values: [1005.7, 977.2, 946.1, 918.4, 865.2, 840.8, 811.6, 770.8, 727.3, 686.1],
};

export const deaths = {
  id: 'deaths', label: 'Deaths', unit: 'thousand', source: SRC_VITAL, note: 'Japanese nationals in Japan',
  start: 2015,
  values: [1290.4, 1307.7, 1340.6, 1362.5, 1381.1, 1372.8, 1439.9, 1569.1, 1576.0, 1605.3],
};

export const fertility = {
  id: 'tfr', label: 'Total fertility rate', unit: 'births per woman', source: SRC_VITAL, note: 'replacement level is about 2.07',
  start: 2015,
  values: [1.45, 1.44, 1.43, 1.42, 1.36, 1.33, 1.30, 1.26, 1.20, 1.15],
};

export const aged65 = {
  id: 'aged65', label: 'Share aged 65 and over', unit: '%', source: SRC_EST, note: '1 October',
  start: 2015,
  values: [26.6, 27.3, 27.7, 28.1, 28.4, 28.6, 28.9, 29.0, 29.1, 29.3],
};

export const foreignResidents = {
  id: 'foreign', label: 'Foreign residents', unit: 'million', source: 'Immigration Services Agency', note: 'year-end',
  start: 2015,
  values: [2.23, 2.38, 2.56, 2.73, 2.93, 2.89, 2.76, 3.08, 3.41, 3.77],
};

export const lifeExpectancy = { year: 2024, men: 81.09, women: 87.13, source: 'MHLW Abridged Life Tables' };

// 2024 age structure in 5-year bands, thousands, rounded (SBJ estimates, 1 Oct 2024).
export const pyramid = {
  year: 2024, source: SRC_EST,
  bands: ['0-4', '5-9', '10-14', '15-19', '20-24', '25-29', '30-34', '35-39', '40-44', '45-49', '50-54', '55-59', '60-64', '65-69', '70-74', '75-79', '80-84', '85-89', '90+'],
  men: [2140, 2510, 2700, 2830, 3170, 3260, 3250, 3530, 3920, 4600, 4780, 4090, 3690, 3640, 4200, 3250, 2320, 1280, 520],
  women: [2040, 2390, 2570, 2690, 3010, 3100, 3110, 3410, 3800, 4480, 4700, 4060, 3740, 3820, 4670, 3950, 3170, 2280, 1660],
};

// Which pyramid band a person born in `birthYear` falls in on 1 Oct of the pyramid's year.
export function bandForBirthYear(birthYear, year = pyramid.year) {
  const age = year - birthYear;
  if (age < 0) return -1;
  return Math.min(Math.floor(age / 5), pyramid.bands.length - 1);
}

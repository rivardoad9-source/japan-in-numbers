// Prices and pay. Sources: SBJ Consumer Price Index (all items, calendar-year average change),
// MHLW Monthly Labour Survey (establishments with 5+ employees), Rengo spring wage talks (final tally).

export const SRC_CPI = 'SBJ Consumer Price Index';

export const cpi = {
  id: 'cpi', label: 'Consumer prices (all items)', unit: '% change', source: SRC_CPI, note: 'calendar-year average vs previous year',
  start: 1980,
  values: [
    7.8, 4.9, 2.8, 1.9, 2.3, 2.0, 0.6, 0.1, 0.7, 2.3, // 1980s
    3.1, 3.3, 1.6, 1.3, 0.7, -0.1, 0.1, 1.8, 0.6, -0.3, // 1990s
    -0.7, -0.7, -0.9, -0.3, 0.0, -0.3, 0.3, 0.0, 1.4, -1.4, // 2000s
    -0.7, -0.3, 0.0, 0.4, 2.7, 0.8, -0.1, 0.5, 1.0, 0.5, // 2010s
    0.0, -0.2, 2.5, 3.2, 2.7, // 2020s
  ],
};

export const nominalWages = {
  id: 'wages-nominal', label: 'Nominal cash earnings', unit: '% change', source: 'MHLW Monthly Labour Survey', note: 'per employee, year on year',
  start: 2019, values: [-0.4, -1.2, 0.3, 2.0, 1.2, 2.9],
};
export const realWages = {
  id: 'wages-real', label: 'Real wages', unit: '% change', source: 'MHLW Monthly Labour Survey', note: 'deflated by CPI excl. imputed rent',
  start: 2019, values: [-1.2, -1.2, 0.6, -1.0, -2.5, -0.2],
};
export const springRaise = {
  id: 'shunto', label: 'Spring wage settlement', unit: '%', source: 'Rengo final tally', note: 'base pay plus seniority raise',
  start: 2019, values: [2.07, 1.90, 1.78, 2.07, 3.58, 5.10, 5.25],
};
export const avgMonthlyEarnings = { value: 348182, year: 2024, source: 'MHLW Monthly Labour Survey' };

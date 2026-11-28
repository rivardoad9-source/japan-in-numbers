// Economy: output, growth, structure, trade and public finance.
// Sources: Cabinet Office (ESRI) Annual National Accounts and quarterly estimates (calendar years),
// Ministry of Finance Trade Statistics, IMF World Economic Outlook, Bank of Japan.

export const SRC_SNA = 'Cabinet Office national accounts';

export const nominalGdp = {
  id: 'gdp-nominal', label: 'Nominal GDP', unit: '¥ trillion', source: SRC_SNA, note: 'calendar year',
  start: 2015,
  values: [540.7, 544.8, 553.0, 556.6, 557.9, 539.8, 553.6, 566.5, 596.4, 609.3],
};

export const realGrowth = {
  id: 'gdp-growth', label: 'Real GDP growth', unit: '%', source: SRC_SNA, note: 'year on year, calendar year',
  start: 2015,
  values: [1.6, 0.8, 1.7, 0.6, -0.4, -4.2, 2.7, 0.9, 1.5, 0.1],
};

export const gdpPerCapitaUsd = { value: 32500, year: 2024, source: 'IMF WEO' };
export const publicDebt = { value: 236.7, year: 2024, unit: '% of GDP', source: 'IMF WEO, general government gross debt' };
export const policyRate = { value: 0.5, since: 'January 2025', source: 'Bank of Japan' };

// Share of nominal value added by industry, rounded (Cabinet Office, 2022 annual accounts).
export const sectors = {
  year: 2022, source: SRC_SNA,
  items: [
    ['Manufacturing', 19.6], ['Wholesale & retail', 13.1], ['Real estate', 12.1], ['Professional & business services', 8.7],
    ['Health & social work', 8.0], ['Construction', 5.5], ['Public administration', 5.0], ['Information & communications', 5.0],
    ['Transport & postal', 4.6], ['Finance & insurance', 4.2], ['Education', 3.6], ['Agriculture, forestry & fishing', 1.0],
    ['Other', 9.6],
  ],
};

export const exportsSeries = {
  id: 'exports', label: 'Goods exports', unit: '¥ trillion', source: 'MoF Trade Statistics', note: 'calendar year',
  start: 2019, values: [76.9, 68.4, 83.1, 98.2, 100.9, 107.9],
};
export const importsSeries = {
  id: 'imports', label: 'Goods imports', unit: '¥ trillion', source: 'MoF Trade Statistics', note: 'calendar year',
  start: 2019, values: [78.6, 68.0, 84.9, 118.2, 110.2, 113.3],
};

// Largest export markets, 2024, ¥ trillion (MoF).
export const exportMarkets = {
  year: 2024, source: 'MoF Trade Statistics',
  items: [['United States', 21.3], ['China', 18.9], ['South Korea', 6.9], ['Taiwan', 6.6], ['Hong Kong', 5.2], ['Thailand', 4.3]],
};

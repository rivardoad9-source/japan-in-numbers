// Japan beside the other G7 economies, latest comparable year.
// Sources: IMF World Economic Outlook (GDP per head, debt, inflation), OECD (unemployment, life expectancy),
// UN World Population Prospects 2024 (population, share 65+). Rounded.

export const COUNTRIES = ['Japan', 'United States', 'Germany', 'United Kingdom', 'France', 'Italy', 'Canada'];

export const measures = [
  { id: 'pop', label: 'Population', unit: 'million', year: 2024, source: 'UN WPP 2024', higher: 'neutral', values: [123.8, 340.1, 83.5, 69.1, 68.4, 59.0, 41.3] },
  { id: 'gdppc', label: 'GDP per head', unit: 'US$ thousand', year: 2024, source: 'IMF WEO', higher: 'better', values: [32.5, 85.8, 55.8, 52.6, 46.1, 40.2, 53.4] },
  { id: 'life', label: 'Life expectancy at birth', unit: 'years', year: 2023, source: 'OECD', higher: 'better', values: [84.1, 78.4, 81.2, 81.3, 83.1, 83.5, 81.7] },
  { id: 'aged', label: 'Share aged 65+', unit: '%', year: 2024, source: 'UN WPP 2024', higher: 'neutral', values: [29.3, 18.0, 23.0, 19.2, 21.8, 24.3, 19.3] },
  { id: 'unemp', label: 'Unemployment rate', unit: '%', year: 2024, source: 'OECD', higher: 'worse', values: [2.5, 4.0, 3.4, 4.3, 7.4, 6.5, 6.4] },
  { id: 'cpi', label: 'Inflation', unit: '%', year: 2024, source: 'IMF WEO', higher: 'neutral', values: [2.7, 2.9, 2.2, 2.5, 2.0, 1.0, 2.4] },
  { id: 'debt', label: 'Government debt', unit: '% of GDP', year: 2024, source: 'IMF WEO', higher: 'worse', values: [236.7, 120.8, 62.5, 101.2, 113.1, 135.3, 110.8] },
];

// Japan's place (1 = highest) among the seven for a measure.
export function rankOfJapan(measure) {
  const japan = measure.values[0];
  return 1 + measure.values.filter((v) => v > japan).length;
}

// The 47 prefectures: population (thousands, 1 Oct 2024) and share aged 65+ (%), rounded, SBJ Population Estimates.
// col/row place each prefecture on an even tile grid that keeps Japan's rough shape (Hokkaido top right, Okinawa bottom left).

export const SOURCE = 'SBJ Population Estimates, 1 Oct 2024';

export const REGIONS = ['Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu & Okinawa'];

// [name, region index, population thousand, % aged 65+, col, row]
const ROWS = [
  ['Hokkaido', 0, 5044, 33.1, 13, 0],
  ['Aomori', 1, 1184, 35.2, 12, 2], ['Iwate', 1, 1163, 35.0, 12, 3], ['Miyagi', 1, 2230, 29.4, 12, 4],
  ['Akita', 1, 900, 39.0, 11, 3], ['Yamagata', 1, 1026, 34.8, 11, 4], ['Fukushima', 1, 1767, 33.3, 11, 5],
  ['Ibaraki', 2, 2825, 30.6, 12, 6], ['Tochigi', 2, 1897, 30.5, 11, 6], ['Gunma', 2, 1902, 31.1, 10, 6],
  ['Saitama', 2, 7331, 27.4, 10, 7], ['Chiba', 2, 6257, 28.0, 11, 7], ['Tokyo', 2, 14178, 22.8, 10, 8], ['Kanagawa', 2, 9225, 25.9, 9, 8],
  ['Niigata', 3, 2126, 34.0, 10, 5], ['Toyama', 3, 1007, 33.0, 9, 5], ['Ishikawa', 3, 1098, 30.4, 8, 5], ['Fukui', 3, 744, 31.2, 7, 6],
  ['Yamanashi', 3, 796, 31.6, 9, 7], ['Nagano', 3, 2004, 33.0, 9, 6], ['Gifu', 3, 1931, 31.3, 8, 6], ['Shizuoka', 3, 3555, 31.0, 8, 8],
  ['Aichi', 3, 7477, 25.6, 8, 7],
  ['Mie', 4, 1724, 30.6, 7, 7], ['Shiga', 4, 1407, 26.9, 6, 7], ['Kyoto', 4, 2535, 30.0, 6, 6], ['Osaka', 4, 8763, 27.7, 5, 7],
  ['Hyogo', 4, 5370, 29.8, 5, 6], ['Nara', 4, 1296, 32.6, 6, 8], ['Wakayama', 4, 892, 34.0, 5, 8],
  ['Tottori', 5, 537, 33.1, 4, 6], ['Shimane', 5, 640, 34.8, 3, 6], ['Okayama', 5, 1847, 30.8, 4, 7], ['Hiroshima', 5, 2738, 30.0, 3, 7],
  ['Yamaguchi', 5, 1297, 35.3, 2, 7],
  ['Tokushima', 6, 692, 35.0, 4, 9], ['Kagawa', 6, 926, 32.3, 4, 8], ['Ehime', 6, 1289, 34.0, 3, 8], ['Kochi', 6, 657, 36.3, 3, 9],
  ['Fukuoka', 7, 5095, 28.6, 1, 8], ['Saga', 7, 795, 31.4, 0, 8], ['Nagasaki', 7, 1267, 34.2, 0, 9], ['Kumamoto', 7, 1709, 32.1, 1, 9],
  ['Oita', 7, 1096, 34.0, 2, 9], ['Miyazaki', 7, 1041, 33.7, 2, 10], ['Kagoshima', 7, 1549, 33.5, 1, 10], ['Okinawa', 7, 1467, 23.8, 0, 11],
];

export const prefectures = ROWS.map(([name, region, pop, aged, col, row]) => ({ name, region, pop, aged, col, row }));

export const INDICATORS = {
  pop: { label: 'Population', unit: 'thousand', digits: 0 },
  aged: { label: 'Aged 65 and over', unit: '% of residents', digits: 1 },
};

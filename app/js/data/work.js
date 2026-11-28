// Work. Source: SBJ Labour Force Survey (annual averages) and MHLW Employment Referrals (jobs-to-applicants ratio).

export const SRC_LFS = 'SBJ Labour Force Survey';

export const unemployment = {
  id: 'unemployment', label: 'Unemployment rate', unit: '%', source: SRC_LFS, note: 'annual average',
  start: 2015, values: [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5],
};
export const employed = {
  id: 'employed', label: 'People in work', unit: 'million', source: SRC_LFS, note: 'annual average',
  start: 2015, values: [64.02, 64.65, 65.30, 66.82, 67.50, 67.10, 67.13, 67.23, 67.47, 67.81],
};
export const jobsRatio = {
  id: 'jobs-ratio', label: 'Job openings per applicant', unit: 'ratio', source: 'MHLW Employment Referrals', note: 'annual average',
  start: 2015, values: [1.20, 1.36, 1.50, 1.61, 1.60, 1.18, 1.13, 1.28, 1.31, 1.25],
};
export const womenEmployment = {
  id: 'women-emp', label: 'Employment rate, women 15-64', unit: '%', source: SRC_LFS, note: 'annual average',
  start: 2015, values: [64.6, 66.0, 67.4, 69.6, 70.6, 70.6, 71.3, 72.4, 73.3, 74.1],
};
export const olderWorkers = { value: 9.30, year: 2024, unit: 'million', label: 'People aged 65+ in work', source: SRC_LFS };
export const nonRegularShare = { value: 36.8, year: 2024, unit: '%', label: 'Employees in non-regular jobs', source: SRC_LFS };

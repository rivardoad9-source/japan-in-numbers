// Price-level arithmetic for the "what is it worth today" calculator, from yearly CPI changes.

// Price index for every year of a CPI series, with the first year = 100.
export function priceIndex(cpi) {
  const out = { [cpi.start]: 100 };
  cpi.values.forEach((pct, i) => {
    if (i === 0) return;
    const year = cpi.start + i;
    out[year] = out[year - 1] * (1 + pct / 100);
  });
  return out;
}

// What an amount of yen in `fromYear` buys in `toYear`, and the total price change between them.
export function adjustForPrices(cpi, amount, fromYear, toYear) {
  const idx = priceIndex(cpi);
  if (!(fromYear in idx) || !(toYear in idx)) throw new RangeError(`no CPI for ${fromYear} or ${toYear}`);
  const factor = idx[toYear] / idx[fromYear];
  return { value: amount * factor, factor, changePct: (factor - 1) * 100 };
}

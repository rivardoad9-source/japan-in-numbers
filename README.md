# Kazu · Japan in numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/rivardoad9-source/japan-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/rivardoad9-source/japan-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![License: MIT](https://img.shields.io/badge/license-MIT-1f2633)](LICENSE)
![No build step](https://img.shields.io/badge/build-none-4e7040)
![First load](https://img.shields.io/badge/first%20load-6%20KB%20gzip-2b4a7a)

A national statistics site for Japan that runs from static files, offline, on a desktop and a phone. Every figure is a
published official value with its publisher and year beside it.

![Overview](screenshots/1-overview.jpg)

## What is in it

| Section | What a visitor finds |
| --- | --- |
| Overview | "Ask the numbers" answer box, six headline figures with yearly change, key charts, map of the site |
| Population | Age pyramid with a *find your generation* slider, births vs deaths, fertility, foreign residents |
| Economy | GDP size and real growth (toggle), value added by industry, trade, export markets |
| Prices & pay | Inflation 1980–2024 with a range toggle, yen value calculator, wages against prices, shunto raises |
| Work | Unemployment, job openings per applicant, people in work, women in work |
| Prefectures | 47-tile map (population or share 65+), region filter, prefecture card, top-10 ranking |
| Society | Visitor arrivals, life expectancy, households, education, crime, health spending |
| Environment | Greenhouse gases against the 2030 target, electricity by source |
| Compare G7 | Japan ranked beside six peers on seven measures, plus the full table |
| Data | Every series as a chart and table, with CSV download |
| Sources | Publishers, release rhythm and notes on method |

Main sources: Statistics Bureau of Japan, Cabinet Office, MHLW, Ministry of Finance, Bank of Japan, JNTO,
Ministry of the Environment, IMF, OECD and UN. Figures are rounded; publishers may revise their latest values.

## How it is built

- Plain HTML, CSS and ES modules, no framework and no build step. `app/js/app.js` routes `#/<section>` and loads each
  page with `import()`, so the first load is four files (about 6 KB gzipped).
- One job per file: `data/*.js` hold the figures by topic, `charts/*.js` draw SVG charts, `pages/*.js` lay out a
  section, `calc.js` does the price arithmetic, `format.js` the number formatting.
- Nothing is fetched from the network.

## Run it

```sh
node serve.ts                     # http://localhost:8080
node --test test/                 # data and arithmetic checks
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in: app/, screenshots/, dossier.json
node serve.ts --port 8093 & node tools/shoot.mjs      # retake the screenshots listed in shots.json
```

## About

Made for the make.fun bounty *Make the best national statistics site* with an AI coding agent (Claude Code).
Kazu (数) means "number". MIT licensed.

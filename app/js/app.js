// Router: reads #/<section>?<params>, loads that section's module on demand and renders it into <main>.
// Only this file and sections.js load first; every page and its data arrive by import() when visited.
import { SECTIONS } from './sections.js';

const pages = {
  overview: () => import('./pages/overview.js'),
  population: () => import('./pages/population.js'),
  economy: () => import('./pages/economy.js'),
  prices: () => import('./pages/prices.js'),
  work: () => import('./pages/work.js'),
  prefectures: () => import('./pages/prefectures.js'),
  society: () => import('./pages/society.js'),
  environment: () => import('./pages/environment.js'),
  compare: () => import('./pages/compare.js'),
  data: () => import('./pages/data.js'),
  sources: () => import('./pages/sources.js'),
};

const view = document.getElementById('view');
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menu');

nav.innerHTML = SECTIONS.map((s) => `<a href="#/${s.id}" data-id="${s.id}">${s.label}</a>`).join('');

export function parseHash(hash) {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?');
  const id = pages[path] ? path : 'overview';
  return { id, params: new URLSearchParams(query) };
}

async function show() {
  const { id, params } = parseHash(location.hash);
  nav.querySelectorAll('a').forEach((a) => a.toggleAttribute('aria-current', a.dataset.id === id));
  document.body.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  const section = SECTIONS.find((s) => s.id === id);
  document.title = id === 'overview' ? 'Kazu · Japan in numbers' : `${section.label} · Kazu · Japan in numbers`;
  try {
    const mod = await pages[id]();
    view.className = `page page-${id}`;
    mod.render(view, params);
    if (!params.has('keep')) window.scrollTo(0, 0);
  } catch (err) {
    view.innerHTML = `<p class="none">This section could not load (${String(err.message)}). <a href="#/overview">Back to the overview</a>.</p>`;
  }
}

menuBtn.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
addEventListener('hashchange', show);
show();

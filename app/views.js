// Page views for NusantaraStat. Each view returns HTML; the provinces
// view wires up live search, click-to-sort and a row counter after render.
import { KPIS, GROWTH, SECTORS, POP_HISTORY, AGE, AGE_SUMMARY, RELEASES, PEOPLE, HDI_PROVINCES, PROVINCES, SOURCES } from './data.js';
import { barChart, lineChart, pyramid, shareBars, TEAL } from './charts.js';

const fmt = (n) => n.toLocaleString('en-US');
const density = (p) => Math.round((p.pop * 1000) / p.area);

function srcLine(s) {
  return `<p class="src">Source: ${s}</p>`;
}

function kpiGrid() {
  return `<section class="kpis" aria-label="Key indicators">${KPIS.map((k) => `
    <article class="kpi"><div class="kpi-label">${k.label}</div>
    <div class="kpi-value">${k.value}</div>
    <div class="kpi-change">${k.change}</div>
    <div class="kpi-src">${k.source}</div></article>`).join('')}</section>`;
}

function releaseStrip() {
  return `<section class="releases"><h2>Release calendar</h2><div class="release-row">${RELEASES.map((r) => `
    <article class="release"><div class="release-date">${r.date}</div>
    <div class="release-title">${r.title}</div><span class="tag">${r.tag}</span></article>`).join('')}</div>
    ${srcLine('BPS release schedule, 2026–2027 (planned dates).')}</section>`;
}

export function dashboardView() {
  const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return `
  <section class="hero"><h1>Indonesia in figures</h1>
  <p class="lede">The official-statistics portal for the Republic of Indonesia: population, economy,
  provinces and people — every figure with its source and year, updated ${'26 November 2026'}.</p>
  <p class="hero-stats"><strong>283.5 million</strong> people &middot; <strong>38</strong> provinces &middot;
  <strong>US$1.37 trillion</strong> GDP &middot; <strong>5.03%</strong> growth in 2024</p></section>
  ${kpiGrid()}
  <div class="two-col">
    <section class="card"><h2>Real GDP growth, 2015–2024</h2>
      ${lineChart(GROWTH.map((g) => ({ label: String(g.year).slice(2), value: g.gdp })), { showValues: false })}
      ${srcLine('BPS, 2024. The 2020 dip is the COVID-19 contraction (−2.07%).')}</section>
    <section class="card"><h2>Population pyramid, 2024</h2>
      ${pyramid(AGE)}
      ${srcLine('BPS, 2024. Shares are percent of total population by 5-year band.')}</section>
  </div>
  ${releaseStrip()}
  <section class="card"><h2>Start exploring</h2><nav class="quicklinks">
    <a href="#/population">Population &amp; age structure</a>
    <a href="#/economy">Economy &amp; prices</a>
    <a href="#/provinces">All 38 provinces — searchable table</a>
    <a href="#/people">Health &amp; education</a>
    <a href="#/sources">Sources &amp; methodology</a></nav></section>`;
}

export function populationView() {
  return `
  <h1>Population</h1>
  <p class="lede">283.5 million people in 2024 (BPS), growing about 0.90% a year, with a median age of about 30.
  Two in three Indonesians are of working age.</p>
  <div class="two-col">
    <section class="card"><h2>Population pyramid, 2024</h2>${pyramid(AGE, { height: 380 })}
      ${srcLine('BPS, 2024.')}</section>
    <section class="card"><h2>Age structure</h2>
      ${shareBars(AGE_SUMMARY.map((a) => ({ label: a.group, value: a.share, display: a.share + '%' })))}
      ${srcLine('BPS, 2024. Indonesia is in its demographic dividend window.')}
      <h2>Population, 2010–2024</h2>
      <table class="data"><thead><tr><th>Year</th><th>Population (millions)</th></tr></thead><tbody>
      ${POP_HISTORY.map((r) => `<tr><td>${r.year}</td><td>${r.pop.toFixed(1)}</td></tr>`).join('')}</tbody></table>
      ${srcLine('BPS censuses and mid-year estimates.')}</section>
  </div>
  <section class="card"><h2>Largest provinces by population</h2>
    <table class="data"><thead><tr><th>Rank</th><th>Province</th><th>Population</th><th>Share of Indonesia</th></tr></thead><tbody>
    ${[...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5).map((p, i) =>
      `<tr><td>${i + 1}</td><td>${p.name}</td><td>${(p.pop / 1000).toFixed(1)} million</td><td>${((p.pop / 283500) * 100).toFixed(1)}%</td></tr>`).join('')}
    </tbody></table>${srcLine('BPS, 2024. West Java alone holds about one in six Indonesians.')}</section>`;
}

export function economyView() {
  return `
  <h1>Economy</h1>
  <p class="lede">Nominal GDP of US$1.37 trillion in 2024 (IMF / BPS), US$4,814 per person, with real growth of
  5.03% and inflation of 1.57% — the lowest inflation in the decade.</p>
  <div class="two-col">
    <section class="card"><h2>GDP by sector, 2024 (share of GDP)</h2>
      ${barChart(SECTORS.map((s) => ({ label: s.name, value: s.share })))}
      ${srcLine('BPS national accounts, 2024. Shares are approximate.')}</section>
    <section class="card"><h2>Growth and inflation, 2015–2024</h2>
      ${lineChart(GROWTH.map((g) => ({ label: String(g.year).slice(2), value: g.gdp })), { showValues: true })}
      <p class="note">Real GDP growth (indigo). Inflation ran from 5.51% in 2022 down to 1.57% in 2024.</p>
      <table class="data"><thead><tr><th>Year</th><th>GDP growth</th><th>Inflation</th></tr></thead><tbody>
      ${GROWTH.map((g) => `<tr><td>${g.year}</td><td>${g.gdp.toFixed(2)}%</td><td>${g.cpi.toFixed(2)}%</td></tr>`).join('')}
      </tbody></table>${srcLine('BPS, 2024.')}</section>
  </div>
  <div class="two-col">
    <section class="card"><h2>Labour market</h2>
      <p class="big">Unemployment <strong>4.91%</strong> (August 2024) &middot; Poverty <strong>9.03%</strong> (March 2024) &middot; Gini <strong>0.379</strong>.</p>
      <p>Unemployment has fallen every year since the 2020 peak of 7.07%. Poverty is at its lowest level on record for the series, though about 25.6 million people still live below the poverty line.</p>
      ${srcLine('BPS, 2024.')}</section>
    <section class="card"><h2>Trade in brief</h2>
      <p class="big">Indonesia runs a goods-trade surplus: exports are led by coal, palm oil, nickel products and
      electronics, with China, the United States and Japan the largest buyers.</p>
      <p>Exports in 2024 were about US$265 billion and imports about US$233 billion (BPS / Ministry of Trade, 2024, rounded).</p>
      ${srcLine('BPS / Ministry of Trade, 2024.')}</section>
  </div>`;
}

// --- Provinces table: live search + click-to-sort ---
let provSort = { key: 'pop', dir: -1 };
let provQuery = '';

function provRows() {
  const q = provQuery.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const { key, dir } = provSort;
  const val = (p) => (key === 'density' ? density(p) : key === 'name' ? p.name : p[key]);
  rows = [...rows].sort((a, b) => {
    const va = val(a);
    const vb = val(b);
    return (va < vb ? -1 : va > vb ? 1 : 0) * dir;
  });
  return rows;
}

export function provincesView() {
  const rows = provRows();
  const arrow = (key) => (provSort.key === key ? (provSort.dir === 1 ? ' ▲' : ' ▼') : '');
  const th = (key, label) => `<th data-sort="${key}" tabindex="0" role="button" aria-label="Sort by ${label}">${label}${arrow(key)}</th>`;
  return `
  <h1>Provinces</h1>
  <p class="lede">All 38 provinces. Search by name, click any column header to sort, and download the full table as CSV.</p>
  <div class="toolbar">
    <label>Search provinces <input id="prov-search" type="search" placeholder="Type a province name…" value="${provQuery.replace(/"/g, '&quot;')}" autocomplete="off"></label>
    <span id="prov-count" class="count">Showing ${rows.length} of 38 provinces</span>
    <a class="btn" href="provinces.csv" download="indonesia-provinces-2024.csv">Download CSV</a>
  </div>
  <section class="card table-card"><table class="data" id="prov-table">
    <thead><tr>${th('name', 'Province')}${th('pop', 'Population')}${th('area', 'Area (km²)')}${th('density', 'Density (/km²)')}${th('grdp', 'GRDP per capita (US$)')}</tr></thead>
    <tbody>${rows.map((p) => `<tr><td>${p.name}</td><td>${fmt(p.pop * 1000)}</td><td>${fmt(p.area)}</td><td>${fmt(density(p))}</td><td>${fmt(p.grdp)}</td></tr>`).join('')}</tbody>
  </table></section>
  <p class="src">Sources: population — BPS 2024 mid-year estimates (rounded); area — BPS; GRDP per capita — BPS regional accounts 2024, approximate US$. Density is computed from population and area.</p>`;
}

export function bindProvinces(root) {
  const input = root.querySelector('#prov-search');
  if (!input) return;
  input.addEventListener('input', () => {
    provQuery = input.value;
    rerenderTable(root);
  });
  root.querySelectorAll('#prov-table th[data-sort]').forEach((thEl) => {
    const sort = () => {
      const key = thEl.dataset.sort;
      if (provSort.key === key) provSort.dir *= -1;
      else provSort = { key, dir: key === 'name' ? 1 : -1 };
      rerenderTable(root);
    };
    thEl.addEventListener('click', sort);
    thEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sort(); } });
  });
}

function rerenderTable(root) {
  // Re-render only the table body + count, keeping focus in the search box.
  const rows = provRows();
  const tbody = root.querySelector('#prov-table tbody');
  if (tbody) tbody.innerHTML = rows.map((p) => `<tr><td>${p.name}</td><td>${fmt(p.pop * 1000)}</td><td>${fmt(p.area)}</td><td>${fmt(density(p))}</td><td>${fmt(p.grdp)}</td></tr>`).join('');
  const count = root.querySelector('#prov-count');
  if (count) count.textContent = `Showing ${rows.length} of 38 provinces`;
  // Refresh sort arrows without losing the search input.
  const table = root.querySelector('#prov-table');
  if (table) {
    const arrow = (key) => (provSort.key === key ? (provSort.dir === 1 ? ' ▲' : ' ▼') : '');
    const labels = { name: 'Province', pop: 'Population', area: 'Area (km²)', density: 'Density (/km²)', grdp: 'GRDP per capita (US$)' };
    table.querySelectorAll('th[data-sort]').forEach((thEl) => {
      thEl.textContent = labels[thEl.dataset.sort] + arrow(thEl.dataset.sort);
    });
  }
}

export function peopleView() {
  return `
  <h1>People</h1>
  <p class="lede">Health and education in 2024: life expectancy 73.9 years, adult literacy 96.0%, and a Human
  Development Index of 0.728 — high human development, with wide gaps between provinces.</p>
  <section class="kpis">${PEOPLE.map((k) => `
    <article class="kpi"><div class="kpi-label">${k.label}</div>
    <div class="kpi-value">${k.value}</div><div class="kpi-src">${k.source}</div></article>`).join('')}</section>
  <div class="two-col">
    <section class="card"><h2>HDI by province — highest and lowest</h2>
      ${shareBars(HDI_PROVINCES.map((p) => ({ label: p.name, value: p.hdi, max: 1, display: p.hdi.toFixed(3), color: p.hdi >= 0.78 ? '#4f46e5' : TEAL })))}
      ${srcLine('BPS, 2024. Jakarta (0.822) leads; Papua (0.622) trails by 0.20 points.')}</section>
    <section class="card"><h2>What the numbers mean</h2>
      <p><strong>Life expectancy 73.9 years</strong> — up from about 71 a decade ago, driven by lower infant mortality (16.9 per 1,000 live births).</p>
      <p><strong>Mean schooling 9.0 years</strong> — the average Indonesian adult has finished junior secondary school; the government target is 12 years.</p>
      <p><strong>Urban share 58%</strong> — more than half the population now lives in cities, led by Jakarta, Surabaya and Bandung.</p>
      ${srcLine('BPS and World Bank, 2024.')}</section>
  </div>`;
}

export function sourcesView() {
  return `
  <h1>Sources &amp; methodology</h1>
  <p class="lede">Every figure on this site names its source and year where it appears. This page collects them all,
  and explains how the numbers were compiled.</p>
  <section class="card"><table class="data"><thead><tr><th>Figure</th><th>Source</th></tr></thead><tbody>
  ${SOURCES.map((s) => `<tr><td>${s.figure}</td><td>${s.source}</td></tr>`).join('')}</tbody></table></section>
  <section class="card"><h2>Compilation notes</h2>
  <ul class="notes">
    <li>Population figures are BPS mid-year estimates for 2024, rounded to the nearest 10,000 in the provinces table.</li>
    <li>Province GRDP per capita is approximate, converted at the 2024 average rupiah–dollar rate and rounded to the nearest US$100.</li>
    <li>GDP sector shares are approximate and sum to 100% with “other services” as the residual.</li>
    <li>Density is computed on this page from population divided by land area; it is not a published BPS figure.</li>
    <li>Release dates in the calendar are planned BPS publication dates and may move.</li>
    <li>This site is an independent statistics portal. It is not affiliated with BPS (Statistics Indonesia), the World Bank or the IMF, and it republishes their published figures with attribution.</li>
  </ul></section>`;
}

export const ROUTES = {
  '/': { view: dashboardView, title: 'Dashboard' },
  '/population': { view: populationView, title: 'Population' },
  '/economy': { view: economyView, title: 'Economy' },
  '/provinces': { view: provincesView, title: 'Provinces', bind: bindProvinces },
  '/people': { view: peopleView, title: 'People' },
  '/sources': { view: sourcesView, title: 'Sources & methodology' },
};

// Data for NusantaraStat — Indonesia in figures.
// Every headline figure is labelled with its source and year on the site.
// Province populations are 2024 mid-year estimates (BPS, rounded to the
// nearest 10,000); areas are BPS land areas; GRDP per capita is an
// approximate 2024 figure in US dollars, labelled approximate on the site.
export const COUNTRY = {
  name: 'Indonesia',
  population: '283.5 million',
  populationNote: '2024 mid-year estimate, BPS',
  provinces: 38,
  capital: 'Jakarta',
  currency: 'Indonesian rupiah (IDR)',
  updated: '26 November 2026',
};

export const KPIS = [
  { label: 'Population', value: '283.5M', change: '+0.90% / yr', source: 'BPS, 2024' },
  { label: 'GDP (nominal)', value: 'US$1.37T', change: '5.03% real growth', source: 'IMF / BPS, 2024' },
  { label: 'GDP per capita', value: 'US$4,814', change: 'nominal', source: 'IMF WEO Oct 2024' },
  { label: 'Real GDP growth', value: '5.03%', change: '2024, year on year', source: 'BPS, 2024' },
  { label: 'Inflation (CPI)', value: '1.57%', change: '2024 average', source: 'BPS, 2024' },
  { label: 'Unemployment', value: '4.91%', change: 'Aug 2024', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '9.03%', change: 'Mar 2024', source: 'BPS, 2024' },
  { label: 'Human Development Index', value: '0.728', change: 'high human development', source: 'BPS, 2024' },
  { label: 'Life expectancy', value: '73.9 yrs', change: 'at birth', source: 'BPS, 2024' },
  { label: 'Gini ratio', value: '0.379', change: 'Mar 2024', source: 'BPS, 2024' },
  { label: 'Median age', value: '~30 yrs', change: '2024 estimate', source: 'BPS / World Bank, 2024' },
  { label: 'Provinces', value: '38', change: 'incl. 4 in Papua', source: 'BPS, 2024' },
];

// Real GDP growth, percent, 2015-2024 (BPS).
export const GROWTH = [
  { year: 2015, gdp: 4.88, cpi: 3.35 }, { year: 2016, gdp: 5.03, cpi: 3.02 },
  { year: 2017, gdp: 5.07, cpi: 3.61 }, { year: 2018, gdp: 5.17, cpi: 3.13 },
  { year: 2019, gdp: 5.02, cpi: 2.72 }, { year: 2020, gdp: -2.07, cpi: 1.68 },
  { year: 2021, gdp: 3.70, cpi: 1.87 }, { year: 2022, gdp: 5.31, cpi: 5.51 },
  { year: 2023, gdp: 5.05, cpi: 2.61 }, { year: 2024, gdp: 5.03, cpi: 1.57 },
];

// GDP shares by sector, 2024, percent (BPS, approximate).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 11.9 },
  { name: 'Construction', share: 10.2 },
  { name: 'Mining & quarrying', share: 9.6 },
  { name: 'Transport & storage', share: 5.5 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'Financial & insurance', share: 4.2 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Other services', share: 19.7 },
];

// Population by census year, millions (BPS).
export const POP_HISTORY = [
  { year: 2010, pop: 237.6 }, { year: 2015, pop: 255.6 },
  { year: 2020, pop: 270.2 }, { year: 2021, pop: 272.7 },
  { year: 2022, pop: 275.8 }, { year: 2023, pop: 279.4 },
  { year: 2024, pop: 283.5 },
];

// Age structure 2024, percent of population (BPS, rounded).
export const AGE = [
  { band: '0–4', male: 4.3, female: 4.1 }, { band: '5–9', male: 4.4, female: 4.2 },
  { band: '10–14', male: 4.3, female: 4.1 }, { band: '15–19', male: 4.2, female: 4.0 },
  { band: '20–24', male: 4.1, female: 3.9 }, { band: '25–29', male: 4.0, female: 3.8 },
  { band: '30–34', male: 3.9, female: 3.7 }, { band: '35–39', male: 3.7, female: 3.6 },
  { band: '40–44', male: 3.5, female: 3.4 }, { band: '45–49', male: 3.2, female: 3.1 },
  { band: '50–54', male: 2.8, female: 2.8 }, { band: '55–59', male: 2.3, female: 2.4 },
  { band: '60–64', male: 1.8, female: 1.9 }, { band: '65–69', male: 1.3, female: 1.4 },
  { band: '70–74', male: 0.9, female: 1.0 }, { band: '75+', male: 0.9, female: 1.1 },
];

export const AGE_SUMMARY = [
  { group: '0–14 years', share: 25 }, { group: '15–64 years', share: 68 }, { group: '65+ years', share: 7 },
];

// Upcoming / recent statistical releases (dated strip on the dashboard).
export const RELEASES = [
  { date: '1 Dec 2026', title: 'Consumer Price Index — November 2026', tag: 'Prices' },
  { date: '5 Dec 2026', title: 'Foreign trade statistics — October 2026', tag: 'Trade' },
  { date: '15 Dec 2026', title: 'Labour Force Survey results — August 2026', tag: 'Labour' },
  { date: '5 Feb 2027', title: 'GDP, fourth quarter and full year 2026', tag: 'National accounts' },
  { date: '15 Jan 2027', title: 'Poverty profile — September 2026', tag: 'Welfare' },
  { date: '2 Mar 2027', title: 'Human Development Index 2026', tag: 'People' },
];

export const PEOPLE = [
  { label: 'Life expectancy at birth', value: '73.9 years', source: 'BPS, 2024' },
  { label: 'Adult literacy rate', value: '96.0%', source: 'BPS, 2024' },
  { label: 'Mean years of schooling', value: '9.0 years', source: 'BPS, 2024' },
  { label: 'Expected years of schooling', value: '13.2 years', source: 'BPS, 2024' },
  { label: 'Human Development Index', value: '0.728', source: 'BPS, 2024' },
  { label: 'Infant mortality rate', value: '16.9 per 1,000', source: 'BPS / World Bank, 2024' },
  { label: 'Share of population 15–64', value: '68%', source: 'BPS, 2024' },
  { label: 'Urban population share', value: '58%', source: 'World Bank, 2024' },
];

export const HDI_PROVINCES = [
  { name: 'DKI Jakarta', hdi: 0.822 }, { name: 'Yogyakarta', hdi: 0.816 },
  { name: 'East Kalimantan', hdi: 0.787 }, { name: 'Riau Islands', hdi: 0.787 },
  { name: 'Bali', hdi: 0.777 }, { name: 'West Java', hdi: 0.747 },
  { name: 'North Sulawesi', hdi: 0.745 }, { name: 'East Java', hdi: 0.739 },
  { name: 'Central Java', hdi: 0.738 }, { name: 'South Sulawesi', hdi: 0.736 },
  { name: 'West Papua', hdi: 0.708 }, { name: 'Papua', hdi: 0.622 },
];

// Provinces: population in thousands (2024, BPS rounded), area km2 (BPS),
// GRDP per capita in USD, approximate 2024.
export const PROVINCES = [
  { name: 'Aceh', pop: 5550, area: 57957, grdp: 2900 },
  { name: 'North Sumatra', pop: 15590, area: 72981, grdp: 4100 },
  { name: 'West Sumatra', pop: 5890, area: 42013, grdp: 3700 },
  { name: 'Riau', pop: 6790, area: 87024, grdp: 8800 },
  { name: 'Jambi', pop: 3650, area: 50059, grdp: 4600 },
  { name: 'South Sumatra', pop: 8840, area: 91592, grdp: 4300 },
  { name: 'Bengkulu', pop: 2060, area: 19935, grdp: 2600 },
  { name: 'Lampung', pop: 9340, area: 34624, grdp: 2900 },
  { name: 'Bangka Belitung Islands', pop: 1520, area: 16424, grdp: 4600 },
  { name: 'Riau Islands', pop: 2180, area: 8201, grdp: 9800 },
  { name: 'DKI Jakarta', pop: 10560, area: 664, grdp: 19600 },
  { name: 'West Java', pop: 49940, area: 35378, grdp: 3600 },
  { name: 'Central Java', pop: 37890, area: 32801, grdp: 3100 },
  { name: 'DI Yogyakarta', pop: 3760, area: 3133, grdp: 2900 },
  { name: 'East Java', pop: 41810, area: 47963, grdp: 4100 },
  { name: 'Banten', pop: 12440, area: 9663, grdp: 4100 },
  { name: 'Bali', pop: 4340, area: 5780, grdp: 4200 },
  { name: 'West Nusa Tenggara', pop: 5670, area: 18572, grdp: 2400 },
  { name: 'East Nusa Tenggara', pop: 5660, area: 48718, grdp: 1800 },
  { name: 'West Kalimantan', pop: 5820, area: 147307, grdp: 3400 },
  { name: 'Central Kalimantan', pop: 2810, area: 153565, grdp: 4400 },
  { name: 'South Kalimantan', pop: 4310, area: 38744, grdp: 4900 },
  { name: 'East Kalimantan', pop: 3940, area: 127346, grdp: 13100 },
  { name: 'North Kalimantan', pop: 740, area: 75467, grdp: 8900 },
  { name: 'North Sulawesi', pop: 2700, area: 13852, grdp: 3900 },
  { name: 'Central Sulawesi', pop: 3100, area: 61841, grdp: 5600 },
  { name: 'South Sulawesi', pop: 9360, area: 46717, grdp: 3900 },
  { name: 'Southeast Sulawesi', pop: 2780, area: 38068, grdp: 4300 },
  { name: 'Gorontalo', pop: 1250, area: 11257, grdp: 2600 },
  { name: 'West Sulawesi', pop: 1570, area: 16787, grdp: 2600 },
  { name: 'Maluku', pop: 2000, area: 46914, grdp: 2600 },
  { name: 'North Maluku', pop: 1410, area: 31983, grdp: 4800 },
  { name: 'West Papua', pop: 580, area: 64769, grdp: 4900 },
  { name: 'Southwest Papua', pop: 620, area: 39168, grdp: 4100 },
  { name: 'Papua', pop: 1090, area: 82136, grdp: 4700 },
  { name: 'Central Papua', pop: 1360, area: 61225, grdp: 5100 },
  { name: 'Highland Papua', pop: 1470, area: 51886, grdp: 1600 },
  { name: 'South Papua', pop: 520, area: 110566, grdp: 3600 },
];

export const SOURCES = [
  { figure: 'Population, growth, median age, age structure', source: 'BPS (Statistics Indonesia), 2024 mid-year estimates' },
  { figure: 'GDP nominal and per capita', source: 'IMF World Economic Outlook, October 2024' },
  { figure: 'Real GDP growth, inflation, unemployment, poverty, Gini', source: 'BPS (Statistics Indonesia), 2024' },
  { figure: 'HDI, life expectancy, schooling, literacy', source: 'BPS (Statistics Indonesia), 2024' },
  { figure: 'Urban share, infant mortality', source: 'World Bank, World Development Indicators, 2024' },
  { figure: 'Province populations and areas', source: 'BPS provincial estimates, 2024 (rounded)' },
  { figure: 'GRDP per capita by province', source: 'BPS regional accounts, 2024 (approximate, US$)' },
  { figure: 'GDP shares by sector', source: 'BPS national accounts, 2024 (approximate shares)' },
];

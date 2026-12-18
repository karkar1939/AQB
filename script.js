const API_BASE = "https://air-quality-api.open-meteo.com/v1/air-quality";
const WEATHER_BASE = "https://api.open-meteo.com/v1/forecast";
const CITY = { latitude: 42.8746, longitude: 74.5698, timezone: "Asia/Bishkek" };

const translations = {
  en: {
    "pageTitle.home": "Air Quality Bishkek", "pageTitle.history": "History · Air Quality Bishkek", "pageTitle.why": "Why it changes · Air Quality Bishkek", "pageTitle.about": "About · Air Quality Bishkek", "pageTitle.ranking": "World city ranking · Air Quality Bishkek",
    "pageDescription.home": "Clear, current air-quality information for Bishkek and its agglomeration.", "pageDescription.history": "Air-quality history for Bishkek and its agglomeration.", "pageDescription.why": "Understand why air quality changes in Bishkek.", "pageDescription.about": "Sources and methodology for Air Quality Bishkek.", "pageDescription.ranking": "Current modelled air quality compared across selected world capitals.", "brand.home": "Air Quality Bishkek home", "language.switch": "Switch language", "dialog.close": "Close",
    "nav.current": "Current", "nav.history": "History", "nav.ranking": "World ranking", "nav.why": "Why it changes", "nav.about": "About", "nav.aria": "Primary navigation", "nav.open": "Open navigation", "brand.name": "Air Quality<br />Bishkek", location: "Bishkek & agglomeration", "status.aqiUnit": "European AQI", "rank.description": "Compare current air quality in capitals worldwide", "rank.source": "Open city ranking", "history.axisX": "Time", "history.axisY": "Air quality", "status.scale": "Five-level air-quality scale", "dashboard.aria": "Current air-quality details", "metric.info.pm25": "What is PM2.5", "metric.info.pm10": "What is PM10", "metric.info.no2": "What is nitrogen dioxide", "metric.info.co": "What is carbon monoxide", "history.metric": "Metric", "history.eaqi": "European AQI", "history.pm25": "PM2.5", "history.pm10": "PM10", "history.aqiAverage": "Average European AQI", "history.chartWeek": "Seven-day air-quality chart", "history.chartMonth": "Thirty-day air-quality chart", "history.loadingStatus": "Loading history", "history.dataStatus": "Open-Meteo model data", "history.errorStatus": "History is temporarily unavailable", "ranking.title": "Air quality<br />across capitals.", "ranking.intro": "A current comparison of selected capital cities, using one consistent air-quality source.", "ranking.tableTitle": "Selected world capitals", "ranking.loading": "Loading current city data…", "ranking.rank": "Rank", "ranking.city": "City", "ranking.country": "Country", "ranking.aqi": "US AQI", "ranking.pm25": "PM2.5 μg/m³", "ranking.note": "This is a comparison of selected capital cities, not every city in the world. Values are hourly CAMS global model estimates and can differ from local monitoring stations. Higher AQI means worse air quality.", "ranking.source": "Source and method: Open-Meteo Air Quality API · CAMS Global", "ranking.error": "City data is temporarily unavailable.", "dialog.close": "Close",
    "hero.title": "How is the air<br />right now?", "hero.intro": "A clear view of the air around you, updated from the latest available model data.", "status.label": "Current condition", "status.loading": "Loading live data", "status.loadingShort": "Loading", "status.wait": "Waiting for the latest reading.", "details.title": "What is in the air", "details.explain": "How to read this", "metric.pm25": "Fine particles that can travel deep into the lungs.", "metric.pm10": "Larger airborne particles such as dust and smoke.", "metric.no2": "A gas commonly linked with combustion and traffic.", "metric.co": "A gas produced when fuels burn without enough oxygen.", "guidance.title": "What to do today", "guidance.loading": "Guidance will appear with the live reading.", "guidance.sensitiveLoading": "Sensitive groups: waiting for the current level.", "weather.title": "Around the city", "weather.history": "See history", "weather.temperature": "temperature", "weather.humidity": "humidity", "weather.wind": "wind", "footer.source": "Data from Open-Meteo · CAMS ENSEMBLE", "footer.updated": "Updated automatically",
    "history.title": "The shape of the air<br />over time.", "history.intro": "Look back at the patterns without losing the human meaning of the numbers.", "history.week": "Last 7 days", "history.month": "Last 30 days", "history.year": "Year to date", "history.yearNote": "A year-level view helps show the broader pattern. It is calculated from the available hourly model data.",
    "why.title": "Air changes with<br />the city around it.", "why.intro": "Pollution is shaped by what is emitted, the season, and how well the atmosphere can move it away.", "why.trafficTitle": "Traffic and combustion", "why.trafficText": "Road traffic and fuel combustion release gases and particles. They can be more noticeable near busy roads and during periods with little wind.", "why.heatingTitle": "Heating season", "why.heatingText": "Cold weather increases demand for heating. Smoke and fine particles can accumulate when the air near the ground is not mixing well.", "why.inversionTitle": "Inversion and still air", "why.inversionText": "Normally, warmer air rises and helps mix the lower atmosphere. An inversion can hold colder, polluted air close to the ground.", "why.windTitle": "Wind and weather", "why.windText": "Wind can disperse pollution, while calm conditions can let it build up. Dust and dry conditions can also increase larger particles.", "why.source": "This page explains common mechanisms. Local attribution needs local monitoring and source studies.",
    "about.title": "Know where the<br />numbers come from.", "about.intro": "The site keeps the source, units, and limits close to the reading.", "about.sourceTitle": "Data source", "about.sourceText": "Current and historical air-quality values come from Open-Meteo’s Air Quality API, using CAMS atmospheric-composition model data for the Bishkek coordinate.", "about.indexTitle": "European AQI", "about.indexText": "The site uses the European Air Quality Index returned by the provider. It combines pollutant-specific indices by taking the highest available value.", "about.limitsTitle": "What it means", "about.limitsText": "This is modelled regional information, not a personal medical assessment and not a substitute for local station measurements. Values can be delayed, incomplete, or different from conditions at one street.", "about.unitsTitle": "Units", "about.unitsText": "PM2.5, PM10, NO₂, and CO are shown in micrograms per cubic metre (μg/m³). AQI is an index, not a concentration.", "about.apiLink": "Open-Meteo air-quality API", "about.eeaLink": "European Environment Agency", "about.attribution": "Data attribution", "about.attributionText": "CAMS data is provided through Open-Meteo and should be credited to both sources."
  },
  ru: {
    "pageTitle.home": "Качество воздуха в Бишкеке", "pageTitle.history": "История · Качество воздуха в Бишкеке", "pageTitle.why": "Почему меняется воздух · Бишкек", "pageTitle.about": "О проекте · Качество воздуха в Бишкеке", "pageTitle.ranking": "Рейтинг городов мира · Качество воздуха в Бишкеке",
    "pageDescription.home": "Актуальная информация о качестве воздуха в Бишкеке и агломерации.", "pageDescription.history": "История качества воздуха в Бишкеке и агломерации.", "pageDescription.why": "Почему меняется качество воздуха в Бишкеке.", "pageDescription.about": "Источники данных и методика проекта «Качество воздуха в Бишкеке».", "pageDescription.ranking": "Сравнение модельного качества воздуха в столицах разных стран.", "brand.home": "Качество воздуха в Бишкеке — главная", "language.switch": "Сменить язык", "dialog.close": "Закрыть",
    "nav.current": "Сейчас", "nav.history": "История", "nav.ranking": "Рейтинг городов", "nav.why": "Почему меняется", "nav.about": "О проекте", "nav.aria": "Основная навигация", "nav.open": "Открыть меню", "brand.name": "Качество воздуха<br />Бишкек", location: "Бишкек и агломерация", "hero.title": "Какой воздух<br />сейчас?", "hero.intro": "Понятная информация о воздухе вокруг вас на основе последних доступных модельных данных.", "status.label": "Текущее состояние", "status.aqiUnit": "Европейский ИКВ", "rank.description": "Сравните текущее качество воздуха в столицах мира", "rank.source": "Открыть рейтинг городов", "history.axisX": "Время", "history.axisY": "Качество воздуха", "status.scale": "Пятиуровневая шкала качества воздуха", "dashboard.aria": "Текущие данные о качестве воздуха", "metric.info.pm25": "Что такое PM2.5", "metric.info.pm10": "Что такое PM10", "metric.info.no2": "Что такое диоксид азота", "metric.info.co": "Что такое угарный газ", "status.loading": "Загружаем данные", "status.loadingShort": "Загрузка", "status.wait": "Ждём последнее измерение.", "details.title": "Что в воздухе", "details.explain": "Как это читать", "metric.pm25": "Мелкие частицы, которые могут проникать глубоко в лёгкие.", "metric.pm10": "Более крупные частицы, например пыль и дым.", "metric.no2": "Газ, часто связанный со сгоранием топлива и транспортом.", "metric.co": "Газ, образующийся при неполном сгорании топлива.", "guidance.title": "Что делать сегодня", "guidance.loading": "Рекомендации появятся вместе с данными.", "guidance.sensitiveLoading": "Чувствительные группы: ждём текущий уровень.", "weather.title": "В городе", "weather.history": "Смотреть историю", "weather.temperature": "температура", "weather.humidity": "влажность", "weather.wind": "ветер", "footer.source": "Данные: Open-Meteo · CAMS ENSEMBLE", "footer.updated": "Обновляется автоматически", "history.title": "Как меняется<br />воздух.", "history.intro": "Смотрите на динамику, не теряя смысл чисел.", "history.week": "Последние 7 дней", "history.month": "Последние 30 дней", "history.year": "С начала года", "history.yearNote": "Годовой показатель помогает увидеть общую картину и рассчитывается по доступным часовым модельным данным.", "history.metric": "Показатель", "history.eaqi": "Европейский ИКВ", "history.pm25": "PM2.5", "history.pm10": "PM10", "history.aqiAverage": "Средний европейский ИКВ", "history.chartWeek": "График качества воздуха за семь дней", "history.chartMonth": "График качества воздуха за тридцать дней", "history.loadingStatus": "Загружаем историю", "history.dataStatus": "Модельные данные Open-Meteo", "history.errorStatus": "История временно недоступна", "ranking.title": "Качество воздуха<br />в столицах мира.", "ranking.intro": "Актуальное сравнение выбранных столиц по данным одного источника.", "ranking.tableTitle": "Выбранные столицы мира", "ranking.loading": "Загружаем данные городов…", "ranking.rank": "Место", "ranking.city": "Город", "ranking.country": "Страна", "ranking.aqi": "Индекс США", "ranking.pm25": "PM2.5 мкг/м³", "ranking.note": "Это сравнение выбранных столиц, а не всех городов мира. Значения — часовые оценки глобальной модели CAMS; они могут отличаться от показаний местных станций. Чем выше AQI, тем хуже качество воздуха.", "ranking.source": "Источник и методика: API качества воздуха Open-Meteo · CAMS Global", "ranking.error": "Данные городов временно недоступны.", "dialog.close": "Закрыть", "why.title": "Воздух меняется<br />вместе с городом.", "why.intro": "На загрязнение влияют выбросы, сезон и то, насколько свободно атмосфера может их рассеивать.", "why.trafficTitle": "Транспорт и горение", "why.trafficText": "Транспорт и сжигание топлива выделяют газы и частицы. Их влияние может быть заметнее рядом с оживлёнными дорогами и при слабом ветре.", "why.heatingTitle": "Отопительный сезон", "why.heatingText": "В холодную погоду растёт потребность в отоплении. Дым и мелкие частицы могут накапливаться, когда воздух у земли плохо перемешивается.", "why.inversionTitle": "Инверсия и тихий воздух", "why.inversionText": "Обычно тёплый воздух поднимается и перемешивает нижние слои атмосферы. При инверсии холодный загрязнённый воздух может оставаться у земли.", "why.windTitle": "Ветер и погода", "why.windText": "Ветер рассеивает загрязнение, а штиль может позволить ему накапливаться. Пыль и сухая погода также повышают количество крупных частиц.", "why.source": "Здесь описаны общие механизмы. Для точного определения источников нужны местные измерения и исследования.", "about.title": "Знайте, откуда<br />берутся числа.", "about.intro": "Источник, единицы и ограничения остаются рядом с показаниями.", "about.sourceTitle": "Источник данных", "about.sourceText": "Текущие и исторические значения качества воздуха поступают из API качества воздуха Open-Meteo с использованием модельных данных CAMS для координат Бишкека.", "about.indexTitle": "Европейский ИКВ", "about.indexText": "Сайт использует Европейский индекс качества воздуха от провайдера. Он объединяет индексы загрязнителей, выбирая наибольшее доступное значение.", "about.limitsTitle": "Что это значит", "about.limitsText": "Это модельная региональная информация, а не медицинская оценка и не замена локальным измерениям. Данные могут запаздывать, быть неполными или отличаться от условий на конкретной улице.", "about.unitsTitle": "Единицы", "about.unitsText": "PM2.5, PM10, NO₂ и CO указаны в микрограммах на кубический метр (мкг/м³). ИКВ — индекс, а не концентрация.", "about.attribution": "Источники данных", "about.attributionText": "Данные CAMS предоставляются через Open-Meteo. Указываются оба источника."
  }
};

const severity = [
  { level: 1, name: { en: "Clear", ru: "Чисто" }, summary: { en: "Air is clear for most people.", ru: "Воздух чистый для большинства людей." }, guidance: { en: "Normal outdoor activities are okay.", ru: "Обычная активность на улице допустима." }, sensitive: { en: "Sensitive groups can follow their usual routine.", ru: "Чувствительные группы могут придерживаться обычного режима." } },
  { level: 2, name: { en: "Reduced clarity", ru: "Снижение ясности" }, summary: { en: "Some people may notice reduced air clarity.", ru: "Некоторые люди могут заметить ухудшение ясности воздуха." }, guidance: { en: "Outdoor activity is generally okay; notice how you feel.", ru: "Активность на улице обычно допустима; следите за самочувствием." }, sensitive: { en: "Sensitive groups may prefer shorter intense activity outdoors.", ru: "Чувствительным группам лучше сократить интенсивную активность на улице." } },
  { level: 3, name: { en: "Unhealthy", ru: "Нездоровый" }, summary: { en: "Health effects are more likely for sensitive people.", ru: "Для чувствительных людей риск влияния на здоровье выше." }, guidance: { en: "Consider reducing long or intense outdoor activity.", ru: "Сократите длительную или интенсивную активность на улице." }, sensitive: { en: "Children, older adults, and people with breathing conditions should reduce exposure.", ru: "Детям, пожилым и людям с заболеваниями дыхания стоит сократить пребывание на улице." } },
  { level: 4, name: { en: "Dangerous", ru: "Опасный" }, summary: { en: "The air may affect more people than usual.", ru: "Воздух может влиять на здоровье большего числа людей." }, guidance: { en: "Keep outdoor activity brief and choose cleaner indoor air.", ru: "Сведите активность на улице к минимуму и выбирайте более чистый воздух в помещении." }, sensitive: { en: "Sensitive groups should avoid prolonged outdoor exertion.", ru: "Чувствительным группам следует избегать длительной нагрузки на улице." } },
  { level: 5, name: { en: "Critical", ru: "Критический" }, summary: { en: "Avoid prolonged outdoor exposure when possible.", ru: "По возможности избегайте длительного пребывания на улице." }, guidance: { en: "Stay indoors when possible and keep windows closed if indoor air is cleaner.", ru: "По возможности оставайтесь в помещении и закрывайте окна, если воздух внутри чище." }, sensitive: { en: "Sensitive groups should avoid outdoor activity and follow local health advice.", ru: "Чувствительным группам следует избегать активности на улице и следовать рекомендациям врачей." } }
];

let currentLanguage = localStorage.getItem("aq-language-v2") || "ru";
let currentTheme = localStorage.getItem("aq-theme") || "light";
let latestData = null;
let historyChartData = null;
let historyChartUnavailable = false;

function applyTheme() { document.documentElement.dataset.theme = currentTheme; document.querySelectorAll("[data-theme-toggle]").forEach((button) => { const dark = currentTheme === "dark"; button.setAttribute("aria-label", currentLanguage === "ru" ? (dark ? "Включить светлую тему" : "Включить тёмную тему") : (dark ? "Use light theme" : "Use dark theme")); }); }

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  applyTheme();
  document.querySelectorAll("[data-i18n]").forEach((element) => { const value = translations[currentLanguage][element.dataset.i18n]; if (value) element.innerHTML = value; });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => { const value = translations[currentLanguage][element.dataset.i18nAriaLabel]; if (value) element.setAttribute("aria-label", value); });
  const page = document.body.dataset.page;
  document.title = translations[currentLanguage][`pageTitle.${page}`];
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = translations[currentLanguage][`pageDescription.${page}`];
  document.querySelectorAll("[data-language]").forEach((button) => { button.textContent = currentLanguage === "en" ? "RU" : "EN"; });
  if (latestData) updateStatus(latestData);
  if (page === "history") renderHistoryCharts();
}

function apiUrl({ startDate, endDate, pastDays, forecastDays = 1 } = {}) {
  const params = new URLSearchParams({ latitude: CITY.latitude, longitude: CITY.longitude, timezone: CITY.timezone, current: "european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone", hourly: "european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone", forecast_days: forecastDays });
  if (pastDays) params.set("past_days", pastDays);
  if (startDate) { params.set("start_date", startDate); params.set("end_date", endDate); params.delete("forecast_days"); }
  return `${API_BASE}?${params.toString()}`;
}

async function fetchAirData(options) { const response = await fetch(apiUrl(options)); if (!response.ok) throw new Error(`Air data request failed: ${response.status}`); return response.json(); }
async function fetchWeather() { const params = new URLSearchParams({ ...CITY, current: "temperature_2m,relative_humidity_2m,wind_speed_10m" }); const response = await fetch(`${WEATHER_BASE}?${params.toString()}`); if (!response.ok) throw new Error("Weather request failed"); return response.json(); }
function supabaseReady() { const config = window.AQ_SUPABASE; return config?.url?.startsWith("https://") && !config.url.includes("YOUR_PROJECT") && config.anonKey && !config.anonKey.includes("YOUR_"); }
async function supabaseRequest(path) { const config = window.AQ_SUPABASE; const response = await fetch(`${config.url}/rest/v1/${path}`, { headers: { apikey: config.anonKey, Authorization: `Bearer ${config.anonKey}` } }); if (!response.ok) throw new Error(`Supabase request failed: ${response.status}`); return response.json(); }
async function fetchStoredLatest() { const rows = await supabaseRequest("air_quality_stats?select=observed_at,air_values,weather_values&order=observed_at.desc&limit=1"); if (!rows.length) throw new Error("No stored air-quality data yet"); return { air: { current: { ...rows[0].air_values, time: rows[0].observed_at } }, weather: { current: rows[0].weather_values } }; }
async function fetchStoredHistory(from) { const rows = await supabaseRequest(`air_quality_stats?select=observed_at,air_values&observed_at=gte.${encodeURIComponent(from)}&order=observed_at.asc`); const hourly = { time: [], european_aqi: [], pm2_5: [], pm10: [] }; rows.forEach((row) => { hourly.time.push(row.observed_at); hourly.european_aqi.push(row.air_values.european_aqi ?? null); hourly.pm2_5.push(row.air_values.pm2_5 ?? null); hourly.pm10.push(row.air_values.pm10 ?? null); }); return { hourly }; }

function currentIndex(data) { return data?.current?.european_aqi ?? null; }
function levelForAqi(aqi) { if (aqi == null) return 0; if (aqi < 20) return 1; if (aqi < 40) return 2; if (aqi < 60) return 3; if (aqi < 80) return 4; return 5; }
function formatNumber(value) { return value == null || Number.isNaN(Number(value)) ? "—" : Math.round(Number(value)); }
function formatTime(value) { if (!value) return "—"; const date = new Date(value); return new Intl.DateTimeFormat(currentLanguage === "ru" ? "ru-RU" : "en-GB", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" }).format(date); }

function updateStatus(data) {
  latestData = data; const aqi = currentIndex(data); const level = levelForAqi(aqi); const info = severity[level - 1]; if (info) document.body.dataset.level = level; const panel = document.querySelector(".status-panel"); if (!panel || !info) return;
  document.body.dataset.level = level; panel.dataset.statusLevel = level; document.querySelector("[data-aqi]").textContent = formatNumber(aqi); document.querySelector("[data-level-number]").textContent = level; document.querySelector("[data-level-name]").textContent = info.name[currentLanguage]; document.querySelector("[data-status-summary]").textContent = info.summary[currentLanguage]; document.querySelector("[data-updated]").textContent = formatTime(data.current?.time); document.querySelector("[data-level-chip]").textContent = `${level} / ${info.name[currentLanguage]}`; document.querySelector("[data-guidance-main]").textContent = info.guidance[currentLanguage]; document.querySelector("[data-guidance-sensitive]").textContent = info.sensitive[currentLanguage]; document.querySelector("[data-status-freshness]").textContent = currentLanguage === "ru" ? "Данные актуальны" : "Live model data";
  ["pm2_5", "pm10", "nitrogen_dioxide", "carbon_monoxide"].forEach((key) => { const target = document.querySelector(`[data-metric="${key}"]`); if (target) target.textContent = formatNumber(data.current?.[key]); });
}

function updateWeather(data) { const current = data.current || {}; const values = { temperature: current.temperature_2m, humidity: current.relative_humidity_2m, wind_speed: current.wind_speed_10m }; Object.entries(values).forEach(([key, value]) => { const target = document.querySelector(`[data-weather="${key}"]`); if (target) target.textContent = formatNumber(value); }); }

function attachAtmosphereInteraction() { const atmosphere = document.querySelector(".atmosphere"); const clear = document.querySelector(".cursor-clear"); if (!atmosphere || !clear) return; let previous = null; let settleTimer; const move = (event) => { if (Number(document.body.dataset.level) < 3) return; const now = performance.now(); const point = { x: event.clientX, y: event.clientY }; const elapsed = Math.max(now - (previous?.time || now), 16); const velocityX = previous ? (point.x - previous.x) / elapsed : 0; const velocityY = previous ? (point.y - previous.y) / elapsed : 0; const intensity = Math.min(Math.hypot(velocityX, velocityY) * 28, 34); const gustX = Math.max(-38, Math.min(38, velocityX * 380)); const gustY = Math.max(-30, Math.min(30, velocityY * 300)); atmosphere.style.setProperty("--gust-x", `${gustX}px`); atmosphere.style.setProperty("--gust-y", `${gustY}px`); atmosphere.style.setProperty("--gust-skew", `${Math.max(-8, Math.min(8, velocityX * 80))}deg`); clear.style.left = `${point.x}px`; clear.style.top = `${point.y}px`; clear.style.opacity = `${Math.max(.25, Math.min(.95, .25 + intensity / 34))}`; previous = { ...point, time: now }; clearTimeout(settleTimer); settleTimer = setTimeout(() => { atmosphere.style.setProperty("--gust-x", "0px"); atmosphere.style.setProperty("--gust-y", "0px"); atmosphere.style.setProperty("--gust-skew", "0deg"); clear.style.opacity = ".01"; }, 180); }; document.addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerdown", move, { passive: true }); document.addEventListener("pointerleave", () => { clear.style.opacity = ".01"; atmosphere.style.setProperty("--gust-x", "0px"); atmosphere.style.setProperty("--gust-y", "0px"); atmosphere.style.setProperty("--gust-skew", "0deg"); }); }

function setupMenu() { const button = document.querySelector(".menu-button"); const nav = document.querySelector(".main-nav"); if (!button || !nav) return; button.addEventListener("click", () => { const open = nav.classList.toggle("open"); button.setAttribute("aria-expanded", open); }); }
function setupLanguage() { document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => { currentLanguage = currentLanguage === "en" ? "ru" : "en"; localStorage.setItem("aq-language-v2", currentLanguage); applyTranslations(); if (document.body.dataset.page === "ranking") initRanking(); })); }
function setupTheme() { document.querySelectorAll(".theme-button").forEach((button) => button.remove()); document.querySelectorAll(".atmosphere").forEach((atmosphere) => { atmosphere.removeAttribute("aria-hidden"); const sun = atmosphere.querySelector(".sun-glow"); if (sun && sun.tagName !== "BUTTON") { const toggle = document.createElement("button"); toggle.className = "sun-glow sun-toggle"; toggle.type = "button"; toggle.dataset.themeToggle = ""; toggle.setAttribute("aria-label", "Use dark theme"); sun.replaceWith(toggle); } }); const sunToggle = document.querySelector(".sun-toggle"); if (sunToggle) document.body.appendChild(sunToggle); applyTheme(); document.querySelectorAll("[data-theme-toggle]").forEach((button) => button.addEventListener("click", () => { currentTheme = currentTheme === "light" ? "dark" : "light"; localStorage.setItem("aq-theme", currentTheme); applyTheme(); })); }

const metricInfo = { pm2_5: { en: ["PM2.5", "Very small particles measured by mass in one cubic metre of air. They are small enough to travel deep into the respiratory system."], ru: ["PM2.5", "Очень мелкие частицы, измеряемые по массе в одном кубическом метре воздуха. Они могут проникать глубоко в дыхательную систему."] }, pm10: { en: ["PM10", "Particles smaller than 10 micrometres, including dust and smoke. The value is measured in micrograms per cubic metre."], ru: ["PM10", "Частицы размером менее 10 микрометров, включая пыль и дым. Значение измеряется в микрограммах на кубический метр."] }, nitrogen_dioxide: { en: ["NO₂", "Nitrogen dioxide is a gas measured in micrograms per cubic metre. It is commonly associated with combustion and traffic."], ru: ["NO₂", "Диоксид азота — газ, который измеряют в микрограммах на кубический метр. Он часто связан со сгоранием топлива и транспортом."] }, carbon_monoxide: { en: ["CO", "Carbon monoxide is a gas measured here in micrograms per cubic metre. It can be produced when fuels burn without enough oxygen."], ru: ["CO", "Окись углерода — газ, который здесь измеряется в микрограммах на кубический метр. Он образуется при неполном сгорании топлива."] } };
function setupDialogs() { const dialog = document.querySelector("[data-dialog]"); if (!dialog) return; document.querySelectorAll("[data-open-info]").forEach((button) => button.addEventListener("click", () => { dialog.dataset.mode = "metrics"; dialog.querySelector("[data-dialog-kicker]").textContent = currentLanguage === "ru" ? "Показания" : "Measurements"; dialog.querySelector("[data-dialog-title]").textContent = currentLanguage === "ru" ? "Как это читать" : "How to read this"; dialog.querySelector("[data-dialog-copy]").textContent = currentLanguage === "ru" ? "Показания показывают количество загрязнителя в воздухе. Чем выше значение, тем больше частиц или газа присутствует." : "Measurements show the amount of a pollutant in the air. Higher values generally mean more particles or gas is present."; dialog.showModal(); })); document.querySelectorAll("[data-metric-info]").forEach((button) => button.addEventListener("click", () => { const info = metricInfo[button.dataset.metricInfo][currentLanguage]; dialog.querySelector("[data-dialog-kicker]").textContent = currentLanguage === "ru" ? "Показание" : "Measurement"; dialog.querySelector("[data-dialog-title]").textContent = info[0]; dialog.querySelector("[data-dialog-copy]").textContent = info[1]; dialog.showModal(); })); document.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close()); }

function dateString(date) { return date.toISOString().slice(0, 10); }
function dateKeyInZone(date, timezone) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: timezone || CITY.timezone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function drawChart(svg, data, metric, days) {
  const values = data.hourly?.[metric] || [], times = data.hourly?.time || [];
  const timezone = data.timezone || CITY.timezone;
  const today = dateKeyInZone(new Date(), timezone);
  const startDate = new Date(`${today}T12:00:00Z`);
  startDate.setUTCDate(startDate.getUTCDate() - (days - 1));
  const cutoff = startDate.toISOString().slice(0, 10);
  let points = values.map((value, index) => ({ value, time: times[index], date: times[index]?.slice(0, 10) }))
    .filter((point) => point.value != null && point.date >= cutoff && point.date <= today);

  if (days === 7) {
    const daily = new Map();
    points.forEach(({ value, date }) => {
      const entry = daily.get(date) || { total: 0, count: 0 };
      entry.total += Number(value); entry.count += 1; daily.set(date, entry);
    });
    points = [...daily.entries()].sort(([a], [b]) => a.localeCompare(b))
      .map(([date, entry]) => ({ date, time: `${date}T12:00:00Z`, value: entry.total / entry.count }));
  } else {
    const every = Math.max(1, Math.floor(points.length / 48));
    points = points.filter((_, index) => index % every === 0);
  }
  if (!points.length) return;

  const width = 900, height = 300, left = 62, right = 18, top = 22, bottom = 48;
  const max = Math.max(...points.map((point) => point.value), 1), min = Math.min(...points.map((point) => point.value), 0), span = max - min || 1;
  const x = (index) => left + (index / Math.max(points.length - 1, 1)) * (width - left - right);
  const y = (value) => top + (1 - (value - min) / span) * (height - top - bottom);
  const line = points.map((point, index) => `${index ? "L" : "M"}${x(index).toFixed(2)},${y(point.value).toFixed(2)}`).join(" ");
  const area = `${line} L${x(points.length - 1)},${height - bottom} L${x(0)},${height - bottom} Z`;
  svg.querySelector(".chart-line").setAttribute("d", line); svg.querySelector(".chart-area").setAttribute("d", area);
  const ticks = [0, .25, .5, .75, 1];
  svg.querySelector(".chart-grid").innerHTML = ticks.map((fraction) => { const value = min + span * fraction, yy = y(value); return `<line x1="${left}" x2="${width - right}" y1="${yy}" y2="${yy}" /><text x="${left - 10}" y="${yy + 4}" text-anchor="end">${Math.round(value)}</text>`; }).join("");
  const labelIndexes = days === 7 ? points.map((_, index) => index) : [...new Set([0, Math.floor((points.length - 1) / 4), Math.floor((points.length - 1) / 2), Math.floor((points.length - 1) * 3 / 4), points.length - 1])];
  const locale = currentLanguage === "ru" ? "ru-RU" : "en-US";
  const dateOptions = days === 7 ? { weekday: "short" } : { month: "short", day: "numeric" };
  const labels = labelIndexes.map((index) => {
    const date = new Date(`${points[index].date}T12:00:00Z`);
    const label = new Intl.DateTimeFormat(locale, { ...dateOptions, timeZone: "UTC" }).format(date);
    return `<text x="${x(index)}" y="${height - 20}" text-anchor="${index === 0 ? "start" : index === points.length - 1 ? "end" : "middle"}">${label}</text>`;
  }).join("");
  const axisTitles = `<text class="axis-title" x="${(left + width - right) / 2}" y="${height - 2}" text-anchor="middle">${translations[currentLanguage]["history.axisX"]}</text><text class="axis-title" transform="translate(14 ${(top + height - bottom) / 2}) rotate(-90)" text-anchor="middle">${translations[currentLanguage]["history.axisY"]} (${metric === "european_aqi" ? "AQI" : "μg/m³"})</text>`;
  svg.querySelector(".chart-labels").innerHTML = labels + axisTitles;
}

function renderHistoryCharts() {
  const statusText = translations[currentLanguage][historyChartUnavailable ? "history.errorStatus" : historyChartData ? "history.dataStatus" : "history.loadingStatus"];
  document.querySelectorAll("[data-chart-status]").forEach((node) => { node.textContent = statusText; });
  if (!historyChartData) return;
  const metric = document.querySelector("[data-chart-metric]")?.value || "european_aqi";
  document.querySelectorAll("[data-chart]").forEach((svg) => drawChart(svg, historyChartData, metric, svg.dataset.chart === "week" ? 7 : 30));
}

async function initHistory() {
  const now = new Date(), monthStart = new Date(now), yearStart = new Date(now.getFullYear(), 0, 1);
  monthStart.setDate(now.getDate() - 30);
  const monthOptions = { startDate: dateString(monthStart), endDate: dateString(now), forecastDays: 1 };
  const yearOptions = { startDate: dateString(yearStart), endDate: dateString(now), forecastDays: 1 };
  try {
    let monthData, yearData;
    if (supabaseReady()) {
      try {
        [monthData, yearData] = await Promise.all([fetchStoredHistory(monthStart.toISOString()), fetchStoredHistory(yearStart.toISOString())]);
        if (monthData.hourly.time.length < 360 || yearData.hourly.time.length < Math.min(24, Math.floor((now - yearStart) / 3600000 / 2))) throw new Error("Stored history is still accumulating");
      } catch { [monthData, yearData] = await Promise.all([fetchAirData(monthOptions), fetchAirData(yearOptions)]); }
    } else { [monthData, yearData] = await Promise.all([fetchAirData(monthOptions), fetchAirData(yearOptions)]); }
    historyChartData = monthData; historyChartUnavailable = false; renderHistoryCharts();
    const values = yearData.hourly?.european_aqi?.filter((value) => value != null) || [];
    const avg = values.length ? values.reduce((total, value) => total + value, 0) / values.length : null;
    const target = document.querySelector("[data-year-average]"); if (target) target.textContent = formatNumber(avg);
    document.querySelector("[data-chart-metric]")?.addEventListener("change", renderHistoryCharts);
  } catch {
    historyChartUnavailable = true; renderHistoryCharts();
  }
}

const rankingCities = [
  { city: { en: "Bishkek", ru: "Бишкек" }, country: { en: "Kyrgyzstan", ru: "Кыргызстан" }, lat: 42.8746, lon: 74.5698 },
  { city: { en: "Delhi", ru: "Дели" }, country: { en: "India", ru: "Индия" }, lat: 28.6139, lon: 77.2090 },
  { city: { en: "Dhaka", ru: "Дакка" }, country: { en: "Bangladesh", ru: "Бангладеш" }, lat: 23.8103, lon: 90.4125 },
  { city: { en: "Islamabad", ru: "Исламабад" }, country: { en: "Pakistan", ru: "Пакистан" }, lat: 33.6844, lon: 73.0479 },
  { city: { en: "Tashkent", ru: "Ташкент" }, country: { en: "Uzbekistan", ru: "Узбекистан" }, lat: 41.2995, lon: 69.2401 },
  { city: { en: "Dushanbe", ru: "Душанбе" }, country: { en: "Tajikistan", ru: "Таджикистан" }, lat: 38.5598, lon: 68.7870 },
  { city: { en: "Beijing", ru: "Пекин" }, country: { en: "China", ru: "Китай" }, lat: 39.9042, lon: 116.4074 },
  { city: { en: "Ulaanbaatar", ru: "Улан-Батор" }, country: { en: "Mongolia", ru: "Монголия" }, lat: 47.9212, lon: 106.9186 },
  { city: { en: "Seoul", ru: "Сеул" }, country: { en: "South Korea", ru: "Южная Корея" }, lat: 37.5665, lon: 126.9780 },
  { city: { en: "Tokyo", ru: "Токио" }, country: { en: "Japan", ru: "Япония" }, lat: 35.6762, lon: 139.6503 },
  { city: { en: "Bangkok", ru: "Бангкок" }, country: { en: "Thailand", ru: "Таиланд" }, lat: 13.7563, lon: 100.5018 },
  { city: { en: "Jakarta", ru: "Джакарта" }, country: { en: "Indonesia", ru: "Индонезия" }, lat: -6.2088, lon: 106.8456 },
  { city: { en: "Tehran", ru: "Тегеран" }, country: { en: "Iran", ru: "Иран" }, lat: 35.6892, lon: 51.3890 },
  { city: { en: "Cairo", ru: "Каир" }, country: { en: "Egypt", ru: "Египет" }, lat: 30.0444, lon: 31.2357 },
  { city: { en: "London", ru: "Лондон" }, country: { en: "United Kingdom", ru: "Великобритания" }, lat: 51.5072, lon: -0.1276 },
  { city: { en: "Paris", ru: "Париж" }, country: { en: "France", ru: "Франция" }, lat: 48.8566, lon: 2.3522 },
  { city: { en: "Berlin", ru: "Берлин" }, country: { en: "Germany", ru: "Германия" }, lat: 52.5200, lon: 13.4050 },
  { city: { en: "Washington, D.C.", ru: "Вашингтон" }, country: { en: "United States", ru: "США" }, lat: 38.9072, lon: -77.0369 },
  { city: { en: "Canberra", ru: "Канберра" }, country: { en: "Australia", ru: "Австралия" }, lat: -35.2809, lon: 149.1300 }
];

async function initRanking() {
  const rows = document.querySelector("[data-ranking-rows]"), status = document.querySelector("[data-ranking-status]");
  if (!rows || !status) return;
  try {
    const params = new URLSearchParams({
      latitude: rankingCities.map((city) => city.lat).join(","),
      longitude: rankingCities.map((city) => city.lon).join(","),
      current: "us_aqi,pm2_5", domains: "cams_global", timezone: "auto"
    });
    const response = await fetch(`${API_BASE}?${params}`);
    if (!response.ok) throw new Error("Ranking data request failed");
    const payload = await response.json(), reports = Array.isArray(payload) ? payload : [payload];
    const ranked = reports.map((report, index) => ({ city: rankingCities[index], aqi: report.current?.us_aqi, pm25: report.current?.pm2_5, time: report.current?.time }))
      .filter((item) => Number.isFinite(item.aqi))
      .sort((a, b) => b.aqi - a.aqi);
    if (!ranked.length) throw new Error("No ranking values available");
    rows.innerHTML = ranked.map((item, index) => `<tr${item.city.city.en === "Bishkek" ? ' class="ranking-bishkek"' : ""}><td>${index + 1}</td><td>${item.city.city[currentLanguage]}</td><td>${item.city.country[currentLanguage]}</td><td><strong>${Math.round(item.aqi)}</strong></td><td>${Number.isFinite(item.pm25) ? formatNumber(item.pm25) : "—"}</td></tr>`).join("");
    status.textContent = currentLanguage === "ru" ? `Получено ${new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(new Date())}` : `Retrieved ${new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date())}`;
  } catch (error) {
    status.textContent = translations[currentLanguage]["ranking.error"];
    rows.innerHTML = `<tr><td colspan="5">${translations[currentLanguage]["ranking.error"]}</td></tr>`;
    console.error(error);
  }
}

async function refreshCurrent() { try { let result = null; if (supabaseReady()) { try { result = await fetchStoredLatest(); } catch { /* The scheduled collector may not have stored its first reading yet. */ } } const air = result ? result.air : await fetchAirData({ pastDays: 1 }); updateStatus(air); if (document.body.dataset.page === "home") { const weather = result ? result.weather : await fetchWeather(); updateWeather(weather); } } catch (error) { const freshness = document.querySelector("[data-status-freshness]"); if (freshness) freshness.textContent = currentLanguage === "ru" ? "Данные недоступны" : "Data unavailable"; const summary = document.querySelector("[data-status-summary]"); if (summary) summary.textContent = currentLanguage === "ru" ? "Не удалось загрузить актуальное измерение." : "The latest reading could not be loaded."; console.error(error); } }
async function init() { applyTheme(); applyTranslations(); setupMenu(); setupLanguage(); setupTheme(); setupDialogs(); attachAtmosphereInteraction(); if (document.body.dataset.page === "history") initHistory(); if (document.body.dataset.page === "ranking") { initRanking(); return; } await refreshCurrent(); window.setInterval(refreshCurrent, 15 * 60 * 1000); }

document.addEventListener("DOMContentLoaded", init);

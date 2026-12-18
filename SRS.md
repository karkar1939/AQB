# Software Requirements Specification

## Product

**Working title:** Air Quality Bishkek

**Version:** 0.1

**Status:** Product and design definition before implementation

## 1. Purpose

Air Quality Bishkek is a bilingual public-information website for residents of Bishkek and its surrounding agglomeration. It helps people answer three questions quickly:

1. What is the air quality right now?
2. How dangerous is it for me and my family?
3. Why is it changing, and what should I do?

The website must explain air-quality measurements in plain language and make the current risk understandable without requiring users to interpret dense charts or long technical text.

## 2. Users

### Primary users

- Bishkek residents checking conditions before going outside.
- Parents, older adults, people with asthma or other respiratory conditions.
- People deciding whether to exercise outdoors, ventilate their home, or reduce exposure.

### Secondary users

- Residents of the Bishkek agglomeration.
- Journalists, students, and researchers who need a readable historical overview.

## 3. Scope

### In scope for the first release

- Current air-quality status for Bishkek and the agglomeration.
- Live measurements from a real, documented data source.
- A simple five-level visual risk system.
- Explanation of AQI and pollutant units.
- Pollutant readings for PM2.5, PM10, NO₂, CO, and other available measurements.
- Temperature, humidity, wind, and other available environmental context.
- Seven-day and one-month charts with time on the x-axis and air-quality values on the y-axis.
- Year-to-date summary.
- Concise health recommendations.
- A separate educational page explaining pollution sources and local context.
- Russian and English language switching.
- Responsive desktop and mobile layouts.
- Data source, update time, methodology, and limitations.

### Out of scope for the first release

- User accounts.
- Social feeds or comments.
- Medical diagnosis or individualized medical advice.
- Air-quality forecasts unless the chosen data source provides a reliable forecast.
- Invented, manually typed, or unlabeled sample measurements.
- A native mobile application.

## 4. Product principles

- **Truth first:** every displayed measurement must come from a real source and include its retrieval time or status.
- **Explain, do not overwhelm:** every technical measurement must have a short plain-language explanation.
- **Risk before detail:** the first screen should communicate current severity before showing secondary statistics.
- **Low text density:** use concise labels, progressive disclosure, and visual explanations.
- **No decorative slogans:** interface text should provide information or enable an action.
- **Accessible by default:** color must not be the only way to understand risk.
- **Transparent uncertainty:** unavailable, delayed, or incomplete data must be shown as unavailable rather than replaced with a value.

## 5. Information architecture

### Main page: Current air quality

The main page is the default landing page and contains:

- Current location scope: Bishkek and agglomeration.
- Current five-level air-quality state.
- Plain-language risk label.
- Last updated time and data freshness state.
- Current AQI, if available from the selected source.
- A live comparison of selected world capital cities using one AQI standard and a clearly linked source; state that model estimates may differ from station measurements.
- Current pollutant readings, including units.
- Compact explanation of what the values mean.
- Current health guidance.
- Links to historical charts and the education page.

### History page

- Seven-day chart.
- One-month chart.
- Year-to-date summary.
- Metric selector where the source supports multiple pollutants.
- Clear time range and unit labels.
- Notes for missing or estimated data.

### Why pollution changes page

Separate educational page containing:

- Main local and regional pollution sources, only when supported by reliable sources.
- Seasonal and weather-related factors.
- Explanation of inversion and stagnant air in accessible language.
- How traffic, heating, dust, and wind can affect readings.
- Links to evidence and source material.

### About and methodology

- Data provider or providers.
- Pollutant definitions and units.
- AQI methodology and conversion rules.
- Monitoring locations and geographic limitations.
- Update frequency.
- Known gaps, delays, and caveats.

## 6. Air-quality severity model

The interface uses five visual states. The exact numerical thresholds must be configured from the selected authoritative AQI standard and must not be invented in the frontend.

| Level | Internal meaning | User-facing meaning | Visual behavior |
|---|---|---|---|
| 1 | Clear | Clear | Clear-sky background with minimal haze |
| 2 | Unclear | Reduced clarity | Light haze and muted sky |
| 3 | Unhealthy | Health risk begins | Noticeable smog; cursor interaction can clear a local area |
| 4 | Dangerous | High health risk | Dense smog; stronger warning treatment; cursor interaction remains available |
| 5 | Critical | Critical conditions | Near-opaque smog with a restrained red edge-light effect |

The UI must not rely on color alone. Each level must also have a text label, an accessible status indicator, and a recognizable change in smog density or motion.

## 7. Signature background interaction

The main page uses a responsive atmospheric background representing the current severity.

### Requirements

- Smog density changes according to the current severity level.
- The background must remain readable behind the content.
- At levels 1–2, the background is mostly clear and calm.
- At levels 3–5, the background contains animated smog layers.
- At levels 3–5, pointer movement over the background creates a temporary local clearing around the cursor.
- When the pointer stops or leaves, the smog gradually returns.
- The clearing effect must be subtle enough not to obscure content or imply that a user can physically improve citywide air quality.
- Touch devices must receive an equivalent interaction or a calm fallback, such as a short-lived touch clearing effect.
- Respect `prefers-reduced-motion`; provide a static smog state with no continuous animation when requested.
- The interaction must not cause excessive CPU/GPU usage on mobile devices.
- The effect must not interfere with scrolling, text selection, keyboard navigation, or screen readers.

### Visual direction

The design should be minimal, calm, and immediately understandable. The atmosphere should carry the visual identity; the interface should not use decorative slogans, excessive badges, dense dashboards, or game-like rewards. The level-5 red edge-light should be restrained and used only as a condition signal, not as visual drama.

## 8. Data requirements

### Source requirements

Before implementation, the project must select and document at least one real data provider that:

- Covers Bishkek or the agglomeration.
- Provides current measurements through a stable API or documented feed.
- Allows the intended use under its license or terms.
- Identifies timestamps, units, station or region, and data quality where possible.
- Provides enough history for seven-day, one-month, and year summaries, or a permitted storage strategy must be designed.

### Data handling

- Store or cache data only within the provider’s terms.
- Display the source and update time near the current reading or in an immediately accessible details area.
- Distinguish live, delayed, stale, unavailable, and incomplete states.
- Never silently substitute a different metric or unit.
- Normalize units only when the conversion is documented and traceable.
- Keep raw provider values separate from presentation values.
- Handle API errors, rate limits, timeouts, malformed responses, and missing stations.

### Required measurement explanations

Each displayed metric must include:

- Full name.
- Abbreviation, if used.
- Unit.
- What it measures.
- Why it matters to people.
- A short interpretation appropriate to the current value when a scientifically valid interpretation is available.

## 9. Functional requirements

### FR-01 Current status

The system shall show the latest available air-quality status for Bishkek and the agglomeration.

### FR-02 Freshness

The system shall show when the data was last updated and identify stale or unavailable data.

### FR-03 Severity

The system shall map current data to one of five configured severity levels using documented thresholds.

### FR-04 Pollutants

The system shall show all supported measurements from the selected source, including available pollutant, weather, and AQI values.

### FR-05 Plain-language interpretation

The system shall explain each displayed unit and provide a concise human-readable interpretation.

### FR-06 Health guidance

The system shall show short, actionable guidance appropriate to the current level, including guidance relevant to sensitive groups.

### FR-07 History

The system shall provide seven-day and one-month charts and a year-to-date summary when sufficient historical data exists.

### FR-08 Education

The system shall provide a separate page explaining supported causes and context for changing pollution levels.

### FR-09 Language

The system shall provide Russian and English translations for navigation, labels, guidance, errors, methodology, and educational content.

### FR-10 Responsive behavior

The system shall work on current mobile, tablet, and desktop viewport sizes.

### FR-11 Accessibility

The system shall support keyboard navigation, visible focus states, semantic structure, readable contrast, reduced motion, and non-color status communication.

### FR-12 Failure states

The system shall show useful states for loading, no data, stale data, partial data, API failure, and unsupported location coverage.

## 10. Non-functional requirements

- The first viewport must communicate current severity without requiring scrolling.
- Core content should remain usable on a slow mobile connection.
- Animation must degrade gracefully on low-power devices.
- The site should not expose API secrets in browser code.
- Data-fetching logic must be separated from presentation logic.
- The initial implementation must use separate `index.html`, `styles.css`, and `script.js` files unless a later decision explicitly changes the architecture.
- Code should be organized so a real API adapter can replace a development adapter without rewriting the UI.
- All externally sourced claims and educational content must have source references.

## 11. Design specification before implementation

### Design mode

Operate / Read: this is a public information tool that people use quickly and repeatedly.

### Visual direction

Minimal atmospheric information design. Use a calm, spacious layout with one dominant current-status reading, a restrained neutral interface layer, and a living smog field behind it. The background is the memorable device; charts and statistics remain simple and legible.

### Layout principles

- One clear primary status area.
- Strong visual hierarchy: severity, freshness, action, detail.
- Few cards; use grouping and whitespace instead of a wall of panels.
- Charts should use direct labels, clear ranges, and simple annotations.
- Keep explanatory text short and expandable.
- Use navigation that makes Current, History, Why pollution changes, and About easy to reach.

### Typography and color

- Use a highly legible sans-serif system or open font.
- Use large numerals only for current status and key measurements.
- Use color as an atmospheric and semantic layer, paired with labels and patterns.
- Avoid neon dashboards, excessive gradients, fake precision, and decorative badges.

### Interaction tone

The smog-clearing cursor effect should feel like a temporary window of clarity, not a game mechanic. It must communicate the air-quality condition without adding text or distracting from the data.

## 12. Acceptance criteria

The first release is acceptable when:

- A visitor can identify the current air-quality level and whether it is safe to go outside within a few seconds.
- Every visible live value has a unit and a clear source/freshness path.
- No air-quality value is fabricated or presented as live without a real source.
- A visitor can understand PM2.5, PM10, NO₂, and CO at a basic level without leaving the site.
- The main page includes current guidance for the general population and sensitive groups.
- Seven-day, one-month, and year-to-date views are available when data supports them.
- The Russian and English versions are functionally equivalent.
- Levels 1–5 produce visibly distinct but restrained atmospheric states.
- Pointer or touch clearing works at levels 3–5 and respects reduced-motion preferences.
- Loading, stale, unavailable, and error states are understandable.
- The site remains usable with keyboard navigation and without color perception.
- HTML, CSS, and JavaScript remain separated in the initial implementation.

## 13. Open decisions before coding

1. Which real air-quality data provider will be used? **Initial implementation: Open-Meteo Air Quality API using CAMS model data.**
2. Which AQI standard and threshold table will define the five levels? **Initial implementation: European AQI bands returned by Open-Meteo, grouped into five visual levels.**
3. Does the provider cover the agglomeration as a regional value, or will several stations be combined?
4. Is historical data available directly, or must the project legally and technically store observations?
5. Which authoritative sources will support the health guidance and education page?
6. What site name and domain identity should be used?

### Initial implementation decisions

The first frontend build uses Open-Meteo's Air Quality API because it provides current and hourly historical air-quality variables, European AQI values, pollutant units, and a timezone-aware response without exposing an API key in the browser. Its model output represents an approximately 11 km grid cell, so the interface labels the reading as regional model information rather than a street-level station measurement.

## 14. Planned implementation structure

The first frontend prototype will use:

```text
index.html       Main current-air-quality page
history.html     Historical charts and summaries
why.html         Pollution causes and local context
about.html       Sources, methodology, and limitations
styles.css       Shared layout, theme, responsive rules, and smog visuals
script.js        Data loading, language switching, state mapping, and interaction
```

The implementation must start only after the data source, AQI standard, and first visual direction are approved.

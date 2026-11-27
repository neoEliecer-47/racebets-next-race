# RaceBets – Next Race Widget

[![CI](https://github.com/neoEliecer-47/racebets-next-race/actions/workflows/ci.yml/badge.svg)](https://github.com/neoEliecer-47/racebets-next-race/actions/workflows/ci.yml)

**Live demo:** https://racebets-next-race.netlify.app/

A Vue 3 + TypeScript implementation of the RaceBets **Next Race** widget and a separate **Race Type Filter**.

![Next Race widget](docs/screenshot.png)

## Tech stack

- Vue 3 (`<script setup>`) + TypeScript
- Vite
- Pinia (shared state between the filter and the widget)
- Tailwind CSS v4
- Vitest + Vue Test Utils

## Getting started

Requires **Node 22.15+** (see `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:5173
npm run test:unit    # unit and component tests
npm run build        # type-check + production build
npm run lint
```

## Features

- **Race Type Filter**: Gallop, Jumping and Trot are active by default; Dogs is off (per spec).
- **Next Race widget**: shows the race with the **highest purse** among the active race types. GBP purses are converted to EUR with a predefined rate before comparing.
- **Countdown** to the post time, updated every second ("6min", "1h 30min", "Started").
- **Top 3 runners** with silks and odds. Runners without a silk start the row with their name, with no empty space (see Redcliffe: select Trot only).
- **Bet buttons** link to `http://www.racebets.com/bet/{id_race}`.
- **Data** is loaded from `/next_races.json` when the widget initialises.
- **Loading, error and empty states** (e.g. only Dogs selected).
- **Accessibility**: semantic markup, screen-reader announcements when the race changes (the ticking countdown is deliberately left out), descriptive labels on bet buttons, visible keyboard focus, full country names as flag alt text.
- **No layout shift**: the widget reserves its height, so loading and empty states don't move the page; images have explicit dimensions.
- **Unknown countries**: if updated data brings a country without a flag image, the flag is hidden instead of showing a broken image.

## Updating the data at any time

The widget is prepared to receive updated JSON at any time through a public hook:

```js
window.updateNextRaces(json)
```

Try it in the browser console. The widget switches instantly, with a live 10-minute countdown:

```js
updateNextRaces({ status: 'success', data: { races: [{ id_race: 1, event: { title: 'Test Park', country: 'GB' }, race_type: 'G', post_time: Date.now() / 1000 + 600, num_runners: 5, distance: 1200, purse: { amount: 99999, currency: 'EUR' }, runners: [{ id_runner: 1, name: 'Test Runner', odds: 1.5, silk: '' }] }] } })
```

To go back to the provided data:

```js
fetch('/next_races.json').then((r) => r.json()).then(updateNextRaces)
```

Both the initial load and this hook go through the same store action (`setRaces`), so in production the data could come from polling or a WebSocket without changing the widget.

## Which race should show?

With the provided JSON (rate: 1 GBP = 1.15 EUR):

| Active filters | Race shown | Purse |
| --- | --- | --- |
| Gallop, Jumping, Trot (default) | Belmont | 20,000 EUR |
| Jumping, Trot | Worcester | 3,800 GBP (≈ 4,370 EUR) |
| Trot | Redcliffe | 250 GBP |
| Dogs | Empty state | No Dogs races in the data |

## Reading guide

If you have five minutes, read these in order:

1. `src/utils/selectNextRace.ts`: the core rule (filter by type, convert to EUR, pick the highest purse)
2. `src/stores/races.ts`: single source of truth; `nextRace` is a computed and `setRaces` is the only way data enters
3. `src/components/NextRaceBox.vue`: the widget
4. `src/main.ts`: the `window.updateNextRaces` hook

## Project structure

```
src/
  main.ts                     App setup and window.updateNextRaces hook
  types/race.ts               Types matching the JSON
  utils/selectNextRace.ts     Selection logic and currency conversion
  stores/races.ts             Pinia store: races, active filters, selected race
  composables/useCountdown.ts Countdown label with its own timer
  components/
    RaceTypeFilter.vue        Checkbox filter
    NextRaceBox.vue           The widget
    RunnerRow.vue             One runner row
  constants.ts                Labels, runner cap, bet URL
  **/__tests__/               Unit and component tests
public/
  next_races.json             Provided data
  images/                     Flags, race type icons and silks from racebets.com
docs/                         README screenshot
.github/workflows/ci.yml      Lint, tests and build on every push
```

## Tests

- **Selection logic**: highest purse, inactive types ignored, GBP→EUR conversion, tie-breaking, no match
- **Countdown formatting**: minutes, hours, "Started"
- **Filter**: default selection, toggling updates the store
- **Widget**: loads the JSON on init, shows the right race, bet link, no silk image when missing, updates on new data, max 3 runners, empty and error states

## Decisions and trade-offs

- **Plain Vue + Vite instead of Nuxt**: this is a client-side widget; SSR and routing aren't needed.
- **Pinia**: the filter and the widget are separate components on the page that share state.
- **Pure selection function**: the core rule has no Vue dependency, so it is simple to read and test.
- **Exchange rates as a constant map** (`EUR_RATES`): explicit per currency and easy to extend. In production this would come from an API.
- **Equal purses**: the first race in the data wins.
- **Runner cap**: at most 3 runners are shown, even if updated data contains more.
- **Bet URL as a constant**: fixed by the spec. In production it could move to an environment variable to serve different brands or environments.
- **Floating point**: converted purses are only used for comparison, never displayed. Real money handling would use integer cents or a decimal library.

## Notes on the brief

- **IE10+** is not supported: Vue 3 relies on `Proxy`, which IE cannot provide, and Tailwind v4 targets modern browsers. IE reached end of life in 2022; supporting it would require Vue 2, which is also end of life. Tested in Chrome and Firefox.
- **JSON shape**: the brief describes races grouped by type, but the provided file has a flat `data.races` array. The code follows the actual data.
- **Post times** in the data are in the past, so the countdown shows "Started". Use the console hook above to see a live countdown.
- **Bet links** follow the specified format; the sample race IDs don't exist on the live site, so racebets.com shows its 404 page.
- **Assets** (flags, race type icons, silks) were copied from racebets.com, as requested.

## With more time

- Validate incoming JSON at runtime (e.g. Zod)
- Retry button on the error state
- Live updates via polling or WebSocket calling `setRaces`
- Live exchange rate instead of a constant
- Stop the countdown timer once the race has started
- Show "2h" instead of "2h 0min" for whole hours
- Fallback flag for unknown countries (avoids the 404 request)
- Visual regression tests against the original design
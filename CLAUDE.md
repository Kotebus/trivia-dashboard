# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server
npm run build      # Type-check + production build (tsc -b && vite build)
npm run lint       # Run ESLint
npm run preview    # Preview production build locally
npm run deploy     # Build and deploy to GitHub Pages (gh-pages -d dist)
```

No test runner is configured (jest is a devDependency but no test scripts or test files exist yet).

## Architecture

The app is a React + Vite + TypeScript dashboard visualizing trivia data from the [Open Trivia Database API](https://opentdb.com/).

### Data flow

1. `App.tsx` wraps everything in `SWRConfig` with retry/refresh settings from `ApiConfig.ts`
2. `Dashboard.tsx` fetches data via SWR using `fetchQuestions` (defaults to `TriviaApi.ts`), then passes cleaned/aggregated data down
3. Raw API data (`category` + `difficulty`) maps to the generic `DataItem` type (`mainSlice` / `detailedSlice`) — this abstraction allows the dashboard to visualize any two-field data, not just trivia
4. `getHtmlDecodedMainSliceData` (utils.ts) decodes HTML entities from category names before display
5. `getDataWithCounts` (utils.ts) aggregates `DataItem[]` into `ChartDataItem[]` (`{name, amount}`) for charts

### Key types

- `DataItem` — `{ mainSlice: string, detailedSlice: Difficulty | string }` — the normalized input data shape
- `ChartDataItem` — `{ name: string, amount: number }` — the shape consumed by all chart components
- `DataItemFieldSelectorType` — selector function `(item: DataItem) => field` — define these **outside** components to avoid unnecessary re-renders

### Component tree

```
App
└── Dashboard          ← SWR data fetching, data transformation
    └── DashboardWithFiltration  ← selected-slice state, error/empty states
        ├── MainChart             ← BarChart by mainSlice
        ├── MainSliceSelection    ← dropdown to pick a slice
        └── DetailsBySliceChart   ← PieChart by detailedSlice for selected slice
```

### Dual entry points

- `src/main.tsx` — standalone app entry (mounts to `#root`)
- `src/entry-library.tsx` — library entry exporting `App`, `AppProps`, and `createTriviaDashboard` for embedding in other React apps or non-React hosts

### Configuration

`AppConfig.ts` / `defaultAppConfig` controls header text, fetch amount (default 300), sort direction, and "all categories" label. Pass overrides via `App`'s `appConfig` prop.

`ApiConfig.ts` controls the API endpoint and SWR retry behavior. Override SWR behavior per-instance via `App`'s `swrConfigOverrides` prop.

The Vite `base` is set to `/trivia-dashboard` for GitHub Pages deployment.

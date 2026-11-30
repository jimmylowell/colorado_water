# Colorado Water — where it sits, where it combines

An interactive map of Colorado's reservoirs and rivers for drought awareness:
where the water sits, where it comes from, and how a dry year draws it
down. Reservoirs are drawn as glasses of water (fill level = storage, filled by
area), rivers as source-colored ribbons, and the
transmountain tunnels that move West Slope water to the Front Range as dashed
crossings of the Continental Divide.

The site is graphs and maps, with captions and no story
([docs/design.md](docs/design.md)). Provider and basin data is `TAPS` (+ `hb`
home basin) and `BASININFO` in `js/data.js`. A shareable `/#80302` opens that
ZIP's reservoirs and basin maps on Today.

Navigable map state lives in the URL hash (`#r=<reservoir>`, `#n=<gage/node>`,
`#zip=<zip>`, `#view=flow`, `#basin=<id>`), so the browser Back button walks
selections and every view is a shareable link. Map deep-links opened on the
root forward to `map.html`.

**Pages**

- `index.html` — Today: the seven basins from the day's readings, snow so
  far, Lake Powell, Blue Mesa, and by ZIP your reservoirs with their basin
  maps and step-down diagrams (`js/basinmap.js`)
- `graphs.html` — the snowpack through the year and by decade, Lake Powell
  every September since 1963, each basin's snow and storage through water
  year 2026 (`js/history.js`)
- `map.html` — the detailed statewide map and flow-and-mixing diagram
- `water-year-2026.html` — the same map at each month's end of water year
  2026, with play and a slider
- `data.html` — the full dataset as downloadable CSVs, with sources
- `about.html` — how to read the glasses, and the methods
- `how-it-works.html`, `long-view.html`, `reports.html`,
  `check-in-2026-autumn.html`, `timeline.html` — old addresses that forward

## How data flows

`js/data.js` is the canonical dataset — a dated snapshot (22 Jul 2026) of 52
reservoirs, basin history, rivers, and the flow graph. The site renders
entirely from it, so everything works offline or from a saved file.

Fresher numbers are baked into the repo **once a day** by a scheduled GitHub
Action (`.github/workflows/refresh-data.yml` → `scripts/fetch_live.py`), so
visitors read two small same-origin files and no browser ever queries the
government APIs:

- **`data/live.json`** (~2 KB) — latest storage for the reservoirs with a
  `dwr` station code (14-day staleness cutoff, plausibility-checked) from
  Colorado DWR's CDSS telemetry, latest streamflow at 18 gages (16 from USGS
  NWIS instantaneous values; the two DWR-operated gages, the South Platte at
  Denver and the Poudre at the canyon mouth, from CDSS `DISCHRG` telemetry
  because NWIS publishes no discharge for them; `gage_src` says which), and
  each reservoir's past-week drawdown rate in cfs
- **`data/hydro.json`** (~90 KB) — a trailing year of daily values per station
  (CDSS `telemetrytimeseriesday` / USGS `nwis/dv`) behind the in-sheet
  hydrographs

Both files carry their own `attribution` and `units` blocks, and the daily
commits double as an archive of what the site showed each day. The untouched
agency responses behind `live.json` are saved verbatim to `data/raw/` (see its
README) before any cleaning, so every baked number can be audited against
exactly what USGS/CDSS returned that morning. `js/live.js`
overlays `live.json` on load; offline or on `file://` the fetch fails quietly
and the dated snapshot stands.

The CSVs in `data/` are generated from the snapshot:

```sh
python3 scripts/make_csvs.py    # uses node if present, else macOS JavaScriptCore
python3 scripts/fetch_live.py   # today's readings → data/live.json + data/hydro.json
```

`data.html` also offers a client-side "current values" CSV export that folds in
the daily readings.

## Local development

No build step. Serve the directory and open it:

```sh
python3 -m http.server 8000
```

(Opening `index.html` directly as a file also works — live fetches that the
browser blocks simply fall back to the snapshot.)

## Smoke tests

The site has no build step, but it has tests. `package.json` is
dev-tooling only (jsdom) — nothing under `js/` ever imports from
`node_modules`.

```sh
npm install        # once
npm run smoke      # both suites
```

- `scripts/smoke_data.mjs` — zero-dependency: evaluates the baked data and
  every string-rendered chart (basin maps, step-downs, shared-core marks)
  and asserts the invariants they depend on: band shapes, the
  supply-only capacity identity, no `NaN`/`undefined` in any SVG,
  finite viewBoxes, aria-labels present.
- `scripts/smoke_dom.mjs` — loads `index.html` for real in jsdom with
  network stubbed off, drives the ZIP flow, and checks every rendered
  chart plus the keyboard crosshair/tooltip layer.

### Manual verification checklist

After chart changes, also eyeball the real thing:

1. `python3 -m http.server 8000` **and** open `index.html` from `file://` —
   both must render Act 1 with a clean console.
2. `#livestat` reports either live counts or the snapshot fallback.
3. Select a basin on the seven-basin map, hit a live refresh — the
   selection must survive.
4. ZIP 80302: both basin maps, both step-downs, the two-panel
   snow/storage chart, reservoir rows.
5. DevTools responsive mode + touch emulation: drag across the snowpack,
   Powell, panel and hydrograph charts — tooltip follows, leaves cleanly.
6. Keyboard: Tab to each chart, arrow through it, Escape dismisses.
7. Lighthouse: no render-blocking script on index.html.

## Updating the snapshot

Edit the values in `js/data.js` (each reservoir row carries its source and
as-of date), then regenerate the CSVs with the script above and commit both.

## Deploying

The site is static; any host works. For GitHub Pages: push, then Settings →
Pages → deploy from `main`, root. `.nojekyll` is included so the `js/` and
`data/` directories are served as-is.

## Sources & license

Data collated from public sources: USGS NWIS, Colorado DWR (CDSS), USBR,
Denver Water, Northern Water, and NRCS Water Supply Outlook reports. This is an
educational project, not operational data — verify against primary sources
before relying on any number.

Code: MIT. Data files: public-domain source material; attribution appreciated.

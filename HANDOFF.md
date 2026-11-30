# Handoff

- **State, graphs and maps only** — The site holds graphs and maps with
  their captions, and no story or report: Today (`index.html`), Graphs
  (`graphs.html`), Map (`map.html`), 2026 by month (`water-year-2026.html`),
  Data and About. The design is [docs/design.md](docs/design.md). On branch
  `reckon/graphs-and-maps`, not merged and not live: the owner looks at the
  preview first. `npm run smoke` is green on it.
- **State, what moved** — The four charts (snowpack through the year,
  snowpack by decade, Lake Powell every September, each basin's snow and
  storage through water year 2026) are on Graphs, each with a caption and
  its table. The ZIP's basin maps and step-down diagrams, which were on How
  it works, open under the ZIP's reservoirs on Today. The month-by-month
  player has `water-year-2026.html` to itself. `how-it-works.html`,
  `long-view.html`, `reports.html` and `check-in-2026-autumn.html` only
  forward (to Today, Graphs, Today, Today).
- **State, what is gone** — Every bullet list of the 2026 report (snow,
  streamflow, storage by basin, Lake Powell, method), the long view's
  bullets, the How it works explainer (snow, reservoirs, basins,
  megadrought), the ZIP trace's words (the provider's line, prior
  appropriation, the note on the words, the tunnels list, what you can do),
  Reports and the autumn 2026 check-in, and the report's 30 September basin
  map (its Yampa & White figure was an estimate). The last commit with all
  of it is a241fbf.
- **State, unused now** — Left in `js/data.js` and `css/site.css`, used by
  no page: `COLORADO_FACTS`, `SAVE_RESOURCES`, `providerLink`, `basinStats`,
  the notes in `TUNNELS`, and the styles `.fact-grid`, `.callout`, `.tunlist`,
  `.explore-block`, `.reveal`, `.checkin`. `TAPS[].desc` still shows in the
  map's sheet.
- **State, stale gages** — USGS's newest value for Rio Grande near Del Norte
  (08220000) is from 30 April 2003 and for South Platte at Kersey (06754000)
  from 23 May 2000; `fetch_live.py` took them as current. It now drops a USGS
  value over 14 days old, and CDSS fills both (RIODELCO, PLAKERCO). Their
  weekly medians in `js/normals.js` come from DWR's published daily record in
  CDSS (`surfacewatertsday`), 1 January 1991 to 3 November 2026, 35 or more
  years in every week; `GAGE_NORMALS_SRC` names it, and the map sheet and the
  Data page say so. Only these two arrays were
  replaced; the other gages were not rebuilt. `build_normals.py` does the same
  for any gage whose newest USGS value is over 14 days old. The percents did
  not move for late November: Del Norte's week median is 190 cfs either way
  (737 cfs, 388%), Kersey's 813.5 became 811 (569 cfs, 70%).
- **Decided, stale-gage medians (2026-11-26)** — Medians use CDSS's published
  record, not its telemetry daily values: telemetry runs far above it in
  winter (Del Norte, January and February 1998: telemetry median 2,050 cfs,
  published 230 cfs; USGS gave the same 170 cfs as the published record on
  1 January 1991).
- **State, agency flags** — `fetch_live.py` keeps each gage reading's flags
  in `data/live.json` (`gage_flags`, with the agency's words in
  `flag_words`). A reading flagged anything but `A` or `P` carries a note in
  the agency's words, linked to its definition, on Today once a ZIP has
  opened its basin maps (basin map, step-down, its table) and the map page
  (sheet, list, hover); the readings
  line counts them. Method: [docs/design.md](docs/design.md), *Today means
  today*. Rio Grande near Del Norte (782 cfs on 26 November 2026) and the
  other three DWR-operated gages carry CDSS `flagA` `O`, which CDSS's station
  flags table defines as "Original data as collected by the data collection
  platform" (`P` is "Provisional ... final processing has not been
  completed", `A` "Approved - Processing and review completed."). No `flagB`
  (such as `Ice`, "Ice affected") is on them; every USGS reading is `P`. The
  site shows the readings as recorded and says nothing about whether they
  are right.
- **Open, next rebuild** — On a full rebuild these two gages join
  `FLOWPCT_DERIVED`, the statewide monthly flow index, which they are not in
  now (USGS had no 2026 days for them). No page shows that index.
- **State, snow and Lake Powell on Today** — `scripts/fetch_live.py` adds
  `snow` and `powell` blocks to `data/live.json` each day (method in
  [docs/design.md](docs/design.md), *Today means today*), and saves the NRCS
  response and the last 400 USBR rows under `data/raw/`. The 43-site panel
  and each site's median for every day are in `data/snow_panel.json`, built
  by `scripts/build_snow_panel.py`, which stops unless it finds the same
  number of sites as `SNOW_DECADES`. Rebuild it when the normals are rebuilt.
  On 22 November 2026: 42 of 43 sites, 1.9 in of water, 65% of the median
  (3.0 in); Lake Powell 6,510,899 acre-feet at 3,540.98 ft.
- **State, the words** — Captions only. Graphs has no bullet and no loose
  paragraph, and Today no paragraph over 30 words; `scripts/smoke_dom.mjs`
  fails either. A caption says what the chart shows, its source and its
  dates. The snow-in chart's caption said its 2026 storage was "a monthly
  reconstruction"; the chart draws the sum of month-end readings, and the
  caption now says so.
- **State, "today"** — "Today", "right now" and "live" appear only on a figure
  from the newest day's readings (`LIVE_META.day`, the newest `asOf` in
  `data/live.json`). `readingOf(r)` in `js/data.js` gives Today each
  reservoir's newest reading and that reading's date;
  `basinToday(bid)` sums the reservoirs that reported that day against their
  medians for that week. The map page (`map.html`) is today's page: each
  reservoir shows its DWR telemetry with its date (`recToday`) or "no
  reading", it names no month, and a `#m=` in its address is ignored.
- **State, recorded readings only** — The map page, the month-by-month
  player, the snow-in charts, a reservoir's hydrograph and the
  Data page show storage only from a recorded reading: DWR telemetry, a
  month-end reading of water year 2026 from the CDSS daily record
  (`js/res_months.js`, built by `scripts/build_res_months.py`), or a dated
  published reading in the month its date names. Method:
  [docs/design.md](docs/design.md), *Recorded readings only*. `stoAt`,
  `pmAt`, `pmFactor` and `qFactor` are deleted, and `scripts/smoke_dom.mjs`
  fails if a page calls one. Flow-view ribbon widths are schematic and say
  so; a flow figure is a gage's reading or nothing. 27 of the 30 DWR stations
  in `RES` have a month-end reading for all 12 months; Steamboat Lake
  (STELAKCO), Gross Reservoir (GROSRECO) and Standley Lake (STALAKCO) have
  none in water year 2026. The player shows a reading for 330 of its 624
  reservoir-months and "no reading" for 294; the map page on the
  28 November 2026 file shows a reading for 27 of 52 reservoirs.
- **State, Chatfield** — Its CDSS storage reaches 35,122 acre-feet
  (28 February 2026), 1.22 times the 28,709 listed as its capacity in `RES`.
  It is shown as recorded and only the glass's fill stops at the top; the
  data smoke check allows 1.25 times capacity for that reason.
- **State, hosting** — water.myjimmycloud.com is Cloudflare Pages project
  `colorado-water` (`colorado-water.pages.dev`), a direct upload, with the
  domain a proxied CNAME to that address. A merge or the daily data commit
  goes live only when main is deployed by hand. The deploy is the pages
  (`*.html`), `css/`, `js/`, `img/`, `data/` and the two icons, nothing else:
  `npx wrangler pages deploy <that folder> --project-name colorado-water --branch main`
  (`--branch next` for the preview).
- **Decided, hosting** — The daily refresh commits and does not deploy until
  the owner adds a token with Cloudflare Pages Edit only to the repo secrets;
  then a `cloudflare/wrangler-action@v3` step pinned to
  `wranglerVersion: "4.42.0"` makes it daily.
- **Decided** — Graphs and the month-by-month player load no daily readings
  (2026-11-23). Reason: with them loaded, the September month of the player and
  the snow-in charts showed November readings as September.
- **Decided** — The snow-decade panel (`SNOW_DECADES`) stays on the year just
  closed until the new water year is 250 days in (2026-11-04). Reason: in
  November no station had 250 days of WY2027, so the panel came out empty.
- **Decided** — The headline strip (`STATEWIDE`, `renderStrip`) was removed
  (2026-11-11): no page had an element for it.
- **Decided** — 70%/80% wording (2026-11-04): the Colorado Water Plan says
  70% and footnotes 80% as the figure that counts the Rio Grande; About gives
  both.
- **Decided, sources (2026-11-23)** — The "~80% of water supply arrives as
  snowpack" tile had no source: replaced by Wikipedia's "up to 90 percent of
  the [Colorado] river's flow originates as snowmelt" and "the majority of the
  water supply falls as snow". The megadrought is "the driest multi-decade
  period the region has seen since at least 800 CE" (Wikipedia; its link was
  to a missing article and is fixed). Aridification cites Wikipedia's "some
  researchers have found that the Colorado River basin ... [is] undergoing
  aridification"; the snow-to-rain and earlier-melt lines had no source and
  were cut. Cut too: the monsoon's effect on reservoirs, "half a Front Range
  home's summer water goes on the lawn" (now Wikipedia's US 50–70% for
  landscaping), "close to nine in ten Coloradans" (now ~80%, Wikipedia,
  Colorado–Big Thompson Project), Roberts as "Colorado's longest water
  tunnel" (Wikipedia: "one of the world's longest"). Sanchez's low levels are
  stated from its own weekly medians (5–11% of capacity).
- **Decided, method** — The basin percents month by month (`PMH`, in the
  basin history CSV) are derived from CDSS daily storage against weekly
  medians (`PMH_DERIVED`); the Yampa & White's are a hand-anchored estimate
  (`PMH_FALLBACK`), since no reservoir there reported in any month of water
  year 2026. No page draws `PMH` now: the player shows each reservoir's own
  month-end reading, and its basin sheet sums those (`basinMonth`).
- **Open, snow-in storage** — The South Platte's and the Yampa & White's
  storage panels say "no reading" every month: Gross Reservoir and Steamboat
  Lake are in each basin's `BASIN_TCAP` set and have no CDSS storage in
  water year 2026.
- **Open, estimates on other pages** — Today still labels a
  `c:'est'` value "estimate for 22 Jul 2026" through `readingOf`, and
  `data/reservoirs.csv` (`scripts/make_csvs.py`) still carries them with
  method `estimated`.
- **Next** — Changes on this project go straight live when their checks
  pass: build on a branch, merge into main and deploy main. After any fetch,
  check `data/hydro.json` still holds 43 or more series: when the USGS
  daily-values call times out it is written with 31, and the committed one
  should be kept. A fetch run long before the 12:15 UTC daily refresh catches
  a half-posted day (on 2026-11-26 at 07:17 UTC only 12 of 27 reservoirs had
  that day's reading), so deploy on the daily file or after mid-morning UTC.
  No figure on a page is typed by hand now, so a rebuild of the normals
  needs no check of the words. A fresh fetch takes more than ten minutes and
  caches under `/tmp/cw_normals_cache`.
- **Decided, provider descriptions (2026-11-26)** — Each `desc` in `TAPS`
  (`js/data.js`) says only what its source says, at most 30 words. 28 cite
  Wikipedia through `wp(article,label)`. 8 cite the provider's own water
  page through `own(who,url,label)`, because no Wikipedia article says where
  their water comes from: Highlands Ranch Water, City of Arvada, City and
  County of Broomfield, City of Golden, Mount Werner Water (Steamboat), City
  of Craig, City of Longmont, City of Trinidad. The rule is in
  [docs/design.md](docs/design.md), *The words*; the smoke test holds every
  sentence to a Wikipedia link or a named `srclink`, and no provider is left
  empty. Those pages refuse a plain fetch and open in headless Chrome.
- **Decided, provider lists (2026-11-26)** — `res` and `tun` hold only what
  the cited source ties to the provider. Arvada's page names Ralston
  Reservoir, filled by Denver Water's North System including Gross
  Reservoir, so Arvada lists Ralston and Gross and no tunnel (the Moffat
  Tunnel is not named). Steamboat's source is Fish Creek Reservoir and
  Trinidad's North Lake and Monument Lake, none of them in `RES`, so
  Stagecoach and Trinidad Lake came off and both list no reservoir.
  Longmont's page names the Adams Tunnel and Carter Lake, so Carter was
  added. Broomfield's page names the Colorado–Big Thompson and Windy Gap
  projects, not a reservoir; its Granby, Carter and Adams Tunnel stand as
  the project's, as Boulder's do.
- **Open** — The Broomfield group's line is Broomfield's own; Lafayette's and
  Louisville's supply pages were not read.
- **Decided, sources (2026-11-26)** — Lake Powell's 3,490 ft power pool and
  3,370 ft dead pool cite Wikipedia, Glen Canyon Dam, *Water storage and
  distribution*. The Moffat Tunnel note says only what Wikipedia says:
  Williams Fork water reaches it through the Fraser valley (Moffat Tunnel,
  *Water tunnel*) and it feeds Gross Reservoir (Gross Reservoir). "By 1 June,
  91% of SNOTEL sites were bare" was cut: it dates from the first build, and
  no NRCS document for it was found (nrcs.usda.gov did not answer).
- **Decided, graphs and maps only (2026-11-29)** — The owner asked for the
  reports and stories to go and the graphs and maps to stay, for now: the
  stories were hard to follow and scattered across the site, and the reports
  were not useful yet. AI's own calls in doing it: one Graphs page for the
  four charts; the ZIP's basin maps on Today; the 30 September basin map
  dropped with the report, because its Yampa & White figure is an estimate;
  About kept as it is, less its line about Reports; old addresses forward.
- **Over to you** — Look at the preview and say go; then the branch is
  merged and main deployed. GitHub Pages is still switched on in the repo
  Settings and serves nothing; switching it off is optional.

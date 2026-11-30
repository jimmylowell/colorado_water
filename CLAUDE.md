# colorado_water

Static, build-free site: HTML + vanilla JS, vendored d3, `scripts/` for data
prep, small baked data committed. `README.md` is the technical reference (data
flow, tests, deploy). Copy rules: US spelling, plain sentences, no em-dash
asides, agency names as DWR uses them; the audience includes state water staff.

Verify with `npm run smoke` (data invariants + jsdom loads of Today, Graphs,
the month-by-month player, the map and the Data page, with and without the
daily file). The site is graphs and maps only, with captions and no story;
the page plan is [docs/design.md](docs/design.md).

## Now

Where things stand, what is next and what was decided: [HANDOFF.md](HANDOFF.md).

## Log

- 2026-09-07: Prose pass for a state-agency audience; live flow added for the
  two DWR-operated gages USGS publishes no discharge for; month list extended
  to the full water year; streamflow index switched from a hand series to one
  derived from the gage record (the hand series was far off in winter).
- 2026-11-29: The map page, the report's month-by-month player, the snow-in
  charts, the hydrograph and the Data page show recorded readings only; the
  scaling functions are deleted (docs/design.md, *Recorded readings only*).
- 2026-11-29: Graphs and maps only. The story pages (Water year 2026 report,
  The long view, How it works) and Reports with the autumn check-in are
  removed; their charts are on `graphs.html` and the ZIP's basin maps on
  Today. The last commit with them is a241fbf.

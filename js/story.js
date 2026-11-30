"use strict";
/* =====================================================================
   THE PAGES — one script builds two pages from shared pieces; the page is
   named by <body data-page>. docs/design.md says what goes where.

     today   (index.html)   the newest day's readings only: the seven
                            basins, snow so far, Lake Powell, Blue Mesa;
                            and by ZIP, your reservoirs with their basin
                            maps and step-downs
     graphs  (graphs.html)  the charts: snowpack through the year and by
                            decade, Lake Powell every September, each
                            basin's snow and storage through water year 2026

   "Today", "right now" and "live" are said only of a figure from the newest
   day's readings (LIVE_META.day); every other figure carries its own date.
   The words are captions: what a chart shows, its source and its date.
   ===================================================================== */
(function(){
/* WEST / slopeOf live in data.js; kaf/af/glass geometry in charts.js */
const {kaf,af,sparkPath,glassGlyph,PAL}=window.CW_CHARTS;
const cleanName=n=>n.replace(/ (Reservoir|Res\.|Lake|Canyon)$/,'');
/* "Res." is fine on a cramped map label, but reads badly mid-sentence */
const proseName=n=>n.replace(/ Res\.$/,' Reservoir');
const PAGE=document.body.dataset.page||'today';
const W=n=>wikify(n);
let curTap=null, curZip=null;
let curSel=null;   /* the basin picked in the explorer — survives re-renders */

/* ---------- shared pieces ---------- */
function sec(id,kicker,title,body){
  return `<section class="lr-sec" id="lr-${id}">`
    +`<p class="lr-kicker">${kicker}</p><h2 class="lr-h2">${title}</h2>${body}</section>`;
}

function glassMini(r){
  const rd=readingOf(r);
  const frac=Math.max(0,Math.min(1,rd.sto/r.cap));
  const col=r.fc?PAL.GLASS.fc:ramp(rd.pm);
  /* shared geometry core: same silhouette, and the fill is now solved by
     AREA like every other glass on the site — a half-full mini really is
     half-full, not half-tall */
  return `<svg class="gmini" width="30" height="39" viewBox="0 0 30 39" aria-hidden="true">`
    +`<g transform="translate(15,37)">${glassGlyph({h:31,a:12,b:6.5,frac,col,id:'gm'+r.id,strokeW:1.1})}</g></svg>`;
}
/* A reservoir's normal year as a 52-week silhouette, with a dot where the
   reservoir actually sits this week. One glance answers the question the bare
   glass could not: is this level normal for AUGUST, or is it genuinely low? */
function resYearSpark(r){
  const nrm=(typeof RES_NORMALS!=='undefined')&&RES_NORMALS[r.id];
  if(!nrm||!r.cap)return '';
  const rd=readingOf(r);
  const w=104,h=26,wi=Math.min(51,weekIdx(/^\d{4}-/.test(rd.date)?new Date(rd.date+'T12:00:00'):new Date(rd.date)));
  /* Scale to the curve itself, NOT to capacity: against a full-pool top, a
     reservoir that swings between 40% and 70% draws as a flat line and the
     seasonal shape — the whole point of this mark — disappears. */
  const top=Math.max(...nrm,rd.sto)*1.08;
  const X=i=>i/51*w, Y=v=>h-1-(v/top)*(h-2);
  const d=sparkPath(nrm,X,Y);
  const now=rd.sto, col=r.fc?PAL.GLASS.fc:ramp(rd.pm);
  return `<svg class="resspark" viewBox="0 0 ${w} ${h}" role="img"
      aria-label="A normal year at ${cleanName(r.n)} peaks in early summer; the latest reading is marked.">
    <path d="${d} L${w},${h} L0,${h} Z" fill="#8FA6B2" opacity="0.10"/>
    <path d="${d}" fill="none" stroke="#7C93A1" stroke-width="1" vector-effect="non-scaling-stroke"/>
    <line x1="${X(wi).toFixed(1)}" y1="0" x2="${X(wi).toFixed(1)}" y2="${h}" stroke="#54798C" stroke-width="0.8"/>
    <circle cx="${X(wi).toFixed(1)}" cy="${Y(Math.min(now,top)).toFixed(1)}" r="2.6" fill="${col}"/></svg>`;
}
/* One reservoir, as a row of facts rather than a cup on its own. `share` is
   this reservoir's slice of everything the provider stores, which is the piece
   that makes a single-reservoir group meaningful. */
function resRow(r,share){
  const rd=readingOf(r), pm=rd.pm, col=r.fc?'#8DA4B0':ramp(pm);
  const live=rd.today;
  const now=rd.sto;
  return `<div class="rrow">
    <div class="rr-glass">${glassMini(r)}</div>
    <div class="rr-main">
      <div class="rr-name">${proseName(cleanName(r.n))}${live?'<span class="rr-live">live</span>':''}</div>
      <div class="rr-sub">${r.r||''}${r.r?' · ':''}${kaf(r.cap)} KAF when full${
        share!=null?` · <b>${share}%</b> of what your provider stores`:''}</div>
      ${share!=null?`<div class="rr-share"><i style="width:${Math.max(2,share)}%"></i></div>`:''}
    </div>
    <div class="rr-spark">${resYearSpark(r)}<span class="rr-sparklab">a normal year</span></div>
    <div class="rr-val">
      <div class="rr-pct" style="color:${col}">${r.fc?'flood':pm+'%'}</div>
      <div class="rr-of">${r.fc?'control pool':'of normal'}</div>
      <div class="rr-af">${r.fc?'':`${af(now)} AF ${readingWhen(rd)}`}</div>
    </div>
  </div>`;
}
function glassGroup(title,arr,totCap){
  if(!arr.length)return'';
  const cap=arr.reduce((s,r)=>s+r.cap,0);
  const sorted=arr.slice().sort((a,b)=>b.cap-a.cap);
  const groupShare=totCap?Math.round(cap/totCap*100):null;
  return `<div class="src-slope"><div class="src-slope-h">${title}`
    +`<span class="src-slope-n">${arr.length} reservoir${arr.length>1?'s':''} · ${kaf(cap)} KAF`
    +`${groupShare!=null?` · ${groupShare}% of your stored supply`:''}</span></div>`
    +`<div class="rrows">${sorted.map(r=>resRow(r,totCap?Math.round(r.cap/totCap*100):null)).join('')}</div></div>`;
}

/* =====================================================================
   GRAPHS — snow
   ===================================================================== */
function secSnowSeason(){
  if(!(window.CW_HISTORY&&CW_HISTORY.hasSnowChart()))return '';
  return sec('snow','Snow','Snowpack through the year',
    `<div class="lr-chart"><div class="cw-mount" data-cw="snowState" data-closed="1"></div><div class="lr-chart-cap">The 1980s and 2020s medians and water year 2026, week by week · statewide snow-water equivalent on the fixed SNOTEL panel (NRCS). Shaded: the melt season.</div></div>`);
}
function secSnowDecades(){
  if(!(window.CW_HISTORY&&CW_HISTORY.hasDecades()))return '';
  const D=SNOW_DECADES;
  return sec('snowdecades','Snow','Snowpack by decade',
    `<div class="lr-chart"><div class="cw-mount" data-cw="snowBars"></div><div class="lr-chart-cap">Median peak snowpack by decade on the same ${D.n} long-record SNOTEL sites in every decade (NRCS AWDB snow-water equivalent), water year ${D.curWY} last. Dashed: the 1980s level.</div>${CW_HISTORY.snowDecadeTable()}</div>`);
}


/* the seven basins, from the newest day's readings only (basinToday); a
   basin where no reservoir reported that day is drawn blank and says so */
const BMW=700,BMH=400, BGW=-109.05,BGE=-102.05,BGN=41,BGS=37;
const bmx=lon=>(lon-BGW)/(BGE-BGW)*BMW, bmy=lat=>(BGN-lat)/(BGN-BGS)*BMH;
const NOREAD='#33434D';
function basinPathD(rings){
  return rings.map(r=>'M'+r.map(p=>bmx(p[0]).toFixed(1)+','+bmy(p[1]).toFixed(1)).join('L')+'Z').join(' ');
}
function basinFig(bid){
  const t=basinToday(bid);
  const day=fmtDay(LIVE_META.day);
  return {pct:t.pct,count:t.count,cap:t.cap,
    tip:t.pct!=null
      ?`<b>${t.pct}%</b> of the median for this week<br>${t.n} of ${t.count} reservoirs reported today (${day})`
      :`No reservoir reported today (${day})<br>${t.count} reservoirs here`,
    aria:t.pct!=null?`${t.pct}% of the median for this week, ${t.n} of ${t.count} reservoirs reporting today`
      :`no reservoir reporting today`};
}
/* Choropleth: fill encodes storage vs that basin's own normal (ramp), at a
   CONSTANT opacity — selection/hover live on the stroke only, because varying
   fill-opacity would read as a different storage value. */
function stateBasinsSVG(home,sel){
  if(typeof BASIN_GEO==='undefined')return '';
  const figs={};
  Object.keys(BASIN_GEO).forEach(bid=>{figs[bid]=basinFig(bid);});
  let s=`<svg class="basinmap" viewBox="0 0 ${BMW} ${BMH}" role="group" aria-label="Colorado's seven river basins, shaded by storage against each basin's own normal, from today’s readings">`;
  s+=`<image href="img/co-relief.webp" x="0" y="0" width="${BMW}" height="${BMH}" preserveAspectRatio="none" opacity="0.3"/>`;
  Object.keys(BASIN_GEO).forEach(bid=>{
    const f=figs[bid];
    const bn=BASINS.find(x=>x.id===bid).n;
    s+=`<path class="sbasin${bid===home?' home':''}${bid===sel?' sel':''}" data-basin="${bid}" `
      +`d="${basinPathD(BASIN_GEO[bid])}" fill="${f.pct!=null?ramp(f.pct):NOREAD}" tabindex="0" role="button" `
      +`aria-pressed="${bid===sel}" aria-label="${bn} basin, ${f.aria}" `
      +`data-tip="<div class=&quot;tt-h&quot;>${bn}</div><div class=&quot;tt-d&quot;>${f.tip}</div>"></path>`;
  });
  Object.keys(BASIN_GEO).forEach(bid=>{
    const a=BASIN_LABEL[bid]; if(!a)return;
    const x=bmx(a[0]).toFixed(0), y=bmy(a[1]).toFixed(0);
    const bb=BASINS.find(x2=>x2.id===bid), f=figs[bid];
    /* neutral, not ramp-coloured: the fill beneath already carries the value */
    s+=`<text class="sbasin-lab" x="${x}" y="${y}" text-anchor="middle" pointer-events="none">${bb.n.toUpperCase()}</text>`;
    s+=`<text class="sbasin-pct" x="${x}" y="${y}" dy="1.1em" text-anchor="middle" pointer-events="none">${f.pct!=null?f.pct+'%':'no reading'}</text>`;
  });
  return s+'</svg>'+basinLegend();
}
/* The old legend showed five evenly-spaced swatches sampled at 55/70/85/100/112%
   — but `ramp()` is a piecewise scale with UNEVEN stops, so a swatch's position
   in that row said nothing about the value it stood for, and the row carried no
   numbers at all. This builds the bar straight from RAMPS: every stop sits at its
   true position on a 0–120% scale, so the legend and the map are the same scale.
   Ticks are labelled, and 100% is called out as the thing being compared to. */
const BXL_MAX=120;
function basinLegend(){
  const grad=RAMPS.map(([v,c])=>`${c} ${(Math.min(v,BXL_MAX)/BXL_MAX*100).toFixed(1)}%`).join(',');
  const ticks=[0,25,50,75,100,BXL_MAX];
  return `<div class="bx-legend">
    <div class="bxl-cap">Storage vs this basin’s own normal · today</div>
    <div class="bxl-scale">
      <div class="bxl-bar" style="background:linear-gradient(90deg,${grad})"></div>
      <div class="bxl-ticks">${ticks.map(v=>
        `<span class="bxl-tick${v===100?' is-norm':''}" style="left:${(v/BXL_MAX*100).toFixed(1)}%">`
        +`<i></i><b>${v}%</b></span>`).join('')}</div>
    </div>
    <ul class="bxl-note lr-list">
      <li>100% = the median storage for this week of the year across the record, not full.</li>
      <li>Each basin against its own median, so they read side by side.</li>
      <li>Dark: no reservoir in that basin reported today.</li>
    </ul>
  </div>`;
}
function basinSummaryHTML(bid,home){
  const b=BASINS.find(x=>x.id===bid);
  const slope=`<span>${WEST.includes(bid)?'West slope':'East slope'}</span>`;
  const t=basinToday(bid);
  return `<div class="bx-head"><span class="bx-name">${b.n}${bid===home?' · your basin':''}</span>`
    +`<span class="bx-pct"${t.pct!=null?` style="color:${rampText(t.pct)}"`:''}>${t.pct!=null?t.pct+'% of normal today':'no reading today'}</span></div>`
    +`<p class="bx-blurb">${W(BASININFO[bid]||'')}</p>`
    +`<div class="bx-stats">${slope}<span>${t.n} of ${t.count} reservoirs reported today</span>`
    +`<span>${kaf(t.cap)} KAF full</span></div>`;
}
function basinExplorer(home){
  const sel=curSel||home||'colorado';
  return `<div class="basinmap-wrap" id="basin-explorer">${stateBasinsSVG(home,sel)}
       <div class="bx-panel" id="basin-sel">${basinSummaryHTML(sel,home)}</div></div>`;
}
/* The seven basins as a plain list, newest day only: the table view of the
   today map, and the first thing a phone reader sees below it */
function basinTodayList(){
  const ids=Object.keys(typeof BASIN_GEO!=='undefined'?BASIN_GEO:{});
  const rows=ids.map(bid=>({bid,n:BASINS.find(x=>x.id===bid).n,t:basinToday(bid)}))
    .sort((a,b)=>(b.t.pct==null?-1:b.t.pct)-(a.t.pct==null?-1:a.t.pct));
  return `<ul class="tb-list">${rows.map(r=>`<li><span class="tb-name">${r.n}</span>`
    +`<span class="tb-n">${r.t.n} of ${r.t.count} reporting</span>`
    +`<span class="tb-pct"${r.t.pct!=null?` style="color:${rampText(r.t.pct)}"`:''}>${r.t.pct!=null?r.t.pct+'%':'–'}</span></li>`).join('')}</ul>`;
}

/* Lake Powell, year by year */
function secPowell(){
  if(!(window.CW_HISTORY&&CW_HISTORY.hasPowell()))return '';
  const P=POWELL_ANNUAL, last=P[P.length-1];
  return sec('powell','Lake Powell',`Lake Powell, every September since ${P[0][0]}`,
    `<div class="lr-chart"><div class="cw-mount" data-cw="powell"></div><div class="lr-chart-cap">${W(`{{Lake Powell}} storage at the end of each September, ${P[0][0]} to ${last[0]} · US Bureau of Reclamation daily storage.`)} Chart lines: power needs 3,490 ft; dead pool, the lowest water can leave the dam, is 3,370 ft (Wikipedia, <a href="https://en.wikipedia.org/wiki/Glen_Canyon_Dam#Water_storage_and_distribution" target="_blank" rel="noopener">Glen Canyon Dam</a>).</div>${CW_HISTORY.powellTable?CW_HISTORY.powellTable():''}</div>`);
}


/* =====================================================================
   YOUR BASINS — the maps and step-downs behind a ZIP

   A hierarchy implies containment, but Colorado's water isn't contained:
   for most of the Front Range the majority of stored supply sits in a
   different basin, across the Divide. So this shows the basin the water
   COMES FROM, and the basin you LIVE IN alongside whenever those differ.
   Otherwise the map would omit the reader's own largest reservoirs
   (Denver's Dillon and Williams Fork, 56% of its storage, are in the
   Colorado headwaters, not the South Platte).
   ===================================================================== */
/* stored capacity of this tap's supply, split by the basin it sits in */
function supplySplit(tap){
  const byB={};
  (tap.res||[]).forEach(id=>{const r=RESBY[id]; if(!r||r.fc)return;
    byB[r.b]=(byB[r.b]||0)+r.cap;});
  const ranked=Object.keys(byB).map(k=>[k,byB[k]]).sort((a,b)=>b[1]-a[1]);
  const tot=ranked.reduce((s,e)=>s+e[1],0);
  return {ranked,tot};
}
function splitBar(sp,hb){
  if(!sp.tot)return '';
  /* the track is decoration; the key row below carries every basin and its
     share as text, so that is the accessible representation */
  const seg=sp.ranked.map(([bid,c])=>
    `<span class="sb-seg" style="width:${(c/sp.tot*100).toFixed(1)}%;background:${BASIN_HUE[bid]||'#8FA6B2'}"></span>`
  ).join('');
  const key=sp.ranked.map(([bid,c])=>{
    const bn=BASINS.find(x=>x.id===bid).n;
    return `<span class="sb-key"><i style="background:${BASIN_HUE[bid]||'#8FA6B2'}"></i>`
      +`${bn}${bid===hb?' (where you live)':''} · <b>${Math.round(c/sp.tot*100)}%</b></span>`;
  }).join('');
  return `<div class="splitbar"><div class="sb-track" aria-hidden="true">${seg}</div><div class="sb-keys">${key}</div></div>`;
}
/* from the newest day's readings only; with none, the cell says so */
function basinStatPanel(bid){
  const t=basinToday(bid);
  const rep=RES.filter(r=>r.b===bid&&!r.fc).map(readingOf).filter(rd=>rd.today&&rd.pm!=null);
  const below=rep.filter(rd=>rd.pm<95).length;
  return `<div class="basin-panel">
       <div class="bp-cell"><div class="bp-num"${t.pct!=null?` style="color:${rampText(t.pct)}"`:''}>${t.pct!=null?t.pct+'%':'–'}</div>
         <div class="bp-lab">${t.pct!=null?`of normal storage today,<br>${t.n} of ${t.count} reporting`:`no reservoir here<br>reported today`}</div></div>
       <div class="bp-cell"><div class="bp-num">${t.count}</div>
         <div class="bp-lab">reservoirs here holding<br>${kaf(t.cap)} KAF when full</div></div>
       <div class="bp-cell"><div class="bp-num" style="color:${below?'#EF9A1B':'#2FD94F'}">${rep.length?below:'–'}</div>
         <div class="bp-lab">${rep.length?`of those reporting today<br>below normal`:`below normal:<br>no reading today`}</div></div>
     </div>`;
}
/* One basin's step-down: the heading and the diagram, whose caption says
   which way it reads (that depends on which way the basin drains). */
function flowBlock(bid,bo,svg,suffix){
  if(!svg)return '';
  const west=WEST.includes(bid);
  return `<h3 class="lr-h3">How the water steps down${suffix||''}</h3>
     <div class="lr-chart cw-hover"><div class="mapscroll">${svg}</div><div class="lr-chart-cap">${bo.n} basin · ${west
       ? `<b>this basin drains west</b>, toward Utah, so the diagram reads <b>right to left</b>, the direction the water goes on a map. `
       : `<b>this basin rises east of the Divide</b> and leaves the state that way, so the diagram reads left to right. `}<b>Height runs down the page</b>,
       in order but not to scale. A height is printed only where a water surface is <b>measured</b> (DWR pool
       elevations, USGS gage datums, or the national elevation model where it resolves the lake); other
       reservoirs are placed by river position, with no number. <a href="data.html#elevation">How →</a>
       A reservoir’s percent is its newest reading; * = no reading today (the table gives its date).
       Ribbon width: typical late-July flow. ◆ gages: newest reading. <b>Dashed ribbons: tunnels</b>, drawn to the
       edge their water reaches. A schematic of order, not a channel map.</div>${
         window.CW_BASINMAP&&CW_BASINMAP.flagLines?CW_BASINMAP.flagLines(bid):''}${
         window.CW_BASINMAP&&CW_BASINMAP.flowTable?CW_BASINMAP.flowTable(bid):''}</div>`;
}
function secYourBasins(tap){
  if(!window.CW_BASINMAP)return '';
  const hb=tap.hb;
  const sp=supplySplit(tap);
  /* the subject is where the water is stored, not where the reader stands:
     the same basin for most of the state, a different one for most of its
     people */
  const sb=sp.ranked.length?sp.ranked[0][0]:hb;
  const cross=sb!==hb;
  const b=BASINS.find(x=>x.id===sb), homeB=BASINS.find(x=>x.id===hb);
  const capCommon=`Reservoirs are drawn as glasses (size = capacity, fill = storage, color = against normal), rivers in their headwater colors, ◆ streamgages show their newest flow reading. Each glass shows its newest reading, dated in the table below. <b>Your own reservoirs are outlined in white.</b>`;
  const mapBlock=(bid,bo)=>{
    const map=CW_BASINMAP.render(bid,tap);
    return map?`<div class="lr-chart cw-hover"><div class="mapscroll">${map}</div><div class="lr-chart-cap">The ${bo.n} basin. ${capCommon}</div>${
      CW_BASINMAP.flagLines?CW_BASINMAP.flagLines(bid):''}${CW_BASINMAP.resTable?CW_BASINMAP.resTable(bid):''}</div>`:'';
  };
  /* When the supply basin isn't the one you live in, the home basin gets its
     own map and step-down too: Denver's supply basin is the Colorado, and
     showing only that would leave the river through the city off the page. */
  return sec('mybasin',cross?'Your basins':'Your basin',
    cross?`${b.n} and ${homeB.n}`:`The ${b.n}`,
    (cross
      ? `${splitBar(sp,hb)}
         <p class="lr-p lr-cap">Share of your provider’s storage capacity when full, by basin, from the site’s reservoir list.</p>
         <h3 class="lr-h3">Where most of it is stored: the ${b.n}</h3>
         ${basinStatPanel(sb)}
         ${mapBlock(sb,b)}
         <div class="crossnote">${W(`↓ crosses the {{Continental Divide}}${tap.tun&&tap.tun.length?` through the <b>${tap.tun.join('</b> and <b>')}</b>`:''} ↓`)}</div>
         <h3 class="lr-h3">Where you live: the ${homeB.n}</h3>
         ${mapBlock(hb,homeB)}`
      : `${basinStatPanel(sb)}
         ${mapBlock(sb,b)}`)
    +flowBlock(sb,b,CW_BASINMAP.flow?CW_BASINMAP.flow(sb,tap):'',cross?' in the '+b.n:'')
    +(cross?flowBlock(hb,homeB,CW_BASINMAP.flow?CW_BASINMAP.flow(hb,tap):'',' in the '+homeB.n):''));
}


/* Snow in, water out, for one basin, water year 2026 */
function snowInOutBlock(bid){
  const b=BASINS.find(x=>x.id===bid);
  const chart=window.CW_HISTORY&&CW_HISTORY.hasSnowStore(bid)
    ?`<div class="cw-mount" data-cw="snowStore" data-basin="${bid}"></div>`:'';
  const chartTable=chart&&CW_HISTORY.snowStoreTable?CW_HISTORY.snowStoreTable(bid):'';
  return chart?`<div class="lr-chart">${chart}<div class="lr-chart-cap">${b.n} basin, water year 2026 · top: snow-water equivalent on the basin’s long-record SNOTEL sites (NRCS). Bottom: storage as a share of supply capacity, flood-control pools left out. Band and dashed median: measured, CDSS daily basin totals since 2005, by week. 2026 storage: the sum of the reservoirs’ month-end readings (CDSS daily record), one dot a month; a month with a reservoir missing has no dot. Two panels, two axes: inches of snow and percent full do not convert.</div>${chartTable}</div>`:'';
}
function secSnowInOut(){
  const ids=BASINS.map(x=>x.id).filter(id=>id!=='all'&&window.CW_HISTORY&&CW_HISTORY.hasSnowStore(id));
  if(!ids.length)return '';
  const pick=(location.hash.match(/^#snowin-(\w+)/)||[])[1];
  const cur=ids.includes(pick)?pick:(ids.includes('colorado')?'colorado':ids[0]);
  return sec('snowin','Snow in, water out','Each basin through water year 2026',
    `<div class="seg seg-wrap" role="group" aria-label="Basin" id="snowin-pick">${ids.map(id=>
      `<button data-basin="${id}" aria-pressed="${id===cur}">${BASINS.find(x=>x.id===id).n}</button>`).join('')}</div>
     <div id="snowin-body">${snowInOutBlock(cur)}</div>`);
}


/* =====================================================================
   TODAY — the newest day's readings only
   ===================================================================== */
let liveState='loading';     /* loading | ok | failed: what Today can say */
function heroToday(){
  const day=LIVE_META.day;
  const head=`<p class="lr-eyebrow">Colorado water · today</p><h1 class="lr-title">Colorado water today</h1>`;
  if(!day)return `<header class="lr-hero">${head}<p class="lr-servedby">${liveState==='failed'
    ?'The daily readings could not be loaded, so nothing on this page can be called today’s. (Normal when the page is opened offline or as a saved file.)'
    :'Loading the daily readings…'}</p></header>`;
  const w=wyDay(day), all=basinToday('all');
  return `<header class="lr-hero">${head}
    <p class="lr-servedby">${fmtDay(day,true)} · water year ${w.wy}, day ${w.day}</p>
    ${all.pct!=null?`<p class="lr-sub today-head">The reservoirs that reported today hold <b>${all.pct}%</b> of what is usual for this week.</p>`:''}</header>`;
}
function secBasinsToday(home){
  const all=basinToday('all');
  return sec('basins','Today','Seven basins, from today’s readings',
    `${basinExplorer(home)}
     ${basinTodayList()}
     <ul class="lr-list lr-cap">
       <li>Storage against the median for this week of the year.</li>
       <li>${all.n} of ${all.count} supply reservoirs reported today (Colorado DWR telemetry, ${fmtDay(LIVE_META.day)}). A reservoir with no reading today is left out, not estimated.</li>
       <li>Boundaries: USGS Watershed Boundary Dataset (public domain).</li>
     </ul>`);
}
function secBlueMesa(){
  const bm=RESBY['bluemesa']; if(!bm)return '';
  const rd=readingOf(bm);
  if(rd.pm==null)return '';
  const src=rd.kind==='reading'?'Colorado DWR telemetry':rd.kind==='obs'?(bm.s||'published reading'):'estimate';
  return sec('bluemesa','The largest lake entirely in Colorado','Blue Mesa',
    `<div class="bignum"><div class="bignum-v" style="color:${rampText(rd.pm)}">${rd.pm}%</div>
       <div class="bignum-lab">${W(`of the median for the week: {{Blue Mesa Reservoir}} ${readingWhen(rd)}, holding ${af(rd.sto)} acre-feet (${src}).`)}</div></div>`);
}
/* This winter's snow on the fixed SNOTEL panel, against each reporting
   site's median for that day (data/live.json `snow`, scripts/fetch_live.py).
   The block carries its own date; a day it was not refreshed shows that date. */
function secSnowToday(){
  const s=LIVE_META.snow; if(!s||s.swe==null)return '';
  const when=fmtDay(s.asOf,true), inch=v=>v.toFixed(1)+' in';
  const big=s.pct!=null
    ?`<div class="bignum"><div class="bignum-v" style="color:${rampText(s.pct)}">${s.pct}%</div>
       <div class="bignum-lab">of the median for ${when}: <b>${inch(s.swe)}</b> of water on average, against a median of ${inch(s.med)} for that day (NRCS SNOTEL).</div></div>`
    :`<div class="bignum"><div class="bignum-v">${inch(s.swe)}</div>
       <div class="bignum-lab">of water on average on ${when} (NRCS SNOTEL). The sites’ median for that day is ${s.med!=null?inch(s.med):'not known'}, so no percent is given.</div></div>`;
  return sec('snowtoday','Snow so far','Water year '+s.wy+', snow so far',
    `${big}
     <ul class="lr-list lr-cap">
       <li>${s.reporting} of the ${s.panel} panel sites reported on ${fmtDay(s.asOf)}. A site with no reading that day is left out, not estimated.</li>
       ${s.years?`<li>Median: each site’s own reading on that calendar day, water years ${s.years[0]} to ${s.years[1]}.</li>`:''}
       <li>The panel: the same ${s.panel} long-record sites as <a href="graphs.html#lr-snowdecades">the snowpack by decade</a>.</li>
     </ul>`);
}
/* Lake Powell's newest daily record, 30 September and a year earlier
   (data/live.json `powell`, USBR Upper Colorado hydrodata). Recorded rows
   and their differences only; a missing row says "no reading". */
function secPowellToday(){
  const P=LIVE_META.powell; if(!P||!P.now)return '';
  const M=v=>(v/1e6).toFixed(2)+'M';
  const ft=v=>v!=null?v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' ft':'no elevation reading';
  const n=P.now;
  const diff=(a,b,unit)=>{const d=a-b;return (d>=0?'up ':'down ')+(unit==='ft'?Math.abs(d).toFixed(2)+' ft':af(Math.abs(d))+' acre-feet');};
  const vs=(o,label)=>{
    if(!o)return `<li>${label}: no reading.</li>`;
    const e=n.elev!=null&&o.elev!=null?`, ${diff(n.elev,o.elev,'ft')}`:'';
    return `<li>${label}, ${fmtDay(o.date)}: ${M(o.sto)} acre-feet at ${ft(o.elev)}. Since then: <b>${diff(n.sto,o.sto)}</b>${e}.</li>`;
  };
  return sec('powelltoday','Lake Powell','Lake Powell, '+fmtDay(n.date,true),
    `<div class="bignum"><div class="bignum-v">${M(n.sto)}</div>
       <div class="bignum-lab">${W(`acre-feet in {{Lake Powell}} on ${fmtDay(n.date)}, water surface at ${ft(n.elev)} (USBR daily record).`)}</div></div>
     <ul class="lr-list lr-cap">
       ${vs(P.sep30,'End of water year 2026')}
       ${vs(P.yearAgo,'A year earlier')}
       <li>Every September since 1963: <a href="graphs.html#lr-powell">the graph</a>.</li>
     </ul>`);
}
function renderToday(){
  const home=curTap?curTap.hb:null;
  const el=document.getElementById('today-body');
  el.innerHTML=heroToday()+(LIVE_META.day?secBasinsToday(home)+secSnowToday()+secPowellToday()+secBlueMesa():'');
  if(window.CW_HISTORY)CW_HISTORY.mountAll(el);
  wireBasinExplorer(home);
}
/* Your reservoirs, newest reading each, dated where it is not today's */
function secTapToday(tap,zip){
  const home=slopeOf(tap.hb);
  const across=[], same=[];
  (tap.res||[]).forEach(id=>{const r=RESBY[id]; if(!r)return; (slopeOf(r.b)!==home?across:same).push(r);});
  const sup=across.concat(same).filter(r=>!r.fc);
  const totCap=sup.reduce((s,r)=>s+r.cap,0);
  const nToday=sup.filter(r=>readingOf(r).today).length;
  const approx=tap._approx
    ? `<p class="lr-p lr-aside">${W(`ZIP ${tap.zip||zip}’s exact provider is not mapped yet, so this shows the nearest system that is, <b>${tap.prov}</b>, for the regional picture. Your provider, and near the Divide sometimes the basin, may differ.`)}</p>`
    : '';
  const fc=(tap.fcres&&tap.fcres.length)
    ? `<p class="fc-note">${W(`The big lakes you see nearby (${tap.fcres.map(id=>cleanName(RESBY[id].n)).join(', ')}) are flood-control reservoirs, not your supply.`)}</p>`
    : '';
  return sec('tap','Your reservoirs','Your reservoirs today',
    approx+`<p class="lr-p">${LIVE_META.day?`<b>${nToday} of ${sup.length}</b> of ${tap.prov}’s supply reservoirs reported today (${fmtDay(LIVE_META.day)}).`
        :`The daily readings are not loaded, so none of these is today’s.`}
       A reservoir with no reading today shows its last one, with its date.</p>
     ${glassGroup('Across the Divide: West Slope',across,totCap)}
     ${glassGroup(home==='w'?'From your own basin':'From your side of the mountains',same,totCap)}
     ${fc}
     <p class="lr-p lr-aside"><a href="map.html#zip=${zip}">See it on the detailed map →</a></p>`);
}
function localHero(tap,zip){
  const b=BASINS.find(x=>x.id===tap.hb);
  return `<header class="lr-hero lr-hero2"><p class="lr-eyebrow">Your water · ZIP ${zip}</p>
       <h1 class="lr-title">${tap._approx?'Near '+tap.city:tap.city}</h1>
       <p class="lr-servedby">${tap._approx?'Nearest mapped system: ':'Served by '}<b>${tap.prov}</b> · ${b.n} basin</p></header>`;
}

/* =====================================================================
   GRAPHS — the charts on one page, each with its caption and its table.
   It loads no daily readings, so nothing on it can drift into the new year.
   ===================================================================== */
function renderGraphs(){
  const el=document.getElementById('graphs-body');
  el.innerHTML=`<header class="lr-hero"><p class="lr-eyebrow">Colorado water · graphs</p>
       <h1 class="lr-title">Graphs</h1>
       <p class="lr-servedby">Snowpack and Lake Powell on the record · each basin through water year 2026</p></header>`
    +secSnowSeason()+secSnowDecades()+secPowell()+secSnowInOut();
  if(window.CW_HISTORY)CW_HISTORY.mountAll(el);
  const pk=document.getElementById('snowin-pick'), body=document.getElementById('snowin-body');
  if(pk&&body)pk.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    pk.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    body.innerHTML=snowInOutBlock(b.dataset.basin);
    if(window.CW_HISTORY)CW_HISTORY.mountAll(body);
  }));
}


/* =====================================================================
   SHARED WIRING
   ===================================================================== */
function wireBasinExplorer(home){
  const bx=document.getElementById('basin-explorer'); if(!bx)return;
  const sel=document.getElementById('basin-sel');
  bx.querySelectorAll('.sbasin').forEach(p=>{
    const pick=()=>{
      curSel=p.dataset.basin;
      bx.querySelectorAll('.sbasin').forEach(x=>{
        x.classList.toggle('sel',x===p);
        x.setAttribute('aria-pressed',String(x===p));
      });
      if(sel)sel.innerHTML=basinSummaryHTML(curSel,home);};
    p.addEventListener('click',pick);
    p.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pick();}});
  });
  const svg=bx.querySelector('svg.basinmap');
  if(svg&&window.CW_CHARTS)CW_CHARTS.markHover(svg,{container:bx});
}
function renderLocal(tap,zip){
  const el=document.getElementById('local-body');
  if(!el)return;
  el.hidden=false;
  el.innerHTML=localHero(tap,zip)+secTapToday(tap,zip)+secYourBasins(tap);
  if(window.CW_HISTORY)CW_HISTORY.mountAll(el);
  /* on a phone the maps are wider than the screen: open each one centred */
  el.querySelectorAll('.mapscroll').forEach(m=>{m.scrollLeft=(m.scrollWidth-m.clientWidth)/2;});
  /* the basin maps and step-downs are string-built; their tooltips attach
     to the inserted DOM via the shared delegated hover */
  el.querySelectorAll('.cw-hover').forEach(box=>{
    const svg=box.querySelector('svg');
    if(svg)window.CW_CHARTS.markHover(svg,{container:box});
  });
}

/* ---------- entry wiring (Today) ---------- */
function msg(t){const el=document.getElementById('zipmsg');if(el)el.textContent=t;}
function choosePlace(tap,zip,scroll){
  curTap=tap; curZip=zip;
  renderToday();                 /* re-render so the map marks the home basin */
  renderLocal(tap,zip);
  history.replaceState(null,'','#'+zip);
  if(scroll!==false){
    const t=document.getElementById('local-body');
    if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
  }
}
function submitZip(){
  const z=(document.getElementById('zip').value||'').trim();
  if(!/^\d{5}$/.test(z)){msg('five digits, e.g. 80302');return;}
  const t=zipLookup(z);
  if(!t){msg(/^8[01]/.test(z)
    ?'that ZIP is not mapped yet. Try a nearby city below'
    :'this covers Colorado, but wherever you are, your tap has a watershed too');return;}
  msg('');
  choosePlace(t,z);
}
function wireZip(){
  const go=document.getElementById('zipgo'), zi=document.getElementById('zip');
  if(!go||!zi)return;
  go.addEventListener('click',submitZip);
  zi.addEventListener('keydown',e=>{if(e.key==='Enter')submitZip();});
  const cc=document.getElementById('citychips');
  if(!cc)return;
  cc.innerHTML=STORY_CITIES.map(c=>{
    const bn=(BASINS.find(x=>x.id===c.b)||{}).n||'';
    const hue=(typeof BASIN_HUE!=='undefined'&&BASIN_HUE[c.b])||'#8FA6B2';
    return `<button class="citychip" data-tap="${c.tap}" data-zip="${c.zip}" title="${c.label} · ${bn} basin">`
      +`<span class="cc-city">${c.label}</span>`
      +`<span class="cc-basin"><i style="background:${hue}"></i>${bn}</span></button>`;
  }).join('');
  cc.querySelectorAll('.citychip').forEach(b=>b.addEventListener('click',()=>{
    const t=TAPS.find(x=>x.id===b.dataset.tap);
    if(t){document.getElementById('zip').value=b.dataset.zip;msg('');choosePlace(t,b.dataset.zip);}
  }));
}

/* ---------- history + boot ---------- */
/* #80302 and #zip=80302 open that ZIP's water, as old links always did */
function syncFromHash(){
  const h=location.hash.replace(/^#/,'');
  const zip=/^\d{5}$/.test(h)?h:((h.match(/(?:^|&)zip=(\d{5})/)||[])[1]);
  if(zip){
    const t=zipLookup(zip);
    if(t){curTap=t;curZip=zip;
      const zi=document.getElementById('zip'); if(zi)zi.value=zip;
      renderToday();renderLocal(t,zip);return;}
  }
  curTap=null;curZip=null;
  renderToday();
  const el=document.getElementById('local-body'); if(el){el.hidden=true;el.innerHTML='';}
}
/* an anchor into JS-built content (#lr-powell, #snowin-colorado) can only be
   honoured once that content exists */
function scrollToHashOnce(){
  const h=location.hash.replace(/^#/,'');
  if(!h||/^\d{5}$/.test(h)||/=/.test(h))return;
  const t=document.getElementById(h)||(h.startsWith('snowin-')&&document.getElementById('lr-snowin'));
  if(t&&t.scrollIntoView)t.scrollIntoView({block:'start'});
}
if(PAGE==='today'){
  wireZip();
  window.addEventListener('popstate',syncFromHash);
  window.addEventListener('cw-live',ev=>{
    const d=(ev&&ev.detail)||{};
    if(!d.gages&&!d.reservoirs){
      /* nothing came: Today says so instead of showing yesterday as today */
      liveState='failed';
      renderToday();
      return;
    }
    liveState='ok';
    /* remember which table views the reader opened, restore them after */
    const open=[...document.querySelectorAll('details.lr-table[open]')]
      .map(x=>x.id).filter(Boolean);
    renderToday();
    if(curTap)renderLocal(curTap,curZip);
    open.forEach(id=>{const x=document.getElementById(id);if(x)x.setAttribute('open','');});
  });
  syncFromHash();
}else if(PAGE==='graphs')renderGraphs();
scrollToHashOnce();
})();

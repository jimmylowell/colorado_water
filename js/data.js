"use strict";
/* =====================================================================
   PALETTE — seven hues, reused only between systems that never mix
   ===================================================================== */
const H={blue:'#2F6BFF',cyan:'#00D6E6',green:'#2FD94F',lime:'#C6E01A',orange:'#FF8A2B',red:'#FF3355',magenta:'#C24BFF'};

/* =====================================================================
   RESERVOIRS  (c:'obs' = published reading; c:'est' = basin-scaled)
   ===================================================================== */
const RES=[
 {id:'granby',dwr:'GRARESCO',n:'Lake Granby',lat:40.150,lon:-105.910,cap:539758,sto:366074,pm:84,b:'colorado',r:'Colorado River',c:'obs',d:'7 Jun 2026',s:'USBR ARCWEB'},
 {id:'shadow',dwr:'SHARESCO',n:'Shadow Mountain',lat:40.222,lon:-105.848,cap:18369,sto:17450,pm:99,b:'colorado',r:'Colorado River',c:'est'},
 {id:'willow',dwr:'WILRESCO',n:'Willow Creek Res.',lat:40.143,lon:-106.018,cap:10553,sto:7280,pm:80,b:'colorado',r:'Willow Creek',c:'est'},
 {id:'wmsfork',dwr:'WLFRESCO',n:'Williams Fork Res.',lat:39.958,lon:-106.203,cap:96822,sto:42094,pm:56,b:'colorado',r:'Williams Fork',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'wolford',n:'Wolford Mountain',lat:40.100,lon:-106.340,cap:65985,sto:41400,pm:80,b:'colorado',r:'Muddy Creek',c:'est'},
 {id:'greenmtn',dwr:'GRERESCO',n:'Green Mountain',lat:39.880,lon:-106.330,cap:154645,sto:34947,pm:50,b:'colorado',r:'Blue River',c:'obs',d:'22 Jul 2026',s:'USBR via Snoflo'},
 {id:'dillon',dwr:'DILRESCO',n:'Dillon Reservoir',lat:39.610,lon:-106.060,cap:257304,sto:199482,pm:82,b:'colorado',r:'Blue River',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'ruedi',dwr:'RUERESCO',n:'Ruedi Reservoir',lat:39.362,lon:-106.820,cap:102373,sto:70170,pm:102,b:'colorado',r:'Fryingpan River',c:'obs',d:'15 Jul 2026',s:'USBR via Snoflo'},
 {id:'homestake',dwr:'HOMRESCO',n:'Homestake Res.',lat:39.420,lon:-106.420,cap:43600,sto:19355,pm:49,b:'colorado',r:'Homestake Creek',c:'est'},
 {id:'vega',n:'Vega Reservoir',lat:39.230,lon:-107.790,cap:33171,sto:23900,pm:80,b:'colorado',r:'Plateau Creek',c:'est'},
 {id:'riflegap',dwr:'RIFRESCO',n:'Rifle Gap',lat:39.630,lon:-107.750,cap:13600,sto:3200,pm:26,b:'colorado',r:'Rifle Creek',c:'est'},
 {id:'taylor',n:'Taylor Park Res.',lat:38.820,lon:-106.600,cap:106225,sto:66900,pm:70,b:'gunnison',r:'Taylor River',c:'est'},
 {id:'bluemesa',dwr:'BLMRESCO',n:'Blue Mesa Res.',lat:38.460,lon:-107.200,cap:940700,sto:259379,pm:54,b:'gunnison',r:'Gunnison River',c:'obs',d:'17 Jul 2026',s:'USBR via Snoflo'},
 {id:'morrow',n:'Morrow Point',lat:38.480,lon:-107.420,cap:117190,sto:114834,pm:99,b:'gunnison',r:'Gunnison River',c:'obs',d:'29 Jun 2026',s:'USBR'},
 {id:'crystalg',n:'Crystal Reservoir',lat:38.510,lon:-107.580,cap:25236,sto:22700,pm:97,b:'gunnison',r:'Gunnison River',c:'est'},
 {id:'paonia',n:'Paonia Reservoir',lat:38.990,lon:-107.340,cap:20950,sto:13200,pm:70,b:'gunnison',r:'N. Fork Gunnison',c:'est'},
 {id:'ridgway',n:'Ridgway Reservoir',lat:38.200,lon:-107.750,cap:84590,sto:53300,pm:70,b:'gunnison',r:'Uncompahgre River',c:'est'},
 {id:'crawford',n:'Crawford Res.',lat:38.710,lon:-107.600,cap:14395,sto:9070,pm:70,b:'gunnison',r:'Smith Fork',c:'est'},
 {id:'stagecoach',n:'Stagecoach Res.',lat:40.280,lon:-106.860,cap:33275,sto:23300,pm:78,b:'yampa',r:'Yampa River',c:'est'},
 {id:'steamboatl',dwr:'STELAKCO',n:'Steamboat Lake',lat:40.790,lon:-106.950,cap:26000,sto:18200,pm:78,b:'yampa',r:'Willow Creek',c:'est'},
 {id:'elkhead',n:'Elkhead Reservoir',lat:40.550,lon:-107.400,cap:25610,sto:17900,pm:78,b:'yampa',r:'Elkhead Creek',c:'est'},
 {id:'mcphee',dwr:'MCPRESCO',n:'McPhee Reservoir',lat:37.550,lon:-108.600,cap:381195,sto:210000,pm:69,b:'sw',r:'Dolores River',c:'est'},
 {id:'vallecito',dwr:'VALRESCO',n:'Vallecito Res.',lat:37.380,lon:-107.570,cap:129700,sto:71500,pm:69,b:'sw',r:'Los Pinos River',c:'est'},
 {id:'lemon',n:'Lemon Reservoir',lat:37.380,lon:-107.660,cap:40146,sto:22100,pm:69,b:'sw',r:'Florida River',c:'est'},
 {id:'nighthorse',dwr:'BASRESCO',n:'Lake Nighthorse',lat:37.230,lon:-107.900,cap:123541,sto:117000,pm:97,b:'sw',r:'Animas (pumped)',c:'est'},
 {id:'navajo',n:'Navajo Reservoir',lat:37.000,lon:-107.400,cap:1708600,sto:969000,pm:70,b:'sw',r:'San Juan River',c:'obs',d:'1 Jul 2026',s:'USBR UC Region'},
 {id:'riogrande',dwr:'RIORESCO',n:'Rio Grande Res.',lat:37.730,lon:-107.270,cap:52192,sto:34500,pm:86,b:'rio',r:'Rio Grande',c:'est'},
 {id:'platoro',dwr:'PLARESCO',n:'Platoro Reservoir',lat:37.350,lon:-106.530,cap:59570,sto:39400,pm:86,b:'rio',r:'Conejos River',c:'est'},
 {id:'sanchez',dwr:'SANRESCO',n:'Sanchez Reservoir',lat:37.100,lon:-105.420,cap:103000,sto:2451,pm:4,b:'rio',r:'Ventero Creek',c:'est'},
 {id:'turquoise',dwr:'TURQLACO',n:'Turquoise Lake',lat:39.250,lon:-106.400,cap:129432,sto:94500,pm:91,b:'arkansas',r:'Lake Fork Arkansas',c:'est'},
 {id:'twinlakes',dwr:'TWIRESCO',n:'Twin Lakes',lat:39.080,lon:-106.350,cap:141000,sto:103000,pm:91,b:'arkansas',r:'Lake Creek',c:'est'},
 {id:'pueblo',n:'Pueblo Reservoir',lat:38.260,lon:-104.720,cap:357000,sto:196000,pm:93,b:'arkansas',r:'Arkansas River',c:'est'},
 {id:'trinidad',n:'Trinidad Lake',lat:37.140,lon:-104.600,cap:114000,sto:22800,pm:52,b:'arkansas',r:'Purgatoire River',c:'est'},
 {id:'johnmartin',dwr:'JMRCADCO',n:'John Martin Res.',lat:38.070,lon:-102.930,cap:616000,sto:31000,pm:41,b:'arkansas',r:'Arkansas River',c:'est'},
 {id:'antero',n:'Antero Reservoir',lat:39.000,lon:-105.900,cap:20122,sto:16100,pm:90,b:'platte',r:'South Platte River',c:'est'},
 {id:'spinney',dwr:'SPIRESCO',n:'Spinney Mtn Res.',lat:38.972,lon:-105.622,cap:53651,sto:25239,pm:66,b:'platte',r:'South Platte River',c:'est'},
 {id:'elevenmile',n:'Eleven Mile Canyon',lat:38.930,lon:-105.480,cap:97779,sto:98664,pm:104,b:'platte',r:'South Platte River',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'cheesman',dwr:'CHERESCO',n:'Cheesman Reservoir',lat:39.200,lon:-105.270,cap:79064,sto:59114,pm:88,b:'platte',r:'South Platte River',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'strontia',dwr:'STRRESCO',n:'Strontia Springs',lat:39.420,lon:-105.130,cap:7864,sto:6849,pm:95,b:'platte',r:'South Platte River',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'chatfield',dwr:'CHARESCO',n:'Chatfield Res.',lat:39.540,lon:-105.070,cap:28709,sto:24148,pm:92,b:'platte',r:'South Platte River',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 /* fc:1 = USACE flood-control pools — drawn because everyone sees them,
    flagged because nobody drinks them. cap = permanent multipurpose pool,
    not the far larger flood space held empty behind each dam. */
 {id:'cherrycreek',dwr:'CHRRESCO',fc:1,n:'Cherry Creek Res.',lat:39.6506,lon:-104.8543,cap:13077,sto:11381,pm:100,b:'platte',r:'Cherry Creek',c:'obs',d:'22 Jul 2026',s:'USACE dam · DWR telemetry'},
 {id:'bearcreek',dwr:'BCRRESCO',fc:1,n:'Bear Creek Lake',lat:39.6537,lon:-105.1408,cap:1996,sto:899,pm:100,b:'platte',r:'Bear Creek',c:'obs',d:'22 Jul 2026',s:'USACE dam · DWR telemetry'},
 {id:'marston',n:'Marston Reservoir',lat:39.650,lon:-105.080,cap:19108,sto:18265,pm:99,b:'platte',r:'Denver system',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'gross',dwr:'GROSRECO',n:'Gross Reservoir',lat:39.950,lon:-105.360,cap:41811,sto:23389,pm:70,b:'platte',r:'S. Boulder Creek',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'ralston',n:'Ralston Reservoir',lat:39.830,lon:-105.250,cap:10776,sto:10113,pm:98,b:'platte',r:'Ralston Creek',c:'obs',d:'16 Jul 2026',s:'Denver Water CSV'},
 {id:'standley',dwr:'STALAKCO',n:'Standley Lake',lat:39.870,lon:-105.130,cap:42000,sto:33600,pm:90,b:'platte',r:'Clear Creek (div.)',c:'est'},
 {id:'horsetooth',dwr:'HORTOOCO',n:'Horsetooth Res.',lat:40.570,lon:-105.170,cap:156735,sto:141000,pm:96,b:'platte',r:'C-BT terminal',c:'est'},
 {id:'carter',dwr:'CARTERCO',n:'Carter Lake',lat:40.330,lon:-105.220,cap:108900,sto:88200,pm:84,b:'platte',r:'C-BT terminal',c:'obs',d:'Jul 2026',s:'Northern Water via Snoflo'},
 {id:'boyd',n:'Boyd Lake',lat:40.440,lon:-105.050,cap:48871,sto:12200,pm:32,b:'platte',r:'Big Thompson (div.)',c:'est'},
 {id:'jackson',n:'Jackson Lake',lat:40.380,lon:-104.090,cap:35000,sto:27650,pm:79,b:'platte',r:'S. Platte (div.)',c:'est'},
 {id:'prewitt',n:'Prewitt Reservoir',lat:40.630,lon:-103.400,cap:28840,sto:22780,pm:79,b:'platte',r:'S. Platte (div.)',c:'est'},
 {id:'nsterling',n:'North Sterling',lat:40.790,lon:-103.130,cap:74590,sto:58900,pm:79,b:'platte',r:'S. Platte (div.)',c:'est'}
];
const RESBY=Object.fromEntries(RES.map(r=>[r.id,r]));
const RESHUE_FALLBACK={shadow:H.blue,willow:H.blue,wolford:H.blue,riflegap:H.blue,paonia:H.magenta,crawford:H.magenta,
  marston:H.green,ralston:H.cyan,standley:H.lime,prewitt:H.orange};

/* =====================================================================
   HISTORICAL BASIN STORAGE — % of median, end of month, for the whole
   water year (Oct 2025 – Sep 2026). The derived series is PMH_DERIVED in
   js/normals.js (CDSS daily history against each reservoir's own weekly
   median); the hand-anchored PMH_FALLBACK below covers basins with no
   telemetered reservoir. Months after the snapshot are carried forward in
   the fallback and re-derived on each build.
   ===================================================================== */
const MONTHS=['Oct 2025','Nov 2025','Dec 2025','Jan 2026','Feb 2026','Mar 2026','Apr 2026','May 2026','Jun 2026','Jul 2026','Aug 2026','Sep 2026'];
const NOW=11;
/* SNAP_MI is the month the baked reservoir readings (r.sto / r.pm) and the
   base flows (FLOWQ) were taken in. Scaling a snapshot value to another month
   goes through pmFactor/qFactor RELATIVE TO THIS MONTH, not to NOW — once NOW
   moved past the snapshot month the two stopped being the same thing. */
const SNAP_MI=9;
/* the snapshot's as-of date — anything that anchors "now" to the baked data
   reads this rather than hard-coding a date that silently goes stale */
const SNAP_DATE='2026-07-22';
/* which side of the Divide each basin drains — the one WEST list; story,
   map sheet and step-down diagrams all read this */
const WEST=['colorado','gunnison','yampa','sw'];
const slopeOf=b=>WEST.includes(b)?'w':'e';
/* Monthly basin storage % of the median, Oct→Sep.
   The real, derived series is PMH_DERIVED in js/normals.js (built by
   scripts/build_normals.py from CDSS daily history). It carries null for any
   basin with no live-telemetered reservoir (yampa: Steamboat Lake stopped
   reporting in 2022), so we fall back to this hand-anchored series there. */
const PMH_FALLBACK={
 colorado:[91,90,88,88,89,91,93,84,80,80,80,80],
 gunnison:[90,86,79,78,77,76,75,72,70,70,70,70],
 yampa:  [92,89,85,84,83,82,81,80,78,78,78,78],
 sw:     [84,80,77,76,75,74,73,71,69,69,69,69],
 rio:    [118,120,122,121,120,119,118,96,86,86,86,86],
 arkansas:[100,100,100,100,100,99,100,96,91,91,91,91],
 platte: [98,99,100,100,99,100,93,92,90,90,90,90]
};
const PMH=(function(){
 const out={};
 for(const b in PMH_FALLBACK){
  const d=(typeof PMH_DERIVED!=='undefined')&&PMH_DERIVED[b];
  out[b]=(d&&d.length===PMH_FALLBACK[b].length&&d.every(v=>v!=null))
    ? d.map(v=>Math.round(v)) : PMH_FALLBACK[b].slice();
 }
 return out;
})();
/* Statewide streamflow % of normal by month, Oct→Sep. Derived by
   scripts/build_normals.py as FLOWPCT_DERIVED: for each month, the sum of
   daily flow at the mapped gages over the sum of their weekly medians — the
   same arithmetic the map's old headline strip used. The hand
   series below is the pre-derivation fallback, kept only for a build that
   could not fetch the gage record. Drives the timeline animation (qFactor). */
const FLOWPCT_FALLBACK=[55,50,48,45,46,135,70,55,34,44,54,55];
const FLOWPCT=(typeof FLOWPCT_DERIVED!=='undefined'&&FLOWPCT_DERIVED.length===MONTHS.length
  &&FLOWPCT_DERIVED.every(v=>v>0))?FLOWPCT_DERIVED.slice():FLOWPCT_FALLBACK.slice();
/* LIVE_STO is filled by live.js with {sto, asOf} per reservoir id when a
   fresh DWR telemetry reading arrives; the snapshot stands otherwise.
   LIVE_DELTA holds the week's storage trend as cfs (+ = drawing down). */
const LIVE_STO={};
const LIVE_DELTA={};
/* LIVE_META.day is the newest reading date in data/live.json (YYYY-MM-DD),
   set by live.js. A figure is called "today's" only when its own reading is
   from that day; any other reading carries its own date. */
const LIVE_META={day:null,generated:null,snow:null,powell:null};
/* "2026-11-22" -> "22 Nov 2026" (or "22 November 2026" with long=true);
   a date already written out ("16 Jul 2026") is returned as it is */
function fmtDay(s,long){
  if(!s)return '';
  if(!/^\d{4}-\d\d-\d\d$/.test(s))return s;
  return new Date(s+'T12:00:00').toLocaleDateString('en-GB',
    {day:'numeric',month:long?'long':'short',year:'numeric'});
}
/* the water year a date falls in, and its day number (1 October = day 1) */
function wyDay(s){
  const d=new Date(s+'T12:00:00');
  const y=d.getMonth()>=9?d.getFullYear():d.getFullYear()-1;
  return {wy:y+1,day:Math.floor((d-new Date(y,9,1,12))/864e5)+1};
}
function pmFactor(b,mi){ return (PMH[b]?PMH[b][mi]/PMH[b][SNAP_MI]:1); }
/* week-of-year index 0..51, matching the baked weekly medians in normals.js */
function weekIdx(d){ d=d||new Date();
  const day=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);
  return Math.max(0,Math.min(51,Math.floor((day-1)/7))); }
/* this-week baked median storage (AF) for a reservoir, or null if none baked */
function resMedianNow(r){
  const s=(typeof RES_NORMALS!=='undefined')&&RES_NORMALS[r.id];
  return s?s[weekIdx()]:null;
}
/* this-week baked median streamflow (cfs) for a USGS gage id, or null */
function gageMedianNow(site){
  const s=(typeof GAGE_NORMALS!=='undefined')&&GAGE_NORMALS[site];
  return s?s[weekIdx()]:null;
}
/* The agency's flags on each gage's newest reading, from data/live.json
   gage_flags: GAGE_FLAGS[site] = {src:'usgs'|'dwr', flags:[{code,text}]}.
   A reading flagged anything but A (approved) or P (provisional) carries a
   note in the agency's own words, linked to where the agency defines it.
   Nothing is decided from a flag: the reading is shown as recorded. */
const GAGE_FLAGS={};
const FLAG_DEFS={
  dwr:{who:'DWR',url:'https://dwr.state.co.us/Rest/GET/api/v2/referencetables/stationflags/?format=json&dataSource=DWR'},
  usgs:{who:'USGS',url:'https://waterservices.usgs.gov/docs/instantaneous-values/instantaneous-values-details/'}};
function gageFlagged(site){
  const g=GAGE_FLAGS[site];
  return g?(g.flags||[]).filter(f=>f&&f.code&&f.code!=='A'&&f.code!=='P'):[];
}
/* "DWR flag O", for tight labels */
function gageFlagShort(site){
  const fl=gageFlagged(site);
  return fl.length?FLAG_DEFS[GAGE_FLAGS[site].src].who+' flag '+fl.map(f=>f.code).join(', '):'';
}
/* "DWR flag O: Original data as collected by the data collection platform" */
function gageFlagText(site){
  const fl=gageFlagged(site);
  if(!fl.length)return '';
  const who=FLAG_DEFS[GAGE_FLAGS[site].src].who;
  return fl.map(f=>who+' flag '+f.code+(f.text?': '+f.text:'')).join('; ');
}
const escAttr=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
/* the same, as a link to the agency's definitions */
function gageFlagNote(site){
  const t=gageFlagText(site);
  return t?`<a class="flagnote" href="${FLAG_DEFS[GAGE_FLAGS[site].src].url}" target="_blank" rel="noopener">${escAttr(t)}</a>`:'';
}
function gageFlagCount(){return Object.keys(GAGE_FLAGS).filter(s=>gageFlagged(s).length).length;}
/* where a gage's weekly median comes from, and its years, in words */
function gageMedianSource(site){
  const m=(typeof GAGE_NORMALS_SRC!=='undefined')&&GAGE_NORMALS_SRC[site];
  if(m){const ab=m.src.replace(/^CDSS /,'');
    return `Colorado DWR’s published daily record (CDSS station ${ab}), ${m.from} to ${m.to.slice(0,4)}, since USGS stopped publishing this gage`;}
  return `USGS daily values from 1991`;
}
function stoAt(r,mi){
  if(mi===NOW&&LIVE_STO[r.id])return Math.min(r.cap*1.05,LIVE_STO[r.id].sto);
  return Math.min(r.cap*1.02, r.sto*pmFactor(r.b,mi));
}
function pmAt(r,mi){
  if(mi===NOW&&LIVE_STO[r.id]){
    const med=resMedianNow(r);
    if(med>0)return Math.round(LIVE_STO[r.id].sto/med*100);      /* derived: live ÷ real median */
    if(r.pm>0&&r.sto>0)return Math.round(LIVE_STO[r.id].sto/(r.sto/(r.pm/100))*100);
  }
  return Math.round(r.pm*pmFactor(r.b,mi));
}
function qFactor(mi){ return FLOWPCT[mi]/FLOWPCT[SNAP_MI]; }
/* What can honestly be said about a reservoir now: its newest reading and
   that reading's date. kind 'reading' = DWR telemetry from data/live.json
   (today = from the newest day); 'obs' = the published reading of the July
   snapshot, with its date; 'est' = the snapshot's basin-scaled estimate.
   Nothing is scaled forward to another month here. */
function readingOf(r){
  const L=LIVE_STO[r.id];
  if(L){
    const nr=(typeof RES_NORMALS!=='undefined')&&RES_NORMALS[r.id];
    const med=nr?nr[weekIdx(new Date(L.asOf+'T12:00:00'))]:null;
    let pm=null;
    if(med>0)pm=Math.round(L.sto/med*100);
    else if(r.pm>0&&r.sto>0)pm=Math.round(L.sto/(r.sto/(r.pm/100))*100);
    return {sto:Math.min(r.cap*1.05,L.sto),pm,date:L.asOf,
      today:!!LIVE_META.day&&L.asOf===LIVE_META.day,kind:'reading'};
  }
  if(r.c==='obs'&&r.d)return {sto:r.sto,pm:r.pm,date:r.d,today:false,kind:'obs'};
  return {sto:r.sto,pm:r.pm,date:SNAP_DATE,today:false,kind:'est'};
}
/* how a reading's date is said beside its figure */
function readingWhen(rd){
  if(rd.today)return 'today';
  return rd.kind==='est'?'estimate for '+fmtDay(rd.date):'on '+fmtDay(rd.date);
}
/* ---- Recorded readings only (docs/design.md) ----
   Each of these returns a recorded reading with its date, or null. Nothing
   is scaled from another month, another reservoir or a basin's ratio. */
const DAY_MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* "2026-07-16" or "16 Jul 2026" -> "2026-07-16"; a date with no day -> null */
function isoDay(s){
  if(!s)return null;
  if(/^\d{4}-\d\d-\d\d$/.test(s))return s;
  const m=/^(\d{1,2}) ([A-Z][a-z]{2}) (\d{4})$/.exec(s);
  if(!m||DAY_MON.indexOf(m[2])<0)return null;
  return m[3]+'-'+String(DAY_MON.indexOf(m[2])+1).padStart(2,'0')+'-'+m[1].padStart(2,'0');
}
/* the month index (0..11 of MONTHS) a date names, or -1 */
function monthOfDay(s){
  if(!s)return -1;
  const iso=isoDay(s);
  const key=iso?DAY_MON[+iso.slice(5,7)-1]+' '+iso.slice(0,4):(/^([A-Z][a-z]{2}) (\d{4})$/.test(s)?s:'');
  return MONTHS.indexOf(key);
}
/* the reservoir's own weekly median (acre-feet) for the week of a date, or null */
function medAt(r,dateStr){
  const nr=(typeof RES_NORMALS!=='undefined')&&RES_NORMALS[r.id];
  const iso=isoDay(dateStr);
  if(!nr||!iso)return null;
  const m=nr[weekIdx(new Date(iso+'T12:00:00'))];
  return m>0?m:null;
}
function pctOf(r,sto,dateStr){const m=medAt(r,dateStr);return m?Math.round(sto/m*100):null;}
/* DWR telemetry from data/live.json, with its date; nothing else */
function recToday(r){
  const L=LIVE_STO[r.id];
  if(!L||!(L.sto>0))return null;
  return {sto:L.sto,pm:pctOf(r,L.sto,L.asOf),date:L.asOf,
    today:!!LIVE_META.day&&L.asOf===LIVE_META.day,kind:'reading'};
}
/* the published reading typed in the July snapshot (c:'obs'), or null */
function lastPublished(r){
  return (r.c==='obs'&&r.d&&r.sto>0)?{sto:r.sto,pm:pctOf(r,r.sto,r.d),date:r.d,src:r.s||'',kind:'obs'}:null;
}
/* month mi of water year 2026: the CDSS month-end reading, else the
   published reading when its date falls in that month, else null */
function recMonth(r,mi){
  const e=(typeof RES_MONTH_END!=='undefined')&&RES_MONTH_END.res[r.id]&&RES_MONTH_END.res[r.id][mi];
  if(e)return {sto:e.v,pm:pctOf(r,e.v,e.d),date:e.d,today:false,kind:'month',src:'CDSS daily storage'};
  const p=lastPublished(r);
  if(p&&monthOfDay(p.date)===mi)return Object.assign({today:false},p);
  return null;
}
/* one basin in month mi, shaped like basinToday: storage summed over the
   supply reservoirs with a month-end reading and a median, over the sum of
   those medians; how many reported of how many */
function basinMonth(bid,mi){
  const inb=RES.filter(r=>(bid==='all'||r.b===bid)&&!r.fc);
  let sto=0,med=0,n=0;
  if(typeof RES_MONTH_END!=='undefined')inb.forEach(r=>{
    const e=RES_MONTH_END.res[r.id]&&RES_MONTH_END.res[r.id][mi]; if(!e)return;
    const m=medAt(r,e.d); if(!m)return;
    sto+=e.v; med+=m; n++;
  });
  const cap=inb.reduce((s,r)=>s+r.cap,0);
  return {pct:med>0?Math.round(sto/med*100):null,n,count:inb.length,sto,med,cap};
}
/* One basin from the newest day's readings only: storage summed over the
   reservoirs that reported that day, against the sum of their medians for
   that week. Reservoirs with no reading that day are left out and counted. */
function basinToday(bid){
  const inb=RES.filter(r=>(bid==='all'||r.b===bid)&&!r.fc);
  let sto=0,med=0,n=0;
  if(LIVE_META.day)inb.forEach(r=>{
    const L=LIVE_STO[r.id]; if(!L||L.asOf!==LIVE_META.day)return;
    const nr=(typeof RES_NORMALS!=='undefined')&&RES_NORMALS[r.id];
    const m=nr?nr[weekIdx(new Date(L.asOf+'T12:00:00'))]:null;
    if(!(m>0))return;
    sto+=L.sto; med+=m; n++;
  });
  const cap=inb.reduce((s,r)=>s+r.cap,0);
  return {pct:med>0?Math.round(sto/med*100):null,n,count:inb.length,sto,med,cap};
}
/* one basin summary — story.js (Act 1 panel, Act 2 stats) and the map's
   basin sheet each used to recompute this with subtly different fallbacks */
function basinStats(bid,mi){
  if(mi==null)mi=NOW;
  const pct=Math.round(PMH[bid]?PMH[bid][mi]:100);
  const inb=RES.filter(r=>r.b===bid&&!r.fc);
  const cap=inb.reduce((s,r)=>s+r.cap,0);
  const below=inb.filter(r=>pmAt(r,mi)<95).length;
  const largest=inb.slice().sort((a,c)=>c.cap-a.cap)[0]||null;
  return {pct,count:inb.length,cap,below,largest};
}

/* =====================================================================
   GEOGRAPHIC LAYER
   ===================================================================== */
const RIVERS=[
 {n:'Colorado River',src:'h_co',blendTo:'x_utah',w:3.2,b:'colorado',p:[[40.25,-105.83],[40.15,-105.92],[40.09,-106.02],[40.06,-106.39],[39.85,-106.65],[39.66,-107.07],[39.55,-107.32],[39.53,-107.78],[39.45,-108.05],[39.33,-108.22],[39.11,-108.36],[39.07,-108.57],[39.16,-108.73],[39.20,-109.05]]},
 {n:'Blue River',src:'h_bl',w:1.8,b:'colorado',p:[[39.42,-106.06],[39.48,-106.04],[39.61,-106.06],[39.72,-106.10],[39.88,-106.33],[40.06,-106.39]]},
 {n:'Fraser River',src:'h_fr',w:1.3,b:'colorado',p:[[39.89,-105.78],[39.94,-105.82],[39.99,-105.86],[40.06,-105.92],[40.09,-106.00]]},
 {n:'Williams Fork',src:'h_wf',w:1.3,b:'colorado',p:[[39.80,-106.05],[39.90,-106.16],[39.96,-106.20],[40.03,-106.28]]},
 {n:'Eagle River',src:'h_eg',w:1.6,b:'colorado',p:[[39.36,-106.31],[39.50,-106.38],[39.59,-106.43],[39.63,-106.52],[39.65,-106.83],[39.65,-106.95],[39.66,-107.07]]},
 {n:'Roaring Fork',src:'h_rf',w:1.8,b:'colorado',p:[[39.11,-106.56],[39.19,-106.82],[39.30,-106.95],[39.37,-107.03],[39.40,-107.21],[39.48,-107.28],[39.55,-107.32]]},
 {n:'Fryingpan R.',hue:H.red,w:1.1,b:'colorado',p:[[39.32,-106.58],[39.36,-106.82],[39.37,-107.03]]},
 {n:'Crystal River',hue:H.red,w:1.1,b:'colorado',p:[[39.07,-107.19],[39.19,-107.24],[39.30,-107.22],[39.40,-107.21]]},
 {n:'Plateau Creek',src:'h_pl',w:1.0,b:'colorado',p:[[39.23,-107.79],[39.20,-108.00],[39.19,-108.20],[39.11,-108.36]]},
 {n:'Gunnison River',src:'h_gu',blendTo:'gu_gj',w:2.4,b:'gunnison',p:[[38.66,-106.85],[38.55,-106.93],[38.46,-107.20],[38.48,-107.42],[38.51,-107.58],[38.57,-107.68],[38.74,-108.07],[38.98,-108.44],[39.06,-108.56]]},
 {n:'Taylor River',hue:H.magenta,w:1.2,b:'gunnison',p:[[38.82,-106.60],[38.75,-106.72],[38.66,-106.85]]},
 {n:'East River',hue:H.magenta,w:1.0,b:'gunnison',p:[[38.87,-106.95],[38.75,-106.90],[38.66,-106.85]]},
 {n:'Uncompahgre R.',src:'h_un',w:1.3,b:'gunnison',p:[[38.02,-107.67],[38.20,-107.75],[38.48,-107.88],[38.62,-108.00],[38.74,-108.07]]},
 {n:'N. Fork Gunnison',hue:H.magenta,w:1.2,b:'gunnison',p:[[38.99,-107.34],[38.87,-107.59],[38.80,-107.72],[38.76,-107.98]]},
 {n:'Yampa River',src:'h_ya',blendTo:'yj2',w:2.0,b:'yampa',p:[[40.28,-106.86],[40.40,-106.85],[40.48,-106.83],[40.52,-107.20],[40.52,-107.55],[40.51,-108.08],[40.44,-108.55],[40.44,-108.98]]},
 {n:'Elk River',src:'h_el',w:1.1,b:'yampa',p:[[40.79,-106.90],[40.65,-106.90],[40.50,-106.86]]},
 {n:'Elkhead Creek',src:'h_eh',w:0.9,b:'yampa',p:[[40.55,-107.40],[40.53,-107.48],[40.52,-107.55]]},
 {n:'Little Snake R.',src:'h_ls',w:1.1,b:'yampa',p:[[41.00,-107.60],[40.80,-107.90],[40.62,-108.20],[40.51,-108.30]]},
 {n:'White River',src:'h_wh',w:1.6,b:'yampa',p:[[39.98,-107.24],[40.04,-107.60],[40.04,-107.91],[40.09,-108.40],[40.09,-108.80],[40.09,-109.05]]},
 {n:'Dolores River',src:'h_do',blendTo:'do1',w:1.6,b:'sw',p:[[37.69,-108.03],[37.47,-108.50],[37.60,-108.63],[38.00,-108.75],[38.30,-108.90],[38.68,-108.98],[38.83,-109.05]]},
 {n:'San Miguel R.',src:'h_sm',w:1.2,b:'sw',p:[[37.94,-107.81],[38.02,-108.06],[38.13,-108.29],[38.22,-108.60],[38.30,-108.88]]},
 {n:'Animas River',src:'h_an',w:1.5,b:'sw',p:[[37.81,-107.66],[37.60,-107.75],[37.44,-107.83],[37.27,-107.88],[36.99,-108.00]]},
 {n:'San Juan River',src:'h_sj',blendTo:'sjj',w:1.7,b:'sw',p:[[37.62,-107.01],[37.45,-107.02],[37.27,-107.01],[37.14,-107.20],[37.00,-107.40]]},
 {n:'Los Pinos R.',src:'h_lp',w:1.0,b:'sw',p:[[37.55,-107.50],[37.38,-107.57],[37.15,-107.60],[37.00,-107.55]]},
 {n:'Piedra River',hue:H.cyan,w:0.9,b:'sw',p:[[37.50,-107.30],[37.30,-107.28],[37.10,-107.28],[37.02,-107.35]]},
 {n:'Rio Grande',src:'h_rg',blendTo:'rgj2',w:2.0,b:'rio',p:[[37.73,-107.27],[37.85,-106.93],[37.67,-106.64],[37.68,-106.35],[37.58,-106.15],[37.47,-105.87],[37.20,-105.70],[36.99,-105.68]]},
 {n:'Conejos River',src:'h_cj',w:1.1,b:'rio',p:[[37.35,-106.53],[37.25,-106.30],[37.15,-106.05],[37.09,-105.90]]},
 {n:'Alamosa River',hue:H.red,w:0.8,b:'rio',p:[[37.35,-106.60],[37.38,-106.20],[37.42,-105.95]]},
 {n:'Arkansas River',src:'h_ar',blendTo:'arj3',w:2.4,b:'arkansas',p:[[39.25,-106.30],[39.18,-106.32],[39.04,-106.27],[38.84,-106.13],[38.53,-105.99],[38.44,-105.24],[38.27,-104.61],[38.05,-103.72],[37.99,-103.54],[38.07,-102.93],[38.09,-102.62],[38.05,-102.05]]},
 {n:'Purgatoire R.',src:'h_pu',w:1.1,b:'arkansas',p:[[37.14,-104.60],[37.17,-104.50],[37.45,-104.10],[37.75,-103.60],[38.05,-103.23]]},
 {n:'Fountain Creek',src:'h_fo',w:1.1,b:'arkansas',p:[[38.95,-104.85],[38.83,-104.82],[38.55,-104.70],[38.27,-104.61]]},
 {n:'Huerfano R.',src:'h_hu',w:0.8,b:'arkansas',p:[[37.70,-105.20],[38.00,-104.80],[38.15,-104.55]]},
 {n:'South Platte R.',src:'h_sp',blendTo:'spj3',w:2.4,b:'platte',p:[[39.00,-105.90],[38.93,-105.48],[39.20,-105.27],[39.28,-105.16],[39.54,-105.07],[39.75,-105.00],[39.98,-104.82],[40.38,-104.60],[40.25,-103.80],[40.62,-103.21],[40.98,-102.26],[41.00,-102.05]]},
 {n:'Cache la Poudre',src:'h_cp',w:1.4,b:'platte',p:[[40.70,-105.85],[40.66,-105.50],[40.59,-105.08],[40.48,-104.85],[40.40,-104.63]]},
 {n:'Big Thompson R.',src:'h_bt',w:1.2,b:'platte',p:[[40.38,-105.62],[40.38,-105.30],[40.40,-105.07],[40.34,-104.72],[40.32,-104.62]]},
 {n:'St. Vrain Creek',src:'h_bo',w:1.1,b:'platte',p:[[40.22,-105.55],[40.18,-105.28],[40.16,-105.10],[40.13,-104.85],[40.15,-104.72]]},
 {n:'S. Boulder Ck',src:'h_bo',w:0.9,b:'platte',p:[[39.95,-105.60],[39.95,-105.36],[39.98,-105.15],[40.02,-104.98]]},
 {n:'Clear Creek',src:'h_cc',w:1.1,b:'platte',p:[[39.71,-105.70],[39.74,-105.45],[39.75,-105.22],[39.78,-105.02]]},
 {n:'Cherry Creek',hue:H.orange,w:0.9,b:'platte',p:[[39.39,-104.75],[39.55,-104.80],[39.65,-104.86],[39.70,-104.94],[39.75,-105.00]]},
 {n:'Bear Creek',hue:H.lime,w:0.9,b:'platte',p:[[39.63,-105.60],[39.65,-105.35],[39.654,-105.14],[39.65,-105.02]]},
 {n:'North Platte R.',hue:'#4C7C8E',w:1.2,b:'platte',p:[[40.55,-106.20],[40.73,-106.28],[40.90,-106.32],[41.00,-106.35]]}
];
const DIVIDE=[[41.00,-106.30],[40.72,-106.42],[40.42,-105.83],[40.25,-105.78],[39.98,-105.72],[39.80,-105.78],[39.66,-105.88],[39.50,-106.10],[39.35,-106.20],[39.12,-106.36],[38.80,-106.42],[38.50,-106.32],[38.20,-106.55],[37.85,-106.70],[37.48,-106.80],[37.20,-106.72],[37.00,-106.62]];

/* Transmountain tunnels drawn on the geographic view.
   f/t: reservoir id or [lat,lon] portal; fb/tb: basins for the filter. */
const MAP_TUNNELS=[
 {n:'Adams Tunnel',hue:H.blue,f:'granby',t:'carter',fb:'colorado',tb:'platte'},
 {n:'Roberts Tunnel',hue:H.green,f:'dillon',t:[39.45,-105.72],fb:'colorado',tb:'platte'},
 {n:'Moffat Tunnel',hue:H.cyan,f:[39.90,-105.77],t:'gross',fb:'colorado',tb:'platte'},
 {n:'Boustead Tunnel',hue:H.red,f:[39.32,-106.58],t:'turquoise',fb:'colorado',tb:'arkansas'},
 {n:'Homestake Tunnel',hue:H.lime,f:'homestake',t:'turquoise',fb:'colorado',tb:'arkansas'},
 {n:'Twin Lakes Tunnel',hue:H.red,f:[39.11,-106.56],t:'twinlakes',fb:'colorado',tb:'arkansas'}
];
const CITIES=[
 {n:'Denver',lat:39.74,lon:-105.00},{n:'Grand Junction',lat:39.07,lon:-108.55},
 {n:'Pueblo',lat:38.25,lon:-104.61},{n:'Fort Collins',lat:40.58,lon:-105.08},
 {n:'Durango',lat:37.27,lon:-107.88},{n:'Alamosa',lat:37.47,lon:-105.87},
 {n:'Steamboat Springs',lat:40.48,lon:-106.83},{n:'Lamar',lat:38.09,lon:-102.62},
 {n:'Glenwood Springs',lat:39.55,lon:-107.32},{n:'Colorado Springs',lat:38.83,lon:-104.82}
];
const INTERSTATES=[
 {n:'I-70',shields:[[-107.95,39.50],[-105.60,39.72],[-103.30,39.29]],
  p:[[39.13,-109.05],[39.09,-108.73],[39.09,-108.55],[39.11,-108.30],[39.24,-108.10],[39.37,-107.98],[39.45,-107.90],[39.53,-107.78],[39.55,-107.32],[39.64,-107.06],[39.65,-106.83],[39.64,-106.52],[39.64,-106.37],[39.60,-106.14],[39.63,-106.07],[39.68,-105.92],[39.74,-105.51],[39.74,-105.22],[39.75,-105.00],[39.74,-104.80],[39.60,-104.60],[39.40,-104.10],[39.26,-103.69],[39.31,-103.10],[39.30,-102.27],[39.28,-102.05]]},
 {n:'I-25',shields:[[-104.55,37.45],[-104.87,39.20],[-104.99,40.48]],
  p:[[36.99,-104.48],[37.17,-104.50],[37.40,-104.60],[37.63,-104.78],[37.90,-104.72],[38.10,-104.62],[38.25,-104.61],[38.55,-104.70],[38.83,-104.82],[39.10,-104.86],[39.37,-104.86],[39.55,-104.90],[39.74,-105.00],[39.91,-104.98],[40.16,-104.98],[40.40,-104.99],[40.55,-105.03],[40.72,-105.00],[41.00,-104.93]]},
 {n:'I-76',shields:[[-103.55,40.45]],
  p:[[39.79,-104.98],[39.92,-104.86],[40.10,-104.60],[40.25,-103.80],[40.45,-103.50],[40.63,-103.21],[40.83,-102.75],[40.99,-102.26],[41.00,-102.05]]}
];
const BASINS=[
 {id:'all',n:'All basins'},{id:'colorado',n:'Colorado headwaters'},{id:'gunnison',n:'Gunnison'},
 {id:'yampa',n:'Yampa & White'},{id:'sw',n:'San Juan & Dolores'},{id:'rio',n:'Rio Grande'},
 {id:'arkansas',n:'Arkansas'},{id:'platte',n:'South Platte'}
];
/* a representative hue per basin (basin outlines + the story's basin map) */
const BASIN_HUE={colorado:'#3F7BFF',gunnison:'#B667F2',yampa:'#39C46A',
  sw:'#22B9C9',rio:'#5C86FF',arkansas:'#F09248',platte:'#8FA6B2'};
/* hand-picked label anchors [lon,lat] so basin names sit inside their region */
const BASIN_LABEL={colorado:[-107.65,39.75],gunnison:[-107.35,38.5],yampa:[-107.4,40.45],
  sw:[-108.25,37.6],rio:[-106.05,37.62],arkansas:[-104.75,38.25],platte:[-104.5,39.95]};

/* =====================================================================
   FLOW GRAPH — both slopes, spine at x = 720
   ===================================================================== */
const SPINE=720, FW=1440, FH=1210, MAPW=1200, MAPH=860;
const G={
nodes:[
 {id:'h_ya',l:'Yampa headwaters',x:700,y:92,k:'src',hue:H.green,q:40,sys:'yampa',side:'w'},
 {id:'stagecoach',l:'Stagecoach Res.',x:614,y:92,k:'res',res:'stagecoach',sys:'yampa',side:'w'},
 {id:'ya_stmbt',l:'Yampa at Steamboat',x:492,y:106,k:'gage',gage:'09239500',sys:'yampa',side:'w'},
 {id:'h_el',l:'Elk River',x:700,y:152,k:'src',hue:H.lime,q:45,sys:'yampa',side:'w'},
 {id:'steamboatl',l:'Steamboat Lake',x:614,y:152,k:'res',res:'steamboatl',sys:'yampa',side:'w'},
 {id:'yj1',l:'',x:398,y:124,k:'cf',sys:'yampa',side:'w'},
 {id:'h_eh',l:'Elkhead Creek',x:700,y:210,k:'src',hue:H.orange,q:12,sys:'yampa',side:'w'},
 {id:'elkhead',l:'Elkhead Res.',x:614,y:210,k:'res',res:'elkhead',sys:'yampa',side:'w'},
 {id:'ya_may',l:'Yampa near Maybell',x:286,y:142,k:'gage',gage:'09251000',sys:'yampa',side:'w'},
 {id:'h_ls',l:'Little Snake River',x:700,y:266,k:'src',hue:H.red,q:25,sys:'yampa',side:'w'},
 {id:'ls1',l:'',x:358,y:266,k:'pt',sys:'yampa',side:'w'},
 {id:'yj2',l:'',x:194,y:160,k:'cf',sys:'yampa',side:'w'},
 {id:'h_wh',l:'White River headwaters',x:700,y:320,k:'src',hue:H.cyan,q:60,sys:'yampa',side:'w'},
 {id:'wh_meek',l:'White at Meeker',x:452,y:322,k:'gage',gage:'09304500',sys:'yampa',side:'w'},
 {id:'wh_rang',l:'Rangely',x:288,y:324,k:'pt',sys:'yampa',side:'w'},
 {id:'x_green',l:'Green River → UTAH',x:96,y:202,k:'exit',sys:'yampa',side:'w'},

 {id:'h_co',l:'Colorado headwaters',x:700,y:380,k:'src',hue:H.blue,q:90,sys:'colorado',side:'w'},
 {id:'granby',l:'Lake Granby',x:614,y:380,k:'res',res:'granby',sys:'colorado',side:'w'},
 {id:'cj1',l:'',x:548,y:392,k:'cf',sys:'colorado',side:'w'},
 {id:'h_fr',l:'Fraser River',x:700,y:432,k:'src',hue:H.cyan,q:45,sys:'colorado',side:'w'},
 {id:'fr1',l:'Fraser at Granby',x:614,y:432,k:'pt',sys:'colorado',side:'w'},
 {id:'cj2',l:'',x:494,y:406,k:'cf',sys:'colorado',side:'w'},
 {id:'h_wf',l:'Williams Fork',x:700,y:482,k:'src',hue:H.blue,q:60,sys:'colorado',side:'w'},
 {id:'wmsfork',l:'Williams Fork Res.',x:614,y:482,k:'res',res:'wmsfork',sys:'colorado',side:'w'},
 {id:'co_krem',l:'Colorado nr Kremmling',x:434,y:422,k:'gage',gage:'09058000',sys:'colorado',side:'w'},
 {id:'h_bl',l:'Blue River',x:700,y:536,k:'src',hue:H.green,q:60,sys:'colorado',side:'w'},
 {id:'dillon',l:'Dillon Reservoir',x:614,y:536,k:'res',res:'dillon',sys:'colorado',side:'w'},
 {id:'greenmtn',l:'Green Mountain',x:526,y:536,k:'res',res:'greenmtn',sys:'colorado',side:'w'},
 {id:'cj3',l:'at Dotsero',x:374,y:436,k:'cf',sys:'colorado',side:'w'},
 {id:'h_eg',l:'Eagle River',x:700,y:590,k:'src',hue:H.lime,q:55,sys:'colorado',side:'w'},
 {id:'homestake',l:'Homestake Res.',x:614,y:590,k:'res',res:'homestake',sys:'colorado',side:'w'},
 {id:'eg_gyp',l:'Eagle below Gypsum',x:454,y:590,k:'gage',gage:'09070500',sys:'colorado',side:'w'},
 {id:'co_glen',l:'Colorado at Glenwood',x:308,y:450,k:'gage',gage:'09085100',sys:'colorado',side:'w'},
 {id:'h_rf',l:'Roaring Fork',x:700,y:644,k:'src',hue:H.red,q:120,sys:'colorado',side:'w'},
 {id:'ruedi',l:'Ruedi Reservoir',x:614,y:644,k:'res',res:'ruedi',sys:'colorado',side:'w'},
 {id:'rf_glen',l:'Roaring Fork at Glenwood',x:444,y:644,k:'gage',gage:'09085000',sys:'colorado',side:'w'},
 {id:'co_cameo',l:'Colorado near Cameo',x:244,y:466,k:'gage',gage:'09095500',sys:'colorado',side:'w'},
 {id:'h_pl',l:'Plateau Creek',x:700,y:696,k:'src',hue:H.lime,q:20,sys:'colorado',side:'w'},
 {id:'vega',l:'Vega Reservoir',x:614,y:696,k:'res',res:'vega',sys:'colorado',side:'w'},
 {id:'cj4',l:'Grand Junction',x:170,y:482,k:'cf',sys:'colorado',side:'w'},
 {id:'x_utah',l:'Colorado River → UTAH',x:96,y:500,k:'exit',gage:'09163500',sys:'colorado',side:'w'},

 {id:'h_gu',l:'Gunnison headwaters',x:700,y:764,k:'src',hue:H.magenta,q:70,sys:'gunnison',side:'w'},
 {id:'taylor',l:'Taylor Park Res.',x:616,y:764,k:'res',res:'taylor',sys:'gunnison',side:'w'},
 {id:'gu_gun',l:'Gunnison nr Gunnison',x:508,y:764,k:'gage',gage:'09114500',sys:'gunnison',side:'w'},
 {id:'bluemesa',l:'Blue Mesa',x:408,y:766,k:'res',res:'bluemesa',sys:'gunnison',side:'w'},
 {id:'morrow',l:'Morrow Point',x:330,y:764,k:'res',res:'morrow',sys:'gunnison',side:'w'},
 {id:'crystalg',l:'Crystal',x:274,y:762,k:'res',res:'crystalg',sys:'gunnison',side:'w'},
 {id:'gj1',l:'',x:220,y:754,k:'cf',sys:'gunnison',side:'w'},
 {id:'gu_gj',l:'Gunnison nr Grand Jct',x:176,y:662,k:'gage',gage:'09152500',sys:'gunnison',side:'w'},
 {id:'h_un',l:'Uncompahgre River',x:700,y:822,k:'src',hue:H.magenta,q:30,sys:'gunnison',side:'w'},
 {id:'ridgway',l:'Ridgway Reservoir',x:616,y:822,k:'res',res:'ridgway',sys:'gunnison',side:'w'},

 {id:'h_do',l:'Dolores headwaters',x:700,y:886,k:'src',hue:H.orange,q:25,sys:'sw',side:'w'},
 {id:'mcphee',l:'McPhee Reservoir',x:614,y:886,k:'res',res:'mcphee',sys:'sw',side:'w'},
 {id:'h_sm',l:'San Miguel River',x:700,y:936,k:'src',hue:H.red,q:30,sys:'sw',side:'w'},
 {id:'sm1',l:'',x:446,y:936,k:'pt',sys:'sw',side:'w'},
 {id:'do1',l:'',x:320,y:896,k:'cf',sys:'sw',side:'w'},
 {id:'x_dolores',l:'Dolores → Colorado R., UTAH',x:96,y:882,k:'exit',sys:'sw',side:'w'},

 {id:'h_an',l:'Animas headwaters',x:700,y:998,k:'src',hue:H.green,q:70,sys:'sw',side:'w'},
 {id:'nighthorse',l:'Lake Nighthorse',x:560,y:960,k:'res',res:'nighthorse',sys:'sw',side:'w'},
 {id:'an_dur',l:'Animas at Durango',x:458,y:1000,k:'gage',gage:'09361500',sys:'sw',side:'w'},
 {id:'h_fl',l:'Florida River',x:700,y:1048,k:'src',hue:H.lime,q:15,sys:'sw',side:'w'},
 {id:'lemon',l:'Lemon Reservoir',x:616,y:1048,k:'res',res:'lemon',sys:'sw',side:'w'},
 {id:'h_lp',l:'Los Pinos River',x:700,y:1100,k:'src',hue:H.magenta,q:25,sys:'sw',side:'w'},
 {id:'vallecito',l:'Vallecito Res.',x:616,y:1100,k:'res',res:'vallecito',sys:'sw',side:'w'},
 {id:'h_sj',l:'San Juan headwaters',x:700,y:1152,k:'src',hue:H.blue,q:60,sys:'sw',side:'w'},
 {id:'sj_pag',l:'Pagosa Springs',x:516,y:1152,k:'pt',sys:'sw',side:'w'},
 {id:'navajo',l:'Navajo Reservoir',x:348,y:1114,k:'res',res:'navajo',sys:'sw',side:'w'},
 {id:'sj_arch',l:'San Juan nr Archuleta',x:244,y:1070,k:'gage',gage:'09355500',sys:'sw',side:'w'},
 {id:'sjj',l:'Farmington, N.M.',x:156,y:1018,k:'cf',sys:'sw',side:'w'},
 {id:'x_powell',l:'San Juan → LAKE POWELL',x:96,y:980,k:'exit',sys:'sw',side:'w'},

 {id:'h_sp',l:'South Platte headwaters',x:740,y:152,k:'src',hue:H.orange,q:40,sys:'platte',side:'e'},
 {id:'antero',l:'Antero Reservoir',x:816,y:152,k:'res',res:'antero',sys:'platte',side:'e'},
 {id:'elevenmile',l:'Eleven Mile',x:892,y:152,k:'res',res:'elevenmile',sys:'platte',side:'e'},
 {id:'cheesman',l:'Cheesman',x:966,y:160,k:'res',res:'cheesman',sys:'platte',side:'e'},
 {id:'nf_sp',l:'North Fork South Platte',x:884,y:238,k:'pt',sys:'platte',side:'e'},
 {id:'strontia',l:'Strontia Springs',x:1036,y:180,k:'res',res:'strontia',sys:'platte',side:'e'},
 {id:'chatfield',l:'Chatfield',x:1100,y:196,k:'res',res:'chatfield',sys:'platte',side:'e'},
 {id:'sp_den',l:'S. Platte at Denver',x:1160,y:212,k:'gage',gage:'06714000',sys:'platte',side:'e'},
 {id:'h_cc',l:'Clear Creek',x:740,y:304,k:'src',hue:H.lime,q:90,sys:'platte',side:'e'},
 {id:'cc_gold',l:'Clear Creek at Golden',x:954,y:304,k:'pt',sys:'platte',side:'e'},
 {id:'spj1',l:'',x:1204,y:234,k:'cf',sys:'platte',side:'e'},
 {id:'h_bo',l:'S. Boulder & St. Vrain',x:740,y:368,k:'src',hue:H.magenta,q:25,sys:'platte',side:'e'},
 {id:'gross',l:'Gross Reservoir',x:816,y:368,k:'res',res:'gross',sys:'platte',side:'e'},
 {id:'bo1',l:'St. Vrain at Longmont',x:994,y:368,k:'pt',sys:'platte',side:'e'},
 {id:'spj2',l:'',x:1244,y:256,k:'cf',sys:'platte',side:'e'},
 {id:'h_bt',l:'Big Thompson',x:740,y:432,k:'src',hue:H.red,q:35,sys:'platte',side:'e'},
 {id:'carter',l:'Carter Lake',x:816,y:432,k:'res',res:'carter',sys:'platte',side:'e'},
 {id:'boyd',l:'Boyd Lake',x:892,y:432,k:'res',res:'boyd',sys:'platte',side:'e'},
 {id:'bt1',l:'Big Thompson at Loveland',x:1036,y:432,k:'pt',sys:'platte',side:'e'},
 {id:'spj3',l:'',x:1280,y:278,k:'cf',sys:'platte',side:'e'},
 {id:'h_cp',l:'Cache la Poudre',x:740,y:496,k:'src',hue:H.orange,q:60,sys:'platte',side:'e'},
 {id:'horsetooth',l:'Horsetooth Res.',x:816,y:496,k:'res',res:'horsetooth',sys:'platte',side:'e'},
 {id:'cp_ftc',l:'Poudre at Fort Collins',x:1036,y:496,k:'gage',gage:'06752000',sys:'platte',side:'e'},
 {id:'sp_kersey',l:'S. Platte at Kersey',x:1310,y:302,k:'gage',gage:'06754000',sys:'platte',side:'e'},
 {id:'sp_plains',l:'plains diversions',x:1288,y:394,k:'pt',sys:'platte',side:'e'},
 {id:'nsterling',l:'North Sterling',x:1216,y:454,k:'res',res:'nsterling',sys:'platte',side:'e'},
 {id:'jackson',l:'Jackson Lake',x:1354,y:454,k:'res',res:'jackson',sys:'platte',side:'e'},
 {id:'x_nebraska',l:'South Platte → NEBRASKA',x:1354,y:328,k:'exit',sys:'platte',side:'e'},

 {id:'h_ar',l:'Arkansas headwaters',x:740,y:568,k:'src',hue:H.orange,q:70,sys:'arkansas',side:'e'},
 {id:'turquoise',l:'Turquoise Lake',x:816,y:568,k:'res',res:'turquoise',sys:'arkansas',side:'e'},
 {id:'twinlakes',l:'Twin Lakes',x:894,y:598,k:'res',res:'twinlakes',sys:'arkansas',side:'e'},
 {id:'ar_park',l:'Arkansas at Parkdale',x:1016,y:632,k:'gage',gage:'07094500',sys:'arkansas',side:'e'},
 {id:'pueblo',l:'Pueblo Reservoir',x:1112,y:662,k:'res',res:'pueblo',sys:'arkansas',side:'e'},
 {id:'ar_pue',l:'below Pueblo',x:1174,y:680,k:'pt',sys:'arkansas',side:'e'},
 {id:'h_fo',l:'Fountain Creek',x:740,y:738,k:'src',hue:H.cyan,q:90,sys:'arkansas',side:'e'},
 {id:'fo1',l:'Colorado Springs',x:984,y:738,k:'pt',sys:'arkansas',side:'e'},
 {id:'arj1',l:'',x:1220,y:698,k:'cf',sys:'arkansas',side:'e'},
 {id:'h_hu',l:'Huerfano & Apishapa',x:740,y:798,k:'src',hue:H.green,q:20,sys:'arkansas',side:'e'},
 {id:'hu1',l:'',x:1036,y:798,k:'pt',sys:'arkansas',side:'e'},
 {id:'arj2',l:'',x:1258,y:714,k:'cf',sys:'arkansas',side:'e'},
 {id:'h_pu',l:'Purgatoire River',x:740,y:858,k:'src',hue:H.magenta,q:15,sys:'arkansas',side:'e'},
 {id:'trinidad',l:'Trinidad Lake',x:816,y:858,k:'res',res:'trinidad',sys:'arkansas',side:'e'},
 {id:'pu1',l:'at Las Animas',x:1096,y:858,k:'pt',sys:'arkansas',side:'e'},
 {id:'arj3',l:'',x:1290,y:730,k:'cf',sys:'arkansas',side:'e'},
 {id:'johnmartin',l:'John Martin Res.',x:1302,y:792,k:'res',res:'johnmartin',sys:'arkansas',side:'e'},
 {id:'x_kansas',l:'Arkansas → KANSAS',x:1360,y:704,k:'exit',sys:'arkansas',side:'e'},

 {id:'h_rg',l:'Rio Grande headwaters',x:740,y:940,k:'src',hue:H.blue,q:80,sys:'rio',side:'e'},
 {id:'riogrande',l:'Rio Grande Res.',x:816,y:940,k:'res',res:'riogrande',sys:'rio',side:'e'},
 {id:'rg_dn',l:'Rio Grande at Del Norte',x:966,y:954,k:'gage',gage:'08220000',sys:'rio',side:'e'},
 {id:'rg_ala',l:'Alamosa',x:1096,y:974,k:'pt',sys:'rio',side:'e'},
 {id:'h_cj',l:'Conejos River',x:740,y:1028,k:'src',hue:H.green,q:25,sys:'rio',side:'e'},
 {id:'platoro',l:'Platoro Reservoir',x:816,y:1028,k:'res',res:'platoro',sys:'rio',side:'e'},
 {id:'cj_mog',l:'Conejos at Mogote',x:1026,y:1028,k:'pt',sys:'rio',side:'e'},
 {id:'rgj1',l:'',x:1166,y:994,k:'cf',sys:'rio',side:'e'},
 {id:'h_tr',l:'Trinchera & Culebra',x:740,y:1098,k:'src',hue:H.red,q:15,sys:'rio',side:'e'},
 {id:'sanchez',l:'Sanchez Reservoir',x:816,y:1098,k:'res',res:'sanchez',sys:'rio',side:'e'},
 {id:'tr1',l:'',x:1086,y:1098,k:'pt',sys:'rio',side:'e'},
 {id:'rgj2',l:'',x:1244,y:1010,k:'cf',sys:'rio',side:'e'},
 {id:'cb',l:'Closed Basin Project',x:986,y:1158,k:'src',hue:H.lime,q:40,sys:'rio',side:'e'},
 {id:'rgj3',l:'',x:1300,y:1026,k:'cf',sys:'rio',side:'e'},
 {id:'x_newmexico',l:'Rio Grande → NEW MEXICO',x:1358,y:1042,k:'exit',sys:'rio',side:'e'}
],
edges:[
 {f:'h_ya',t:'stagecoach',q:40},{f:'stagecoach',t:'ya_stmbt',q:90},{f:'ya_stmbt',t:'yj1',q:90},
 {f:'h_el',t:'steamboatl',q:45},{f:'steamboatl',t:'yj1',q:45},
 {f:'h_eh',t:'elkhead',q:12},{f:'elkhead',t:'yj1',q:12},
 {f:'yj1',t:'ya_may',q:180},
 {f:'h_ls',t:'ls1',q:25},{f:'ls1',t:'yj2',q:25},{f:'ya_may',t:'yj2',q:180},
 {f:'yj2',t:'x_green',q:205},
 {f:'h_wh',t:'wh_meek',q:60},{f:'wh_meek',t:'wh_rang',q:200},{f:'wh_rang',t:'x_green',q:190},
 {f:'h_co',t:'granby',q:90},{f:'granby',t:'cj1',q:90},
 {f:'h_fr',t:'fr1',q:45},{f:'fr1',t:'cj1',q:45},{f:'cj1',t:'cj2',q:135},
 {f:'h_wf',t:'wmsfork',q:60},{f:'wmsfork',t:'cj2',q:60},{f:'cj2',t:'co_krem',q:195},
 {f:'h_bl',t:'dillon',q:60},{f:'dillon',t:'greenmtn',q:95},{f:'greenmtn',t:'co_krem',q:250},
 {f:'co_krem',t:'cj3',q:700},
 {f:'h_eg',t:'homestake',q:55},{f:'homestake',t:'eg_gyp',q:250},{f:'eg_gyp',t:'cj3',q:250},
 {f:'cj3',t:'co_glen',q:1100},
 {f:'h_rf',t:'ruedi',q:120},{f:'ruedi',t:'rf_glen',q:630},{f:'rf_glen',t:'co_glen',q:630},
 {f:'co_glen',t:'co_cameo',q:1520},
 {f:'h_pl',t:'vega',q:20},{f:'vega',t:'cj4',q:40},
 {f:'co_cameo',t:'cj4',q:1520},{f:'gu_gj',t:'cj4',q:600},
 {f:'cj4',t:'x_utah',q:1710},
 {f:'h_gu',t:'taylor',q:70},{f:'taylor',t:'gu_gun',q:290},{f:'gu_gun',t:'bluemesa',q:290},
 {f:'bluemesa',t:'morrow',q:400},{f:'morrow',t:'crystalg',q:400},{f:'crystalg',t:'gj1',q:400},
 {f:'h_un',t:'ridgway',q:30},{f:'ridgway',t:'gj1',q:120},{f:'gj1',t:'gu_gj',q:600},
 {f:'h_do',t:'mcphee',q:25},{f:'mcphee',t:'do1',q:25},
 {f:'h_sm',t:'sm1',q:30},{f:'sm1',t:'do1',q:90},{f:'do1',t:'x_dolores',q:115},
 {f:'h_an',t:'an_dur',q:320},{f:'an_dur',t:'nighthorse',q:40,dash:true},
 {f:'h_fl',t:'lemon',q:15},{f:'lemon',t:'an_dur',q:35},
 {f:'an_dur',t:'sjj',q:320},
 {f:'h_lp',t:'vallecito',q:25},{f:'vallecito',t:'navajo',q:60},
 {f:'h_sj',t:'sj_pag',q:60},{f:'sj_pag',t:'navajo',q:180},
 {f:'navajo',t:'sj_arch',q:750},{f:'sj_arch',t:'sjj',q:750},{f:'sjj',t:'x_powell',q:1100},
 {f:'granby',t:'carter',q:340,dash:true,tun:'Adams Tunnel'},
 {f:'granby',t:'horsetooth',q:210,dash:true,tun:'Adams Tunnel'},
 {f:'dillon',t:'nf_sp',q:300,dash:true,tun:'Roberts Tunnel'},
 {f:'fr1',t:'gross',q:60,dash:true,tun:'Moffat Tunnel'},
 {f:'ruedi',t:'turquoise',q:130,dash:true,tun:'Boustead Tunnel'},
 {f:'homestake',t:'turquoise',q:60,dash:true,tun:'Homestake Tunnel'},
 {f:'h_rf',t:'twinlakes',q:80,dash:true,tun:'Twin Lakes Tunnel'},
 {f:'h_sp',t:'antero',q:40},{f:'antero',t:'elevenmile',q:40},{f:'elevenmile',t:'cheesman',q:113},
 {f:'cheesman',t:'strontia',q:203},{f:'nf_sp',t:'strontia',q:300},
 {f:'strontia',t:'chatfield',q:113},{f:'chatfield',t:'sp_den',q:150},{f:'sp_den',t:'spj1',q:260},
 {f:'h_cc',t:'cc_gold',q:90},{f:'cc_gold',t:'spj1',q:90},{f:'spj1',t:'spj2',q:350},
 {f:'h_bo',t:'gross',q:25},{f:'gross',t:'bo1',q:60},{f:'bo1',t:'spj2',q:70},{f:'spj2',t:'spj3',q:420},
 {f:'h_bt',t:'carter',q:35},{f:'carter',t:'boyd',q:180},{f:'boyd',t:'bt1',q:150},{f:'bt1',t:'spj3',q:150},
 {f:'spj3',t:'sp_kersey',q:570},
 {f:'h_cp',t:'horsetooth',q:60},{f:'horsetooth',t:'cp_ftc',q:130},{f:'cp_ftc',t:'sp_kersey',q:130},
 {f:'sp_kersey',t:'sp_plains',q:340},{f:'sp_plains',t:'nsterling',q:120},{f:'sp_plains',t:'jackson',q:90},
 {f:'sp_kersey',t:'x_nebraska',q:250},
 {f:'h_ar',t:'turquoise',q:70},{f:'turquoise',t:'twinlakes',q:200},
 {f:'twinlakes',t:'ar_park',q:480},{f:'ar_park',t:'pueblo',q:430},{f:'pueblo',t:'ar_pue',q:600},
 {f:'ar_pue',t:'arj1',q:600},
 {f:'h_fo',t:'fo1',q:90},{f:'fo1',t:'arj1',q:90},{f:'arj1',t:'arj2',q:690},
 {f:'h_hu',t:'hu1',q:20},{f:'hu1',t:'arj2',q:20},{f:'arj2',t:'arj3',q:710},
 {f:'h_pu',t:'trinidad',q:15},{f:'trinidad',t:'pu1',q:25},{f:'pu1',t:'arj3',q:25},
 {f:'arj3',t:'johnmartin',q:735},{f:'johnmartin',t:'x_kansas',q:300},
 {f:'h_rg',t:'riogrande',q:80},{f:'riogrande',t:'rg_dn',q:320},{f:'rg_dn',t:'rg_ala',q:280},
 {f:'rg_ala',t:'rgj1',q:280},
 {f:'h_cj',t:'platoro',q:25},{f:'platoro',t:'cj_mog',q:60},{f:'cj_mog',t:'rgj1',q:60},
 {f:'rgj1',t:'rgj2',q:340},
 {f:'h_tr',t:'sanchez',q:15},{f:'sanchez',t:'tr1',q:20},{f:'tr1',t:'rgj2',q:20},
 {f:'rgj2',t:'rgj3',q:360},{f:'cb',t:'rgj3',q:40,dash:true},
 {f:'rgj3',t:'x_newmexico',q:400}
]};
/*__DATA_END__*/

/* =====================================================================
   YOUR TAP — ZIP prefixes to water systems, matched longest-prefix-first.
   A deliberately simplified educational map of who drinks what: providers
   blend sources and trade shares, so treat res/tun as the headline story,
   not a utility diagram. loc = approximate service-area center.
   ===================================================================== */
/* a provider description cites Wikipedia: wp(article,label) is the link */
function wp(a,l){return `<a class="wikilink" href="https://en.wikipedia.org/wiki/${a}" target="_blank" rel="noopener">${l}</a>`;}
/* only where Wikipedia says nothing of a provider's supply: its own water page, named */
function own(who,url,l){return `(${who}: <a class="wikilink srclink" href="${url}" target="_blank" rel="noopener">${l}</a>)`;}
const TAPS=[
 {id:'denver',hb:'platte',city:'Denver & inner suburbs',prov:'Denver Water',loc:[39.74,-104.99],
  res:['dillon','wmsfork','gross','ralston','cheesman','elevenmile','antero','strontia','marston'],
  tun:['Roberts Tunnel','Moffat Tunnel'],fcres:['cherrycreek','bearcreek'],zips:['802','8011','8012'],
  desc:`Half of Denver Water’s supply comes from west of the Divide; the South Platte is its main eastern source (Wikipedia: ${wp('Denver_Water#Water_system','Denver Water')}). Dillon feeds the Roberts Tunnel (Wikipedia: ${wp('Roberts_Tunnel','Roberts Tunnel')}).`},
 {id:'aurora',hb:'platte',city:'Aurora',prov:'Aurora Water',loc:[39.71,-104.81],
  res:['spinney','homestake','twinlakes'],tun:['Homestake Tunnel'],fcres:['cherrycreek'],zips:['8001','8004'],
  desc:`Spinney Mountain Reservoir provides most of Aurora’s water (Wikipedia: ${wp('Spinney_Mountain_State_Park','Spinney Mountain State Park')}). Homestake Reservoir stores water for Aurora and Colorado Springs (Wikipedia: ${wp('Homestake_Reservoir','Homestake Reservoir')}).`},
 {id:'castlerock',hb:'platte',city:'Castle Rock',prov:'Castle Rock Water',loc:[39.3722,-104.8561],
  res:['chatfield'],tun:[],fcres:['cherrycreek'],zips:['80104','80108','80109'],
  desc:`Nearly all of Castle Rock’s water was pumped from aquifers below the ground; the town aims for renewable water for 75% of its needs by 2050 (Wikipedia: ${wp('Castle_Rock,_Colorado#Utilities_and_water','Castle Rock')}).`},
 {id:'parker',hb:'platte',city:'Parker',prov:'Parker Water & Sanitation District',loc:[39.5186,-104.7614],
  res:['chatfield'],tun:[],fcres:['cherrycreek'],zips:['80134','80138'],
  desc:`Rueter-Hess Reservoir, finished in 2012, stores return flows, Cherry Creek water and WISE water, to draw less on the Denver Basin aquifers (Wikipedia: ${wp('Rueter-Hess_Reservoir','Rueter-Hess Reservoir')}).`},
 {id:'highlandsranch',hb:'platte',city:'Highlands Ranch',prov:'Centennial Water & Sanitation District',loc:[39.5497,-104.9689],
  res:['chatfield'],tun:[],fcres:['cherrycreek'],zips:['80126','80129','80130'],
  desc:`Highlands Ranch’s water is surface water from the South Platte River, on average 85%, and groundwater from three deep aquifers, used mainly as a back-up ${own('Highlands Ranch Water','https://www.highlandsranchwater.org/water-supply','Water Supply')}.`},
 {id:'arvada',hb:'platte',city:'Arvada',prov:'City of Arvada',loc:[39.80,-105.10],
  res:['ralston','gross'],tun:[],zips:['8000'],
  desc:`Arvada’s water comes from Ralston Reservoir, filled by Denver Water’s North System including Gross Reservoir, and Arvada Reservoir, filled by Ralston and Clear creeks ${own('City of Arvada','https://www.arvadaco.gov/459/Water-Quality','Water Quality')}.`},
 {id:'northmetro',hb:'platte',city:'Westminster · Northglenn · Thornton',prov:'north metro utilities',loc:[39.87,-105.04],
  res:['standley'],tun:[],zips:['8003'],
  desc:`Standley Lake, filled mostly with Clear Creek water, is the municipal supply for Westminster, Northglenn and Thornton (Wikipedia: ${wp('Standley_Lake','Standley Lake')}).`},
 {id:'broomfield',hb:'platte',city:'Broomfield · Lafayette · Louisville',prov:'east Boulder County utilities',loc:[39.94,-105.06],
  res:['granby','carter'],tun:['Adams Tunnel'],zips:['8002'],
  desc:`Broomfield buys treated water from Denver Water and takes raw water from the Colorado–Big Thompson and Windy Gap projects ${own('City and County of Broomfield','https://www.broomfield.org/4030/Water-Supply-and-Planning','Water Supply and Planning')}.`},
 {id:'boulder',hb:'platte',city:'Boulder',prov:'City of Boulder',loc:[40.015,-105.27],
  res:['granby','carter'],tun:['Adams Tunnel'],zips:['8030'],
  desc:`Barker Reservoir, near Nederland, supplies Boulder, and Boulder is among the cities the Colorado–Big Thompson Project serves (Wikipedia: ${wp('Barker_Meadow_Reservoir','Barker Meadow Reservoir')}, ${wp('Colorado%E2%80%93Big_Thompson_Project#Benefits','Colorado–Big Thompson Project')}).`},
 {id:'golden',hb:'platte',city:'Golden',prov:'City of Golden',loc:[39.755,-105.22],
  res:[],tun:[],zips:['8040','80419'],
  desc:`Golden’s drinking water comes from Clear Creek, which starts as snowmelt near the Continental Divide ${own('City of Golden','https://www.cityofgolden.gov/services/water_quality_protection/water_treatment_plant.php','Water Treatment Plant')}.`},
 {id:'summit',hb:'colorado',city:'Summit County',prov:'Breckenridge · Frisco · Dillon districts',loc:[39.63,-106.07],
  res:['dillon'],tun:['Roberts Tunnel'],zips:['80424','80435','80443','80497','80498'],
  desc:`Dillon Reservoir is Denver’s: Denver Water controls it, and its water leaves through the Roberts Tunnel (Wikipedia: ${wp('Dillon_Reservoir','Dillon Reservoir')}, ${wp('Roberts_Tunnel','Roberts Tunnel')}).`},
 {id:'leadville',hb:'arkansas',city:'Leadville',prov:'Parkville Water District',loc:[39.25,-106.29],
  res:['turquoise'],tun:['Boustead Tunnel','Homestake Tunnel'],zips:['80461'],
  desc:`Leadville lies among the headwaters of the Arkansas (Wikipedia: ${wp('Leadville,_Colorado','Leadville')}). The Boustead Tunnel carries Fryingpan water under the Divide into Turquoise Lake (Wikipedia: ${wp('Fryingpan%E2%80%93Arkansas_Project#Operation','Fryingpan–Arkansas Project')}).`},
 {id:'grandcounty',hb:'colorado',city:'Grand County',prov:'Fraser · Granby · Grand Lake systems',loc:[39.94,-105.82],
  res:['granby','shadow','willow'],tun:['Adams Tunnel','Moffat Tunnel'],zips:['80442','80446','80447','80478','80482'],
  desc:`The upper Colorado River rises in Grand County (Wikipedia: ${wp('Grand_County,_Colorado#History','Grand County')}). Grand Lake and Shadow Mountain water goes east through the Adams Tunnel (Wikipedia: ${wp('Shadow_Mountain_Lake','Shadow Mountain Lake')}).`},
 {id:'steamboat',hb:'yampa',city:'Steamboat Springs',prov:'Mount Werner Water & city',loc:[40.48,-106.83],
  res:[],tun:[],zips:['80487','80477'],
  desc:`Steamboat’s main source is Fish Creek and Fish Creek Reservoir; the second, mostly seasonal, is wells in the Yampa River alluvium ${own('Mount Werner Water','https://www.mwwater.com/resources/water-quality/','Water Quality')}.`},
 {id:'craig',hb:'yampa',city:'Craig',prov:'City of Craig',loc:[40.52,-107.55],
  res:['elkhead'],tun:[],zips:['81625'],
  desc:`Craig’s drinking water comes from the Yampa River; the city also owns 1,668 acre-feet in Elkhead Reservoir, released if drought cuts the river supply ${own('City of Craig','https://www.ci.craig.co.us/departments/water/water_quality.php','Water Quality')}.`},
 {id:'longmont',hb:'platte',city:'Longmont',prov:'City of Longmont',loc:[40.17,-105.10],
  res:['granby','carter'],tun:['Adams Tunnel'],zips:['8050'],
  desc:`Longmont’s water comes from Saint Vrain Creek, stored in Ralph Price Reservoir, and Colorado–Big Thompson water through the Adams Tunnel and Carter Lake ${own('City of Longmont','https://longmontcolorado.gov/water/water-resources-supply/','Water Resources & Supply')}.`},
 {id:'estes',hb:'platte',city:'Estes Park',prov:'Town of Estes Park',loc:[40.377,-105.52],
  res:['granby'],tun:['Adams Tunnel'],zips:['80517'],
  desc:`Lake Estes, made by Olympus Dam in 1949, is the town’s main source of drinking water, and part of the Colorado–Big Thompson Project (Wikipedia: ${wp('Estes_Park,_Colorado#Recent_history','Estes Park')}, ${wp('Lake_Estes','Lake Estes')}).`},
 {id:'fortcollins',hb:'platte',city:'Fort Collins',prov:'Fort Collins Utilities',loc:[40.585,-105.08],
  res:['horsetooth','granby'],tun:['Adams Tunnel'],zips:['8052'],
  desc:`Fort Collins diverts water from the Cache la Poudre, and Horsetooth Reservoir is a supplementary source (Wikipedia: ${wp('Cache_La_Poudre_River#Northern_Integrated_Supply_Project','Cache la Poudre River')}, ${wp('Horsetooth_Reservoir','Horsetooth Reservoir')}).`},
 {id:'loveland',hb:'platte',city:'Loveland · Berthoud',prov:'Loveland Water & Power',loc:[40.40,-105.07],
  res:['carter','granby'],tun:['Adams Tunnel'],zips:['8053','80513'],
  desc:`Loveland is among the cities the Colorado–Big Thompson Project serves; the project’s southern branch is pumped into Carter Lake (Wikipedia: ${wp('Colorado%E2%80%93Big_Thompson_Project#Benefits','Colorado–Big Thompson Project')}, ${wp('Colorado%E2%80%93Big_Thompson_Project#Foothill_distribution_facilities','its foothill facilities')}).`},
 {id:'greeley',hb:'platte',city:'Greeley · Evans',prov:'Greeley Water',loc:[40.42,-104.71],
  res:['boyd','granby'],tun:['Adams Tunnel'],zips:['8063','80620','80621','80645','80651'],
  desc:`Greeley is among the cities the Colorado–Big Thompson Project serves, and Horsetooth Reservoir is a supplementary source for it (Wikipedia: ${wp('Colorado%E2%80%93Big_Thompson_Project#Benefits','Colorado–Big Thompson Project')}, ${wp('Horsetooth_Reservoir','Horsetooth Reservoir')}).`},
 {id:'neplains',hb:'platte',city:'Northeastern plains',prov:'Sterling · Fort Morgan & districts',loc:[40.63,-103.21],
  res:['nsterling','prewitt','jackson'],tun:[],zips:['807'],
  desc:`North Sterling, Prewitt and Jackson Lake store water for irrigation (Wikipedia: ${wp('North_Sterling_State_Park#History','North Sterling')}, ${wp('Prewitt_Reservoir','Prewitt')}, ${wp('Jackson_Lake,_Colorado','Jackson Lake')}). Sterling is among the cities the Colorado–Big Thompson Project serves (Wikipedia: ${wp('Colorado%E2%80%93Big_Thompson_Project#Benefits','Colorado–Big Thompson Project')}).`},
 {id:'springs',hb:'arkansas',city:'Colorado Springs',prov:'Colorado Springs Utilities',loc:[38.83,-104.82],
  res:['homestake','turquoise','twinlakes','pueblo'],tun:['Homestake Tunnel','Boustead Tunnel'],zips:['808','809'],
  desc:`Homestake Reservoir stores water for Colorado Springs and Aurora (Wikipedia: ${wp('Homestake_Reservoir','Homestake Reservoir')}).`},
 {id:'pueblo',hb:'arkansas',city:'Pueblo',prov:'Pueblo Water',loc:[38.27,-104.61],
  res:['pueblo','turquoise','twinlakes'],tun:['Boustead Tunnel'],zips:['8100'],
  desc:`Pueblo Reservoir sits on the Arkansas just west of Pueblo and gives extra water for farms, towns and industry (Wikipedia: ${wp('Fryingpan%E2%80%93Arkansas_Project#Operation','Fryingpan–Arkansas Project')}, ${wp('Lake_Pueblo_State_Park','Lake Pueblo State Park')}).`},
 {id:'searkansas',hb:'arkansas',city:'Lower Arkansas valley',prov:'La Junta · Lamar & districts',loc:[38.09,-102.62],
  res:['johnmartin','pueblo'],tun:[],zips:['810'],
  desc:`John Martin Reservoir is shared under the 1948 Arkansas River Compact; a 1980 plan gives 60% of its water to Colorado and 40% to Kansas (Wikipedia: ${wp('John_Martin_Reservoir#History','John Martin Reservoir')}).`},
 {id:'trinidad',hb:'arkansas',city:'Trinidad',prov:'City of Trinidad',loc:[37.17,-104.50],
  res:[],tun:[],zips:['81082'],
  desc:`Trinidad’s water is stored in North Lake, its main source, and Monument Lake, its second ${own('City of Trinidad','https://www.trinidad.co.gov/services/water_department.php','Water Department')}.`},
 {id:'slv',hb:'rio',city:'San Luis Valley',prov:'Alamosa · Monte Vista & districts',loc:[37.47,-105.87],
  res:['riogrande','platoro','sanchez'],tun:[],zips:['811'],
  desc:`Under the 1938 Rio Grande Compact, Colorado must deliver water to the New Mexico line (Wikipedia: ${wp('Rio_Grande_Compact','Rio Grande Compact')}). Platoro Reservoir stores Conejos River water for irrigation (Wikipedia: ${wp('Platoro_Dam','Platoro Dam')}).`},
 {id:'durango',hb:'sw',city:'Durango',prov:'City of Durango',loc:[37.27,-107.88],
  res:['lemon','nighthorse'],tun:[],zips:['81301','81303','81326'],
  desc:`Lemon Reservoir stores Florida River water for irrigation and flood control; Lake Nighthorse is filled by a pumping plant on the Animas (Wikipedia: ${wp('Lemon_Dam','Lemon Dam')}, ${wp('Lake_Nighthorse','Lake Nighthorse')}).`},
 {id:'cortez',hb:'sw',city:'Cortez · Montezuma County',prov:'Montezuma Water Co.',loc:[37.35,-108.59],
  res:['mcphee'],tun:[],zips:['81321','81323'],
  desc:`McPhee Reservoir dams the Dolores River for town and farm water in Montezuma and Dolores counties (Wikipedia: ${wp('McPhee_Reservoir','McPhee Reservoir')}).`},
 {id:'southwest',hb:'sw',city:'Southwest Colorado',prov:'regional districts',loc:[37.27,-107.20],
  res:['vallecito','lemon','nighthorse','navajo','mcphee'],tun:[],zips:['813'],
  desc:`Vallecito stores the Los Pinos River, Lemon the Florida, McPhee the Dolores and Navajo Lake the San Juan (Wikipedia: ${wp('Vallecito_Dam','Vallecito Dam')}, ${wp('Lemon_Dam','Lemon Dam')}, ${wp('McPhee_Reservoir','McPhee Reservoir')}, ${wp('Navajo_Lake','Navajo Lake')}).`},
 {id:'gunnisontown',hb:'gunnison',city:'Gunnison valley',prov:'Gunnison · Crested Butte',loc:[38.55,-106.93],
  res:['taylor','bluemesa'],tun:[],zips:['81230','81231','81224','81225'],
  desc:`Taylor Park Reservoir dams the Taylor River; downstream the Gunnison swells into Blue Mesa, the largest lake entirely within Colorado (Wikipedia: ${wp('Taylor_Park_Dam','Taylor Park Dam')}, ${wp('Blue_Mesa_Reservoir','Blue Mesa Reservoir')}).`},
 {id:'arkheadwaters',hb:'arkansas',city:'Upper Arkansas valley',prov:'Salida · Buena Vista · Cañon City',loc:[38.53,-106.00],
  res:['twinlakes','turquoise'],tun:['Boustead Tunnel','Twin Lakes Tunnel'],zips:['812'],
  desc:`The Arkansas is the main delivery route for Fryingpan–Arkansas Project water (Wikipedia: ${wp('Fryingpan%E2%80%93Arkansas_Project#Operation','Fryingpan–Arkansas Project')}), and around Salida the major source of farm water (Wikipedia: ${wp('Salida,_Colorado','Salida')}).`},
 {id:'montrose',hb:'gunnison',city:'Uncompahgre valley',prov:'Montrose · Delta & Project',loc:[38.48,-107.88],
  res:['ridgway','bluemesa'],tun:[],zips:['814'],
  desc:`The Gunnison Tunnel, opened in 1909, carries Gunnison River water to the Uncompahgre Valley; Ridgway Reservoir aids the valley’s irrigation (Wikipedia: ${wp('Gunnison_Tunnel','Gunnison Tunnel')}, ${wp('Ridgway_Reservoir','Ridgway Reservoir')}).`},
 {id:'grandjunction',hb:'colorado',city:'Grand Junction',prov:'GJ · Ute Water · Clifton',loc:[39.07,-108.55],
  res:['vega'],tun:[],zips:['8150','8152'],
  desc:`Kannah Creek, on Grand Mesa, is an important source of Grand Junction’s drinking water, treated at the Kannah Creek Water Plant (Wikipedia: ${wp('Kannah_Creek#Human_usage','Kannah Creek')}).`},
 {id:'aspen',hb:'colorado',city:'Aspen · Carbondale',prov:'Roaring Fork utilities',loc:[39.19,-106.82],
  res:['ruedi'],tun:['Twin Lakes Tunnel','Boustead Tunnel'],zips:['81611','81612','81615','81621','81623'],
  desc:`Maroon Creek is the chief supply of Aspen’s town water (Wikipedia: ${wp('Maroon_Creek#Dam','Maroon Creek')}). Upper Roaring Fork water is diverted east across the Divide (Wikipedia: ${wp('Roaring_Fork_River#Transbasin_diversion','Roaring Fork River')}).`},
 {id:'vail',hb:'colorado',city:'Vail · Eagle valley',prov:'Eagle River Water & Sanitation',loc:[39.64,-106.37],
  res:['homestake'],tun:['Homestake Tunnel'],zips:['81620','81657','81632','81631','81645','81649'],
  desc:`Homestake Reservoir, above 10,000 feet, stores water for Aurora and Colorado Springs (Wikipedia: ${wp('Homestake_Reservoir','Homestake Reservoir')}).`},
 {id:'glenwood',hb:'colorado',city:'Colorado mainstem towns',prov:'Glenwood · Rifle · New Castle',loc:[39.55,-107.32],
  res:['ruedi','riflegap'],tun:[],zips:['816'],
  desc:`Glenwood Springs’ drinking water comes mainly through senior rights to watersheds in the Flat Tops Wilderness (Wikipedia: ${wp('Glenwood_Springs,_Colorado#Geography','Glenwood Springs')}).`}
];

/* =====================================================================
   SHARED PURE HELPERS — used by both viz.js and story.js. Kept in
   data.js because it loads first on every page.
   ===================================================================== */
function hex2rgb(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function rgb2css(c){return 'rgb('+c.map(v=>Math.round(Math.max(0,Math.min(255,v)))).join(',')+')';}
const RAMPS=[[0,'#B4321E'],[55,'#D9552C'],[75,'#D99A3C'],[90,'#C9C08A'],[100,'#4FD6A0'],[112,'#35C2E8']];
function ramp(p){
  if(p<=RAMPS[0][0])return RAMPS[0][1];
  for(let i=1;i<RAMPS.length;i++){
    if(p<=RAMPS[i][0]){
      const[p0,c0]=RAMPS[i-1],[p1,c1]=RAMPS[i],t=(p-p0)/(p1-p0);
      const a=hex2rgb(c0),b=hex2rgb(c1);
      return rgb2css([0,1,2].map(j=>a[j]+(b[j]-a[j])*t));
    }
  }
  return RAMPS[RAMPS.length-1][1];
}
/* rampText: the ramp colour as text. The ramp's reds and ambers are made for
   fills; as text they fall under 4.5:1 on the dark ground and on the paper
   sheet, so the colour is mixed toward white (dark ground) or toward black
   (paper) until it reads at 4.5:1. Same hue, so the colour still says the same. */
function cssRGB(s){if(s[0]==='#')return hex2rgb(s);return s.match(/\d+/g).slice(0,3).map(Number);}
function relLum(c){return c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);}).reduce((a,v,i)=>a+v*[0.2126,0.7152,0.0722][i],0);}
function contrast(a,b){const x=relLum(a),y=relLum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
function rampText(p,ground){
  const bg=hex2rgb(ground==='paper'?'#E6DECB':'#162A36'), to=ground==='paper'?[0,0,0]:[255,255,255];
  let c=cssRGB(ramp(p));
  for(let i=0;i<20&&contrast(c,bg)<4.6;i++)c=c.map((v,j)=>v+(to[j]-v)*0.08);
  return rgb2css(c);
}
const SPARKCOL={low:'#FF7A45',mid:'#EFD01B',ok:'#2FD94F'};
/* sparkSVG — relocated to js/charts.js (CW_CHARTS.sparkSVG) */
function zipLookup(zip){
  let best=null,bestLen=0;
  TAPS.forEach(t=>t.zips.forEach(p=>{
    if(zip.startsWith(p)&&p.length>bestLen){best=t;bestLen=p.length;}
  }));
  if(best)return best;
  /* No curated provider prefix on file — map this Colorado ZIP to the nearest
     mapped water system by its Census centroid (js/zipcodes.js), flagged so we
     can say it's approximate. This gives every CO ZIP a real answer. */
  if(typeof ZIP_CO!=='undefined'&&ZIP_CO[zip]){
    const la=ZIP_CO[zip][0],lo=ZIP_CO[zip][1],ck=Math.cos(la*Math.PI/180);
    let near=null,bd=Infinity;
    TAPS.forEach(t=>{if(!t.loc)return;
      const dLa=t.loc[0]-la,dLo=(t.loc[1]-lo)*ck,d=dLa*dLa+dLo*dLo;
      if(d<bd){bd=d;near=t;}});
    if(near)return Object.assign({_approx:true},near);
  }
  return null;
}

/* =====================================================================
   STORY — per-basin education blurbs + city quick-picks (js/story.js)
   ===================================================================== */
/* Character of each basin — deliberately free of year-specific numbers, because
   the live derived percentage renders directly beside this text. */
const BASININFO={
 colorado:'The headwaters of the {{Colorado River}}, whose water is shared by seven US states and Mexico. Tunnels under the Divide carry part of it east to the Front Range.',
 gunnison:'The {{Gunnison River}}, one of the largest tributaries of the Colorado. Holds {{Blue Mesa Reservoir}}, the largest lake entirely in Colorado.',
 yampa:'The {{Yampa River}} and the White, in northwest Colorado. The Yampa is one of the few free-flowing rivers in the western United States. No tunnel brings water in.',
 sw:'The {{San Juan River}}, the {{Animas River|Animas}} and the {{Dolores River|Dolores}}, tributaries of the Colorado. Holds McPhee and Vallecito; Navajo sits at the New Mexico line.',
 rio:'The {{Rio Grande}}, through the San Luis Valley. Shared with New Mexico and Texas under the {{Rio Grande Compact}} of 1938.',
 arkansas:'The {{Arkansas River}}, from near Leadville east to Kansas. The {{Fryingpan–Arkansas Project}} adds West Slope water through the Boustead Tunnel.',
 platte:'The {{South Platte River}}, along the Front Range, where most Coloradans live. Denver, Boulder and the northern cities bring part of their supply through tunnels under the Divide.'
};
/* Example places for the picker. Ordered by basin, and EVERY basin carries at
   least one — otherwise a reader in the Gunnison, Yampa or Rio Grande sees no
   way in and the seven-basin framing looks like six. `b` is the home basin so
   the chip can show which basin the city drinks from. */
const STORY_CITIES=[
 {label:'Grand Junction',tap:'grandjunction',zip:'81501',b:'colorado'},
 {label:'Vail',tap:'vail',zip:'81657',b:'colorado'},
 {label:'Gunnison',tap:'gunnisontown',zip:'81230',b:'gunnison'},
 {label:'Steamboat Springs',tap:'steamboat',zip:'80487',b:'yampa'},
 {label:'Durango',tap:'durango',zip:'81301',b:'sw'},
 {label:'Alamosa',tap:'slv',zip:'81101',b:'rio'},
 {label:'Colorado Springs',tap:'springs',zip:'80903',b:'arkansas'},
 {label:'Pueblo',tap:'pueblo',zip:'81003',b:'arkansas'},
 {label:'Denver',tap:'denver',zip:'80202',b:'platte'},
 {label:'Boulder',tap:'boulder',zip:'80302',b:'platte'},
 {label:'Fort Collins',tap:'fortcollins',zip:'80521',b:'platte'}
];

/* =====================================================================
   LONG-FORM STORY (js/story.js) — facts, tunnels, and wiki links so any
   claim can be followed to its source. WIKI maps a term to a Wikipedia
   slug; wikify() turns {{term}} or {{term|label}} in prose into a linked,
   bold noun that opens in a new tab.
   ===================================================================== */
const WIKI={
 'water year':'Water_year',
 'snowpack':'Snowpack',
 'snow water equivalent':'Snow_water_equivalent',
 'snowmelt':'Snowmelt',
 'Continental Divide':'Continental_Divide_of_the_Americas',
 'transmountain diversion':'Transbasin_diversion',
 'Colorado River':'Colorado_River',
 'Colorado River Compact':'Colorado_River_Compact',
 'prior appropriation':'Prior_appropriation_water_rights',
 'acre-foot':'Acre-foot',
 'aridification':'Aridification',
 'megadrought':'Southwestern_North_American_megadrought',
 'Gunnison River':'Gunnison_River',
 'Yampa River':'Yampa_River',
 'San Juan River':'San_Juan_River_(Colorado_River_tributary)',
 'Dolores River':'Dolores_River',
 'Rio Grande':'Rio_Grande',
 'Rio Grande Compact':'Rio_Grande_Compact',
 'Arkansas River':'Arkansas_River',
 'South Platte River':'South_Platte_River',
 'North American Monsoon':'North_American_Monsoon',
 'soil moisture':'Soil_moisture',
 'evapotranspiration':'Evapotranspiration',
 'Lake Powell':'Lake_Powell',
 'Blue Mesa Reservoir':'Blue_Mesa_Reservoir',
 'flash flood':'Flash_flood',
 'Front Range':'Front_Range',
 'Rocky Mountains':'Rocky_Mountains',
 'Colorado–Big Thompson Project':'Colorado-Big_Thompson_Project',
 'Fryingpan–Arkansas Project':'Fryingpan-Arkansas_Project',
 'Continental Divide Snowpack':'Snowpack',
 'Lake Nighthorse':'Lake_Nighthorse',
 'Animas River':'Animas_River',
 'SNOTEL':'SNOTEL'
};
function wikiURL(term){const s=WIKI[term]||term.replace(/ /g,'_');return 'https://en.wikipedia.org/wiki/'+s;}
function wikify(html){
 return String(html).replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g,(m,term,label)=>
   `<a class="wikilink" href="${wikiURL(term.trim())}" target="_blank" rel="noopener"><b>${(label||term).trim()}</b></a>`);
}

/* Transmountain tunnels, keyed by the names used in TAPS.tun / MAP_TUNNELS.
   Years and lengths are the historical engineering record; wiki links let a
   reader confirm and go deeper. */
const TUNNELS={
 'Adams Tunnel':{year:1947,mi:13.1,proj:'Colorado–Big Thompson Project',
   note:'carries Lake Granby water east beneath Rocky Mountain National Park to the northern Front Range',wiki:'Alva_B._Adams_Tunnel'},
 'Roberts Tunnel':{year:1962,mi:23.3,proj:'Denver Water',
   note:'carries water from Dillon Reservoir east to the North Fork of the South Platte; one of the world’s longest water tunnels',wiki:'Harold_D._Roberts_Tunnel'},
 'Moffat Tunnel':{year:1936,mi:6.2,proj:'Denver Water',
   note:'carries Williams Fork water, which reaches it through the Fraser River valley, under the Divide for Denver; it feeds <a class="wikilink" href="https://en.wikipedia.org/wiki/Gross_Reservoir" target="_blank" rel="noopener">Gross Reservoir</a> (Wikipedia)',wiki:'Moffat_Tunnel'},
 'Boustead Tunnel':{year:1972,mi:5.4,proj:'Fryingpan–Arkansas Project',
   note:'brings Fryingpan headwaters under the Divide to Turquoise Lake for Pueblo and the plains',wiki:'Fryingpan-Arkansas_Project'},
 'Homestake Tunnel':{year:1967,mi:5.2,proj:'Homestake Project',
   note:'diverts Homestake Creek from the Eagle basin east for Colorado Springs and Aurora',wiki:'Homestake_Reservoir'},
 'Twin Lakes Tunnel':{year:1935,mi:3.9,proj:'Independence Pass diversion',
   note:'the oldest of these: Roaring Fork headwaters carried under Independence Pass to Twin Lakes and the Arkansas',wiki:'Twin_Lakes_(Colorado)'}
};

/* Cited, verifiable facts for the opening section. cite = attributable source;
   wiki (optional) = the term to link. Phrasing is deliberately conservative. */
/* Four load-bearing facts, each making a distinct point: snow is the storage,
   the year starts in October, the people and the water are on opposite sides
   of the Divide, and the whole Southwest is downstream. Deliberately short —
   no two facts should lead with the same number. */
const COLORADO_FACTS=[
 {stat:'Up to 90%',lab:'of the {{Colorado River}}’s flow starts as snowmelt; most of Colorado’s water supply falls as snow in the Rocky Mountains',cite:'Wikipedia: <a href="https://en.wikipedia.org/wiki/Colorado_River" target="_blank" rel="noopener">Colorado River</a>, <a href="https://en.wikipedia.org/wiki/Water_in_Colorado" target="_blank" rel="noopener">Water in Colorado</a>'},
 {stat:'Oct 1',lab:'the {{water year}} begins; it ends 30 September',cite:'USGS, via <a href="https://en.wikipedia.org/wiki/Water_year" target="_blank" rel="noopener">Wikipedia</a>'},
 {stat:'~80% / ~80%',lab:'of Colorado’s precipitation falls west of the {{Continental Divide}}; about 80% of its population lives along the eastern slope',cite:'Wikipedia: <a href="https://en.wikipedia.org/wiki/Colorado%E2%80%93Big_Thompson_Project" target="_blank" rel="noopener">Colorado–Big Thompson Project</a>'},
 {stat:'40M',lab:'people are supplied by {{Colorado River}} water, in seven US states and Mexico',cite:'Wikipedia: <a href="https://en.wikipedia.org/wiki/Colorado_River" target="_blank" rel="noopener">Colorado River</a>'}
];

/* Provider → official conservation / current-status page. We link to the
   provider’s own page for restrictions rather than ever stating rules here.
   Keyed by substrings matched against TAPS.prov; first match wins. */
const PROVIDER_LINKS=[
 {m:'Denver Water',url:'https://www.denverwater.org/residential/rebates-and-conservation/watering-rules',lab:'Denver Water watering rules'},
 {m:'Aurora',url:'https://www.aurorawater.org/conservation/',lab:'Aurora Water conservation'},
 {m:'Colorado Springs',url:'https://www.csu.org/pages/water-wise.aspx',lab:'Colorado Springs Utilities Water-Wise'},
 {m:'Pueblo',url:'https://www.pueblowater.org/conservation/',lab:'Pueblo Water conservation'},
 {m:'Fort Collins',url:'https://www.fcgov.com/utilities/residential/conserve/water-efficiency',lab:'Fort Collins water efficiency'},
 {m:'Boulder',url:'https://bouldercolorado.gov/services/water-conservation',lab:'City of Boulder water conservation'},
 {m:'Greeley',url:'https://greeleygov.com/services/ws/conservation',lab:'Greeley water conservation'},
 {m:'Longmont',url:'https://www.longmontcolorado.gov/departments/departments-n-z/water-conservation',lab:'Longmont water conservation'},
 {m:'Northern',url:'https://www.northernwater.org/',lab:'Northern Water'}
];
function providerLink(prov){
 const hit=PROVIDER_LINKS.find(p=>String(prov||'').toLowerCase().includes(p.m.toLowerCase()));
 return hit||null;
}
/* Statewide conservation resources every Coloradan can use. */
const SAVE_RESOURCES=[
 {url:'https://denverwater.org/UseOnlyWhatYouNeed',lab:'Denver Water: “Use Only What You Need”'},
 {url:'https://www.epa.gov/watersense',lab:'EPA WaterSense: efficient fixtures and tips'},
 {url:'https://cwcb.colorado.gov/colorado-water-plan',lab:'Colorado Water Plan (CWCB)'},
 {url:'https://www.nrcs.usda.gov/wps/portal/wcc/home/quickLinks/states/?state=CO',lab:'NRCS Colorado snow & water reports'}
];

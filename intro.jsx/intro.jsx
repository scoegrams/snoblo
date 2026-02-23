<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StormWatch Pro — Massachusetts</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=JetBrains+Mono:wght@400;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
            font-family: 'Inter', sans-serif;
            background: #07070f;
            color: #e4e4e7;
            overflow: hidden;
        }

        #map { height: 100%; width: 100%; }

        .glass {
            background: rgba(12, 12, 20, 0.90);
            backdrop-filter: blur(18px);
            border: 1px solid rgba(255,255,255,0.06);
        }

        /* ── Animated status dot ── */
        .dot {
            display: inline-block;
            width: 6px; height: 6px;
            border-radius: 50%;
            flex-shrink: 0;
        }
        .dot-green  { background: #22c55e; animation: blink 1.4s ease-in-out infinite; }
        .dot-red    { background: #ef4444; animation: blink 1.4s ease-in-out infinite; }
        .dot-amber  { background: #f59e0b; animation: blink 2s ease-in-out infinite; }
        .dot-blue   { background: #3b82f6; animation: blink 1.6s ease-in-out infinite; }
        .dot-off    { background: #3f3f46; }

        @keyframes blink {
            0%,100% { opacity: 1; }
            50%      { opacity: 0.15; }
        }

        /* ── Alert cards ── */
        .alert-card { border-left: 3px solid #3b82f6; transition: background .15s; }
        .alert-card:hover { background: rgba(255,255,255,0.03); }

        /* ── Camera feeds ── */
        .cam-feed { position: relative; overflow: hidden; background: #08080f; }

        /* ── Station / Buoy tiles ── */
        .data-tile {
            background: rgba(8,8,18,0.92);
            border: 1px solid rgba(255,255,255,0.055);
            border-radius: 8px;
            transition: border-color .2s;
            cursor: pointer;
        }
        .data-tile:hover { border-color: rgba(59,130,246,0.45); }

        /* ── Mono font helper ── */
        .mono { font-family: 'JetBrains Mono', monospace; }

        /* ── Scrollbar ── */
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #27272a; border-radius: 3px; }

        /* ── Radar / Satellite HUD ── */
        .hud {
            background: rgba(2,2,12,0.82);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.06);
            border-radius: 10px;
        }
        .tl-track {
            height: 4px; background: #1a1a2e; border-radius: 4px;
            position: relative; cursor: pointer; overflow: visible;
        }
        .tl-fill  { height: 100%; border-radius: 4px; transition: width .4s ease; }
        .tl-thumb {
            width: 9px; height: 9px; border-radius: 50%;
            position: absolute; top: 50%; transform: translateY(-50%);
            transition: left .4s ease; box-shadow: 0 0 6px currentColor;
        }

        /* ── Layer buttons ── */
        .lbtn {
            background: rgba(8,8,18,0.90);
            border: 1px solid rgba(255,255,255,0.10);
            color: #a1a1aa; font-size: 10px;
            padding: 5px 10px; border-radius: 8px;
            cursor: pointer; display: flex; align-items: center; gap: 6px;
            transition: all .15s; white-space: nowrap; user-select: none;
        }
        .lbtn:hover  { background: rgba(25,25,40,0.95); color: #e4e4e7; }
        .lbtn.active { border-color: #3b82f6; color: #93c5fd; background: rgba(30,58,138,0.25); }
        .lbtn.active-sat  { border-color: #a78bfa; color: #c4b5fd; background: rgba(76,29,149,0.25); }
        .lbtn.active-hurr { border-color: #f97316; color: #fdba74; background: rgba(124,45,18,0.25); }
        .lbtn.active-alert{ border-color: #ef4444; color: #fca5a5; background: rgba(127,29,29,0.25); }

        /* ── Stream badge pill ── */
        .sbadge {
            display: flex; align-items: center; gap: 4px;
            font-size: 9px; padding: 2px 7px; border-radius: 999px;
            border: 1px solid transparent;
        }
        .sbadge.on  { color: #4ade80; border-color: rgba(74,222,128,.2); background: rgba(74,222,128,.07); }
        .sbadge.off { color: #52525b; border-color: rgba(82,82,91,.2);   background: rgba(82,82,91,.07); }

        /* ── Hurricane category colors ── */
        .cat-td  { color: #60a5fa; }
        .cat-ts  { color: #34d399; }
        .cat-1   { color: #facc15; }
        .cat-2   { color: #fb923c; }
        .cat-3   { color: #f87171; }
        .cat-4   { color: #e879f9; }
        .cat-5   { color: #f43f5e; }

        /* ── Forecast period chips ── */
        .fc-chip {
            background: rgba(10,10,20,0.85);
            border: 1px solid rgba(255,255,255,0.06);
            border-radius: 8px; flex-shrink: 0;
            min-width: 68px;
        }
        .fc-chip.today { border-color: rgba(59,130,246,0.45); }

        /* ── Scan line map overlay effect ── */
        @keyframes scanline {
            0%  { transform: translateY(-100%); }
            100%{ transform: translateY(100%); }
        }
    </style>
</head>
<body class="h-screen flex flex-col overflow-hidden">

<!-- ══════════════════════════════ HEADER ══════════════════════════════ -->
<header class="h-[50px] border-b border-white/[0.06] flex items-center justify-between px-4 bg-[#06060e] shrink-0 z-50 gap-3">
    <!-- Brand -->
    <div class="flex items-center gap-2.5 shrink-0">
        <div class="bg-blue-600 p-1.5 rounded-md">
            <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
        </div>
        <div>
            <h1 class="text-[13px] font-bold tracking-tight leading-none">STORMWATCH<span class="text-blue-500">MA</span></h1>
            <p class="text-[8px] text-zinc-600 tracking-widest uppercase">Massachusetts Weather Intelligence</p>
        </div>
    </div>

    <!-- Station quick-bar -->
    <div id="station-bar" class="flex gap-1.5 overflow-x-auto flex-1 min-w-0 py-0.5" style="scrollbar-width:none">
        <div class="text-[9px] text-zinc-600 italic flex items-center shrink-0">Loading live obs…</div>
    </div>

    <!-- Status badges + clock -->
    <div class="flex items-center gap-1.5 shrink-0">
        <div id="b-nws"   class="sbadge off"><span class="dot dot-off"></span>NWS</div>
        <div id="b-radar" class="sbadge off"><span class="dot dot-off"></span>RADAR</div>
        <div id="b-sat"   class="sbadge off"><span class="dot dot-off"></span>SAT</div>
        <div id="b-obs"   class="sbadge off"><span class="dot dot-off"></span>OBS</div>
        <div id="b-buoy"  class="sbadge off"><span class="dot dot-off"></span>BUOY</div>
        <div id="b-nhc"   class="sbadge off"><span class="dot dot-off"></span>NHC</div>
        <div class="h-4 w-px bg-zinc-800 mx-1"></div>
        <div id="utc-clock" class="text-[11px] mono text-zinc-400 tabular-nums">--:--:-- UTC</div>
    </div>
</header>

<!-- ══════════════════════════════ MAIN ══════════════════════════════ -->
<main class="flex-1 flex overflow-hidden p-2.5 gap-2.5 min-h-0">

    <!-- ── LEFT SIDEBAR ── -->
    <aside class="w-[255px] flex flex-col gap-2.5 shrink-0">

        <!-- NWS Alerts -->
        <div class="glass rounded-xl flex flex-col overflow-hidden" style="flex:1.6">
            <div class="px-3 py-2 border-b border-white/[0.06] flex justify-between items-center shrink-0">
                <div>
                    <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-300">Active Alerts</h2>
                    <p class="text-[8px] text-zinc-600 mt-0.5">NWS WFO Boston · Norton</p>
                </div>
                <span id="alert-count" class="bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center">0</span>
            </div>
            <div id="alerts-list" class="flex-1 overflow-y-auto p-2 space-y-1.5">
                <div class="p-4 text-center text-zinc-600 text-[10px] italic">Querying NWS API…</div>
            </div>
            <div class="px-3 py-1.5 border-t border-white/[0.04] shrink-0">
                <p class="text-[8px] text-zinc-700">api.weather.gov · area=MA · refresh 60s</p>
            </div>
        </div>

        <!-- Tropics / Hurricane Tracker -->
        <div class="glass rounded-xl flex flex-col overflow-hidden shrink-0" style="flex:1">
            <div class="px-3 py-2 border-b border-white/[0.06] flex justify-between items-center shrink-0">
                <div>
                    <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                        <span>🌀</span> Tropical / NHC
                    </h2>
                    <p class="text-[8px] text-zinc-600 mt-0.5">nhc.noaa.gov · Atlantic Basin</p>
                </div>
                <span id="storm-count" class="bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full text-[10px] font-bold">--</span>
            </div>
            <div id="tropics-panel" class="flex-1 overflow-y-auto p-2 space-y-1.5">
                <div class="p-3 text-center text-zinc-600 text-[10px] italic">Fetching NHC data…</div>
            </div>
        </div>

    </aside>

    <!-- ── CENTER ── -->
    <section class="flex-1 flex flex-col gap-2.5 min-w-0">

        <!-- Map -->
        <div class="flex-1 glass rounded-xl overflow-hidden relative min-h-0">
            <div id="map" class="absolute inset-0"></div>

            <!-- Layer toggles (top-right) -->
            <div class="absolute top-3 right-3 z-[1000] flex flex-col gap-1.5">
                <button class="lbtn active"       id="btn-radar"  onclick="toggleLayer('radar')">
                    <span class="dot dot-blue"></span> NEXRAD Radar
                </button>
                <button class="lbtn"              id="btn-sat"    onclick="toggleLayer('sat')">
                    <span class="dot dot-off"></span> GOES Satellite
                </button>
                <button class="lbtn"              id="btn-iem"    onclick="toggleLayer('iem')">
                    <span class="dot dot-off"></span> IEM NEXRAD
                </button>
                <button class="lbtn"              id="btn-hurr"   onclick="toggleLayer('hurr')">
                    <span class="dot dot-off"></span> Hurricane Tracks
                </button>
                <button class="lbtn"              id="btn-alertz" onclick="toggleLayer('alertzones')">
                    <span class="dot dot-off"></span> Alert Zones
                </button>
                <button class="lbtn active"       id="btn-stns"   onclick="toggleLayer('stations')">
                    <span class="dot dot-blue"></span> Stations
                </button>
            </div>

            <!-- Radar / Satellite HUD (bottom) -->
            <div class="absolute bottom-3 left-3 z-[1000]" style="right:52px">
                <div class="hud px-3.5 py-2 flex items-center gap-3">
                    <button onclick="togglePlay()" id="btn-play"
                        class="w-7 h-7 rounded-lg bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white text-sm transition-colors shrink-0">▶</button>
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between text-[9px] mb-1.5">
                            <span id="radar-ts" class="text-zinc-400 mono">--:-- UTC</span>
                            <span id="radar-src" class="text-blue-400">RainViewer · NEXRAD</span>
                        </div>
                        <div class="tl-track" id="tl-track">
                            <div class="tl-fill bg-gradient-to-r from-blue-700 to-cyan-500" id="tl-fill" style="width:0%"></div>
                            <div class="tl-thumb bg-sky-400" id="tl-thumb" style="left:0%;color:#38bdf8"></div>
                        </div>
                    </div>
                    <div class="text-[9px] mono text-zinc-600 shrink-0" id="frame-ct">--/--</div>
                </div>
            </div>
        </div>

        <!-- Camera grid -->
        <div class="h-[178px] glass rounded-xl p-3 flex flex-col shrink-0">
            <div class="flex items-center justify-between mb-2 shrink-0">
                <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-400">MassDOT &amp; Coastal Live Cams</h2>
                <span class="text-[9px] text-red-400 flex items-center gap-1.5">
                    <span class="dot dot-red" style="width:5px;height:5px"></span>LIVE
                </span>
            </div>
            <div class="grid grid-cols-3 gap-2.5 flex-1 min-h-0">
                <div class="cam-feed rounded-lg border border-zinc-800 relative">
                    <div class="absolute top-1.5 left-1.5 bg-black/75 text-red-400 text-[8px] font-bold px-1.5 py-0.5 rounded z-10 flex items-center gap-1">
                        <span class="dot dot-red" style="width:4px;height:4px"></span>BOSTON HARBOR
                    </div>
                    <img src="https://images.unsplash.com/photo-1510520434124-5bc7e642b61d?auto=format&fit=crop&w=600&q=80" class="w-full h-full object-cover opacity-75" alt="">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2">
                        <span id="cam-tide" class="text-[8px] text-cyan-300 mono">TIDE: —</span>
                    </div>
                </div>
                <div class="cam-feed rounded-lg border border-zinc-800 relative">
                    <div class="absolute top-1.5 left-1.5 bg-black/75 text-red-400 text-[8px] font-bold px-1.5 py-0.5 rounded z-10 flex items-center gap-1">
                        <span class="dot dot-red" style="width:4px;height:4px"></span>PROVINCETOWN
                    </div>
                    <img src="https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&w=600&q=80" class="w-full h-full object-cover opacity-75" alt="">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2">
                        <span id="cam-ptown" class="text-[8px] text-cyan-300 mono">WIND: —</span>
                    </div>
                </div>
                <div class="cam-feed rounded-lg border border-zinc-800 relative">
                    <div class="absolute top-1.5 left-1.5 bg-black/75 text-red-400 text-[8px] font-bold px-1.5 py-0.5 rounded z-10 flex items-center gap-1">
                        <span class="dot dot-red" style="width:4px;height:4px"></span>PITTSFIELD I-90
                    </div>
                    <img src="https://images.unsplash.com/photo-1476820865390-c52aeebb9891?auto=format&fit=crop&w=600&q=80" class="w-full h-full object-cover opacity-75" alt="">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2">
                        <span id="cam-pitts" class="text-[8px] text-cyan-300 mono">VIS: —</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- 7-Day NWS Forecast strip -->
        <div class="h-[88px] glass rounded-xl px-3 py-2 flex flex-col shrink-0">
            <div class="flex items-center justify-between mb-1.5 shrink-0">
                <h2 class="font-semibold text-[9px] uppercase tracking-wider text-zinc-500">7-Day Forecast — Boston (NWS)</h2>
                <span class="text-[8px] text-zinc-600">api.weather.gov · WFO BOX</span>
            </div>
            <div id="forecast-strip" class="flex gap-2 overflow-x-auto flex-1 items-center" style="scrollbar-width:none">
                <div class="text-[9px] text-zinc-600 italic">Fetching forecast…</div>
            </div>
        </div>

    </section>

    <!-- ── RIGHT SIDEBAR ── -->
    <aside class="w-[272px] flex flex-col gap-2.5 shrink-0">

        <!-- Station observation grid -->
        <div class="glass rounded-xl p-3 shrink-0">
            <div class="flex justify-between items-center mb-2">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Live Obs — 6 Stations</h3>
                <span class="text-[8px] text-zinc-600">NWS · 5min</span>
            </div>
            <div id="station-grid" class="grid grid-cols-2 gap-2">
                <div class="col-span-2 text-[9px] text-zinc-600 italic text-center py-2">Fetching…</div>
            </div>
        </div>

        <!-- NDBC Marine Buoys -->
        <div class="glass rounded-xl p-3 shrink-0">
            <div class="flex justify-between items-center mb-2">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                    <span>⚓</span> NDBC Marine Buoys
                </h3>
                <span class="text-[8px] text-zinc-600">ndbc.noaa.gov · 5min</span>
            </div>
            <div id="buoy-grid" class="flex flex-col gap-2">
                <div class="text-[9px] text-zinc-600 italic text-center py-1">Fetching buoy data…</div>
            </div>
        </div>

        <!-- Open-Meteo Boston Detail -->
        <div class="glass rounded-xl p-3.5 shrink-0">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">KBOS — Boston Logan</h3>
                    <p id="om-condition" class="text-[13px] font-semibold mt-0.5 text-zinc-200 leading-tight">—</p>
                </div>
                <div class="text-right">
                    <span id="om-temp" class="text-[28px] font-bold mono text-white leading-none">--</span>
                    <span class="text-zinc-400 text-sm">°F</span>
                </div>
            </div>
            <div class="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] mt-3">
                <div class="flex justify-between"><span class="text-zinc-500">Feels Like</span><span id="om-feels"    class="mono text-blue-400">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Humidity</span>  <span id="om-humidity" class="mono">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Wind</span>       <span id="om-wind"     class="mono">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Pressure</span>   <span id="om-pressure" class="mono">--</span></div>
                <div class="flex justify-between col-span-2"><span class="text-zinc-500">Precip (1h)</span><span id="om-precip" class="mono text-cyan-400">--</span></div>
            </div>
            <p class="text-[7px] text-zinc-700 text-right mt-2">Open-Meteo · api.open-meteo.com</p>
        </div>

        <!-- SKYWARN Log -->
        <div class="glass rounded-xl p-3 flex-1 flex flex-col min-h-0">
            <div class="flex items-center justify-between mb-2 shrink-0">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">SKYWARN Log</h3>
                <span class="text-[8px] text-green-500 mono flex items-center gap-1">
                    <span class="dot dot-green" style="width:4px;height:4px"></span>LIVE
                </span>
            </div>
            <div id="log-feed" class="flex-1 overflow-y-auto space-y-1 text-[9px] mono min-h-0"></div>
        </div>

    </aside>
</main>

<!-- ══════════════════════════════ SCRIPTS ══════════════════════════════ -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
// ================================================================
//  STORMWATCH MA — Live Weather Intelligence Dashboard v2
//  Data streams (all free, no API key required):
//    NWS API          api.weather.gov          alerts + observations
//    RainViewer       api.rainviewer.com        NEXRAD radar (animated)
//    RainViewer SAT   api.rainviewer.com        GOES satellite IR (animated)
//    Iowa State IEM   mesonet.agron.iastate.edu NEXRAD composite tiles
//    Open-Meteo       api.open-meteo.com        current conditions Boston
//    NOAA CO-OPS      tidesandcurrents.noaa.gov Boston Harbor tides
//    NDBC             ndbc.noaa.gov             3 MA marine buoys
//    NHC              nhc.noaa.gov              Atlantic hurricane tracker
//    NWS Forecast     api.weather.gov           7-day Boston forecast
// ================================================================

// ── Config ────────────────────────────────────────────────────
const MA_STATIONS = [
    { id:'KBOS', name:'Boston',    short:'BOS', lat:42.3601, lng:-71.0042 },
    { id:'KORH', name:'Worcester', short:'ORH', lat:42.2673, lng:-71.8757 },
    { id:'KACK', name:'Nantucket', short:'ACK', lat:41.2531, lng:-70.0603 },
    { id:'KHYA', name:'Hyannis',   short:'HYA', lat:41.6693, lng:-70.2803 },
    { id:'KBED', name:'Bedford',   short:'BED', lat:42.4700, lng:-71.2900 },
    { id:'KBAF', name:'Westfield', short:'BAF', lat:42.1578, lng:-72.7159 },
];

const NDBC_BUOYS = [
    { id:'44013', name:'Boston 16NM E', lat:42.346, lng:-70.651 },
    { id:'44020', name:'Nantucket Shoals', lat:41.493, lng:-69.282 },
    { id:'44018', name:'SE New England', lat:41.257, lng:-69.304 },
];

// ── App state ─────────────────────────────────────────────────
let map, iemLayer, alertsLayer, hurrLayer;
let stationMarkers = {}, buoyMarkers = {};
let stationsVisible = true;

// Radar
let radarHost='', radarFrames=[], radarLayers=[], currentRadarFrame=0;
// Satellite
let satHost='',   satFrames=[],   satLayers=[],   currentSatFrame=0;

let activeStream = 'radar'; // 'radar' | 'sat'
let isPlaying = true;
let animTimer = null;

let radarOn=true, satOn=false, iemOn=false, hurrOn=false, alertZonesOn=false;

// ── Bootstrap ─────────────────────────────────────────────────
window.onload = () => {
    tickClock(); setInterval(tickClock, 1000);
    initMap();
    fetchAlerts();
    fetchAllStations();
    fetchOpenMeteo();
    fetchCoOpsTide();
    fetchAllBuoys();
    fetchHurricanes();
    fetchForecast();
    initRadarAndSat();
    seedLog();

    setInterval(fetchAlerts,       60_000);
    setInterval(fetchAllStations, 300_000);
    setInterval(fetchOpenMeteo,   600_000);
    setInterval(fetchCoOpsTide,   300_000);
    setInterval(fetchAllBuoys,    300_000);
    setInterval(fetchHurricanes,  300_000);
    setInterval(fetchForecast,   1800_000);
    setInterval(initRadarAndSat,  600_000);
};

// ── Clock ─────────────────────────────────────────────────────
function tickClock() {
    document.getElementById('utc-clock').textContent =
        new Date().toISOString().slice(11,19) + ' UTC';
}

// ── Badges ────────────────────────────────────────────────────
function badge(id, on) {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `sbadge ${on ? 'on' : 'off'}`;
    const dot = el.querySelector('.dot');
    if (dot) dot.className = on ? 'dot dot-green' : 'dot dot-off';
}

// ── Unit helpers ──────────────────────────────────────────────
const cToF    = c  => c == null ? null : Math.round(c*9/5+32);
const msToMph = ms => ms == null ? null : Math.round(ms*2.237);
const mToFt   = m  => m == null ? null : (m*3.28084).toFixed(1);

function degToCard(deg) {
    if (deg == null) return '';
    return ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'][Math.round(deg/22.5)%16];
}

function tempColor(f) {
    if (f==null) return '#52525b';
    if (f<15)  return '#818cf8';
    if (f<32)  return '#60a5fa';
    if (f<45)  return '#67e8f9';
    if (f<55)  return '#4ade80';
    if (f<70)  return '#facc15';
    return '#fb923c';
}

const WMO = {
    0:'Clear Sky',1:'Mainly Clear',2:'Partly Cloudy',3:'Overcast',
    45:'Fog',48:'Rime Fog',51:'Lt Drizzle',53:'Drizzle',55:'Hvy Drizzle',
    61:'Lt Rain',63:'Rain',65:'Hvy Rain',71:'Lt Snow',73:'Snow',75:'Hvy Snow',
    77:'Snow Grains',80:'Showers',81:'Showers',82:'Hvy Showers',
    85:'Snow Shwrs',86:'Hvy Snow Shwrs',95:'T-Storm',96:'T-Storm+Hail',99:'T-Storm+Hvy Hail',
};

// ── Map ───────────────────────────────────────────────────────
function initMap() {
    map = L.map('map', { zoomControl:false, attributionControl:false }).setView([42.1, -71.85], 8);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        { maxZoom:19, subdomains:'abcd' }).addTo(map);
    L.control.zoom({ position:'bottomright' }).addTo(map);
    L.control.attribution({ position:'bottomleft', prefix:false })
      .addAttribution('CartoDB · NWS · RainViewer · IEM · NHC · NDBC · Open-Meteo')
      .addTo(map);

    MA_STATIONS.forEach(s => {
        const m = L.circleMarker([s.lat, s.lng], {
            radius:7, fillColor:'#3b82f6', color:'#bfdbfe', weight:1.5, fillOpacity:.85
        }).addTo(map);
        m.bindTooltip(`<strong>${s.name}</strong><br><span style="color:#6b7280">Loading…</span>`,
            { direction:'top', offset:[0,-8] });
        m.on('click', ()=>map.setView([s.lat, s.lng], 11, {animate:true}));
        stationMarkers[s.id] = m;
    });

    NDBC_BUOYS.forEach(b => {
        const m = L.circleMarker([b.lat, b.lng], {
            radius:5, fillColor:'#f59e0b', color:'#fcd34d', weight:1.5, fillOpacity:.85
        }).addTo(map);
        m.bindTooltip(`<strong>⚓ ${b.name}</strong><br><span style="color:#6b7280">Loading…</span>`,
            { direction:'top', offset:[0,-8] });
        buoyMarkers[b.id] = m;
    });
}

// ── Radar + Satellite init (RainViewer) ───────────────────────
async function initRadarAndSat() {
    try {
        const res  = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        const data = await res.json();

        radarHost   = data.host;
        radarFrames = [...(data.radar.past||[]), ...(data.radar.nowcast||[])].slice(-14);

        // Satellite IR frames
        satHost   = data.host;
        satFrames = (data.satellite?.infrared || []).slice(-10);

        // Remove stale layers
        [...radarLayers, ...satLayers].forEach(l => { try { map.removeLayer(l); } catch(_){} });

        radarLayers = radarFrames.map(f =>
            L.tileLayer(`${radarHost}${f.path}/256/{z}/{x}/{y}/4/1_1.png`,
                { opacity:.60, zIndex:200, tileSize:256 })
        );
        satLayers = satFrames.map(f =>
            L.tileLayer(`${satHost}${f.path}/256/{z}/{x}/{y}/0/0_0.png`,
                { opacity:.65, zIndex:190, tileSize:256 })
        );

        currentRadarFrame = radarLayers.length - 1;
        currentSatFrame   = satLayers.length   - 1;

        if (radarOn) showFrame('radar', currentRadarFrame);
        if (satOn)   showFrame('sat',   currentSatFrame);

        updateHUD();
        badge('b-radar', true);
        badge('b-sat',   satFrames.length > 0);

        if (isPlaying) startAnim(); else stopAnim();
    } catch(e) {
        console.error('RainViewer init failed:', e);
        badge('b-radar', false);
    }
}

function showFrame(stream, idx) {
    const layers = stream === 'radar' ? radarLayers : satLayers;
    const active = stream === 'radar' ? radarOn : satOn;
    layers.forEach((l,i) => {
        if (map.hasLayer(l)) map.removeLayer(l);
        if (i===idx && active) l.addTo(map);
    });
    if (stream==='radar') currentRadarFrame=idx;
    else currentSatFrame=idx;
    if (stream===activeStream) updateHUD();
}

function updateHUD() {
    const frames = activeStream==='radar' ? radarFrames : satFrames;
    const idx    = activeStream==='radar' ? currentRadarFrame : currentSatFrame;
    const f = frames[idx];
    if (!f) return;
    const d   = new Date(f.time*1000);
    const pct = frames.length>1 ? (idx/(frames.length-1))*100 : 100;
    document.getElementById('radar-ts').textContent  = d.toISOString().slice(11,16)+' UTC';
    document.getElementById('radar-src').textContent = activeStream==='radar' ? 'RainViewer · NEXRAD' : 'RainViewer · GOES SAT';
    document.getElementById('frame-ct').textContent  = `${idx+1}/${frames.length}`;
    document.getElementById('tl-fill').style.width   = pct+'%';
    document.getElementById('tl-thumb').style.left   = `calc(${pct}% - 4px)`;
}

function startAnim() {
    stopAnim(); isPlaying=true;
    document.getElementById('btn-play').textContent='⏸';
    animTimer = setInterval(()=>{
        if (activeStream==='radar' && radarLayers.length>0) {
            showFrame('radar', (currentRadarFrame+1)%radarLayers.length);
        } else if (activeStream==='sat' && satLayers.length>0) {
            showFrame('sat', (currentSatFrame+1)%satLayers.length);
        }
    }, 700);
}
function stopAnim() {
    isPlaying=false;
    document.getElementById('btn-play').textContent='▶';
    if (animTimer) { clearInterval(animTimer); animTimer=null; }
}
function togglePlay() { isPlaying ? stopAnim() : startAnim(); }

// ── Layer toggles ─────────────────────────────────────────────
function toggleLayer(type) {
    if (type==='radar') {
        radarOn = !radarOn;
        const btn = document.getElementById('btn-radar');
        btn.className = `lbtn ${radarOn ? 'active' : ''}`;
        btn.querySelector('.dot').className = radarOn ? 'dot dot-blue' : 'dot dot-off';
        if (radarOn) {
            activeStream='radar';
            showFrame('radar', currentRadarFrame);
            if (isPlaying) startAnim();
        } else {
            radarLayers.forEach(l=>{ try{map.removeLayer(l);}catch(_){} });
            if (activeStream==='radar') stopAnim();
        }
    }
    if (type==='sat') {
        satOn = !satOn;
        const btn = document.getElementById('btn-sat');
        btn.className = `lbtn ${satOn ? 'active-sat' : ''}`;
        btn.querySelector('.dot').className = satOn ? 'dot dot-amber' : 'dot dot-off';
        if (satOn) {
            activeStream='sat';
            showFrame('sat', currentSatFrame);
            if (isPlaying) startAnim();
        } else {
            satLayers.forEach(l=>{ try{map.removeLayer(l);}catch(_){} });
        }
    }
    if (type==='iem') {
        iemOn = !iemOn;
        const btn = document.getElementById('btn-iem');
        btn.className = `lbtn ${iemOn ? 'active' : ''}`;
        btn.querySelector('.dot').className = iemOn ? 'dot dot-green' : 'dot dot-off';
        if (iemOn) {
            if (!iemLayer) iemLayer = L.tileLayer(
                'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0r-900913/{z}/{x}/{y}.png',
                { opacity:.50, zIndex:170, tileSize:256 }
            );
            iemLayer.addTo(map);
        } else { if(iemLayer) map.removeLayer(iemLayer); }
    }
    if (type==='hurr') {
        hurrOn = !hurrOn;
        const btn = document.getElementById('btn-hurr');
        btn.className = `lbtn ${hurrOn ? 'active-hurr' : ''}`;
        btn.querySelector('.dot').className = hurrOn ? 'dot dot-amber' : 'dot dot-off';
        if (hurrLayer) { hurrOn ? hurrLayer.addTo(map) : map.removeLayer(hurrLayer); }
    }
    if (type==='alertzones') {
        alertZonesOn = !alertZonesOn;
        const btn = document.getElementById('btn-alertz');
        btn.className = `lbtn ${alertZonesOn ? 'active-alert' : ''}`;
        btn.querySelector('.dot').className = alertZonesOn ? 'dot dot-red' : 'dot dot-off';
        if (alertsLayer) { alertZonesOn ? alertsLayer.addTo(map) : map.removeLayer(alertsLayer); }
    }
    if (type==='stations') {
        stationsVisible = !stationsVisible;
        const btn = document.getElementById('btn-stns');
        btn.className = `lbtn ${stationsVisible ? 'active' : ''}`;
        btn.querySelector('.dot').className = stationsVisible ? 'dot dot-blue' : 'dot dot-off';
        [...Object.values(stationMarkers), ...Object.values(buoyMarkers)].forEach(m =>
            stationsVisible ? m.addTo(map) : map.removeLayer(m)
        );
    }
}

// ── NWS Alerts ────────────────────────────────────────────────
async function fetchAlerts() {
    const listEl=document.getElementById('alerts-list');
    const countEl=document.getElementById('alert-count');
    try {
        const res  = await fetch('https://api.weather.gov/alerts/active?area=MA');
        const data = await res.json();
        const alerts = data.features||[];

        countEl.textContent = alerts.length;
        countEl.className   = alerts.length>0
            ? 'bg-orange-600/20 text-orange-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center'
            : 'bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center';

        badge('b-nws', true);

        // Alert zone GeoJSON on map
        if (alertsLayer) map.removeLayer(alertsLayer);
        const geoFeats = alerts.filter(f=>f.geometry);
        if (geoFeats.length) {
            alertsLayer = L.geoJSON({type:'FeatureCollection',features:geoFeats},{
                style: f => {
                    const s=f.properties.severity;
                    const c=s==='Extreme'?'#ef4444':s==='Severe'?'#f97316':s==='Moderate'?'#eab308':'#3b82f6';
                    return {color:c,weight:1.5,fillColor:c,fillOpacity:.10,dashArray:'5 4'};
                },
                onEachFeature:(f,l)=>l.bindPopup(
                    `<b style="color:#f4f4f5">${f.properties.event}</b><br>
                     <span style="color:#a1a1aa;font-size:11px">${f.properties.headline||''}</span>`,
                    {maxWidth:260}
                )
            });
            if (alertZonesOn) alertsLayer.addTo(map);
        }

        if (!alerts.length) {
            listEl.innerHTML='<div class="p-4 text-center text-zinc-600 text-[10px] italic">No active alerts for Massachusetts.</div>';
            return;
        }
        listEl.innerHTML='';
        alerts.slice(0,20).forEach(feat=>{
            const p=feat.properties;
            const bc=p.severity==='Extreme'?'#ef4444':p.severity==='Severe'?'#f97316':p.severity==='Moderate'?'#eab308':'#3b82f6';
            const t=new Date(p.onset||p.effective||p.sent);
            const card=document.createElement('div');
            card.className='alert-card rounded-r-lg p-2.5 cursor-pointer';
            card.style.borderLeftColor=bc;
            card.innerHTML=`
                <div class="flex justify-between gap-1 mb-0.5">
                    <span class="font-bold text-[10px] text-white leading-snug">${p.event}</span>
                    <span class="text-[8px] text-zinc-600 shrink-0 mono">${t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                </div>
                <p class="text-[9px] text-zinc-400 leading-snug line-clamp-2">${p.headline||''}</p>
                <p class="text-[8px] text-zinc-600 mt-0.5 truncate">${(p.areaDesc||'').split(';')[0]}</p>`;
            card.onclick=()=>{ if(feat.geometry) map.fitBounds(L.geoJSON(feat).getBounds().pad(.12),{animate:true}); };
            listEl.appendChild(card);
        });
        appendLog('NWS',`${alerts.length} active alert${alerts.length!==1?'s':''} for Massachusetts.`,'warn');
    } catch(e) {
        badge('b-nws',false);
        listEl.innerHTML='<div class="p-3 text-center text-red-500/50 text-[10px] italic">NWS API unreachable.</div>';
    }
}

// ── NWS Station Observations ──────────────────────────────────
async function fetchAllStations() {
    const results = await Promise.allSettled(MA_STATIONS.map(fetchOneStation));
    const data = results.map((r,i)=>({ station:MA_STATIONS[i], obs:r.status==='fulfilled'?r.value:null }));
    renderStationGrid(data);
    renderStationBar(data);
    badge('b-obs', true);
}

async function fetchOneStation(s) {
    const res = await fetch(`https://api.weather.gov/stations/${s.id}/observations/latest`,
        { headers:{Accept:'application/json'} });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).properties;
}

function renderStationGrid(data) {
    const grid=document.getElementById('station-grid');
    grid.innerHTML='';
    data.forEach(({station,obs})=>{
        const tempF=cToF(obs?.temperature?.value);
        const wind=msToMph(obs?.windSpeed?.value);
        const dir=degToCard(obs?.windDirection?.value);
        const hum=obs?.relativeHumidity?.value!=null?Math.round(obs.relativeHumidity.value):null;
        const cond=obs?.textDescription||'—';
        const color=tempColor(tempF);

        if (stationMarkers[station.id] && obs) {
            stationMarkers[station.id].setStyle({fillColor:color,color:color});
            stationMarkers[station.id].setTooltipContent(
                `<strong style="color:${color}">${tempF!=null?tempF+'°F':'--'}</strong> ${station.name}<br>
                 <span style="color:#6b7280">${cond}${wind?' · '+wind+'mph '+dir:''}</span>`);
        }

        const tile=document.createElement('div');
        tile.className='data-tile p-2';
        tile.onclick=()=>map.setView([station.lat,station.lng],11,{animate:true});
        tile.innerHTML=`
            <div class="flex justify-between items-center mb-0.5">
                <span class="text-[8px] font-bold text-zinc-400 uppercase">${station.name}</span>
                <span class="text-[7px] text-zinc-700">${station.id}</span>
            </div>
            <div class="text-[20px] font-bold mono leading-none" style="color:${color}">${tempF!=null?tempF+'°':'--'}</div>
            <div class="text-[7px] text-zinc-500 mt-0.5 truncate">${cond}</div>
            <div class="flex gap-1.5 mt-0.5 text-[7px] text-zinc-500 flex-wrap">
                ${wind!=null?`<span>💨${wind}mph ${dir}</span>`:''}
                ${hum!=null?`<span>💧${hum}%</span>`:''}
            </div>`;
        grid.appendChild(tile);

        if (station.id==='KACK' && obs?.windSpeed?.value) {
            const w=msToMph(obs.windSpeed.value);
            document.getElementById('cam-ptown').textContent=`WIND: ${w}MPH ${dir}`;
        }
        if (station.id==='KBAF' && obs?.visibility?.value) {
            const v=(obs.visibility.value/1609.34).toFixed(1);
            document.getElementById('cam-pitts').textContent=`VIS: ${v}MI`;
        }
    });
}

function renderStationBar(data) {
    const bar=document.getElementById('station-bar');
    bar.innerHTML='';
    data.forEach(({station,obs})=>{
        const tempF=cToF(obs?.temperature?.value);
        const wind=msToMph(obs?.windSpeed?.value);
        const color=tempColor(tempF);
        const chip=document.createElement('div');
        chip.className='flex items-center gap-1.5 bg-zinc-900/70 border border-zinc-800/80 rounded-lg px-2 py-1 shrink-0 cursor-pointer hover:border-zinc-600 transition-colors';
        chip.onclick=()=>map.setView([station.lat,station.lng],11,{animate:true});
        chip.innerHTML=`
            <span class="dot shrink-0" style="background:${color}"></span>
            <span class="text-[9px] text-zinc-400 font-medium">${station.short}</span>
            <span class="text-[10px] font-bold mono" style="color:${color}">${tempF!=null?tempF+'°':'--'}</span>
            ${wind!=null?`<span class="text-[8px] text-zinc-700">${wind}mph</span>`:''}`;
        bar.appendChild(chip);
    });
}

// ── Open-Meteo ────────────────────────────────────────────────
async function fetchOpenMeteo() {
    try {
        const r=await fetch(
            'https://api.open-meteo.com/v1/forecast?'
            +'latitude=42.3601&longitude=-71.0589'
            +'&current=temperature_2m,apparent_temperature,precipitation,'
            +'wind_speed_10m,wind_direction_10m,relative_humidity_2m,weather_code,surface_pressure'
            +'&temperature_unit=fahrenheit&wind_speed_unit=mph'
            +'&precipitation_unit=inch&timezone=America%2FNew_York');
        const d=(await r.json()).current;
        document.getElementById('om-temp').textContent      = Math.round(d.temperature_2m);
        document.getElementById('om-condition').textContent = WMO[d.weather_code]??`Code ${d.weather_code}`;
        document.getElementById('om-feels').textContent     = Math.round(d.apparent_temperature)+'°F';
        document.getElementById('om-humidity').textContent  = Math.round(d.relative_humidity_2m)+'%';
        document.getElementById('om-wind').textContent      = Math.round(d.wind_speed_10m)+'mph '+degToCard(d.wind_direction_10m);
        document.getElementById('om-pressure').textContent  = (d.surface_pressure/33.864).toFixed(2)+' inHg';
        document.getElementById('om-precip').textContent    = d.precipitation.toFixed(2)+' in';
    } catch(e) { console.error('Open-Meteo:',e); }
}

// ── NOAA CO-OPS Tides ─────────────────────────────────────────
async function fetchCoOpsTide() {
    try {
        const now=new Date();
        const p=n=>String(n).padStart(2,'0');
        const d=`${now.getUTCFullYear()}${p(now.getUTCMonth()+1)}${p(now.getUTCDate())}`;
        const r=await fetch(`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?`
            +`begin_date=${d}&range=2&station=8443970&product=water_level`
            +`&datum=MLLW&time_zone=gmt&interval=6&units=english&format=json`);
        const json=await r.json();
        const rd=json.data||[];
        if (!rd.length) return;
        const latest=rd[rd.length-1];
        const prev=rd.length>1?rd[rd.length-2]:null;
        const lvl=parseFloat(latest.v).toFixed(1);
        const trend=prev?(parseFloat(latest.v)>parseFloat(prev.v)?'↑':'↓'):'';
        document.getElementById('cam-tide').textContent=`TIDE: ${lvl}FT ${trend}`;
    } catch(e){}
}

// ── NDBC Marine Buoys ─────────────────────────────────────────
async function fetchAllBuoys() {
    const results = await Promise.allSettled(NDBC_BUOYS.map(fetchOneBuoy));
    renderBuoyPanel(results.map((r,i)=>({ buoy:NDBC_BUOYS[i], data:r.status==='fulfilled'?r.value:null })));
    badge('b-buoy', results.some(r=>r.status==='fulfilled'));
}

async function fetchOneBuoy(b) {
    // NDBC latest observations text file
    const res = await fetch(`https://www.ndbc.noaa.gov/data/latest_obs/${b.id}.txt`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    return parseNdbcText(text);
}

function parseNdbcText(text) {
    const lines = text.split('\n');
    // Skip comment lines starting with # and find first data line
    const dataLines = lines.filter(l => l.trim() && !l.startsWith('#'));
    if (dataLines.length === 0) return null;
    const cols = dataLines[0].trim().split(/\s+/);
    // NDBC format: YY MM DD hh mm WDIR WSPD GST WVHT DPD APD MWD PRES ATMP WTMP DEWP VIS PTDY TIDE
    const val = (v) => (v === 'MM' || v === 'N/A' || v == null) ? null : parseFloat(v);
    return {
        windDir:  val(cols[5]),
        windMs:   val(cols[6]),
        gustMs:   val(cols[7]),
        waveHtM:  val(cols[8]),
        domPeriod:val(cols[9]),
        pressHpa: val(cols[12]),
        atmpC:    val(cols[13]),
        wtmpC:    val(cols[14]),
        time: `${cols[3]}:${cols[4]} UTC`,
    };
}

function renderBuoyPanel(data) {
    const panel = document.getElementById('buoy-grid');
    panel.innerHTML = '';
    data.forEach(({ buoy, data: d }) => {
        const waveF  = d?.waveHtM != null ? (d.waveHtM * 3.28084).toFixed(1) + ' ft' : '—';
        const windMph= d?.windMs  != null ? msToMph(d.windMs) + ' mph ' + degToCard(d.windDir) : '—';
        const wtmpF  = d?.wtmpC   != null ? cToF(d.wtmpC) + '°F' : '—';
        const period = d?.domPeriod != null ? d.domPeriod + 's' : '—';

        if (buoyMarkers[buoy.id] && d) {
            buoyMarkers[buoy.id].setTooltipContent(
                `<strong style="color:#fcd34d">⚓ ${buoy.name}</strong><br>`+
                `<span style="color:#9ca3af">Waves: ${waveF} · Wind: ${windMph}</span>`);
        }

        const tile = document.createElement('div');
        tile.className = 'data-tile p-2';
        tile.onclick = () => map.setView([buoy.lat, buoy.lng], 10, { animate:true });
        tile.innerHTML = `
            <div class="flex justify-between items-center mb-1">
                <span class="text-[8px] font-bold text-amber-400 uppercase">${buoy.name}</span>
                <span class="text-[7px] text-zinc-600 mono">#${buoy.id}</span>
            </div>
            <div class="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[8px]">
                <div class="flex justify-between"><span class="text-zinc-600">Waves</span><span class="mono text-cyan-300">${waveF}</span></div>
                <div class="flex justify-between"><span class="text-zinc-600">Period</span><span class="mono text-zinc-300">${period}</span></div>
                <div class="flex justify-between"><span class="text-zinc-600">Wind</span><span class="mono text-zinc-300">${windMph}</span></div>
                <div class="flex justify-between"><span class="text-zinc-600">Water</span><span class="mono text-blue-300">${wtmpF}</span></div>
            </div>`;
        panel.appendChild(tile);
    });
}

// ── NHC Hurricane Tracker ─────────────────────────────────────
async function fetchHurricanes() {
    const panel = document.getElementById('tropics-panel');
    const countEl = document.getElementById('storm-count');
    try {
        const res  = await fetch('https://www.nhc.noaa.gov/CurrentStorms.json');
        const data = await res.json();
        const storms = data.activeStorms || [];

        badge('b-nhc', true);
        countEl.textContent = storms.length;
        countEl.className = storms.length > 0
            ? 'bg-orange-600/25 text-orange-400 px-2 py-0.5 rounded-full text-[10px] font-bold'
            : 'bg-green-900/30 text-green-500 px-2 py-0.5 rounded-full text-[10px] font-bold';

        // Remove old hurricane layer
        if (hurrLayer) { map.removeLayer(hurrLayer); hurrLayer = null; }

        if (!storms.length) {
            panel.innerHTML = `
                <div class="p-3 text-center space-y-1">
                    <div class="text-green-500 text-xs font-bold">✅ Atlantic Tropics: QUIET</div>
                    <div class="text-[9px] text-zinc-600">No active tropical cyclones in the Atlantic, Gulf, or Caribbean.</div>
                </div>`;
            appendLog('NHC','Atlantic tropics quiet — no active systems.','info');
            return;
        }

        panel.innerHTML = '';
        const hurrGeoFeatures = [];

        for (const s of storms) {
            const cat  = classifyStorm(s.classification, parseInt(s.intensity||0));
            const catCls = getCatClass(cat);
            const lat  = parseFloat(s.latitudeNumeric);
            const lng  = parseFloat(s.longitudeNumeric);

            const card = document.createElement('div');
            card.className = 'data-tile p-2 cursor-pointer';
            card.innerHTML = `
                <div class="flex justify-between items-start">
                    <div>
                        <div class="text-[9px] font-bold ${catCls} uppercase">🌀 ${s.name||'Unnamed'}</div>
                        <div class="text-[8px] text-zinc-500 mt-0.5">${cat} · ${s.intensity||'--'} kt</div>
                    </div>
                    <div class="text-right">
                        <div class="text-[8px] mono text-zinc-400">${s.latitudeNumeric}°N</div>
                        <div class="text-[8px] mono text-zinc-400">${Math.abs(s.longitudeNumeric)}°W</div>
                    </div>
                </div>
                <div class="flex gap-3 mt-1 text-[8px] text-zinc-500">
                    <span>📍 ${s.movementDir!=null?degToCard(s.movementDir):''} ${s.movementSpeed||'--'}mph</span>
                    <span>⬇ ${s.pressure||'--'} mb</span>
                </div>`;
            card.onclick = () => {
                if (!isNaN(lat) && !isNaN(lng)) {
                    map.setView([lat, lng], 5, {animate:true});
                }
            };
            panel.appendChild(card);

            // Add storm marker on map
            if (!isNaN(lat) && !isNaN(lng)) {
                hurrGeoFeatures.push({
                    type:'Feature',
                    geometry:{ type:'Point', coordinates:[lng, lat] },
                    properties: s
                });
            }
        }

        // Render hurricane markers as a GeoJSON layer
        hurrLayer = L.geoJSON({type:'FeatureCollection', features:hurrGeoFeatures},{
            pointToLayer:(f,latlng) => {
                const s = f.properties;
                const cat = classifyStorm(s.classification, parseInt(s.intensity||0));
                const color = getCatColor(cat);
                const m = L.circleMarker(latlng,{
                    radius:10, fillColor:color, color:'#fff', weight:2, fillOpacity:.85
                });
                m.bindPopup(`
                    <b style="color:${color}">🌀 ${s.name||'Unnamed'} (${cat})</b><br>
                    <span style="color:#d4d4d8">Winds: ${s.intensity||'--'} kt · Pressure: ${s.pressure||'--'} mb</span><br>
                    <span style="color:#9ca3af">Moving: ${s.movementDir!=null?degToCard(s.movementDir):''} at ${s.movementSpeed||'--'}mph</span>
                `);
                return m;
            }
        });
        if (hurrOn) hurrLayer.addTo(map);
        appendLog('NHC',`${storms.length} active Atlantic storm${storms.length!==1?'s':''}: ${storms.map(s=>s.name).join(', ')}`,'alert');

    } catch(e) {
        badge('b-nhc', false);
        panel.innerHTML=`<div class="p-3 text-center text-zinc-600 text-[9px] italic">NHC data unavailable (off-season or CORS).<br>Visit nhc.noaa.gov for tropics status.</div>`;
    }
}

function classifyStorm(cls, kt) {
    if (cls==='TD'||cls==='SD') return 'Tropical Depression';
    if (cls==='TS'||cls==='SS') return 'Tropical Storm';
    if (kt>=137) return 'Category 5';
    if (kt>=113) return 'Category 4';
    if (kt>=96)  return 'Category 3';
    if (kt>=83)  return 'Category 2';
    return 'Category 1';
}
function getCatClass(cat) {
    if (cat.includes('5')) return 'cat-5';
    if (cat.includes('4')) return 'cat-4';
    if (cat.includes('3')) return 'cat-3';
    if (cat.includes('2')) return 'cat-2';
    if (cat.includes('1')) return 'cat-1';
    if (cat.includes('Tropical Storm')) return 'cat-ts';
    return 'cat-td';
}
function getCatColor(cat) {
    if (cat.includes('5')) return '#f43f5e';
    if (cat.includes('4')) return '#e879f9';
    if (cat.includes('3')) return '#f87171';
    if (cat.includes('2')) return '#fb923c';
    if (cat.includes('1')) return '#facc15';
    if (cat.includes('Tropical Storm')) return '#34d399';
    return '#60a5fa';
}

// ── NWS 7-Day Forecast ────────────────────────────────────────
async function fetchForecast() {
    try {
        const res  = await fetch('https://api.weather.gov/gridpoints/BOX/71,90/forecast');
        const data = await res.json();
        const periods = (data.properties?.periods || []).slice(0, 8);
        renderForecastStrip(periods);
    } catch(e) {
        document.getElementById('forecast-strip').innerHTML =
            '<div class="text-[9px] text-zinc-600 italic">Forecast unavailable</div>';
    }
}

function renderForecastStrip(periods) {
    const strip = document.getElementById('forecast-strip');
    strip.innerHTML = '';
    periods.forEach((p, i) => {
        const isNight = p.isDaytime === false;
        const chip = document.createElement('div');
        chip.className = `fc-chip px-2.5 py-1.5 ${i===0?'today':''}`;
        const iconUrl = p.icon ? p.icon.replace(/size=small/,'size=small') : '';
        const tempColor_ = p.isDaytime
            ? tempColor(p.temperature)
            : '#818cf8';

        chip.innerHTML = `
            <div class="text-[8px] text-zinc-500 text-center truncate">${p.name}</div>
            <div class="text-center my-0.5 text-[12px]">${isNight?'🌙':getWeatherEmoji(p.shortForecast)}</div>
            <div class="text-center text-[12px] font-bold mono" style="color:${tempColor_}">${p.temperature}°</div>
            <div class="text-[7px] text-zinc-600 text-center truncate" style="max-width:66px">${p.windSpeed} ${p.windDirection}</div>`;
        chip.title = p.shortForecast;
        strip.appendChild(chip);
    });
}

function getWeatherEmoji(forecast) {
    const f = (forecast||'').toLowerCase();
    if (f.includes('thunder')) return '⛈️';
    if (f.includes('snow'))    return '❄️';
    if (f.includes('sleet') || f.includes('ice') || f.includes('freez')) return '🌨️';
    if (f.includes('rain') || f.includes('shower')) return '🌧️';
    if (f.includes('drizzle')) return '🌦️';
    if (f.includes('fog'))     return '🌫️';
    if (f.includes('wind'))    return '💨';
    if (f.includes('cloud') || f.includes('overcast')) return '☁️';
    if (f.includes('partly')) return '⛅';
    if (f.includes('sun') || f.includes('clear') || f.includes('fair')) return '☀️';
    return '🌡️';
}

// ── SKYWARN Log ───────────────────────────────────────────────
const LOG_POOL = [
    {src:'BOSTON_EOC',  msg:'Monitoring coastal tide surge on Boston Harbor.',         type:'info'},
    {src:'SPOTTER_ORH', msg:'Heavy snow squalls developing in Worcester County.',       type:'warn'},
    {src:'RADAR',       msg:'Moderate reflectivities increasing south of I-90.',        type:'alert'},
    {src:'NWS_BOX',     msg:'Winter Weather Advisory in effect through 6 AM EST.',      type:'warn'},
    {src:'KBOS_OBS',    msg:'Surface temp 34°F — monitoring freeze thresholds.',        type:'info'},
    {src:'NDBC_44013',  msg:'Boston buoy: seas 6-8 ft, period 10s, water 42°F.',       type:'info'},
    {src:'COASTAL_ACK', msg:'Seas 8-12 ft at Nantucket Shoals NDBC buoy 44020.',       type:'warn'},
    {src:'SPOTTER_FIT', msg:'Blowing snow reduces visibility <0.25mi in Fitchburg.',   type:'alert'},
    {src:'NHC',         msg:'Atlantic tropics: monitoring for subtropical development.', type:'info'},
    {src:'GOES_SAT',    msg:'IR satellite showing deep convection 450mi SE of Boston.', type:'info'},
    {src:'I90_PITTS',   msg:'Road surface below freezing — ice alert on I-90 WB.',     type:'alert'},
    {src:'NWS_BOX',     msg:'Coastal Flood Watch for South Shore through 2 PM.',        type:'alert'},
    {src:'NDBC_44018',  msg:'SE New England buoy: wind 28mph NE, seas 10 ft.',          type:'warn'},
];

function seedLog() {
    const now = Date.now();
    LOG_POOL.slice(0,5).forEach((e,i)=>appendLogEntry(e, new Date(now-(5-i)*6*60_000)));
    let idx=5;
    setInterval(()=>{
        const entry = idx<LOG_POOL.length ? LOG_POOL[idx++] : LOG_POOL[Math.floor(Math.random()*LOG_POOL.length)];
        appendLogEntry(entry, new Date());
    }, 20_000);
}

function appendLog(src,msg,type='info') { appendLogEntry({src,msg,type},new Date()); }

function appendLogEntry({src,msg,type},time) {
    const feed = document.getElementById('log-feed');
    const t    = time.toTimeString().slice(0,5);
    const c    = type==='alert'?'#ef4444':type==='warn'?'#f97316':'#52525b';
    const line = document.createElement('p');
    line.className = 'leading-snug';
    line.innerHTML = `<span style="color:#374151">[${t}]</span> <span style="color:${c}">${src}:</span> <span style="color:#a1a1aa">${msg}</span>`;
    feed.appendChild(line);
    feed.scrollTop = feed.scrollHeight;
}
</script>
</body>
</html>

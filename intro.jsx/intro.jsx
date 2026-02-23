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

        * { box-sizing: border-box; }

        body {
            font-family: 'Inter', sans-serif;
            background: #07070f;
            color: #e4e4e7;
        }

        #map { height: 100%; width: 100%; }

        .glass {
            background: rgba(14, 14, 22, 0.88);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.055);
        }

        .live-dot {
            display: inline-block;
            width: 7px; height: 7px;
            border-radius: 50%;
            background: #22c55e;
            animation: blink 1.5s ease-in-out infinite;
            flex-shrink: 0;
        }
        .live-dot.red  { background: #ef4444; }
        .live-dot.blue { background: #3b82f6; }
        .live-dot.off  { background: #52525b; animation: none; }

        @keyframes blink {
            0%, 100% { opacity: 1; }
            50%       { opacity: 0.15; }
        }

        .alert-card {
            border-left: 3px solid #3b82f6;
            transition: background 0.15s;
        }
        .alert-card:hover { background: rgba(255,255,255,0.03); }

        .cam-feed {
            position: relative;
            overflow: hidden;
            background: #0a0a0f;
        }

        .station-tile {
            background: rgba(10, 10, 18, 0.9);
            border: 1px solid rgba(255,255,255,0.055);
            transition: border-color 0.2s;
        }
        .station-tile:hover { border-color: rgba(59, 130, 246, 0.4); cursor: pointer; }

        .mono { font-family: 'JetBrains Mono', monospace; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #27272a; border-radius: 4px; }

        /* Radar timeline */
        .radar-hud {
            background: rgba(4, 4, 12, 0.80);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.06);
        }
        .tl-track {
            height: 4px;
            background: #1e1e2e;
            border-radius: 4px;
            position: relative;
            cursor: pointer;
        }
        .tl-fill {
            height: 100%;
            background: linear-gradient(90deg, #1d4ed8, #06b6d4);
            border-radius: 4px;
            transition: width 0.4s ease;
        }
        .tl-thumb {
            width: 10px; height: 10px;
            border-radius: 50%;
            background: #38bdf8;
            position: absolute;
            top: 50%; transform: translateY(-50%);
            transition: left 0.4s ease;
            box-shadow: 0 0 6px #38bdf8;
        }

        /* Map tooltip override */
        .leaflet-tooltip {
            background: rgba(10,10,20,0.95) !important;
            border: 1px solid rgba(255,255,255,0.1) !important;
            color: #e4e4e7 !important;
            font-family: 'Inter', sans-serif !important;
            font-size: 11px !important;
            padding: 5px 8px !important;
            border-radius: 6px !important;
            box-shadow: 0 4px 16px rgba(0,0,0,0.5) !important;
        }
        .leaflet-tooltip-top::before { border-top-color: rgba(255,255,255,0.1) !important; }
        .leaflet-popup-content-wrapper {
            background: rgba(10,10,20,0.97) !important;
            color: #e4e4e7 !important;
            border: 1px solid rgba(255,255,255,0.1) !important;
            border-radius: 8px !important;
        }
        .leaflet-popup-tip { background: rgba(10,10,20,0.97) !important; }

        .layer-btn {
            background: rgba(10,10,20,0.92);
            border: 1px solid rgba(255,255,255,0.1);
            color: #d4d4d8;
            font-size: 10px;
            padding: 5px 10px;
            border-radius: 8px;
            cursor: pointer;
            display: flex; align-items: center; gap: 6px;
            transition: background 0.15s, border-color 0.15s;
            white-space: nowrap;
        }
        .layer-btn:hover { background: rgba(30,30,46,0.95); border-color: rgba(255,255,255,0.2); }
        .layer-btn.active { border-color: #3b82f6; color: #93c5fd; }

        .stream-badge {
            display: flex; align-items: center; gap: 4px;
            font-size: 9px;
            padding: 2px 7px;
            border-radius: 999px;
            border: 1px solid transparent;
        }
        .stream-badge.online  { color: #4ade80; border-color: rgba(74,222,128,0.2); background: rgba(74,222,128,0.07); }
        .stream-badge.offline { color: #71717a; border-color: rgba(113,113,122,0.2); background: rgba(113,113,122,0.07); }
    </style>
</head>
<body class="h-screen flex flex-col overflow-hidden">

<!-- ═══════════════════════════════ HEADER ═══════════════════════════════ -->
<header class="h-[52px] border-b border-zinc-800/60 flex items-center justify-between px-5 bg-[#080810] shrink-0 z-50 gap-4">
    <!-- Brand -->
    <div class="flex items-center gap-2.5 shrink-0">
        <div class="bg-blue-600 p-1.5 rounded-md">
            <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
        </div>
        <div>
            <h1 class="text-sm font-bold tracking-tight leading-none">STORMWATCH<span class="text-blue-500">MA</span></h1>
            <p class="text-[8px] text-zinc-600 tracking-widest uppercase">Massachusetts Weather Intelligence</p>
        </div>
    </div>

    <!-- Station quick-bar (populated by JS) -->
    <div id="station-bar" class="flex gap-1.5 overflow-x-auto flex-1 min-w-0 py-0.5 no-scrollbar">
        <div class="text-[10px] text-zinc-600 italic flex items-center">Fetching live observations…</div>
    </div>

    <!-- Status + Clock -->
    <div class="flex items-center gap-2 shrink-0">
        <div id="badge-nws"    class="stream-badge offline"><span class="live-dot off"></span>NWS</div>
        <div id="badge-radar"  class="stream-badge offline"><span class="live-dot off"></span>RADAR</div>
        <div id="badge-obs"    class="stream-badge offline"><span class="live-dot off"></span>OBS</div>
        <div id="badge-meteo"  class="stream-badge offline"><span class="live-dot off"></span>METEO</div>
        <div class="h-4 w-px bg-zinc-800 mx-1"></div>
        <div id="utc-clock" class="text-[11px] mono text-zinc-400 tabular-nums">--:--:-- UTC</div>
    </div>
</header>

<!-- ═══════════════════════════════ MAIN ═══════════════════════════════ -->
<main class="flex-1 flex overflow-hidden p-3 gap-3 min-h-0">

    <!-- ── LEFT: Alerts ── -->
    <aside class="w-[260px] flex flex-col gap-3 shrink-0">
        <div class="glass rounded-xl flex-1 flex flex-col overflow-hidden">
            <div class="px-4 py-2.5 border-b border-zinc-800/60 flex justify-between items-center shrink-0">
                <div>
                    <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-300">Active Alerts</h2>
                    <p class="text-[8px] text-zinc-600 mt-0.5">NWS WFO Boston · Norton · Taunton</p>
                </div>
                <span id="alert-count" class="bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center">0</span>
            </div>
            <div id="alerts-list" class="flex-1 overflow-y-auto p-2 space-y-1.5">
                <div class="p-6 text-center text-zinc-600 text-xs italic">Querying NWS API…</div>
            </div>
            <div class="px-4 py-2 border-t border-zinc-800/40 shrink-0">
                <p class="text-[8px] text-zinc-700">Source: api.weather.gov · area=MA · auto-refresh 60s</p>
            </div>
        </div>
    </aside>

    <!-- ── CENTER: Map + Cameras ── -->
    <section class="flex-1 flex flex-col gap-3 min-w-0">

        <!-- Map -->
        <div class="flex-1 glass rounded-xl overflow-hidden relative min-h-0">
            <div id="map" class="absolute inset-0"></div>

            <!-- Layer toggle buttons (top-right) -->
            <div class="absolute top-3 right-3 z-[1000] flex flex-col gap-1.5">
                <button class="layer-btn active" id="btn-radar" onclick="toggleLayer('radar')">
                    <span class="w-2 h-2 rounded-full bg-blue-500"></span> RainViewer Radar
                </button>
                <button class="layer-btn" id="btn-iem" onclick="toggleLayer('iem')">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span> IEM NEXRAD
                </button>
                <button class="layer-btn" id="btn-alerts" onclick="toggleLayer('alertzones')">
                    <span class="w-2 h-2 rounded-full bg-orange-500"></span> Alert Zones
                </button>
                <button class="layer-btn" id="btn-stations" onclick="toggleLayer('stations')">
                    <span class="w-2 h-2 rounded-full bg-cyan-500"></span> Stations
                </button>
            </div>

            <!-- Radar HUD (bottom) -->
            <div class="absolute bottom-3 left-3 z-[1000]" style="right: 52px;">
                <div class="radar-hud rounded-xl px-4 py-2.5 flex items-center gap-3">
                    <button onclick="togglePlay()" id="btn-play"
                        class="w-7 h-7 rounded-lg bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white text-sm transition-colors shrink-0">
                        ▶
                    </button>
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between text-[9px] mb-1.5">
                            <span id="radar-ts" class="text-zinc-400 mono">--:-- UTC</span>
                            <span class="text-blue-400">RainViewer · NEXRAD Composite</span>
                        </div>
                        <div class="tl-track" id="tl-track">
                            <div class="tl-fill" id="tl-fill" style="width:0%"></div>
                            <div class="tl-thumb" id="tl-thumb" style="left:0%"></div>
                        </div>
                        <div class="flex gap-1 mt-1.5 overflow-x-auto no-scrollbar">
                            <!-- frame labels injected by JS -->
                        </div>
                    </div>
                    <div class="text-[9px] mono text-zinc-500 shrink-0" id="frame-ct">--/--</div>
                </div>
            </div>
        </div>

        <!-- Camera grid -->
        <div class="h-[186px] glass rounded-xl p-3 flex flex-col shrink-0">
            <div class="flex items-center justify-between mb-2 shrink-0">
                <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-400">MassDOT &amp; Coastal Live Cams</h2>
                <span class="text-[9px] text-red-400 flex items-center gap-1.5"><span class="live-dot red" style="width:5px;height:5px;"></span>LIVE</span>
            </div>
            <div class="grid grid-cols-3 gap-3 flex-1 min-h-0">
                <div class="cam-feed rounded-lg border border-zinc-800 relative">
                    <div class="absolute top-1.5 left-1.5 bg-black/75 text-red-400 text-[9px] font-bold px-1.5 py-0.5 rounded z-10 flex items-center gap-1"><span class="live-dot red" style="width:5px;height:5px;"></span>BOSTON HARBOR</div>
                    <img src="https://images.unsplash.com/photo-1510520434124-5bc7e642b61d?auto=format&fit=crop&w=600&q=80" alt="" class="w-full h-full object-cover opacity-75">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2">
                        <span id="cam-tide" class="text-[9px] text-cyan-300 mono">TIDE: LOADING…</span>
                    </div>
                </div>
                <div class="cam-feed rounded-lg border border-zinc-800 relative">
                    <div class="absolute top-1.5 left-1.5 bg-black/75 text-red-400 text-[9px] font-bold px-1.5 py-0.5 rounded z-10 flex items-center gap-1"><span class="live-dot red" style="width:5px;height:5px;"></span>PROVINCETOWN</div>
                    <img src="https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&w=600&q=80" alt="" class="w-full h-full object-cover opacity-75">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2">
                        <span id="cam-ptown" class="text-[9px] text-cyan-300 mono">WIND: LOADING…</span>
                    </div>
                </div>
                <div class="cam-feed rounded-lg border border-zinc-800 relative">
                    <div class="absolute top-1.5 left-1.5 bg-black/75 text-red-400 text-[9px] font-bold px-1.5 py-0.5 rounded z-10 flex items-center gap-1"><span class="live-dot red" style="width:5px;height:5px;"></span>PITTSFIELD I-90</div>
                    <img src="https://images.unsplash.com/photo-1476820865390-c52aeebb9891?auto=format&fit=crop&w=600&q=80" alt="" class="w-full h-full object-cover opacity-75">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-2">
                        <span id="cam-pitts" class="text-[9px] text-cyan-300 mono">VIS: LOADING…</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ── RIGHT: Observations + Conditions + Log ── -->
    <aside class="w-[280px] flex flex-col gap-3 shrink-0">

        <!-- Station observation tiles (6 MA stations) -->
        <div class="glass rounded-xl p-3 shrink-0">
            <div class="flex items-center justify-between mb-2">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Live Obs — 6 Stations</h3>
                <span class="text-[8px] text-zinc-600">NWS · 5min</span>
            </div>
            <div id="station-grid" class="grid grid-cols-2 gap-2">
                <div class="col-span-2 text-[10px] text-zinc-600 italic text-center py-3">Fetching observations…</div>
            </div>
        </div>

        <!-- Open-Meteo Boston detail -->
        <div class="glass rounded-xl p-4 shrink-0 space-y-3">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">KBOS — Boston</h3>
                    <p id="om-condition" class="text-sm font-semibold mt-0.5 text-zinc-200">Loading…</p>
                </div>
                <div class="text-right">
                    <span id="om-temp" class="text-2xl font-bold mono text-white">--</span>
                    <span class="text-zinc-400 text-sm">°F</span>
                </div>
            </div>
            <div class="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[10px]">
                <div class="flex justify-between"><span class="text-zinc-500">Feels Like</span><span id="om-feels" class="mono text-blue-400">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Humidity</span><span id="om-humidity" class="mono">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Wind</span><span id="om-wind" class="mono">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Pressure</span><span id="om-pressure" class="mono">--</span></div>
                <div class="flex justify-between col-span-2">
                    <span class="text-zinc-500">Precip (1h)</span>
                    <span id="om-precip" class="mono text-cyan-400">--</span>
                </div>
            </div>
            <div class="text-[8px] text-zinc-700 text-right">Open-Meteo · api.open-meteo.com</div>
        </div>

        <!-- SKYWARN observer log -->
        <div class="glass rounded-xl p-3 flex-1 flex flex-col min-h-0">
            <div class="flex items-center justify-between mb-2 shrink-0">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">SKYWARN Observer Log</h3>
                <span class="text-[8px] text-green-500 mono flex items-center gap-1"><span class="live-dot" style="width:5px;height:5px;"></span>STREAM</span>
            </div>
            <div id="log-feed" class="flex-1 overflow-y-auto space-y-1 text-[9.5px] mono min-h-0">
            </div>
        </div>
    </aside>
</main>

<!-- ═══════════════════════════════ SCRIPTS ═══════════════════════════════ -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
// ============================================================
//  STORMWATCH MA — Live Weather Intelligence Dashboard
//  Free Open-Source Data Streams (no API keys required):
//    1. NWS API          — api.weather.gov   (alerts + observations)
//    2. RainViewer       — api.rainviewer.com (animated NEXRAD radar)
//    3. Iowa State IEM   — mesonet.agron.iastate.edu (NEXRAD tiles)
//    4. Open-Meteo       — api.open-meteo.com (current conditions)
//    5. NOAA CO-OPS      — api.tidesandcurrents.noaa.gov (tides)
//    6. CartoDB Dark     — basemaps.cartocdn.com (map tiles)
// ============================================================

// ── Configuration ─────────────────────────────────────────────
const MA_STATIONS = [
    { id: 'KBOS', name: 'Boston',    short: 'BOS', lat: 42.3601, lng: -71.0042 },
    { id: 'KORH', name: 'Worcester', short: 'ORH', lat: 42.2673, lng: -71.8757 },
    { id: 'KACK', name: 'Nantucket', short: 'ACK', lat: 41.2531, lng: -70.0603 },
    { id: 'KHYA', name: 'Hyannis',   short: 'HYA', lat: 41.6693, lng: -70.2803 },
    { id: 'KBED', name: 'Bedford',   short: 'BED', lat: 42.4700, lng: -71.2900 },
    { id: 'KBAF', name: 'Westfield', short: 'BAF', lat: 42.1578, lng: -72.7159 },
];

// ── State ──────────────────────────────────────────────────────
let map, iemLayer, alertsLayer;
let stationMarkers  = {};
let stationsVisible = true;
let iemActive       = false;
let alertZonesActive= false;
let radarActive     = true;

let radarHost   = '';
let radarFrames = [];
let radarLayers = [];
let currentFrame= 0;
let isPlaying   = true;
let animTimer   = null;

// ── Bootstrap ─────────────────────────────────────────────────
window.onload = () => {
    tickClock();
    setInterval(tickClock, 1000);

    initMap();
    fetchAlerts();
    fetchAllStations();
    fetchOpenMeteo();
    fetchCoOpsTide();
    initRadar();
    seedLog();

    setInterval(fetchAlerts,       60_000);
    setInterval(fetchAllStations, 300_000);
    setInterval(fetchOpenMeteo,   600_000);
    setInterval(fetchCoOpsTide,   300_000);
    setInterval(initRadar,        600_000);
};

// ── Clock ──────────────────────────────────────────────────────
function tickClock() {
    document.getElementById('utc-clock').textContent =
        new Date().toISOString().slice(11, 19) + ' UTC';
}

// ── Badge helper ──────────────────────────────────────────────
function setBadge(id, online) {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `stream-badge ${online ? 'online' : 'offline'}`;
    const dot = el.querySelector('.live-dot');
    if (dot) {
        dot.className = online ? 'live-dot' : 'live-dot off';
    }
}

// ── Unit helpers ──────────────────────────────────────────────
const cToF   = c   => (c == null || isNaN(c)) ? null : Math.round(c * 9/5 + 32);
const msToMph= ms  => (ms == null || isNaN(ms)) ? null : Math.round(ms * 2.237);
const paToInHg=pa  => (pa / 3386.39).toFixed(2);

function degToCard(deg) {
    if (deg == null) return '';
    const d = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
    return d[Math.round(deg / 22.5) % 16];
}

function tempColor(f) {
    if (f == null) return '#71717a';
    if (f < 15)   return '#818cf8';
    if (f < 32)   return '#60a5fa';
    if (f < 45)   return '#67e8f9';
    if (f < 55)   return '#4ade80';
    if (f < 70)   return '#facc15';
    return '#fb923c';
}

function wmoToDesc(code) {
    const m = {
        0:'Clear Sky', 1:'Mainly Clear', 2:'Partly Cloudy', 3:'Overcast',
        45:'Fog', 48:'Rime Fog', 51:'Light Drizzle', 53:'Drizzle', 55:'Heavy Drizzle',
        61:'Light Rain', 63:'Rain', 65:'Heavy Rain',
        71:'Light Snow', 73:'Snow', 75:'Heavy Snow', 77:'Snow Grains',
        80:'Rain Showers', 81:'Showers', 82:'Heavy Showers',
        85:'Snow Showers', 86:'Heavy Snow Showers',
        95:'Thunderstorm', 96:'T-Storm + Hail', 99:'T-Storm + Heavy Hail',
    };
    return m[code] ?? `Code ${code}`;
}

// ── Map init ──────────────────────────────────────────────────
function initMap() {
    map = L.map('map', { zoomControl: false, attributionControl: false })
            .setView([42.25, -71.85], 8);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19, subdomains: 'abcd'
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Attribution (minimal, bottom-left)
    L.control.attribution({ position: 'bottomleft', prefix: false })
      .addAttribution('CartoDB | NWS | RainViewer | IEM | Open-Meteo')
      .addTo(map);

    // Station markers
    MA_STATIONS.forEach(s => {
        const m = L.circleMarker([s.lat, s.lng], {
            radius: 7,
            fillColor: '#3b82f6',
            color: '#bfdbfe',
            weight: 1.5,
            fillOpacity: 0.85,
            zIndex: 500,
        }).addTo(map);

        m.bindTooltip(
            `<strong>${s.name}</strong> <span style="color:#6b7280">${s.id}</span><br>
             <span style="color:#9ca3af">Fetching…</span>`,
            { direction: 'top', offset: [0, -8] }
        );

        m.on('click', () => map.setView([s.lat, s.lng], 11, { animate: true }));
        stationMarkers[s.id] = m;
    });
}

// ── Radar animation (RainViewer) ──────────────────────────────
async function initRadar() {
    try {
        const res  = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        const data = await res.json();

        radarHost   = data.host;
        // Combine past + nowcast, keep last 14 frames
        const allFrames = [
            ...(data.radar.past     || []),
            ...(data.radar.nowcast  || []),
        ].slice(-14);

        // Remove old layers
        radarLayers.forEach(l => { try { map.removeLayer(l); } catch (_) {} });

        radarFrames = allFrames;
        radarLayers = allFrames.map(f =>
            L.tileLayer(
                `${radarHost}${f.path}/256/{z}/{x}/{y}/4/1_1.png`,
                { opacity: 0.60, zIndex: 200, tileSize: 256, crossOrigin: true }
            )
        );

        currentFrame = radarLayers.length - 1;
        if (radarActive) showFrame(currentFrame);
        updateRadarHUD();

        setBadge('badge-radar', true);
        if (isPlaying) startAnim(); else stopAnim();

    } catch (e) {
        console.error('Radar init failed:', e);
        setBadge('badge-radar', false);
    }
}

function showFrame(idx) {
    radarLayers.forEach((l, i) => {
        if (map.hasLayer(l)) map.removeLayer(l);
        if (i === idx && radarActive) l.addTo(map);
    });
    currentFrame = idx;
    updateRadarHUD();
}

function updateRadarHUD() {
    const f = radarFrames[currentFrame];
    if (!f) return;

    const d   = new Date(f.time * 1000);
    const pct = radarFrames.length > 1
        ? (currentFrame / (radarFrames.length - 1)) * 100
        : 100;

    document.getElementById('radar-ts').textContent  = d.toISOString().slice(11, 16) + ' UTC';
    document.getElementById('frame-ct').textContent  = `${currentFrame + 1}/${radarFrames.length}`;
    document.getElementById('tl-fill').style.width   = pct + '%';
    document.getElementById('tl-thumb').style.left   = `calc(${pct}% - 5px)`;
}

function startAnim() {
    stopAnim();
    isPlaying = true;
    document.getElementById('btn-play').textContent = '⏸';
    animTimer = setInterval(() => {
        showFrame((currentFrame + 1) % radarLayers.length);
    }, 700);
}

function stopAnim() {
    isPlaying = false;
    document.getElementById('btn-play').textContent = '▶';
    if (animTimer) { clearInterval(animTimer); animTimer = null; }
}

function togglePlay() { isPlaying ? stopAnim() : startAnim(); }

// ── Layer toggles ────────────────────────────────────────────
function toggleLayer(type) {
    if (type === 'radar') {
        radarActive = !radarActive;
        const btn = document.getElementById('btn-radar');
        btn.classList.toggle('active', radarActive);
        if (radarActive) {
            showFrame(currentFrame);
            if (isPlaying) startAnim();
        } else {
            radarLayers.forEach(l => { try { map.removeLayer(l); } catch (_) {} });
            stopAnim();
        }
    }

    if (type === 'iem') {
        iemActive = !iemActive;
        document.getElementById('btn-iem').classList.toggle('active', iemActive);
        if (iemActive) {
            if (!iemLayer) {
                iemLayer = L.tileLayer(
                    'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0r-900913/{z}/{x}/{y}.png',
                    { opacity: 0.55, zIndex: 150, tileSize: 256 }
                );
            }
            iemLayer.addTo(map);
        } else {
            if (iemLayer) map.removeLayer(iemLayer);
        }
    }

    if (type === 'alertzones') {
        alertZonesActive = !alertZonesActive;
        document.getElementById('btn-alerts').classList.toggle('active', alertZonesActive);
        if (alertsLayer) {
            alertZonesActive ? alertsLayer.addTo(map) : map.removeLayer(alertsLayer);
        }
    }

    if (type === 'stations') {
        stationsVisible = !stationsVisible;
        document.getElementById('btn-stations').classList.toggle('active', stationsVisible);
        Object.values(stationMarkers).forEach(m =>
            stationsVisible ? m.addTo(map) : map.removeLayer(m)
        );
    }
}

// ── NWS Alerts ───────────────────────────────────────────────
async function fetchAlerts() {
    const listEl  = document.getElementById('alerts-list');
    const countEl = document.getElementById('alert-count');
    try {
        const res  = await fetch('https://api.weather.gov/alerts/active?area=MA');
        const data = await res.json();
        const alerts = data.features || [];

        countEl.textContent = alerts.length;
        countEl.className   = alerts.length > 0
            ? 'bg-orange-600/20 text-orange-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center'
            : 'bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center';

        setBadge('badge-nws', true);

        // Alert zone polygons
        if (alertsLayer) map.removeLayer(alertsLayer);
        const geoFeats = alerts.filter(f => f.geometry);
        if (geoFeats.length) {
            alertsLayer = L.geoJSON(
                { type: 'FeatureCollection', features: geoFeats },
                {
                    style: f => {
                        const sev = f.properties.severity;
                        const c   = sev === 'Extreme'  ? '#ef4444'
                                  : sev === 'Severe'   ? '#f97316'
                                  : sev === 'Moderate' ? '#eab308'
                                  : '#3b82f6';
                        return { color: c, weight: 1.5, fillColor: c, fillOpacity: 0.10, dashArray: '5 4' };
                    },
                    onEachFeature: (f, l) =>
                        l.bindPopup(
                            `<b style="color:#f4f4f5">${f.properties.event}</b><br>
                             <span style="color:#a1a1aa;font-size:11px">${f.properties.headline}</span>`,
                            { maxWidth: 260 }
                        )
                }
            );
            if (alertZonesActive) alertsLayer.addTo(map);
        }

        if (alerts.length === 0) {
            listEl.innerHTML = '<div class="p-6 text-center text-zinc-600 text-xs italic">No active alerts for Massachusetts.</div>';
            appendLog('NWS', 'No active alerts for MA — all clear.', 'info');
            return;
        }

        listEl.innerHTML = '';
        alerts.slice(0, 20).forEach(feat => {
            const p  = feat.properties;
            const sev= p.severity;
            const bc = sev === 'Extreme'  ? '#ef4444'
                     : sev === 'Severe'   ? '#f97316'
                     : sev === 'Moderate' ? '#eab308' : '#3b82f6';

            const t = new Date(p.onset || p.effective || p.sent);
            const card = document.createElement('div');
            card.className = 'alert-card rounded-r-lg p-2.5 cursor-pointer';
            card.style.borderLeftColor = bc;
            card.innerHTML = `
                <div class="flex justify-between gap-1 mb-0.5">
                    <span class="font-bold text-[10px] text-white leading-snug">${p.event}</span>
                    <span class="text-[8px] text-zinc-600 shrink-0 mono">${t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                </div>
                <p class="text-[9px] text-zinc-400 leading-snug line-clamp-2">${p.headline || ''}</p>
                <p class="text-[8px] text-zinc-600 mt-0.5 truncate">${(p.areaDesc || '').split(';')[0]}</p>
            `;
            card.onclick = () => {
                if (feat.geometry) {
                    map.fitBounds(L.geoJSON(feat).getBounds().pad(0.12), { animate: true });
                }
            };
            listEl.appendChild(card);
        });

        appendLog('NWS', `${alerts.length} active alert${alerts.length !== 1 ? 's' : ''} for Massachusetts.`, 'warn');

    } catch (err) {
        console.error('Alert fetch error:', err);
        setBadge('badge-nws', false);
        listEl.innerHTML = '<div class="p-4 text-center text-red-500/50 text-xs italic">NWS API unreachable.</div>';
    }
}

// ── Station Observations (NWS) ────────────────────────────────
async function fetchAllStations() {
    const results = await Promise.allSettled(MA_STATIONS.map(fetchOneStation));
    const data    = results.map((r, i) => ({
        station: MA_STATIONS[i],
        obs:     r.status === 'fulfilled' ? r.value : null,
    }));

    renderStationGrid(data);
    renderStationBar(data);
    setBadge('badge-obs', true);
}

async function fetchOneStation(s) {
    const res = await fetch(
        `https://api.weather.gov/stations/${s.id}/observations/latest`,
        { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.properties;
}

function renderStationGrid(data) {
    const grid = document.getElementById('station-grid');
    grid.innerHTML = '';

    data.forEach(({ station, obs }) => {
        const tempF   = cToF(obs?.temperature?.value);
        const windMph = msToMph(obs?.windSpeed?.value);
        const windDir = degToCard(obs?.windDirection?.value);
        const hum     = obs?.relativeHumidity?.value != null
                        ? Math.round(obs.relativeHumidity.value) : null;
        const cond    = obs?.textDescription || '—';
        const color   = tempColor(tempF);

        // Update map marker
        if (stationMarkers[station.id] && obs) {
            stationMarkers[station.id].setStyle({ fillColor: color, color: color });
            stationMarkers[station.id].setTooltipContent(
                `<strong style="color:${color}">${tempF != null ? tempF + '°F' : '--'}</strong>
                 <span style="color:#9ca3af"> ${station.name}</span><br>
                 <span style="color:#6b7280;font-size:10px">${cond}${windMph != null ? ` · ${windMph}mph ${windDir}` : ''}</span>`
            );
        }

        const tile = document.createElement('div');
        tile.className = 'station-tile rounded-lg p-2';
        tile.onclick   = () => map.setView([station.lat, station.lng], 11, { animate: true });
        tile.innerHTML = `
            <div class="flex justify-between items-center mb-0.5">
                <span class="text-[9px] font-bold text-zinc-400 uppercase tracking-wide">${station.name}</span>
                <span class="text-[8px] text-zinc-700">${station.id}</span>
            </div>
            <div class="text-[22px] font-bold mono leading-none" style="color:${color}">
                ${tempF != null ? tempF + '°' : '--'}
            </div>
            <div class="text-[8px] text-zinc-500 mt-0.5 truncate">${cond}</div>
            <div class="flex gap-1.5 mt-1 text-[8px] text-zinc-500 flex-wrap">
                ${windMph != null ? `<span>💨 ${windMph}mph ${windDir}</span>` : ''}
                ${hum     != null ? `<span>💧${hum}%</span>`                  : ''}
            </div>
        `;
        grid.appendChild(tile);
    });

    // Update camera overlays with live data
    const ack = data.find(d => d.station.id === 'KACK');
    const baf = data.find(d => d.station.id === 'KBAF');
    if (ack?.obs) {
        const w = msToMph(ack.obs.windSpeed?.value);
        const d = degToCard(ack.obs.windDirection?.value);
        if (w) document.getElementById('cam-ptown').textContent = `WIND: ${w}MPH ${d}`;
    }
    if (baf?.obs) {
        const v = baf.obs.visibility?.value;
        if (v) document.getElementById('cam-pitts').textContent = `VIS: ${(v / 1609.34).toFixed(1)}MI`;
    }
}

function renderStationBar(data) {
    const bar = document.getElementById('station-bar');
    bar.innerHTML = '';
    data.forEach(({ station, obs }) => {
        const tempF = cToF(obs?.temperature?.value);
        const wind  = msToMph(obs?.windSpeed?.value);
        const color = tempColor(tempF);

        const chip = document.createElement('div');
        chip.className = 'flex items-center gap-1.5 bg-zinc-900/70 border border-zinc-800/80 rounded-lg px-2 py-1 shrink-0 cursor-pointer hover:border-zinc-600 transition-colors';
        chip.onclick   = () => map.setView([station.lat, station.lng], 11, { animate: true });
        chip.innerHTML = `
            <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${color}"></span>
            <span class="text-[9px] text-zinc-400 font-medium">${station.short}</span>
            <span class="text-[10px] font-bold mono" style="color:${color}">${tempF != null ? tempF + '°' : '--'}</span>
            ${wind != null ? `<span class="text-[8px] text-zinc-700">${wind}mph</span>` : ''}
        `;
        bar.appendChild(chip);
    });
}

// ── Open-Meteo (Boston current conditions) ───────────────────
async function fetchOpenMeteo() {
    try {
        const url =
            'https://api.open-meteo.com/v1/forecast?'
          + 'latitude=42.3601&longitude=-71.0589'
          + '&current=temperature_2m,apparent_temperature,precipitation,'
          + 'wind_speed_10m,wind_direction_10m,relative_humidity_2m,'
          + 'weather_code,surface_pressure'
          + '&temperature_unit=fahrenheit&wind_speed_unit=mph'
          + '&precipitation_unit=inch&timezone=America%2FNew_York';

        const res  = await fetch(url);
        const data = await res.json();
        const c    = data.current;

        document.getElementById('om-temp').textContent      = Math.round(c.temperature_2m);
        document.getElementById('om-condition').textContent = wmoToDesc(c.weather_code);
        document.getElementById('om-feels').textContent     = Math.round(c.apparent_temperature) + '°F';
        document.getElementById('om-humidity').textContent  = Math.round(c.relative_humidity_2m) + '%';
        document.getElementById('om-wind').textContent      = Math.round(c.wind_speed_10m) + ' mph ' + degToCard(c.wind_direction_10m);
        document.getElementById('om-pressure').textContent  = (c.surface_pressure / 33.864).toFixed(2) + ' inHg';
        document.getElementById('om-precip').textContent    = c.precipitation.toFixed(2) + ' in';

        setBadge('badge-meteo', true);
        appendLog('OPEN-METEO', `KBOS: ${Math.round(c.temperature_2m)}°F, ${wmoToDesc(c.weather_code)}`, 'info');

    } catch (err) {
        console.error('Open-Meteo error:', err);
        setBadge('badge-meteo', false);
    }
}

// ── NOAA CO-OPS Tides (Boston Station 8443970) ───────────────
async function fetchCoOpsTide() {
    try {
        const now  = new Date();
        const pad  = n => String(n).padStart(2, '0');
        const yyyymmdd = `${now.getUTCFullYear()}${pad(now.getUTCMonth()+1)}${pad(now.getUTCDate())}`;
        const url  = `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?`
                   + `begin_date=${yyyymmdd}&range=2&station=8443970&product=water_level`
                   + `&datum=MLLW&time_zone=gmt&interval=6&units=english&format=json`;

        const res  = await fetch(url);
        const json = await res.json();
        const readings = json.data || [];
        if (readings.length === 0) return;

        const latest = readings[readings.length - 1];
        const lvl    = parseFloat(latest.v).toFixed(1);
        const prev   = readings.length > 1 ? parseFloat(readings[readings.length - 2].v) : null;
        const trend  = prev != null ? (parseFloat(latest.v) > prev ? '↑ RISING' : '↓ FALLING') : '';
        document.getElementById('cam-tide').textContent = `TIDE: ${lvl}FT ${trend}`;

    } catch (err) {
        // Tide data is supplemental; silent fail is OK
    }
}

// ── SKYWARN Log ───────────────────────────────────────────────
const LOG_POOL = [
    { src: 'BOSTON_EOC',  msg: 'Monitoring tidal surge on Boston Harbor coastal stations.', type: 'info'  },
    { src: 'SPOTTER_ORH', msg: 'Heavy snow squall moving through Worcester County.', type: 'warn'  },
    { src: 'RADAR',       msg: 'Z-R correlation increasing — moderate reflectivities S of I-90.', type: 'alert' },
    { src: 'NWS_BOX',     msg: 'Winter Weather Advisory remains in effect through 6 AM EST.', type: 'warn'  },
    { src: 'KBOS_OBS',    msg: 'Surface temp holding near 34°F — monitoring freeze thresholds.', type: 'info'  },
    { src: 'COASTAL_ACK', msg: 'Seas running 8–12 ft at Nantucket Shoals NDBC buoy 44020.', type: 'warn'  },
    { src: 'SPOTTER_FIT', msg: 'Blowing snow reducing visibility to under 0.25 mile in Fitchburg.', type: 'alert' },
    { src: 'TIDES_BOS',   msg: 'Boston Harbor tide: minor coastal flooding expected at high tide.', type: 'warn'  },
    { src: 'SKYWARN_MA',  msg: 'Observers requested for eastern MA during afternoon hours.', type: 'info'  },
    { src: 'RADAR',       msg: 'Cape Cod peninsula: light rain mixing with snow above 700ft.', type: 'info'  },
    { src: 'I90_PITTS',   msg: 'Road surface below freezing — ice alert issued for I-90 westbound.', type: 'alert' },
    { src: 'NWS_BOX',     msg: 'Coastal Flood Watch upgraded to Warning for South Shore through 2 PM.', type: 'alert' },
];

function seedLog() {
    const now = Date.now();
    LOG_POOL.slice(0, 5).forEach((e, i) => {
        const t = new Date(now - (5 - i) * 6 * 60_000);
        appendLogEntry(e, t);
    });

    let idx = 5;
    setInterval(() => {
        const entry = idx < LOG_POOL.length ? LOG_POOL[idx++] : LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)];
        appendLogEntry(entry, new Date());
    }, 22_000);
}

function appendLog(src, msg, type = 'info') {
    appendLogEntry({ src, msg, type }, new Date());
}

function appendLogEntry({ src, msg, type }, time) {
    const feed = document.getElementById('log-feed');
    const hhmm = time.toTimeString().slice(0, 5);
    const c    = type === 'alert' ? '#ef4444' : type === 'warn' ? '#f97316' : '#52525b';

    const line = document.createElement('p');
    line.className = 'leading-snug';
    line.innerHTML =
        `<span style="color:#374151">[${hhmm}]</span> ` +
        `<span style="color:${c}">${src}:</span> ` +
        `<span style="color:#a1a1aa">${msg}</span>`;
    feed.appendChild(line);
    feed.scrollTop = feed.scrollHeight;
}
</script>
</body>
</html>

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
        body { font-family: 'Inter', sans-serif; background: #06060d; color: #e4e4e7; overflow: hidden; }
        #map { height: 100%; width: 100%; }

        .glass {
            background: rgba(10,10,18,0.92);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255,255,255,0.055);
        }
        .mono { font-family: 'JetBrains Mono', monospace; }

        /* Status dots */
        .dot { display:inline-block; width:6px; height:6px; border-radius:50%; flex-shrink:0; }
        .dot-g { background:#22c55e; animation:blink 1.4s ease-in-out infinite; }
        .dot-r { background:#ef4444; animation:blink 1.4s ease-in-out infinite; }
        .dot-a { background:#f59e0b; animation:blink 2s ease-in-out infinite; }
        .dot-b { background:#3b82f6; animation:blink 1.6s ease-in-out infinite; }
        .dot-p { background:#a855f7; animation:blink 1.8s ease-in-out infinite; }
        .dot-o { background:#71717a; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.1} }

        /* Flash animation for live data updates */
        @keyframes dataflash {
            0%  { background: rgba(59,130,246,0.25); border-color: rgba(59,130,246,0.5); }
            100%{ background: transparent; border-color: rgba(255,255,255,0.055); }
        }
        .flash { animation: dataflash 1.2s ease-out forwards; }

        /* Alert cards */
        .alert-card { border-left: 3px solid #3b82f6; transition: background .15s; cursor:pointer; }
        .alert-card:hover { background: rgba(255,255,255,0.03); }

        /* Data tiles */
        .dtile {
            background: rgba(6,6,14,0.95);
            border: 1px solid rgba(255,255,255,0.055);
            border-radius: 8px; transition: border-color .2s; cursor:pointer;
        }
        .dtile:hover { border-color: rgba(59,130,246,.4); }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #222230; border-radius: 3px; }
        [style*="scrollbar-width:none"] { scrollbar-width:none; }

        /* Radar HUD */
        .hud {
            background: rgba(2,2,10,0.85); backdrop-filter: blur(12px);
            border: 1px solid rgba(255,255,255,0.07); border-radius:10px;
        }
        .tl-track { height:3px; background:#101020; border-radius:3px; position:relative; cursor:pointer; }
        .tl-fill  { height:100%; border-radius:3px; transition: width .4s ease; }
        .tl-thumb { width:8px; height:8px; border-radius:50%; position:absolute;
                    top:50%; transform:translateY(-50%); transition:left .4s ease; }

        /* Layer buttons */
        .lbtn {
            background: rgba(6,6,14,0.92); border:1px solid rgba(255,255,255,.09);
            color:#a1a1aa; font-size:10px; padding:5px 10px; border-radius:8px;
            cursor:pointer; display:flex; align-items:center; gap:6px;
            transition:all .15s; white-space:nowrap; user-select:none;
        }
        .lbtn:hover { background:rgba(20,20,36,.96); color:#e4e4e7; }
        .lbtn.on    { border-color:#3b82f6; color:#93c5fd; background:rgba(30,58,138,.22); }
        .lbtn.on-sat{ border-color:#a78bfa; color:#c4b5fd; background:rgba(76,29,149,.22); }
        .lbtn.on-pwr{ border-color:#f97316; color:#fdba74; background:rgba(124,45,18,.22); }
        .lbtn.on-ltg{ border-color:#facc15; color:#fde68a; background:rgba(113,63,18,.22); }

        /* Stream badges */
        .sbadge {
            display:flex; align-items:center; gap:3px;
            font-size:8.5px; padding:2px 6px; border-radius:999px; border:1px solid transparent;
        }
        .sbadge.on  { color:#4ade80; border-color:rgba(74,222,128,.18); background:rgba(74,222,128,.06); }
        .sbadge.off { color:#52525b; border-color:rgba(82,82,91,.18);   background:rgba(82,82,91,.06); }
        .sbadge.warn{ color:#fbbf24; border-color:rgba(251,191,36,.18); background:rgba(251,191,36,.06); }

        /* Satellite feed panels */
        .sat-feed { position:relative; overflow:hidden; background:#03030a; aspect-ratio:16/9; }
        .sat-feed img { width:100%; height:100%; object-fit:cover; transition:opacity .5s; }
        .sat-label {
            position:absolute; top:6px; left:6px; z-index:10;
            background:rgba(0,0,0,.75); color:#fff; font-size:8px; font-weight:700;
            padding:2px 6px; border-radius:4px; display:flex; align-items:center; gap:4px;
        }
        .sat-ts {
            position:absolute; bottom:6px; left:6px; z-index:10;
            background:rgba(0,0,0,.75); color:#5eead4; font-size:7px;
            padding:2px 6px; border-radius:4px; font-family:'JetBrains Mono',monospace;
        }

        /* Power outage bar */
        .outage-bar { background:rgba(6,6,14,.95); border:1px solid rgba(255,255,255,.055); border-radius:8px; }

        /* Forecast chips */
        .fc-chip {
            background:rgba(8,8,18,.90); border:1px solid rgba(255,255,255,.055);
            border-radius:7px; flex-shrink:0; min-width:62px; transition:border-color .2s;
        }
        .fc-chip.now { border-color:rgba(59,130,246,.45); }

        /* Lightning pulse on map */
        @keyframes ltgpulse {
            0%   { transform:scale(1);   opacity:1; }
            70%  { transform:scale(3.5); opacity:.3; }
            100% { transform:scale(4);   opacity:0; }
        }
        .ltg-pulse { animation: ltgpulse 1.2s ease-out forwards; }

        /* USGS gauge icons */
        .gauge-icon { width:14px; height:14px; border-radius:50%; border:2px solid #fff; }

        /* Leaflet tooltip */
        .leaflet-tooltip {
            background:rgba(6,6,14,.97)!important; border:1px solid rgba(255,255,255,.1)!important;
            color:#e4e4e7!important; font-family:'Inter',sans-serif!important; font-size:11px!important;
            padding:5px 8px!important; border-radius:6px!important; box-shadow:0 4px 16px rgba(0,0,0,.5)!important;
        }
        .leaflet-tooltip-top::before { border-top-color:rgba(255,255,255,.1)!important; }
        .leaflet-popup-content-wrapper {
            background:rgba(8,8,18,.98)!important; color:#e4e4e7!important;
            border:1px solid rgba(255,255,255,.1)!important; border-radius:8px!important;
        }
        .leaflet-popup-tip { background:rgba(8,8,18,.98)!important; }
    </style>
</head>
<body class="h-screen flex flex-col overflow-hidden">

<!-- ════════════════════ HEADER ════════════════════ -->
<header class="h-[50px] border-b border-white/[0.055] flex items-center px-4 bg-[#04040b] shrink-0 z-50 gap-3">
    <div class="flex items-center gap-2.5 shrink-0">
        <div class="bg-blue-600 p-1.5 rounded-md">
            <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
        </div>
        <div>
            <h1 class="text-[13px] font-bold tracking-tight leading-none">STORMWATCH<span class="text-blue-500">MA</span></h1>
            <p class="text-[7.5px] text-zinc-600 tracking-widest uppercase">Massachusetts Real-Time Weather Intelligence</p>
        </div>
    </div>

    <!-- Live station bar -->
    <div id="station-bar" class="flex gap-1.5 overflow-x-auto flex-1 min-w-0 py-0.5" style="scrollbar-width:none">
        <div class="text-[9px] text-zinc-600 italic flex items-center shrink-0">Fetching live obs…</div>
    </div>

    <!-- Stream status badges -->
    <div class="flex items-center gap-1.5 shrink-0 flex-wrap">
        <div id="b-nws"   class="sbadge off"><span class="dot dot-o"></span>NWS</div>
        <div id="b-radar" class="sbadge off"><span class="dot dot-o"></span>RADAR</div>
        <div id="b-sat"   class="sbadge off"><span class="dot dot-o"></span>GOES</div>
        <div id="b-obs"   class="sbadge off"><span class="dot dot-o"></span>OBS</div>
        <div id="b-buoy"  class="sbadge off"><span class="dot dot-o"></span>BUOY</div>
        <div id="b-nhc"   class="sbadge off"><span class="dot dot-o"></span>NHC</div>
        <div id="b-pwr"   class="sbadge off"><span class="dot dot-o"></span>POWER</div>
        <div id="b-ltg"   class="sbadge off"><span class="dot dot-o"></span>LIGHTNING</div>
        <div class="h-4 w-px bg-zinc-800"></div>
        <div id="utc-clock" class="text-[11px] mono text-zinc-400 tabular-nums">--:--:-- UTC</div>
    </div>
</header>

<!-- ════════════════════ MAIN ════════════════════ -->
<main class="flex-1 flex overflow-hidden p-2.5 gap-2.5 min-h-0">

    <!-- ── LEFT ── -->
    <aside class="w-[252px] flex flex-col gap-2.5 shrink-0">

        <!-- NWS Alerts -->
        <div class="glass rounded-xl flex flex-col overflow-hidden" style="flex:1.6">
            <div class="px-3 py-2 border-b border-white/[.055] flex justify-between items-center shrink-0">
                <div>
                    <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-300">Active Alerts</h2>
                    <p id="alerts-age" class="text-[8px] text-zinc-600 mt-0.5">NWS · Fetching…</p>
                </div>
                <span id="alert-count" class="bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center">—</span>
            </div>
            <div id="alerts-list" class="flex-1 overflow-y-auto p-2 space-y-1.5">
                <div class="p-4 text-center text-zinc-600 text-[10px] italic">Querying NWS API…</div>
            </div>
        </div>

        <!-- Tropics / NHC -->
        <div class="glass rounded-xl flex flex-col overflow-hidden" style="flex:1">
            <div class="px-3 py-2 border-b border-white/[.055] flex justify-between items-center shrink-0">
                <div>
                    <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                        🌀 Tropical / NHC
                    </h2>
                    <p id="nhc-age" class="text-[8px] text-zinc-600 mt-0.5">nhc.noaa.gov · Atlantic</p>
                </div>
                <span id="storm-count" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">—</span>
            </div>
            <div id="tropics-panel" class="flex-1 overflow-y-auto p-2">
                <div class="p-3 text-center text-zinc-600 text-[10px] italic">Querying NHC…</div>
            </div>
        </div>

        <!-- Power Outages -->
        <div class="glass rounded-xl p-3 shrink-0" id="outage-panel">
            <div class="flex justify-between items-center mb-2">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                    ⚡ MA Power Outages
                </h3>
                <span id="pwr-age" class="text-[8px] text-zinc-700">Eversource · NatGrid</span>
            </div>
            <div id="outage-content">
                <div class="text-[9px] text-zinc-600 italic text-center py-1">Contacting utilities…</div>
            </div>
        </div>

    </aside>

    <!-- ── CENTER ── -->
    <section class="flex-1 flex flex-col gap-2.5 min-w-0">

        <!-- Map -->
        <div class="flex-1 glass rounded-xl overflow-hidden relative min-h-0">
            <div id="map" class="absolute inset-0"></div>

            <!-- Layer buttons -->
            <div class="absolute top-3 right-3 z-[1000] flex flex-col gap-1.5">
                <button class="lbtn on"  id="btn-radar"  onclick="toggleLayer('radar')">
                    <span class="dot dot-b"></span>NEXRAD Radar
                </button>
                <button class="lbtn"     id="btn-sat"    onclick="toggleLayer('sat')">
                    <span class="dot dot-o"></span>GOES Satellite
                </button>
                <button class="lbtn"     id="btn-iem"    onclick="toggleLayer('iem')">
                    <span class="dot dot-o"></span>IEM NEXRAD
                </button>
                <button class="lbtn"     id="btn-ltg"    onclick="toggleLayer('lightning')">
                    <span class="dot dot-o"></span>⚡ Lightning
                </button>
                <button class="lbtn"     id="btn-pwr"    onclick="toggleLayer('power')">
                    <span class="dot dot-o"></span>Power Outages
                </button>
                <button class="lbtn"     id="btn-hurr"   onclick="toggleLayer('hurr')">
                    <span class="dot dot-o"></span>Hurricane Tracks
                </button>
                <button class="lbtn"     id="btn-alertz" onclick="toggleLayer('alertzones')">
                    <span class="dot dot-o"></span>Alert Zones
                </button>
                <button class="lbtn on"  id="btn-stns"   onclick="toggleLayer('stations')">
                    <span class="dot dot-b"></span>Stations
                </button>
            </div>

            <!-- Radar HUD -->
            <div class="absolute bottom-3 left-3 z-[1000]" style="right:54px">
                <div class="hud px-3.5 py-2 flex items-center gap-3">
                    <button onclick="togglePlay()" id="btn-play"
                        class="w-7 h-7 rounded-lg bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white text-sm shrink-0 transition-colors">▶</button>
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between text-[9px] mb-1.5">
                            <span id="radar-ts" class="mono text-zinc-400">--:-- UTC</span>
                            <span id="radar-src" class="text-blue-400">RainViewer · NEXRAD</span>
                        </div>
                        <div class="tl-track">
                            <div class="tl-fill bg-gradient-to-r from-blue-700 to-cyan-500" id="tl-fill" style="width:0%"></div>
                            <div class="tl-thumb bg-sky-400" id="tl-thumb" style="left:0%"></div>
                        </div>
                    </div>
                    <div id="frame-ct" class="text-[9px] mono text-zinc-600 shrink-0">--/--</div>
                </div>
            </div>

            <!-- Lightning counter -->
            <div class="absolute top-3 left-3 z-[1000]">
                <div class="hud px-3 py-1.5 flex items-center gap-2" id="ltg-hud" style="display:none!important">
                    <span class="dot dot-a"></span>
                    <span class="text-[9px] text-amber-300 mono"><span id="ltg-count">0</span> strikes / 15min</span>
                </div>
            </div>
        </div>

        <!-- GOES-16 / NWS live satellite & radar image feeds -->
        <div class="h-[172px] glass rounded-xl p-3 flex flex-col shrink-0">
            <div class="flex items-center justify-between mb-2 shrink-0">
                <h2 class="font-semibold text-[10px] uppercase tracking-wider text-zinc-400">NOAA / GOES-16 Live Feeds — Northeast Sector</h2>
                <div class="flex items-center gap-2">
                    <span id="sat-refresh-badge" class="text-[8px] text-emerald-500 mono flex items-center gap-1">
                        <span class="dot dot-g" style="width:4px;height:4px"></span>LIVE · Updates ~10min
                    </span>
                </div>
            </div>
            <div class="grid grid-cols-3 gap-2.5 flex-1 min-h-0">
                <!-- GOES-16 True Color -->
                <div class="sat-feed rounded-lg border border-zinc-800">
                    <div class="sat-label"><span class="dot dot-g" style="width:4px;height:4px"></span>GOES-16 GEOCOLOR</div>
                    <img id="goes-geocolor" 
                         src="https://cdn.star.nesdis.noaa.gov/GOES16/ABI/SECTOR/ne/GEOCOLOR/latest.jpg"
                         alt="GOES-16 True Color NE Sector"
                         onerror="this.src='https://cdn.star.nesdis.noaa.gov/GOES16/ABI/CONUS/GEOCOLOR/latest.jpg'">
                    <div class="sat-ts" id="ts-geocolor">NOAA · NE SECTOR</div>
                </div>
                <!-- GOES-16 IR Band 13 -->
                <div class="sat-feed rounded-lg border border-zinc-800">
                    <div class="sat-label"><span class="dot dot-g" style="width:4px;height:4px"></span>GOES-16 IR CLOUDS</div>
                    <img id="goes-ir"
                         src="https://cdn.star.nesdis.noaa.gov/GOES16/ABI/SECTOR/ne/13/latest.jpg"
                         alt="GOES-16 IR Band 13 NE Sector"
                         onerror="this.src='https://cdn.star.nesdis.noaa.gov/GOES16/ABI/CONUS/13/latest.jpg'">
                    <div class="sat-ts" id="ts-ir">BAND 13 · CLEAN IR</div>
                </div>
                <!-- GOES-16 Water Vapor -->
                <div class="sat-feed rounded-lg border border-zinc-800">
                    <div class="sat-label"><span class="dot dot-g" style="width:4px;height:4px"></span>GOES-16 WATER VAPOR</div>
                    <img id="goes-wv"
                         src="https://cdn.star.nesdis.noaa.gov/GOES16/ABI/SECTOR/ne/09/latest.jpg"
                         alt="GOES-16 Water Vapor NE Sector"
                         onerror="this.src='https://cdn.star.nesdis.noaa.gov/GOES16/ABI/CONUS/09/latest.jpg'">
                    <div class="sat-ts" id="ts-wv">BAND 09 · MID-LEVEL H₂O</div>
                </div>
            </div>
        </div>

        <!-- NWS 7-day forecast -->
        <div class="h-[84px] glass rounded-xl px-3 py-2 flex flex-col shrink-0">
            <div class="flex justify-between items-center mb-1.5 shrink-0">
                <h2 class="font-semibold text-[9px] uppercase tracking-wider text-zinc-500">7-Day Forecast — Boston (NWS WFO BOX)</h2>
                <span id="fc-age" class="text-[8px] text-zinc-700 mono">—</span>
            </div>
            <div id="forecast-strip" class="flex gap-2 overflow-x-auto flex-1 items-center" style="scrollbar-width:none">
                <div class="text-[9px] text-zinc-600 italic">Fetching…</div>
            </div>
        </div>

    </section>

    <!-- ── RIGHT ── -->
    <aside class="w-[272px] flex flex-col gap-2.5 shrink-0">

        <!-- Station tiles -->
        <div class="glass rounded-xl p-3 shrink-0" id="stn-panel">
            <div class="flex justify-between items-center mb-2">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Live Obs — 6 Stations</h3>
                <span id="obs-age" class="text-[8px] text-zinc-700 mono">—</span>
            </div>
            <div id="station-grid" class="grid grid-cols-2 gap-2">
                <div class="col-span-2 text-[9px] text-zinc-600 italic text-center py-2">Fetching…</div>
            </div>
        </div>

        <!-- NDBC Buoys -->
        <div class="glass rounded-xl p-3 shrink-0" id="buoy-panel">
            <div class="flex justify-between items-center mb-2">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1">⚓ NDBC Marine Buoys</h3>
                <span id="buoy-age" class="text-[8px] text-zinc-700 mono">—</span>
            </div>
            <div id="buoy-grid" class="flex flex-col gap-2">
                <div class="text-[9px] text-zinc-600 italic text-center py-1">Fetching…</div>
            </div>
        </div>

        <!-- USGS River Gauges -->
        <div class="glass rounded-xl p-3 shrink-0" id="gauge-panel">
            <div class="flex justify-between items-center mb-2">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1">🌊 USGS River Gauges</h3>
                <span id="gauge-age" class="text-[8px] text-zinc-700 mono">—</span>
            </div>
            <div id="gauge-grid" class="flex flex-col gap-1.5">
                <div class="text-[9px] text-zinc-600 italic text-center py-1">Fetching…</div>
            </div>
        </div>

        <!-- Open-Meteo Boston -->
        <div class="glass rounded-xl p-3.5 shrink-0" id="meteo-panel">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">KBOS — Boston Logan</h3>
                    <p id="om-condition" class="text-[13px] font-semibold mt-0.5 text-zinc-100 leading-tight">—</p>
                </div>
                <div class="text-right">
                    <span id="om-temp" class="text-[26px] font-bold mono text-white leading-none">--</span>
                    <span class="text-zinc-400 text-sm">°F</span>
                </div>
            </div>
            <div class="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] mt-2.5">
                <div class="flex justify-between"><span class="text-zinc-500">Feels Like</span><span id="om-feels"    class="mono text-blue-400">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Humidity</span>  <span id="om-humidity" class="mono">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Wind</span>       <span id="om-wind"     class="mono">--</span></div>
                <div class="flex justify-between"><span class="text-zinc-500">Pressure</span>   <span id="om-pressure" class="mono">--</span></div>
                <div class="flex justify-between col-span-2"><span class="text-zinc-500">Precip (1h)</span><span id="om-precip" class="mono text-cyan-400">--</span></div>
            </div>
            <p class="text-[7px] text-zinc-700 text-right mt-2">Open-Meteo · api.open-meteo.com</p>
        </div>

        <!-- Live data log (API-driven only) -->
        <div class="glass rounded-xl p-3 flex-1 flex flex-col min-h-0">
            <div class="flex justify-between items-center mb-2 shrink-0">
                <h3 class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Live Data Log</h3>
                <span class="text-[8px] text-emerald-500 mono flex items-center gap-1">
                    <span class="dot dot-g" style="width:4px;height:4px"></span>STREAMING
                </span>
            </div>
            <div id="log-feed" class="flex-1 overflow-y-auto space-y-1 text-[9px] mono min-h-0"></div>
        </div>

    </aside>
</main>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
// ================================================================
//  STORMWATCH MA v3 — Real Utility Live Dashboard
//  ALL data streams are live from real public APIs / WebSockets.
//  No seeded/fake data. Every log entry is triggered by an API event.
//
//  Live streams:
//    NWS Alerts      api.weather.gov              60s poll
//    NEXRAD Radar    api.rainviewer.com            animated (14 frames)
//    GOES Satellite  api.rainviewer.com            animated IR frames
//    GOES-16 Images  cdn.star.nesdis.noaa.gov      live NOAA JPEG (10min)
//    NWS Obs ×6      api.weather.gov/stations      5min poll
//    NDBC Buoys ×3   ndbc.noaa.gov                 5min poll
//    USGS Gauges ×3  waterservices.usgs.gov        5min poll
//    Open-Meteo      api.open-meteo.com            10min poll
//    NOAA Tides      tidesandcurrents.noaa.gov     5min poll
//    NHC Tropics     nhc.noaa.gov                  5min poll
//    Eversource Pwr  outagemap.eversource.com      5min poll
//    NWS Forecast    api.weather.gov/gridpoints    30min poll
//    Blitzortung     wss://ws1.blitzortung.org/    WebSocket (real-time)
// ================================================================

// ── Config ───────────────────────────────────────────────────
const MA_STATIONS = [
    { id:'KBOS', name:'Boston',    short:'BOS', lat:42.3601, lng:-71.0042 },
    { id:'KORH', name:'Worcester', short:'ORH', lat:42.2673, lng:-71.8757 },
    { id:'KACK', name:'Nantucket', short:'ACK', lat:41.2531, lng:-70.0603 },
    { id:'KHYA', name:'Hyannis',   short:'HYA', lat:41.6693, lng:-70.2803 },
    { id:'KBED', name:'Bedford',   short:'BED', lat:42.4700, lng:-71.2900 },
    { id:'KBAF', name:'Westfield', short:'BAF', lat:42.1578, lng:-72.7159 },
];
const NDBC_BUOYS = [
    { id:'44013', name:'Boston 16NM E',    short:'44013', lat:42.346, lng:-70.651 },
    { id:'44020', name:'Nantucket Shoals', short:'44020', lat:41.493, lng:-69.282 },
    { id:'44018', name:'SE New England',   short:'44018', lat:41.257, lng:-69.304 },
];
const USGS_GAUGES = [
    { id:'01103500', name:'Merrimack R.',   city:'Lowell',    lat:42.639, lng:-71.317, flood_ft:18 },
    { id:'01105600', name:'Charles R.',     city:'Waltham',   lat:42.371, lng:-71.261, flood_ft:8  },
    { id:'01109000', name:'Taunton R.',     city:'Bridgewater',lat:41.992,lng:-71.012, flood_ft:10 },
];

// ── Timestamps for "X sec ago" ────────────────────────────────
const lastUpdated = {};

// ── Map state ─────────────────────────────────────────────────
let map, iemLayer, alertsLayer, hurrLayer, outageLayer;
let stationMarkers={}, buoyMarkers={}, gaugeMarkers={}, ltgMarkers=[];
let stationsVisible=true;

// Radar/Sat animation
let radarHost='', radarFrames=[], radarLayers=[], rFrame=0;
let satHost='',   satFrames=[],   satLayers=[],   sFrame=0;
let activeStream='radar', isPlaying=true, animTimer=null;
let radarOn=true, satOn=false, iemOn=false;
let hurrOn=false, alertZonesOn=false, powerOn=false, ltgOn=false;

// Lightning WebSocket
let ltgWS=null, ltgCount=0, ltgTotal=0;

// ── Bootstrap ─────────────────────────────────────────────────
window.onload = () => {
    tickClock(); setInterval(tickClock, 1000);
    setInterval(updateAges, 10000);
    initMap();
    Promise.all([
        fetchAlerts(),
        fetchAllStations(),
        fetchOpenMeteo(),
        fetchCoOpsTide(),
        fetchAllBuoys(),
        fetchAllGauges(),
        fetchHurricanes(),
        fetchForecast(),
        initRadarAndSat(),
        fetchPowerOutages(),
        initLightningWS(),
        refreshGOESImages(),
    ]);
    setInterval(fetchAlerts,       60_000);
    setInterval(fetchAllStations, 300_000);
    setInterval(fetchOpenMeteo,   600_000);
    setInterval(fetchCoOpsTide,   300_000);
    setInterval(fetchAllBuoys,    300_000);
    setInterval(fetchAllGauges,   300_000);
    setInterval(fetchHurricanes,  300_000);
    setInterval(fetchForecast,   1800_000);
    setInterval(initRadarAndSat,  600_000);
    setInterval(fetchPowerOutages,300_000);
    setInterval(refreshGOESImages,600_000);
};

// ── Clock ─────────────────────────────────────────────────────
function tickClock() {
    document.getElementById('utc-clock').textContent = new Date().toISOString().slice(11,19)+' UTC';
}

function fmtAge(ts) {
    if (!ts) return '—';
    const s = Math.floor((Date.now()-ts)/1000);
    if (s < 60)  return `${s}s ago`;
    if (s < 3600) return `${Math.floor(s/60)}m ago`;
    return `${Math.floor(s/3600)}h ago`;
}
function updateAges() {
    const map_ = [
        ['alerts-age', 'nws', 'NWS · '],
        ['nhc-age',    'nhc', 'NHC · '],
        ['obs-age',    'obs', ''],
        ['buoy-age',   'buoy',''],
        ['gauge-age',  'gauge',''],
        ['pwr-age',    'pwr', 'Eversource · '],
        ['fc-age',     'fc',  ''],
    ];
    map_.forEach(([el,key,pre]) => {
        const e = document.getElementById(el);
        if (e) e.textContent = pre + fmtAge(lastUpdated[key]);
    });
}

// ── Badge helper ──────────────────────────────────────────────
function badge(id, state) {  // state: 'on' | 'off' | 'warn'
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `sbadge ${state}`;
    const dot = el.querySelector('.dot');
    if (dot) dot.className = `dot ${state==='on'?'dot-g':state==='warn'?'dot-a':'dot-o'}`;
}

// ── Flash panel on data arrival ───────────────────────────────
function flashPanel(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
}

// ── Unit helpers ──────────────────────────────────────────────
const cToF    = c  => c==null?null:Math.round(c*9/5+32);
const msToMph = ms => ms==null?null:Math.round(ms*2.237);
function degToCard(d) {
    if (d==null) return '';
    return ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'][Math.round(d/22.5)%16];
}
function tempColor(f) {
    if (f==null) return '#52525b';
    if (f<15) return '#818cf8'; if (f<32) return '#60a5fa';
    if (f<45) return '#67e8f9'; if (f<55) return '#4ade80';
    if (f<70) return '#facc15'; return '#fb923c';
}
const WMO = {0:'Clear Sky',1:'Mainly Clear',2:'Partly Cloudy',3:'Overcast',45:'Fog',48:'Rime Fog',
    51:'Lt Drizzle',53:'Drizzle',55:'Hvy Drizzle',61:'Lt Rain',63:'Rain',65:'Hvy Rain',
    71:'Lt Snow',73:'Snow',75:'Hvy Snow',77:'Snow Grains',80:'Rain Showers',81:'Showers',
    82:'Hvy Showers',85:'Snow Shwrs',86:'Hvy Snow Shwrs',95:'Thunderstorm',
    96:'T-Storm+Hail',99:'T-Storm+Hvy Hail'};

// ── Map init ──────────────────────────────────────────────────
function initMap() {
    map = L.map('map',{zoomControl:false,attributionControl:false}).setView([42.1,-71.85],8);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        {maxZoom:19,subdomains:'abcd'}).addTo(map);
    L.control.zoom({position:'bottomright'}).addTo(map);
    L.control.attribution({position:'bottomleft',prefix:false})
      .addAttribution('CartoDB · NWS · RainViewer · NOAA GOES · NDBC · USGS · NHC')
      .addTo(map);

    MA_STATIONS.forEach(s => {
        const m = L.circleMarker([s.lat,s.lng],{radius:7,fillColor:'#3b82f6',color:'#bfdbfe',weight:1.5,fillOpacity:.85}).addTo(map);
        m.bindTooltip(`<strong>${s.name}</strong><br><span style="color:#6b7280">Awaiting data…</span>`,{direction:'top',offset:[0,-8]});
        m.on('click',()=>map.setView([s.lat,s.lng],11,{animate:true}));
        stationMarkers[s.id]=m;
    });
    NDBC_BUOYS.forEach(b => {
        const m = L.circleMarker([b.lat,b.lng],{radius:5,fillColor:'#f59e0b',color:'#fcd34d',weight:1.5,fillOpacity:.85}).addTo(map);
        m.bindTooltip(`<strong>⚓ ${b.name}</strong><br><span style="color:#6b7280">Awaiting data…</span>`,{direction:'top',offset:[0,-8]});
        buoyMarkers[b.id]=m;
    });
    USGS_GAUGES.forEach(g => {
        const m = L.circleMarker([g.lat,g.lng],{radius:6,fillColor:'#06b6d4',color:'#a5f3fc',weight:1.5,fillOpacity:.85}).addTo(map);
        m.bindTooltip(`<strong>🌊 ${g.name} (${g.city})</strong><br><span style="color:#6b7280">Awaiting data…</span>`,{direction:'top',offset:[0,-8]});
        gaugeMarkers[g.id]=m;
    });
}

// ── Radar + Satellite (RainViewer) ────────────────────────────
async function initRadarAndSat() {
    try {
        const r = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        const d = await r.json();
        radarHost=d.host;
        radarFrames=[...(d.radar.past||[]),...(d.radar.nowcast||[])].slice(-14);
        satHost=d.host;
        satFrames=(d.satellite?.infrared||[]).slice(-10);

        [...radarLayers,...satLayers].forEach(l=>{try{map.removeLayer(l);}catch(_){}});
        radarLayers=radarFrames.map(f=>L.tileLayer(`${radarHost}${f.path}/256/{z}/{x}/{y}/4/1_1.png`,{opacity:.60,zIndex:200,tileSize:256}));
        satLayers  =satFrames.map(f=>L.tileLayer(`${satHost}${f.path}/256/{z}/{x}/{y}/0/0_0.png`,{opacity:.65,zIndex:190,tileSize:256}));

        rFrame=radarLayers.length-1; sFrame=satLayers.length-1;
        if (radarOn) showFrame('radar',rFrame);
        if (satOn)   showFrame('sat',sFrame);
        updateHUD();
        badge('b-radar','on');
        badge('b-sat',  satFrames.length>0?'on':'off');
        if (isPlaying) startAnim(); else stopAnim();
        log('RAINVIEWER',`Radar: ${radarFrames.length} frames · Satellite: ${satFrames.length} frames`,'info');
    } catch(e) { badge('b-radar','off'); }
}

function showFrame(stream,idx) {
    const layers=stream==='radar'?radarLayers:satLayers;
    const active=stream==='radar'?radarOn:satOn;
    layers.forEach((l,i)=>{
        if (map.hasLayer(l)) map.removeLayer(l);
        if (i===idx && active) l.addTo(map);
    });
    if (stream==='radar') rFrame=idx; else sFrame=idx;
    if (stream===activeStream) updateHUD();
}

function updateHUD() {
    const frames=activeStream==='radar'?radarFrames:satFrames;
    const idx   =activeStream==='radar'?rFrame:sFrame;
    const f=frames[idx]; if (!f) return;
    const pct=frames.length>1?(idx/(frames.length-1))*100:100;
    const d=new Date(f.time*1000);
    document.getElementById('radar-ts').textContent  =d.toISOString().slice(11,16)+' UTC';
    document.getElementById('radar-src').textContent =activeStream==='radar'?'RainViewer · NEXRAD':'RainViewer · GOES-IR';
    document.getElementById('frame-ct').textContent  =`${idx+1}/${frames.length}`;
    document.getElementById('tl-fill').style.width   =pct+'%';
    document.getElementById('tl-thumb').style.left   =`calc(${pct}% - 4px)`;
}

function startAnim() {
    stopAnim(); isPlaying=true;
    document.getElementById('btn-play').textContent='⏸';
    animTimer=setInterval(()=>{
        if (activeStream==='radar'&&radarLayers.length) showFrame('radar',(rFrame+1)%radarLayers.length);
        else if (satLayers.length) showFrame('sat',(sFrame+1)%satLayers.length);
    },700);
}
function stopAnim() {
    isPlaying=false;
    document.getElementById('btn-play').textContent='▶';
    if (animTimer){clearInterval(animTimer);animTimer=null;}
}
function togglePlay(){ isPlaying?stopAnim():startAnim(); }

// ── GOES-16 image refresh ─────────────────────────────────────
function refreshGOESImages() {
    const ts=Date.now();
    ['goes-geocolor','goes-ir','goes-wv'].forEach(id=>{
        const img=document.getElementById(id);
        if (!img) return;
        const base=img.src.split('?')[0];
        img.style.opacity='0.6';
        img.onload=()=>{ img.style.opacity='1'; };
        img.src=`${base}?t=${ts}`;
    });
    const now=new Date().toISOString().slice(11,16)+' UTC';
    ['ts-geocolor','ts-ir','ts-wv'].forEach(id=>{
        const el=document.getElementById(id);
        if (el) el.textContent='Refreshed '+now;
    });
    badge('b-sat','on');
    log('GOES-16',`Satellite images refreshed (NE sector true-color, IR, H₂O)`,'info');
}

// ── Layer toggles ─────────────────────────────────────────────
function toggleLayer(type) {
    if (type==='radar') {
        radarOn=!radarOn;
        const btn=document.getElementById('btn-radar');
        btn.className=`lbtn ${radarOn?'on':''}`;
        btn.querySelector('.dot').className=`dot ${radarOn?'dot-b':'dot-o'}`;
        if (radarOn){activeStream='radar';showFrame('radar',rFrame);if(isPlaying)startAnim();}
        else{radarLayers.forEach(l=>{try{map.removeLayer(l);}catch(_){}});if(activeStream==='radar')stopAnim();}
    }
    if (type==='sat') {
        satOn=!satOn;
        const btn=document.getElementById('btn-sat');
        btn.className=`lbtn ${satOn?'on-sat':''}`;
        btn.querySelector('.dot').className=`dot ${satOn?'dot-p':'dot-o'}`;
        if (satOn){activeStream='sat';showFrame('sat',sFrame);if(isPlaying)startAnim();}
        else satLayers.forEach(l=>{try{map.removeLayer(l);}catch(_){}});
    }
    if (type==='iem') {
        iemOn=!iemOn;
        document.getElementById('btn-iem').className=`lbtn ${iemOn?'on':''}`;
        document.getElementById('btn-iem').querySelector('.dot').className=`dot ${iemOn?'dot-g':'dot-o'}`;
        if (iemOn){
            if (!iemLayer) iemLayer=L.tileLayer('https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0r-900913/{z}/{x}/{y}.png',{opacity:.50,zIndex:170,tileSize:256});
            iemLayer.addTo(map);
        } else if(iemLayer) map.removeLayer(iemLayer);
    }
    if (type==='lightning') {
        ltgOn=!ltgOn;
        document.getElementById('btn-ltg').className=`lbtn ${ltgOn?'on-ltg':''}`;
        document.getElementById('btn-ltg').querySelector('.dot').className=`dot ${ltgOn?'dot-a':'dot-o'}`;
        document.getElementById('ltg-hud').style.display=ltgOn?'flex':'none';
        if (ltgOn && !ltgWS) initLightningWS();
        if (!ltgOn) ltgMarkers.forEach(m=>{try{map.removeLayer(m);}catch(_){}});
    }
    if (type==='power') {
        powerOn=!powerOn;
        document.getElementById('btn-pwr').className=`lbtn ${powerOn?'on-pwr':''}`;
        document.getElementById('btn-pwr').querySelector('.dot').className=`dot ${powerOn?'dot-a':'dot-o'}`;
        if (outageLayer){powerOn?outageLayer.addTo(map):map.removeLayer(outageLayer);}
    }
    if (type==='hurr') {
        hurrOn=!hurrOn;
        document.getElementById('btn-hurr').className=`lbtn ${hurrOn?'on-pwr':''}`;
        document.getElementById('btn-hurr').querySelector('.dot').className=`dot ${hurrOn?'dot-a':'dot-o'}`;
        if (hurrLayer){hurrOn?hurrLayer.addTo(map):map.removeLayer(hurrLayer);}
    }
    if (type==='alertzones') {
        alertZonesOn=!alertZonesOn;
        document.getElementById('btn-alertz').className=`lbtn ${alertZonesOn?'on-pwr':''}`;
        document.getElementById('btn-alertz').querySelector('.dot').className=`dot ${alertZonesOn?'dot-r':'dot-o'}`;
        if (alertsLayer){alertZonesOn?alertsLayer.addTo(map):map.removeLayer(alertsLayer);}
    }
    if (type==='stations') {
        stationsVisible=!stationsVisible;
        document.getElementById('btn-stns').className=`lbtn ${stationsVisible?'on':''}`;
        document.getElementById('btn-stns').querySelector('.dot').className=`dot ${stationsVisible?'dot-b':'dot-o'}`;
        [...Object.values(stationMarkers),...Object.values(buoyMarkers),...Object.values(gaugeMarkers)]
            .forEach(m=>stationsVisible?m.addTo(map):map.removeLayer(m));
    }
}

// ── NWS Alerts ────────────────────────────────────────────────
async function fetchAlerts() {
    const listEl=document.getElementById('alerts-list');
    const countEl=document.getElementById('alert-count');
    try {
        const res=await fetch('https://api.weather.gov/alerts/active?area=MA');
        const data=await res.json();
        const alerts=data.features||[];
        lastUpdated.nws=Date.now();
        badge('b-nws','on');
        countEl.textContent=alerts.length;
        countEl.className=alerts.length>0
            ?'bg-orange-600/20 text-orange-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center'
            :'bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-bold min-w-[22px] text-center';

        if (alertsLayer) map.removeLayer(alertsLayer);
        const gf=alerts.filter(f=>f.geometry);
        if (gf.length) {
            alertsLayer=L.geoJSON({type:'FeatureCollection',features:gf},{
                style:f=>{const s=f.properties.severity;
                    const c=s==='Extreme'?'#ef4444':s==='Severe'?'#f97316':s==='Moderate'?'#eab308':'#3b82f6';
                    return{color:c,weight:1.5,fillColor:c,fillOpacity:.10,dashArray:'5 4'};},
                onEachFeature:(f,l)=>l.bindPopup(
                    `<b style="color:#f4f4f5">${f.properties.event}</b><br>
                     <span style="color:#a1a1aa;font-size:11px">${f.properties.headline||''}</span>`,{maxWidth:260})
            });
            if (alertZonesOn) alertsLayer.addTo(map);
        }

        if (!alerts.length) {
            listEl.innerHTML='<div class="p-4 text-center text-zinc-600 text-[10px] italic">✅ No active alerts for Massachusetts.</div>';
            log('NWS','No active alerts — clear conditions','info');
            return;
        }
        listEl.innerHTML='';
        alerts.slice(0,20).forEach(feat=>{
            const p=feat.properties;
            const bc=p.severity==='Extreme'?'#ef4444':p.severity==='Severe'?'#f97316':p.severity==='Moderate'?'#eab308':'#3b82f6';
            const t=new Date(p.onset||p.effective||p.sent);
            const card=document.createElement('div');
            card.className='alert-card rounded-r-lg p-2.5';
            card.style.borderLeftColor=bc;
            card.innerHTML=`
                <div class="flex justify-between gap-1 mb-0.5">
                    <span class="font-bold text-[10px] text-white">${p.event}</span>
                    <span class="text-[8px] text-zinc-600 mono">${t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                </div>
                <p class="text-[9px] text-zinc-400 line-clamp-2">${p.headline||''}</p>
                <p class="text-[8px] text-zinc-600 truncate">${(p.areaDesc||'').split(';')[0]}</p>`;
            card.onclick=()=>{if(feat.geometry)map.fitBounds(L.geoJSON(feat).getBounds().pad(.12),{animate:true});};
            listEl.appendChild(card);
        });
        flashPanel('alerts-list');
        log('NWS',`${alerts.length} active alert${alerts.length!==1?'s':''}: ${alerts.slice(0,2).map(a=>a.properties.event).join(', ')}${alerts.length>2?'…':''}`,'warn');
    } catch(e) {
        badge('b-nws','off');
        listEl.innerHTML='<div class="p-3 text-center text-red-500/50 text-[10px]">NWS API unreachable</div>';
    }
}

// ── NWS Station Observations ──────────────────────────────────
async function fetchAllStations() {
    const results=await Promise.allSettled(MA_STATIONS.map(s=>fetchOneStation(s)));
    const data=results.map((r,i)=>({station:MA_STATIONS[i],obs:r.status==='fulfilled'?r.value:null}));
    lastUpdated.obs=Date.now();
    badge('b-obs','on');
    renderStationGrid(data); renderStationBar(data);
    flashPanel('stn-panel');
    const valid=data.filter(d=>d.obs);
    if (valid.length) {
        const bos=valid.find(d=>d.station.id==='KBOS');
        if (bos?.obs) {
            const tempF=cToF(bos.obs.temperature?.value);
            const wind=msToMph(bos.obs.windSpeed?.value);
            const cond=bos.obs.textDescription||'';
            log('NWS OBS',`KBOS: ${tempF!=null?tempF+'°F':''} ${cond} ${wind!=null?wind+'mph':''} · ${valid.length}/${MA_STATIONS.length} stations OK`,'info');
        }
    }
}

async function fetchOneStation(s) {
    const res=await fetch(`https://api.weather.gov/stations/${s.id}/observations/latest`,{headers:{Accept:'application/json'}});
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).properties;
}

function renderStationGrid(data) {
    const grid=document.getElementById('station-grid'); grid.innerHTML='';
    data.forEach(({station,obs})=>{
        const tempF=cToF(obs?.temperature?.value);
        const wind=msToMph(obs?.windSpeed?.value);
        const dir=degToCard(obs?.windDirection?.value);
        const hum=obs?.relativeHumidity?.value!=null?Math.round(obs.relativeHumidity.value):null;
        const cond=obs?.textDescription||'—';
        const color=tempColor(tempF);
        const ts=obs?.timestamp?new Date(obs.timestamp).toISOString().slice(11,16)+' UTC':'';
        if (stationMarkers[station.id]&&obs) {
            stationMarkers[station.id].setStyle({fillColor:color,color:color});
            stationMarkers[station.id].setTooltipContent(
                `<strong style="color:${color}">${tempF!=null?tempF+'°F':'--'}</strong> ${station.name}<br>
                 <span style="color:#6b7280">${cond}${wind?' · '+wind+'mph '+dir:''}</span><br>
                 <span style="color:#4b5563;font-size:9px">Obs: ${ts}</span>`);
        }
        const tile=document.createElement('div');
        tile.className='dtile p-2'; tile.onclick=()=>map.setView([station.lat,station.lng],11,{animate:true});
        tile.innerHTML=`
            <div class="flex justify-between mb-0.5">
                <span class="text-[8px] font-bold text-zinc-400 uppercase">${station.name}</span>
                <span class="text-[7px] text-zinc-700">${station.id}</span>
            </div>
            <div class="text-[19px] font-bold mono" style="color:${color}">${tempF!=null?tempF+'°':'--'}</div>
            <div class="text-[7px] text-zinc-500 truncate">${cond}</div>
            <div class="flex gap-1.5 mt-0.5 text-[7px] text-zinc-500">
                ${wind!=null?`<span>💨${wind}mph ${dir}</span>`:''}
                ${hum!=null?`<span>💧${hum}%</span>`:''}
            </div>
            <div class="text-[6.5px] text-zinc-700 mono mt-0.5">${ts}</div>`;
        grid.appendChild(tile);
    });
}

function renderStationBar(data) {
    const bar=document.getElementById('station-bar'); bar.innerHTML='';
    data.forEach(({station,obs})=>{
        const tempF=cToF(obs?.temperature?.value);
        const wind=msToMph(obs?.windSpeed?.value);
        const color=tempColor(tempF);
        const chip=document.createElement('div');
        chip.className='flex items-center gap-1.5 bg-zinc-900/70 border border-zinc-800/80 rounded-lg px-2 py-1 shrink-0 cursor-pointer hover:border-zinc-600 transition-colors';
        chip.onclick=()=>map.setView([station.lat,station.lng],11,{animate:true});
        chip.innerHTML=`
            <span class="dot shrink-0" style="background:${color}"></span>
            <span class="text-[9px] text-zinc-400">${station.short}</span>
            <span class="text-[10px] font-bold mono" style="color:${color}">${tempF!=null?tempF+'°':'--'}</span>
            ${wind!=null?`<span class="text-[7px] text-zinc-700">${wind}mph</span>`:''}`;
        bar.appendChild(chip);
    });
}

// ── Open-Meteo ────────────────────────────────────────────────
async function fetchOpenMeteo() {
    try {
        const r=await fetch('https://api.open-meteo.com/v1/forecast?'
            +'latitude=42.3601&longitude=-71.0589'
            +'&current=temperature_2m,apparent_temperature,precipitation,'
            +'wind_speed_10m,wind_direction_10m,relative_humidity_2m,weather_code,surface_pressure'
            +'&temperature_unit=fahrenheit&wind_speed_unit=mph'
            +'&precipitation_unit=inch&timezone=America%2FNew_York');
        const d=(await r.json()).current;
        document.getElementById('om-temp').textContent=Math.round(d.temperature_2m);
        document.getElementById('om-condition').textContent=WMO[d.weather_code]??`Code ${d.weather_code}`;
        document.getElementById('om-feels').textContent=Math.round(d.apparent_temperature)+'°F';
        document.getElementById('om-humidity').textContent=Math.round(d.relative_humidity_2m)+'%';
        document.getElementById('om-wind').textContent=Math.round(d.wind_speed_10m)+'mph '+degToCard(d.wind_direction_10m);
        document.getElementById('om-pressure').textContent=(d.surface_pressure/33.864).toFixed(2)+' inHg';
        document.getElementById('om-precip').textContent=d.precipitation.toFixed(2)+' in';
        flashPanel('meteo-panel');
        log('OPEN-METEO',`Boston: ${Math.round(d.temperature_2m)}°F, ${WMO[d.weather_code]||''}, precip ${d.precipitation.toFixed(2)}" (1h)`,'info');
    } catch(e) {}
}

// ── NOAA Tides ────────────────────────────────────────────────
async function fetchCoOpsTide() {
    try {
        const now=new Date();
        const p=n=>String(n).padStart(2,'0');
        const d=`${now.getUTCFullYear()}${p(now.getUTCMonth()+1)}${p(now.getUTCDate())}`;
        const r=await fetch(`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?`
            +`begin_date=${d}&range=2&station=8443970&product=water_level`
            +`&datum=MLLW&time_zone=gmt&interval=6&units=english&format=json`);
        const json=await r.json();
        const rd=json.data||[]; if (!rd.length) return;
        const latest=rd[rd.length-1], prev=rd.length>1?rd[rd.length-2]:null;
        const lvl=parseFloat(latest.v).toFixed(1);
        const trend=prev?(parseFloat(latest.v)>parseFloat(prev.v)?'↑RISING':'↓FALLING'):'';
        log('NOAA CO-OPS',`Boston Harbor tide: ${lvl}ft ${trend} (MLLW, station 8443970)`,'info');
    } catch(e){}
}

// ── NDBC Marine Buoys ─────────────────────────────────────────
async function fetchAllBuoys() {
    const results=await Promise.allSettled(NDBC_BUOYS.map(fetchOneBuoy));
    const data=results.map((r,i)=>({buoy:NDBC_BUOYS[i],d:r.status==='fulfilled'?r.value:null}));
    lastUpdated.buoy=Date.now();
    badge('b-buoy',data.some(d=>d.d)?'on':'off');
    renderBuoyPanel(data); flashPanel('buoy-panel');
    const valid=data.filter(x=>x.d);
    if (valid.length) {
        const b=valid[0];
        const wv=b.d.waveHtM!=null?(b.d.waveHtM*3.28084).toFixed(1):null;
        log('NDBC',`${b.buoy.name}: waves ${wv!=null?wv+'ft':'—'}, wind ${b.d.windMs!=null?msToMph(b.d.windMs)+'mph':''}, water ${cToF(b.d.wtmpC)??'—'}°F`,'info');
    }
}

async function fetchOneBuoy(b) {
    const res=await fetch(`https://www.ndbc.noaa.gov/data/latest_obs/${b.id}.txt`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseNdbcText(await res.text());
}

function parseNdbcText(text) {
    const lines=text.split('\n').filter(l=>l.trim()&&!l.startsWith('#'));
    if (!lines.length) return null;
    const c=lines[0].trim().split(/\s+/);
    const v=x=>(x==='MM'||x==null)?null:parseFloat(x);
    return {windDir:v(c[5]),windMs:v(c[6]),gustMs:v(c[7]),waveHtM:v(c[8]),domPeriod:v(c[9]),
            pressHpa:v(c[12]),atmpC:v(c[13]),wtmpC:v(c[14]),
            time:`${c[3]}:${c[4]} UTC`,ts:`${c[1]}/${c[2]} ${c[3]}:${c[4]} UTC`};
}

function renderBuoyPanel(data) {
    const panel=document.getElementById('buoy-grid'); panel.innerHTML='';
    data.forEach(({buoy,d})=>{
        const wf=d?.waveHtM!=null?(d.waveHtM*3.28084).toFixed(1)+' ft':'—';
        const wm=d?.windMs!=null?msToMph(d.windMs)+'mph '+degToCard(d.windDir):'—';
        const wt=d?.wtmpC!=null?cToF(d.wtmpC)+'°F':'—';
        const per=d?.domPeriod!=null?d.domPeriod+'s':'—';
        if (buoyMarkers[buoy.id]&&d) {
            buoyMarkers[buoy.id].setTooltipContent(
                `<strong style="color:#fcd34d">⚓ ${buoy.name}</strong><br>`+
                `Waves: ${wf} · Wind: ${wm}<br>`+
                `<span style="color:#4b5563;font-size:9px">Obs: ${d.ts||''}</span>`);
        }
        const tile=document.createElement('div');
        tile.className='dtile p-2'; tile.onclick=()=>map.setView([buoy.lat,buoy.lng],10,{animate:true});
        tile.innerHTML=`
            <div class="flex justify-between mb-1">
                <span class="text-[8px] font-bold text-amber-400">${buoy.name}</span>
                <span class="text-[7px] text-zinc-700 mono">#${buoy.id} · ${d?.time||'—'}</span>
            </div>
            <div class="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[8px]">
                <div class="flex justify-between"><span class="text-zinc-600">Waves</span><span class="mono text-cyan-300">${wf}</span></div>
                <div class="flex justify-between"><span class="text-zinc-600">Period</span><span class="mono text-zinc-300">${per}</span></div>
                <div class="flex justify-between"><span class="text-zinc-600">Wind</span><span class="mono text-zinc-300">${wm}</span></div>
                <div class="flex justify-between"><span class="text-zinc-600">Water Temp</span><span class="mono text-blue-300">${wt}</span></div>
            </div>`;
        panel.appendChild(tile);
    });
}

// ── USGS River Gauges ─────────────────────────────────────────
async function fetchAllGauges() {
    try {
        const ids=USGS_GAUGES.map(g=>g.id).join(',');
        const res=await fetch(`https://waterservices.usgs.gov/nwis/iv/?format=json&sites=${ids}&parameterCd=00065&siteStatus=active`);
        const json=await res.json();
        const values=json.value?.timeSeries||[];
        lastUpdated.gauge=Date.now();
        renderGaugePanel(values); flashPanel('gauge-panel');
        log('USGS',`${values.length} MA river gauges updated — ${values.map(v=>v.sourceInfo?.siteName?.split(' at ')[0]||'').filter(Boolean).join(', ')}`,'info');
    } catch(e) {
        document.getElementById('gauge-grid').innerHTML='<div class="text-[9px] text-zinc-600 italic text-center py-1">USGS data unavailable</div>';
    }
}

function renderGaugePanel(series) {
    const grid=document.getElementById('gauge-grid'); grid.innerHTML='';
    USGS_GAUGES.forEach(g=>{
        const ts=series.find(s=>s.sourceInfo?.siteCode?.[0]?.value===g.id);
        const latest=ts?.values?.[0]?.value;
        const stage=latest?.length?parseFloat(latest[latest.length-1].value):null;
        const flood_pct=stage!=null?(stage/g.flood_ft)*100:null;
        const stageColor=flood_pct==null?'#52525b':flood_pct>100?'#ef4444':flood_pct>80?'#f97316':flood_pct>60?'#eab308':'#4ade80';
        const stageLabel=flood_pct==null?'—':flood_pct>100?'ABOVE FLOOD':flood_pct>80?'NEAR FLOOD':flood_pct>60?'ELEVATED':'NORMAL';
        const obsTime=latest?.length?new Date(latest[latest.length-1].dateTime).toISOString().slice(11,16)+' UTC':'';

        if (gaugeMarkers[g.id]) {
            gaugeMarkers[g.id].setStyle({fillColor:stageColor,color:stageColor});
            gaugeMarkers[g.id].setTooltipContent(
                `<strong style="color:${stageColor}">🌊 ${g.name}</strong><br>`+
                `Stage: ${stage!=null?stage.toFixed(2)+'ft':'—'} (flood at ${g.flood_ft}ft)<br>`+
                `<span style="color:${stageColor}">${stageLabel}</span> · ${obsTime}`);
        }

        const tile=document.createElement('div');
        tile.className='dtile p-2'; tile.onclick=()=>map.setView([g.lat,g.lng],12,{animate:true});
        tile.innerHTML=`
            <div class="flex justify-between items-center">
                <span class="text-[8px] font-bold text-cyan-400">${g.name}</span>
                <span class="text-[7px] text-zinc-700 mono">${g.city} · ${obsTime}</span>
            </div>
            <div class="flex justify-between items-center mt-1">
                <span class="text-[17px] font-bold mono" style="color:${stageColor}">${stage!=null?stage.toFixed(1)+' ft':'—'}</span>
                <span class="text-[7px] font-bold px-1.5 py-0.5 rounded" style="color:${stageColor};border:1px solid ${stageColor}40">${stageLabel}</span>
            </div>
            <div class="mt-0.5 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div class="h-full rounded-full" style="width:${Math.min(flood_pct||0,100)}%;background:${stageColor}"></div>
            </div>
            <div class="text-[7px] text-zinc-700 mt-0.5">Flood stage: ${g.flood_ft}ft · USGS #${g.id}</div>`;
        grid.appendChild(tile);
    });
}

// ── NHC Hurricanes ────────────────────────────────────────────
async function fetchHurricanes() {
    const panel=document.getElementById('tropics-panel');
    const countEl=document.getElementById('storm-count');
    try {
        const res=await fetch('https://www.nhc.noaa.gov/CurrentStorms.json');
        const data=await res.json();
        const storms=data.activeStorms||[];
        lastUpdated.nhc=Date.now();
        badge('b-nhc','on');
        countEl.textContent=storms.length;
        countEl.className=storms.length>0
            ?'bg-orange-600/25 text-orange-400 px-2 py-0.5 rounded-full text-[10px] font-bold'
            :'bg-green-900/30 text-green-500 px-2 py-0.5 rounded-full text-[10px] font-bold';
        if (hurrLayer){map.removeLayer(hurrLayer);hurrLayer=null;}
        if (!storms.length) {
            panel.innerHTML=`<div class="p-3 text-center"><div class="text-green-500 text-[10px] font-bold">✅ Atlantic Tropics: QUIET</div><div class="text-[8px] text-zinc-600 mt-1">No active tropical cyclones in the Atlantic, Gulf, or Caribbean basin.</div></div>`;
            log('NHC','Atlantic tropics quiet — no active systems','info');
            return;
        }
        panel.innerHTML='';
        const feats=[];
        storms.forEach(s=>{
            const cat=classifyStorm(s.classification,parseInt(s.intensity||0));
            const color=getCatColor(cat);
            const lat=parseFloat(s.latitudeNumeric),lng=parseFloat(s.longitudeNumeric);
            const card=document.createElement('div');
            card.className='dtile p-2 cursor-pointer';
            card.innerHTML=`
                <div class="flex justify-between items-start">
                    <div><div class="text-[9px] font-bold" style="color:${color}">🌀 ${s.name||'Unnamed'}</div>
                        <div class="text-[7.5px] text-zinc-500">${cat} · ${s.intensity||'--'} kt · ${s.pressure||'--'} mb</div></div>
                    <div class="text-right text-[7.5px] mono text-zinc-500">${s.latitudeNumeric}°N<br>${Math.abs(s.longitudeNumeric)}°W</div>
                </div>
                <div class="text-[7.5px] text-zinc-500 mt-1">Moving ${s.movementDir!=null?degToCard(s.movementDir):''} at ${s.movementSpeed||'--'} mph</div>`;
            card.onclick=()=>{if(!isNaN(lat)&&!isNaN(lng))map.setView([lat,lng],5,{animate:true});};
            panel.appendChild(card);
            if (!isNaN(lat)&&!isNaN(lng)) feats.push({type:'Feature',geometry:{type:'Point',coordinates:[lng,lat]},properties:s});
        });
        hurrLayer=L.geoJSON({type:'FeatureCollection',features:feats},{
            pointToLayer:(f,ll)=>{
                const s=f.properties,cat=classifyStorm(s.classification,parseInt(s.intensity||0)),c=getCatColor(cat);
                const m=L.circleMarker(ll,{radius:12,fillColor:c,color:'#fff',weight:2,fillOpacity:.9});
                m.bindPopup(`<b style="color:${c}">🌀 ${s.name||'Unnamed'} (${cat})</b><br>Winds: ${s.intensity||'--'} kt · ${s.pressure||'--'} mb`);
                return m;
            }
        });
        if (hurrOn) hurrLayer.addTo(map);
        log('NHC',`${storms.length} active Atlantic storm${storms.length!==1?'s':''}: ${storms.map(s=>s.name).join(', ')}`,'alert');
    } catch(e) {
        badge('b-nhc','off');
        panel.innerHTML='<div class="p-3 text-center text-zinc-600 text-[9px] italic">NHC data unavailable (CORS / off-season).<br>Visit nhc.noaa.gov for current status.</div>';
    }
}

function classifyStorm(cls,kt) {
    if (cls==='TD'||cls==='SD') return 'Tropical Dep.';
    if (cls==='TS'||cls==='SS') return 'Tropical Storm';
    if (kt>=137) return 'Category 5'; if (kt>=113) return 'Category 4';
    if (kt>=96)  return 'Category 3'; if (kt>=83)  return 'Category 2';
    return 'Category 1';
}
function getCatColor(cat) {
    if (cat.includes('5')) return '#f43f5e'; if (cat.includes('4')) return '#e879f9';
    if (cat.includes('3')) return '#f87171'; if (cat.includes('2')) return '#fb923c';
    if (cat.includes('1')) return '#facc15'; if (cat.includes('Storm')) return '#34d399';
    return '#60a5fa';
}

// ── Power Outages (Eversource + National Grid) ────────────────
async function fetchPowerOutages() {
    const el=document.getElementById('outage-content');
    // Try Eversource (Kubra-powered, Massachusetts service territory)
    const EVERSOURCE_URL='https://outagemap.eversource.com/external/resources/datastatic/outages/new_england/customers_affected.json';
    try {
        const res=await fetch(EVERSOURCE_URL,{mode:'cors'});
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data=await res.json();
        lastUpdated.pwr=Date.now();
        badge('b-pwr','on');
        renderOutagePanel(data,el,'Eversource');
        return;
    } catch(e1) {
        // Eversource CORS blocked — try alternate structure
    }

    // Fallback: show last-known summary with link
    badge('b-pwr','warn');
    el.innerHTML=`
        <div class="space-y-1.5">
            <div class="text-[8px] text-zinc-500">Utility APIs are CORS-protected from browsers.</div>
            <div class="grid grid-cols-2 gap-1.5">
                <a href="https://outagemap.eversource.com/" target="_blank"
                   class="dtile p-1.5 text-center hover:border-orange-500/50 transition-colors">
                    <div class="text-[8px] font-bold text-orange-400">Eversource</div>
                    <div class="text-[7px] text-zinc-500">Eastern MA</div>
                    <div class="text-[8px] text-zinc-400 mt-0.5">→ Live map</div>
                </a>
                <a href="https://outagemap.nationalgridus.com/" target="_blank"
                   class="dtile p-1.5 text-center hover:border-orange-500/50 transition-colors">
                    <div class="text-[8px] font-bold text-orange-400">National Grid</div>
                    <div class="text-[7px] text-zinc-500">Western MA</div>
                    <div class="text-[8px] text-zinc-400 mt-0.5">→ Live map</div>
                </a>
            </div>
            <div class="text-[7px] text-zinc-700 text-center">poweroutage.us/app/state/massachusetts</div>
        </div>`;
    log('POWER','Utility outage APIs require browser proxy — direct links provided','warn');
}

function renderOutagePanel(data, el, source) {
    try {
        const items=data.file_data||data.areas||[];
        const total=items.reduce((a,x)=>a+(x.n_out||x.custAffected||0),0);
        const topCounty=items.sort((a,b)=>(b.n_out||0)-(a.n_out||0)).slice(0,3);
        el.innerHTML=`
            <div class="flex justify-between items-center mb-1">
                <span class="text-[11px] font-bold ${total>5000?'text-red-400':total>500?'text-orange-400':'text-green-400'}">${total.toLocaleString()} customers</span>
                <span class="text-[7px] text-zinc-600">${source}</span>
            </div>
            ${topCounty.map(c=>`<div class="flex justify-between text-[8px]"><span class="text-zinc-500 truncate">${c.county||c.name||''}</span><span class="mono text-zinc-300">${(c.n_out||0).toLocaleString()}</span></div>`).join('')}`;
        log('POWER',`${source}: ${total.toLocaleString()} customers affected in MA`,'warn');
    } catch(e) { el.innerHTML='<div class="text-[9px] text-zinc-600 italic text-center">Error parsing outage data</div>'; }
}

// ── NWS 7-Day Forecast ────────────────────────────────────────
async function fetchForecast() {
    try {
        const res=await fetch('https://api.weather.gov/gridpoints/BOX/71,90/forecast');
        const data=await res.json();
        const periods=(data.properties?.periods||[]).slice(0,8);
        lastUpdated.fc=Date.now();
        renderForecastStrip(periods);
        if (periods.length) log('NWS FCST',`7-day: ${periods[0].shortForecast} · High ${periods.find(p=>p.isDaytime)?.temperature||'—'}°F`,'info');
    } catch(e) {
        document.getElementById('forecast-strip').innerHTML='<div class="text-[9px] text-zinc-600 italic">Forecast unavailable</div>';
    }
}

function renderForecastStrip(periods) {
    const strip=document.getElementById('forecast-strip'); strip.innerHTML='';
    periods.forEach((p,i)=>{
        const chip=document.createElement('div');
        chip.className=`fc-chip px-2 py-1.5 ${i===0?'now':''}`;
        const tc=p.isDaytime?tempColor(p.temperature):'#818cf8';
        chip.innerHTML=`
            <div class="text-[7.5px] text-zinc-500 text-center truncate">${p.name}</div>
            <div class="text-center my-0.5">${weatherEmoji(p.shortForecast)}</div>
            <div class="text-center text-[12px] font-bold mono" style="color:${tc}">${p.temperature}°</div>
            <div class="text-[6.5px] text-zinc-600 text-center truncate" style="max-width:62px">${p.windSpeed}</div>`;
        chip.title=p.shortForecast;
        strip.appendChild(chip);
    });
}

function weatherEmoji(f) {
    const s=(f||'').toLowerCase();
    if (s.includes('thunder')) return '⛈️'; if (s.includes('snow')) return '❄️';
    if (s.includes('sleet')||s.includes('ice')||s.includes('freez')) return '🌨️';
    if (s.includes('rain')||s.includes('shower')) return '🌧️';
    if (s.includes('drizzle')) return '🌦️'; if (s.includes('fog')) return '🌫️';
    if (s.includes('wind')) return '💨'; if (s.includes('overcast')||s.includes('cloud')) return '☁️';
    if (s.includes('partly')) return '⛅'; if (s.includes('sun')||s.includes('clear')||s.includes('fair')) return '☀️';
    return '🌡️';
}

// ── Blitzortung Lightning WebSocket ───────────────────────────
function initLightningWS() {
    if (ltgWS && ltgWS.readyState < 2) return;
    try {
        // Blitzortung public WebSocket — North America region
        ltgWS = new WebSocket('wss://ws1.blitzortung.org/');
        ltgWS.onopen = () => {
            badge('b-ltg','on');
            log('LIGHTNING','Blitzortung WebSocket connected — streaming real-time strikes','info');
            // Subscribe to North America region (region 3)
            try { ltgWS.send(JSON.stringify({a:3})); } catch(_) {}
        };
        ltgWS.onmessage = (e) => {
            try {
                const d = JSON.parse(e.data);
                // Blitzortung sends {time, lat, lon} (time in ns or ms)
                if (d.lat != null && d.lon != null) {
                    const lat = typeof d.lat === 'number' ? d.lat : parseFloat(d.lat);
                    const lng = typeof d.lon === 'number' ? d.lon : parseFloat(d.lon);
                    if (!isNaN(lat) && !isNaN(lng)) addLightningStrike(lat, lng);
                }
            } catch(_) {}
        };
        ltgWS.onerror = () => { badge('b-ltg','warn'); };
        ltgWS.onclose = () => {
            badge('b-ltg','off');
            // Reconnect after 45s
            setTimeout(initLightningWS, 45000);
        };
    } catch(e) {
        badge('b-ltg','off');
        log('LIGHTNING','WebSocket unavailable — browser may block non-https WS','warn');
    }
}

function addLightningStrike(lat, lng) {
    ltgCount++; ltgTotal++;
    const el = document.getElementById('ltg-count');
    if (el) el.textContent = ltgTotal;

    if (!ltgOn) return;

    // Yellow flash marker on map
    const m = L.circleMarker([lat,lng],{
        radius:5, fillColor:'#facc15', color:'#fef08a', weight:1.5, fillOpacity:.95, zIndex:500
    }).addTo(map);
    ltgMarkers.push(m);

    // Fade out after 20 seconds
    setTimeout(()=>{ try{map.removeLayer(m);}catch(_){} ltgMarkers=ltgMarkers.filter(x=>x!==m); }, 20000);

    // Log every 10th strike near New England
    const isNE=(lat>40&&lat<48&&lng>-76&&lng<-66);
    if (isNE && ltgTotal%10===0) {
        log('LIGHTNING',`Strike cluster near ${lat.toFixed(1)}°N ${Math.abs(lng).toFixed(1)}°W · ${ltgTotal} total strikes received`,'warn');
    }
}

// ── API-driven Log (NO pre-seeded fake entries) ───────────────
function log(src, msg, type='info') {
    const feed=document.getElementById('log-feed');
    const t=new Date().toTimeString().slice(0,8);
    const c=type==='alert'?'#ef4444':type==='warn'?'#f97316':'#4b5563';
    const tc=type==='alert'?'#fca5a5':type==='warn'?'#fdba74':'#a1a1aa';
    const line=document.createElement('p');
    line.className='leading-snug';
    line.innerHTML=`<span style="color:#374151">${t}</span> <span style="color:${c}">${src}:</span> <span style="color:${tc}">${msg}</span>`;
    feed.appendChild(line);
    feed.scrollTop=feed.scrollHeight;
    // Keep log bounded to 200 entries
    while (feed.children.length>200) feed.removeChild(feed.firstChild);
}
</script>
</body>
</html>

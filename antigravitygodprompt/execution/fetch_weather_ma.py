#!/usr/bin/env python3
"""
fetch_weather_ma.py
Description: Aggregates live Massachusetts weather data from free open-source APIs.
             No API keys required. All data is public domain.
Layer:       3 (Execution) — Antigravity Coder Architecture
Directive:   directives/weather_ma.md

Data Sources:
  - NWS API          api.weather.gov          (alerts + station observations)
  - Open-Meteo       api.open-meteo.com       (current conditions, no key)
  - NOAA CO-OPS      tidesandcurrents.noaa.gov (Boston tide gauge 8443970)
  - RainViewer       api.rainviewer.com        (NEXRAD radar frame index)
"""

import os
import sys
import json
import time
import logging
import argparse
from datetime import datetime, timezone, timedelta
from pathlib import Path

try:
    import requests
except ImportError:
    print("Missing dependency: pip install requests", file=sys.stderr)
    sys.exit(1)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    stream=sys.stderr,
)
log = logging.getLogger(__name__)

# ── Constants ─────────────────────────────────────────────────
NWS_BASE     = "https://api.weather.gov"
OPEN_METEO   = "https://api.open-meteo.com/v1/forecast"
COOPS_BASE   = "https://api.tidesandcurrents.noaa.gov/api/prod/datagetter"
RAINVIEWER   = "https://api.rainviewer.com/public/weather-maps.json"
TIDE_STATION = "8443970"  # Boston Harbor

MA_STATIONS = [
    {"id": "KBOS", "name": "Boston Logan"},
    {"id": "KORH", "name": "Worcester Regional"},
    {"id": "KACK", "name": "Nantucket Memorial"},
    {"id": "KHYA", "name": "Barnstable (Hyannis)"},
    {"id": "KBED", "name": "Hanscom Field (Bedford)"},
    {"id": "KBAF", "name": "Westfield-Barnes"},
]

HEADERS = {
    "User-Agent": "StormWatchMA/1.0 (github.com/scoegrams/snoblo)",
    "Accept": "application/json",
}

RETRY_WAIT = 30
MAX_RETRIES = 3

WMO_CODES = {
    0: "Clear Sky", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast",
    45: "Fog", 48: "Rime Fog", 51: "Light Drizzle", 53: "Drizzle", 55: "Heavy Drizzle",
    61: "Light Rain", 63: "Rain", 65: "Heavy Rain",
    71: "Light Snow", 73: "Snow", 75: "Heavy Snow", 77: "Snow Grains",
    80: "Rain Showers", 81: "Showers", 82: "Heavy Showers",
    85: "Snow Showers", 86: "Heavy Snow Showers",
    95: "Thunderstorm", 96: "T-Storm + Hail", 99: "T-Storm + Heavy Hail",
}


# ── Helpers ───────────────────────────────────────────────────

def get_json(url, params=None, attempt=1):
    """GET a JSON endpoint with retry logic (Self-Annealing Protocol)."""
    try:
        resp = requests.get(url, params=params, headers=HEADERS, timeout=10)
        resp.raise_for_status()
        return resp.json()
    except requests.HTTPError as e:
        if attempt < MAX_RETRIES:
            log.warning("HTTP %s on %s — retry %d/%d in %ds", e.response.status_code, url, attempt, MAX_RETRIES, RETRY_WAIT)
            time.sleep(RETRY_WAIT)
            return get_json(url, params, attempt + 1)
        log.error("Giving up on %s after %d attempts", url, MAX_RETRIES)
        return None
    except requests.RequestException as e:
        if attempt < MAX_RETRIES:
            log.warning("Request error: %s — retry %d/%d", e, attempt, MAX_RETRIES)
            time.sleep(RETRY_WAIT)
            return get_json(url, params, attempt + 1)
        log.error("Fatal request error for %s: %s", url, e)
        return None


def c_to_f(c):
    if c is None:
        return None
    return round(c * 9 / 5 + 32, 1)


def ms_to_mph(ms):
    if ms is None:
        return None
    return round(ms * 2.237, 1)


def deg_to_card(deg):
    if deg is None:
        return None
    dirs = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"]
    return dirs[round(deg / 22.5) % 16]


def pa_to_inhg(pa):
    if pa is None:
        return None
    return round(pa / 3386.39, 2)


# ── Fetchers ──────────────────────────────────────────────────

def fetch_alerts():
    """Fetch active NWS weather alerts for Massachusetts."""
    log.info("Fetching NWS alerts for MA…")
    data = get_json(f"{NWS_BASE}/alerts/active", params={"area": "MA"})
    if not data:
        return []

    alerts = []
    for feat in data.get("features", []):
        p = feat.get("properties", {})
        alerts.append({
            "event":    p.get("event"),
            "severity": p.get("severity"),
            "headline": p.get("headline"),
            "area":     (p.get("areaDesc") or "").split(";")[0].strip(),
            "onset":    p.get("onset") or p.get("effective") or p.get("sent"),
            "expires":  p.get("expires"),
        })

    log.info("Found %d active alert(s) for MA.", len(alerts))
    return alerts


def fetch_station(station_id):
    """Fetch the latest observation for one NWS station."""
    url  = f"{NWS_BASE}/stations/{station_id}/observations/latest"
    data = get_json(url)
    if not data:
        return None

    p = data.get("properties", {})
    temp_c  = p.get("temperature",       {}).get("value")
    wind_ms = p.get("windSpeed",          {}).get("value")
    wind_deg= p.get("windDirection",      {}).get("value")
    hum     = p.get("relativeHumidity",   {}).get("value")
    pres_pa = p.get("barometricPressure", {}).get("value")
    vis_m   = p.get("visibility",         {}).get("value")

    return {
        "temp_f":       c_to_f(temp_c),
        "wind_mph":     ms_to_mph(wind_ms),
        "wind_dir":     deg_to_card(wind_deg),
        "humidity_pct": round(hum) if hum is not None else None,
        "pressure_inhg":pa_to_inhg(pres_pa),
        "visibility_mi":round(vis_m / 1609.34, 1) if vis_m is not None else None,
        "condition":    p.get("textDescription"),
        "observed_at":  p.get("timestamp"),
    }


def fetch_all_stations():
    """Fetch observations for all MA stations. Skips stations that error."""
    results = {}
    for s in MA_STATIONS:
        log.info("Fetching obs: %s (%s)…", s["name"], s["id"])
        obs = fetch_station(s["id"])
        if obs:
            obs["name"] = s["name"]
            results[s["id"]] = obs
        else:
            log.warning("No observation data for %s — skipped.", s["id"])
    log.info("Retrieved observations for %d/%d stations.", len(results), len(MA_STATIONS))
    return results


def fetch_open_meteo():
    """Fetch current conditions from Open-Meteo for Boston (no key required)."""
    log.info("Fetching Open-Meteo conditions for Boston…")
    params = {
        "latitude":          42.3601,
        "longitude":        -71.0589,
        "current":           "temperature_2m,apparent_temperature,precipitation,"
                             "wind_speed_10m,wind_direction_10m,relative_humidity_2m,"
                             "weather_code,surface_pressure",
        "temperature_unit":  "fahrenheit",
        "wind_speed_unit":   "mph",
        "precipitation_unit":"inch",
        "timezone":          "America/New_York",
    }
    data = get_json(OPEN_METEO, params=params)
    if not data:
        return None

    c = data.get("current", {})
    code = c.get("weather_code")
    return {
        "source":         "open-meteo",
        "temp_f":         round(c.get("temperature_2m", 0), 1),
        "feels_like_f":   round(c.get("apparent_temperature", 0), 1),
        "wind_mph":       round(c.get("wind_speed_10m", 0), 1),
        "wind_dir":       deg_to_card(c.get("wind_direction_10m")),
        "humidity_pct":   round(c.get("relative_humidity_2m", 0)),
        "pressure_inhg":  round(c.get("surface_pressure", 0) / 33.864, 2),
        "precip_1h_in":   round(c.get("precipitation", 0), 2),
        "weather_code":   code,
        "description":    WMO_CODES.get(code, f"Code {code}"),
        "observed_at":    c.get("time"),
    }


def fetch_tide():
    """Fetch latest water level at Boston Harbor (NOAA station 8443970)."""
    log.info("Fetching NOAA tide data for Boston Harbor…")
    now = datetime.now(timezone.utc)
    params = {
        "begin_date": now.strftime("%Y%m%d"),
        "range":      2,
        "station":    TIDE_STATION,
        "product":    "water_level",
        "datum":      "MLLW",
        "time_zone":  "gmt",
        "interval":   6,
        "units":      "english",
        "format":     "json",
    }
    data = get_json(COOPS_BASE, params=params)
    if not data or not data.get("data"):
        log.warning("No tide data returned for station %s.", TIDE_STATION)
        return None

    readings = data["data"]
    latest   = readings[-1]
    prev     = readings[-2] if len(readings) > 1 else None

    level = float(latest["v"])
    trend = None
    if prev:
        trend = "rising" if level > float(prev["v"]) else "falling"

    return {
        "station":   TIDE_STATION,
        "name":      "Boston Harbor",
        "level_ft":  round(level, 2),
        "trend":     trend,
        "observed_at": latest.get("t"),
    }


def fetch_radar_index():
    """Fetch the RainViewer NEXRAD frame index (no key required)."""
    log.info("Fetching RainViewer radar frame index…")
    data = get_json(RAINVIEWER)
    if not data:
        return None

    past    = data.get("radar", {}).get("past", [])
    nowcast = data.get("radar", {}).get("nowcast", [])
    frames  = (past + nowcast)[-12:]

    return {
        "host":        data.get("host"),
        "frame_count": len(frames),
        "latest_ts":   frames[-1]["time"] if frames else None,
        "frames":      [{"time": f["time"], "path": f["path"]} for f in frames],
    }


# ── Main ──────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="StormWatch MA — Weather Data Aggregator")
    parser.add_argument(
        "--output_file",
        default=".tmp/weather_ma.json",
        help="Path to write the aggregated JSON payload (default: .tmp/weather_ma.json)",
    )
    args = parser.parse_args()

    output_path = Path(args.output_file)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    log.info("=== StormWatch MA — fetch_weather_ma.py ===")

    # Pre-flight connectivity check
    try:
        requests.get(NWS_BASE, timeout=5)
        log.info("NWS API reachable.")
    except requests.RequestException:
        log.error("Cannot reach api.weather.gov. Check network connectivity.")
        sys.exit(1)

    alerts     = fetch_alerts()
    stations   = fetch_all_stations()
    conditions = fetch_open_meteo()
    tide       = fetch_tide()
    radar      = fetch_radar_index()

    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "alerts":       alerts,
        "stations":     stations,
        "conditions":   conditions,
        "tide":         tide,
        "radar":        radar,
    }

    with open(output_path, "w") as f:
        json.dump(payload, f, indent=2, default=str)

    log.info("Wrote output to %s", output_path)

    result = {
        "status":    "success",
        "alerts":    len(alerts),
        "stations":  len(stations),
        "conditions": conditions is not None,
        "tide":       tide is not None,
        "radar":      radar is not None,
        "output":     str(output_path),
    }
    print(json.dumps(result))


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        log.error("Fatal error: %s", e, exc_info=True)
        sys.exit(1)

# Directive: Massachusetts Live Weather Aggregation
**Description:** Fetch, validate, and serialize live weather data from multiple free open-source streams for the StormWatch MA dashboard.
**Frequency:** On Demand + Auto-refresh (every 5 minutes via cron or service)

---

## 1. Inputs & Dependencies

* **Required Arguments:** None — all data sources are public and require no API keys.
* **Environment Variables:** None required.
* **Execution Scripts:**
    * `execution/fetch_weather_ma.py` — Fetches NWS alerts, station observations, Open-Meteo conditions, and NOAA tide data for Massachusetts; writes to `.tmp/weather_ma.json`.

### Data Sources (Free / Open-Source)
| Stream | Endpoint | Refresh |
|--------|----------|---------|
| NWS Alerts | `https://api.weather.gov/alerts/active?area=MA` | 60s |
| NWS Observations (6 stations) | `https://api.weather.gov/stations/{ID}/observations/latest` | 5min |
| Open-Meteo (Boston) | `https://api.open-meteo.com/v1/forecast` | 10min |
| NOAA CO-OPS Tides | `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter` | 5min |
| RainViewer NEXRAD | `https://api.rainviewer.com/public/weather-maps.json` | 10min |
| IEM NEXRAD Tiles | `https://mesonet.agron.iastate.edu/cache/tile.py/…` | ~5min (static tiles) |

### Massachusetts Stations Monitored
```
KBOS — Boston Logan International
KORH — Worcester Regional Airport
KACK — Nantucket Memorial Airport
KHYA — Barnstable Municipal (Hyannis)
KBED — Hanscom Field (Bedford)
KBAF — Westfield-Barnes Regional Airport
```

---

## 2. Orchestration Logic (The Workflow)

1. **Preparation:**
    * Check network connectivity (`requests.get('https://api.weather.gov', timeout=5)`)
    * Create `.tmp/` directory if it does not exist.

2. **Execution:**
    * Run: `python execution/fetch_weather_ma.py --output_file .tmp/weather_ma.json`
    * Expected console output: `{"status": "success", "alerts": N, "stations": 6, "output": ".tmp/weather_ma.json"}`

3. **Validation:**
    * Check `.tmp/weather_ma.json` exists and is >200 bytes.
    * Verify JSON contains keys: `alerts`, `stations`, `conditions`, `tide`, `generated_at`.
    * Verify `generated_at` timestamp is within the last 10 minutes.

4. **Delivery:**
    * The StormWatch MA dashboard (`intro.jsx/intro.jsx`) fetches these APIs directly in the browser via JavaScript — no server relay required.
    * For server-side use (e.g. archiving, Sheets push), the `.tmp/weather_ma.json` file is the primary deliverable.
    * Clear `.tmp/` files older than 24 hours after each run.

---

## 3. Edge Cases & Recovery (Self-Annealing)

* **Known Error:** `requests.exceptions.ConnectionError` hitting `api.weather.gov`
    * **Fix:** Wait 30s, retry up to 3 times. NWS has occasional maintenance windows.

* **Known Error:** Station observation returns HTTP 404 or empty `properties`
    * **Fix:** Skip the station, log a `WARNING`, continue with remaining stations. Do not fail the run.

* **Known Error:** Open-Meteo returns HTTP 429 (rate limit — 1,000 req/day free tier)
    * **Fix:** Use the last cached value from `.tmp/weather_ma.json` if it's < 10 minutes old. Do not retry within the same minute.

* **Known Error:** NOAA CO-OPS returns empty `data` array (outside observation window)
    * **Fix:** Return `null` for tide value; dashboard will display `—`.

* **Limits:**
    * NWS API: No hard rate limit; keep to ≤ 1 req/sec per the NWS API guidelines.
    * RainViewer: 500 requests/hour on free tier (well within refresh cadence).
    * Open-Meteo: 1,000 req/day free tier; 10-minute refresh = ~144 req/day max.

---

## 4. Output

* **Primary Deliverable:** `.tmp/weather_ma.json`

```json
{
  "generated_at": "2026-02-23T14:00:00Z",
  "alerts": [
    {
      "event": "Winter Storm Warning",
      "severity": "Severe",
      "headline": "...",
      "area": "Eastern Massachusetts",
      "onset": "2026-02-23T18:00:00Z"
    }
  ],
  "stations": {
    "KBOS": {
      "name": "Boston Logan",
      "temp_f": 34,
      "wind_mph": 12,
      "wind_dir": "NE",
      "humidity": 82,
      "condition": "Cloudy"
    }
  },
  "conditions": {
    "source": "open-meteo",
    "temp_f": 34,
    "feels_like_f": 26,
    "wind_mph": 14,
    "wind_dir": "NNE",
    "humidity": 84,
    "pressure_inhg": 29.82,
    "precip_1h_in": 0.02,
    "weather_code": 73,
    "description": "Snow"
  },
  "tide": {
    "station": "8443970",
    "name": "Boston Harbor",
    "level_ft": 3.2,
    "trend": "rising"
  }
}
```

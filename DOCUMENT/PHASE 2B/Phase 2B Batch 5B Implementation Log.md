# Phase 2B Batch 5B — Weather Forecast Ingestion Service Layer

**Date:** 2026-09-03
**Batch:** 5B
**Status:** READY FOR HUMAN REVIEW

---

## 1. Batch Objective

Build the controlled ingestion service layer for weather forecast data.
Create a clean workflow: Provider → Fetch → Validate → Map → ProviderResult → Controlled Ingestion Service → Persistence Decision.
Default persistence is NONE. Only explicit workflows may request persistence. Forecast data must never be persisted into WeatherObservation.

---

## 2. Files Created

| File | Purpose |
|------|---------|
| `backend/src/modules/weather/weatherIngestion.service.ts` | Controlled ingestion service with fetch → validate → map → persist workflow |
| `backend/prisma/migrations/20260903120000_add_weather_forecast_snapshots/migration.sql` | Database migration for WeatherForecastSnapshot table |

---

## 3. Files Modified

| File | Change |
|------|--------|
| `backend/prisma/schema.prisma` | Added `WeatherForecastSnapshot` model, added reverse relation on `DataSource` and `Port` |
| `backend/src/modules/weather/weather.controller.ts` | Added `ingestForecast` method, imported ingestion service and types |
| `backend/src/modules/weather/weather.routes.ts` | Added `POST /ingest-forecast` route before `/:id` |

---

## 4. New Prisma Model

**Model name:** `WeatherForecastSnapshot`
**Table name:** `weather_forecast_snapshots`

Fields:
- `id` (String, cuid, PK)
- `portId` (String?, nullable FK → ports)
- `port` (Port? relation)
- `latitude` (Float, required)
- `longitude` (Float, required)
- `forecastFor` (DateTime, required) — the time this forecast predicts weather for
- `fetchedAt` (DateTime, required) — when NAVIGATE AI fetched this from the provider
- `temperature` (Float?, Celsius)
- `windSpeed` (Float?, m/s)
- `windDirection` (Float?, degrees)
- `precipitation` (Float?, mm)
- `visibility` (Float?, meters)
- `weatherCode` (Int?, WMO code)
- `providerName` (String, required) — e.g., "open-meteo"
- `dataSourceId` (String?, nullable FK → data_sources)
- `dataSource` (DataSource? relation)
- `verificationStatus` (VerificationStatus, default NEEDS_OFFICIAL_VERIFICATION)
- `accessType` (AccessType, default OPEN_PUBLIC)
- `freshnessType` (DataFreshnessType, default DYNAMIC)
- `createdAt` (DateTime, auto)

Indexes: portId, forecastFor, fetchedAt, providerName, verificationStatus

---

## 5. New Database Table

`weather_forecast_snapshots` — stores provider forecast data. Semantically distinct from `weather_observations`.

---

## 6. Migration Name

`20260903120000_add_weather_forecast_snapshots`

Preserves existing migrations:
- `20260902101556_init_core_domains`
- `20260902103114_expand_time_based_domains`

---

## 7. Forecast vs Observation Distinction

| Aspect | WeatherObservation | WeatherForecastSnapshot |
|--------|-------------------|------------------------|
| Meaning | Measured weather at a specific time | Provider-predicted weather for a future time |
| Time field | `observedAt` (when measured) | `forecastFor` (when predicted for) + `fetchedAt` (when fetched) |
| Data source | Any verified source | Provider API (e.g., Open-Meteo /v1/forecast) |
| Default freshness | HISTORICAL | DYNAMIC |
| Table | `weather_observations` | `weather_forecast_snapshots` |

**Invariant:** Open-Meteo forecast responses are NEVER persisted into `weather_observations`.

---

## 8. Ingestion Workflow

```
POST /api/v1/weather/ingest-forecast
    ↓
Controller: parse body (portId, latitude, longitude, timezone, persistenceMode)
    ↓
Ingestion Service: validateIngestInput()
    ↓
Resolve coordinates (from portId or direct lat/lon)
    ↓
Fetch from Open-Meteo provider (fetchHourlyForecast)
    ↓
Map to normalized DTO (mapHourlyResponse)
    ↓
If PersistenceMode.EXPLICIT:
    → Resolve DataSource ("Open-Meteo") via dataSourceRegistry
    → If DataSource not found: return error, no persistence
    → If found: persist all hourly points as WeatherForecastSnapshot records
If PersistenceMode.NONE:
    → Return result, no database writes
    ↓
Return IngestionResult
```

---

## 9. PersistenceMode Behavior

| Mode | Database Writes | Behavior |
|------|----------------|----------|
| `NONE` (default) | None | Fetch → validate → map → return result. No DB writes. |
| `EXPLICIT` | `weather_forecast_snapshots` only | Fetch → validate → map → resolve DataSource → persist forecast snapshots. NEVER writes to `weather_observations`. |

There is NO automatic persistence mode.

---

## 10. DataSource Resolution Behavior

- EXPLICIT persistence requires a DataSource record with name "Open-Meteo"
- Resolved via `dataSourceRegistry.getByName('Open-Meteo')`
- If not found: returns error message in response, `persisted: false`
- NO fake DataSource records are created
- NO silent upsert — the existing `getOrCreateOpenMeteoDataSource()` in `weather.service.ts` is NOT used by the ingestion service

---

## 11. Endpoint Added

```
POST /api/v1/weather/ingest-forecast
```

Request body (JSON):
```json
{
  "portId": "optional-port-id",
  "latitude": 16.5062,
  "longitude": 80.6480,
  "timezone": "Asia/Kolkata",
  "persistenceMode": "NONE"
}
```

Validation: Either `portId` OR `latitude` + `longitude` must be provided.

---

## 12. Request Validation

| Condition | HTTP Status | Error Code |
|-----------|-------------|------------|
| Missing portId and missing lat/lon | 400 | `MISSING_COORDINATES` |
| Invalid latitude (-90 to 90) | 400 | `INVALID_COORDINATES` |
| Invalid longitude (-180 to 180) | 400 | `INVALID_COORDINATES` |
| Invalid persistenceMode | 400 | `INVALID_PERSISTENCE_MODE` |
| Port not found | 404 | `NOT_FOUND` |
| Port coordinates unavailable | 409 | `PORT_COORDINATES_UNAVAILABLE` |
| Provider failure | 502 | `WEATHER_PROVIDER_UNAVAILABLE` / `WEATHER_PROVIDER_TIMEOUT` |
| DataSource not found (EXPLICIT) | 200 | `persisted: false` with error message |

---

## 13. What Exactly Is Persisted

When `persistenceMode: "EXPLICIT"`:

- ALL hourly forecast points from the provider response are persisted
- Each point becomes one `WeatherForecastSnapshot` record
- Fields populated: latitude, longitude, forecastFor, fetchedAt, temperature, windSpeed, windDirection, precipitation, visibility, weatherCode, providerName, dataSourceId, verificationStatus, accessType, freshnessType
- `forecastFor` = the ISO timestamp from the provider's hourly time array (the time the forecast is FOR)
- `fetchedAt` = the timestamp when NAVIGATE AI made the request
- `providerName` = "open-meteo"
- `portId` = resolved from input (null if coordinates were provided directly)

---

## 14. Duplication Strategy

**No uniqueness constraint on `forecastFor + fetchedAt`.**

Rationale: Forecast values legitimately change between provider fetches. A location may be fetched multiple times per day, and each fetch produces updated predictions for the same `forecastFor` times. A unique constraint would prevent capturing updated forecasts.

Each ingestion creates new records. Deduplication is a future concern and is intentionally not implemented in this batch.

---

## 15. Existing Endpoint Preservation

All existing endpoints remain unchanged:

- `GET /api/v1/health` — unchanged
- `GET /api/v1/weather` — unchanged (reads from `weather_observations`)
- `GET /api/v1/weather/:id` — unchanged
- `GET /api/v1/weather/live` — unchanged (no persistence by default)
- `GET /api/v1/weather/current` — unchanged
- `GET /api/v1/weather/forecast` — unchanged
- All other API groups — unchanged

Route ordering: `/ingest-forecast` registered before `/:id`.

---

## 16. Basic Validation Results

| Command | Result |
|---------|--------|
| `npx prisma validate` | Schema is valid |
| `npx prisma generate` | Generated Prisma Client (v6.19.3) |
| `npx tsc --noEmit` | No errors |
| `npx tsc` | Compiled successfully |
| `npm run build` (frontend) | Built in 133ms |
| `docker compose config` | Valid configuration |

---

## 17. Known Limitations

1. **No DataSource auto-registration** — The ingestion service requires "Open-Meteo" to exist in the DataSource table. If it doesn't exist, EXPLICIT mode returns an error. Registration is a separate future concern.

2. **All hourly points persisted in EXPLICIT mode** — A typical Open-Meteo hourly forecast returns 168 points (7 days × 24 hours). Each becomes a separate record. This is by design for MVP simplicity. Future batches may add selective persistence.

3. **No deduplication** — Each ingestion creates new records even for the same coordinates and forecast times. Deduplication is a future concern.

4. **No API authentication** — The POST endpoint is publicly accessible. Authentication is out of scope for this batch.

---

## 18. Data Integrity Statement

- **Forecast ≠ Observation**: WeatherForecastSnapshot is semantically distinct from WeatherObservation
- **Open-Meteo forecast responses are never persisted into weather_observations**
- **GET /weather/live does not automatically persist data**
- **Persistence requires explicit request** with `persistenceMode: "EXPLICIT"`
- **PersistenceMode.NONE creates no database records**
- **PersistenceMode.EXPLICIT writes only to weather_forecast_snapshots**
- **No fake weather data was seeded**
- **No fake DataSource records were created**
- **No API secrets were committed**
- **No migration reset performed**
- **Existing migrations preserved**

---

## FINAL STATUS

**READY FOR HUMAN REVIEW**

Awaiting approval before Batch 5C.

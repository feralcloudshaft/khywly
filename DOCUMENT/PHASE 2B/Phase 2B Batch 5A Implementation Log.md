# Phase 2B Batch 5A — Data Source Registry & Controlled Ingestion Framework

**Date:** 2026-09-03
**Batch:** 5A
**Status:** READY FOR HUMAN REVIEW

---

## 1. Batch Objective

Build a reusable and controlled architecture for external data providers and future ingestion workflows. Establish a common foundation so future domains do not each implement completely different provider handling.

---

## 2. Existing Architecture Reviewed

| Component | Location | Status |
|-----------|----------|--------|
| DataSource model | `prisma/schema.prisma` | Reviewed — `name` is `@unique`, has `accessType`, `verificationStatus` |
| DataSource service | `modules/data-sources/dataSource.service.ts` | Reviewed — `list()`, `getById()` only |
| Weather provider | `modules/weather/providers/` | Reviewed — `openMeteo.client.ts`, `openMeteo.mapper.ts`, `openMeteo.types.ts` |
| Weather error class | `openMeteo.client.ts` | `WeatherProviderError extends Error` — adapted to extend `ProviderError` |
| Weather service | `weather.service.ts` | Reviewed — `getOrCreateOpenMeteoDataSource()` is inline upsert pattern |
| Config | `config/env.ts` | Reviewed — `OPEN_METEO_BASE_URL` already configured |
| No `src/providers/` dir | — | Confirmed — created in this batch |

---

## 3. Provider Architecture Introduced

```
backend/src/providers/               ← NEW directory
├── index.ts                         ← Barrel export
├── provider.types.ts                ← ProviderDomain enum, ProviderResult<T>
├── provider.errors.ts               ← ProviderError base class
└── ingestion.types.ts               ← PersistenceMode, IngestionAdapter, IngestionProvenance, IngestionResult
```

---

## 4. Files Created

| File | Purpose |
|------|---------|
| `src/providers/index.ts` | Barrel export for provider architecture |
| `src/providers/provider.types.ts` | `ProviderDomain` enum, `ProviderResult<T>` interface |
| `src/providers/provider.errors.ts` | `ProviderError` class, `ProviderErrorCode` type |
| `src/providers/ingestion.types.ts` | `PersistenceMode`, `IngestionAdapter`, `IngestionProvenance`, `IngestionResult` |
| `src/modules/data-sources/dataSourceRegistry.service.ts` | DataSource resolution service with error handling |

---

## 5. Files Modified

| File | Change |
|------|--------|
| `src/modules/weather/providers/openMeteo.client.ts` | `WeatherProviderError` now extends `ProviderError` instead of `Error`. Added `status` getter for backward compatibility. |

---

## 6. Existing Files Reused

| File | Usage |
|------|-------|
| `src/modules/data-sources/dataSource.service.ts` | Unchanged — existing list/getById API preserved |
| `src/modules/weather/weather.service.ts` | Unchanged — existing `getOrCreateOpenMeteoDataSource()` remains inline |
| `src/modules/weather/weather.controller.ts` | Unchanged — `handleProviderError` and `instanceof WeatherProviderError` still work |
| `src/modules/weather/weather.routes.ts` | Unchanged — all routes preserved |
| `src/utils/response.ts` | Unchanged — envelope conventions preserved |
| `src/config/env.ts` | Unchanged — `OPEN_METEO_BASE_URL` used as-is |
| `prisma/schema.prisma` | Unchanged — no schema migration |

---

## 7. DataSource Registry Behavior

**Location:** `src/modules/data-sources/dataSourceRegistry.service.ts`

| Method | Behavior |
|--------|----------|
| `getById(id)` | Returns `DataSource | null` — safe lookup by ID |
| `getByName(name)` | Returns `DataSource | null` — safe lookup by unique name |
| `resolve({ id?, name? })` | Tries ID first, then name — returns `DataSource | null` |
| `requireById(id)` | Throws `DataSourceNotFoundError` if not found |
| `requireByName(name)` | Throws `DataSourceNotFoundError` if not found |

**Rules enforced:**
- Never silently creates fake DataSource records
- Never invents a source as VERIFIED
- Returns clear errors when a required source does not exist
- Future registration is a separate concern (not in this batch)

---

## 8. Provider Result Structure

```typescript
interface ProviderResult<T> {
  provider: string       // e.g., "open-meteo"
  domain: ProviderDomain // WEATHER | VESSEL | MARKET | FREIGHT | PORT_CONGESTION
  fetchedAt: string      // ISO 8601
  data: T                // Normalized/mapped data
  metadata?: Record<string, unknown>
}
```

---

## 9. Provider Error Handling

```typescript
class ProviderError extends Error {
  provider: string
  code: ProviderErrorCode | string
  statusCode: number
}
```

**Error codes:**
- `PROVIDER_UNAVAILABLE`
- `PROVIDER_TIMEOUT`
- `PROVIDER_INVALID_RESPONSE`
- `PROVIDER_CONFIGURATION_ERROR`

**Weather adapter:** `WeatherProviderError extends ProviderError`
- Adds `get status()` getter for backward compatibility
- Existing `instanceof WeatherProviderError` checks still work
- Existing `err.status` usage in controllers still works

---

## 10. Ingestion Contract

```typescript
interface IngestionAdapter<TInput, TOutput> {
  fetch(input: TInput): Promise<ProviderResult<TOutput>>
  validate(data: TOutput): void | Promise<void>
  map(data: TOutput): unknown
}
```

**Flow:** Fetch → Validate → Map → Attach Provenance → Decide Persistence

---

## 11. Persistence Modes

| Mode | Meaning |
|------|---------|
| `NONE` | Provider data returned/processed in-memory. Nothing written to DB. |
| `EXPLICIT` | Future workflow intentionally requests persistence. Validation and provenance required. |

**No AUTOMATIC mode exists.** Provider fetch must never silently create records.

---

## 12. Provenance Structure

```typescript
interface IngestionProvenance {
  dataSourceId: string
  providerName: string
  verificationStatus: VerificationStatus
  accessType: AccessType
  freshnessType: DataFreshnessType
  observedAt?: Date
  fetchedAt: Date
  persistedAt?: Date
}
```

**Key distinctions preserved:**
- Historical Data ≠ Live Provider Response
- Weather Observation ≠ Forecast
- Reference Route ≠ Actual AIS Track
- Vessel Type ≠ Individual Vessel
- Commodity Market Data ≠ Freight Data
- Port Congestion Observation ≠ General Port Description

---

## 13. Open-Meteo Compatibility

**Change:** `WeatherProviderError` now extends `ProviderError` instead of `Error`.

**What still works:**
- `GET /api/v1/weather/live` — unchanged behavior
- `GET /api/v1/weather/current` — unchanged behavior
- `GET /api/v1/weather/forecast` — unchanged behavior
- `instanceof WeatherProviderError` in controller — still works (inheritance chain)
- `err.status` in controller — still works (getter maps to `statusCode`)
- Error response format — unchanged `{ error: { code, message } }`

**No changes to:**
- `openMeteo.mapper.ts`
- `openMeteo.types.ts`
- `weather.service.ts`
- `weather.controller.ts`
- `weather.routes.ts`

---

## 14. Database Changes

**None.** No schema migration. No new models. No new enums. DataSource model used as-is.

---

## 15. API Changes

**None.** All 26 existing endpoints preserved with identical response formats.

---

## 16. Commands Executed

```bash
npx prisma validate       → Schema is valid
npx prisma generate       → Generated Prisma Client (v6.19.3)
npx tsc --noEmit          → No errors
npx tsc                   → Compiled successfully
npm run build (frontend)  → Built in 120ms
docker compose config     → Valid configuration
```

---

## 17. Test Results

| Test | Result |
|------|--------|
| Prisma schema validation | PASS |
| Prisma client generation | PASS |
| TypeScript type checking | PASS (zero errors) |
| TypeScript compilation | PASS |
| Frontend build | PASS |
| Docker compose config | PASS |
| No database schema changes | PASS |
| No API response format changes | PASS |

---

## 18. Docker Verification

Docker compose configuration is valid. No changes to docker-compose.yml. All three services (postgres, backend, frontend) configured identically to previous batch.

---

## 19. Database Record Counts

**No new records created.** This batch creates architecture only — no data seeding, no DataSource creation, no provider registration.

---

## 20. Errors/Warnings Encountered and Fixes

**None.** All compilation and validation passed on first attempt.

---

## 21. Known Limitations

1. **No automatic DataSource registration** — Open-Meteo must be manually registered in the DataSource table before ingestion workflows can reference it by name. This is intentional per the spec.

2. **Weather service `getOrCreateOpenMeteoDataSource()` not refactored** — The existing inline upsert in `weather.service.ts` was not changed to use the registry. Reason: the registry intentionally does NOT create records (Part 1 rule: "Do not automatically seed providers"). The existing upsert serves the current persistence behavior in `getCurrentByCoordinates` and `getCurrentByPort`. Refactoring this would require deciding whether to keep or remove the auto-creation — a separate concern.

3. **`IngestionAdapter` not implemented by any concrete provider yet** — This is architecture-only. Open-Meteo continues to use its existing `fetchCurrentWeather`/`fetchHourlyForecast` functions. A future batch can implement `IngestionAdapter<WeatherInput, WeatherOutput>` for Open-Meteo.

4. **No `POST /api/v1/data-sources` endpoint** — DataSource registration is a separate future concern. This batch only provides the resolution layer.

---

## 22. Data Integrity Statement

- No fake DataSource records created
- No provider records seeded
- No sample weather observations inserted
- No synthetic domain data generated
- No migration reset performed
- No unrelated schema redesign
- No secrets committed
- No fake API keys added
- Database tables remain as they were at end of Batch 4B

---

## FINAL STATUS

**READY FOR HUMAN REVIEW**

Awaiting explicit approval before Batch 5B.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

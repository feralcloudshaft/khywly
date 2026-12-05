# NAVIGATE AI — PHASE 2B BATCH 3A IMPLEMENTATION LOG

**Project:** NAVIGATE AI — SIH 2026 Problem Statement ID: 26006
**Batch:** PHASE 2B — BATCH 3A: Database + Time-Based Domain Expansion (Database-First)
**Date:** 2026-09-02

---

## 1. Batch Objective

Expand the database domain architecture for time-based observations while keeping APIs read-only and empty. Prepare the schema for future verified data ingestion without inventing production data, without external integrations, without ML, and without a frontend dashboard.

---

## 2. Existing Architecture Preserved

- Phase 1 research and PHASE 2A architecture read before changes (System, Data Flow, API, Deployment, Security, ADR, Validation).
- Existing enums preserved: `VerificationStatus`, `AccessType`, `DataFreshnessType`, `CargoType`, `PortScope`, `PortType`, `VesselClass`, `RouteType`.
- Existing models preserved: `DataSource`, `Port`, `Cargo`, `VesselType`, `Route`, `HealthCheck` — no deletions, no renames, no table renames, no `prisma migrate reset`.
- Existing API health endpoint `GET /api/v1/health` untouched and verified passing.
- Docker stack (postgres 5432, backend 3000, frontend 5173) preserved and re-verified with `VITE_PROXY_TARGET` fix from Batch 2.

---

## 3. New Database Domains

Five new time-based domains added (database tables only, no APIs):

1. **IndividualVessel** → `individual_vessels`
2. **CommodityMarketData** → `commodity_market_data`
3. **FreightData** → `freight_data`
4. **WeatherObservation** → `weather_observations`
5. **PortCongestionObservation** → `port_congestion_observations`

All tables are empty after migration (0 records each) — intentional.

---

## 4. New Prisma Models

### IndividualVessel
- `id`, `name?`, `imo String? @unique`, `mmsi String?`, `flagCountry?`, `vesselTypeId?` → `VesselType?` optional
- Provenance: `dataSourceId?` → `DataSource?`, `verificationStatus` (default NEEDS_OFFICIAL_VERIFICATION), `accessType` (LIMITED_ACCESS), `freshnessType` (STATIC), `observedAt DateTime?`, `collectedAt @default(now())`, `createdAt`, `updatedAt`
- Notes: IMO optional unless verified; MMSI optional; vesselTypeId optional if classification unknown; table empty unless verified data ingested.

### CommodityMarketData
- `id`, `cargoId?` → `Cargo?`, `marketName?`, `price Decimal?(18,4)` nullable, `currency String?` (e.g., USD, INR), `priceUnit String?` (e.g., USD_PER_TONNE), `marketLocation?`
- Provenance: `dataSourceId?`, `verificationStatus`, `accessType` (PAID_LICENSED), `freshnessType` (HISTORICAL), `observedAt?`, `collectedAt`, timestamps
- Notes: price remains nullable; no fake prices seeded.

### FreightData
- `id`, `cargoId?` → `Cargo?`, `originPortId?` → `Port?` (FreightOriginPort), `destinationPortId?` → `Port?` (FreightDestinationPort), `routeId?` → `Route?` (Reference-level only, Reference Route ≠ Actual commercial voyage), `freightRate Decimal?`, `currency?`, `rateUnit String?`, `vesselClass VesselClass?` optional
- Provenance: `dataSourceId?`, `verificationStatus`, `accessType` (PAID_LICENSED), `freshnessType` (HISTORICAL), `observedAt?`
- Notes: routeId optional and documented as reference-only; rateUnit explicit; no inference from commodity prices.

### WeatherObservation
- `id`, `portId?` → `Port?` optional, `latitude?`, `longitude?`, `temperature?`, `windSpeed?`, `windDirection?`, `precipitation?`, `visibility?`
- Provenance: `dataSourceId?`, `verificationStatus`, `accessType` (OPEN_PUBLIC), `freshnessType` (HISTORICAL), `observedAt DateTime` (required), `collectedAt`
- Notes: `observedAt` is **mandatory** and distinct from `createdAt`; coordinates nullable if linked to port; no fake current weather.

### PortCongestionObservation
- `id`, `portId String` → `Port` (required), `congestionLevel CongestionLevel @default(UNKNOWN)`, `waitingTimeHours Float?`, `vesselCount Int?`, `queueDescription?`
- Provenance: `dataSourceId?`, `verificationStatus`, `accessType` (LIMITED_ACCESS), `freshnessType` (HISTORICAL), `observedAt DateTime` (required), `collectedAt`
- Notes: observedAt is condition observation time, not DB creation; no invented vessel counts; reference port info ≠ live congestion.

---

## 5. New Enums

- `CongestionLevel`: `LOW`, `MODERATE`, `HIGH`, `UNKNOWN` (default UNKNOWN)

Existing enums reused: `VerificationStatus`, `AccessType`, `DataFreshnessType`, `VesselClass`, `CargoType`, `PortScope`, `PortType`, `RouteType`. No unnecessary new enums for currency/priceUnit — kept as `String` for extensibility; hard-coding `USD_PER_TONNE` as enum values would over-constrain.

---

## 6. Relationships

- **DataSource** ←→ all 5 new models (one-to-many): `DataSource.individualVessels`, `commodityMarketData`, `freightData`, `weatherObservations`, `portCongestionObservations` — mirrors existing ports/cargos/vesselTypes/routes relations.
- **VesselType** ←→ `IndividualVessel` (one-to-many via `vesselTypeId`): `VesselType.individualVessels` — preserves Vessel Type ≠ Individual Vessel distinction; optional FK.
- **Cargo** ←→ `CommodityMarketData` + `FreightData` (one-to-many via `cargoId`)
- **Port** ←→ `FreightData` (two relations: `FreightOriginPort`, `FreightDestinationPort` via `originPortId`/`destinationPortId`), `WeatherObservation` (one-to-many via `portId`), `PortCongestionObservation` (one-to-many, required `portId`), plus existing `Route` origin/destination
- **Route** ←→ `FreightData` (one-to-many via `routeId`) — Reference Route ≠ Actual commercial voyage; route remains reference-level.
- **Port** ←→ `Route` (existing: `OriginPort`, `DestinationPort`) preserved.

All relations are optional where domain knowledge may be incomplete (e.g., cargoId, vesselTypeId, routeId) except `PortCongestionObservation.portId` which is required (congestion is meaningless without a port).

---

## 7. Important Domain Distinctions

- **Vessel Type ≠ Individual Vessel:** `VesselType` is class-level (Handysize..Newcastlemax, dwt/loa ranges); `IndividualVessel` is instance-level (IMO, MMSI, flagCountry, optional vesselTypeId). Separate tables, separate concept.
- **CommodityMarketData ≠ FreightData:** Market price (value of commodity) vs freight rate (cost of transport) — separate models, separate `price` vs `freightRate`, no shared type, no inference.
- **Geographic Distance ≠ Sailing Distance** and **Reference Route ≠ Actual AIS Route:** `Route` stores optional geographic/sailing distances but they remain `null` in Batch 3A; no assumed canal/strait; `routeType` distinguishes REFERENCE vs ACTUAL_AIS; `FreightData.routeId` is reference-only.
- **Historical ≠ Dynamic/Live:** All new models carry `freshnessType`; `WeatherObservation.observedAt` and `PortCongestionObservation.observedAt` are historical by default (HISTORICAL), never presented as live; dynamic/latest requires future freshnessType = DYNAMIC and explicit labeling.
- **Port ≠ Terminal ≠ Berth ≠ Anchorage:** `Port.portType` supports the hierarchy; Batch 2 foundation is port/area-level only; terminal/berth granularity remains FUTURE.
- **Observation Time ≠ Record Creation Time:** `observedAt` (when event/condition was observed) is distinct from `createdAt` (when DB record created) in every new model; `WeatherObservation` and `PortCongestionObservation` make `observedAt` required while `createdAt` remains auto-generated.

---

## 8. Provenance Strategy

Every new model includes where appropriate (per existing project philosophy):

- `dataSourceId String?` → explicit FK to `DataSource` (Phase 1 source catalog)
- `verificationStatus VerificationStatus @default(NEEDS_OFFICIAL_VERIFICATION)` — conservative default; VERIFIED only when authoritative source genuinely supports ingestion
- `accessType AccessType` — defaults: `LIMITED_ACCESS` for IndividualVessel/PortCongestion, `PAID_LICENSED` for Commodity/Freight (commercial), `OPEN_PUBLIC` for Weather
- `freshnessType DataFreshnessType` — `STATIC` for IndividualVessel, `HISTORICAL` for time-based observations (Commodity/Freight/Weather/PortCongestion)
- `observedAt DateTime?` or `DateTime` (required for Weather/Congestion) — observation time
- `collectedAt DateTime @default(now())`, `createdAt @default(now())`, `updatedAt @updatedAt` — ingestion and DB timestamps

No model claims VERIFIED without future verified ingestion.

---

## 9. Timestamp Strategy

- `observedAt` — when the market price/freight/weather/congestion/vessel state was observed (nullable where observation may be unknown, required where meaningful: WeatherObservation, PortCongestionObservation).
- `collectedAt` — when the observation was collected/imported (default now, per Import Layer).
- `createdAt` — when the DB record was created (`@default(now())`).
- `updatedAt` — auto-updated on modification (`@updatedAt`).

These are NOT interchangeable; API and future Intelligence Engine must render `observedAt` as event time and `createdAt` as record time.

---

## 10. Indexing Strategy

Indexes added where clearly useful per prompt (query by foreign key, time, freshness, verification):

- **IndividualVessel:** `@@index([imo])`, `@@index([mmsi])`, `@@index([vesselTypeId])`, `@@index([verificationStatus])` — `imo` is `@unique` (nullable unique = multiple nulls allowed, Postgres behavior); `mmsi` is indexed but NOT `@unique` (documented decision: identifiers may be reassigned or historical, requires source/time context; permanent uniqueness would create false constraint).
- **CommodityMarketData:** `@@index([cargoId])`, `@@index([observedAt])`, `@@index([freshnessType])`, `@@index([verificationStatus])`
- **FreightData:** `@@index([cargoId])`, `@@index([originPortId])`, `@@index([destinationPortId])`, `@@index([observedAt])`, `@@index([verificationStatus])`
- **WeatherObservation:** `@@index([portId])`, `@@index([observedAt])`, `@@index([freshnessType])`, `@@index([verificationStatus])`
- **PortCongestionObservation:** `@@index([portId])`, `@@index([observedAt])`, `@@index([freshnessType])`, `@@index([verificationStatus])`

No premature optimization; no indexes on `price`/`freightRate` (not queried alone).

---

## 11. Migration Details

- Previous migration preserved: `20260902101556_init_core_domains` (6 tables)
- New migration: `20260902103114_expand_time_based_domains` → `prisma/migrations/20260902103114_expand_time_based_domains/migration.sql`
- Command: `npx prisma migrate dev --name expand_time_based_domains` (with `DATABASE_URL=postgresql://navigate_user:navigate_password@localhost:5432/navigate_ai?schema=public`)
- Result: `Applying migration ... Your database is now in sync with your schema. + Generated Prisma Client v6.19.3`
- Migration file not edited; old migration not deleted; no `prisma migrate reset`.

---

## 12. Validation Commands

```
npx prisma validate                 -> valid
npx prisma migrate dev --name expand_time_based_domains -> 1 migration applied
npx prisma generate                 -> v6.19.3
npx tsc --noEmit                    -> exit 0
npx tsc                             -> exit 0
frontend: npm run build             -> 17 modules, 93ms
docker compose config               -> validated
docker compose up -d --build        -> backend+frontend rebuilt (prisma generate 199ms inside Docker), postgres healthy
curl http://localhost:3000/api/v1/health -> {"status":"ok",...}
curl http://localhost:3000/api/v1/ports -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/cargo -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/vessel-types -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/routes -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/ports/<invalid-id> -> 404 {"error":{"code":"NOT_FOUND"...}}
curl http://localhost:5173/api/v1/health (via frontend proxy) -> {"status":"ok",...} (after VITE_PROXY_TARGET fix)
docker ps -> 3/3 Up (postgres healthy, backend 3000, frontend 5173)
```

---

## 13. Database Verification

- Old tables remain: `data_sources`, `ports`, `cargos`, `vessel_types`, `routes`, `health_checks` — verified via `SELECT tablename FROM pg_tables WHERE schemaname='public'`
- New tables: `individual_vessels`, `commodity_market_data`, `freight_data`, `weather_observations`, `port_congestion_observations` — verified present
- Record counts via `Prisma.count()`:

  ```
  data_sources -> 0
  ports -> 0
  cargos -> 0
  vessel_types -> 0
  routes -> 0
  health_checks -> 0
  individual_vessels -> 0
  commodity_market_data -> 0
  freight_data -> 0
  weather_observations -> 0
  port_congestion_observations -> 0
  ```

- No data accidentally seeded; all new tables 0 records.

---

## 14. Data Integrity Statement

No fake production data was created. No seed scripts containing fake vessels, IMO/MMSI, weather, congestion, market prices, or freight rates were added. No fictional ports, routes, or vessel records were inserted. No external live APIs were integrated. No AI/ML was introduced. No major frontend dashboard was built. The correct result after migration is empty tables, and APIs correctly return `{data:[], meta:{count:0}}` — which is better than invented realistic-looking but unverified production data.

---

## 15. Explicit Statement

**No production or synthetic domain records were seeded.** All five new domain tables contain 0 records. Existing domain tables remain 0 records. This is intentional and verified.

---

## 16. Known Design Decisions

- **Why IndividualVessel is separate from VesselType:** Class-level vs instance-level; class defines dwt/loa ranges, individual defines IMO/MMSI/flag/actual dimensions and optionally links to class via `vesselTypeId` (optional if unknown). Separate tables prevent conflation.
- **Why CommodityMarketData is separate from FreightData:** Market price (commodity value) and freight rate (transport cost) are different economic facts, different sources, different units, and must never be stored as same record/type. Separate models with `price` vs `freightRate`, `priceUnit` vs `rateUnit`.
- **Why observedAt is separate from createdAt:** Event time vs record time; historical data must never be presented as current; freshnessType distinguishes. Weather/Congestion make `observedAt` required.
- **Why MMSI is not @unique:** MMSI may be reassigned across vessels/operators and may appear in historical records with different source/time contexts. Making it permanently unique would create a false constraint; indexed but not unique, while IMO (more stable) is `@unique` where present.
- **Why routeId is optional in FreightData:** Freight may be recorded without a specific reference route (e.g., country-level), and reference route must never be misrepresented as an actual commercial voyage.
- **Why historical weather is separate from dynamic weather through freshness classification:** Same table stores both, distinguished by `freshnessType` (HISTORICAL vs DYNAMIC) and `observedAt`; historical is never labeled live.

---

*End of Batch 3A log. Awaiting approval for Batch 3B (APIs for new domains). FRONTEND REMAINS OPERATIONAL, NO LIVE FEEDS, NO ML.*


---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

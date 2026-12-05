# NAVIGATE AI — PHASE 2B BATCH 2 IMPLEMENTATION LOG

**Project:** NAVIGATE AI — SIH 2026 Problem Statement ID: 26006
**Batch:** PHASE 2B — BATCH 2: Database + Core Domain Foundation
**Date:** 2026-09-02

---

## 1. Objective

Move from placeholder Prisma HealthCheck schema to real core domain foundation while preserving the verified health endpoint and Docker stack. Implement reusable provenance architecture and extensible domain models, plus basic READ APIs returning empty data (not invented data).

---

## 2. Scope

- Database schema foundation (PostgreSQL + Prisma) with provenance support
- Core domain models: DataSource, Port, Cargo, VesselType, Route
- Prisma migration and verification
- Modular backend domain API structure (GET list + GET by id)
- Docker stack preservation and re-validation
- No Intelligence Engine, no ML, no live feeds, no external APIs, no synthetic data, no frontend dashboard

---

## 3. Files Created

- `backend/src/lib/prisma.ts` — singleton PrismaClient (globalThis cache, env-aware logging)
- `backend/src/utils/response.ts` — common envelope: `successEnvelope` (data + meta + provenance + confidence + limitations) and `notFoundEnvelope` per Phase 2A API Architecture
- `backend/src/modules/data-sources/dataSource.service.ts`
- `backend/src/modules/data-sources/dataSource.controller.ts`
- `backend/src/modules/data-sources/dataSource.routes.ts`
- `backend/src/modules/ports/port.service.ts`
- `backend/src/modules/ports/port.controller.ts`
- `backend/src/modules/ports/port.routes.ts`
- `backend/src/modules/cargo/cargo.service.ts`
- `backend/src/modules/cargo/cargo.controller.ts`
- `backend/src/modules/cargo/cargo.routes.ts`
- `backend/src/modules/vessel-types/vesselType.service.ts`
- `backend/src/modules/vessel-types/vesselType.controller.ts`
- `backend/src/modules/vessel-types/vesselType.routes.ts`
- `backend/src/modules/routes/route.service.ts`
- `backend/src/modules/routes/route.controller.ts`
- `backend/src/modules/routes/route.routes.ts`

---

## 4. Files Modified

- `backend/prisma/schema.prisma` — replaced placeholder HealthCheck-only schema with full core domain schema (see section 5)
- `backend/src/app.ts` — mounted 5 new domain routers under `/api/v1` while preserving `healthRouter`; kept CORS, json, 404, error handler
- `frontend/vite.config.ts` — added `VITE_PROXY_TARGET` env support (`process.env.VITE_PROXY_TARGET || 'http://localhost:3000'`) to fix Docker proxy ECONNREFUSED; defaults to localhost for host dev
- `docker-compose.yml` — added `VITE_PROXY_TARGET=http://backend:3000` to frontend service so Vite proxy inside container resolves to backend service
- `backend/src/modules/*/*.controller.ts` — fixed TS2345 `req.params.id` (string | string[]) to `as string` with `const id = req.params.id as string`

---

## 5. Prisma Schema Decisions

**Enums (separate dimensions, not one mega-enum — Phase 2A System Architecture PART 6):**

- `VerificationStatus`: `VERIFIED`, `NEEDS_OFFICIAL_VERIFICATION` — verification confidence
- `AccessType`: `OPEN_PUBLIC`, `FREE_WITH_REGISTRATION`, `LIMITED_ACCESS`, `PAID_LICENSED`, `RESTRICTED` — access classification
- `DataFreshnessType`: `STATIC`, `HISTORICAL`, `PERIODIC`, `DYNAMIC` — freshness (DYNAMIC is NOT FOR MVP)
- `CargoType`: `COKING_COAL`, `THERMAL_COAL`, `IRON_ORE`, `LIMESTONE`, `DOLOMITE`
- `PortScope`: `INDIAN_EAST_COAST`, `ORIGIN` — separates 7+7 ports
- `PortType`: `PORT`, `TERMINAL`, `BERTH`, `ANCHORAGE` — supports Port ≠ Terminal ≠ Berth
- `VesselClass`: 9 classes (Handysize through Newcastlemax)
- `RouteType`: `REFERENCE` (MVP) + `ESTIMATED_SAILING`, `ACTUAL_AIS` (future)

**Models:**

- `DataSource` — catalog of Phase 1 source research (name unique, organization, website, sourceType, accessType, verificationStatus). Reverse relations to all domains.
- `Port` — core identity: name, code unique, scope, portType, country, state, lat/lng, description. Per-element provenance: `dataSourceId` FK, `verificationStatus` (default NEEDS_OFFICIAL_VERIFICATION — all 14 ports IR-08), `accessType`, `freshnessType`, `observationDate`, `collectedAt`, `createdAt/updatedAt`. Indexed on scope/country/verificationStatus. Relations to Route as origin/destination.
- `Cargo` — single extensible table with discriminator `cargoType`, hsCode/hsChapter, imsbcGroup, description. Per-element provenance. Indexed on cargoType/hsCode/verificationStatus. Avoids 5 duplicate tables; Limestone (2521) ≠ Dolomite (2518) via hsCode/cargoType.
- `VesselType` — class-level only: vesselClass, dwtMin/Max, loaMin/Max, beam, draftMax, description. Per-element provenance. Vessel Type ≠ Individual Vessel enforced by separate future model.
- `Route` — structural foundation: optional originPortId/destinationPortId FK to Port, originCountry/destinationCountry strings, routeType (default REFERENCE), optional geographic/sailing distance + unit + methodology (remain null in Batch 2 — no invented distances), description, per-element provenance. Indexed on routeType/countries/verificationStatus.
- `HealthCheck` — retained from Batch 1 for backward compatibility (int autoincrement, status, createdAt).

All models use `cuid()` IDs, `DateTime @default(now())` / `@updatedAt`, `@@map` snake_case, and `@@index` for query fields. No speculative future tables.

**Provenance approach:** Per-element fields on each domain record + FK to `DataSource` (reusable catalog). This satisfies Phase 2A per-element provenance requirement without over-engineered polymorphic tables.

---

## 6. Domain Models Created

| Model | Table | Key Fields | Provenance Support |
|-------|-------|------------|--------------------|
| DataSource | data_sources | name, organization, website, sourceType, accessType, verificationStatus | self-contained |
| Port | ports | name, code, scope, portType, country, state, lat/lng | dataSourceId + verificationStatus + accessType + freshnessType + observationDate |
| Cargo | cargos | cargoType, name, hsCode/hsChapter, imsbcGroup | same per-element provenance |
| VesselType | vessel_types | vesselClass, dwtMin/Max, loaMin/Max | same |
| Route | routes | originPortId→Port, destinationPortId→Port, origin/destinationCountry, routeType, distances (nullable) | same |

---

## 7. API Endpoints Implemented

All under `/api/v1` (modular monolith, preserved health):

- `GET /api/v1/health` — existing, unchanged: `{status:"ok", service:"navigate-ai-backend", timestamp:ISO}`
- `GET /api/v1/data-sources` — list DataSources, envelope: `data:[]`, `meta:{domain:"data-source", count}`, `provenance:[]`, `confidence`, `limitations`
- `GET /api/v1/data-sources/:id` — 200 with single record or 404 `{error:{code:"NOT_FOUND", message:"DataSource not found", id, mvpBoundary}}`
- `GET /api/v1/ports` / `GET /api/v1/ports/:id` — same pattern, meta mvpBoundary: "MUST + selected NICE where VERIFIED; terminal/berth FUTURE; all 14 ports NEEDS_OFFICIAL_VERIFICATION"
- `GET /api/v1/cargo` / `GET /api/v1/cargo/:id` — mvpBoundary: "Limestone (2521) ≠ Dolomite (2518); ranges representative"
- `GET /api/v1/vessel-types` / `GET /api/v1/vessel-types/:id` — mvpBoundary: "Vessel Type ≠ Individual Vessel; no AIS"
- `GET /api/v1/routes` / `GET /api/v1/routes/:id` — mvpBoundary: "Reference routes only; Geographic ≠ Sailing; Reference ≠ Actual AIS; canal/strait never assumed"

Unknown routes: 404 `{error:{code:"NOT_FOUND", message:"Route not found"}}` via existing `notFoundHandler` (no stack traces). Invalid id: 404 (not 500). Empty DB correctly returns `data:[]`, `meta:{count:0}` — no invented data.

No POST/PUT/DELETE in Batch 2 (READ APIs preferred).

---

## 8. Migration Details

- Previous migration state: none (Batch 1 never migrated; only schema existed)
- New schema: `backend/prisma/schema.prisma` with 6 models + 8 enums
- Commands:

  ```
  npx prisma validate  -> valid
  npx prisma migrate dev --name init_core_domains
  ```

- Generated migration: `prisma/migrations/20260902101556_init_core_domains/migration.sql`
- Applied to `postgresql://navigate_user:navigate_password@localhost:5432/navigate_ai?schema=public` → `Your database is now in sync with your schema.`
- Followed by `npx prisma generate` → Prisma Client v6.19.3
- Verified tables via Prisma `$queryRawUnsafe("SELECT tablename FROM pg_tables WHERE schemaname='public'")` → `["_prisma_migrations","cargos","data_sources","health_checks","ports","routes","vessel_types"]`

No volume deletion; postgres volume `pgdata` preserved and reused.

---

## 9. Commands Actually Executed

```
npx prisma validate                                   -> valid
npx prisma migrate dev --name init_core_domains       -> 1 migration created & applied + generate
npx prisma generate                                   -> v6.19.3
npx tsc --noEmit                                      -> exit 0 (after controller id cast fix)
npx tsc                                               -> exit 0
frontend: npm run build                               -> 17 modules, 93ms
docker compose config                                 -> validated (3 services, network, volume, VITE_PROXY_TARGET)
docker compose up -d --build                          -> rebuilt backend+frontend, postgres healthy, frontend proxy fixed
curl http://localhost:3000/api/v1/health              -> {"status":"ok","service":"navigate-ai-backend",...}
curl http://localhost:3000/api/v1/data-sources        -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/ports               -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/cargo               -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/vessel-types        -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/routes              -> {"data":[],"meta":{"count":0}...}
curl http://localhost:3000/api/v1/ports/<invalid-id>  -> 404 {"error":{"code":"NOT_FOUND","message":"Port not found"}}
curl http://localhost:5173/api/v1/health (via frontend proxy) -> {"status":"ok",...}  (after fix)
docker ps                                              -> 3/3 Up (frontend 5173, backend 3000, postgres 5432 healthy)
```

---

## 10. Test Results

| # | Test | Result |
|---|------|--------|
| 1 | TypeScript compilation (`npx tsc --noEmit`, `npx tsc`) | PASS — exit 0 |
| 2 | Prisma validation (`npx prisma validate`) | PASS — valid |
| 3 | Prisma client generation (`npx prisma generate`) | PASS — v6.19.3 |
| 4 | Database migration (`npx prisma migrate dev`) | PASS — 1 migration applied, 7 tables created |
| 5 | Backend startup (`docker logs navigationai-backend-1`) | PASS — listening on 3000 [development] |
| 6 | Existing health endpoint (`GET /api/v1/health`) | PASS — 200 ok, service, ISO timestamp, no secrets |
| 7 | Core API list endpoints (5 groups) | PASS — 200, `data:[]`, `count:0`, correct mvpBoundary |
| 8 | Not-found behavior (`GET /:id` invalid, unknown route) | PASS — 404 JSON with code NOT_FOUND, no stack, correct id echo |
| 9 | Docker Compose status (`docker ps`, `docker compose ps`) | PASS — 3/3 Up, postgres (healthy) |
| 10 | Docker service logs (no crash loop) | PASS — no errors |
| 11 | Frontend build (`npm run build`) | PASS — 17 modules |
| 12 | Frontend-backend connectivity via proxy | PASS — `curl localhost:5173/api/v1/health` returns backend health after VITE_PROXY_TARGET fix |

---

## 11. Errors Encountered

- `npx prisma validate` without `DATABASE_URL` → `Environment variable not found: DATABASE_URL` — fixed by setting `$env:DATABASE_URL` for host runs; Docker uses compose env.
- `npx tsc` TS2345 `req.params.id` type `string | string[]` — fixed by casting `const id = req.params.id as string` in 5 controllers.
- `curl http://localhost:5173/api/v1/health` via frontend proxy → `ECONNREFUSED` — frontend Vite proxy was `http://localhost:3000` which inside container is self, not backend. Fixed by adding `VITE_PROXY_TARGET` support in `vite.config.ts` and setting `VITE_PROXY_TARGET=http://backend:3000` in `docker-compose.yml` for frontend service. Host dev outside Docker uses default `localhost:3000`.

No migration failures; no data invention; no external API errors.

---

## 12. Unresolved Issues

- No production data seeded — intentional; all tables empty, APIs return `[]` correctly.
- Full domain field coverage (e.g., cargo bulk density ranges, vessel DWT/LOA, port lat/lng) not yet exposed beyond core identity — Batch 2 foundation only; remaining Phase 1 fields deferred to later batches.
- Individual Vessel (IMO, MMSI, call sign, AIS) not implemented — Batch 2 covers VesselType only per batch scope; individual vessel is separate domain.
- Frontend dashboard not expanded — intentionally minimal; health status proxy verified but no domain browsing UI yet.
- No authentication, Intelligence Engine, ML, live feeds — deferred per directives.

---

## 13. Explicit Statement About Data Not Being Invented

No fictional ports, cargo values, vessel records, routes, or market data were created. No synthetic shipping data was seeded. All domain tables are empty by design. APIs correctly return:

```json
{
  "data": [],
  "meta": { "count": 0 }
}
```

which is explicitly stated in prompt as better than invented data. No external source was claimed verified unless supported by Phase 1 research. No `Mumbai Test Port`, `Sample Iron Ore`, or similar fabricated records exist. Provenance architecture is ready but no provenance records are fabric-inserted.

---

## 14. Final Status

**READY FOR HUMAN REVIEW — Batch 2 foundation complete and verified.**

All core domain APIs respond, empty data handled correctly, not-found works, Docker stack healthy, health endpoint preserved, Phase 1 and Phase 2A documents preserved (read-only).

---

*End of Batch 2 log. Awaiting approval for Batch 3.*

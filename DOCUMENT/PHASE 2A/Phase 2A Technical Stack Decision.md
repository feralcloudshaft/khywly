# NAVIGATE AI — PHASE 2A TECHNICAL STACK DECISION

**Project:** NAVIGATE AI (SIH 2026 Problem Statement ID: 26006)
**Phase:** PHASE 2A — System Architecture & Technical Planning
**Status:** Decisions only — no application code, no Docker files, no schemas

---

## Evaluation Principles

- **Phase 1 is the source of truth.** No stack choice may assume data access, APIs, licenses, or real-time feeds not documented as VERIFIED in Phase 1.
- **Existing project environment is documentation-only.** The repository contains 26 Phase 1 research/validation documents plus 4 correction reports and 3 audit files. No frontend, backend, or database code exists yet. Choices are greenfield but must suit SIH constraints: small team, short timeline, need for explainability, and future hand-off.
- **MVP suitability outweighs popularity.** Technologies are not selected because they are popular; they are selected because they fit MVP boundaries (static + historical + periodic, no dynamic), explainability, and small-team operability.
- **Every technology is marked CONFIRMED / PROVISIONAL / FUTURE.** CONFIRMED = used in MVP. PROVISIONAL = likely but reviewable before Phase 2B. FUTURE = considered but not used in MVP.

---

## 1. Frontend

**Technology:** React with Vite + TypeScript

**Purpose:** User interface for browsing domain data (10 domains) and displaying recommendations with provenance, confidence, and limitations.

**Why selected:**
- Component model matches domain-separated data services (one component group per domain).
- Strong TypeScript support enforces field-level contracts (cargo, vessel, port, route, freight, market, congestion, weather) and prevents silent field merging.
- Vite provides fast dev server and simple build without complex bundler configuration, suitable for SIH timeline.
- Large talent pool for hand-off, but selection is on MVP suitability, not popularity alone.
- No assumption of real-time dashboards; static/periodic data rendering is straightforward.

**Alternatives considered:** Next.js (SSR framework), Vue 3 + Vite, Angular

**Why alternatives were not selected now:**
- Next.js — SSR/SSG adds operational complexity and is unnecessary for decision-support views that are not SEO-driven and do not require server rendering in MVP. Deferred to FUTURE if server-rendered public pages are needed.
- Vue 3 — Viable, but TypeScript + ecosystem alignment with backend (also TypeScript, see below) favors React for code-sharing of DTO types. Revisit if team expertise favors Vue.
- Angular — Heavy framework overhead for MVP scope; not justified for small team and short timeline.

**MVP suitability:** CONFIRMED — Fits MVP browsing + recommendation display; fast iteration.

**Future scalability:** Component library can evolve; if SSR or public marketing pages are needed, migration path to Next.js exists without backend changes (API boundary is stable).

**Risks:** Frontend must not store secrets or perform scoring; discipline required to keep business logic in backend/Intelligence Engine.

**Status:** CONFIRMED

---

## 2. Backend

**Technology:** Node.js with Express + TypeScript (or NestJS on Express)

**Purpose:** Stateless API layer, request validation, orchestration of Data Services and Intelligence Engine, enforcement of MVP boundaries.

**Why selected:**
- TypeScript on both frontend and backend allows shared DTO and validation schemas, reducing field-mapping errors across 10 domains and 300+ fields.
- Express is minimal and explicit — no hidden conventions, suitable for transparent pipeline (INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION).
- Node.js suits I/O-bound decision support (database reads, no heavy compute in MVP). No ML training in MVP.
- Small-team friendly; quick to set up with clear middleware for validation, error handling, and provenance attachment.
- NestJS option noted as PROVISIONAL wrapper if module structure becomes large; not required for MVP but compatible.

**Alternatives considered:** Python (FastAPI / Django), Java (Spring Boot), Go

**Why alternatives were not selected now:**
- Python (FastAPI) — Strong for future ML, but MVP has no ML (Phase 2A System Architecture.md PART 5). Python backend would split language with frontend (React/TypeScript) and add context switching for small SIH team. FUTURE candidate when ML extension is activated (see ADR-006).
- Java (Spring Boot) — Robust but heavy for MVP scope and SIH timeline; build/tooling overhead not justified when data is static/historical and logic is rule+score.
- Go — Excellent for high-concurrency real-time, but MVP explicitly excludes real-time/dynamic data (Phase 1 PART 8 audit). No advantage for MVP; consider for FUTURE high-throughput ingestion if needed.

**MVP suitability:** CONFIRMED — Lightweight, validated, fits orchestration role.

**Future scalability:** If ML is introduced, Python microservice can be added behind the External Integration Boundary without replacing the Node.js API (polyglot future). NestJS can be adopted incrementally.

**Risks:** Must enforce strict input validation and not invent data to fill gaps; must not perform heavy compute that would block event loop (not an issue for MVP scoring).

**Status:** CONFIRMED (Express + TypeScript core; NestJS structure as PROVISIONAL if needed)

---

## 3. Database

**Technology:** PostgreSQL

**Purpose:** Single relational store for normalized domain data, provenance metadata (source, verification status, observation/import date, import batch), and audit trail.

**Why selected:**
- Relational model fits normalized Phase 1 field sets (distinct domains with well-defined fields, foreign keys for cargo↔port↔route, no need for schema-less).
- Strong support for constraints, enums (verification status, priority, MVP category), and JSONB for flexible provenance payloads without losing relational integrity.
- Proven, well-documented, available as single container for development (matches Deployment Architecture conceptual docker-compose).
- Fits MVP static/historical/periodic data volume (tens of thousands of rows, not millions of real-time events).

**Alternatives considered:** MySQL, MongoDB, SQLite

**Why alternatives were not selected now:**
- MySQL — Viable, but PostgreSQL has richer constraint/JSONB/enum support helpful for provenance architecture; no compelling advantage to switch.
- MongoDB — Schema-less not needed; Phase 1 field sets are well-defined and benefit from relational integrity and validation. Risk of silently accommodating field duplication (e.g., Limestone `moisture_related_considerations` duplicate) without schema enforcement.
- SQLite — Insufficient for concurrent backend + import layer and for future extension; suitable for local prototyping only.

**MVP suitability:** CONFIRMED — Fits MVP data volume and relational provenance needs.

**Future scalability:** Handles growth to larger historical datasets; if dynamic real-time data is later added, a separate time-series store can be introduced alongside (not as replacement) behind External Integration Boundary.

**Risks:** Requires careful schema design to enforce Port ≠ Terminal ≠ Berth hierarchy and to avoid merging cargo domains; schema must not be assumed to be dynamic-data-ready.

**Status:** CONFIRMED

---

## 4. ORM / Data Access

**Technology:** Prisma (TypeScript ORM)

**Purpose:** Type-safe database access, schema definition, and migrations for PostgreSQL.

**Why selected:**
- TypeScript-first with generated types that match frontend/backend DTOs, reducing field-mapping errors across 10 domains.
- Declarative schema models provenance labels as enums, enforcing VERIFIED / NEEDS OFFICIAL VERIFICATION / PAID etc. at the schema level.
- Migration tooling supports incremental domain addition without manual SQL drift.
- Suitable for small team; no heavy configuration.

**Alternatives considered:** TypeORM, Drizzle ORM, Knex.js (query builder), raw SQL

**Why alternatives were not selected now:**
- TypeORM — More magic/decorators, less transparent schema; Prisma's schema file is more auditable for review.
- Drizzle — Excellent but newer; Prisma has broader documentation for SIH hand-off.
- Knex/raw SQL — Requires manual type maintenance across 300+ fields; error-prone for MVP.

**MVP suitability:** CONFIRMED — Type safety and auditability for MVP field counts.

**Future scalability:** Prisma can coexist with raw SQL for complex analytical queries if needed; not a lock-in.

**Risks:** ORM must not hide missing data by silently defaulting; validation must happen in Data Import Layer before ORM save.

**Status:** CONFIRMED

---

## 5. API Documentation

**Technology:** OpenAPI 3.x (spec-first) + Swagger UI for development preview

**Purpose:** Contract for API groups (/api/v1/cargo, /vessels, /ports, /routes, /freight, /market, /congestion, /weather, /recommendations) and for common response structure (data + metadata + provenance + confidence + limitations).

**Why selected:**
- Spec-first forces explicit input/output boundaries, validation requirements, and confidence requirements per group before code exists (matches Phase 2A API Architecture.md).
- Swagger UI provides reviewable preview for human evaluation without implementation.
- Language-agnostic; frontend and backend can share the spec.

**Alternatives considered:** Postman collections only, API Blueprint, GraphQL SDL

**Why alternatives were not selected now:**
- Postman only — Not a formal spec; harder to validate completeness and to generate client types.
- GraphQL — Overkill for MVP where data is domain-separated and read-heavy with no complex client-driven joins; REST groups map directly to Data Services. FUTURE consideration if client needs flexible cross-domain queries.
- No docs — Unacceptable for SIH hand-off.

**MVP suitability:** CONFIRMED — Spec-first without implementation.

**Future scalability:** OpenAPI spec can generate server stubs or client SDKs later; GraphQL can be layered as a gateway if needed.

**Risks:** Spec must not invent endpoints beyond Phase 1 MVP boundaries; every endpoint must cite its Phase 1 field set and verification status.

**Status:** CONFIRMED (spec and Swagger UI preview only; no implementation)

---

## 6. Authentication

**Technology:** JWT (JSON Web Tokens) — conceptual boundary only, not implemented in MVP

**Purpose:** Define authentication/authorization boundary for future roles. MVP runs as single trusted user or simple dev token; production extends to roles.

**Why selected:**
- Stateless, fits containerized deployment (see Deployment Architecture).
- Allows role claims (viewer, analyst, admin, restricted) without session store — important for SAIL internal vs public separation.
- Well-understood; libraries exist for Node.js/Express without custom implementation.

**Alternatives considered:** Session cookies with server store, OAuth2/OIDC provider (Auth0, Keycloak), no auth

**Why alternatives were not selected now:**
- Session store — Adds stateful dependency not needed for MVP; complicates horizontal scaling conceptually.
- Full OAuth2/OIDC provider — Premature for MVP which is internal decision support, not public SaaS. Marked FUTURE for production.
- No auth — Unacceptable to document; boundary must be defined even if MVP uses placeholder.

**MVP suitability:** PROVISIONAL — Boundary defined, placeholder dev token only; real enforcement is FUTURE/production.

**Future scalability:** JWT with short expiry + refresh, or upgrade to OIDC provider, without changing API group contracts.

**Risks:** MVP must not store API keys in frontend, database passwords in source code, or secrets in Git (see Security Architecture). JWT secret must be via environment variable, not code.

**Status:** PROVISIONAL (boundary defined; enforcement is FUTURE)

---

## 7. Containerization

**Technology:** Docker + Docker Compose (conceptual — no Dockerfiles in Phase 2A)

**Purpose:** Define development environment parity, application containers (frontend, backend), database container, and environment variable boundary.

**Why selected:**
- Standard for SIH hand-off and for documenting service boundaries before implementation (Phase 2A Deployment Architecture.md explains why architecture before containerization).
- Docker Compose conceptually defines frontend/backend/database containers and the `.env` boundary without claiming cloud deployment is configured.
- Aligns with PostgreSQL + Node.js + React stack; each service maps to one container.

**Alternatives considered:** Podman, Kubernetes manifests, no containers (bare metal), cloud-specific deployment (Vercel, AWS)

**Why alternatives were not selected now:**
- Kubernetes — Overkill for MVP decision-support system; adds complexity without MVP benefit. FUTURE if scale demands it.
- Podman — Compatible alternative, but Docker is more widely documented for SIH hand-off; choice is not lock-in, architecture is container-agnostic.
- Cloud-specific — Violates "Do not claim cloud deployment is configured" (Phase 2A Deployment Architecture.md). MVP is conceptual, not deployed.

**MVP suitability:** CONFIRMED as conceptual architecture; implementation deferred to Phase 2B.

**Future scalability:** Compose for development, Kubernetes or managed DB for production — architecture allows either without changing application boundaries.

**Risks:** Must not create Dockerfiles or docker-compose.yml in Phase 2A (per MANDATORY DO NOT). Document boundary only.

**Status:** CONFIRMED (conceptual — no Dockerfiles, no compose file in Phase 2A)

---

## 8. Testing

**Technology:** Vitest (unit) + Supertest (API) + Playwright (e2e, FUTURE)

**Purpose:** Validate input validation, field-boundary enforcement, Intelligence Engine scoring, and provenance attachment without relying on external data.

**Why selected:**
- Vitest is Vite-native, fast, TypeScript-friendly, and shares config with React frontend.
- Supertest fits Express API testing for validation/error-response principles without running a full server.
- Lightweight enough for SIH timeline; tests can assert "no invented fields," "confidence badge present," and "representative range qualification present."

**Alternatives considered:** Jest, Mocha + Chai, Cypress

**Why alternatives were not selected now:**
- Jest — Viable but Vitest is faster with Vite and better TypeScript integration for this stack.
- Mocha — More configuration for same outcome.
- Cypress — Heavier for MVP; Playwright marked FUTURE for e2e, not MVP unit/API coverage.

**MVP suitability:** PROVISIONAL — Test strategy defined, sample test cases documented; actual test suites are not implementation in Phase 2A (per DO NOT create application code).

**Future scalability:** Add Playwright for frontend provenance/confidence rendering tests and contract tests against OpenAPI spec.

**Risks:** Tests must not mock away the distinction between VERIFIED and NEEDS OFFICIAL VERIFICATION; must assert that DYNAMIC data is excluded from MVP responses.

**Status:** PROVISIONAL (strategy defined; suites are FUTURE implementation)

---

## Summary Table

| Area | Selected Technology | Status | MVP Role |
|------|---------------------|--------|----------|
| Frontend | React + Vite + TypeScript | CONFIRMED | UI for 10 domains + recommendations |
| Backend | Node.js + Express + TypeScript (NestJS optional) | CONFIRMED | API orchestration + Intelligence Engine |
| Database | PostgreSQL | CONFIRMED | Relational store with provenance |
| ORM | Prisma | CONFIRMED | Type-safe data access |
| API Docs | OpenAPI 3.x + Swagger UI (spec only) | CONFIRMED | Contract for 9 API groups |
| Authentication | JWT (conceptual) | PROVISIONAL | Boundary defined, not enforced in MVP |
| Containerization | Docker + Compose (conceptual) | CONFIRMED | Dev environment boundary (no files in 2A) |
| Testing | Vitest + Supertest (Playwright future) | PROVISIONAL | Strategy defined, suites are FUTURE |

---

## Quality Checklist

- [x] Existing project environment inspected (documentation-only, no frontend/backend/database code).
- [x] Evaluated 2–3 options per area with explicit "why not selected now."
- [x] For every selected technology: Technology, Purpose, Why selected, Alternatives considered, Why alternatives not selected now, MVP suitability, Future scalability, Risks — all present.
- [x] Technologies not selected for popularity alone; MVP suitability and explainability prioritized.
- [x] Every technology marked CONFIRMED / PROVISIONAL / FUTURE.
- [x] No application code, Dockerfiles, docker-compose.yml, or schemas created.
- [x] No invented APIs, licenses, or real-time feeds assumed.

---

*Phase 2A Technical Stack Decision — Decisions only. Architecture before implementation.*


---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

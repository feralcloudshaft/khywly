# NAVIGATE AI — PHASE 2A ARCHITECTURE DECISION RECORD (ADR)

**Project:** NAVIGATE AI (SIH 2026 Problem Statement ID: 26006)
**Phase:** PHASE 2A — System Architecture & Technical Planning
**Status:** Decisions only — no implementation

---

## ADR-001: Overall Architecture Style

**Title:** Modular monolith with domain-separated services and a gated external integration boundary

**Status:** CONFIRMED

**Context:** Phase 1 produced 10 distinct data domains (5 cargo types + vessel type/individual vessel + 2 port sets + route + freight + market + congestion + weather), each with its own field set (22–35 fields), HS codes, verification statuses, and MVP boundaries (MUST + selected NICE where VERIFIED; FUTURE/PAID/DYNAMIC excluded). Cross-batch consistency audit requires no merging of cargo domains, no conflation of port/terminal/berth, and strict preservation of 25 critical distinctions. Team is small, timeline is SIH-bound, and hand-off requires auditability. No frontend/backend/database code exists yet.

**Decision:** Implement a **modular monolith** with a single Database, a single Backend/API, and 10 domain-separated Data Services plus one Intelligence Engine, behind a single Frontend. External integrations are behind a gated boundary that is documented but disconnected in MVP. Deployment is conceptual Docker Compose with three containers (frontend, backend, database) — no microservices, no event bus in MVP.

**Alternatives:**
- Microservices per domain (one deployable per cargo/port/route etc.)
- Serverless functions per API group
- Pure monolith with no service separation (all domain logic in one module)

**Consequences:**
- Positive: Domain separation preserves cargo/port/vessel distinctions and allows per-domain MVP boundary enforcement; single deployable reduces operational overhead for SIH; gated boundary prevents invented integrations.
- Negative: Scaling a single backend is coarser than per-service scaling (not needed for MVP static/historical volume).

**Risks:** Future dynamic data or ML may pressure service extraction; mitigated by keeping service interfaces explicit so a domain can be extracted to a separate deployable without changing API contracts.

**Review Trigger:** If a domain requires independent scaling, independent data store, or team ownership — revisit.

---

## ADR-002: Frontend Technology

**Title:** React with Vite + TypeScript for decision-support UI

**Status:** CONFIRMED

**Context:** Frontend must render 10 domain data views and recommendation results with provenance, confidence badges, and limitations. No existing frontend code. Must enforce field-level contracts across 300+ fields and prevent silent merging of cargo or port domains. Must suit small team and short SIH timeline.

**Decision:** React + Vite + TypeScript. Component model maps to domain-separated services; TypeScript enforces DTO contracts shared with backend.

**Alternatives:**
- Next.js (SSR framework) — adds SSR/SSG complexity unnecessary for decision support (not SEO-driven).
- Vue 3 + Vite — viable but splits TypeScript DTO sharing convention with backend.
- Angular — heavy framework overhead for MVP scope.

**Consequences:**
- Positive: Type-safe DTO sharing with backend; fast Vite dev server; auditable component-per-domain structure.
- Negative: No SSR in MVP (acceptable; deferred).

**Risks:** Business logic creep into frontend; mitigated by rule that frontend never scores and never stores secrets.

**Review Trigger:** If public SEO pages or server-rendered reports are required — consider Next.js migration (API boundary stable, so backend unaffected).

---

## ADR-003: Backend Technology

**Title:** Node.js with Express + TypeScript for API orchestration and Intelligence Engine

**Status:** CONFIRMED (core Express + TypeScript; NestJS structure PROVISIONAL)

**Context:** Backend must validate inputs, orchestrate 10 Data Services, execute Intelligence Engine pipeline (INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION), and enforce MVP boundaries. Workload is I/O-bound (DB reads, no ML training in MVP). Team is small; TypeScript on both sides reduces field-mapping errors.

**Decision:** Node.js + Express + TypeScript as the core. NestJS module structure noted as PROVISIONAL — adopt only if module count grows, otherwise keep minimal Express.

**Alternatives:**
- Python (FastAPI / Django) — strong for future ML but splits language with frontend and adds context switching for MVP with no ML.
- Java (Spring Boot) — robust but heavy for MVP I/O-bound scope and SIH timeline.
- Go — excellent for high-concurrency real-time, but MVP explicitly excludes real-time/dynamic data.

**Consequences:**
- Positive: Shared TypeScript DTOs with frontend; minimal Express keeps pipeline transparent; small-team friendly.
- Negative: No native ML ecosystem (handled via future Python microservice behind External Integration Boundary if ML is activated).

**Risks:** Heavy compute blocking event loop — not an issue for MVP scoring; future ML would be a separate service.

**Review Trigger:** If ML extension is approved (ADR-006) — add Python microservice alongside, do not replace Node.js API.

---

## ADR-004: Database Technology

**Title:** PostgreSQL as the single relational store with provenance metadata

**Status:** CONFIRMED

**Context:** Phase 1 field sets are well-defined (22–35 fields per document) with relational needs (cargo ↔ port ↔ route), provenance metadata (verification status, observation/import date, batch), and audit trail. Data volume is static/historical/periodic (tens of thousands of rows, not millions of real-time events). All cargo HS codes and port hierarchies require referential integrity.

**Decision:** Single PostgreSQL database. Relational tables per domain plus provenance and audit tables. Enums for verification status, priority, MVP category. JSONB for flexible provenance payload without losing integrity.

**Alternatives:**
- MySQL — less rich constraint/enum/JSONB support for provenance architecture.
- MongoDB — schema-less risks silently accommodating field duplication (e.g., Limestone `moisture_related_considerations` duplicate) without enforcement.
- SQLite — insufficient for concurrent backend + import layer.

**Consequences:**
- Positive: Enforces Port ≠ Terminal ≠ Berth hierarchy and prevents cargo domain merging; supports constraints and versioned provenance.
- Negative: No native time-series optimization (not needed for MVP; future dynamic data would use separate store alongside).

**Risks:** Schema must not be assumed dynamic-data-ready; dynamic tables are FUTURE and isolated with TTL if added.

**Review Trigger:** If dynamic real-time data with high write throughput is verified and licensed — consider adding a time-series store alongside PostgreSQL, not as replacement.

---

## ADR-005: API Architecture

**Title:** Resource-group REST with OpenAPI 3.x spec-first and common response envelope

**Status:** CONFIRMED (spec-first, no implementation in Phase 2A)

**Context:** 10 domains plus recommendations require clear contracts before implementation. MVP must enforce per-group input/output boundaries, validation, confidence, and error conditions. Frontend and backend need shared DTO types. Phase 1 field boundaries (MUST + selected NICE where VERIFIED) must be visible in contracts.

**Decision:** REST resource groups under `/api/v1` (cargo, vessels, ports, routes, freight, market, congestion, weather, recommendations). OpenAPI 3.x spec-first with Swagger UI preview. Common response envelope: data + metadata + provenance + confidence + limitations. Error principles: 400/404/422/500 with correlation ID and no secret leakage.

**Alternatives:**
- GraphQL — flexible cross-domain queries but overkill for MVP read-heavy, domain-separated access; FUTURE consideration.
- gRPC — unnecessary for browser-facing decision support.
- No formal spec (Postman collections only) — not auditable for SIH hand-off.

**Consequences:**
- Positive: Contracts enforce MVP boundaries before code; shared DTOs reduce field errors; error envelope prevents invented data on 422.
- Negative: Spec maintenance overhead — mitigated by spec-first workflow (spec is the source).

**Risks:** Spec must not invent endpoints beyond Phase 1 MVP boundaries; every endpoint cites Phase 1 field set and verification status.

**Review Trigger:** If client needs complex cross-domain joins with flexible field selection — consider GraphQL gateway in front of REST groups.

---

## ADR-006: Intelligence Engine Approach

**Title:** Transparent rule-based filtering + weighted scoring pipeline; no ML in MVP

**Status:** CONFIRMED

**Context:** Phase 1 establishes that `suitable_vessel_types` is a dynamic recommendation output, routing has no universal optimum, and many verification statuses are NEEDS OFFICIAL VERIFICATION. Users need ranked options with explanations, not guaranteed optimality. No ML model, training data, or backtesting methodology is documented as VERIFIED.

**Decision:** Intelligence Engine pipeline INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION. Rule-based hard constraints (IMSBC group, draft/LOA, stowage vs hold, HS scoping) plus weighted scoring on verified factors (historical freight, trade volume, port capability, reference route, market context). Scoring weights are configured, not learned, and exposed in metadata. Every recommendation carries explanation, provenance per factor, and limitations. Labels are "Recommended for review" / "Reference option" — never "Optimal" or "Guaranteed". ML is explicitly FUTURE with prerequisites.

**Alternatives:**
- ML-based ranking/prediction in MVP — no verified training data, no backtesting, violates "do not invent capabilities."
- Pure rule-based with no scoring — less useful for ranking; scoring adds value without ML.
- Third-party voyage optimizer — PAID/LICENSED and unverified for this context.

**Consequences:**
- Positive: Fully auditable, explainable, and consistent with Phase 1 distinctions; suitable for SIH review.
- Negative: Less automated than ML — acceptable for MVP; future ML can be added as an extension point without replacing the rule+score pipeline.

**Risks:** False confidence if scores are mistaken for guarantees; mitigated by mandatory explanation and "reference option" labeling.

**Review Trigger:** If ML is proposed — requires: verified historical dataset coverage, licensing clearance, feature provenance, backtesting methodology, and human review gate (see System Architecture PART 9).

---

## ADR-007: Data Provenance Strategy

**Title:** Every data element carries source, verification status, observation/import date, and limitations through to the UI

**Status:** CONFIRMED

**Context:** Phase 1 audit marks ~25–30 sources and all 14 port entities as NEEDS OFFICIAL VERIFICATION, with a mix of VERIFIED, LIMITED ACCESS, and PAID/LICENSED. Physical property ranges are representative demonstration ranges (e.g., coal bulk density 0.65–1.27 t/m³, iron ore 2.6–3.2 t/m³, limestone/dolomite CaO/MgO/SiO₂). Trade value vs market price, freight indicator vs fixture, and other critical distinctions must be preserved in presentation.

**Decision:** Provenance record per stored row (source_name, organization, official_website, verification_status, observation/import date, import batch, access_type). API attaches per-field provenance + per-recommendation provenance. Frontend renders per-element badges (VERIFIED green, NEEDS OFFICIAL VERIFICATION amber, etc.) and per-factor confidence. Derived values (derived average trade unit value) labeled as derived. Standard qualifications attached where ranges are representative.

**Alternatives:**
- Global dataset-level provenance only (no per-field) — hides mixed confidence within a recommendation.
- Numeric confidence score — implies guarantee not supported by Phase 1; contextual labels are more honest.

**Consequences:**
- Positive: Users see mixed confidence (e.g., VERIFIED route distance but NEEDS OFFICIAL VERIFICATION port draft) and can judge accordingly.
- Negative: More metadata per response — acceptable for decision support volume.

**Risks:** Provenance must be maintained through Data Import Layer, not added after; missing provenance → 422/insufficient data, not silent omission.

**Review Trigger:** If a new source or field is added — provenance record must be updated and verification status re-evaluated before exposure.

---

## ADR-008: Dynamic Data Boundary

**Title:** Dynamic data is excluded from MVP and isolated behind a gated boundary

**Status:** CONFIRMED

**Context:** Phase 1 Final Consolidated Audit.md PART 8 defines static/reference, historical, periodic, and dynamic for every domain and marks dynamic as NOT FOR MVP. Dynamic data includes live AIS positions, current berth availability, real-time congestion queues, spot fixture rates, live weather alerts. Presenting dynamic as static would mislead.

**Decision:** MVP serves static, historical, and periodic data only (where VERIFIED and accessible as OPEN/PUBLIC or FREE WITH REGISTRATION). Dynamic data is behind the External Integration Boundary, which is documented but disconnected in MVP. Any future dynamic integration requires the four verification gates (source, access, licensing, frequency) and a separate `dynamic_data` table with TTL/freshness — never mixed with static tables without provenance split. No dynamic data is automatically treated as MVP.

**Alternatives:**
- Include dynamic snapshots as MVP (e.g., scrape AIS or port queue) — violates Phase 1 boundaries, invents access, and risks stale-as-current misrepresentation.
- Ignore periodic vs dynamic distinction — conflates monthly DGCI&S tables with live feeds.

**Consequences:**
- Positive: Clear MVP scope, no false real-time claims, and safe future extension path.
- Negative: MVP recommendations are historical/reference-based, not live — communicated via limitations and 422 on insufficient verified data.

**Risks:** Pressure to add "live" demo data; mitigated by 422 + gap provenance instead of invented values.

**Review Trigger:** If a dynamic source passes all four verification gates and a data quality SLA is defined — activate isolated adapter with TTL and explicit live labeling.

---

## ADR-009: Docker Strategy

**Title:** Docker + Docker Compose as conceptual development boundary; no implementation files in Phase 2A

**Status:** CONFIRMED (conceptual)

**Context:** Deployment architecture must define development parity, application containers (frontend, backend, database), and environment variable boundaries before containerization locks them in. MANDATORY DO NOT rule prohibits creating Dockerfiles or docker-compose.yml in Phase 2A. Existing project has no containers yet.

**Decision:** Document the conceptual boundary: three containers (frontend React+Vite 5173, backend Node+Express 3000, database PostgreSQL 5432) under Docker Compose, with named volume `pgdata` and environment variables (`DATABASE_URL`, `JWT_SECRET`, `POSTGRES_*`, `VITE_API_BASE_URL`) via `.env` (gitignored). Show example compose YAML as documentation, not as a file. Do not claim cloud deployment is configured. See Deployment Architecture for the conceptual structure.

**Alternatives:**
- Kubernetes manifests in Phase 2A — overkill for MVP; FUTURE if scale demands it.
- Bare-metal without containers — no dev parity, harder hand-off.
- Cloud-specific deployment (Vercel, AWS) — violates "do not claim cloud deployment is configured."

**Consequences:**
- Positive: Boundaries are reviewable before implementation; secrets handling and external integration are planned, not guessed.
- Negative: No runnable containers yet — intentional; Phase 2B implements after review.

**Risks:** Creating files prematurely would violate Phase 2A scope and imply readiness not yet verified.

**Review Trigger:** After human review approval — create Dockerfiles and compose file in Phase 2B exactly as documented here.

---

## ADR-010: Authentication Strategy

**Title:** JWT conceptual boundary with role-based authorization; enforcement deferred to production

**Status:** PROVISIONAL

**Context:** System will eventually need Viewer / Analyst / Admin / Restricted roles (e.g., SAIL internal vs public, import capability, restricted mine-level data). MVP is internal decision support with no real user store, but the boundary must be defined so that Phase 2B does not bake in unauthenticated assumptions.

**Decision:** Define JWT (stateless, short-lived, with refresh) as the conceptual token, with roles Viewer → Analyst → Admin → Restricted. Backend middleware placeholders enforce per-group role checks (Viewer for reads, Analyst for import, Admin for config, Restricted isolated). MVP runs as single trusted user / placeholder dev token; real enforcement is FUTURE/production. OIDC provider is FUTURE if enterprise SSO is required. Secrets via environment variables, never in frontend/Git/image.

**Alternatives:**
- Session cookies with server store — stateful, complicates scaling.
- Full OIDC provider in MVP — premature for internal decision support.
- No auth boundary — unacceptable; would require retrofit.

**Consequences:**
- Positive: Role model supports future SAIL internal vs public separation without changing API contracts.
- Negative: MVP has placeholder enforcement only — must not be mistaken for production security.

**Risks:** Storing API keys in frontend, database passwords in source code, or secrets in Git — explicitly forbidden and handled via `.env` (see Security Architecture).

**Review Trigger:** Before any demo with multiple users or any exposure beyond trusted development — enforce JWT verification and role middleware.

---

*Phase 2A Architecture Decision Record — Decisions only. No implementation. Phase 1 research is the source of truth.*


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

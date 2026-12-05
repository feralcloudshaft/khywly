# NAVIGATE AI — PHASE 2A SECURITY ARCHITECTURE

**Project:** NAVIGATE AI (SIH 2026 Problem Statement ID: 26006)
**Phase:** PHASE 2A — System Architecture & Technical Planning
**Status:** Architecture only — no implementation, no real credentials

---

## Scope

This document defines security boundaries for the NAVIGATE AI decision-support system. It covers MVP security (what is enforced in the first conceptual deployment) and production security (what is required before any institutional hand-off). No authentication is implemented in Phase 2A; boundaries are defined for Phase 2B to enforce.

---

## 1. Authentication Boundary

| Aspect | MVP | Production |
|--------|-----|------------|
| **Concept** | Single trusted user or placeholder dev token. No real user accounts, no login flow. API accepts a dev-only bearer token for boundary testing. | JWT-based authentication (see Technical Stack Decision) with issuer, expiry, and signature verification. |
| **Token transport** | `Authorization: Bearer <dev-token>` header. No token in URL, no token in frontend localStorage for production use. | Short-lived JWT (e.g., 15 min) + refresh token via httpOnly cookie or secure store. |
| **What is NOT done** | No password storage, no OAuth provider, no social login in MVP. | — |
| **Future extension** | OIDC provider (Keycloak / Auth0 / institutional IdP) is FUTURE, not MVP. | OIDC integration if SAIL/enterprise SSO is required. |

**Rule:** Authentication is a backend responsibility only. Frontend never validates tokens beyond attaching the header.

---

## 2. Authorization Boundary

| Concept | Definition |
|---------|------------|
| **Viewer** | Read-only access to VERIFIED OPEN/PUBLIC domain data and recommendations. No import, no config change. |
| **Analyst** | Viewer + ability to trigger manual Data Import Layer (offline file upload) for assigned domains; can view provenance and confidence detail. |
| **Admin** | Analyst + ability to manage verification marks (VERIFIED → NEEDS OFFICIAL VERIFICATION overrides require audit note), manage scoring weights, and view audit logs. |
| **Restricted** | Access to RESTRICTED data (SAIL internal, mine-level) — isolated, audit-only, never exposed to Viewer/Analyst. No restricted data exists in MVP. |

**MVP:** All requests are treated as Analyst-equivalent for development; authorization checks are conceptual (middleware placeholders) but not enforced against a real user store. Production enforces role checks per API group (see API Architecture).

**Separation:** Restricted data is behind a separate data service and separate tables, never returned to non-Restricted roles. No role can escalate by client-side manipulation.

---

## 3. Role Concept (Conceptual)

```
Viewer (read)  →  Analyst (read + import)  →  Admin (read + import + config)  →  Restricted (isolated)
```

- Roles are claims in the JWT (`roles: ["viewer"]`) and enforced by backend middleware per route group.
- `/api/v1/cargo`, `/api/v1/vessels`, `/api/v1/ports`, `/api/v1/routes`, `/api/v1/freight`, `/api/v1/market`, `/api/v1/congestion`, `/api/v1/weather` — require Viewer+.
- `/api/v1/recommendations` — requires Viewer+; scoring explanation always returned.
- Import endpoints (future, e.g., `POST /api/v1/import/:domain`) — require Analyst+; not active in MVP beyond conceptual import.
- Admin config (future, e.g., scoring weights) — requires Admin; changes are audited.

No role grants access to PAID/LICENSED data beyond MVP boundary unless a license is procured; PAID data remains excluded regardless of role in MVP.

---

## 4. API Protection

| Control | MVP | Production |
|---------|-----|------------|
| **Input validation** | Backend validates every input per API Architecture (enums, required fields, HS chapter scoping, numeric units). Invalid → 400 with field/reason/expected, no stack trace. | Same, plus schema validation against OpenAPI spec (contract tests). |
| **Rate limiting (concept)** | Placeholder: conceptual rate limit per IP per minute for `/api/v1/recommendations` and import endpoints to prevent abuse. Not enforced in MVP but documented as required before any demo. | Enforced via reverse proxy or middleware (e.g., in-memory or Redis-backed limiter). Thresholds documented, not guessed. |
| **CORS** | Frontend origin only (e.g., `http://localhost:5173` in dev). No wildcard `*`. | Production origin allowlist; credentials not exposed to untrusted origins. |
| **Error handling** | Centralized error handler; 400/404/422/500 per API Architecture; correlation ID on every error; no secrets/stack in response. | Same, plus structured error codes for client handling. |

---

## 5. Input Validation

- **Validation location:** Backend only. Frontend may do formatting, but backend re-validates every field (trust boundary is the API).
- **What is validated:** Enums (`cargo_type`, `vessel_class`, `port_scope`, `freight_data_type`, `indicator_type`, `congestion_type`, `weather_data_type`), required fields, numeric ranges/units, HS chapter relevance, date/FY format, pagination bounds.
- **What is rejected:** Unknown `cargo_type`, HS 3201 for limestone / 3204 for dolomite, invalid IMO/MMSI format, unknown vessel class, unknown port, berth-level request beyond MVP granularity, request requiring dynamic/PAID/FUTURE data.
- **No silent correction:** Invalid input is not silently clamped or defaulted; it returns 400 with `field`, `reason`, and `expected`.

---

## 6. Rate Limiting Concept

- **Why:** Prevent abuse of scoring/recommendation and import paths; protect against accidental integration loops if External Integration Boundary is later activated.
- **Conceptual thresholds (to be tuned in Phase 2B):** Read groups (`/cargo`, `/vessels`, `/ports`, etc.) — higher limit (e.g., 60 req/min per IP). Write/import and recommendation — lower limit (e.g., 20 req/min per IP).
- **Response on limit:** `429 Too Many Requests` with `Retry-After` header. Not implemented in Phase 2A — documented as required before any production demo.
- **No rate limiting on validation/docs:** `GET /api/v1/docs` (Swagger UI) is not rate-limited for review.

---

## 7. Secrets Management

| Secret | Where It Lives | Where It Does NOT Live |
|--------|----------------|------------------------|
| `DATABASE_URL` (PostgreSQL) | `.env` (gitignored, host-supplied) → injected into backend and database containers via Docker Compose environment | Not in Git, not in frontend, not in Docker image, not in Swagger spec, not in logs |
| `JWT_SECRET` | `.env` → backend container only | Not in Git, not in frontend, not in image, not in client response |
| `POSTGRES_PASSWORD` | `.env` → database container | Not in Git, not in backend code defaults, not in docs |
| External API keys (future, if licensed — e.g., SCoTA, Argus, weather) | FUTURE: platform secret store → injected as env vars into isolated adapter | Not in frontend, not in Git, not in database, not in logs |
| `VITE_API_BASE_URL` | `.env` (public, not secret) — API base URL | Hard-coded URL in frontend code (must be env-specific) |

**Rules:**

- Do NOT store API keys in frontend.
- Do NOT store database passwords in source code.
- Do NOT store secrets in Git.
- `.env` is gitignored; `.env.example` (future) contains placeholder keys with no values, for documentation only.

---

## 8. Environment Variables

Defined in Deployment Architecture. Security-relevant handling:

- All secrets are environment variables, never defaults in code (`process.env.DATABASE_URL` must be required, not fallback to dev password).
- Frontend build arg `VITE_API_BASE_URL` is public — the only env var exposed to client bundle via `import.meta.env`.
- `NODE_ENV` controls behavior: `development` enables detailed logging with correlation IDs; `production` disables detailed error bodies (generic messages only).

---

## 9. Database Access Protection

- **Access path:** Only backend container connects to database via `DATABASE_URL` (Prisma). Frontend has no direct DB access, no `DATABASE_URL`.
- **Credentials:** Scoped to database container and backend container via `.env`; not in Git.
- **Network:** In Docker Compose concept, database port 5432 is mapped to host for development inspection only; in production concept, database is not publicly exposed — reachable only by backend.
- **Least privilege:** MVP uses one DB user (`navigate_user`) with read/write for its schema. Future Restricted data would use a separate schema/user with isolated privileges.
- **No raw SQL from client:** All queries go through Data Services + Prisma; no client-supplied SQL fragment is ever interpolated.

---

## 10. Logging Principles

| Principle | MVP | Production |
|-----------|-----|------------|
| **What is logged** | Request method, path, correlation ID, validation failures (field/reason), import batch results, recommendation scoring inputs (cargo/quantity/ports), error stage provenance | Same, plus auth events (login, role, token expiry) and audit events (config changes, verification overrides) |
| **What is NOT logged** | Secrets, passwords, JWT contents, API keys, full request bodies with sensitive data | Same; additionally, no PII beyond what is required for audit |
| **Correlation ID** | Generated per request, attached to every log line and every error response (`correlation_id`) | Same, propagated to DB audit trail |
| **Level** | `info` for requests, `warn` for validation/422, `error` for 500 | Configurable via `LOG_LEVEL` env var; production defaults to `warn`+ |
| **Retention** | Console + file (dev) | Centralized logging concept (retention, rotation, no secrets); not implemented in Phase 2A |

---

## 11. Error Exposure Prevention

- **Client responses** contain only: `error.code`, `error.message` (generic for 500), `error.field`/`expected` for 400, `gap_provenance` for 422, `correlation_id`. No stack traces, no file paths, no SQL, no secrets.
- **Server logs** contain the full error with correlation ID, stage, and provenance — never sent to client.
- **Frontend** renders user-friendly messages plus `correlation_id` for support reference, not technical details.
- **Example:** Database connection failure → client sees `500 Internal — correlation_id abc-123`, server logs `Prisma connection failed DATABASE_URL @ database:5432 — correlation_id abc-123`.

---

## 12. MVP Security vs Production Security

| Control | MVP (Phase 2A) | Production (Future) |
|---------|----------------|---------------------|
| **Authentication** | Conceptual JWT boundary, placeholder dev token | Enforced JWT with issuer/expiry, or OIDC provider |
| **Authorization** | Conceptual roles, middleware placeholders, all dev requests as Analyst | Enforced per-group role checks (Viewer/Analyst/Admin/Restricted) |
| **Rate limiting** | Concept documented, not enforced | Enforced (reverse proxy or middleware) |
| **Secrets** | Via `.env`, gitignored | Via platform secret store, injected, rotated |
| **Database exposure** | Port mapped to host for dev | Not publicly exposed; backend-only |
| **External integrations** | None — boundary gated and disconnected | Each integration gated by 4 verification checks + ADR |
| **Logging** | Console + file, correlation IDs | Centralized, retention, no secrets, audit events |
| **Restricted data** | None in MVP | Isolated adapter, separate schema/user, audit-only |

---

## Quality Checklist

- [x] Authentication boundary defined (MVP placeholder vs production JWT/OIDC).
- [x] Authorization boundary defined (Viewer → Analyst → Admin → Restricted) with per-group requirements.
- [x] Role concept described (claims, enforcement location).
- [x] API protection covered (input validation, rate limiting concept, CORS, error handling).
- [x] Input validation boundary stated (backend re-validates; no silent correction; HS misuse rejected).
- [x] Rate limiting concept documented with thresholds and 429 handling.
- [x] Secrets management table (DATABASE_URL, JWT_SECRET, etc.) with where it lives / does NOT live.
- [x] Do NOT store API keys in frontend, database passwords in source code, secrets in Git — explicitly stated with correct handling.
- [x] Environment variables security handling described (gitignored, required, VITE_API_BASE_URL public only).
- [x] Database access protection (backend-only, least privilege, network, no client SQL).
- [x] Logging principles (what is/is not logged, correlation ID, level, retention).
- [x] Error exposure prevention (client generic, server full, correlation ID).
- [x] MVP vs production security clearly separated.
- [x] No authentication implementation, no real credentials, no code.

---

*Phase 2A Security Architecture — Planning only. No implementation. Phase 1 research is the source of truth.*

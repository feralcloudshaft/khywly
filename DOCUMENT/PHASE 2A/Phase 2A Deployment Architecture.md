# NAVIGATE AI — PHASE 2A DEPLOYMENT ARCHITECTURE

**Project:** NAVIGATE AI (SIH 2026 Problem Statement ID: 26006)
**Phase:** PHASE 2A — System Architecture & Technical Planning
**Status:** Architecture only — no Dockerfiles, no docker-compose.yml, no cloud deployment

---

## Purpose

Define the conceptual deployment boundary for development, application containers, database container, Docker Compose boundary, environment variables, and development vs production — without creating any implementation files.

**Why architecture before containerization:** Containerization without architecture leads to guessed service boundaries, secret leakage, unverified external integration, and MVP scope creep. Phase 2A fixes the boundaries first (Frontend, Backend/API, Data Services, Intelligence Engine, Database, Data Import Layer, External Integration Boundary) so that later Dockerfiles and compose files implement a verified design rather than invent one.

---

## Proposed Conceptual Structure

```
project/                          # Repository root: C:\SIH\Navigation AI
├── frontend/                      # FUTURE — React + Vite + TypeScript (no code in Phase 2A)
│   ├── src/
│   └── package.json
├── backend/                       # FUTURE — Node.js + Express + TypeScript (no code in Phase 2A)
│   ├── src/
│   │   ├── api/                  # /api/v1 groups (cargo, vessels, ports, routes, etc.)
│   │   ├── services/             # Data Services per domain (10 domains)
│   │   ├── intelligence/         # Intelligence Engine pipeline
│   │   └── import/               # Data Import Layer
│   └── package.json
├── database/                      # FUTURE — Prisma schema + migrations (no schema in Phase 2A)
│   ├── schema.prisma
│   └── migrations/
├── DOCUMENT/                      # Phase 1 + Phase 2A documentation (exists)
│   ├── Coking Coal Data Research.md
│   ├── Thermal Coal Data Research.md
│   ├── Iron Ore Data Research.md
│   ├── Limestone Data Research.md
│   ├── Dolomite Data Research.md
│   ├── Vessel Type Data Research.md
│   ├── Individual Vessel Data Research.md
│   ├── Indian East Coast Port Data Research.md
│   ├── Origin Port Data Research.md
│   ├── Route Data Research.md
│   ├── Freight Rate Data Research.md
│   ├── Market Indicator Data Research.md
│   ├── Port Congestion and Performance Data Research.md
│   ├── Weather and Seasonality Data Research.md
│   ├── PHASE 2A/                # This phase's architecture documents
│   └── ...
├── docker-compose.yml             # FUTURE — not created in Phase 2A
├── .env.example                   # FUTURE — example only, no secrets (not created in Phase 2A)
├── .env                           # FUTURE — local only, gitignored (not created in Phase 2A)
├── .gitignore
└── LICENSE
```

**Status of structure in Phase 2A:**
- `DOCUMENT/` exists and contains 32 Phase 1 files plus 8 new Phase 2A files.
- `frontend/`, `backend/`, `database/`, `docker-compose.yml`, `.env.example` are **conceptual only** — described here, not created. The MANDATORY DO NOT rule prohibits creating Dockerfiles or docker-compose.yml in Phase 2A.

---

## Conceptual Container Diagram

```mermaid
flowchart TB
    subgraph Host["Host Machine (Development)"]
        subgraph Compose["Docker Compose Boundary (Conceptual)"]
            FE[frontend<br/>React + Vite<br/>Container<br/>Port 5173 dev / 80 prod]
            BE[backend<br/>Node.js + Express<br/>Container<br/>Port 3000]
            DB[(database<br/>PostgreSQL<br/>Container<br/>Port 5432)]
            FE -->|HTTP /api/v1| BE
            BE -->|Prisma / TCP 5432| DB
        end
        ENV[.env<br/>Environment Variables<br/>Gitignored, host-supplied]
        ENV -.->|DATABASE_URL<br/>JWT_SECRET<br/>API config| BE
        ENV -.->|DATABASE_URL| DB
    end
    User([User / Browser]) -->|HTTP| FE
    User -.->|Direct API review| BE

    DIL[Data Import Layer<br/>Runs inside backend container<br/>Offline manual import] -.-> DB

    EIB{{External Integration Boundary<br/>FUTURE — No outbound network<br/>from MVP containers}}

    style FE fill:#e3f2fd
    style BE fill:#fff3e0
    style DB fill:#e8f5e9
    style ENV fill:#fce4ec
    style EIB fill:#fff9c4,stroke-dasharray: 5 5
```

---

## Development Environment

| Aspect | Definition |
|--------|------------|
| **Host** | Developer machine with Docker Engine (or Podman) for container parity. No assumed cloud host. |
| **Frontend container (conceptual)** | React + Vite dev server (5173) in development; static build served in production concept. No secrets, no direct DB access. |
| **Backend container (conceptual)** | Node.js + Express API (3000) with Data Services and Intelligence Engine. Reads DATABASE_URL and JWT_SECRET from environment. Runs Data Import Layer offline (manual file upload, not auto-poll). |
| **Database container (conceptual)** | PostgreSQL (5432) with single database `navigate_ai`. Data persists in named volume (conceptual `pgdata`). No external network access required. |
| **Docker Compose boundary (conceptual)** | Conceptually defines three services (`frontend`, `backend`, `database`), their ports, volumes, and environment variable injection. No compose file is created in Phase 2A — the boundary is documented so that Phase 2B can implement it without guessing. |
| **Data import** | Human operator triggers import via backend endpoint or CLI inside backend container; no automatic scraping or external API polling in MVP. |
| **External network** | No outbound calls from MVP containers. External Integration Boundary is gated and disconnected (see System Architecture PART 7). |

---

## Application Containers (Conceptual)

### Frontend Container

- **Image (future):** `node:20-alpine` for build, `nginx:alpine` or static serve for prod — decided in Phase 2B, not now.
- **Responsibility:** Render 10 domain views + recommendations with provenance/confidence/limitations. No business logic.
- **Network:** Exposes 5173 (dev) / 80 (prod concept). Calls `backend:3000` for `/api/v1/*`.
- **No secrets:** No `DATABASE_URL`, no API keys, no JWT secrets in frontend container or build.

### Backend Container

- **Image (future):** `node:20-alpine` with built TypeScript.
- **Responsibility:** API groups, validation, Data Services, Intelligence Engine, Data Import Layer.
- **Network:** Exposes 3000. Connects to `database:5432` via `DATABASE_URL`.
- **Secrets:** Reads `DATABASE_URL` and `JWT_SECRET` from environment (see below). No secrets baked into image.

### Database Container

- **Image (future):** `postgres:16-alpine`.
- **Responsibility:** Relational store for normalized domain data + provenance + audit trail.
- **Network:** Exposes 5432 to backend only (not to public). In development, port-mapped to host for inspection with credentials from `.env`; in production concept, not publicly exposed.
- **Persistence:** Named volume `pgdata` (conceptual). Data survives container restart; no data in image.

---

## Docker Compose Boundary (Conceptual)

In Phase 2B, a conceptual `docker-compose.yml` would define:

```yaml
# CONCEPTUAL ONLY — NOT CREATED IN PHASE 2A
# Shown here as documentation of the boundary, not as an implementation file

# services:
#   database:
#     image: postgres:16-alpine
#     environment:
#       POSTGRES_DB: ${POSTGRES_DB}
#       POSTGRES_USER: ${POSTGRES_USER}
#       POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
#     volumes: [pgdata:/var/lib/postgresql/data]
#     ports: ["5432:5432"]  # dev only; not exposed publicly in prod concept
#
#   backend:
#     build: ./backend
#     environment:
#       DATABASE_URL: ${DATABASE_URL}
#       JWT_SECRET: ${JWT_SECRET}
#       NODE_ENV: ${NODE_ENV}
#     ports: ["3000:3000"]
#     depends_on: [database]
#
#   frontend:
#     build: ./frontend
#     environment:
#       VITE_API_BASE_URL: ${VITE_API_BASE_URL}
#     ports: ["5173:5173"]  # dev; 80 in prod concept
#     depends_on: [backend]
#
# volumes:
#   pgdata:
```

This is **not** a created file in Phase 2A. It is documentation of what Phase 2B will implement after this architecture is reviewed.

**Why not created now:**
- Architecture must be reviewed before containerization locks in service boundaries, secret handling, and external integration decisions.
- Creating Dockerfiles/compose now would violate the MANDATORY DO NOT rule and would imply implementation readiness that does not exist.
- Secrets (DATABASE_URL, JWT_SECRET, VITE_API_BASE_URL) must be defined as environment variables before any Dockerfile bakes them.

---

## Environment Variables (Conceptual)

| Variable | Used By | Source | Example (development) | Production Concept |
|----------|---------|--------|-----------------------|--------------------|
| `POSTGRES_DB` | database | `.env` (gitignored) | `navigate_ai` | Managed DB name, injected by platform |
| `POSTGRES_USER` | database | `.env` | `navigate_user` | Managed credentials, injected |
| `POSTGRES_PASSWORD` | database | `.env` | (random, not in repo) | Managed secret, injected |
| `DATABASE_URL` | backend, database (via Prisma) | `.env` | `postgresql://navigate_user:***@database:5432/navigate_ai` | Managed DATABASE_URL |
| `JWT_SECRET` | backend | `.env` | (random 32+ chars, not in repo) | Managed secret, rotated |
| `NODE_ENV` | backend, frontend build | `.env` / compose | `development` | `production` |
| `VITE_API_BASE_URL` | frontend | `.env` (build-time) | `http://localhost:3000` | `https://api.navigate-ai.example` (conceptual only) |

**Rules (see also Security Architecture):**
- No secrets in Git; no API keys in frontend; no database passwords in source code.
- `.env` is gitignored; `.env.example` (future) contains placeholder keys with no values, for documentation only.
- Frontend build arg `VITE_API_BASE_URL` is public (API base URL) — not a secret, but must be environment-specific, not hard-coded.

---

## Development vs Production (Conceptual)

| Aspect | Development | Production (Conceptual — Not Configured) |
|--------|-------------|------------------------------------------|
| **Purpose** | Local development and human review of Phase 2A architecture | Future SIH demo or institutional hand-off — not deployed in Phase 2A |
| **Containers** | Three containers via Docker Compose on developer host; ports mapped to host | Same three logical services; database may be managed service (e.g., platform PostgreSQL); frontend may be static hosting; no assumption of specific cloud provider |
| **Data** | Manual import of VERIFIED historical/periodic data; small dataset; no real-time feeds | Same MVP data; no dynamic feeds without verification gate; no automatic scaling assumed |
| **Secrets** | Local `.env` with dev values, gitignored | Managed secrets (platform secret store, injected as env vars); no secrets in image or repo |
| **Network** | Host ports 5173/3000/5432 mapped for inspection | Backend not publicly exposed except via API gateway/load balancer concept; database not publicly exposed at all; no cloud deployment is claimed as configured |
| **External integrations** | None — External Integration Boundary disconnected | None in MVP; any future integration requires the four verification gates and ADR review before activation |
| **Logging** | Console + file, correlation IDs | Centralized logging concept (retention, level, no secrets in logs); not implemented in Phase 2A |

**Do not claim cloud deployment is configured.** No cloud provider, region, domain, TLS, CI/CD pipeline, or production host is assumed. Production is a conceptual column for planning, not a deployed reality.

---

## Quality Checklist

- [x] Development environment defined (host, three conceptual containers, ports, data import path).
- [x] Application containers defined (frontend, backend, database) with conceptual images, responsibilities, and network; no secrets in frontend/image.
- [x] Database container defined (PostgreSQL, persistence via named volume, not publicly exposed in production concept).
- [x] Docker Compose boundary documented conceptually (service definitions, ports, volumes, env injection) without creating docker-compose.yml or Dockerfiles.
- [x] Environment variables listed (DATABASE_URL, JWT_SECRET, etc.) with used-by, source, dev vs prod.
- [x] Development vs production compared (purpose, containers, data, secrets, network, external integrations).
- [x] Conceptual structure `project/frontend/backend/database/DOCUMENT/docker-compose.yml/.env.example` described.
- [x] Explicitly stated why architecture must be defined before containerization.
- [x] Conceptual container diagram included (Mermaid).
- [x] No Dockerfiles, no docker-compose.yml, no cloud deployment claimed as configured.

---

*Phase 2A Deployment Architecture — Planning only. No implementation files. Phase 1 research is the source of truth.*


---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

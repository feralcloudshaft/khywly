> 🚀 **free trading signals — daily picks** — [start here](https://194-242-56-10.sslip.io/m/gh)

# NAVIGATE AI

**SIH 2026 — Problem Statement ID: 26006**

A maritime decision-support system for bulk cargo procurement and vessel chartering. It brings together cargo, vessel, port, route, freight, market, congestion, and weather research into transparent recommendations, complete with provenance, confidence, and stated limitations.

> Current implementation: **PHASE 2B — BATCH 1: Project Foundation**
>
> This batch establishes only the infrastructure foundation: frontend, backend, PostgreSQL, Prisma, Docker Compose, health-check, and basic connectivity. It does not include the Intelligence Engine, full data models, external integrations, authentication, or ML.

---

## Technology Stack

| Area | Technology | Status |
|------|------------|--------|
| Frontend | React + Vite + TypeScript | CONFIRMED |
| Backend | Node.js + Express + TypeScript | CONFIRMED |
| Database | PostgreSQL 16 | CONFIRMED |
| ORM | Prisma | CONFIRMED |
| API | REST `/api/v1` + OpenAPI 3.x spec (conceptual) | CONFIRMED |
| Containerization | Docker + Docker Compose | CONFIRMED (conceptual in Phase 2A, implemented in Phase 2B Batch 1) |
| Authentication | JWT (conceptual boundary, not enforced in MVP) | PROVISIONAL |
| Testing | Vitest + Supertest (Playwright future) | PROVISIONAL |

Details in `DOCUMENT/PHASE 2A/Phase 2A Technical Stack Decision.md`.

---

## Project Structure

```
Navigation AI/
├── DOCUMENT/
│   ├── Phase 1 research (Cargo, Vessel, Port, Route, Freight, Market, Congestion, Weather)
│   ├── Correction reports + audit documents
│   └── PHASE 2A/          # 8 architecture documents (Batch 1 foundation design)
├── frontend/              # React + Vite + TypeScript
├── backend/               # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── utils/
│   │   └── types/
│   ├── prisma/
│   └── Dockerfile
├── database/              # Infrastructure placeholder (no synthetic datasets)
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## Prerequisites

- Node.js 20+
- npm 10+
- Docker Desktop with Docker Engine running (verified: `docker --version`, `docker compose version`, `docker run hello-world`)

---

## Environment Setup

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Adjust values for local development if needed. Placeholder defaults:

   ```
   POSTGRES_DB=navigate_ai
   POSTGRES_USER=navigate_user
   POSTGRES_PASSWORD=navigate_password
   DATABASE_URL=postgresql://navigate_user:navigate_password@localhost:5432/navigate_ai?schema=public
   VITE_API_BASE_URL=http://localhost:3000
   ```

   For Docker Compose, `DATABASE_URL` host is `postgres` (service name).
   For local non-Docker dev, host is `localhost`.

   Also see `backend/.env.example` and `frontend/.env.example`.

---

## Local Development Commands

### Backend

```bash
cd backend
npm install
npm run dev        # ts-node-dev on http://localhost:3000
npm run build      # tsc → dist/
npm start          # node dist/server.js
```

**Health check:**

```bash
curl http://localhost:3000/api/v1/health
# {"status":"ok","service":"navigate-ai-backend","timestamp":"..."}
```

Unknown routes return controlled JSON 404:

```json
{"error":{"code":"NOT_FOUND","message":"Route not found"}}
```

### Frontend

```bash
cd frontend
npm install
npm run dev        # Vite on http://localhost:5173, proxies /api to http://localhost:3000
npm run build
```
Frontend displays **NAVIGATE AI** + **NAVIGATE AI MVP Foundation** and backend health status (Connected / Not Connected via `GET /api/v1/health`).

### Prisma

```bash
cd backend
npx prisma generate   # generates client from prisma/schema.prisma
```

Schema is placeholder in Batch 1 (`HealthCheck` model only, marked temporary).

---

## Docker Commands

```bash
# Validate compose file
docker compose config

# Build and run
docker compose up --build

# Run in background
docker compose up --build -d

# Logs
docker compose logs -f

# Stop
docker compose down

# Stop and remove volumes (fresh DB)
docker compose down -v
```

**Services:**

| Service | Development Port |
|---------|------------------|
| frontend | 5173 |
| backend | 3000 |
| postgres | 5432 |

---

## Health-Check Endpoint

```
GET /api/v1/health
```

Response:

```json
{
  "status": "ok",
  "service": "navigate-ai-backend",
  "timestamp": "2026-09-02T00:00:00.000Z"
}
```

No database passwords, env vars, or stack traces are exposed.

---

## Notes

- Phase 1 research is read-only and the source of truth.
- Batch 1 validates infrastructure only — no Intelligence Engine, no full schema, no external data integrations, no ML, no authentication, no real-time feeds.
- All 14 port entities and ~25-30 sources remain NEEDS OFFICIAL VERIFICATION until confirmed; frontend/backend handle this via confidence labels (see Phase 2A System Architecture PART 6).

---

**STOP CONDITION:** After Batch 1, wait for explicit approval before Batch 2 (database schema design, data pipelines, cargo/vessel/port/route APIs, Intelligence Engine, etc.).


---

### 📡 Daily signals

- free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
- [Get the picks →](https://194-242-56-10.sslip.io/m/gh)

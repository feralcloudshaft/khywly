# NAVIGATE AI — PHASE 2A DATA FLOW ARCHITECTURE

**Project:** NAVIGATE AI (SIH 2026 Problem Statement ID: 26006)
**Phase:** PHASE 2A — System Architecture & Technical Planning
**Status:** Architecture only — no implementation, no real-time feeds

---

## Overview

Data flows through a single gated pipeline. Every stage records provenance and confidence, and every stage enforces MVP boundaries (MUST HAVE + selected NICE TO HAVE where VERIFIED; FUTURE/PAID/DYNAMIC excluded).

```
SOURCE → ACQUISITION → VALIDATION → NORMALIZATION → PROVENANCE → STORAGE → INTELLIGENCE ENGINE → API → USER INTERFACE
```

---

## Overall Data Flow

```mermaid
flowchart LR
    SRC[(Sources<br/>Phase 1 Parts 2-4)]
    ACQ[ACQUISITION<br/>Manual Import + Future Boundary]
    VAL[VALIDATION]
    NORM[NORMALIZATION]
    PROV[PROVENANCE]
    STORE[(STORAGE<br/>PostgreSQL)]
    IE[Intelligence Engine<br/>INPUT→VALIDATION→FILTERING→SCORING→EXPLANATION→RECOMMENDATION]
    API[API<br/>/api/v1]
    UI[USER INTERFACE]

    SRC --> ACQ --> VAL --> NORM --> PROV --> STORE --> IE --> API --> UI

    style SRC fill:#fff9c4
    style ACQ fill:#fce4ec
    style VAL fill:#fff3e0
    style PROV fill:#e8f5e9
    style IE fill:#f3e5f5
    style API fill:#e3f2fd
```

---

## 1. Data Ingestion Flow

Manual/offline ingestion for MVP (no live scraping, no automatic polling).

```mermaid
flowchart TB
    A[Phase 1 Research<br/>Parts 2-4 Source Tables] --> B[Structured Export<br/>CSV / Excel derived from PDFs]
    B --> C[Data Import Layer<br/>Offline]
    C --> D{Validation<br/>Field set, types, units,<br/>HS code, verification status}
    D -->|Pass| E[Normalization<br/>Units, enums, history vs static split]
    D -->|Fail| F[Error Report<br/>Row-level rejection<br/>No silent overwrite]
    E --> G[Provenance Attachment<br/>Source, verification, observation/import date, batch]
    G --> H[(Database<br/>Domain tables + provenance)]
    F --> I[Human Review<br/>Correct export, re-import]

    style D fill:#fff3e0
    style F fill:#ffcdd2
    style H fill:#e8f5e9
```

**Rules:**
- Only fields defined in Phase 1 Part 1 and correction reports are accepted. No invented fields.
- Exports are derived from PDFs/Excel reports (e.g., Ministry of Coal production tables, DGCI&S downloadable tables), not scraped HTML.
- UN Comtrade (FREE WITH REGISTRATION, YES API) and DGCI&S (FREE WITH REGISTRATION, NO API) are treated as manual import sources in MVP; API boundary is FUTURE.

---

## 2. Manual Data Import Flow

Detailed view of the Data Import Layer path (MVP).

```mermaid
sequenceDiagram
    participant Human as Human Operator
    participant DIL as Data Import Layer
    participant VAL as Validation Service
    participant DB as Database

    Human->>DIL: Upload structured file<br/>(domain, file type, as-of date)
    DIL->>VAL: Parse + field-level checks<br/>(required MUST HAVE fields, types, ranges, HS relevance)
    VAL-->>DIL: Pass / Fail with row-level errors
    alt Pass
        DIL->>DIL: Normalize units<br/>(e.g., t/m³, m³/t, MT, kcal/kg) + split static/historical
        DIL->>DB: Store rows + provenance record<br/>(source, verification status, import batch)
        DB-->>DIL: Stored IDs
        DIL-->>Human: Import summary<br/>(rows stored, rows rejected, provenance)
    else Fail
        DIL-->>Human: Error report<br/>(row, field, reason, expected vs actual)
    end
```

**Notes:**
- Import is idempotent by (source + observation/import date + domain key); re-import of same batch is rejected or versioned, not silently overwritten.
- Historical vs static split is enforced here: trade quantities with FY dates go to historical tables; HS codes and IMSBC ranges go to reference tables.

---

## 3. External API Integration Boundary (FUTURE — Not in MVP)

Conceptual boundary; no active integrations in MVP.

```mermaid
flowchart TB
    EIB{{External Integration Boundary<br/>GATED — 4 verification checks}}
    SRC2[(Candidate External Source<br/>e.g., UN Comtrade API,<br/>TradeInt limited API,<br/>commercial weather/freight feed)]
    G1[1. Source verification<br/>Authoritative? Current? Directly supports claim?]
    G2[2. Access verification<br/>FREE / REGISTRATION / LIMITED / PAID / RESTRICTED?]
    G3[3. Licensing verification<br/>Reuse/commercial terms? Visibility ≠ permission?]
    G4[4. Frequency verification<br/>Static / Periodic / Dynamic? Lag?]

    SRC2 --> G1 --> G2 --> G3 --> G4 --> EIB --> DIL2[Data Import Layer<br/>Future Adapter<br/>Isolated, rate-limited, TTL]

    DIL2 -.->|Only if all gates PASS| DB2[(Database<br/>Separate dynamic tables<br/>with freshness/TTL)]

    style EIB fill:#fff9c4,stroke-dasharray: 5 5
    style DB2 fill:#fff3e0
```

**What is NOT invented in MVP:**
- DGCI&S has NO API (Phase 1: NO) — not assumed.
- IMSBC Code has NO API (reference tables only) — not assumed.
- No AIS, freight, or weather real-time feed is assumed integrated.
- No SCoTA, Argus, CEIC, S&P Global, Vale/Rio Tinto commercial feed is assumed licensed.
- No SAIL internal data access is assumed.

---

## 4. Data Validation Flow

Per-row and per-field validation before normalization.

```mermaid
flowchart TB
    ROW[Incoming Row] --> FS{Field Set<br/>Defined in Phase 1 Part 1<br/>+ correction reports?}
    FS -->|No| REJECT1[Reject: Unknown field<br/>Not in cargo 25-30 / batch 35]
    FS -->|Yes| TYPE{Type / Unit<br/>Valid?}
    TYPE -->|No| REJECT2[Reject: Type/unit mismatch<br/>e.g., stowage factor not m³/t]
    TYPE -->|Yes| RANGE{Range / Enum<br/>Plausible?}
    RANGE -->|No| REJECT3[Reject: Out-of-range<br/>Flag for human review<br/>Do not silently clamp]
    RANGE -->|Yes| HS{HS Relevance<br/>Where applicable}
    HS -->|Invalid| REJECT4[Reject: HS chapter misuse<br/>e.g., 3201 for limestone]
    HS -->|Valid / N/A| PASS[Pass to Normalization]
    PASS --> WARN{Representative Range?}
    WARN -->|Yes| QUAL[Attach qualification<br/>"Representative demonstration range<br/>— not shipment-specific"]
    QUAL --> OUT[Validated Row]

    style REJECT1 fill:#ffcdd2
    style REJECT2 fill:#ffcdd2
    style REJECT3 fill:#ffcdd2
    style REJECT4 fill:#ffcdd2
    style OUT fill:#e8f5e9
```

Validation failures produce a row-level error report; no partial row is stored without provenance warning.

---

## 5. Data Provenance Flow

Every stored row carries provenance. Provenance flows to API and UI.

```mermaid
flowchart LR
    STORE[(Storage<br/>Data + Provenance Record)]
    PROV_REC[Provenance Record<br/>source_name<br/>organization<br/>official_website<br/>verification_status<br/>observation_date / import_date<br/>import_batch<br/>HS code / field mapping]
    API2[API<br/>Attaches per-field provenance<br/>+ per-recommendation provenance]
    UI2[UI<br/>Renders per-element badges<br/>and limitations]

    STORE --> PROV_REC --> API2 --> UI2

    style PROV_REC fill:#e8f5e9
    style API2 fill:#e3f2fd
```

**Provenance record includes:**
- `source_name`, `organization`, `official_website` (from Phase 1 Parts 2–4).
- `verification_status`: VERIFIED / NEEDS OFFICIAL VERIFICATION (from Phase 1 audit).
- `observation_date` or `import_date` + `import_batch` identifier.
- `access_type` (OPEN/PUBLIC, FREE WITH REGISTRATION, LIMITED ACCESS, PAID/LICENSED) for confidence rendering.

No data is presented without provenance. Derived values (derived average trade unit value = trade_value / trade_quantity) carry provenance of their inputs and are labeled as derived, not as spot price.

---

## 6. Recommendation Flow (through Intelligence Engine)

Rule-based + scoring, transparent, no ML in MVP.

```mermaid
flowchart TB
    INPUT[INPUT<br/>Cargo, quantity, origin country/area,<br/>destination port preference, vessel preference, FY window]
    VAL2[VALIDATION<br/>Required fields, HS/grade availability,<br/>missing-field completeness note]
    FILT[FILTERING<br/>Rule-based hard constraints<br/>IMSBC group, draft/LOA, stowage vs hold, HS scoping]
    SCORE[SCORING<br/>Weighted factors<br/>Historical freight, trade volume,<br/>port capability, reference route, market context]
    EXPL[EXPLANATION<br/>Contributing factors, sources,<br/>verification status, missing data handling, limitations]
    REC[RECOMMENDATION<br/>Ranked candidates<br/>Scores 0-100 + explanations<br/>Labels: Recommended for review / Reference option]

    INPUT --> VAL2 --> FILT --> SCORE --> EXPL --> REC

    DB2[(Database<br/>MUST + selected NICE<br/>where VERIFIED)] --> VAL2
    DB2 --> FILT
    DB2 --> SCORE

    style INPUT fill:#e3f2fd
    style VAL2 fill:#fff3e0
    style FILT fill:#fce4ec
    style SCORE fill:#f3e5f5
    style EXPL fill:#e8f5e9
    style REC fill:#fff9c4
```

**Notes from Phase 1 critical distinctions:**
- `suitable_vessel_types` is a dynamic recommendation output, not a static field; filtering uses quantity + port constraints, not a fixed cargo→vessel map.
- Route output is reference route / decision support; no guaranteed optimal route (Route Research rule).
- Vessel Type ≠ Individual Vessel: scoring distinguishes class suitability from specific hull availability (which is dynamic and not in MVP).
- Port filtering respects Port ≠ Terminal ≠ Berth and does not assume one universal draft/berth value.

---

## 7. Error Handling Flow

Centralized, no secret leakage, no invented data on error.

```mermaid
flowchart TB
    ERR[Error at any stage<br/>Validation fail, missing data,<br/>source unavailable, scoring failure]
    CLASS{Classify}
    CLASS -->|Client Input| E400[400 Bad Request<br/>Field, reason, expected format<br/>No stack trace]
    CLASS -->|Missing Verified Data| E422[422 Unprocessable<br/>Insufficient verified data<br/>Provenance of gap + suggestion<br/>e.g., needs official verification]
    CLASS -->|Not Found| E404[404 Not Found<br/>Domain / entity / field not in MVP boundary<br/>Include MVP boundary note]
    CLASS -->|Server / Import| E500[500 Internal<br/>Log with correlation ID<br/>Generic message to client<br/>No secrets in response]
    E400 --> LOG1[Log + correlation ID]
    E422 --> LOG1
    E404 --> LOG1
    E500 --> LOG1
    LOG1 --> RESP[API Response<br/>data: null or partial<br/>metadata + provenance + limitations<br/>Every error carries confidence context]

    style E400 fill:#fff3e0
    style E422 fill:#fce4ec
    style E404 fill:#e3f2fd
    style E500 fill:#ffcdd2
```

**Principles:**
- Errors never invent data to fill a gap; insufficient verified data returns 422 with provenance of the gap.
- No stack traces, secrets, or database details in client responses (see Security Architecture).
- All errors are logged with correlation ID and provenance of the failing stage.

---

## Data Type Separation (Static / Historical / Periodic / Dynamic)

| Type | Definition (from Phase 1) | Examples | Storage | MVP? | Flow Treatment |
|------|---------------------------|----------|---------|------|----------------|
| **STATIC / REFERENCE** | Stable definitions, codes, physical property ranges, type characteristics, geographic coordinates | HS 2521 (limestone), HS 2518 (dolomite), HS 2601 (iron ore), HS 2701 (coal), IMSBC Group B, vessel type class definitions (Handysize 15k–35k DWT typical), port identity/coordinates (where verified), climate normals | Reference tables; versioned | YES | Ingested once, updated only on revision (e.g., IMSBC update 2024); served with book icon + version |
| **HISTORICAL** | Time-stamped past records | DGCI&S import quantities by country/HS, UN Comtrade yearly trade 1962–present, Ministry of Coal annual production, historical waiting/turnaround, historical weather observations | Historical tables keyed by observation_date/FY | YES | Ingested per period batch; served with calendar icon + period label; never presented as current |
| **PERIODIC** | Reports updated at known cadence | DGCI&S monthly tables, Ministry of Coal annual + monthly, Coal Controller port-wise import 2017–2025, IndexBox/Argus market reports (where accessed manually) | Same as historical but with frequency metadata | YES (where VERIFIED and accessible) | Ingested per frequency; freshness label shown (e.g., "Updated monthly, lag 1–2 months") |
| **DYNAMIC** | Real-time or near-real-time changing state | Live AIS vessel position, current berth availability, real-time congestion queues, spot fixture rates, live weather alerts, current market assessments | Separate `dynamic_data` tables with TTL/freshness — **NOT in MVP** | NO — FUTURE only | Blocked at External Integration Boundary in MVP; if added in future, isolated adapter with TTL and explicit "live" labeling |

**Critical rule:** No dynamic data is automatically treated as MVP. A field that is dynamic in reality (e.g., berth availability) is excluded from MVP even if a static snapshot exists; the static snapshot is historical, not current.

---

## Quality Checklist

- [x] Overall pipeline SOURCE → ACQUISITION → VALIDATION → NORMALIZATION → PROVENANCE → STORAGE → INTELLIGENCE ENGINE → API → UI defined with Mermaid diagram.
- [x] Seven flows defined: ingestion, manual import, external API boundary, validation, provenance, recommendation, error handling — each with Mermaid diagram.
- [x] No live scraping or automatic polling in MVP; UN Comtrade API and DGCI&S treated as manual import (NO API / NO invented access).
- [x] No fabricated sources, APIs, or licenses; every source cites Phase 1 verification status.
- [x] Static / Historical / Periodic / Dynamic clearly distinguished with table, examples, storage, and MVP inclusion per Phase 1 audit (PART 8).
- [x] Dynamic data explicitly marked NOT FOR MVP; future handling behind gated boundary with TTL.
- [x] Provenance attached to every row and surfaced through API to UI; derived values labeled as derived.
- [x] Intelligence Engine flow preserves critical distinctions (Vessel Type ≠ Individual, Port ≠ Terminal ≠ Berth, Geographic ≠ Sailing, Freight Rate ≠ Commodity Price).
- [x] Error handling does not invent data; returns 400/422/404/500 with correlation ID and confidence context; no secrets leaked.

---

*Phase 2A Data Flow Architecture — Planning only. Phase 1 research is the source of truth.*


---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

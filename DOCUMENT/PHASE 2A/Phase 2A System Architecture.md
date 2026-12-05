# NAVIGATE AI — PHASE 2A SYSTEM ARCHITECTURE

**Project:** NAVIGATE AI (SIH 2026 Problem Statement ID: 26006)
**Phase:** PHASE 2A — System Architecture & Technical Planning
**Status:** Architecture and planning only — no implementation

---

## PART 1 — SYSTEM PURPOSE

### What NAVIGATE AI Is

NAVIGATE AI is a **maritime decision-support system** for bulk cargo procurement and vessel chartering. It assists users (e.g., SAIL logistics/planning teams) in evaluating options across cargo, vessel, port, route, freight, market, congestion, and weather domains. It consolidates Phase 1 research findings into a single navigational aid for planning, comparison, and risk awareness.

### What NAVIGATE AI Is NOT

The system must NOT claim:

- **Guaranteed optimal routes.** Route Data Research (DOCUMENT/Route Data Research.md:38-72) establishes there is no single universally correct route between two ports. Routing depends on vessel characteristics, draft, cargo, canal restrictions, weather, security, and charter terms. Outputs are reference routes or decision support, not optimal guarantees.
- **Guaranteed vessel availability.** Individual Vessel Data distinguishes vessel type (class characteristics) from individual vessel (specific hull with IMO, flag, operational status). Availability is dynamic and requires verified real-time data not in MVP scope.
- **Guaranteed freight rates.** Freight Rate Research (Phase 1 Final Consolidated Audit.md PART 6) establishes freight rate ≠ commodity price, freight indicator ≠ actual fixture rate, and USD/day ≠ USD/tonne without methodology. MVP uses historical indices and definitions, not live fixtures.
- **Real-time intelligence unless verified.** Weather, congestion, port berth availability, and market indicators have dynamic variants explicitly marked NOT FOR MVP (Phase 1 Final Consolidated Audit.md PART 8). MVP uses static, historical, and periodic data only.
- **Predictions without appropriate data.** No ML model, forecast API, or predictive guarantee is claimed in MVP. The Intelligence Engine uses rule-based scoring with transparent provenance and limitations.

### What NAVIGATE AI Provides

For every recommendation or data view, the system provides:

- **Recommendations** — Ranked or filtered options (e.g., vessel type suitability, origin port candidates, reference route options) with transparent scoring.
- **Supporting factors** — Which inputs contributed to the result (cargo stowage factor, port draft constraint, historical freight trend).
- **Data provenance** — Source name, organization, verification status (VERIFIED / NEEDS OFFICIAL VERIFICATION), and retrieval/observation date.
- **Data completeness** — Which fields were available, which were missing or used as representative ranges, and how missing data was handled.
- **Limitations** — Explicit statements drawn from Phase 1 research (e.g., physical property ranges are representative demonstration ranges, HS sub-heading requires country-specific validation, all Indian East Coast ports marked NEEDS OFFICIAL VERIFICATION).
- **Confidence context** — Confidence is not a numeric guarantee; it is a contextual label derived from verification status, completeness, and freshness (see PART 6).

---

## PART 2 — HIGH-LEVEL ARCHITECTURE

### Components

1.  **Frontend** — User interface for data browsing, filtering, and recommendation display. No business logic or secret storage.
2.  **Backend / API** — Stateless request handling, validation, orchestration of data services and intelligence engine. Single API boundary for frontend.
3.  **Data Services** — Domain-specific services that read normalized data from the database and expose it to the backend. One service per data domain; no cross-domain data merging inside a service.
4.  **Intelligence Engine** — Transparent pipeline (INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION). Rule-based and scoring-based; no ML in MVP.
5.  **Database** — Single relational store for normalized Phase 1 data, provenance metadata, and audit trails. No external writes from frontend.
6.  **Data Import Layer** — Offline/manual import path for Phase 1 data (CSV/Excel/PDF-derived structured files). Validates, normalizes, records provenance before storage.
7.  **External Integration Boundary** — Explicit boundary for future external APIs/feeds. No integration is active in MVP; every future integration requires verification gates (see PART 7).

### Diagram

```mermaid
flowchart TB
    User([User]) --> FE[Frontend]
    FE --> API[Backend / API<br/>/api/v1]

    API --> DS_Cargo[Data Service: Cargo]
    API --> DS_Vessel[Data Service: Vessel Type<br/>+ Individual Vessel]
    API --> DS_PortIEC[Data Service: Indian East Coast Ports]
    API --> DS_PortOrigin[Data Service: Origin Ports]
    API --> DS_Route[Data Service: Routes]
    API --> DS_Freight[Data Service: Freight]
    API --> DS_Market[Data Service: Market Indicators]
    API --> DS_Congestion[Data Service: Port Congestion]
    API --> DS_Weather[Data Service: Weather & Seasonality]
    API --> IE[Intelligence Engine<br/>INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION]

    DS_Cargo --> DB[(Database)]
    DS_Vessel --> DB
    DS_PortIEC --> DB
    DS_PortOrigin --> DB
    DS_Route --> DB
    DS_Freight --> DB
    DS_Market --> DB
    DS_Congestion --> DB
    DS_Weather --> DB
    IE --> DB

    DIL[Data Import Layer<br/>Manual / Offline] --> DB
    EIB{{External Integration Boundary<br/>FUTURE — No active integrations in MVP}} -.-> API
    EIB -.-> DIL

    style FE fill:#e3f2fd
    style API fill:#fff3e0
    style IE fill:#f3e5f5
    style DB fill:#e8f5e9
    style DIL fill:#fce4ec
    style EIB fill:#fff9c4,stroke-dasharray: 5 5
```

---

## PART 3 — COMPONENT RESPONSIBILITIES

| Component | Responsibilities | Non-Responsibilities (handled elsewhere) |
|-----------|----------------|----------------------------------------|
| **Frontend** | Render data views and recommendation results; collect user filters/inputs; display provenance, confidence, limitations, and explanations; handle client-side input formatting | No direct database access; no business scoring; no secret/API key storage; no data ingestion |
| **Backend / API** | Authenticate/authorize requests (conceptual); validate inputs; orchestrate data services and Intelligence Engine; enforce MVP boundaries; format responses with data + metadata + provenance + confidence + limitations; centralized error handling and logging | No direct SQL from frontend; no domain-specific data transformation (delegated to Data Services); no ML training |
| **Data Services** | One service per domain (see PART 4). Each service owns read logic for its domain, enforces field-level MVP boundaries, attaches provenance/confidence metadata, and guarantees no invented fields | No cross-domain joins inside a service; cross-domain assembly is done by Backend/API or Intelligence Engine |
| **Intelligence Engine** | Execute transparent pipeline: INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION. Owns rule-based logic and weighted scoring; produces explanation alongside every recommendation | No hidden ML; no guaranteed optimality; no real-time data consumption in MVP |
| **Database** | Store normalized domain data, provenance records (source, verification status, observation date, import batch), and audit metadata. Enforce referential integrity | No business logic; no external network calls |
| **Data Import Layer** | Parse manual import files (structured exports derived from PDFs/Excels), validate against Phase 1 field definitions, normalize units, record provenance, reject invalid rows with error report | No live scraping; no automatic external API polling in MVP; no silent overwrites |
| **External Integration Boundary** | Define the gated path for any future external data. Every proposed integration must pass source, access, licensing, and frequency verification before implementation. In MVP this boundary is documented but not implemented | No active integrations in MVP; no assumed free/API access |

Responsibilities are non-overlapping by design. Data Services never score. Intelligence Engine never stores. Frontend never imports. Database never calls external APIs.

---

## PART 4 — DATA DOMAIN ARCHITECTURE

Ten separate domains, each with its own service, tables, and MVP field boundary. Domains must NOT be merged.

| Domain | Source Research | Field Counts (Part 1 / MVP) | MVP Scope | Key Critical Distinction |
|--------|----------------|-----------------------------|-----------|--------------------------|
| **Cargo — Coking Coal** | DOCUMENT/Coking Coal Data Research.md | 28 fields (10H+11M+7L; 9 MUST/10 NICE/9 FUTURE) | MUST + selected NICE where VERIFIED. Bulk density 0.65–1.27 t/m³, stowage 0.79–1.53 m³/t as representative ranges. | HS 2701 — coking vs thermal requires sub-heading + grade/GCV distinction |
| **Cargo — Thermal Coal** | DOCUMENT/Thermal Coal Data Research.md (corrected 20→25) | 25 fields (12H+12M+1L; 9 MUST/13 NICE/3 FUTURE) | MUST + selected NICE. Trade value = derived average trade unit value, not spot price. | Same HS 2701 — thermal vs coking not separable by HS 2701 alone |
| **Cargo — Iron Ore** | DOCUMENT/Iron Ore Data Research.md (corrected 27 fields) | 27 fields (10H+15M+2L; 10 MUST/8 NICE/9 FUTURE) | MUST + selected NICE. Fe%, bulk density 2.6–3.2 t/m³, stowage 0.6–1.0 m³/t as representative ranges. Group A/B requires FMP testing. | HS 2601 — multiple product forms (lump/fines/pellets) inside one chapter |
| **Cargo — Limestone** | DOCUMENT/Limestone Data Research.md | 30 fields (13H+11M+6L; 9 MUST/11 NICE/10 FUTURE) | MUST + selected NICE. HS 2521 (not 3201). Physical ranges illustrative only. | Limestone (CaCO₃) ≠ Dolomite (CaMg(CO₃)₂). HS 2521 ≠ 2518 |
| **Cargo — Dolomite** | DOCUMENT/Dolomite Data Research.md | 28 fields (10H+11M+7L; 9 MUST/10 NICE/9 FUTURE) | MUST + selected NICE. HS 2518 (not 3204). Ranges qualified. | Dolomite ≠ Limestone; HS 2518 ≠ 2521 |
| **Vessel Type** | DOCUMENT/Vessel Type Data Research.md | 28 fields (10H+11M+7L; 10 MUST/11 NICE/7 FUTURE) | Type-level characteristics (Handysize through Newcastlemax) | Vessel Type ≠ Individual Vessel |
| **Individual Vessel** | DOCUMENT/Individual Vessel Data Research.md | 22 fields (8H+9M+5L; 8 MUST/9 NICE/5 FUTURE) | Specific hull specs (IMO, MMSI, call sign, DWT, LOA, draft, flag, status) | IMO ≠ MMSI ≠ Call Sign; AIS ≠ Registry |
| **Indian East Coast Ports** | DOCUMENT/Indian East Coast Port Data Research.md | 35 fields (12H+13M+10L; 12 MUST/14 NICE/9 FUTURE) | 7 entities: Paradip, Visakhapatnam, Gangavaram, Gopalpur, Dhamra, Haldia, Sagar/Sandheads. All NEEDS OFFICIAL VERIFICATION. Country-level ≠ port-level. | Port ≠ Terminal ≠ Berth; Port Capacity ≠ Congestion; Anchorage ≠ Port |
| **Origin Ports** | DOCUMENT/Origin Port Data Research.md | 35 fields (12H+13M+10L; 12 MUST/14 NICE/9 FUTURE) | 7 countries: Australia, Indonesia, Mozambique, South Africa, Brazil, Russia, Oman. COUNTRY-LEVEL ONLY in MVP. | Same port distinctions; no automatic universal port values |
| **Routes** | DOCUMENT/Route Data Research.md | 35 fields (12H+13M+10L; 12 MUST/14 NICE/9 FUTURE) | Reference routes; geographic ≠ sailing ≠ actual AIS; canal/strait usage not assumed | Geographic Distance ≠ Sailing Distance; Reference Route ≠ Actual AIS Voyage |
| **Freight** | DOCUMENT/Freight Rate Data Research.md | 35 fields (12H+13M+10L; 12 MUST/14 NICE/9 FUTURE) | Rate definitions, charter types, historical indices; indicator ≠ fixture | Freight Rate ≠ Commodity Price; USD/day ≠ USD/tonne |
| **Market Indicators** | DOCUMENT/Market Indicator Data Research.md | 35 fields (12H+13M+10L; 12 MUST/14 NICE/9 FUTURE) | 8 indicator types (A–H); definitions + historical; dynamic assessments NOT for MVP | Market Indicator ≠ Actual Transaction Price; Trade Value ≠ Market Price |
| **Port Congestion & Performance** | DOCUMENT/Port Congestion and Performance Data Research.md | 35 fields (12H+13M+10L; 12 MUST/14 NICE/9 FUTURE) | 7 congestion types, 8 performance types; historical waiting/turnaround; AIS ≠ congestion | Port Capacity ≠ Congestion; Historical Waiting ≠ Current Waiting |
| **Weather & Seasonality** | DOCUMENT/Weather and Seasonality Data Research.md | 35 fields (12H+13M+10L; 12 MUST/14 NICE/9 FUTURE) | Climate normals, seasonal patterns, monsoon context, historical observations | Weather ≠ Climate; Forecast ≠ Observation; Port Weather ≠ Offshore |

Cargo domains are not merged: Coking Coal, Thermal Coal, Iron Ore, Limestone, and Dolomite each retain separate field sets, HS codes, and source mappings.

---

## PART 5 — INTELLIGENCE ENGINE ARCHITECTURE

### Transparent Pipeline

```
INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION
```

| Stage | Purpose | What Happens |
|-------|---------|--------------|
| **INPUT** | Collect user intent and context | Cargo type, quantity, origin country/area, destination port preference, vessel type preference, time window (FY). No free-text freight/route assumptions. |
| **VALIDATION** | Reject or qualify invalid inputs | Check required fields (cargo_name, origin_country, destination_country/area); validate HS-relevant grade availability; flag missing fields with completeness note. No silent defaults for critical fields. |
| **FILTERING** | Reduce candidate space by hard constraints | Apply rule-based filters: IMSBC group compatibility, port draft/LOA restrictions (where verified), stowage factor vs hold capacity, HS-based cargo/port suitability. Filtering rules are versioned and explainable. |
| **SCORING** | Rank remaining candidates | Weighted scoring on verified factors: historical freight trend, historical trade volume, port handling capability, route reference distance, market indicator context. Weights are configured, not learned. No hidden ML weights. Scores are normalized 0–100 for display only. |
| **EXPLANATION** | Attach supporting factors | For each scored candidate, list: contributing factors, data sources used, verification status of each factor, missing data handling, and limitations. Explanation is mandatory — no score without explanation. |
| **RECOMMENDATION** | Present ranked options | Return top-N candidates with scores, explanations, provenance, confidence context, and explicit limitations. Labels are "Recommended for review" or "Reference option" — never "Optimal" or "Guaranteed". |

### Rule-Based Logic vs Scoring Logic vs Future ML

-   **Rule-based logic (MVP):** Hard constraints from Phase 1 research. Examples: IMSBC Group B handling for coal, Group A FMP requirement for liquefiable iron ore, draft/berth-level port constraints (where verified, otherwise marked as unverified and not used as hard filter), HS code chapter scoping. Deterministic, auditable, stored as versioned rules.

-   **Scoring logic (MVP):** Weighted multi-factor ranking described above. Additive scoring with configurable weights per domain factor. Weights are documented in configuration, not inferred. Score formula and weight table are exposed in API metadata.

-   **Future ML capability (NOT in MVP):** Any statistical learning, price forecasting, demand prediction, or voyage optimization model requires: (a) verified historical dataset of sufficient coverage, (b) licensing clearance for training data, (c) documented feature provenance, (d) backtesting methodology, (e) human review gate. Phase 2A explicitly does not claim ML exists. The Intelligence Engine architecture reserves an extension point (`/future/ml` boundary) but leaves it disconnected in MVP.

---

## PART 6 — DATA CONFIDENCE ARCHITECTURE

Confidence is represented as **contextual labels attached to every data element and every recommendation factor**, not as a single numeric guarantee.

### Labels

| Label | Meaning | Visual Treatment | Example |
|-------|---------|------------------|---------|
| **VERIFIED** | Source directly supports the claim with an official, current reference (Phase 1 Final Consolidated Audit.md PART 7). | Green badge; source link shown | IMSBC Code Schedule COAL bulk density range 0.65–1.27 t/m³; DGCI&S HS 2701 trade quantity |
| **NEEDS OFFICIAL VERIFICATION** | Source or value requires confirmation from primary official source before production use. Large by-design population (~25–30 sources, all 14 port entities). | Amber badge; explicit warning text | All 7 Indian East Coast ports; Argus Media price assessments; ITC-HS sub-headings 2518.10/2518.20, 2521.10/2521.90 |
| **LIMITED ACCESS** | Data exists but access is restricted, rate-limited, or via limited portal/API | Grey badge; access note | Coal Controller portal; TradeInt Bill of Lading limited API |
| **PAID / LICENSED** | Commercial subscription or license required; not usable in MVP without budget/license | Red badge; "Not in MVP" note unless licensed | SCoTA, Global Coal Ltd., CEIC Premium, Argus Media full feed |
| **HISTORICAL** | Time-stamped past data (e.g., FY import volumes, past freight indices, historical weather observations) | Calendar icon + period label | FY 2023-24 coking coal import 58.81 MT; historical waiting time per port |
| **STATIC / REFERENCE** | Stable reference data (HS codes, IMSBC schedules, vessel type class definitions, geographic coordinates, climate normals) | Book icon | HS 2521 for limestone; Handysize DWT 15k–35k typical range |
| **PERIODIC** | Regularly updated at known cadence (annual reports, monthly DGCI&S tables, quarterly market assessments) | Clock icon + frequency label | DGCI&S monthly tables; Ministry of Coal annual production reports |
| **DYNAMIC** | Real-time or near-real-time changing data (live AIS position, current berth availability, spot fixture rates, live weather alerts, real-time congestion queues) | Pulse icon; **NOT FOR MVP** banner | Live vessel position, current port queue length, spot freight rate — marked FUTURE/PRODUCTION only |

### How Confidence Flows

Every API response includes `data` + `provenance` (source, verification status, observation/import date) + `confidence` (labels above per field) + `limitations` (standard qualifications from Phase 1, e.g., "representative demonstration range — not shipment-specific"). The frontend renders confidence badges per data element and per recommendation factor, so a recommendation can show a mix (e.g., VERIFIED route distance but NEEDS OFFICIAL VERIFICATION port draft).

### Standard Qualifications (from Phase 1)

Physical property ranges for all cargoes (e.g., Thermal Coal bulk density 0.65–1.27 t/m³, Limestone/Dolomite CaO/MgO/SiO₂ ranges, Dolomite bulk density 1.0–2.7 t/m³) must be labeled "representative demonstration range — not shipment-specific; actual values depend on mine/source/grade/particle size/moisture/supplier/shipment."

---

## PART 7 — EXTERNAL DATA BOUNDARY

No external integration is active in MVP. The boundary exists as a documented gate that every future integration must pass before implementation.

### Verification Gates (all must pass)

1.  **Source verification** — Is the source authoritative, current, and directly supporting the claimed fields? Confirm organization, official website, and what data it actually provides. Mark VERIFIED or NEEDS OFFICIAL VERIFICATION per Phase 1 rules. No invented source capabilities.
2.  **Access verification** — Confirm access type (OPEN/PUBLIC, FREE WITH REGISTRATION, LIMITED ACCESS, PAID/LICENSED, RESTRICTED) by attempting documented access path. Do not assume FREE means reusable or that registration implies API access (e.g., DGCI&S is FREE WITH REGISTRATION but has NO API; UN Comtrade has YES API with coverage limits).
3.  **Licensing verification** — Confirm terms for reuse, commercial use, and redistribution. Public visibility ≠ reuse permission. Commercial sources (Argus, SCoTA, S&P Global Platts, Vale/Rio Tinto specs, CEIC) require paid license. Restricted sources (SAIL internal data, mine-level specifics) require explicit authorization.
4.  **Update frequency verification** — Confirm how often the source updates and its lag (e.g., UN Comtrade near-real-time with few months lag; Ministry of Coal annual FY + monthly; IMSBC Code periodic revisions). Record as STATIC/PERIODIC/DYNAMIC and set freshness expectations accordingly.

### What Is NOT Invented

- No DGCI&S API is assumed (Phase 1: NO).
- No IMSBC Code API is assumed (Phase 1: NO, reference only).
- No real-time AIS, freight, weather, or congestion feed is assumed integrated.
- No SCoTA, Global Coal, Argus, or CEIC subscription is assumed held.
- No SAIL internal data access is assumed.

Any future integration proposal must cite the specific Phase 1 source entry, its current verification status, and the outcome of the four gates above.

---

## PART 8 — MVP ARCHITECTURE BOUNDARY

### Included in MVP

- All 10 data domains with **MUST HAVE** fields only, plus **selected NICE TO HAVE** fields where the source is VERIFIED and access is OPEN/PUBLIC or FREE WITH REGISTRATION.
  - Cargo MUST HAVE: 9 fields (Coking Coal, Thermal Coal, Limestone), 10 fields (Iron Ore — includes trade_quantity), 10 fields (Vessel Type), 8 fields (Individual Vessel). Vessel Type MUST includes vessel class definitions; Individual Vessel MUST includes IMO/MMSI/call sign.
  - Port MUST: 12 fields (Indian East Coast Ports, Origin Ports) — but all port entities are NEEDS OFFICIAL VERIFICATION, so MVP displays them with amber confidence and explicit warning that values are country/area-level or unverified per-batch scoping.
  - Route / Freight / Market / Congestion / Weather MUST: 12 fields each — static definitions, historical data, and periodic reports where VERIFIED.
- Manual/offline Data Import Layer for structured exports (CSV/Excel-derived) from VERIFIED sources; no live scraping or API polling.
- Backend/API with input validation, domain data services, and rule-based + scoring Intelligence Engine.
- Frontend for browsing, filtering, and recommendation display with provenance/confidence/limitations on every view.
- Database with provenance and audit trail.
- Conceptual security baseline (see Phase 2A Security Architecture.md) — input validation, error exposure prevention, secrets via environment variables; no real authentication enforcement beyond placeholder.

### Explicitly NOT in MVP (FUTURE / PRODUCTION)

- All FUTURE/PRODUCTION fields per Phase 1 (e.g., Coking Coal FUTURE 9, Thermal Coal FUTURE 3, Iron Ore FUTURE 9, Limestone FUTURE 10, Dolomite FUTURE 9, and 9 per batch doc for other domains).
- All PAID/LICENSED sources unless a license is procured (SCoTA, Argus, Global Coal, CEIC Premium, TradeInt full feed, Vale/Rio Tinto specs, S&P Global Platts, FMS, IEA, GDMA, Global Coal Trading Association).
- All DYNAMIC data: live AIS positions, real-time vessel availability, current berth availability/congestion queues, spot fixture rates, live weather alerts, real-time voyage routing.
- ML-based prediction, price forecasting to 2035, or automated voyage optimization.
- SAIL internal or mine-level restricted data.
- Real-time external API integrations (UN Comtrade API usage beyond manual import, TradeInt live feed, commercial weather/freight feeds).

MVP intentionally returns "insufficient verified data" or "reference range only" rather than inventing a value.

---

## PART 9 — FUTURE ARCHITECTURE

Future extensions are **defined but not implemented**. Each requires its own verification gate and ADR before activation.

| Future Extension | Prerequisite | Architecture Impact |
|------------------|--------------|---------------------|
| **Verified live data feeds** (AIS, port draft/berth, weather) | Source/access/licensing/frequency verification passes; data quality SLA defined | New ingestion adapter behind External Integration Boundary; separate `dynamic_data` tables with TTL/freshness; never mixed with static tables without provenance split |
| **Licensed commercial data** (SCoTA, Argus, CEIC, S&P Global) | License procured; reuse terms confirmed | New secured adapter; PAID source tagging retained; access logged |
| **HS sub-heading refinement** (2518.10/2518.20, 2521.10/2521.90) | DGCI&S classification reference verified for current ITC-HS version | Cargo domain filter logic extension; no hard-coded sub-heading assumed |
| **Per-port/terminal/berth-level data** (beyond area/country level) | Official port authority data access verified | New granularity tables; Port ≠ Terminal ≠ Berth hierarchy enforced |
| **ML / forecasting** (price, demand, voyage optimization) | Historical dataset coverage validated; backtesting methodology defined; human review gate established | New `future/ml` extension point in Intelligence Engine; rule+score pipeline remains as fallback/explanation layer; no ML claim without ADR-006 review |
| **SAIL internal data integration** | Explicit authorization; restricted access boundary | Isolated adapter with restricted role access; audit-only logging; never exposed to public roles |
| **Multi-year historical harmonization** (pre-2015, cross-reporter alignment) | Dataset consistency methodology defined | Normalization service extension in Data Import Layer; provenance retains original vs harmonized value |

No future extension is assumed to be free, always-on, or automatically correct.

---

## PART 10 — RISKS

| Risk | Description | Mitigation in Architecture |
|------|-------------|----------------------------|
| **Data availability risk** | VERIFIED OPEN sources may be insufficient for some fields; many fields are NEEDS OFFICIAL VERIFICATION or PAID. All 14 port entities are NEEDS OFFICIAL VERIFICATION. | MVP serves only VERIFIED OPEN/FREE WITH REGISTRATION data; marks gaps explicitly; never invents values; Data Import Layer rejects incomplete rows with error report |
| **Licensing risk** | Commercial sources (Argus, SCoTA, Global Coal, CEIC, TradeInt, Vale/Rio Tinto, S&P Global, FMS) are PAID/LICENSED and reuse-restricted. Assuming access would violate terms. | External Integration Boundary requires licensing verification gate; PAID sources tagged and excluded from MVP unless license procured; no scraping |
| **Dynamic data risk** | Congestion queues, berth availability, vessel positions, spot rates, live weather change frequently and are NOT FOR MVP. Presenting them as static would mislead. | Static/dynamic separation enforced per Phase 1 PART 8 audit; dynamic data behind FUTURE boundary; no dynamic consumption in MVP Intelligence Engine |
| **Data freshness risk** | Periodic sources (DGCI&S monthly, Ministry of Coal annual) have lag; historical data may be stale; users may assume current. | Every data element carries observation/import date and periodic frequency label; API provenance includes freshness; frontend shows "as of" dates |
| **False confidence risk** | Users may treat a ranked recommendation as optimal or guaranteed, especially for routes, vessel availability, or freight. | Intelligence Engine labels outputs "Recommended for review" / "Reference option"; every recommendation carries explanation, limitations, and confidence context; no optimality claim; route outputs follow DOCUMENT/Route Data Research.md reference-route rule |
| **Integration risk** | Future integrations may be assumed to be simple API additions; in reality each requires source/access/licensing/frequency verification and may have coverage limits (e.g., UN Comtrade API with limits, DGCI&S with NO API). | External Integration Boundary is a gated process, not a plug; each integration requires ADR review and the four verification gates; architecture reserves boundary without implementing it |

---

## PART 11 — QUALITY CHECKLIST

- [x] System purpose states decision support, not guarantees; lists what is NOT claimed.
- [x] High-level architecture defines Frontend, Backend/API, Data Services, Intelligence Engine, Database, Data Import Layer, External Integration Boundary with non-overlapping responsibilities.
- [x] Mermaid diagram present and reflects component boundaries.
- [x] Ten data domains defined separately; Limestone ≠ Dolomite, Vessel Type ≠ Individual Vessel, Port ≠ Terminal ≠ Berth distinctions preserved.
- [x] Intelligence Engine pipeline INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION defined; rule-based and scoring distinguished from future ML.
- [x] No ML claimed as existing in MVP.
- [x] Data confidence labels (VERIFIED, NEEDS OFFICIAL VERIFICATION, LIMITED ACCESS, PAID/LICENSED, HISTORICAL, STATIC, PERIODIC, DYNAMIC) defined with visual treatment.
- [x] External Data Boundary defines four verification gates; no integrations invented.
- [x] MVP boundary explicitly lists included vs excluded (MUST + selected NICE vs FUTURE/PAID/DYNAMIC/ML).
- [x] Future architecture defined as extensions without implementation.
- [x] Risks documented (availability, licensing, dynamic, freshness, false confidence, integration).
- [x] No application code, SQL schema, Docker implementation, or real-time feed claimed.

---

*Phase 2A System Architecture — Planning only. No implementation. Phase 1 research is the source of truth.*


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

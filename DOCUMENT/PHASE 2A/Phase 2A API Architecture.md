# NAVIGATE AI — PHASE 2A API ARCHITECTURE

**Project:** NAVIGATE AI (SIH 2026 Problem Statement ID: 26006)
**Phase:** PHASE 2A — System Architecture & Technical Planning
**Status:** Architecture only — no implementation, no schemas, no code

---

## Overview

This document defines **API groups only**. It establishes purpose, input/output boundaries, validation, confidence, and error conditions for each group, and defines common response structures conceptually. Actual endpoints, schemas, and implementations are Phase 2B.

Base path (conceptual): `/api/v1`

No endpoint is assumed to exist in MVP without passing field-boundary and verification gates.

---

## API Groups

| Group | Purpose Summary | MVP? |
|-------|-----------------|------|
| `/api/v1/cargo` | Cargo domain data (5 cargo types) | MUST fields + selected NICE (VERIFIED) |
| `/api/v1/vessels` | Vessel type and individual vessel data | MUST fields + selected NICE (VERIFIED) |
| `/api/v1/ports` | Indian East Coast ports and origin ports | MUST fields (all NEEDS OFFICIAL VERIFICATION — amber) |
| `/api/v1/routes` | Reference route information | MUST fields — decision support only |
| `/api/v1/freight` | Freight rate definitions and historical indices | MUST fields — indicator ≠ fixture |
| `/api/v1/market` | Market indicator definitions and historical context | MUST fields — indicator ≠ transaction price |
| `/api/v1/congestion` | Port congestion and performance metrics | MUST fields — historical only in MVP |
| `/api/v1/weather` | Weather and seasonality reference data | MUST fields — climate/seasonal normals, historical |
| `/api/v1/recommendations` | Intelligence Engine recommendations | Rule-based + scoring, with explanation |

---

## 1. `/api/v1/cargo`

**Purpose:** Expose cargo domain data for Coking Coal, Thermal Coal, Iron Ore, Limestone, and Dolomite. Preserves the distinction that each cargo has its own field set and HS code.

**Input boundary:**
- `cargo_type` (enum: `coking_coal`, `thermal_coal`, `iron_ore`, `limestone`, `dolomite`) — required. No universal cargo assumed.
- Filters: `origin_country`, `destination_country` (where applicable), `hs_code` ( informational, not free-form — limited to HS 2701, 2601, 2521, 2518 per Phase 1 correction reports), `observation_date` / `fy` range.
- Pagination: `page`, `page_size` (bounded, e.g., max 100).
- No free-form commodity price or invented grade filter without verified grade mapping.

**Output boundary:**
- Returns only fields in MVP boundary: MUST HAVE + selected NICE TO HAVE where source is VERIFIED and access is OPEN/PUBLIC or FREE WITH REGISTRATION.
  - Coking Coal: 9 MUST / 10 NICE / 9 FUTURE — MVP returns 9 MUST + selected NICE.
  - Thermal Coal: 9 MUST / 13 NICE / 3 FUTURE — MVP returns 9 MUST + selected NICE.
  - Iron Ore: 10 MUST / 8 NICE / 9 FUTURE — MVP returns 10 MUST + selected NICE.
  - Limestone: 9 MUST / 11 NICE / 10 FUTURE — MVP returns 9 MUST + selected NICE.
  - Dolomite: 9 MUST / 10 NICE / 9 FUTURE — MVP returns 9 MUST + selected NICE.
- FUTURE fields, PAID source fields, and derived values beyond derived average trade unit value are excluded. Physical ranges carry "representative demonstration range — not shipment-specific" qualification.

**Validation requirements:**
- `cargo_type` must be one of the five; unknown cargo → 400.
- HS code, if provided, must match the cargo_type's HS chapter (e.g., 2521 for limestone, 2518 for dolomite); 3201/3204 for limestone/dolomite → 400 with correction note.
- Numeric fields validated for type/unit (e.g., bulk_density t/m³, stowage_factor m³/t).

**Data confidence requirements:**
- Per-field verification status (VERIFIED / NEEDS OFFICIAL VERIFICATION) returned in provenance.
- All 5 cargo physical property ranges (e.g., coal bulk density 0.65–1.27 t/m³, iron ore 2.6–3.2 t/m³, limestone/dolomite CaO/MgO/SiO₂) marked as representative ranges.

**Error conditions:**
- 400 — Invalid `cargo_type` or HS misuse.
- 404 — Cargo type or field not in MVP boundary.
- 422 — Insufficient verified data for requested filter (e.g., grade-specific GCV without verified source).

---

## 2. `/api/v1/vessels`

**Purpose:** Expose vessel type (class characteristics) and individual vessel (specific hull) data. Enforces Vessel Type ≠ Individual Vessel, IMO ≠ MMSI ≠ Call Sign, AIS ≠ Registry.

**Input boundary:**
- `data_kind` (enum: `vessel_type`, `individual_vessel`) — discriminates the two concepts; no merged vessel object.
- For `vessel_type`: `vessel_class` (enum: Handysize, Handymax, Supramax, Ultramax, Panamax, Kamsarmax, Post-Panamax, Capesize, Newcastlemax), `dwt_range`.
- For `individual_vessel`: `imo` (7-digit IMO, validated), `mmsi` (9-digit, validated), `call_sign`, `flag`, `year_built` range.
- No assumption that vessel type implies individual vessel availability.

**Output boundary:**
- Vessel Type MUST: 10 fields (class-level DWT, LOA, beam, draft, typical capacity); NICE/FUTURE excluded unless VERIFIED.
- Individual Vessel MUST: 8 fields (IMO, MMSI, call sign, name, DWT, flag, status); no live position in MVP.
- AIS position data ≠ registry data — separate sections in response; no live AIS in MVP.

**Validation requirements:**
- IMO must be 7 digits with correct check digit; MMSI 9 digits; invalid format → 400.
- Vessel class must be known class; unknown class → 400 with allowed values.
- Distinguish `observation_or_reference_date` (vessel type) vs `observation_date` elsewhere — documented as acceptable variation, not error.

**Data confidence requirements:**
- Per-field verification; many individual vessel sources are commercial (PAID) or NEEDS OFFICIAL VERIFICATION — flagged accordingly.

**Error conditions:**
- 400 — Invalid IMO/MMSI format or unknown vessel class.
- 404 — Vessel type or hull not in MVP dataset.
- 422 — Request requires dynamic AIS data (not in MVP).

---

## 3. `/api/v1/ports`

**Purpose:** Expose Indian East Coast ports (destination) and origin ports (7 countries) as separate sub-groups. Enforces Port ≠ Terminal ≠ Berth, Port Capacity ≠ Congestion, Country ≠ Port, Anchorage ≠ Port.

**Input boundary:**
- `port_scope` (enum: `indian_east_coast`, `origin`) — required; no universal port list.
- For `indian_east_coast`: `port_name` (enum: Paradip, Visakhapatnam, Gangavaram, Gopalpur, Dhamra, Haldia, Sagar/Sandheads — with Sagar/Sandheads distinct as anchorage/area).
- For `origin`: `country` (enum: Australia, Indonesia, Mozambique, South Africa, Brazil, Russia, Oman), `port_name` (where verified; otherwise country-level only).
- No assumption of one universal draft/berth value per port.

**Output boundary:**
- MUST: 12 fields (identification, location, classification, handling capability where verified).
- All 7 Indian East Coast ports and all 7 origin country port sets are NEEDS OFFICIAL VERIFICATION — every port response carries amber confidence and explicit "NEEDS OFFICIAL VERIFICATION — country/area-level in MVP" note.
- Terminal/berth-level granularity is FUTURE; MVP is port/area level.

**Validation requirements:**
- Port name must be known entity for the given scope; unknown port → 404 with allowed values.
- No berth-level draft assumed to be port-level; request for berth beyond MVP → 404 with boundary note.

**Data confidence requirements:**
- Every port entity carries NEEDS OFFICIAL VERIFICATION badge (Phase 1 Final Consolidated Audit.md PART 12 IR-08).
- Dynamic berth availability / declared draft changes are NOT in MVP.

**Error conditions:**
- 404 — Port not in scope or beyond MVP granularity (terminal/berth).
- 422 — Request requires verified terminal/berth data not yet available.

---

## 4. `/api/v1/routes`

**Purpose:** Provide reference route information between origin areas and Indian East Coast destinations. Decision support, not guaranteed optimal route.

**Input boundary:**
- `origin_country` or `origin_area` + `destination_port` (Indian East Coast port) — both required; no universal route without both.
- No free-form "origin port → any destination" without both ends; no canal/strait assumption in request.

**Output boundary:**
- Returns reference routes: geographic distance (geodesic), great-circle distance, estimated sailing distance — as distinct values (Geographic ≠ Sailing).
- Reference route ≠ actual AIS voyage — labeled accordingly.
- Canal (Suez, Panama) and strait (Malacca, etc.) usage not assumed; route notes include constraints where verified, otherwise marked as unverified.
- No "optimal route" guarantee; outputs are "Reference route for review."

**Validation requirements:**
- Both origin and destination must be known entities; unknown → 400.
- Route methodology version included in metadata.

**Data confidence requirements:**
- Distances carry methodology provenance; canal/strait usage carries verification status.

**Error conditions:**
- 400 — Missing origin or destination.
- 404 — No reference route in MVP for the pair.
- 422 — Request implies assumed canal/strait without verification.

---

## 5. `/api/v1/freight`

**Purpose:** Provide freight rate definitions, charter type definitions, and historical indices. Freight Rate ≠ Commodity Price, Indicator ≠ Fixture, USD/day ≠ USD/tonne.

**Input boundary:**
- `freight_data_type` (enum of 7 types A–G per DOCUMENT/Freight Rate Data Research.md), `charter_type`, `vessel_class`, `route` context, `observation_date` range.
- No request for live spot fixture rate in MVP.

**Output boundary:**
- Definitions and historical indices where VERIFIED; no direct freight price guarantee.
- Index points ≠ direct freight price — labeled per Phase 1.
- Unit methodology preserved (USD/day vs USD/tonne vs lump sum not interchangeable without methodology note).

**Validation requirements:**
- Data type must be known A–G; unknown → 400.
- Unit conversion requires methodology; missing methodology → 422 with note.

**Data confidence requirements:**
- Historical indices carry observation dates; PAID sources (Argus etc.) excluded unless licensed.

**Error conditions:**
- 400 — Invalid freight data type or charter type.
- 422 — Request requires actual fixture rate or live index (not in MVP).

---

## 6. `/api/v1/market`

**Purpose:** Provide market indicator definitions, methodology, and historical context. Market Indicator ≠ Actual Transaction Price, Trade Value ≠ Commodity Market Price.

**Input boundary:**
- `indicator_type` (enum of 8 types A–H), `cargo_type` context, `observation_date` range.
- No request for current transaction price as indicator.

**Output boundary:**
- Indicator definitions, historical production/trade, periodic reports where VERIFIED.
- Derived average trade unit value labeled explicitly as derived, not as market price.
- Current assessments and benchmark values (dynamic) are FUTURE — excluded from MVP.

**Validation requirements:**
- Indicator type must be known A–H; unknown → 400.

**Data confidence requirements:**
- Derived unit values carry derivation note; PAID benchmarks (SCoTA, S&P Global) excluded.

**Error conditions:**
- 422 — Request for dynamic current assessment or transaction price (not in MVP).

---

## 7. `/api/v1/congestion`

**Purpose:** Provide port congestion and performance metric definitions and historical data.

**Input boundary:**
- `congestion_type` (7 types A–G) or `performance_type` (8 types A–H), `port_scope`, `observation_date` range.
- No request for real-time queue or live berth status in MVP.

**Output boundary:**
- Historical waiting time, turnaround time, metric definitions where VERIFIED.
- Historical waiting ≠ current waiting; AIS activity ≠ direct congestion measurement — labeled per Phase 1.

**Validation requirements:**
- Type must be known; unknown → 400.

**Data confidence requirements:**
- Historical values carry observation dates; current-queue data is FUTURE.

**Error conditions:**
- 422 — Request for current/live congestion (not in MVP).

---

## 8. `/api/v1/weather`

**Purpose:** Provide weather and seasonality reference data for maritime context.

**Input boundary:**
- `weather_data_type` (8 types A–H), `location` (port or offshore area — distinct), `period` (historical, climate normal, seasonal pattern).
- No request for current observation or live forecast/alert as real-time in MVP.

**Output boundary:**
- Climate normals, seasonal patterns, monsoon context, historical observations where VERIFIED.
- Weather ≠ Climate, Forecast ≠ Observation, Historical ≠ Real-Time — labeled.
- Port Weather ≠ Offshore Route Weather ≠ Country Weather — location-specific.

**Validation requirements:**
- Location must specify port vs offshore; country-level weather not presented as port weather.

**Data confidence requirements:**
- Every observation carries observation date; climate normals carry period (e.g., 30-year normal).

**Error conditions:**
- 422 — Request for live forecast or current observation (not in MVP); suggest historical/seasonal reference instead.

---

## 9. `/api/v1/recommendations`

**Purpose:** Intelligence Engine recommendations (INPUT → VALIDATION → FILTERING → SCORING → EXPLANATION → RECOMMENDATION). Transparent, rule-based + scoring, no ML in MVP.

**Input boundary:**
- `cargo_type`, `cargo_quantity` (MT), `origin_country`/`area`, `destination_port` preference, `vessel_class` preference (optional), `time_window` (FY or period).
- No free-form freight/route assumptions; no guaranteed availability request.

**Output boundary:**
- Ranked candidates (vessel type, origin port, reference route, or combined option depending on query) with:
  - `score` (0–100, for display only, weight table exposed in metadata).
  - `explanation`: contributing factors, filtering rules applied, scoring weights.
  - `provenance` per factor (source, verification status, observation date).
  - `limitations` (standard qualifications, missing data handling).
  - Labels "Recommended for review" or "Reference option" — never "Optimal" or "Guaranteed".
- No prediction without appropriate data; insufficient verified data → 422 with gap provenance.

**Validation requirements:**
- Required fields validated; missing critical field → 400 with missing-field note.
- Quantity must be plausible for cargo/vessel stowage; implausible → 400 with range note.

**Data confidence requirements:**
- Every factor carries its own verification status; overall confidence is contextual, not a single numeric guarantee.
- `suitable_vessel_types` treated as dynamic recommendation output (quantity + port constraints), not fixed cargo→vessel map.

**Error conditions:**
- 400 — Invalid or missing required input.
- 422 — Insufficient verified data to produce recommendation (with gap provenance).
- 500 — Intelligence Engine failure (logged with correlation ID, generic client message).

---

## Common Response Structure (Conceptual)

Every successful response follows this shape. No implementation — the shape is a contract.

```json
{
  "data": { },
  "metadata": {
    "domain": "cargo | vessel | port | route | freight | market | congestion | weather | recommendation",
    "mvp_boundary": "MUST HAVE + selected NICE TO HAVE (VERIFIED, OPEN/PUBLIC or FREE WITH REGISTRATION)",
    "pagination": { "page": 1, "page_size": 20, "total": 100 },
    "methodology_version": "string — e.g., route reference v1, scoring weights v1"
  },
  "provenance": [
    {
      "source_name": "string",
      "organization": "string",
      "official_website": "string",
      "verification_status": "VERIFIED | NEEDS OFFICIAL VERIFICATION | LIMITED ACCESS | PAID/LICENSED",
      "observation_date": "YYYY-MM-DD | FY YYYY-YY",
      "import_batch": "string",
      "access_type": "OPEN/PUBLIC | FREE WITH REGISTRATION | LIMITED ACCESS | PAID/LICENSED | RESTRICTED"
    }
  ],
  "confidence": {
    "overall": "Contextual label — not a numeric guarantee",
    "per_field": [
      { "field": "bulk_density", "verification_status": "VERIFIED", "note": "Representative demonstration range — not shipment-specific" },
      { "field": "indian_port_draft", "verification_status": "NEEDS OFFICIAL VERIFICATION", "note": "Country/area-level in MVP; terminal/berth verification required" }
    ],
    "completeness": "Which MUST/NICE fields were available vs missing and how missing data was handled",
    "freshness": "As-of dates and periodic frequency per source"
  },
  "limitations": [
    "Standard qualifications from Phase 1, e.g., physical ranges are representative demonstration ranges",
    "HS sub-heading requires country-specific validation",
    "Route is reference / decision support, not guaranteed optimal",
    "Freight indicator is not an actual fixture rate"
  ]
}
```

---

## Error Response Principles

| HTTP Status | When | Body | Client-visible Detail | Internal Logging |
|-------------|------|------|-----------------------|------------------|
| **400 Bad Request** | Invalid input, HS misuse, unknown enum, format error | `error.code`, `error.message`, `error.field`, `error.expected` | Field + reason + expected format | Log with correlation ID |
| **404 Not Found** | Domain/entity/field not in MVP boundary | `error.code`, `error.message`, `error.mvp_boundary_note` | Include MVP boundary note | Log with correlation ID |
| **422 Unprocessable** | Insufficient verified data, requires dynamic/PAID/FUTURE data | `error.code`, `error.message`, `error.gap_provenance`, `error.suggestion` | Provenance of gap + suggestion | Log with gap provenance |
| **500 Internal** | Server/import/intelligence failure | `error.code`, generic `error.message`, `correlation_id` | Generic message only | Full error + correlation ID + stage provenance; never leak secrets/stack |

**Principles:**
- No stack traces, secrets, or database details in client responses.
- Every error carries a correlation ID.
- 422 is preferred over inventing data: insufficient verified data returns 422, not a fabricated value.
- All errors include `metadata.provenance` and `limitations` where applicable.

---

## MVP Inclusion Note

Not every group will be fully populated in MVP. Groups return only MUST HAVE + selected NICE TO HAVE where source is VERIFIED and access is OPEN/PUBLIC or FREE WITH REGISTRATION. A request for a FUTURE field, PAID source field, or dynamic data returns 404 or 422 with a boundary note, not an invented value.

---

## Quality Checklist

- [x] Nine API groups defined with purpose, input boundary, output boundary, validation, confidence, and error conditions.
- [x] Each group respects MVP boundaries (MUST + selected NICE where VERIFIED; FUTURE/PAID/DYNAMIC excluded).
- [x] Critical distinctions preserved per group (Limestone ≠ Dolomite, Vessel Type ≠ Individual, Port ≠ Terminal ≠ Berth, Geographic ≠ Sailing, Freight Rate ≠ Commodity Price, etc.).
- [x] Common response structure defined conceptually: data + metadata + provenance + confidence + limitations.
- [x] Error response principles defined (400/404/422/500) with no secret leakage and no invented data.
- [x] No APIs implemented; no schemas or code created.

---

*Phase 2A API Architecture — Planning only. No implementation. Phase 1 research is the source of truth.*


---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

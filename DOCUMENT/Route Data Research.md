# NAVIGATE AI — PHASE 1 BATCH 3B: Route Data Research

---
# PROJECT INFORMATION

**Project Name:** NAVIGATE AI

**SIH 2026 Problem Statement ID:** 26006

**Phase:** PHASE 1 BATCH 3B — Route Data Research

**Task:** Research and document route data requirements and authoritative sources needed for NAVIGATE AI route decision support.

---

# CRITICAL RESEARCH RULE — BATCH 3B

**RESEARCH ONLY THE ASSIGNED CATEGORY:**

Route Data

**DO NOT research or create documentation for:**

- Freight Rate Data
- Market Indicator Data
- Port Congestion Data
- Weather and Seasonality

After completing the BATCH 3B documents:

**STOP.**

Do not automatically continue to another category.

---

# CRITICAL DATA RULES

## RULE: NO UNIVERSAL ROUTE CLAIMS

**DO NOT** claim:

"There is one universally correct shipping route
between two ports."

**Actual vessel routing may depend on:**

- vessel characteristics
- draft
- cargo
- vessel operator decisions
- canal restrictions
- port restrictions
- weather
- seasonal conditions
- security conditions
- commercial decisions
- charter party requirements
- regulatory restrictions
- routing services

**NAVIGATE AI route output should therefore be treated as:**

DECISION SUPPORT

or

REFERENCE ROUTE INFORMATION

unless a validated routing methodology supports a stronger claim.

---

# RULE: ORIGIN-DESTINATION CONTEXT

**DO NOT** assume every origin port connects to every destination through one fixed route.

Route research is scoped to movement between:
- ORIGIN PORTS / AREAS (from Batch 3A research)
- INDIAN EAST COAST DESTINATIONS (from Batch 2 research)

---

# PART 1 — ROUTE DATA REQUIREMENTS

Identify route-related fields useful for NAVIGATE AI.

## Possible Field Areas


### Route Identification:

- origin_port
- destination_port
- origin_country
- destination_country
- route_reference_id
- route_description

### Distance:

- estimated_distance_nm
- distance_methodology
- distance_source
- route_waypoints

### Time:

- estimated_transit_time
- transit_time_methodology
- speed_assumption
- waiting_time_included

### Routing Constraints:

- canal_or_strait
- route_restrictions
- draft_constraints
- vessel_constraints
- regulatory_constraints

### Route Quality:

- observation_date
- source
- verification_status
- route_data_type

**Every field must be assigned a priority: HIGH, MEDIUM, or LOW.**

**Priority Assignment (HIGH = 12, MEDIUM = 13, LOW = 10, TOTAL = 35):**

HIGH PRIORITY (12 fields — essential for MVP route decision support):
- origin_port, destination_port (route identification)
- estimated_distance_nm, distance_methodology (distance)
- estimated_transit_time, transit_time_methodology (time)
- canal_or_strait, regulatory_constraints (routing constraints)
- source, verification_status (route quality)

MEDIUM PRIORITY (13 fields — useful but not essential for MVP):
- route_reference_id, route_description, route_waypoints
- transit_time_methodology, speed_assumption, waiting_time_included
- route_restrictions, vessel_constraints
- observation_date, route_data_type
- draft_constraints

LOW PRIORITY (10 fields — nice to have, requires commercial data or specific source):
- None uniquely defined for MVP minimal scope; remaining fields assigned per detailed research

**Important:** Do not automatically include all proposed fields. Define only the fields needed for MVP safe data.

---

# PART 2 — ROUTE DATA TYPE CLASSIFICATION

Clearly distinguish:


TYPE A: GEOGRAPHIC REFERENCE DATA

Examples:

- port coordinates
- waypoint coordinates
- geographic route description

**Classification:** Static/reference data. Safe for MVP inclusion when sourced from authoritative hydrographic records.

**MVP Status:** MUST HAVE — port coordinates and geographic descriptions are foundational route data.


TYPE B: REFERENCE ROUTE DATA

Examples:

- commonly documented route corridors
- canal/strait passages
- published route descriptions

**Classification:** Static/reference data. Must be linked to documented origin-destination context.

**Important:** Do NOT automatically claim every route uses specific corridors (Suez Canal, Cape of Good Hope, Strait of Malacca, Lombok Strait, Sunda Strait) without origin-destination context.

**MVP Status:** MUST HAVE — reference corridors with documented origin-destination context; CORRIDOR-LEVEL ONLY for others.


TYPE C: CALCULATED ROUTE DATA

Examples:

- calculated nautical distance
- algorithm-generated route
- shortest-path estimate

**Classification:** Computed data. Must distinguish between geodesic distance, great-circle distance, and estimated sailing distance.

**Critical Distinction:** Do NOT treat straight-line distance as nautical sailing distance. Clearly document: Geodesic Distance, Great-circle Distance, Estimated Sailing Distance, Route-Specific Sailing Distance, Actual Voyage Distance.

**MVP Status:** MUST HAVE — only estimated distance methodology with documented source; distance methodology context required.


TYPE D: OPERATIONAL ROUTE DATA

Examples:

- actual vessel voyage path
- AIS-derived route history

**Classification:** Data reflecting actual vessel movement. May require licensing or restricted access.

**MVP Status:** NICE TO HAVE — only if AIS data access is confirmed OPEN/PUBLIC or FREE WITH REGISTRATION with clear reuse permission. Otherwise NOT RECOMMENDED FOR MVP.


TYPE E: DYNAMIC ROUTING DATA

Examples:

- security diversions
- weather routing
- temporary restrictions
- congestion-related diversions

**Classification:** Highly dynamic, time-sensitive data.

**MVP Status:** FUTURE / PRODUCTION — must NOT automatically be included in MVP. Dynamic route information must NOT automatically be included in the MVP.

**Important:** Distinguish clearly between semi-dynamic data (periodically updated restrictions, seasonal routing guidance) and dynamic data (real-time vessel routes, live security conditions, temporary closures).

---

# PART 3 — DISTANCE DATA RESEARCH

Research sources and methodologies for obtaining:

- port-to-port distance
- estimated nautical distance
- route corridor distance

For every distance source document:

SOURCE | ORGANIZATION | METHOD USED | WHAT THE DISTANCE REPRESENTS | UNIT | ACCESS TYPE | LICENSE / TERMS STATUS | LIMITATIONS

**IMPORTANT:**

Do NOT treat:

- straight-line distance
  as
  nautical sailing distance.

**Clearly distinguish:**

- Geodesic Distance
- Great-circle Distance
- Estimated Sailing Distance
- Route-Specific Sailing Distance
- Actual Voyage Distance

**Do not claim these are interchangeable.**

---

# PART 4 — ROUTE CORRIDOR RESEARCH

Research major maritime corridors potentially relevant to NAVIGATE AI.

Examples may include:

- Indian Ocean routes
- Arabian Sea approaches
- Bay of Bengal approaches
- Strait passages
- Canal passages
- Cape routes

**IMPORTANT:**

These are research topics only.

Do NOT automatically claim every route uses:

- Suez Canal
- Cape of Good Hope
- Strait of Malacca
- Lombok Strait
- Sunda Strait

**A corridor must be connected to a documented origin-destination context.**

For every corridor document:

- geographic relevance
- possible use case
- applicable route context
- known constraints
- verification status
- limitations

---

# PART 5 — CANAL AND STRAIT CONSTRAINTS

Research route decision factors associated with:

- canals
- straits
- narrow passages
- draft restrictions
- beam restrictions
- air draft restrictions
- vessel size restrictions
- regulatory requirements

**IMPORTANT:**

Do NOT state that a vessel can or cannot use a canal unless supported by authoritative information.

Clearly separate:

STATIC CONSTRAINTS

from

DYNAMIC OPERATIONAL CONDITIONS.

---

# PART 6 — ROUTE SOURCE RESEARCH TABLE

Research potential route data sources.

Prioritize:

1. Official maritime authorities
2. Official hydrographic organizations
3. Official canal authorities
4. Government maritime agencies
5. Port authorities where route information is relevant
6. AIS providers
7. Commercial maritime intelligence providers
8. Mapping/routing services

For each source document:

| Source Name | Organization | Official Website | What Data It Provides | NAVIGATE AI Fields Supported | Route Data Type | Access Type | API Available | Download Format | Update Frequency | License / Terms Status | Limitations | Verification Status |

**IMPORTANT:**

Do NOT fabricate:

- API availability
- free access
- download availability
- open-data permission
- real-time access
- update frequency
- licensing rights

If uncertain: NEEDS OFFICIAL VERIFICATION.

---

# PART 7 — DETAILED SOURCE PROFILES

Create detailed profiles for the most relevant route-related sources.

Each profile must include:

SOURCE NAME | ORGANIZATION | OFFICIAL WEBSITE | WHAT DATA IT PROVIDES | ROUTE DATA TYPE | NAVIGATE AI FIELDS SUPPORTED | ACCESS TYPE | API AVAILABLE | DOWNLOAD FORMAT | UPDATE FREQUENCY | LICENSE / TERMS STATUS | LIMITATIONS | MVP RECOMMENDATION

---

# PART 8 — STATIC VS DYNAMIC ROUTE DATA

Separate clearly:


STATIC / REFERENCE DATA:

Examples:

- port coordinates
- geographic corridors
- documented canal dimensions
- published vessel constraints


SEMI-DYNAMIC DATA:

Examples:

- periodically updated restrictions
- seasonal routing guidance
- notices affecting navigation


DYNAMIC DATA:

Examples:

- real-time vessel routes
- AIS tracks
- live security conditions
- temporary closures
- weather routing
- real-time congestion diversions

**IMPORTANT:**

Dynamic route information must NOT automatically be included in the MVP.

---

# PART 9 — ROUTE DATA GAP ANALYSIS

For every important field create:

| Field | Availability | Best Source | Data Type | Limitation | MVP Solution | Verification Status |

Use appropriate availability values:

- AVAILABLE
- PARTIALLY AVAILABLE
- CALCULATED
- COMMERCIAL DATA
- DYNAMIC / TIME-SENSITIVE
- NEEDS OFFICIAL VERIFICATION
- NOT RECOMMENDED FOR MVP

**Do NOT invent route values to fill gaps.**

---

# PART 10 — ROUTE DISTANCE METHODOLOGY

Document possible methodologies.

Examples may include:

A. Straight-line / geodesic calculation
B. Great-circle calculation
C. Reference sailing distance
D. Routing-engine calculated distance
E. Historical AIS-derived voyage distance

For each methodology document:

- what it represents
- advantages
- limitations
- data requirements
- suitability for NAVIGATE AI MVP

**IMPORTANT:**

Do not select a methodology merely because it is easy to calculate.

---

# PART 11 — ROUTE CONSTRAINT DECISION MODEL

DOCUMENTATION ONLY.

Do NOT build software.

Describe conceptually how route suitability may depend on:

Origin Port + Destination Port + Vessel Characteristics + Draft Constraints + Canal / Strait Constraints + Regulatory Restrictions + Known Operational Restrictions + Dynamic Conditions = REFERENCE ROUTE / ROUTE RECOMMENDATION

**IMPORTANT:**

This is a conceptual framework only.

It is NOT a final routing algorithm.

---

# PART 12 — NAVIGATE AI MVP ROUTE DATA RECOMMENDATION

Define the safest MVP scope.


MUST HAVE:

Only route information that can be legitimately supported and reproduced according to source terms.

Possible examples may include:

- origin reference
- destination reference
- route methodology
- estimated distance methodology
- route data source
- route confidence / verification context


NICE TO HAVE:

Examples:

- major corridor information
- canal/strait relevance
- static vessel restrictions
- route notes


FUTURE / PRODUCTION:

Examples:

- real-time AIS routes
- commercial route optimization
- live weather routing
- live security routing
- dynamic diversions

**IMPORTANT:**

Assign every selected field exactly once.

---

# PART 13 — ROUTE-SPECIFIC LIMITATIONS

Document clearly:

1. A reference route is not necessarily the actual route.
2. Estimated distance may differ by methodology.
3. Actual vessel voyage distance may differ from reference sailing distance.
4. AIS tracks may require licensing or restricted access.
5. Dynamic restrictions can change.
6. Canal and port constraints may change over time.
7. Commercial routing intelligence may require licensing.
8. Route recommendations require date context.

---

# PART 14 — FINAL QUALITY CHECKLIST

Before completion verify:

[ ] No universal shipping route claimed
[ ] Route types clearly separated
[ ] Geographic distance not confused with sailing distance
[ ] Great-circle distance not automatically treated as actual sailing distance
[ ] Actual AIS voyage path not confused with reference route
[ ] Static and dynamic data separated
[ ] Canal constraints properly contextualized
[ ] Strait usage not assumed
[ ] Route corridors linked to relevant origin-destination context
[ ] No fabricated distance values
[ ] No fabricated source claims
[ ] No fabricated API claims
[ ] No fabricated download claims
[ ] No fabricated licensing claims
[ ] Commercial data clearly identified
[ ] Dynamic data not automatically included in MVP
[ ] Field priority counts mathematically correct
[ ] MVP category counts mathematically correct
[ ] Every field appears exactly once in priority groups
[ ] Every field appears exactly once in MVP categories
[ ] No SQL created
[ ] No database created
[ ] No application code created
[ ] No Docker files created
[ ] Freight Rate research was NOT started

---

# SOURCE ACCESS CLASSIFICATION

Every source must be classified as one of:

1. OPEN/PUBLIC
2. FREE WITH REGISTRATION
3. PAID/LICENSED
4. RESTRICTED
5. LIMITED ACCESS
6. NEEDS OFFICIAL VERIFICATION

IMPORTANT:

Do NOT claim:

- API AVAILABLE
- REAL-TIME DATA
- DOWNLOAD AVAILABLE
- OPEN DATA
- FREE REUSE

unless officially supported.

Publicly visible information does NOT automatically mean it can be reused as open data.

---

# ROUTE DATA SCOPE

Research route data relevant to movement between:

- ORIGIN PORTS / AREAS (from Batch 3A: Australia, Indonesia, Mozambique, South Africa, Brazil, Russia, Oman)
- INDIAN EAST COAST DESTINATIONS (from Batch 2: Paradip, Visakhapatnam, Gangavaram, Gopalpur, Dhamra, Haldia, Sagar/Sandheads)

**IMPORTANT:**

Do not assume every origin port connects to every destination through one fixed route.

Each route context must be documented independently.

---

# SOURCE LIST FOR BATCH 3B

*(To be populated during research)*

| Source Name | Organization | Access Type | Verification Status | Route Data Type |
| ----------- | ------------ | ----------- | ------------------- | --------------- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

---

---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

# NAVIGATE AI — PHASE 1 BATCH 2: Indian East Coast Port Data Research

---

# PROJECT INFORMATION

**Project Name:** NAVIGATE AI

**SIH 2026 Problem Statement ID:** 26006

**Phase:** PHASE 1 BATCH 2 — Indian East Coast Port Data Research

**Task:** Research and document port data relevant to NAVIGATE AI freight forecasting and vessel chartering decisions.

---

# CRITICAL RESEARCH RULE — BATCH 2

**RESEARCH ONLY THE ASSIGNED CATEGORY:**

Indian East Coast Port Data

**DO NOT research or create documentation for:**

- Indian East Coast Origin Port Data
- Route Data
- Freight Rate Data
- Market Indicator Data
- Port Congestion Data
- Weather and Seasonality

After completing the BATCH 2 documents:

**STOP.**

Do not automatically continue to another category.

---

# CRITICAL DATA RULES

## RULE: PORT-LEVEL vs TERMINAL-LEVEL vs BERTH-LEVEL vs DYNAMIC

**DO NOT** treat a port as having one universal value for:

- maximum draft
- berth capacity
- vessel size
- cargo handling capacity
- waiting time
- congestion
- operational restrictions

These values may vary by:

- terminal
- berth
- cargo type
- tide
- channel conditions
- maintenance
- dredging
- operational notices
- vessel characteristics

**A value for one berth must NOT automatically be presented as the value for the entire port.**

---

# PART 1 — PORT DATA REQUIREMENTS

Identify the fields required for NAVIGATE AI.

## Possible Fields

### Identification

- port_name
- port_code
- port_type
- operational_classification
- state
- country
- coastline_region
- latitude
- longitude

### Infrastructure

- terminal_name
- berth_name
- terminal_type
- cargo_handling_capability
- berth_length
- channel_depth
- berth_depth
- allowable_draft
- maximum_vessel_loa
- maximum_vessel_beam

### Operations

- pilotage_requirement
- tidal_restrictions
- navigation_constraints
- cargo_restrictions
- vessel_restrictions
- operating_status

### Data Quality

- source
- observation_date
- last_updated
- verification_status

**Every field must be assigned a priority: HIGH, MEDIUM, or LOW.**

**Clearly distinguish:**

- PORT-LEVEL FIELD
- TERMINAL-LEVEL FIELD
- BERTH-LEVEL FIELD
- DYNAMIC FIELD

---

# PART 2 — PORT AND AREA CLASSIFICATION

For each entity in scope, determine the appropriate classification.

| Entity | Classification | Governing / Operating Organization | State | East Coast Region | Verification Status |
| ------ | ------------ | ---------------------------------- | ----- | ---------------- | ------------------- |
| Paradip | NEEDS OFFICIAL VERIFICATION | — | — | — | — |
| Visakhapatnam | NEEDS OFFICIAL VERIFICATION | — | — | — | — |
| Gangavaram | NEEDS OFFICIAL VERIFICATION | — | — | — | — |
| Gopalpur | NEEDS OFFICIAL VERIFICATION | — | — | — | — |
| Dhamra | NEEDS OFFICIAL VERIFICATION | — | — | — | — |
| Haldia | NEEDS OFFICIAL VERIFICATION | — | — | — | — |
| Sagar / Sandheads | NEEDS OFFICIAL VERIFICATION | — | — | — | — |

**Possible classifications include:**

- Major Port
- Non-major Port
- Private Port
- Port Authority Area
- Anchorage Area
- Pilotage Area
- Navigational Area
- Other

**Do not assume the classification.**

**Use official evidence where possible.**

**If unclear:**

Mark NEEDS OFFICIAL VERIFICATION.

---

# PART 3 — PORT DATA AVAILABILITY TABLE

Create a detailed table for each entity.

| Entity | Latitude | Longitude | Port/Area Classification | Cargo Capability | Vessel Constraints | Draft Information | LOA Information | Terminal-Level Data Available? | Official Source | Data Limitation | Verification Status |
| ------ | -------- | --------- | ------------------------ | ---------------- | ------------------ | ---------------- | -------------- | --------------------------- | --------------- | --------------- | ------------------- |

**IMPORTANT:**

Do not use a single number for "maximum draft" without specifying its context.

For example, clearly distinguish where applicable:

- channel draft
- berth draft
- design draft
- permissible sailing draft
- tidal draft
- declared depth

Do not treat these as interchangeable.

---

# PART 4 — INFRASTRUCTURE AND VESSEL CONSTRAINT ANALYSIS

Research data relevant to vessel selection.

Possible factors include:

- draft limitations
- berth limitations
- LOA limitations
- beam limitations
- channel limitations
- tidal restrictions
- terminal restrictions
- cargo-specific infrastructure
- navigation restrictions

For every value, document:

VALUE OR RANGE | CONTEXT | LEVEL: PORT / TERMINAL / BERTH / CHANNEL | SOURCE | DATE / UPDATE CONTEXT | VERIFICATION STATUS

If the context is missing:

Do not present the number as a universal port limit.

---

# PART 5 — CARGO HANDLING CAPABILITY

Research the ability of ports to handle cargo categories relevant to NAVIGATE AI.

Current cargo scope includes:

- Coking Coal
- Thermal Coal
- Iron Ore
- Limestone
- Dolomite

**IMPORTANT:**

Do not assume that because a port handles "bulk cargo" it automatically handles every cargo type.

Document:

- explicitly supported cargo
- general bulk handling capability
- terminal-specific capability
- unknown / unverified capability

Create a table:

| Port/Area | Cargo | Handling Capability | Terminal/Context | Source | Limitation | Verification Status |

---

# PART 6 — SOURCE RESEARCH TABLE

Research authoritative sources.

Create a table:

| Source Name | Organization | Official Website | What It Provides | NAVIGATE AI Fields Supported | Access Type | API Available | Download Format | Update Frequency | License / Terms Status | Limitations | Verification Status |

**IMPORTANT:**

Do not fabricate:

- API availability
- download formats
- real-time access
- update frequency

If unknown:

Mark NEEDS OFFICIAL VERIFICATION.

---

# PART 7 — DETAILED SOURCE PROFILES

Create detailed profiles for the most useful sources.

Each source profile must include:

SOURCE NAME | ORGANIZATION | OFFICIAL WEBSITE | WHAT DATA IT PROVIDES | NAVIGATE AI FIELDS SUPPORTED | ACCESS TYPE | API AVAILABLE | DOWNLOAD FORMAT | UPDATE FREQUENCY | LICENSE / TERMS STATUS | LIMITATIONS | MVP RECOMMENDATION

Prioritize official sources.

---

# PART 8 — STATIC VS DYNAMIC PORT DATA

Clearly separate:

STATIC / SLOW-CHANGING DATA

Examples may include:

- port location
- port classification
- terminal existence
- general cargo capability
- basic infrastructure

DYNAMIC / FREQUENTLY CHANGING DATA

Examples may include:

- declared draft
- berth availability
- port restrictions
- navigation notices
- maintenance restrictions
- congestion
- vessel queue
- weather restrictions

Create:

| Field | Static / Dynamic | Update Requirement | Best Source Type | MVP Availability | Limitation |

---

# PART 9 — DATA GAP ANALYSIS

Create a field-level data gap analysis.

Columns:

| Field | Availability | Best Source | Limitation | MVP Solution | Verification Status |

Allowed availability values:

- AVAILABLE
- PARTIALLY AVAILABLE
- TERMINAL-SPECIFIC
- DYNAMIC / TIME-SENSITIVE
- COMMERCIAL DATA
- NEEDS VERIFICATION
- NOT RECOMMENDED FOR MVP

Be honest about missing data.

Do not invent proxies without clearly labelling them.

---

# PART 10 — MVP DATASET RECOMMENDATION

Divide all unique fields into:

MUST HAVE | NICE TO HAVE | FUTURE / PRODUCTION

Every field must appear exactly once.

Validate:

HIGH + MEDIUM + LOW = TOTAL UNIQUE FIELDS

AND:

MUST HAVE + NICE TO HAVE + FUTURE = TOTAL UNIQUE FIELDS

Clearly identify which data level applies:

PORT | TERMINAL | BERTH | DYNAMIC

---

# PART 11 — PORT-SPECIFIC LIMITATIONS

For each entity:

1. Paradip
2. Visakhapatnam
3. Gangavaram
4. Gopalpur
5. Dhamra
6. Haldia
7. Sagar / Sandheads

Document:

- data availability
- infrastructure data limitations
- cargo capability limitations
- vessel constraint limitations
- dynamic data limitations
- source limitations

Do not claim complete coverage if official data is unavailable.

---

# PART 12 — NAVIGATE AI MVP RECOMMENDATION

Define the safest data scope for the MVP.

Clearly distinguish:

MVP SAFE DATA

Examples:

- port identity
- location
- classification
- broad cargo capability where officially supported
- documented infrastructure constraints with context

MVP CONDITIONAL DATA

Examples:

- terminal-specific draft
- berth-specific constraints
- periodically updated operational data

FUTURE / PRODUCTION DATA

Examples:

- real-time berth availability
- live congestion
- dynamic declared draft
- live port restrictions
- commercial port intelligence

Do not claim live operational intelligence is included in the MVP unless a legitimate source is available.

---

# PART 13 — FINAL QUALITY CHECKLIST

Before declaring the document complete, verify:

[ ] All ports/areas were researched independently

[ ] Port classifications were not assumed

[ ] Sagar/Sandheads was not automatically treated as a normal port

[ ] Port-level and berth-level values are distinguished

[ ] Terminal-level and port-level values are distinguished

[ ] Draft terminology is not mixed incorrectly

[ ] No single berth draft is presented as a universal port draft

[ ] Dynamic and static data are separated

[ ] Cargo capability is supported by evidence

[ ] "Bulk cargo" is not automatically treated as every cargo type

[ ] No fabricated source claims exist

[ ] No fabricated API claims exist

[ ] No fabricated download claims exist

[ ] No fabricated licensing claims exist

[ ] Public visibility is not treated as reuse permission

[ ] Commercial data limitations are clearly documented

[ ] Representative or proxy values are clearly labelled

[ ] Unknown information is marked NEEDS OFFICIAL VERIFICATION

[ ] Priority counts are mathematically correct

[ ] MVP category counts are mathematically correct

[ ] Every field appears exactly once in priority categories

[ ] Every field appears exactly once in MVP categories

[ ] No SQL was created

[ ] No database was created

[ ] No application code was created

[ ] No Docker configuration was created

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

Do not claim:

- API AVAILABLE
- DOWNLOAD AVAILABLE
- OPEN DATA
- FREE REUSE
- REAL-TIME DATA

unless supported by the official source.

If uncertain:

Use NEEDS OFFICIAL VERIFICATION.

---

# PORTS IN SCOPE

Research the following Indian East Coast ports/port areas:

1. Paradip
2. Visakhapatnam
3. Gangavaram
4. Gopalpur
5. Dhamra
6. Haldia
7. Sagar / Sandheads

IMPORTANT:

Validate whether:

- each is legally/operationally a port,
- a port authority area,
- an anchorage,
- a pilotage area,
- or another maritime operational area.

Do not force all entities into the same classification.

Clearly document the classification.

---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

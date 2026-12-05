# NAVIGATE AI — PHASE 1 BATCH 3A: Origin Port Data Research

---
# PROJECT INFORMATION

**Project Name:** NAVIGATE AI

**SIH 2026 Problem Statement ID:** 26006

**Phase:** PHASE 1 BATCH 3A — Origin Port Data Research

**Task:** Research and document origin port data relevant to NAVIGATE AI cargo decision-support.

---

# CRITICAL RESEARCH RULE — BATCH 3A

**RESEARCH ONLY THE ASSIGNED CATEGORY:**

Origin Port Data

**DO NOT research or create documentation for:**

- Indian East Coast Origin Port Data (already researched in Batch 2)
- Route Data
- Freight Rate Data
- Market Indicator Data
- Port Congestion Data
- Weather and Seasonality

After completing the BATCH 3A documents:

**STOP.**

Do not automatically continue to another category.

---

# CRITICAL DATA RULES

## RULE: PORT-LEVEL vs TERMINAL-LEVEL vs BERTH-LEVEL vs COUNTRY-LEVEL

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
- country

**A value for one berth must NOT automatically be presented as the value for the entire port.**

**DO NOT** use country-level trade evidence as port-level export evidence.

---

# PART 1 — ORIGIN PORT DATA REQUIREMENTS

Identify fields relevant to NAVIGATE AI.

## Possible Fields

### Identification:

- origin_port_name
- country
- port_code
- port_classification
- governing_organization
- operator
- latitude
- longitude

### Cargo Relevance:

- cargo_name
- cargo_category
- export_relevance
- cargo_handling_capability
- terminal_name
- cargo_evidence_level

### Infrastructure:

- terminal_type
- berth_information
- channel_information
- vessel_constraints
- draft_information
- loa_constraints

### Data Quality:

- source
- source_type
- observation_date
- last_updated
- verification_status
- data_level

**Every field must be assigned a priority: HIGH, MEDIUM, or LOW.**

**Clearly distinguish:**

- PORT-LEVEL FIELD
- TERMINAL-LEVEL FIELD
- BERTH-LEVEL FIELD
- COUNTRY-LEVEL FIELD

---

# PART 2 — COUNTRY AND PORT CANDIDATE ANALYSIS

For every country: Australia, Indonesia, Mozambique, South Africa, Brazil, Russia, Oman

Document:

- country relevance to the NAVIGATE AI cargo scope
- candidate ports researched
- evidence level
- recommended ports
- ports excluded from MVP and why

## Important Rules:

- Do not use unsupported percentages
- Do not claim "Country X supplies Y%" unless supported by an appropriate source, period, methodology, and commodity classification
- Country-level trade evidence must NOT be treated as port-level export evidence
- Initial candidate ports are RESEARCH CANDIDATES only — NOT pre-verified facts

---

# PART 3 — PORT CLASSIFICATION TABLE

Create:

| Country | Port / Area | Classification | Governing / Operating Organization | Cargo Relevance | Evidence Level | Verification Status | Notes |

Use evidence levels:

- PORT-LEVEL CONFIRMED
- TERMINAL-LEVEL CONFIRMED
- COUNTRY-LEVEL ONLY
- PARTIALLY CONFIRMED
- UNKNOWN

**Do not convert COUNTRY-LEVEL ONLY evidence into PORT-LEVEL evidence.**

---

# PART 4 — CARGO-PORT RELEVANCE MATRIX

Create a matrix for:

Coking Coal, Thermal Coal, Iron Ore, Limestone, Dolomite

| Origin Port | Coking Coal | Thermal Coal | Iron Ore | Limestone | Dolomite | Evidence Level | Source | Limitation |

Possible values:

- EXPLICITLY SUPPORTED
- GENERAL BULK CAPABILITY ONLY
- TERMINAL-SPECIFIC
- COUNTRY-LEVEL ONLY
- UNKNOWN
- NOT RECOMMENDED FOR MVP

**IMPORTANT:** Do not assume bulk cargo means all cargoes.

---

# PART 5 — INFRASTRUCTURE AND VESSEL CONSTRAINTS

Research information useful for vessel recommendation.

Possible data:

- berth restrictions
- channel restrictions
- draft limitations
- LOA limitations
- beam limitations
- terminal limitations
- cargo-specific restrictions

For every value document:

VALUE OR RANGE | CONTEXT | DATA LEVEL: PORT / TERMINAL / BERTH / CHANNEL | SOURCE | DATE CONTEXT | VERIFICATION STATUS

**IMPORTANT:** Never present a terminal value as a universal port value.

---

# PART 6 — SOURCE RESEARCH TABLE

Create:

| Source Name | Organization | Official Website | What It Provides | NAVIGATE AI Fields Supported | Access Type | API Available | Download Format | Update Frequency | License / Terms Status | Limitations | Verification Status |

**IMPORTANT:** Do not fabricate unknown information. Use NEEDS OFFICIAL VERIFICATION.

---

# PART 7 — DETAILED SOURCE PROFILES

Create detailed profiles for the most useful sources.

Each profile must include:

SOURCE NAME | ORGANIZATION | OFFICIAL WEBSITE | WHAT DATA IT PROVIDES | NAVIGATE AI FIELDS SUPPORTED | ACCESS TYPE | API AVAILABLE | DOWNLOAD FORMAT | UPDATE FREQUENCY | LICENSE / TERMS STATUS | LIMITATIONS | MVP RECOMMENDATION

Prioritize official sources.

---

# PART 8 — STATIC VS DYNAMIC ORIGIN PORT DATA

Separate:

STATIC / SLOW-CHANGING DATA

Examples:

- port identity
- country
- classification
- location
- general terminal existence
- broad documented cargo capability

DYNAMIC / TIME-SENSITIVE DATA

Examples:

- declared draft
- berth availability
- port restrictions
- loading queue
- terminal operating status
- navigation restrictions

**Do not claim dynamic information is available unless a legitimate source has been identified.**

---

# PART 9 — ORIGIN PORT DATA GAP ANALYSIS

For every important field create:

| Field | Availability | Best Source | Limitation | MVP Solution | Verification Status |

Use availability values such as:

- AVAILABLE
- PARTIALLY AVAILABLE
- TERMINAL-SPECIFIC
- DYNAMIC / TIME-SENSITIVE
- COMMERCIAL DATA
- NEEDS VERIFICATION
- NOT RECOMMENDED FOR MVP

**Do not invent data to fill gaps.**

---

# PART 10 — MVP ORIGIN PORT RECOMMENDATION

Recommend a LIMITED set of origin ports.

Do not recommend ports simply because they are famous.

Each recommended port must have a documented reason.

For each MVP port provide:

- Country
- Port / Area
- Relevant cargo(es)
- Evidence level
- Why useful for MVP
- Key limitation
- Verification status

Clearly separate:

- MUST HAVE
- NICE TO HAVE
- FUTURE / PRODUCTION

Every selected data field must appear exactly once.

---

# PART 11 — PORT-SPECIFIC LIMITATIONS

For every recommended MVP origin port document:

- cargo evidence limitations
- infrastructure limitations
- vessel constraint limitations
- dynamic data limitations
- source limitations
- reuse/licensing limitations

**Do not claim complete operational coverage.**

---

# PART 12 — NAVIGATE AI MVP RECOMMENDATION

Define the safest Origin Port Data scope.

MVP SAFE DATA:

Only include information supported by legitimate sources.

Examples may include:

- port identity
- country
- location
- documented classification
- documented cargo relevance
- source context

MVP CONDITIONAL DATA:

Examples:

- terminal-specific constraints
- periodically updated infrastructure values

FUTURE / PRODUCTION:

Examples:

- live vessel queues
- real-time berth availability
- live loading schedules
- commercial port intelligence

---

# PART 13 — FINAL QUALITY CHECKLIST

Before completion verify:

[ ] Every country was researched independently
[ ] Every port was researched independently
[ ] Country-level trade evidence was not treated as port-level evidence
[ ] No unsupported country percentages were used
[ ] No cargo relevance was assumed
[ ] Bulk cargo does not automatically mean all cargoes
[ ] Port-level and terminal-level values separated
[ ] Terminal-level and berth-level values separated
[ ] Draft terminology remains context-specific
[ ] Static and dynamic data separated
[ ] Source access claims not fabricated
[ ] API claims not fabricated
[ ] Download claims not fabricated
[ ] Licensing claims not fabricated
[ ] Commercial data clearly identified
[ ] Unknown information marked NEEDS OFFICIAL VERIFICATION
[ ] Field priority counts are mathematically correct
[ ] MVP category counts are mathematically correct
[ ] Every field appears exactly once in priority categories
[ ] Every field appears exactly once in MVP categories
[ ] No SQL created
[ ] No database created
[ ] No application code created
[ ] No Docker files created
[ ] Route Data research was NOT started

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
- REAL-TIME DATA
- DOWNLOAD AVAILABLE
- OPEN DATA
- FREE REUSE

unless officially supported.

Publicly visible information does NOT automatically mean it can be reused as open data.

---

# PORTS IN SCOPE

Research the following origin ports/areas relevant to the five cargo categories:

Document each port's classification, cargo relevance, and evidence level independently.

Do not force all entities into the same classification.

Clearly document the classification.

---

# SOURCE LIST FOR BATCH 3A

*(To be populated during research)*

| Source Name | Organization | Access Type | Verification Status |
| ----------- | ------------ | ----------- | ------------------- |
| | | | |

---

---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

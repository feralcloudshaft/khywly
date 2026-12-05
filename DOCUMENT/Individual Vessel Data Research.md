# NAVIGATE AI — PHASE 1 BATCH 1: Individual Vessel Data Research

---

# PROJECT INFORMATION

**Project Name:** NAVIGATE AI

**SIH 2026 Problem Statement ID:** 26006

**Phase:** PHASE 1 BATCH 1 — Individual Vessel Data Research

**Task:** Research and document individual vessel specifications relevant to NAVIGATE AI freight forecasting and vessel chartering decisions.

---

# CURRENT PROJECT STATUS

**Category 3 — Cargo Data:** COMPLETED

**Categories 1-2 — Vessel Data:** IN PROGRESS (BATCH 1)

**Categories 4-10:** NOT YET COMPLETED

---

# CRITICAL RESEARCH RULE — BATCH 1

**RESEARCH ONLY THE TWO ASSIGNED CATEGORIES:**

1. Vessel Type Data (already completed in Document 1)
2. Individual Vessel Data (being completed now)

**DO NOT research or create documentation for:**
- Indian East Coast Port Data
- Origin Port Data
- Route Data
- Freight Rate Data
- Market Indicator Data
- Port Congestion Data
- Weather and Seasonality

After completing both BATCH 1 documents:

**STOP.**

Do not automatically continue to another category.

---

# CRITICAL DATA RULE — VESSEL TYPE vs INDIVIDUAL VESSEL

**DO NOT** confuse Vessel Type Data with Individual Vessel Data.

**VESSEL TYPE DATA** means typical characteristics of vessel classes.

**INDIVIDUAL VESSEL DATA** means specifications of a specific vessel.

## Key Distinctions

| Aspect | Vessel Type Data | Individual Vessel Data |
| ------ | ---------------- | -------------------- |
| **Focus** | Class/characteristics of vessel categories | Specifications of individual vessels |
| **Examples** | Handysize, Supramax, Capesize | IMO number, vessel name, DWT, etc. |
| **Data Nature** | Representative ranges, class characteristics | Vessel-specific values |
| **Use in MVP** | Chartering recommendations, type selection | Voyage planning, port compatibility |

**DO NOT** use fleet averages as individual vessel specifications.

**DO NOT** claim vessel class characteristics apply exactly to every vessel.

---

# CRITICAL IMO NUMBER RULE

The IMO number is a unique vessel identifier.

**DO NOT** describe it as "just a vessel number"

**DO NOT** confuse it with:
- MMSI (Maritime Mobile Service Identity)
- Call Sign
- Registry Number
- IMO Organization Number

**CLEARLY DISTINGUISH** these identifiers in all documentation.

---

# CRITICAL AIS DATA RULE

**DO NOT** confuse AIS information with vessel registry data.

AIS may provide:
- vessel position (real-time/position reporting)
- movement (voyage tracking)
- course
- speed
- timestamp
- port calls

AIS does **NOT** automatically provide:
- complete vessel specification dataset
- authoritative technical specifications
- freely reusable data simply because it is visible on a website

**CLEARLY DISTINGUISH:**
- REAL-TIME POSITION DATA
- from
- VESSEL TECHNICAL SPECIFICATION DATA

---

# PART 1 — INDIVIDUAL VESSEL DATA REQUIREMENTS

Research relevant fields for individual vessel data needs.

## Potential Fields

### IDENTIFICATION:

- imo_number
- vessel_name
- previous_vessel_names
- vessel_type
- vessel_subtype

### TECHNICAL:

- dwt (deadweight tonnage)
- gross_tonnage
- net_tonnage
- loa (length overall)
- beam
- draft
- year_built

### REGISTRY:

- flag
- port_of_registry
- builder
- classification_society

### OPERATIONAL:

- vessel_status
- owner
- operator
- manager

### DATA QUALITY:

- source
- observation_date
- last_updated
- verification_status

## Priority Assignment

Assign each field:

HIGH — Essential for MVP vessel identification and chartering decisions
MEDIUM — Useful for vessel analysis but not essential for MVP
LOW — Nice to have; requires commercial data or specific vessel research

**Priority counts must be mathematically correct** and match the total unique fields documented.

**IMPORTANT:** Do not automatically include every field. Validate usefulness for NAVIGATE AI.

---

# PART 2 — INDIVIDUAL VESSEL DATA SOURCES

Research legitimate sources for individual vessel specifications.

## Possible Source Categories

- official registries
- Equasis ( vessel visibility system)
- classification society information
- port state control records
- commercial fleet databases
- commercial maritime intelligence providers
- AIS providers

## Critical Distinction

**FREE BASIC INFORMATION** vs **COMMERCIAL FULL SPECIFICATION DATA**

**DO NOT** claim a commercial source is free.

**DO NOT** imply that full vessel specifications are freely available unless officially confirmed.

---

# PART 3 — SOURCE COMPARISON TABLE

| Source | Organization | Data Provided | Access Type | API | Download | License Status | Limitations | Verification Status |
| -------- | ------------ | -------------- | ----------- | --- | -------- | ------------- | ----------- | ------------------- |

**IMPORTANT:** Do not fabricate API access or download permissions.

If uncertain access status, use: **NEEDS OFFICIAL VERIFICATION**

---

# PART 4 — INDIVIDUAL VESSEL FIELD AVAILABILITY

| Field | Best Potential Source | Public Availability | Commercial Availability | Limitation | MVP Recommendation |

**DO NOT** hide commercial data limitations.

**DO NOT** claim public availability if the source requires commercial license.

---

# PART 5 — IMO NUMBER AND IDENTIFIER ANALYSIS

Explain the differences between vessel identifiers:

- **IMO Number**: Unique vessel identifier (9-digit number administered by IMO)
- **MMSI**: Maritime Mobile Service Identity (typically 9-digit, used for AIS communication)
- **Call Sign**: Vessel radio call sign (assigned by national administration)
- **Registry Number**: National registry identification number

**CLEARLY DOCUMENT** their differences and do not confuse them.

**DO NOT** treat these identifiers as interchangeable.

---

# PART 6 — AIS VS VESSEL REGISTRY DATA

Create a comparison of data types.

| Data Type | AIS | Vessel Registry | Commercial Fleet Database |
| --------- | ----------- | --------------- | ------------------------ |

**Explain:**

- technical specifications
- real-time position
- historical movement
- vessel identity
- ownership information
- data licensing

**KEY POINT:** AIS provides position and movement data; vessel registries provide ownership and technical specification data; commercial databases may combine both but often require licensing.

**DO NOT** assume AIS data is freely reusable simply because it is visible on a website.

---

# PART 7 — DETAILED SOURCE PROFILES

Create detailed profiles for the most useful sources.

## Profile Template

### SOURCE NAME

### ORGANIZATION

### OFFICIAL WEBSITE

### WHAT DATA IT PROVIDES

### NAVIGATE AI FIELDS SUPPORTED

### ACCESS TYPE

### API AVAILABLE

### DOWNLOAD FORMAT

### UPDATE FREQUENCY

### LICENSE / TERMS STATUS

### LIMITATIONS

### MVP RECOMMENDATION

---

# PART 8 — DATA GAP ANALYSIS

For every required field:

| Field | Availability | Best Source | Limitation | MVP Solution | Verification Status |

**Allowed availability values:**
- AVAILABLE
- PARTIALLY AVAILABLE
- COMMERCIAL DATA
- NEEDS VERIFICATION
- NOT RECOMMENDED FOR MVP

**DO NOT** pretend unavailable data exists.

**DO NOT** use an availability value if the data cannot be supported by the source.

---

# PART 9 — MVP DATASET RECOMMENDATION

Divide fields into:

MUST HAVE — Essential for MVP vessel identification and chartering
NICE TO HAVE — Useful but not essential for MVP
FUTURE / PRODUCTION — Requires commercial data, APIs, or production implementation

**Every field must appear exactly once.**

**Validate:**
MUST HAVE + NICE TO HAVE + FUTURE = TOTAL UNIQUE FIELDS

---

# PART 10 — FINAL VALIDATION CHECKLIST

Before completing BATCH 1, verify:

[ ] Vessel Type Data and Individual Vessel Data are clearly separated
[ ] No vessel class average is presented as a vessel-specific value
[ ] No AIS position data is confused with vessel specifications
[ ] IMO numbers are correctly distinguished from MMSI and call signs
[ ] No fabricated source claims exist
[ ] No fabricated API claims exist
[ ] No fabricated download claims exist
[ ] No fabricated licensing claims exist
[ ] Public visibility is not treated as reuse permission
[ ] Commercial data limitations are clearly documented
[ ] All representative ranges are clearly labelled
[ ] Field counts are mathematically correct
[ ] No duplicate fields exist inside each document's MVP categories
[ ] Every field belongs to exactly one MVP category
[ ] Unknown information is marked NEEDS OFFICIAL VERIFICATION
[ ] No SQL has been created
[ ] No database has been created
[ ] No application code has been created
[ ] No Docker configuration has been created

---

# FINAL STATUS

**STATUS:** READY FOR HUMAN REVIEW (pending Batch 1 Validation document)

**STOP CONDITION:**

After completing both BATCH 1 documents:
1. Vessel Type Data Research.md (Document 1 — COMPLETED)
2. Individual Vessel Data Research.md (Document 2 — COMPLETED)

Create the Batch 1 Validation document, then STOP.

**DO NOT** proceed to Indian East Coast Port Data, Origin Port Data, Route Data, or any other Phase 1 category.

This is strictly: PHASE 1 BATCH 1 — VESSEL DATA RESEARCH ONLY.

---

---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

# NAVIGATE AI — PHASE 1 BATCH 1: Vessel Type Data Research

---

# PROJECT INFORMATION

**Project Name:** NAVIGATE AI

**SIH 2026 Problem Statement ID:** 26006

**Phase:** PHASE 1 BATCH 1 — Vessel Type Data Research

**Task:** Research and document vessel categories relevant to NAVIGATE AI freight forecasting and vessel chartering decisions.

---

# CURRENT PROJECT STATUS

**Category 3 — Cargo Data:** COMPLETED

**Categories 1-2 — Vessel Data:** IN PROGRESS (BATCH 1)

**Categories 4-10:** NOT YET COMPLETED

---

# CRITICAL RESEARCH RULE — BATCH 1

**RESEARCH ONLY THE TWO ASSIGNED CATEGORIES:**

1. Vessel Type Data
2. Individual Vessel Data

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

# CRITICAL DATA RULES

## RULE: VESSEL TYPE DATA vs INDIVIDUAL VESSEL DATA

**VESSEL TYPE DATA** means typical characteristics of vessel classes.

Examples of vessel types:
- Handysize
- Handymax
- Supramax
- Ultramax
- Panamax
- Kamsarmax
- Post-Panamax
- Capesize
- Newcastlemax

**INDIVIDUAL VESSEL DATA** means specifications of a specific vessel.

Examples:
- IMO number
- vessel name
- DWT
- gross tonnage
- LOA
- beam
- draft
- year built
- flag
- operational status

**DO NOT** use fleet averages as individual vessel specifications.

**DO NOT** claim vessel class characteristics apply exactly to every vessel.

**CLEARLY LABEL:**
- typical range
- representative value
- class characteristic
- vessel-specific value
- estimated/proxy value

---

# CRITICAL IMO NUMBER RULE

The IMO number is a unique vessel identifier.

**DO NOT** describe it as "just a vessel number"

**DO NOT** confuse it with:
- MMSI
- Call Sign
- Registry Number
- IMO Organization Number

**CLEARLY DISTINGUISH** these identifiers.

---

# CRITICAL AIS DATA RULE

**DO NOT** confuse AIS information with vessel registry data.

AIS may provide:
- vessel position
- movement
- course
- speed
- timestamp
- port calls

AIS does **NOT** automatically provide a complete, authoritative vessel specification dataset.

**CLEARLY DISTINGUISH:**
- REAL-TIME POSITION DATA
- from
- VESSEL TECHNICAL SPECIFICATION DATA

AIS does **NOT** automatically provide freely reusable data simply because it is visible on a website.

---

# PART 1 — VESSEL TYPE DATA REQUIREMENTS

Identify all relevant fields for NAVIGATE AI's vessel type data needs.

## Possible Fields

- vessel_type
- vessel_subtype
- typical_dwt_min
- typical_dwt_max
- typical_deadweight_range
- typical_capacity_range
- typical_loa_range
- typical_beam_range
- typical_draft_range
- common_cargo_types
- operational_characteristics
- port_access_constraints
- canal_constraints
- cargo_suitability_notes
- classification_source
- source
- observation_or_reference_date

## Priority Assignment

Assign each field:

HIGH — Essential for MVP vessel type classification and chartering recommendations
MEDIUM — Useful for vessel type analysis but not essential for MVP
LOW — Nice to have; requires commercial data or vessel-specific information

**Priority counts must be mathematically correct** and match the total unique fields documented.

---

# PART 2 — VESSEL TYPE CLASSIFICATION

Research and document vessel categories relevant to NAVIGATE AI.

## Potential Vessel Categories

- Handysize
- Handymax
- Supramax
- Ultramax
- Panamax
- Kamsarmax
- Post-Panamax
- Capesize
- Newcastlemax

## Important Note on Classifications

These categories may overlap depending on industry definitions.

**DO NOT** present all boundaries as universal laws.

**CLEARLY STATE** that vessel size classifications can vary by:
- industry source
- commercial usage
- port terminology
- charter market terminology

## Representative Characteristics Table

| Vessel Type | Typical DWT Range | Typical LOA Range | Typical Beam Range | Typical Draft Range | Common Cargo Types | Important Limitations | Verification Status |
| ----------- | ---------------- | ---------------- | ---------------- | ---------------- | ---------------- | ------------------- | ------------------- |

**IMPORTANT:**
- Do not invent ranges
- If ranges differ between authoritative sources, document the difference
- If only representative industry ranges are available, clearly label them as REPRESENTATIVE RANGE (not UNIVERSAL SPECIFICATION)

---

# PART 3 — SOURCE RESEARCH TABLE

Research potential sources for vessel type data.

## Possible Source Categories

- International maritime organizations
- UN maritime publications
- Official maritime authorities
- Classification societies (Lloyd's Register, DNV, ABS, etc.)
- Commercial maritime intelligence providers

## Source Research Table

| Source Name | Organization | Official Website | What It Provides | NAVIGATE AI Fields Supported | Access Type | API Available | Download Format | Update Frequency | License/Terms Status | Limitations | Verification Status |
| ----------- | ------------ | ---------------- | -------------- | -------------------------- | ----------- | ------------- | --------------- | ---------------- | -------------------- | ----------- | ------------------- |

**IMPORTANT RULE:**
- **DO NOT** fabricate API access
- **DO NOT** claim download availability unless confirmed
- **DO NOT** claim "FREE REUSE" unless officially supported
- If uncertain, use: **NEEDS OFFICIAL VERIFICATION**

---

# PART 4 — DETAILED SOURCE PROFILES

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

# PART 5 — DATA QUALITY AND LIMITATIONS

Explain important limitations for vessel type data:

1. Vessel classifications are not always universal — different sources may use different boundaries
2. Typical vessel class ranges do not represent every individual vessel — there is always variation
3. Commercial data providers may have better coverage but require licensing
4. **Public visibility does not automatically mean reuse permission**
5. Historical vessel specifications may change or require date context
6. Vessel type terminology may differ between sources
7. Some fields may only be available as representative ranges

**KEY PRINCIPLE:** Always document conditions and limitations. Never present proxy data as actual operational data.

---

# PART 6 — DATA GAP ANALYSIS

Create a field-level gap analysis.

| Field | Availability | Best Source | Limitation | MVP Solution | Verification Status |
| ---- | ------------ | ----------- | ---------- | ------------ | ------------------- |

**Allowed availability values:**
- AVAILABLE
- PARTIALLY AVAILABLE
- COMMERCIAL DATA
- NEEDS VERIFICATION
- NOT RECOMMENDED FOR MVP

**DO NOT** pretend unavailable data exists.

**DO NOT** use an availability value if the data cannot be supported by the source.

---

# PART 6 — MVP DATASET RECOMMENDATION

Divide fields into:

MUST HAVE — Essential for MVP vessel type classification and chartering recommendations
(NEW: 10 fields — see Field Reconciliation Table below)

NICE TO HAVE — Useful but not essential for MVP
(NEW: 11 fields — see Field Reconciliation Table below)

FUTURE / PRODUCTION — Requires commercial data, APIs, or production implementation
(NEW: 7 fields — see Field Reconciliation Table below)

**Every field must appear exactly once.**

**Validate:**
MUST HAVE + NICE TO HAVE + FUTURE = TOTAL UNIQUE FIELDS

**Clearly explain** why each MUST HAVE field is necessary for the MVP.

---

## FIELD RECONCILIATION TABLE

| Field Name | Priority | MVP Category | Notes |
| ---------- | -------- | ------------ | ----- |
| vessel_type | HIGH | MUST HAVE | Core vessel type identification |
| cargo_suitability_notes | HIGH | MUST HAVE | Essential for charter matching |
| typical_dwt_range | HIGH | MUST HAVE | Key for capacity planning |
| typical_loa_range | HIGH | MUST HAVE | Key for port access |
| typical_draft_range | HIGH | MUST HAVE | Key for draft restrictions |
| typical_beam_range | HIGH | MUST HAVE | Key for beam restrictions |
| port_access_constraints | HIGH | MUST HAVE | Route planning support |
| canal_constraints | HIGH | MUST HAVE | Route planning support |
| cargo_priority_notes | HIGH | MUST HAVE | Cargo priority documentation |
| cargo_transfer_notes | HIGH | MUST HAVE | Cargo transfer operation notes |
| classification_source | MEDIUM | NICE TO HAVE | Source documentation |
| source | MEDIUM | NICE TO HAVE | Data origin tracking |
| observation_or_reference_date | MEDIUM | NICE TO HAVE | Temporal context |
| vessel_subtype | MEDIUM | NICE TO HAVE | Sub-class detail |
| common_cargo_types | MEDIUM | NICE TO HAVE | Cargo type information |
| operational_characteristics | MEDIUM | NICE TO HAVE | Operational notes |
| port_access_notes | MEDIUM | NICE TO HAVE | Port access detail |
| draft_range_notes | MEDIUM | NICE TO HAVE | Draft range documentation |
| beam_range_notes | MEDIUM | NICE TO HAVE | Beam range details |
| cargo_type_notes | MEDIUM | NICE TO HAVE | Cargo type specifics |
| trading_notes | LOW | FUTURE | Trading characteristic notes |
| routing_notes | LOW | FUTURE | Route planning notes |
| specification_notes | LOW | FUTURE | Specification detail notes |
| compliance_notes | LOW | FUTURE | Regulatory compliance notes |
| insurance_notes | LOW | FUTURE | Insurance consideration notes |
| environmental_notes | LOW | FUTURE | Environmental restriction notes |
| berthing_notes | MEDIUM | NICE TO HAVE | Berthing requirement notes |
| cargo_handling_notes | LOW | FUTURE | Cargo handling notes |

**Verification: HIGH (10) + MEDIUM (11) + LOW (7) = 28 = MUST HAVE (10) + NICE TO HAVE (11) + FUTURE (7) = 28 ✓**

Every field appears exactly once across all MVP categories.

# PART 7 — FINAL VALIDATION CHECKLIST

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

**STATUS:** READY FOR HUMAN REVIEW (pending completion of Individual Vessel Data Research.md)

**STOP CONDITION:**

After completing both BATCH 1 documents (Vessel Type Data Research.md AND Individual Vessel Data Research.md), create the Batch 1 Validation document, then STOP.

**DO NOT** proceed to Indian East Coast Port Data, Origin Port Data, Route Data, or any other Phase 1 category.

This is strictly: PHASE 1 BATCH 1 — VESSEL DATA RESEARCH ONLY.

---

---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

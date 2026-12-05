# NAVIGATE AI — PHASE 1 BATCH 4: Freight Rate Data Research

---

# PROJECT INFORMATION

**Project Name:** NAVIGATE AI

**SIH 2026 Problem Statement ID:** 26006

**Phase:** PHASE 1 BATCH 4 — Freight Rate Data Research

**Task:** Research the data requirements and data sources needed for freight-rate decision support in NAVIGATE AI.

---

# CRITICAL RESEARCH RULE — BATCH 4

**RESEARCH ONLY THE ASSIGNED CATEGORY:**

Freight Rate Data

**DO NOT research or create documentation for:**

- Market Indicator Data
- Port Congestion Data
- Weather and Seasonality

After completing the BATCH 4 documents:

**STOP.**

Do not automatically continue to another category.

---

# CRITICAL DATA DISTINCTION RULES

## RULE: FREIGHT RATE ≠ COMMODITY PRICE

**DO NOT** treat freight rate and commodity price as the same thing.

These are separate concepts.

- **Freight Rate**: Cost of transporting cargo from origin to destination
- **Commodity Price**: Price of the cargo itself (e.g., per tonne of coal)

## RULE: FREIGHT INDICATOR ≠ ACTUAL FIXTURE RATE

**DO NOT** treat an index or benchmark as necessarily representing the exact freight rate for a particular shipment.

- **Freight Index**: Broad market indication
- **Fixture Rate**: Specific agreed rate for a voyage

Actual freight may depend on:
- vessel size
- cargo quantity
- cargo type
- origin port
- destination port
- route
- distance
- loading rate
- discharge rate
- laytime
- port charges
- bunker costs
- canal costs
- vessel availability
- market conditions
- contract terms
- date
- charter type

---

# PART 1 — FREIGHT RATE DATA REQUIREMENTS

Identify freight-related fields useful for NAVIGATE AI.

## Possible Identification Fields:

- freight_reference_id
- observation_date
- source
- source_type
- verification_status

## Route Context:

- origin_port
- destination_port
- route_reference
- route_region
- voyage_context

## Vessel Context:

- vessel_type
- vessel_size_category
- dwt_range

## Cargo Context:

- cargo_name
- cargo_category
- cargo_quantity

## Rate Context:

- freight_rate
- freight_rate_currency
- rate_unit
- rate_type
- charter_type
- index_name
- index_value

## Cost Context:

- bunker_cost_context
- port_cost_context
- canal_cost_context

## Data Quality:

- data_date
- methodology
- source_access_type
- license_status
- confidence_or_limitation_note

**Important:** Do not automatically include all proposed fields. Determine the actual fields needed. Assign every field: HIGH, MEDIUM, or LOW.

---

# PART 2 — FREIGHT DATA TYPE CLASSIFICATION

Clearly distinguish the following types:

## TYPE A — ACTUAL FIXTURE DATA

Example: A documented charter fixture or voyage agreement.

## TYPE B — SPOT MARKET INDICATOR

Example: A market indication for a particular route, vessel segment, or period.

## TYPE C — FREIGHT INDEX

Example: An index representing broader market conditions.

## TYPE D — TIME CHARTER EQUIVALENT

Example: A calculated daily earnings indicator.

## TYPE E — TIME CHARTER RATE

Example: A rate associated with chartering a vessel for time.

## TYPE F — VOYAGE CHARTER RATE

Example: A rate associated with a specific voyage context.

## TYPE G — DERIVED / CALCULATED VALUE

Example: A value calculated from legitimate underlying data.

**Important:** Do not treat these types as interchangeable.

---

# PART 3 — FREIGHT RATE UNIT ANALYSIS

Research and document common units.

Possible examples:
- USD per metric tonne
- USD per tonne
- USD per day
- Lump-sum amount
- Index points

For every unit document:
- what it represents
- typical context
- whether it can be directly compared
- conversion limitations

**Important:** Do NOT automatically convert USD/day into USD/tonne. Such conversion may require assumptions about vessel capacity, voyage duration, utilization, loading/discharge time, bunker costs, and other voyage costs.

---

# PART 4 — CHARTER TYPE ANALYSIS

Clearly distinguish:

## VOYAGE CHARTER

## TIME CHARTER

## BAREBOAT CHARTER

Document:
- what the data represents
- what costs may be included or excluded
- comparison limitations
- suitability for NAVIGATE AI

**Important:** Do NOT present all charter types as directly comparable.

---

# PART 5 — FREIGHT DATA SOURCE RESEARCH TABLE

Research potential sources.

Potential source categories include:
1. Official/public maritime statistics
2. Exchange or index organizations
3. Industry associations
4. Government shipping organizations
5. Commercial maritime intelligence providers
6. Freight market reporting services

For each source document:

| Source Name | Organization | Official Website | What Data It Provides | NAVIGATE AI Fields Supported | Freight Data Type | Access Type | API Available | Download Format | Update Frequency | License / Terms Status | Limitations | Verification Status |

**Important:** Do NOT fabricate:
- API availability
- free access
- open data status
- download availability
- real-time access
- update frequency
- licensing rights

If uncertain: NEEDS OFFICIAL VERIFICATION.

---

# PART 6 — DETAILED SOURCE PROFILES

Create detailed profiles for the most relevant freight-related sources.

Prioritize authoritative sources. Commercial sources must be clearly identified.

Each profile must include:

SOURCE NAME | ORGANIZATION | OFFICIAL WEBSITE | WHAT DATA IT PROVIDES | FREIGHT DATA TYPE | NAVIGATE AI FIELDS SUPPORTED | ACCESS TYPE | API AVAILABLE | DOWNLOAD FORMAT | UPDATE FREQUENCY | LICENSE / TERMS STATUS | LIMITATIONS | MVP RECOMMENDATION

---

# PART 7 — ROUTE-SPECIFIC FREIGHT DATA

Research the difference between:

GENERAL MARKET INDICATORS

and

ROUTE-SPECIFIC FREIGHT DATA.

Possible route context:
Origin + Destination + Vessel Segment + Cargo Context + Date = Freight Data Context

**Important:** Do NOT create actual freight estimates. Do NOT invent route rates. Do NOT assume that a general freight index gives the exact rate between two specific ports.

---

# PART 8 — STATIC VS DYNAMIC FREIGHT DATA

Clearly separate:

## STATIC / REFERENCE DATA:

Examples:
- rate definitions
- index methodology
- vessel category definitions
- charter type definitions

## HISTORICAL DATA:

Examples:
- historical freight indices
- historical market indicators
- historical reported rates

## CURRENT / DYNAMIC DATA:

Examples:
- current spot indications
- current fixture information
- current freight quotes
- live market assessments

**Important:** Current and dynamic freight information may be commercial, licensed, delayed, restricted. Do NOT automatically include dynamic data in the MVP.

---

# PART 9 — FREIGHT DATA GAP ANALYSIS

For every important field create:

| Field | Availability | Best Source | Freight Data Type | Limitation | MVP Solution | Verification Status |

Use availability values such as:
- AVAILABLE
- PARTIALLY AVAILABLE
- HISTORICAL
- COMMERCIAL DATA
- DYNAMIC / TIME-SENSITIVE
- DERIVED
- NEEDS OFFICIAL VERIFICATION
- NOT RECOMMENDED FOR MVP

**Important:** Do NOT invent freight values to fill gaps.

---

# PART 10 — FREIGHT RATE COMPARABILITY RULES

Document why two freight values may not be directly comparable.

Possible differences:
- different vessel class
- different vessel size
- different DWT
- different route
- different cargo
- different loading conditions
- different discharge conditions
- different date
- different charter type
- different rate unit
- different included costs
- different market methodology

Create clear comparison rules.

**Important:** NAVIGATE AI must not compare incompatible freight values without appropriate context.

---

# PART 11 — CONCEPTUAL FREIGHT DECISION CONTEXT

DOCUMENTATION ONLY.

Do NOT build an algorithm.

Describe conceptually:

Cargo + Cargo Quantity + Origin + Destination + Vessel Category + Route Context + Freight Data Type + Observation Date + Rate Unit = FREIGHT DECISION-SUPPORT CONTEXT

**Important:** This is NOT:
- a price prediction model
- a quotation engine
- a contract pricing tool

---

# PART 12 — NAVIGATE AI MVP FREIGHT DATA RECOMMENDATION

Define the safest MVP scope.

## MUST HAVE:

Only information that can be legitimately sourced and clearly contextualized.

Potential examples may include:
- freight data type
- observation date
- vessel category
- route context
- rate unit
- source
- verification status
- methodology context

## NICE TO HAVE:

Examples:
- historical benchmark data
- index information
- charter type
- market segment context
- derived comparison context

## FUTURE / PRODUCTION:

Examples:
- real-time spot assessments
- commercial fixture databases
- live broker quotes
- premium route-specific freight intelligence
- automated freight forecasting

**Important:** Do NOT automatically use these examples. Determine the correct field list based on research. Every selected field must appear exactly once.

---

# PART 13 — FREIGHT DATA LIMITATIONS

Document clearly:

1. Freight rate ≠ commodity price.
2. Index value ≠ actual fixture rate.
3. Historical value ≠ current market quote.
4. Voyage charter ≠ time charter.
5. USD/day ≠ USD/tonne without methodology.
6. Vessel class alone does not determine freight.
7. Route alone does not determine freight.
8. Actual rates may be commercially confidential.
9. Dynamic market information can change quickly.
10. Commercial freight intelligence may require licensing.
11. Freight comparison requires date context.
12. A decision-support value is not a binding quote.

---

# PART 14 — FINAL QUALITY CHECKLIST

Before completion verify:

[ ] Freight rate clearly separated from commodity price
[ ] Freight indicator clearly separated from actual fixture
[ ] Freight data types clearly classified
[ ] Charter types clearly distinguished
[ ] Rate units not incorrectly treated as interchangeable
[ ] USD/day not automatically converted to USD/tonne
[ ] Historical and current data separated
[ ] Static and dynamic data separated
[ ] Index data not treated as exact route-specific rate
[ ] No actual freight values invented
[ ] No synthetic freight dataset created
[ ] No fabricated source claims
[ ] No fabricated API claims
[ ] No fabricated download claims
[ ] No fabricated licensing claims
[ ] Commercial data clearly identified
[ ] Dynamic data not automatically included in MVP
[ ] Comparability rules documented
[ ] Field priority counts mathematically correct
[ ] MVP category counts mathematically correct
[ ] Every field appears exactly once in priority groups
[ ] Every field appears exactly once in MVP categories
[ ] No SQL created
[ ] No database created
[ ] No application code created
[ ] No Docker files created
[ ] Market Indicator research was NOT started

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

# FREIGHT RATE SCOPE

Research freight rate data relevant to movement of bulk cargo between origin and destination ports, including the five cargo categories: coking coal, thermal coal, iron ore, limestone, dolomite.

**IMPORTANT:**
Do not assume every origin port connects to every destination through one fixed route.
Each route context must be documented independently.

---

# FINAL STATUS

**STATUS:** RESEARCH COMPLETE — Pending creation of Validation document

**Mandatory Stop Condition:** STOP

After completing both BATCH 4 documents (Freight Rate Data Research.md AND Freight Rate Data Validation.md), STOP.

DO NOT proceed to Market Indicator Data, Port Congestion and Performance Data, or Weather and Seasonality Data.

This is strictly: PHASE 1 BATCH 4 — FREIGHT RATE DATA RESEARCH ONLY.

---

---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

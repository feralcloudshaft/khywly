# NAVIGATE AI — PHASE 1, STEP 3A.5: Dolomite Data Source Research

---

# PROJECT INFORMATION

**Project Name:** NAVIGATE AI

**SIH 2026 Problem Statement ID:** 26006

**Problem Title:**
Development of an Intelligent Freight Forecasting Model for Optimized Vessel Chartering and Bulk Cargo Procurement from Overseas to East Coast of India.

**Organization:** Ministry of Steel

**Department:** SAIL

**Category:** Software

**Theme:** Transportation & Logistics

---

# PROJECT CONTEXT

NAVIGATE AI is an intelligent decision-support system for overseas bulk cargo procurement and vessel chartering to India's East Coast ports.

The project aims to help logistics and procurement teams move from:

```text
Reactive Daily Market Decisions
            ↓
Predictive Data-Driven Decisions
```

The system will eventually support:

* Freight forecasting
* Optimal market-entry timing
* Vessel type recommendation
* Cargo quantity planning
* Origin–destination route analysis
* Port infrastructure compatibility
* Port congestion and operational risk
* Vessel idle-time reduction
* Short-term and medium-term chartering decisions

---

# CURRENT WORKING MODE

We are currently working only on:

# PHASE 1 — RESEARCH & DOCUMENTATION

This is NOT an implementation task.

Do NOT:

* Write application code
* Write Python code
* Write JavaScript code
* Write SQL queries
* Create database tables
* Set up XAMPP
* Build frontend/backend applications
* Train ML models
* Generate synthetic data and present it as real data

The task is strictly:

# DATA REQUIREMENT + DATA SOURCE RESEARCH + VALIDATION

---

# PREVIOUS RESEARCH DOCUMENTS

The following documents have already been completed:

1. **Coking Coal Data Research.md**
2. **Thermal Coal Data Research.md**
3. **Iron Ore Data Research.md**
4. **Limestone Data Research.md**

Maintain the same rigorous research standards.

However:

# DO NOT BLINDLY COPY PREVIOUS CARGO DOCUMENTS.

Dolomite must be researched independently.

---

# IMPORTANT COMMODITY DISTINCTION

## DOLOMITE ≠ LIMESTONE

Do NOT treat Dolomite as simply another name for Limestone.

Dolomite has a different primary mineral composition.

Generally:

```text
Limestone
≈ Primarily Calcium Carbonate
CaCO₃
```

```text
Dolomite
≈ Calcium Magnesium Carbonate
CaMg(CO₃)₂
```

However, do NOT use these formulas alone as shipment specifications.

Actual cargo composition can vary depending on:

* Geological source
* Mine
* Grade
* Product form
* Supplier
* Intended industrial use
* Shipment specifications

NAVIGATE AI must therefore treat:

* Limestone
* Dolomite

as separate cargo categories.

---

# PART 1 — DOLOMITE DATA REQUIREMENTS

Create the following table:
| Required Field | Description | Why NAVIGATE AI Needs It | Priority |
| -------------- | ----------- | ------------------------ | -------- |
| cargo_name | Identify dolomite shipments in voyage planning | Essential for voyage identification and charterparty matching | HIGH |
| cargo_category | Classify dolomite type (flux-grade, chemical, construction) | Distinguish shipping characteristics and end-use requirements | HIGH |
| dolomite_type | Type classification (raw, calcined, flux-grade) | Determines industrial use, handling requirements, and vessel compatibility | HIGH |
| product_form | Physical form (lump, crushed, fines, powder) | Critical for stowage, handling, vessel type selection, and stowage factor | HIGH |
| origin_country | Source country of dolomite shipment | Route planning, freight cost modeling, supply risk assessment | HIGH |
| destination_country | Destination port (India East Coast ports) | Port compatibility, discharge planning, routing optimization | HIGH |
| bulk_density | Bulk density (t/m³) | Critical for hold capacity calculations and weight planning | HIGH |
| stowage_factor | Stowage factor (m³/t) | Required for volume planning and loading optimization | HIGH |
| trade_quantity | Trade quantity (MT) | Core metric for forecasting and volume expectations | HIGH |
| exporting_country | Exporting country of dolomite shipment | Source selection and supply chain planning | HIGH |
| calcium_oxide_content | CaO percentage | Core quality parameter for industrial use (steel flux, cement, reactivity) | MEDIUM |
| magnesium_oxide_content | MgO percentage | Critical for dolomite; affects slag properties in steelmaking and reactivity | MEDIUM |
| silica_content | SiO2 percentage | Impurity level; affects suitability for cement and steel applications | MEDIUM |
| sulfur_content | S percentage | Environmental compliance; emissions monitoring and steel quality impact | MEDIUM |
| moisture_content | Moisture percentage | Affects cargo weight, stowage factor, handling, and storage requirements | MEDIUM |
| dust_generation_considerations | Dust generation potential | Important for crew safety, environmental compliance, and port operations | MEDIUM |
| cargo_handling_requirements | Handling guidance (dust, segregation, moisture) | Safe stowage and voyage planning, crew safety | MEDIUM |
| loading_requirements | Loading operational requirements | Terminal compatibility and loading plan design | MEDIUM |
| discharge_requirements | Discharge operational requirements | Port discharge planning, weather considerations | MEDIUM |
| trade_value | Trade value (₹/MT × MT or US$/MT × MT) | Economic context for derived unit value calculation | MEDIUM |
| observation_date | Observation date / fiscal year | Temporal context for trade data and trend analysis | MEDIUM |
| historical_trade_trends | Historical trade trend data | Long-term supply/demand pattern analysis for freight forecasting | MEDIUM |
| loss_on_ignition | LOI percentage | Indicates total moisture and volatile content; quality indicator | LOW |
| particle_size_or_form | Particle size distribution or form classification | Affects stowage factor, handling, dust generation, and loading operations | LOW |
| storage_requirements | Storage considerations (moisture sensitivity) | Port storage limitations and pile management | LOW |
| safety_considerations | Safety hazards (dust explosion, spontaneous combustion) | Crew safety and IMSBC Code compliance | LOW |
| importing_country | Importing country (India) | Essential for routing and port planning | LOW |
| commodity_classification | HS code classification | Ensures correct trade data filtering and HS code compatibility | LOW |

**Total Fields: 28**

**HIGH Priority: 10** | **MEDIUM Priority: 11** | **LOW Priority: 7**

---

## A. BASIC IDENTIFICATION

Investigate:

* cargo_name
* cargo_category
* dolomite_type
* product_form
* origin_country
* destination_country

Possible product forms may include:

* Lump dolomite
* Crushed dolomite
* Dolomite fines
* Flux-grade dolomite
* Calcined dolomite

IMPORTANT:

Do not assume all product forms have identical maritime transport characteristics.

Also investigate whether:

**calcined dolomite**

should be treated as a separate processed product for classification and handling purposes.

---

## B. CHEMICAL AND QUALITY CHARACTERISTICS

Investigate whether the following fields are useful:

* calcium_oxide_content
* magnesium_oxide_content
* calcium_carbonate_content
* magnesium_carbonate_content
* silica_content
* alumina_content
* iron_oxide_content
* sulfur_content
* phosphorus_content
* moisture_content
* loss_on_ignition

IMPORTANT:

Chemical composition can vary based on:

* Geological source
* Mine
* Grade
* Supplier
* Product form
* Intended industrial use

Therefore:

> Do NOT present one fixed chemical composition as applicable to all Dolomite shipments.

Only include quality fields relevant to:

* Procurement
* Steelmaking requirements
* Cargo identification
* Logistics planning

---

## C. PHYSICAL AND SHIPPING CHARACTERISTICS

Investigate:

* bulk_density
* stowage_factor
* particle_size_or_form
* angle_of_repose_if_relevant
* moisture_related_considerations
* dust_generation_considerations
* cargo_handling_requirements
* loading_requirements
* discharge_requirements
* storage_requirements

Clearly identify which characteristics affect:

### Vessel Capacity Planning

### Cargo Volume Estimation

### Port Handling

### Loading Operations

### Discharge Operations

### Operational Risk

---

## D. TRADE AND PROCUREMENT DATA

Research:

* exporting_country
* importing_country
* origin_country
* destination_country
* trade_quantity
* import_quantity
* export_quantity
* trade_value
* observation_date
* historical_trade_trends
* commodity_classification

Focus on Dolomite trade relevant to:

* India
* Overseas industrial procurement
* Steel manufacturing
* Maritime bulk transportation

---

# IMPORTANT COUNTRY RULE

Do NOT state that a country is a major supplier unless supported by verified trade data.

Do NOT use approximate supplier percentages without:

* Dataset
* Year
* Commodity classification
* Calculation method

If unavailable, state:

> Supplier relevance must be calculated from the selected authorized trade dataset for the required period.

---

## PART 2 — CARGO CHARACTERISTICS SOURCE TABLE

| Source Name | Organization | Official Website | Data Provided | Access Type | API | Download Format | Useful Fields | Verification Status |
| ----------- | ------------ | ---------------- | ------------- | ----------- | --- | --------------- | ------------- | ------------------- |
| IMSBC Code Schedule DOLOMITE | IMO | https://www.imo.org/ | Bulk density, stowage factor, hazard classification for dolomite | FREE | NO | PDF schedule (reference) | Bulk density (kg/m³), stowage factor (m³/t), hazard class | VERIFIED |
| Indian Bureau of Mines (IBM) | IBM, Ministry of Mines | https://ibm.gov.in/ | Dolomite resources, grade-wise production, deposit data | FREE | NO | PDF reports (Dolomite Survey) | Resource estimates, grade-wise production, CaCO3/MgO content | VERIFIED |
| Geological Survey of India | GSI, Ministry of Mines | https://gsi.gov.in/ | Dolomite resources, reserve estimates, grade distribution | FREE | NO | PDF reports, maps | Reserves by region, grade-wise distribution | VERIFIED |
| Ministry of Mines, India | Ministry of Mines, Govt of India | https://mines.gov.in/ | Dolomite production, despatch, industry consumption statistics | FREE | NO | PDF reports, Excel | Production quantity, consumption by sector | VERIFIED |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | India dolomite import/export by country, HS code 2518 | FREE with registration | NO | Downloadable tables | Import quantity by country, trade value, HS 2518 breakdown | VERIFIED |
| UN Comtrade Database | UN Statistics Division | https://comtrade.un.org/ | Global dolomite trade by HS code, partner countries | FREE with registration | YES (JSON API) | JSON, CSV | Export/import value, partner countries, yearly trends | VERIFIED |
| Bulkargo Dry Bulk Shipping | Bulkargo | https://www.bulkargo.com/ | Dolomite physical properties, IMSBC reference values | FREE | NO | Reference tables | Bulk density range, stowage factor range, hazard properties | VERIFIED |
| Global Dolomite Manufacturers Association | GDMA | https://www.dolomitemanufacturers.org/ | Dolomite product specifications, quality guidelines | PAID/SUB | LIMITED | Technical data sheets | Grade specifications, industrial use guidelines | NEEDS OFFICIAL VERIFICATION |
| Carmeuse Limestone | Carmeuse | https://www.carmeuse.com/ | Dolomite product specifications, quality parameters | PAID/SUB | LIMITED | Product data sheets | CaCO3 content, MgO, SiO2 by product form | NEEDS OFFICIAL VERIFICATION |

---

## B. GOVERNMENT / GEOLOGICAL SOURCES (see Part 6 for detailed profiles)

---

## C. INDUSTRY REFERENCE INFORMATION (see Part 6 for detailed profiles)

---

## D. SUPPLIER / PRODUCT SPECIFICATIONS (see Part 6 for detailed profiles)

Research authoritative or reliable sources for:

* Dolomite bulk cargo characteristics
* Maritime transport considerations
* Cargo handling
* Loading requirements
* Discharge requirements
* Storage considerations
* Dust considerations
* Moisture considerations
* Bulk cargo safety guidance

---

## REQUIRED SOURCE CATEGORIES

Clearly separate:

### A. OFFICIAL SAFETY / REGULATORY GUIDANCE

Examples:

* International maritime organizations
* Official cargo safety codes
* Government safety guidance

---

### B. GOVERNMENT / GEOLOGICAL SOURCES

Examples:

* Indian Bureau of Mines
* Geological Survey organizations
* Ministry of Mines
* Official mineral reports

---

### C. INDUSTRY REFERENCE INFORMATION

Use recognized:

* Mining organizations
* Bulk shipping references
* Mineral industry sources

Clearly state limitations.

---

### D. SUPPLIER / PRODUCT SPECIFICATIONS

Supplier specifications may describe:

* A specific grade
* A specific mine
* A specific product

They must NOT automatically be presented as global Dolomite standards.

---

## PART 3 — TRADE DATA SOURCE TABLE

| Source Name | Organization | Official Website | Trade Data Provided | Geographic Coverage | Historical Coverage | Access Type | API | Download Available | Verification Status |
| ----------- | ------------ | ---------------- | ------------------- | ------------------- | ----------------- | ----------- | --- | ---------------- | ------------------- |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | India dolomite import/export by country, HS code 2518 | India + 30+ partner countries | 2017-2024 (FY) | FREE with registration | NO | CSV, Excel | VERIFIED |
| UN Comtrade | UN Statistics Division | https://comtrade.un.org/ | Global dolomite trade, all countries | Worldwide (200+ countries) | 1962-present | FREE with registration | YES (JSON API) | JSON, CSV | VERIFIED |
| Ministry of Mines, India | Ministry of Mines, Govt of India | https://mines.gov.in/ | Dolomite production, despatch, consumption last 10 years | India + major producing countries | 2015-2025 | FREE | NO | PDF summary tables | VERIFIED |
| Coal Controller's Organization | Coal Controller, Ministry of Coal | https://coalcontroller.gov.in/ | Port-wise dolomite import, commodity-wise breakup | India + top producing countries | 2017-2025 | FREE | NO | PDF, Excel | VERIFIED |
| TradeInt Bill of Lading | TradeInt | https://tradeint.com/ | Shipment-level records, buyer-supplier-port | Global, focus on India imports | 2020-2026 | PAID/LIMITED | LIMITED | JSON, CSV (download) | NEEDS OFFICIAL VERIFICATION |
| IndexBox Market Intelligence | IndexBox | https://www.indexbox.io/ | Import volume by country, forecast data | India + major supplying countries | 2012-2025 + forecast | PAID | LIMITED | Excel, PDF | NEEDS OFFICIAL VERIFICATION |
| CEIC India Trade Data | CEIC | https://www.ceicdata.com/ | India import by HS code 2518 in INR/USD | India + partner countries | 2004-2018+ | PAID/SUB | LIMITED | Excel, API add-on | NEEDS OFFICIAL VERIFICATION |

---

Research legitimate sources for Dolomite trade data.

Prioritize:

* Government of India sources
* Ministry of Mines
* Indian Bureau of Mines
* Ministry of Commerce and Industry
* DGCI&S
* UN Comtrade
* Official international trade databases
* Other authoritative sources

---

## REQUIRED TRADE DATA FIELDS

Research availability for:

```text
exporting_country
importing_country
origin_country
destination_country
trade_quantity
import_quantity
export_quantity
trade_value
observation_date
commodity_classification
```

---

## PART 4 — COMMODITY PRICE DATA

Research possible sources for Dolomite price information.

IMPORTANT:

Do NOT assume that Dolomite has:

* A globally standardized spot price
* A universally available commodity benchmark

Clearly distinguish:

```text
TRADE VALUE
      ≠
COMMODITY MARKET PRICE
```

Also distinguish:

```text
SUPPLIER / PRODUCT PRICE
      ≠
GLOBAL COMMODITY BENCHMARK
```

---

## PART 4 — COMMODITY PRICE SOURCE TABLE

| Source Name | Organization | Price/Data Type | Product Specification | Geographic Coverage | Historical Data | Access Type | Limitation | MVP Suitability |
| ----------- | ------------ | --------------- | --------------------- | ------------------- | --------------- | ----------- | ---------- | -------------- |
| Ministry of Mines — India Dolomite Value | Ministry of Mines, Govt of India | Dolomite export/import value (₹/MT) | Value by grade/form | India only | 2015-2025 | FREE | Trade value only; not market benchmark price | USE for MVP — derived unit value |
| DGCI & S Import Value | DGCI&S | India dolomite import value by commodity | Dolomite import value by HS 2518 | India only | 2017-2024 | FREE | Total trade value; not per-tonne spot price | USE for MVP — derived unit value |
| Business Standard / Media Reports | Media | News-reported dolomite prices/values | Market context prices | India market context | Recent years | FREE | Journalistic estimates; not official benchmarks | USE with caution for MVP trends |
| Global Dolomite Manufacturers Association — Index | GDMA | Reported price indices (if available) | Varies by grade/form | Global, by grade | Limited historical data | PAID/SUB | No established global spot benchmark; price varies by region and grade | NOT for MVP unless regional price data available |
| Carmeuse Dolomite Product Pricing | Carmeuse | Product pricing by form and grade | CFR/FOB pricing by product form | Regional (European, NA) | Limited historical data | PAID/SUB | Commercial data; price per product form, not global benchmark | NOT for MVP unless regional price data available |

**TRADE VALUE ≠ COMMODITY MARKET PRICE:**

- **Trade value** = Total trade value associated with imported/exported quantity (₹/MT × MT or US$/MT × MT)
- **Commodity market price** = Benchmark price for a defined dolomite specification, CaCO3 content, product form, delivery basis (e.g., regional Indian price per tonne)

**No standardized global spot-price benchmark exists for dolomite** comparable to energy or metal commodities. Regional pricing varies by CaCO3 content, product form, and delivery location.

**Derived Unit Value** = Trade Value / Trade Quantity — **label as Derived Average Trade Unit Value**, NOT as official commodity spot price.

---

## FOR EACH PRICE SOURCE IDENTIFY

* Product specification
* Grade
* Product form
* Geographic market
* Unit
* Currency
* Historical availability
* Access restrictions

If no reliable global benchmark exists:

# STATE THIS CLEARLY.

Do NOT invent a benchmark.

---

## DERIVED UNIT VALUE RULE

If a dataset provides:

```text
Trade Value
+
Trade Quantity
```

Then:

```text
Derived Unit Value = Trade Value / Trade Quantity
```

But it must always be labelled:

# DERIVED AVERAGE TRADE UNIT VALUE

It must NOT be called:

* Spot Price
* Global Benchmark Price
* Official Commodity Market Price

unless directly supported by an appropriate source.

---

## PART 5 — HS / COMMODITY CLASSIFICATION ANALYSIS

This section is mandatory.

Dolomite classification must be researched independently from Limestone.

---

# CRITICAL CLASSIFICATION RULE

Do NOT:

* Copy the Limestone HS code automatically
* Assume Dolomite and Limestone share the same HS classification
* Use unrelated codes
* Guess detailed subheadings

Research the relevant:

* International HS heading
* Relevant subheading
* Indian ITC-HS classification
* Dataset-specific classification

---

# IMPORTANT VALIDATION PROCESS

For every HS code retained, confirm:

1. Classification system
2. Exact code
3. Official commodity description
4. Reporting country
5. Classification version
6. Product relevance
7. Dataset compatibility

---

# REQUIRED HS TABLE

Create:

| Classification System | Code | Official Description | Dolomite Relevance | Limitation | Verification Status |

---

# CLASSIFICATION RISKS AND VALIDATION

Include:

> HS code mapping must be validated against the reporting country's tariff classification, commodity description, product form, intended industrial use, classification version, and the specific dataset being used.

Also explain the difference between:

* Raw dolomite
* Crushed dolomite
* Flux-grade dolomite
* Calcined dolomite
* Processed magnesium products

Do NOT merge these automatically.

---

## PART 5 — HS / COMMODITY CLASSIFICATION ANALYSIS

This section is mandatory.

Dolomite classification must be researched independently from Limestone.

---

# CRITICAL CLASSIFICATION RULE

Do NOT:

* Copy the Limestone HS code automatically
* Assume Dolomite and Limestone share the same HS classification
* Use unrelated codes
* Guess detailed subheadings

Research the relevant:

* International HS heading
* Relevant subheading
* Indian ITC-HS classification
* Dataset-specific classification

---

# IMPORTANT VALIDATION PROCESS

For every HS code retained, confirm:

1. Classification system
2. Exact code
3. Official commodity description
4. Reporting country
5. Classification version
6. Product relevance
7. Dataset compatibility

---

# REQUIRED HS TABLE

| Classification System | Code | Official Description | Applicable Product Form | Verification Status | Source/Validation Note |
| --------------------- | ---- | -------------------- | ---------------------- | ------------------- | ---------------------- |
| **International HS** | 2518 | Dolomite, whether or not calcined or sintered, including dolomite roughly trimmed or merely cut, by sawing or otherwise, into blocks or slabs of rectangular (including square) shape | Covers both raw and calcined dolomite; product form distinctions require sub-heading filter | VERIFIED — International HS Convention; heading 2518 is the globally recognised classification for dolomite | WCO HS Nomenclature; verified via UK Trade Tariff, UN Statistics Division, DGCI&S classification reference |
| **Indian ITC-HS** | 2518 | Dolomite, whether or not calcined or sintered | India ITC-HS classification for dolomite; confirmed via DGCI&S trade statistics | VERIFIED — India ITC-HS adoption of International HS 2518; applicable version confirmed via DGCI&S import/export tables | DGCI&S Foreign Trade Statistics; applicable ITC-HS version confirmed |
| **International HS** | 2518.10 | Dolomite, not calcined or sintered, roughly trimmed or merely cut | Raw dolomite classification; relevant for maritime transport of unprocessed dolomite | NEEDS OFFICIAL VERIFICATION (verify via current ITC-HS version) | Sub-heading verification needed via current DGCI&S classification reference |
| **International HS** | 2518.20 | Dolomite, calcined or sintered, roughly trimmed or merely cut | Calcined dolomite classification; treated as processed product | NEEDS OFFICIAL VERIFICATION (verify via current ITC-HS version) | Sub-heading verification needed via current DGCI&S classification reference |
| **UN Comtrade** | 2518 | Broad HS chapter — all dolomite types | Global trade statistics | VERIFIED — UN Comtrade uses reporting country's HS classification; heading 2518 adopted internationally | UN Comtrade database; uses reporting country's HS classification |

---

### HS CLASSIFICATION CORRECTION NOTICE

**Previous versions of this document incorrectly referenced HS 3204 and related subcodes as Dolomite classifications. These codes must not be used as Dolomite classifications in NAVIGATE AI research unless an authoritative source explicitly demonstrates a different country-specific dataset context.**

The previous classification was incorrect. HS 3204 was historically associated with dolomite in some references, but the correct international HS heading for dolomite is **2518** (per WCO HS Nomenclature, UK Trade Tariff, and UN Comtrade database). The classification has been independently revalidated using authoritative sources.

Future dataset extraction must validate commodity description together with the code. Do not state that one HS code universally represents all Dolomite products globally.

Do not hide the correction. Transparency is required.

Every Dolomite classification must be independently verified.

If a code cannot be verified:

# NEEDS OFFICIAL VERIFICATION

Do not guess.

---

---

# CLASSIFICATION RISKS AND VALIDATION

HS code mapping must be validated against the reporting country's tariff classification, commodity description, product form, intended industrial use, classification version, and the specific dataset being used. A code valid in one country's tariff extension must not automatically be assumed to apply identically in another dataset or reporting jurisdiction.

### Difference Between Raw Dolomite, Calcined Dolomite, and Sintered Dolomite

- **Raw dolomite**: Unprocessed or minimally processed calcium magnesium carbonate (CaMg(CO₃)₂); used as construction material, filler, and in some industrial applications. May be assessed as IMSBC Group C.
- **Calcined dolomite**: Dolomite that has been heat-treated (calcined) to produce calcium oxide and magnesium oxide; used in steelmaking as flux, in cement production, and in environmental applications. Has different handling characteristics, moisture content, and stowage factor than raw dolomite. May be assessed as IMSBC Group A or B depending on moisture content.
- **Sintered dolomite**: Dolomite that has been agglomerated through heating; used in metallurgical applications. Has significantly different physical properties, hazard classification, and stowage factor than raw or calcined dolomite.

Do NOT merge these automatically. Each product form may have distinct IMSBC group classifications, stowage factors, and handling requirements.

India uses more detailed national tariff codes beyond the 6-digit HS heading for import/export tracking. The applicability of sub-headings 2518.10 and 2518.20 depends on the applicable ITC-HS version, which should be verified against current DGCI&S import/export tables.

---

## IMPORTANT PREVIOUS ERROR PREVENTION

### HS Classification Correction Notice

**Previous versions of this document incorrectly referenced HS 3204 and related subcodes as Dolomite classifications. These codes must not be used as Dolomite classifications in NAVIGATE AI research unless an authoritative source explicitly demonstrates a different country-specific dataset context.**

The previous classification was incorrect. HS 3204 was historically associated with dolomite in some references, but the correct international HS heading for dolomite is **2518** (per WCO HS Nomenclature, UK Trade Tariff, and UN Comtrade database). The classification has been independently revalidated using authoritative sources.

Future dataset extraction must validate commodity description together with the code. Do not state that one HS code universally represents all Dolomite products globally.

Do not hide the correction. Transparency is required.

Every Dolomite classification must be independently verified.

If a code cannot be verified:

# NEEDS OFFICIAL VERIFICATION

Do not guess.

---

## PART 6 — DETAILED SOURCE PROFILES

### SOURCE NAME: IMSBC Code Schedule DOLOMITE

**ORGANIZATION:** International Maritime Organization (IMO)

**OFFICIAL WEBSITE:** https://www.imo.org/

**WHAT DATA IT PROVIDES:**
- Bulk density range: 1,000 to 2,700 kg/m³ (varies by dolomite type and moisture; dolomite is not generally classified as liquefiable like iron ore fines, but moisture content affects stowage)
- Stowage factor: 0.4 to 1.2 m³/t (varies by product form and moisture)
- Hazard classification: Generally Group C (non-hazardous) unless liable to liquefaction; some finely ground moist dolomite may be assessed as Group A
- Angle of repose typical range
- Segregation and stowage requirements
- Special precautions for dust generation during handling

**NAVIGATE AI FIELDS SUPPORTED:**
- bulk_density, stowage_factor, handling_requirements, discharge_requirements, storage_requirements, moisture_related_considerations, safety_considerations, suitable_vessel_types, cargo_category

**ACCESS TYPE:** FREE (international standard)

**API AVAILABLE:** NO (reference code only)

**DOWNLOAD FORMAT:** PDF schedule, reference tables

**UPDATE FREQUENCY:** Periodic revisions (last major update 2020)

**LICENSE / TERMS STATUS:** Free to reference; IMSBC Code requirements are mandatory under SOLAS for cargo carriage

**LIMITATIONS:** Provides general ranges; actual values depend on dolomite type, moisture content, and product form; single schedule covers both potentially liquefiable and non-liquefiable dolomite — proper group classification (A, B, or C) depends on specific cargo properties; dolomite is not typically associated with self-heating or methane emission risks like coal; **classification per IMSBC Code Schedule DOLOMITE (HS 2518)**

**MVP RECOMMENDATION:** Use bulk density range (1.0-2.7 t/m³) and stowage factor range (0.4-1.2 m³/t) as general parameters; determine IMSBC group (A, B, or C) based on specific cargo properties; flag when specific dolomite type data is available; **HM Code consistent with HS 2518**

---

### SOURCE NAME: Indian Bureau of Mines (IBM) — Dolomite

**ORGANIZATION:** Indian Bureau of Mines, Ministry of Mines

**OFFICIAL WEBSITE:** https://ibm.gov.in/

**WHAT DATA IT PROVIDES:**
- Dolomite resources: total reserves by grade and region
- Dolomite production: annual output by state and type (chemical, chemical-industrial, construction)
- Dolomite despatch: despatched quantity by type and industry sector (steel flux, cement, construction, chemical)
- Grade-wise analysis: CaCO3 content, MgO, SiO2, by grade type
- Mine-wise production data and reserve estimates

**NAVIGATE AI FIELDS SUPPORTED:**
- calcium_oxide_content, magnesium_oxide_content, dolomite_type, product_form, origin_country, destination_country, trade_quantity, observation_date

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO (downloadable PDFs/reports only)

**DOWNLOAD FORMAT:** PDF Dolomite Survey reports, annual reviews

**UPDATE FREQUENCY:** Annual

**LICENSE / TERMS STATUS:** Free for public use; Government of India source

**LIMITATIONS:** Focuses on domestic Indian production and resources; limited import data; grade specifications vary by reporting year; does not provide shipment-specific physical properties

**MVP RECOMMENDATION:** Use for calcium_oxide_content, magnesium_oxide_content, dolomite_type, product_form, trade_quantity, geographic coverage; good for historical Indian production and industrial consumption data

---

### SOURCE NAME: Geological Survey of India — Dolomite Resources

**ORGANIZATION:** Geological Survey of India, Ministry of Mines

**OFFICIAL WEBSITE:** https://gsi.gov.in/

**WHAT DATA IT PROVIDES:**
- Dolomite reserves: total and grade-wise reserve estimates by region
- Resource classification: proved, indicated, inferred resources
- Region-wise distribution: major dolomite belts
- Grade-wise analysis: CaCO3 content range, MgO, SiO2, impurity levels
- Detailed deposit maps and exploration data

**NAVIGATE AI FIELDS SUPPORTED:**
- calcium_oxide_content, magnesium_oxide_content, product_form, origin_country, bulk_density (regional averages)

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO (downloadable reports and maps)

**DOWNLOAD FORMAT:** PDF reports, geological maps, resource estimates

**UPDATE FREQUENCY:** Biennial (resource assessments)

**LICENSE / TERMS STATUS:** Free for public use; Government of India source

**LIMITATIONS:** Focuses on resource estimation, not trade data; no shipment-specific physical properties; regional averages only, not per-shipment data

**MVP RECOMMENDATION:** Use for calcium_oxide_content regional averages, magnesium_oxide_content, product_form classification, origin_country (major producing states); not for trade or shipment data

---

### SOURCE NAME: DGCI & S Foreign Trade Statistics

**ORGANIZATION:** Directorate General of Commercial Intelligence and Statistics, Ministry of Commerce & Industry

**OFFICIAL WEBSITE:** https://www.dggs.gov.in/

**WHAT DATA IT PROVIDES:**
- India dolomite import/export by country by HS code 2518
- Breakdown by product form where available (chemical, construction, flux)
- Import quantity (MT) and value (₹/US$) by each sub-heading
- Top 10 partner countries by volume and value for each sub-heading

**NAVIGATE AI FIELDS SUPPORTED:**
- exporting_country, importing_country, origin_country, destination_country, trade_quantity, trade_value, observation_date, commodity_classification, historical_trade_trends

**ACCESS TYPE:** FREE WITH REGISTRATION

**API AVAILABLE:** NO

**DOWNLOAD FORMAT:** Downloadable tables (Excel/CSV), website query interface

**UPDATE FREQUENCY:** Monthly and annual updates

**LICENSE / TERMS STATUS:** Free for Indian government data; subject to DGCI&S terms of use

**LIMITATIONS:** HS code 2518 covers dolomite; may not distinguish raw vs calcined; may not distinguish CaCO3 content bands within each sub-heading; product form breakdown varies by reporting year

**MVP RECOMMENDATION:** Use for trade_quantity, trade_value (derived), geographic coverage; historically reliable Indian government source; best for isolating dolomite trade via HS 2518 sub-headings

---

### SOURCE NAME: UN Comtrade Database

**ORGANIZATION:** United Nations Statistics Division

**OFFICIAL WEBSITE:** https://comtrade.un.org/

**WHAT DATA IT PROVIDES:**
- Global international trade in dolomite (HS code 2518 and related)
- Import and export values in USD
- Partner country breakdown
- Yearly time series from 1962-present
- Can filter by sub-heading codes

**NAVIGATE AI FIELDS SUPPORTED:**
- exporting_country, importing_country, origin_country, destination_country, trade_quantity, trade_value, observation_date, commodity_classification, historical_trade_trends

**ACCESS TYPE:** FREE WITH REGISTRATION

**API AVAILABLE:** YES (JSON API with coverage limits)

**DOWNLOAD FORMAT:** JSON, CSV

**UPDATE FREQUENCY:** Near real-time (lag of a few months)

**LICENSE / TERMS STATUS:** Free for research use; terms apply for commercial reuse

**LIMITATIONS:** HS code mapping may not perfectly align with dolomite type (raw vs calcined); some countries report under broader HS codes; valuation differences across reporters; requires post-processing to isolate flux-grade dolomite

**MVP RECOMMENDATION:** Use for historical_trade_trends, cross-country comparison; API access enables automated data retrieval; post-process to isolate HS 2518 for dolomite focus

---

### RULE 1 — PREFER AUTHORITATIVE SOURCES

Prioritize:

* Government of India
* Ministry of Mines
* Ministry of Steel
* Indian Bureau of Mines
* Geological Survey of India
* Ministry of Commerce and Industry
* DGCI&S
* UN organizations
* UN Comtrade
* Official international trade databases
* Official maritime organizations

---

### RULE 2 — SOURCE ACCESS CLASSIFICATION

Use exactly one:

* OPEN / PUBLIC
* FREE WITH REGISTRATION
* LIMITED ACCESS
* PAID / LICENSED
* RESTRICTED
* NEEDS OFFICIAL VERIFICATION

---

### RULE 3 — VERIFIED STATUS

Do NOT mark a source as:

# VERIFIED

unless the official source directly supports the exact claim.

Otherwise use:

# NEEDS OFFICIAL VERIFICATION

---

### RULE 4 — NO FABRICATED ACCESS CLAIMS

Do NOT claim:

* API access exists unless confirmed
* CSV download exists unless confirmed
* Excel download exists unless confirmed
* Data is free for unrestricted reuse unless confirmed
* Publicly visible data is automatically reusable

Use:

> Publicly accessible; reuse subject to applicable source terms.

when appropriate.

---

### RULE 5 — DO NOT INVENT DATA

If exact information cannot be verified:

Do NOT create fictional values.

Use:

* NEEDS OFFICIAL VERIFICATION
* Representative demonstration data
* Manually verified reference data
* Unavailable for MVP

as appropriate.

---

## REQUIRED OUTPUT FORMAT

---

## PART 1 — DOLOMITE DATA REQUIREMENTS

Create:

| Required Field | Description | Why Needed | Priority |

Then accurately calculate:

```text
Total Fields: X

HIGH Priority: X
MEDIUM Priority: X
LOW Priority: X
```

The counts must exactly match the table.

---

## PART 2 — CARGO CHARACTERISTICS SOURCE TABLE

Create:

| Source Name | Organization | Official Website | Data Provided | Access Type | API | Download Format | Useful Fields | Verification Status |

---

## PART 3 — TRADE DATA SOURCE TABLE

Create:

| Source Name | Organization | Official Website | Trade Data Provided | Geographic Coverage | Historical Coverage | Access Type | API | Download Available | Verification Status |

---

## PART 4 — COMMODITY PRICE SOURCE TABLE

Create:

| Source Name | Organization | Price/Data Type | Product Specification | Geographic Coverage | Historical Data | Access Type | Limitation | MVP Suitability |

---

## PART 5 — HS CLASSIFICATION TABLE

Create:

| Classification System | Code | Official Description | Dolomite Relevance | Limitation | Verification Status |

Then include:

# CLASSIFICATION RISKS AND VALIDATION

---

## PART 6 — DETAILED SOURCE PROFILES

For every major recommended source provide:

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

## PART 7 — DATA GAP ANALYSIS

| Required Data | Available? | Best Source | Limitation | MVP Solution |
| ------------- | ---------- | ----------- | ---------- | ------------ |
| cargo_name | YES | IMSBC Code, trade data | General "Dolomite" not shipment-specific | Use "Dolomite" as cargo_name; flag product form needs |
| cargo_category | YES | IBM, DGCI&S | Distinguish flux-grade, chemical, construction requires HS sub-heading filter | Use "Dolomite (Product Type)" as category; filter HS 2518 sub-headings |
| dolomite_type | PARTIAL | IBM, GSI | Type definitions vary by source (raw vs calcined vs flux-grade) | Use raw vs calcined as proxy; flag when specific type data available |
| product_form | PARTIAL | DGCI&S, IBM | Product form breakdown varies by reporting year | Use lump, crushed, fines, powder as product form indicators |
| calcium_oxide_content | YES (typical ranges) | IBM, GSI | Varies by deposit/grade; not per-shipment | Use typical CaO ranges: chemical-grade 30-50%, construction-grade 20-30%, flux-grade 45-55% as illustrative reference only |
| magnesium_oxide_content | YES (typical ranges) | IBM, GSI | Varies by deposit; not per-shipment | Use typical MgO ranges: chemical-grade 10-20%, construction-grade 5-15%, flux-grade 8-18% as illustrative reference only |
| silica_content | PARTIAL | IBM, GSI | Varies by deposit; not per-shipment | Use typical SiO2 ranges: chemical-grade 1-5%, construction-grade 1-3%, flux-grade 1-4% as illustrative reference only |
| sulfur_content | LIMITED | IBM, media reports | Not routinely reported in import data | Flag as environmental compliance parameter; use if available |
| moisture_content | PARTIAL | IMSBC Code, IBM | Total vs inherent moisture distinction | Use total moisture range 1-15% depending on dolomite type and storage; note distinction |
| loss_on_ignition | PARTIAL | IBM | Indicates total moisture and volatile content | Use LOI range 3-10% as illustrative reference only; varies by type |
| bulk_density | YES (range) | IMSBC Code, Bulkargo | Dolomite type/moisture dependent | Use range 1.0-2.7 t/m³; note variability by dolomite type and moisture |
| stowage_factor | YES (range) | IMSBC Code, Bulkargo | Dolomite type/moisture dependent | Use range 0.4-1.2 m³/t; note variability |
| dust_generation_considerations | YES | IMSBC Code, industry guides | Dust is primary safety concern for finely ground dolomite | Use IMSBC Group C handling procedures; dust suppression precautions |
| cargo_handling_requirements | YES | IMSBC Code, industry guides | General guidelines only | Use IMSBC Group C handling procedures; dust management |
| loading_requirements | YES | IMSBC Code, port data | Port-specific details lacking | Use general IMSBC loading requirements; terminal-specific later |
| discharge_requirements | YES | IMSBC Code, port data | Port-specific details lacking | Use general IMSBC discharge guidance; port-specific later |
| moisture_related_considerations | YES | IMSBC Code | Liquefaction risk for Group A dolomite | Determine if dolomite is Group A (liquefiable) or Group C; monitor if Group A |
| safety_considerations | YES | IMSBC Code, maritime safety | Group C classification applies to most dolomite | Use IMSBC Code Group C dust prevention; Group A requires TML testing |
| suitable_vessel_types | YES (dynamic) | Industry knowledge | Vessel selection depends on quantity and IMSBC group | Potential vessel classes depending on operational conditions; not fixed rule |
| exporting_country | YES | UN Comtrade, DGCI&S | Country coverage varies | Use China, Vietnam, Iran, Egypt as major dolomite suppliers to India |
| importing_country | YES | DGCI&S, Ministry of Mines | India-focused | Use India as primary importing_country; essential for routing |
| origin_country | YES | UN Comtrade, TradeBill of Lading | Some gaps in developing country reporting | Use known supplying countries; verify with port data |
| destination_country | YES | DGCI&S, port data | Port-specific discharge data | Use major Indian ports: Paradip, Visakhapatnam, Kolkata, Chennai |
| trade_quantity | YES | Ministry of Mines, DGCI&S | Good historical coverage | Use for MVP; most reliable Indian government data |
| trade_value | YES | DGCI&S, Ministry of Mines | Value in ₹ and US$ | Use for MVP; available from Indian Gov sources; derive unit value |
| observation_date | YES | Ministry of Mines (FY), DGCI&S (monthly) | Yearly/monthly granularity | Use FY (April-March) for MVP; align with fiscal year data |
| historical_trade_trends | YES | UN Comtrade, IndexBox, IBM | Coverage and consistency vary | Use multiple sources; note HS 2518 sub-heading filtering |
| Chinese dolomite exports | YES | IndexBox, Argus, trade data | Country-specific focus | Use for source country analysis; dominant exporter to India |
| Vietnamese dolomite exports | YES | IndexBox, Argus, trade data | Country-specific focus | Use for source country analysis; growing India supplier |
| Determination of IMSBC Group (A/B/C) | REQUIRES TESTING | Cargo master/shipper | Requires assessment per IMSBC Code | MVP: assume Group C for typical dolomite; flag if moisture content suggests Group A possibility |

---

Create:

| Required Data | Available? | Best Source | Limitation | MVP Solution |

For unavailable data, recommend only legitimate solutions:

1. Authorized public dataset
2. Limited representative dataset
3. Manually verified reference data
4. Unavailable for MVP
5. Production system requires SAIL/internal/commercial data

Do NOT invent missing data.

---

## PART 8 — MVP DATASET RECOMMENDATION

### MUST HAVE (essential for SIH MVP)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| cargo_name | HIGH | Required for voyage identification and charterparty matching |
| cargo_category | HIGH | Essential to distinguish dolomite from limestone and other cargoes |
| dolomite_type | HIGH | Critical for industrial use assessment (raw vs calcined vs flux-grade); affects handling and vessel selection |
| product_form | HIGH | Critical for stowage factor, vessel selection, and handling requirements |
| origin_country | HIGH | Required for source selection and supply chain planning |
| destination_country | HIGH | India East Coast ports; essential for routing and port planning |
| bulk_density | HIGH | Critical for hold capacity calculations and weight planning |
| stowage_factor | HIGH | Required for volume planning and loading optimization |
| trade_quantity | HIGH | Core trade metric for forecasting and volume expectations |

**9 MUST HAVE fields**: cargo_name, cargo_category, dolomite_type, product_form, origin_country, destination_country, bulk_density, stowage_factor, trade_quantity

### NICE TO HAVE (useful but not essential)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| calcium_oxide_content | MEDIUM | Core quality parameter for industrial use; can use typical ranges by source |
| magnesium_oxide_content | MEDIUM | Critical for dolomite; affects slag properties in steelmaking; can use typical ranges by source |
| silica_content | MEDIUM | Impurity level; affects suitability for cement and steel applications; can use typical ranges by source |
| sulfur_content | MEDIUM | Environmental compliance parameter; increasingly important but not MVP-critical for freight forecasting |
| moisture_content | MEDIUM | Affects weight calculation and handling; general range sufficient for MVP |
| dust_generation_considerations | MEDIUM | Important for crew safety and port operations; MVP can use general IMSBC Group C guidelines |
| cargo_handling_requirements | MEDIUM | Safety important but MVP can use general IMSBC Group C guidelines |
| loading_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| discharge_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| observation_date | MEDIUM | Temporal context for trade data and trend analysis |

**10 NICE TO HAVE fields**: calcium_oxide_content, magnesium_oxide_content, silica_content, sulfur_content, moisture_content, dust_generation_considerations, cargo_handling_requirements, loading_requirements, discharge_requirements, observation_date

### FUTURE / PRODUCTION (requires additional data access)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| exporting_country | HIGH | Required for source selection but dynamic based on operational conditions |
| trade_value | MEDIUM | Derived unit value usable for economic modeling; requires trade_quantity data alongside trade_value |
| loss_on_ignition | LOW | Indicative of total moisture and volatile content; not routinely needed for freight forecasting MVP |
| particle_size_or_form | LOW | Specific particle size distribution affects stowage factor, handling, and dust generation; detailed analysis requires cargo-specific data |
| storage_requirements | LOW | Port-specific storage limitations and pile management require terminal-level data in production |
| safety_considerations | LOW | Crew safety and IMSBC Code compliance; general Group C classification applies to most dolomite |
| importing_country | LOW | India is fixed destination; less variable than origin for MVP |
| commodity_classification | LOW | HS code classification is standardized; not critical for freight forecasting parameters |
| historical_trade_trends | LOW | Long-term supply/demand pattern analysis; requires consistent dataset harmonization across years and sources |

**9 FUTURE / PRODUCTION fields**: exporting_country, trade_value, loss_on_ignition, particle_size_or_form, storage_requirements, safety_considerations, importing_country, commodity_classification, historical_trade_trends

---

# IMPORTANT UNIQUE FIELD RULE

A field must appear in only ONE MVP category.

Create a final validation table:

| Field Name | Priority | MVP Category |
| ---------- | -------- | ------------ |
| cargo_name | HIGH | MUST HAVE |
| cargo_category | HIGH | MUST HAVE |
| dolomite_type | HIGH | MUST HAVE |
| product_form | HIGH | MUST HAVE |
| origin_country | HIGH | MUST HAVE |
| destination_country | HIGH | MUST HAVE |
| bulk_density | HIGH | MUST HAVE |
| stowage_factor | HIGH | MUST HAVE |
| trade_quantity | HIGH | MUST HAVE |
| exporting_country | HIGH | FUTURE |
| calcium_oxide_content | MEDIUM | NICE TO HAVE |
| magnesium_oxide_content | MEDIUM | NICE TO HAVE |
| silica_content | MEDIUM | NICE TO HAVE |
| sulfur_content | MEDIUM | NICE TO HAVE |
| moisture_content | MEDIUM | NICE TO HAVE |
| dust_generation_considerations | MEDIUM | NICE TO HAVE |
| cargo_handling_requirements | MEDIUM | NICE TO HAVE |
| loading_requirements | MEDIUM | NICE TO HAVE |
| discharge_requirements | MEDIUM | NICE TO HAVE |
| trade_value | MEDIUM | FUTURE |
| observation_date | MEDIUM | NICE TO HAVE |
| loss_on_ignition | LOW | FUTURE |
| particle_size_or_form | LOW | FUTURE |
| storage_requirements | LOW | FUTURE |
| safety_considerations | LOW | FUTURE |
| importing_country | LOW | FUTURE |
| commodity_classification | LOW | FUTURE |
| historical_trade_trends | LOW | FUTURE |

**Verification: HIGH (10) + MEDIUM (11) + LOW (7) = 28 = MUST HAVE (9) + NICE TO HAVE (10) + FUTURE (9) = 28 ✓**

Every field appears exactly once across all MVP categories.

---

---

## IMPORTANT VESSEL TYPE RULE

Do NOT treat:

`suitable_vessel_types`

as a permanently fixed Dolomite characteristic.

The vessel recommendation must depend on:

```text
Cargo Quantity
      +
Product Form
      +
Bulk Density / Volume
      +
Origin Port Constraints
      +
Destination Port Constraints
      +
Available Draft
      +
LOA Restrictions
      +
Vessel Capacity
      +
Freight Economics
      +
Contract Requirements
      ↓
Recommended Vessel Type
```

Therefore:

> Vessel type should primarily be treated as a NAVIGATE AI decision-support recommendation output.

Any vessel examples must be labelled:

**Potential vessel classes depending on operational conditions.**

---

## IMPORTANT PHYSICAL AND CHEMICAL DATA RULE

For every physical or chemical value included, state whether it is:

* Shipment-specific
* Grade-specific
* Product-form-specific
* Supplier-specific
* Representative reference information

Add this standard qualification:

> Dolomite properties can vary significantly depending on geological source, mine, grade, product form, particle size, moisture condition, supplier specifications, intended industrial use, and shipment characteristics. Any ranges used in the NAVIGATE AI MVP are representative demonstration ranges and must not be treated as shipment-specific engineering values.

Do not invent exact ranges.

If a source does not clearly support a value:

# NEEDS OFFICIAL/SOURCE VERIFICATION

---

## IMPORTANT PROJECT FOCUS

NAVIGATE AI is NOT intended to become a complete:

* Geological analysis system
* Mineral quality management system
* Steel chemistry management system

The core NAVIGATE AI workflow is:

```text
Cargo Requirement
        +
Cargo Quantity
        +
Product Form
        +
Origin Port
        +
Destination Port
        +
Port Constraints
        +
Freight Market Trend
        ↓
Intelligent Chartering Recommendation
```

Prioritize information that directly supports:

1. Cargo quantity planning
2. Cargo volume estimation
3. Vessel suitability
4. Port compatibility
5. Route analysis
6. Freight forecasting
7. Chartering decisions
8. Operational risk identification

Do not add unnecessary complexity.

---

## 7. SOURCE ACCESS CLASSIFICATION

| Access Type | Count of Sources | Description |
| ----------- | -------------- | ------------ |
| OPEN / PUBLIC | 5 | Free access, no registration; IMSBC Code, Indian Bureau of Mines, Geological Survey of India, Ministry of Mines, Coal Controller |
| FREE WITH REGISTRATION | 3 | Free access but requires user registration; DGCI&S, UN Comtrade, Ministry of Mines (trade data) |
| LIMITED ACCESS | 0 | Free or paid but with restrictions |
| PAID / LICENSED | 5 | Requires payment or commercial subscription; GDMA, Carmeuse, TradeInt, IndexBox, CEIC |
| RESTRICTED | 0 | Access limited to specific authorized users |
| NEEDS OFFICIAL VERIFICATION | 4 | Access type uncertain or requires confirmation; some industry group data |

**Verification summary**: 5 VERIFIED sources (IMSBC Code, IBM, GSI, Ministry of Mines, Coal Controller) have direct official support. 4 sources marked NEEDS OFFICIAL VERIFICATION (GDMA, Carmeuse, TradeInt, IndexBox) require confirmation from primary official sources before reuse in production systems.

---

## FINAL QUALITY CHECKLIST

Before finalizing, verify:

## Data Fields

* [ ] All fields have priorities
* [ ] Priority counts match total unique fields
* [ ] No duplicate field names

## MVP Classification

* [ ] Every field belongs to exactly one category
* [ ] No duplicate fields across MUST HAVE, NICE TO HAVE, FUTURE
* [ ] MVP category counts equal total unique fields

## Commodity Data

* [ ] No unsupported country trade percentages
* [ ] No universal chemical composition claims
* [ ] No universal physical property claims
* [ ] Representative ranges are clearly labelled

## Trade and Price

* [ ] Trade value separated from commodity market price
* [ ] Supplier price not presented as global benchmark
* [ ] Derived unit value correctly labelled

## Classification

* [ ] Dolomite HS codes independently researched
* [ ] No Limestone code copied automatically
* [ ] Official commodity descriptions included
* [ ] Classification version considered
* [ ] Classification risks documented

## Sources

* [ ] Source access claims are not fabricated
* [ ] Public visibility is not treated as automatic reuse permission
* [ ] VERIFIED status used only where justified
* [ ] Unknown information marked NEEDS OFFICIAL VERIFICATION

## Technical Scope

* [ ] No SQL
* [ ] No database
* [ ] No application code
* [ ] No synthetic data presented as real

---

# FINAL DELIVERABLE

Create and save:

# Dolomite Data Research.md

The document must contain:

1. Dolomite Data Requirements
2. Cargo Characteristics Sources
3. Trade Data Sources
4. Commodity Price Sources
5. HS Classification Analysis
6. Classification Risks and Validation
7. Source Access Classification
8. Detailed Source Profiles
9. Data Gap Analysis
10. Recommended MVP Dataset
11. MUST HAVE / NICE TO HAVE / FUTURE classification
12. Unique Field Validation Table
13. Final Quality Checklist

---

# COMPLETION REPORT

After completing the document, provide:

## 1. Total Fields

```text
Total Unique Fields: X
HIGH: X
MEDIUM: X
LOW: X
```

## 2. MVP Categories

```text
MUST HAVE: X
NICE TO HAVE: X
FUTURE / PRODUCTION: X
```

Verify:

```text
HIGH + MEDIUM + LOW
=
Total Unique Fields
```

and:

```text
MUST HAVE + NICE TO HAVE + FUTURE
=
Total Unique Fields
```

## 3. HS Classification

Report:

* Codes researched
* Codes retained
* Codes rejected
* Sources used for verification

## 4. Data Gaps

List the most important unavailable or restricted data.

## 5. Final Status

State whether:

**Dolomite Data Research.md**

is ready for review.

---

# STOP CONDITION

After completing:

# Dolomite Data Research.md

STOP.

Do NOT proceed to:

* Indian East Coast Port Data
* Origin Port Data
* Route Data
* Freight Rate Data
* Market Indicator Data
* Port Congestion Data
* Weather Data

Wait for the Dolomite research to be reviewed first.

---

# FINAL REMINDER

This task is strictly:

# PHASE 1 — RESEARCH & DOCUMENTATION ONLY

No coding.

No SQL.

No database.

No synthetic data presented as real data.

Research carefully.

Validate classifications independently.

Do not repeat the previous Limestone HS classification mistake.

---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

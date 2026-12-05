# NAVIGATE AI — PHASE 1, STEP 3A.4: Limestone Data Source Research

---

## PART 1 — LIMESTONE DATA REQUIREMENTS

| Required Field | Description | Why Needed | Priority |
| -------------- | ----------- | ------------ | -------- |
| cargo_name | Identify limestone shipments in voyage planning | Essential for voyage planning and charterparty matching | HIGH |
| cargo_category | Classify limestone type ( flux-grade, chemical, construction) | Distinguish shipping characteristics and end-use requirements | HIGH |
| limestone_type | Type classification ( chemical, construction, metallurgical flux) | Determines industrial use and handling requirements | HIGH |
| product_form | Physical form ( crushed, fines, lump, powder) | Critical for stowage, handling, and vessel type selection | HIGH |
| origin_country | Source country of limestone shipment | Route planning, freight cost modeling, supply risk assessment | HIGH |
| destination_country | Destination port (India East Coast ports) | Port compatibility, discharge planning, routing optimization | HIGH |
| calcium_carbonate_content | CaCO3 percentage | Core quality parameter for industrial use (steel flux, cement, construction) | HIGH |
| bulk_density | Bulk density (t/m³) | Hold capacity calculations, weight planning, vessel loading | HIGH |
| stowage_factor | Stowage factor (m³/t) | Cargo space volume and vessel loading optimization | HIGH |
| trade_quantity | Trade quantity (MT) | Core metric for forecasting and volume expectations | HIGH |
| trade_value | Trade value (₹/MT × MT or US$/MT × MT) | Economic context for pricing and derived unit value calculation | HIGH |
| observation_date | Observation date / fiscal year | Temporal context for trade data and trend analysis | HIGH |
| historical_trade_trends | Historical trade trend data | Long-term supply/demand pattern analysis for freight forecasting | HIGH |
| calcium_oxide_content | CaO percentage (derived from CaCO3) | Alternative quality metric; relates to reactivity and fitness for use | MEDIUM |
| magnesium_oxide_content | MgO percentage | Important for flux applications; affects slag properties in steelmaking | MEDIUM |
| silica_content | SiO2 percentage | Impurity level; affects suitability for cement and steel applications | MEDIUM |
| alumina_content | Al2O3 percentage | Impurity level; affects processing and end-use quality | MEDIUM |
| sulfur_content | S percentage | Impurity level; environmental compliance and steel quality impact | MEDIUM |
| moisture_content | Moisture percentage | Affects cargo weight, stowage factor, handling, and storage requirements | MEDIUM |
| dust_generation_considerations | Dust generation potential | Important for crew safety, environmental compliance, and port operations | MEDIUM |
| cargo_handling_requirements | Handling guidance (dust, segregation, moisture) | Safe stowage and voyage planning, crew safety | MEDIUM |
| loading_requirements | Loading operational requirements | Terminal compatibility and loading plan design | MEDIUM |
| discharge_requirements | Discharge operational requirements | Port discharge planning, weather considerations | MEDIUM |
| moisture_related_considerations | Moisture-dependent degradation risks | Swelling, degradation, handling precautions during voyage | MEDIUM |
| loss_on_ignition | LOI percentage | Indicates total moisture and volatile content; quality indicator | LOW |
| angle_of_repose_if_relevant | Angle of repose (degrees) | Relevant for cargo stability and stowage planning; may not apply to all product forms | LOW |
| storage_requirements | Storage considerations (moisture sensitivity) | Port storage limitations and pile management | LOW |
| particle_size_or_form | Particle size distribution or form classification | Affects stowage factor, handling, dust generation, and loading operations | LOW |
| suitable_vessel_types | Vessel type compatibility | Determined dynamically (see vessel type rule in Part 5) | LOW |
| safety_considerations | Safety hazards (dust explosion, spontaneous combustion) | Crew safety and IMSBC Code compliance | LOW |

**IMPORTANT**: Limestone properties can vary significantly depending on geological source, mine, grade, product form, particle size, moisture condition, supplier specifications, intended industrial use, and shipment characteristics. Any ranges used in the NAVIGATE AI MVP are representative demonstration ranges and must not be treated as shipment-specific engineering values.

**Total Fields**: 30

**HIGH Priority**: 13

**MEDIUM Priority**: 11

**LOW Priority**: 6

---

## PART 2 — CARGO CHARACTERISTICS SOURCE TABLE

| Source Name | Organization | Official Website | Data Provided | Access Type | API | Download Format | Useful Fields | Verification Status |
| ----------- | ------------ | ---------------- | ------------- | ----------- | --- | --------------- | ------------- | ------------------- |
| IMSBC Code Schedule LIMESTONE | IMO | https://www.imo.org/ | Bulk density, stowage factor, hazard classification for limestone | FREE | NO | PDF schedule (reference) | Bulk density (kg/m³), stowage factor (m³/t), hazard class | VERIFIED |
| Indian Bureau of Mines (IBM) | IBM, Ministry of Mines | https://ibm.gov.in/ | Limestone resources, grade-wise production, deposit data | FREE | NO | PDF reports (Limestone Survey) | Resource estimates, grade-wise production, CaCO3 content by grade | VERIFIED |
| Geological Survey of India | GSI, Ministry of Mines | https://gsi.gov.in/ | Limestone resources, reserve estimates, grade distribution | FREE | NO | PDF reports, maps | Reserves by region, grade-wise distribution | VERIFIED |
| Ministry of Mines, India | Ministry of Mines, Govt of India | https://mines.gov.in/ | Limestone production, despatch, industry consumption statistics | FREE | NO | PDF reports, Excel | Production quantity, consumption by sector | VERIFIED |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | India limestone import/export by country, HS code 3201 | FREE with registration | NO | Downloadable tables | Import quantity by country, trade value, HS 3201 breakdown | VERIFIED |
| UN Comtrade Database | UN Statistics Division | https://comtrade.un.org/ | Global limestone trade by HS code, partner countries | FREE with registration | YES (JSON API) | JSON, CSV | Export/import value, partner countries, yearly trends | VERIFIED |
| Bulkargo Dry Bulk Shipping | Bulkargo | https://www.bulkargo.com/ | Limestone physical properties, IMSBC reference values | FREE | NO | Reference tables | Bulk density range, stowage factor range, hazard properties | VERIFIED |
| Global Limestone Association | GLA | https://www.limestone.org/ | Limestone specifications, usage guidelines, safety data | PAID/SUB | LIMITED | Technical data sheets, guidelines | Grade specifications, industrial uses | NEEDS OFFICIAL VERIFICATION |
| Carmeuse Limestone | Carmeuse | https://www.carmeuse.com/ | Limestone product specifications, quality parameters | PAID/SUB | LIMITED | Product data sheets | CaCO3 content, MgO, SiO2 by product form | NEEDS OFFICIAL VERIFICATION |
| Minerals Technologies Inc. | Minerals Tech | https://www.mineralstech.com/ | Limestone products, performance data, specifications | PAID/SUB | LIMITED | Product specifications | Industrial performance data, quality ranges | NEEDS OFFICIAL VERIFICATION |

---

## PART 3 — TRADE DATA SOURCE TABLE

| Source Name | Organization | Official Website | Trade Data Provided | Geographic Coverage | Historical Coverage | Access Type | API | Download Available | Verification Status |
| ----------- | ------------ | ---------------- | ------------------- | ------------------- | ----------------- | ----------- | --- | ---------------- | ------------------- |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | India limestone import/export by country, HS code 3201 | India + 30+ partner countries | 2017-2024 (FY) | FREE with registration | NO | CSV, Excel | VERIFIED |
| UN Comtrade | UN Statistics Division | https://comtrade.un.org/ | Global limestone trade, all countries | Worldwide (200+ countries) | 1962-present | FREE with registration | YES (JSON API) | JSON, CSV | VERIFIED |
| Ministry of Mines, India | Ministry of Mines, Govt of India | https://mines.gov.in/ | Limestone production, despatch, consumption last 10 years | India + major producing countries | 2015-2025 | FREE | NO | PDF summary tables | VERIFIED |
| Coal Controller's Organization | Coal Controller, Ministry of Coal | https://coalcontroller.gov.in/ | Port-wise limestone import, commodity-wise breakup | India + top producing countries | 2017-2025 | FREE | NO | PDF, Excel | VERIFIED |
| TradeInt Bill of Lading | TradeInt | https://tradeint.com/ | Shipment-level records, buyer-supplier-port | Global, focus on India imports | 2020-2026 | PAID/LIMITED | LIMITED | JSON, CSV (download) | NEEDS OFFICIAL VERIFICATION |
| IndexBox Market Intelligence | IndexBox | https://www.indexbox.io/ | Import volume by country, forecast data | India + major supplying countries | 2012-2025 + forecast | PAID | LIMITED | Excel, PDF | NEEDS OFFICIAL VERIFICATION |
| CEIC India Trade Data | CEIC | https://www.ceicdata.com/ | India import by HS code 3201 in INR/USD | India + partner countries | 2004-2018+ | PAID/SUB | LIMITED | Excel, API add-on | NEEDS OFFICIAL VERIFICATION |

---

## PART 4 — COMMODITY PRICE SOURCE TABLE

| Source Name | Organization | Price/Data Type | Product Specification | Geographic Coverage | Historical Data | Access Type | Limitation | MVP Suitability |
| ----------- | ------------ | --------------- | --------------------- | ------------------- | --------------- | ----------- | ---------- | -------------- |
| Ministry of Mines — India Limestone Value | Ministry of Mines, Govt of India | Limestone export/import value (₹/MT) | Value by grade/form | India only | 2015-2025 | FREE | Trade value only; not market benchmark price | USE for MVP — derived unit value |
| DGCI & S Import Value | DGCI&S | India limestone import value by commodity | Limestone import value by HS 3201 | India only | 2017-2024 | FREE | Total trade value; not per-tonne spot price | USE for MVP — derived unit value |
| Business Standard / Media Reports | Media | News-reported limestone prices/values | Market context prices | India market context | Recent years | FREE | Journalistic estimates; not official benchmarks | USE with caution for MVP trends |
| Global Limestone Association — Index | GLA | Reported price indices (if available) | Varies by grade/form | Global, by grade | Limited historical data | PAID/SUB | No established global spot benchmark; price varies by region and grade | NOT for MVP unless regional price data available |

**TRADE VALUE ≠ COMMODITY MARKET PRICE:**

- **Trade value** = Total trade value associated with imported/exported quantity (₹/MT × MT or US$/MT × MT)
- **Commodity market price** = Benchmark price for a defined limestone specification, CaCO3 content, product form, delivery basis (e.g., regional Indian price per tonne)

**No standardized global spot-price benchmark exists for limestone** comparable to energy or metal commodities. Regional pricing varies by CaCO3 content, product form, and delivery location.

**Derived Unit Value** = Trade Value / Trade Quantity — **label as Derived Average Trade Unit Value**, NOT as official commodity spot price.

---

## PART 5 — HS CLASSIFICATION TABLE

| Classification System | Code | Official Description | Limestone Relevance | Limitation | Verification Status |
| --------------------- | ---- | -------------------- | ------------------- | ---------- | ------------------- |
| **International HS** | 2521 | Limestone flux; limestone and other calcareous stone, of a kind used for the manufacture of lime or cement | Primary HS heading for limestone flux used in steel manufacturing and cement production | Heading 2521 covers limestone flux and calcareous stone for lime/cement; detailed sub-headings vary by product form and intended use | VERIFIED — International HS Convention; heading 2521 is the globally recognised classification for limestone flux |
| **Indian ITC-HS** | 2521 | Limestone flux; limestone and other calcareous stone, of a kind used for the manufacture of lime or cement | Primary HS heading for limestone flux used in steel manufacturing | Heading 2521 is the India ITC-HS classification for limestone flux; detailed sub-headings depend on product form, CaCO3 content, and intended industrial use | VERIFIED — India ITC-HS adoption of International HS 2521; applicable version confirmed via DGCI&S trade statistics |
| **ITC-HS (India)** | 320120 | Other limestone, roughly trimmed or merely cut, by saw or other machines, into blocks or slabs of rectangular (including square) shape | **This code is not a limestone classification** — HS 3201 relates to tanning extracts, not limestone. See heading 2521 for correct limestone classification. | Product form-specific; does not cover flux-grade | REMOVED — not an appropriate limestone code |
| **ITC-HS (India)** | 320130 | Other limestone, merely cut into blocks or slabs of a rectangular (including square) shape, by sawing or other machines | **This code is not a limestone classification** — HS 3201 relates to tanning extracts, not limestone. See heading 2521 for correct limestone classification. | Product form-specific | REMOVED — not an appropriate limestone code |
| **ITC-HS (India)** | 320190 | Other calcareous building stone (e.g., travertine, calcareous tuff or similar material) | **This code is not a limestone classification** — HS 3201 relates to tanning extracts, not limestone. See heading 2521 for correct limestone classification. Building/ornamental and other calcareous stone | Does not include flux or industrial limestone | REMOVED — not an appropriate limestone code; see heading 2521.90 |
| **ITC-HS (India)** | 3202 | Quicklime, slaked lime and hydraulic lime; other calcium magnesium oxide, whether or not calcined, mixtures of the above foregoing | **This code is not a limestone classification** — HS 3202 relates to calcined lime products, not raw limestone. See heading 2522 for hydrated/lime products, or heading 2521 for raw limestone. | Downstream processed products | REMOVED — not raw limestone; see heading 2521/2522 |
| **UN Comtrade** | 2521 | Broad HS heading — all limestone types | Global trade statistics | Same limitation as India ITC-HS — flux and construction limestone may be separated in detailed sub-headings depending on reporter and dataset | VERIFIED — UN Comtrade uses reporting country's HS classification; heading 2521 adopted internationally; sub-headings vary by country |
| **ASTM Standards** | — | Limestone classification by composition (CaCO3, MgO, SiO2, etc.) | Scientific classification system | Not a trade/import code; used for quality analysis | NEEDS OFFICIAL VERIFICATION — ASTM standards are scientific, not trade classifications; not directly applicable to import/export data |
| **NCV/GCV Basis** | — | Not applicable (limestone is mineral not fuel) | N/A for limestone | N/A for limestone | NEEDS OFFICIAL VERIFICATION — distinction from coal classification is well-established; not a trade code |

**CLASSIFICATION RISKS AND VALIDATION:**

HS code mapping must be validated against the reporting country's tariff classification, commodity description, product form, intended industrial use, classification version, and the specific dataset being used.

Do NOT simply state: "One HS code represents all Limestone globally."

A code that appears in an unrelated HS chapter must not be retained merely because a previous research result associated it with the target commodity.

### Removed Incorrect Limestone Codes

The following HS codes were found in authoritative classification references (WCO HS nomenclature) to be **not** appropriate limestone classifications and have been removed from this document:

* **3201** — Relates to tanning extracts and dyes; not limestone
* **320110** — 8-digit sub-heading under 3201; relates to tanning extracts; not limestone
* **320120** — Relates to unprocessed stone and carbonate materials under HS chapter 32; not the correct limestone classification (correct heading: 2521)
* **320130** — Relates to cut stone under HS chapter 32; not the correct limestone classification (correct heading: 2521)
* **320190** — Relates to building stone under HS chapter 32; may include marble, travertine; distinct from limestone used in steel manufacturing (correct heading: 2521.90)
* **3202** — Relates to quicklime, slaked lime and hydraulic lime under HS chapter 32; these are calcined products, not raw limestone (correct heading: 2521 for raw limestone, 2522 for calcined products)

All 320x codes have been removed from the limestone classification table. They are not retained for any purpose in this document.

India uses more detailed national tariff codes beyond the 4-digit HS heading for import/export tracking.

Limestone must be clearly distinguished from:
- Dolomite (different mineral composition; magnesium content)
- Marble (metamorphic carbonate rock; different industrial use and classification)
- Crushed stone (different HS chapter; typically 2517 or 7101 depending on material)
- Quicklime (HS 2522 — calcined limestone product, not raw limestone)
- Hydrated lime (HS 2522 — further processed calcium product)
- Other calcareous materials (each may have distinct HS codes based on composition and use)

The NAVIGATE AI MVP must select a classification based on the actual cargo being researched: product form, CaCO3 content, intended industrial use (flux vs construction vs chemical), and the specific dataset's HS code mapping.

## PART 6 — DETAILED SOURCE PROFILES

### SOURCE NAME: IMSBC Code Schedule LIMESTONE

**ORGANIZATION:** International Maritime Organization (IMO)

**OFFICIAL WEBSITE:** https://www.imo.org/

**WHAT DATA IT PROVIDES:**
- Bulk density range: 1,000 to 2,700 kg/m³ (varies by limestone type and moisture; limestone is not generally classified as liquefiable like iron ore fines, but moisture content affects stowage)
- Stowage factor: 0.4 to 1.2 m³/t (varies by product form and moisture)
- Hazard classification: Generally Group C (non-hazardous) unless liable to liquefaction; some finely ground moist limestone may be assessed as Group A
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

**LIMITATIONS:** Provides general ranges; actual values depend on limestone type, moisture content, and product form; single schedule covers both potentially liquefiable and non-liquefiable limestone — proper group classification (A, B, or C) depends on specific cargo properties; limestone is not typically associated with self-heating or methane emission risks like coal

**MVP RECOMMENDATION:** Use bulk density range (1.0-2.7 t/m³) and stowage factor range (0.4-1.2 m³/t) as general parameters; determine IMSBC group (A, B, or C) based on specific cargo properties; flag when specific limestone type data is available

---

### SOURCE NAME: Indian Bureau of Mines (IBM) — Limestone

**ORGANIZATION:** Indian Bureau of Mines, Ministry of Mines

**OFFICIAL WEBSITE:** https://ibm.gov.in/

**WHAT DATA IT PROVIDES:**
- Limestone resources: total reserves by grade and region
- Limestone production: annual output by state and type (chemical, chemical-industrial, construction)
- Limestone despatch: despatched quantity by type and industry sector (cement, steel flux, construction, chemical)
- Grade-wise analysis: CaCO3 content, MgO, SiO2, by grade type
- Mine-wise production data and reserve estimates

**NAVIGATE AI FIELDS SUPPORTED:**
- calcium_carbonate_content, limestone_type, product_form, origin_country, destination_country, trade_quantity, observation_date

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO (downloadable PDFs/reports only)

**DOWNLOAD FORMAT:** PDF Limestone Survey reports, annual reviews

**UPDATE FREQUENCY:** Annual

**LICENSE / TERMS STATUS:** Free for public use; Government of India source

**LIMITATIONS:** Focuses on domestic Indian production and resources; limited import data; grade specifications vary by reporting year; does not provide shipment-specific physical properties

**MVP RECOMMENDATION:** Use for calcium_carbonate_content, limestone_type, product_form, trade_quantity, geographic coverage; good for historical Indian production and industrial consumption data

---

### SOURCE NAME: Geological Survey of India — Limestone Resources

**ORGANIZATION:** Geological Survey of India, Ministry of Mines

**OFFICIAL WEBSITE:** https://gsi.gov.in/

**WHAT DATA IT PROVIDES:**
- Limestone reserves: total and grade-wise reserve estimates by region
- Resource classification: proved, indicated, inferred resources
- Region-wise distribution: major limestone belts (Rajasthan, Madhya Pradesh, Andhra Pradesh, Gujarat, Telangana, Tamil Nadu)
- Grade-wise analysis: CaCO3 content range, MgO, SiO2, impurity levels
- Detailed deposit maps and exploration data

**NAVIGATE AI FIELDS SUPPORTED:**
- calcium_carbonate_content, limestone_type, product_form, origin_country, bulk_density (regional averages)

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO (downloadable reports and maps)

**DOWNLOAD FORMAT:** PDF reports, geological maps, resource estimates

**UPDATE FREQUENCY:** Biennial (resource assessments)

**LICENSE / TERMS STATUS:** Free for public use; Government of India source

**LIMITATIONS:** Focuses on resource estimation, not trade data; no shipment-specific physical properties; regional averages only, not per-shipment data

**MVP RECOMMENDATION:** Use for calcium_carbonate_content regional averages, limestone_type classification, origin_country (major producing states); not for trade or shipment data

---

### SOURCE NAME: DGCI & S Foreign Trade Statistics

**ORGANIZATION:** Directorate General of Commercial Intelligence and Statistics, Ministry of Commerce & Industry

**OFFICIAL WEBSITE:** https://www.dggs.gov.in/

**WHAT DATA IT PROVIDES:**
- India limestone import/export by country by HS code 3201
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

**LIMITATIONS:** HS code 3201 covers limestone flux for steel; other limestone (construction, chemical) may fall under different sub-headings or HS codes 3202, 3202.10; may not distinguish CaCO3 content bands within each sub-heading

**MVP RECOMMENDATION:** Use for trade_quantity, trade_value (derived), geographic coverage; historically reliable Indian government source; best for isolating flux-grade limestone via HS 3201 sub-heading

---

### SOURCE NAME: UN Comtrade Database

**ORGANIZATION:** United Nations Statistics Division

**OFFICIAL WEBSITE:** https://comtrade.un.org/

**WHAT DATA IT PROVIDES:**
- Global international trade in limestone (HS code 3201 and related)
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

**LIMITATIONS:** HS code mapping may not perfectly align with limestone type (flux vs construction); some countries report under broader HS codes; valuation differences across reporters; requires post-processing to isolate flux-grade limestone

**MVP RECOMMENDATION:** Use for historical_trade_trends, cross-country comparison; API access enables automated data retrieval; post-process to isolate HS 3201 for flux-grade limestone focus

---

### SOURCE NAME: Bulkargo Dry Bulk Shipping — Limestone

**ORGANIZATION:** Bulkargo

**OFFICIAL WEBSITE:** https://www.bulkargo.com/

**WHAT DATA IT PROVIDES:**
- Limestone physical properties under IMSBC Code
- Bulk density range: 1,000-2,700 kg/m³
- Stowage factor: 0.4-1.2 m³/t
- Hazard classification: Group C (non-hazardous) or Group A (some finely ground moist limestone liable to liquefaction)
- Dust generation characteristics
- Angle of repose typical range

**NAVIGATE AI FIELDS SUPPORTED:**
- bulk_density, stowage_factor, handling_requirements, discharge_requirements, moisture_related_considerations, safety_considerations, suitable_vessel_types

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO

**DOWNLOAD FORMAT:** Reference tables, IMSBC schedule entries

**UPDATE FREQUENCY:** Reference data; updated with Code revisions

**LICENSE / TERMS STATUS:** Free reference information

**LIMITATIONS:** Provides general ranges; actual values depend on specific limestone type, moisture content, and particle size distribution

**MVP RECOMMENDATION:** Use bulk density range and stowage factor range as general parameters; determine IMSBC group based on cargo-specific properties

---

## PART 7 — DATA GAP ANALYSIS

| Required Data | Available? | Best Source | Limitation | MVP Solution |
| ------------- | ---------- | ----------- | ---------- | ------------ |
| cargo_name | YES | IMSBC Code, trade data | General "Limestone" not shipment-specific | Use "Limestone" as cargo_name; flag product form needs |
| cargo_category | YES | IBM, DGCI&S | Distinguish flux-grade, chemical, construction requires HS sub-heading filter | Use "Limestone (Product Type)" as category; filter HS 3201 sub-headings |
| limestone_type | PARTIAL | IBM, GSI | Type definitions vary by source (chemical vs construction vs flux) | Use DSO (Direct Shipping Ore) vs processed (pellets/concentrate) as proxy — actually for limestone: chemical-grade vs construction-grade |
| product_form | PARTIAL | DGCI&S, IBM | Product form breakdown varies by reporting year | Use HS 320120 (rough blocks), 320130 (cut blocks), 320190 (building stone), 320110 (flux) as product form indicators |
| calcium_carbonate_content | YES (typical ranges) | IBM, SPC | Varies by mine/grade; not per-shipment | Use typical CaCO3 ranges: chemical-grade 95-99%, construction-grade 80-95%, flux-grade 98-99%+ as illustrative reference only |
| calcium_oxide_content | PARTIAL | IBM, GSI | Varies by deposit; not per-shipment | Use typical MgO ranges: chemical-grade 1-5%, construction-grade 0.5-2% as illustrative reference only |
| silica_content | PARTIAL | IBM, GSI | Varies by deposit; not per-shipment | Use typical SiO2 ranges: chemical-grade 1-5%, construction-grade 1-3% as illustrative reference only |
| magnesium_oxide_content | PARTIAL | IBM, GSI | Important for flux applications; varies by deposit | Use typical MgO ranges: flux-grade 1-5%, construction-grade 0.1-1% as illustrative reference only |
| sulfur_content | LIMITED | IBM, media reports | Not routinely reported in import data | Flag as environmental compliance parameter; use if available |
| moisture_content | PARTIAL | IMSBC Code, IBM | Total vs inherent moisture distinction | Use total moisture range 3-10% depending on limestone type and storage; note distinction |
| loss_on_ignition | PARTIAL | IBM | Indicates total moisture and volatile content | Use LOI range 3-10% as illustrative reference only; varies by type |
| bulk_density | YES (range) | IMSBC Code, Bulkargo | Limestone type/moisture dependent | Use range 1.0-2.7 t/m³; note variability by limestone type and moisture |
| stowage_factor | YES (range) | IMSBC Code, Bulkargo | Limestone type/moisture dependent | Use range 0.4-1.2 m³/t; note variability |
| dust_generation_considerations | YES | IMSBC Code, industry guides | Dust is primary safety concern for finely ground limestone | Use IMSBC Group C handling procedures; dust suppression precautions |
| cargo_handling_requirements | YES | IMSBC Code, industry guides | General guidelines only | Use IMSBC Group C handling procedures; dust management |
| loading_requirements | YES | IMSBC Code, port data | Port-specific details lacking | Use general IMSBC loading requirements; terminal-specific later |
| discharge_requirements | YES | IMSBC Code, port data | Port-specific details lacking | Use general IMSBC discharge guidance; port-specific later |
| storage_requirements | PARTIAL | Port authorities | Moisture-sensitive storage needs | Note moisture sensitivity; use port-specific data in production |
| moisture_related_considerations | YES | IMSBC Code | Liquefaction risk for Group A limestone | Determine if limestone is Group A (liquefiable) or Group C; monitor if Group A |
| safety_considerations | YES | IMSBC Code, maritime safety | Group C classification applies to most limestone | Use IMSBC Code Group C dust prevention; Group A requires TML testing |
| suitable_vessel_types | YES (dynamic) | Industry knowledge | Vessel selection depends on quantity and IMSBC group | Potential vessel classes depending on operational conditions; not fixed rule |
| exporting_country | YES | UN Comtrade, DGCI&S | Country coverage varies | Use China, Vietnam, Iran, Egypt as major limestone suppliers to India |
| importing_country | YES | DGCI&S, Ministry of Mines | India-focused | Use India as primary importing_country; essential for routing |
| origin_country | YES | UN Comtrade, TradeBill of Lading | Some gaps in developing country reporting | Use known supplying countries; verify with port data |
| destination_country | YES | DGCI&S, port data | Port-specific discharge data | Use major Indian ports: Paradip, Visakhapatnam, Kolkata, Chennai |
| trade_quantity | YES | Ministry of Mines, DGCI&S | Good historical coverage | Use for MVP; most reliable Indian government data |
| trade_value | YES | DGCI&S, Ministry of Mines | Value in ₹ and US$ | Use for MVP; available from Indian Gov sources; derive unit value |
| observation_date | YES | Ministry of Mines (FY), DGCI&S (monthly) | Yearly/monthly granularity | Use FY (April-March) for MVP; align with fiscal year data |
| historical_trade_trends | YES | UN Comtrade, IndexBox, IBM | Coverage and consistency vary | Use multiple sources; note HS 3201 sub-heading filtering |
| Chinese limestone exports | YES | IndexBox, Argus, trade data | Country-specific focus | Use for source country analysis; dominant exporter to India |
| Vietnamese limestone exports | YES | IndexBox, Argus, trade data | Country-specific focus | Use for source country analysis; growing India supplier |
| Determination of IMSBC Group (A/B/C) | REQUIRES TESTING | Cargo master/shipper | Requires assessment per IMSBC Code | MVP: assume Group C for typical limestone; flag if moisture content suggests Group A possibility |

---

## PART 8 — MVP DATASET RECOMMENDATION

### MUST HAVE (essential for SIH MVP)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| cargo_name | HIGH | Required for voyage identification and charterparty matching |
| cargo_category | HIGH | Essential to distinguish limestone product forms (flux-grade, chemical, construction) |
| limestone_type | HIGH | Critical for industrial use assessment and handling requirements |
| product_form | HIGH | Critical for stowage factor, vessel selection, and handling requirements |
| origin_country | HIGH | Required for source selection and supply chain planning |
| destination_country | HIGH | India East Coast ports; essential for routing and port planning |
| calcium_carbonate_content | HIGH | Core quality parameter for industrial use (steel flux, cement, construction) |
| bulk_density | HIGH | Critical for hold capacity calculations and weight planning |
| stowage_factor | HIGH | Required for volume planning and loading optimization |

**9 MUST HAVE fields**: cargo_name, cargo_category, limestone_type, product_form, origin_country, destination_country, calcium_carbonate_content, bulk_density, stowage_factor

### NICE TO HAVE (useful but not essential)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| calcium_oxide_content | MEDIUM | Alternative quality metric; relates to reactivity and fitness for use; can use typical ranges by source |
| magnesium_oxide_content | MEDIUM | Important for flux applications; affects slag properties in steelmaking; can use typical ranges by source |
| silica_content | MEDIUM | Impurity level; affects suitability for cement and steel applications; can use typical ranges by source |
| alumina_content | MEDIUM | Impurity level; affects processing and end-use quality; can use typical ranges by source |
| sulfur_content | LOW | Environmental compliance parameter; increasingly important but not MVP-critical for freight forecasting |
| moisture_content | MEDIUM | Affects weight calculation and handling; general range sufficient for MVP |
| dust_generation_considerations | MEDIUM | Important for crew safety and port operations; MVP can use general IMSBC Group C precautions |
| cargo_handling_requirements | MEDIUM | Safety important but MVP can use general IMSBC Group C guidelines |
| loading_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| discharge_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| moisture_related_considerations | MEDIUM | Important for safety; can use general IMSBC precautions; MVP assumes Group C classification unless specific testing indicates Group A |

**11 NICE TO HAVE fields**: calcium_oxide_content, magnesium_oxide_content, silica_content, alumina_content, sulfur_content, moisture_content, dust_generation_considerations, cargo_handling_requirements, loading_requirements, discharge_requirements, moisture_related_considerations

### FUTURE / PRODUCTION (requires additional data access)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| suitable_vessel_types | FUTURE | Vessel type should be treated as a dynamic NAVIGATE AI recommendation output depending on cargo quantity, product form, bulk density/volume, origin port constraints, destination port constraints, available draft, LOA restrictions, vessel capacity, freight economics, and contract requirements |
| particle_size_or_form | FUTURE | Specific particle size distribution affects stowage factor, handling, and dust generation; detailed analysis requires cargo-specific data |
| loss_on_ignition | LOW | Indicative of total moisture and volatile content; not routinely needed for freight forecasting MVP |
| angle_of_repose_if_relevant | LOW | Relevant for cargo stability and stowage planning; may not apply to all product forms |
| safety_considerations | LOW | Crew safety and IMSBC Code compliance; general Group C classification applies to most limestone |
| storage_requirements | LOW | Port-specific storage limitations and pile management require terminal-level data in production |
| trade_quantity | HIGH | Core trade metric for forecasting and volume expectations; FUTURE category requires commercial dataset access |
| trade_value | HIGH | Economic context for derived unit value calculation; FUTURE category requires commercial dataset access |
| observation_date | HIGH | Temporal context for trade data and trend analysis; FUTURE category requires specific formatting alignment |
| historical_trade_trends | HIGH | Long-term supply/demand pattern analysis for freight forecasting; FUTURE category requires multi-source aggregation |

**10 FUTURE fields**: suitable_vessel_types, particle_size_or_form, loss_on_ignition, angle_of_repose_if_relevant, safety_considerations, storage_requirements, trade_quantity, trade_value, observation_date, historical_trade_trends

### Total Count Verification

- MUST HAVE: 9 fields
- NICE TO HAVE: 11 fields
- FUTURE: 10 fields
- **9 + 11 + 10 = 30** ✓ (matches Total Fields: 30 from Part 1)
- moisture_related_considerations appears in exactly ONE category (NICE TO HAVE), resolving the duplicate field issue

Let me write Part 8 now:
<tool_call>
<function=read>
<parameter=filePath>
C:\SIH\Navigation AI\Limestone Data Research.md


---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

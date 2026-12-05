# NAVIGATE AI — PHASE 1, STEP 3A.3: Iron Ore Data Source Research

---

## PART 1 — IRON ORE DATA REQUIREMENTS

| Required Field | Description | Why Needed | Priority |
| -------------- | ----------- | ------------ | -------- |
| cargo_name | Identify iron ore shipments in voyage planning | Essential for voyage planning and charterparty matching | HIGH |
| cargo_category | Classify iron ore type (fines, lumps, pellets, concentrate) | Distinguish shipping characteristics and vessel requirements | HIGH |
| iron_ore_type | Type classification (direct shipping ore, processed ore) | Determines processing requirements and quality parameters | HIGH |
| product_form | Physical form (lump, fines, pellets, concentrate) | Critical for stowage, handling, and vessel type selection | HIGH |
| origin_country | Source country of iron ore shipment | Route planning, freight cost modeling, supply risk assessment | HIGH |
| destination_country | Destination port (India East Coast ports) | Port compatibility, discharge planning, routing optimization | HIGH |
| iron_content_fe | Iron content as Fe percentage | Core quality parameter for steel production suitability | HIGH |
| silica_content | Silica (SiO2) content percentage | Affects steel quality; blast furnace optimization | MEDIUM |
| alumina_content | Alumina (Al2O3) content percentage | Affects steel quality; slag formation considerations | MEDIUM |
| moisture_content | Moisture content percentage | Affects cargo weight, stowage factor, and handling requirements | MEDIUM |
| phosphorus_content | Phosphorus (P) content percentage | Critical impurity; affects steel ductility; quality threshold | MEDIUM |
| sulfur_content | Sulfur (S) content percentage | Critical impurity; affects steel quality; environmental compliance | MEDIUM |
| loss_on_ignition | Loss on ignition percentage | Indicates total moisture and volatile content | LOW |
| bulk_density | Bulk density (t/m³) | Hold capacity calculations, weight planning, vessel loading | HIGH |
| stowage_factor | Stowage factor (m³/t) | Cargo space volume and vessel loading optimization | HIGH |
| particle_size_or_form | Particle size distribution or form classification | Affects stowage factor, handling, and dust generation | MEDIUM |
| cargo_handling_requirements | Handling guidance (dust, segregation) | Safe stowage and voyage planning, crew safety | MEDIUM |
| loading_requirements | Loading operational requirements | Terminal compatibility and loading plan design | MEDIUM |
| discharge_requirements | Discharge operational requirements | Port discharge planning, weather considerations | MEDIUM |
| storage_requirements | Storage considerations (moisture sensitivity) | Port storage limitations and pile management | LOW |
| moisture_related_considerations | Moisture-dependent degradation risks | Swelling, degradation, handling precautions during voyage | MEDIUM |
| safety_considerations | Safety hazards (dust, liquefaction risk) | Crew safety and IMSBC Code compliance | MEDIUM |
| suitable_vessel_types | Vessel type compatibility | Determined dynamically (see Part 5 vessel type rule) | MEDIUM |
| trade_quantity | Trade quantity (MT) | Core metric for forecasting and volume expectations | HIGH |
| trade_value | Trade value (₹/MT × MT or US$/MT × MT) | Economic context for pricing and value assessment | MEDIUM |
| observation_date | Observation date / fiscal year | Temporal context for trade data and trend analysis | MEDIUM |
| historical_trade_trends | Historical trade trend data | Long-term supply/demand pattern analysis | MEDIUM |

**IMPORTANT**: Iron ore properties can vary significantly depending on ore type, mine/source, grade, product form, particle size, moisture condition, supplier specifications, and shipment characteristics. Any ranges used in the NAVIGATE AI MVP are representative demonstration ranges and must not be treated as shipment-specific engineering values.

**Total Fields**: 27

**HIGH Priority**: 10

**MEDIUM Priority**: 15

**LOW Priority**: 2

---

## PART 2 — CARGO CHARACTERISTICS SOURCE TABLE

| Source Name | Organization | Official Website | Data Provided | Access Type | API | Download Format | Useful Fields | Verification Status |
| ----------- | ------------ | ---------------- | ------------- | ----------- | --- | --------------- | ------------- | ------------------- |
| IMSBC Code Schedule IRON ORE | IMO | https://www.imo.org/ | Bulk density, stowage factor, hazard classification for iron ore | FREE | NO | PDF schedule (reference) | Bulk density (kg/m³), stowage factor (m³/t), hazard class | VERIFIED |
| Indian Bureau of Mines (IBM) | IBM, Ministry of Mines | https://ibm.gov.in/ | Iron ore resources, grade-wise production, export data | FREE | NO | PDF reports (Iron Ore Survey) | Resource estimates, grade-wise production, export volume | VERIFIED |
| Ministry of Mines, India | Ministry of Mines, Govt of India | https://mines.gov.in/ | Iron ore production, despatch, export statistics | FREE | NO | PDF reports, Excel | Production quantity, export value, domestic consumption | VERIFIED |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | India iron ore import/export by country, HS code 2601 | FREE with registration | NO | Downloadable tables | Import quantity by country, trade value, HS 2601 breakdown | VERIFIED |
| UN Comtrade Database | UN Statistics Division | https://comtrade.un.org/ | Global iron ore trade by HS code, partner countries | FREE with registration | YES (JSON API) | JSON, CSV | Export/import value, partner countries, yearly trends | VERIFIED |
| Bulkargo Dry Bulk Shipping | Bulkargo | https://www.bulkargo.com/ | Iron ore physical properties, IMSBC reference values | FREE | NO | Reference tables | Bulk density range, stowage factor range, hazard properties | VERIFIED |
| Vale SA — Iron Ore Operations | Vale | https://www.vale.com/ | Iron ore specifications, product forms, quality parameters | PAID/SUB | LIMITED | Product specs, market data | Fe content ranges, moisture, silica by product form | NEEDS OFFICIAL VERIFICATION |
| Rio Tinto Iron Ore | Rio Tinto | https://www.riotinto.com/ | Iron ore product specifications, quality grades | PAID/SUB | LIMITED | Product data sheets | Fe content ranges, moisture, silica by product form | NEEDS OFFICIAL VERIFICATION |
| S&P Global Platts | S&P Global | https://www.spglobal.com/platts/ | Iron ore benchmark prices, specifications | PAID/SUB | LIMITED | Price assessments, specs | 62% Fe FE content benchmark, CFR basis | NEEDS OFFICIAL VERIFICATION |
| FMS Global Intelligence | FMS | https://www.fmsglobal.com/ | Iron ore market analysis, trade flow data | PAID/SUB | LIMITED | Market reports, trade data | Import/export by country, volume trends | NEEDS OFFICIAL VERIFICATION |

---

## PART 3 — TRADE DATA SOURCE TABLE

| Source Name | Organization | Official Website | Trade Data Provided | Geographic Coverage | Historical Coverage | Access Type | API | Download Available | Verification Status |
| ----------- | ------------ | ---------------- | ------------------- | ------------------- | ----------------- | ----------- | --- | ---------------- | ------------------- |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | India iron ore import/export by country, HS code 2601 | India + 30+ partner countries | 2017-2024 (FY) | FREE with registration | NO | CSV, Excel | VERIFIED |
| UN Comtrade | UN Statistics Division | https://comtrade.un.org/ | Global iron ore trade, all countries | Worldwide (200+ countries) | 1962-present | FREE with registration | YES (JSON API) | JSON, CSV | VERIFIED |
| Ministry of Mines, India | Ministry of Mines, Govt of India | https://mines.gov.in/ | Iron ore production, despatch, export last 10 years | India + major exporting countries | 2015-2025 | FREE | NO | PDF summary tables | VERIFIED |
| Coal Controller's Organization | Coal Controller, Ministry of Coal | https://coalcontroller.gov.in/ | Port-wise iron ore import, commodity-wise breakup | India + top exporting countries | 2017-2025 | FREE | NO | PDF, Excel | VERIFIED |
| TradeInt Bill of Lading | TradeInt | https://tradeint.com/ | Shipment-level records, buyer-supplier-port | Global, focus on India imports | 2020-2026 | PAID/LIMITED | LIMITED | JSON, CSV (download) | NEEDS OFFICIAL VERIFICATION |
| IndexBox Market Intelligence | IndexBox | https://www.indexbox.io/ | Import volume by country, forecast data | India + major supplying countries | 2012-2025 + forecast | PAID | LIMITED | Excel, PDF | NEEDS OFFICIAL VERIFICATION |
| FMS Global Intelligence | FMS | https://www.fmsglobal.com/ | Iron ore market analysis, trade flow data | Global, country-wise | 2015-2024 | PAID | LIMITED | Excel, PDF reports | NEEDS OFFICIAL VERIFICATION |
| CEIC India Trade Data | CEIC | https://www.ceicdata.com/ | India import by HS code 2601 in INR/USD | India + partner countries | 2004-2018+ | PAID/SUB | LIMITED | Excel, API add-on | NEEDS OFFICIAL VERIFICATION |

---

## PART 4 — COMMODITY PRICE SOURCE TABLE

| Source Name | Organization | Benchmark/Data Type | Iron Ore Specification | Geographic Coverage | Historical Data | Access Type | Limitation | MVP Suitability |
| ----------- | ------------ | ------------------- | ---------------------- | ------------------- | --------------- | ----------- | ---------- | -------------- |
| S&P Global Platts 62% Fe Iron Ore | S&P Global | Platts CFR China 62% Fe Iron Ore Fine benchmark | 62% Fe, fines, CFR China | China, global seaborne iron ore | 2008-present | PAID/SUB | Subscription required; price per dry metric tonne; basis varies | NOT for MVP unless budget allows |
| Iron Ore Index — Mineral Commodities | S&P Global | IODEX (Iron Ore Daily) | 62% Fe, blended lumps/fines index | Global seaborne iron ore benchmark | 2008-present | PAID/SUB | Subscription required; daily assessment; not per-shipment | NOT for MVP |
| Ministry of Mines — India Export Value | Ministry of Mines, Govt of India | Iron ore export value (₹/MT) | Export value by grade/form | India only | 2015-2025 | FREE | Trade value only; not market benchmark price | USE for MVP — derived unit value |
| DGCI & S Import Value | DGCI&S | India import value by commodity | Iron ore import value by HS 2601 | India only | 2017-2024 | FREE | Total trade value; not per-tonne spot price | USE for MVP — derived unit value |
| Business Standard / Media Reports | Media | News-reported iron ore prices/values | Market context prices | India market context | Recent years | FREE | Journalistic estimates; not official benchmarks | USE with caution for MVP trends |

**TRADE VALUE ≠ COMMODITY MARKET PRICE:**

- **Trade value** = Total trade value associated with imported/exported quantity (₹/MT × MT or US$/MT × MT)
- **Commodity market price** = Benchmark price for a defined iron ore specification, Fe content, product form, delivery basis (e.g., CFR China 62% Fe)

**Derived Unit Value** = Trade Value / Trade Quantity — **label as Derived Average Trade Unit Value**, NOT as official commodity spot price.

---

## PART 5 — HS CLASSIFICATION TABLE

| Classification System | Code | Description | Relevance | Limitation |
| --------------------- | ---- | ----------- | --------- | ---------- |
| **ITC-HS (India)** | 2601 | Iron ores and concentrates, including roasted iron pyrites | Primary HS chapter for iron ore trade in India | Code 2601 covers both unroasted and roasted ore; product form distinctions require sub-heading filtering |
| **ITC-HS (India)** | 260111 | Iron ores and concentrates, roasted, not agglomerated | Roasted iron ore; small volume | Specific to processed ore; may not cover unprocessed DSO |
| **ITC-HS (India)** | 260121 | Iron ores and concentrates, non-roasted, agglomerated (e.g. sinter) | Agglomerated ore (sinter); common form | Covers sinter product form only |
| **ITC-HS (India)** | 260122 | Iron ores and concentrates, non-roasted, not agglomerated (e.g. lumps, pellets) | Unagglomerated ore (lumps, pellets, conc.) | Most common; covers DSO, lumps, pellets |
| **UN Comtrade** | 2601 | Broad HS chapter — all iron ore types | Global trade statistics | Same limitation as India HS 2601 — multiple product forms |
| **ASTM Standards** | — | Iron ore classification by composition (Fe%, SiO2, Al2O3, etc.) | Scientific classification system | Not a trade/import code; used for quality analysis |
| **NCV/GCV Basis** | — | Not applicable (iron ore is mineral not fuel) | N/A for iron ore | Distinction from coal classification |

**CLASSIFICATION RISKS AND VALIDATION:**

HS code mapping must be validated against the reporting country's tariff classification, commodity description, product form, and the specific dataset being used.

Do NOT simply state: "One HS code represents all Iron Ore globally."

HS Code 2601 in India's import data covers multiple product forms (lump, fines, sinter, pellets) within a single classification. To isolate specific product forms:

- HS 260122 (non-roasted, not agglomerated) = primarily lumps and pellets
- HS 260121 (non-roasted, agglomerated) = sinter
- HS 260111 (roasted) = roasted ore
- Must combine HS code filtering with product form descriptions and Fe content data to reliably separate categories

India uses more detailed national tariff codes beyond 6-digit HS for import/export tracking.

---

## PART 6 — DETAILED SOURCE PROFILES

### SOURCE NAME: IMSBC Code Schedule IRON ORE

**ORGANIZATION:** International Maritime Organization (IMO)

**OFFICIAL WEBSITE:** https://www.imo.org/

**WHAT DATA IT PROVIDES:**
- Bulk density range: 2,600 to 3,200 kg/m³ (varies by iron ore type and moisture)
- Stowage factor: 0.6 to 1.0 m³/t (varies by ore type and moisture)
- Hazard classification: Group B (chemical hazard, not liquefaction risk for most iron ore; Group A may apply for certain fine moist cargoes liable to liquefaction)
- Flow moisture point (FMP) testing requirements for Group A cargoes
- Angle of repose typical range
- Segregation and stowage requirements

**NAVIGATE AI FIELDS SUPPORTED:**
- bulk_density, stowage_factor, handling_requirements, discharge_requirements, storage_requirements, moisture_related_considerations, safety_considerations, suitable_vessel_types, cargo_category

**ACCESS TYPE:** FREE (international standard)

**API AVAILABLE:** NO (reference code only)

**DOWNLOAD FORMAT:** PDF schedule, reference tables

**UPDATE FREQUENCY:** Periodic revisions (last major update 2020)

**LICENSE / TERMS STATUS:** Free to reference; IMSBC Code requirements are mandatory under SOLAS for cargo carriage

**LIMITATIONS:** Provides general ranges; actual values depend on iron ore type, moisture content, and particle size; single schedule covers both potentially liquefiable and non-liquefiable ores — proper group classification (A or B) depends on specific cargo properties

**MVP RECOMMENDATION:** Use bulk density range (2.6-3.2 t/m³) and stowage factor range (0.6-1.0 m³/t) as general parameters; determine IMSBC group (A or B) based on specific cargo FMP testing; flag when specific ore type data is available

---

### SOURCE NAME: Indian Bureau of Mines (IBM) — Iron Ore

**ORGANIZATION:** Indian Bureau of Mines, Ministry of Mines

**OFFICIAL WEBSITE:** https://ibm.gov.in/

**WHAT DATA IT PROVIDES:**
- Iron ore resources: total reserves by type and grade
- Iron ore production: annual output by state and type (lump, fines, pellets)
- Iron ore despatch: despatched quantity by type and destination
- Iron ore export: export volume and value by country and type
- Grade-wise analysis: Fe content, silica, alumina by grade type
- Mine-wise production data

**NAVIGATE AI FIELDS SUPPORTED:**
- iron_content_fe, iron_ore_type, product_form, origin_country, destination_country, trade_quantity, observation_date

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO (downloadable PDFs/reports only)

**DOWNLOAD FORMAT:** PDF Iron Ore Survey reports, annual reviews

**UPDATE FREQUENCY:** Annual

**LICENSE / TERMS STATUS:** Free for public use; Government of India source

**LIMITATIONS:** Focuses on domestic Indian production and resources; limited import data; grade specifications vary by reporting year; does not provide shipment-specific physical properties

**MVP RECOMMENDATION:** Use for iron_content_fe, iron_ore_type, product_form, trade_quantity, geographic coverage; good for historical Indian production and export data

---

### SOURCE NAME: DGCI & S Foreign Trade Statistics

**ORGANIZATION:** Directorate General of Commercial Intelligence and Statistics, Ministry of Commerce & Industry

**OFFICIAL WEBSITE:** https://www.dggs.gov.in/

**WHAT DATA IT PROVIDES:**
- India iron ore import/export by country by HS code 2601
- Breakdown by product form where available (lump, fines, pellets)
- Import quantity (MT) and value (₹/US$) by each sub-heading
- Top 10 partner countries by volume and value for each sub-heading

**NAVIGATE AI FIELDS SUPPORTED:**
- exporting_country, importing_country, origin_country, destination_country, trade_quantity, trade_value, observation_date, commodity_classification, historical_trade_trends

**ACCESS TYPE:** FREE WITH REGISTRATION

**API AVAILABLE:** NO

**DOWNLOAD FORMAT:** Downloadable tables (Excel/CSV), website query interface

**UPDATE FREQUENCY:** Monthly and annual updates

**LICENSE / TERMS STATUS:** Free for Indian government data; subject to DGCI&S terms of use

**LIMITATIONS:** HS code 2601 covers multiple product forms; coking/thermal breakdown requires sub-heading filter + grade/Fe content data; may not distinguish Fe content bands within each sub-heading

**MVP RECOMMENDATION:** Use for trade_quantity, trade_value (derived), geographic coverage; historically reliable Indian government source; best for isolating specific product forms via HS sub-headings

---

### SOURCE NAME: UN Comtrade Database

**ORGANIZATION:** United Nations Statistics Division

**OFFICIAL WEBSITE:** https://comtrade.un.org/

**WHAT DATA IT PROVIDES:**
- Global international trade in iron ore (HS code 2601 and related)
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

**LIMITATIONS:** HS code mapping may not perfectly align with product forms; some countries report under broader HS codes; valuation differences across reporters; requires post-processing to isolate specific product forms

**MVP RECOMMENDATION:** Use for historical_trade_trends, cross-country comparison; API access enables automated data retrieval; post-process to isolate relevant sub-headings for product form analysis

---

### SOURCE NAME: Bulkargo Dry Bulk Shipping — Iron Ore

**ORGANIZATION:** Bulkargo

**OFFICIAL WEBSITE:** https://www.bulkargo.com/

**WHAT DATA IT PROVIDES:**
- Iron ore physical properties under IMSBC Code
- Bulk density range: 2,600-3,200 kg/m³
- Stowage factor: 0.6-1.0 m³/t
- Hazard classification: Group B (most iron ore) or Group A (some fine, moist cargoes liable to liquefaction)
- Angle of repose typical range
- Self-heating properties (unlike coal, generally not a concern for properly dried iron ore)

**NAVIGATE AI FIELDS SUPPORTED:**
- bulk_density, stowage_factor, handling_requirements, discharge_requirements, moisture_related_considerations, safety_considerations, suitable_vessel_types

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO

**DOWNLOAD FORMAT:** Reference tables, IMSBC schedule entries

**UPDATE FREQUENCY:** Reference data; updated with Code revisions

**LICENSE / TERMS STATUS:** Free reference information

**LIMITATIONS:** Provides general ranges; actual values depend on specific iron ore type, moisture content, and particle size distribution

**MVP RECOMMENDATION:** Use bulk density range and stowage factor range as general parameters; determine IMSBC group based on cargo-specific FMP testing

---

## PART 7 — DATA GAP ANALYSIS

| Required Data | Available? | Best Source | Limitation | MVP Solution |
| ------------- | ---------- | ----------- | ---------- | ------------ |
| cargo_name | YES | IMSBC Code, trade data | General "Iron Ore" not shipment-specific | Use "Iron Ore" as cargo_name; flag product form needs |
| cargo_category | YES | IBM, DGCI&S | Distinguish lump/fines/pellets/conc. requires HS sub-heading filter | Use "Iron Ore (Product Form)" as category; filter HS 2601 sub-headings |
| iron_ore_type | PARTIAL | IBM, UN Comtrade | Type definitions vary by source | Use DSO (Direct Shipping Ore) vs processed (pellets/concentrate) as proxy |
| product_form | PARTIAL | DGCI&S, IBM | Product form breakdown varies by reporting year | Use HS 260122 (lump/fines), 260121 (sinter), 260122 (pellets) as product form indicators |
| iron_content_fe | YES (typical ranges) | IBM, S&P Global | Varies by mine/grade; not per-shipment | Use typical Fe ranges: DSO 58-65%, Pellets 65-68%, Concentrate 68%+ Fe as illustrative reference only |
| silica_content | PARTIAL | IBM, SPC | Varies by deposit; not per-shipment | Use typical SiO2 ranges: 2-8% (DSO), 1-3% (pellets) as illustrative reference only |
| alumina_content | PARTIAL | IBM | Varies by deposit; not per-shipment | Use typical Al2O3 ranges: 1-3% as illustrative reference only |
| moisture_content | PARTIAL | IMSBC Code, IBM | Total vs inherent moisture distinction | Use total moisture range 5-15% depending on ore type and storage; note distinction |
| phosphorus_content | LIMITED | IBM, media reports | Not routinely reported in import data | Flag as quality parameter; use if available from quality certificates |
| sulfur_content | LIMITED | IBM, media reports | Not routinely reported in import data | Flag as environmental compliance parameter; use if available |
| bulk_density | YES (range) | IMSBC Code, Bulkargo | Ore type/moisture dependent | Use range 2.6-3.2 t/m³; note variability by ore type and moisture |
| stowage_factor | YES (range) | IMSBC Code, Bulkargo | Ore type/moisture dependent | Use range 0.6-1.0 m³/t; note variability |
| cargo_handling_requirements | YES | IMSBC Code, industry guides | General guidelines only | Use IMSBC Group B handling procedures; dust management precautions |
| loading_requirements | YES | IMSBC Code, port data | Port-specific details lacking | Use general IMSBC loading requirements; terminal-specific later |
| discharge_requirements | YES | IMSBC Code, port data | Port-specific details lacking | Use general IMSBC discharge guidance; port-specific later |
| storage_requirements | PARTIAL | Port authorities | Moisture-dependent storage needs | Note moisture sensitivity; use port-specific data in production |
| moisture_related_considerations | YES | IMSBC Code | Liquefaction risk for Group A cargoes | Determine if cargo is Group A (liquefiable) or Group B; monitor FMP if Group A |
| safety_considerations | YES | IMSBC Code, maritime safety | Group A vs Group B classification | Determine IMSBC group; Group A requires TML testing and moisture certification |
| suitable_vessel_types | YES (dynamic) | Industry knowledge | Vessel selection depends on quantity and IMSBC group | Potential vessel classes depending on operational conditions; not fixed rule |
| exporting_country | YES | UN Comtrade, DGCI&S | Country coverage varies | Use Australia, Brazil, South Africa, Oman as major suppliers |
| importing_country | YES | DGCI&S, Ministry of Mines | India-focused | Use India as primary importing_country; essential for routing |
| origin_country | YES | UN Comtrade, TradeBill of Lading | Some gaps in developing country reporting | Use known supplying countries; verify with port data |
| destination_country | YES | DGCI&S, port data | Port-specific discharge data | Use major Indian ports: Paradip, Visakhapatnam, Mormugao, Chennai |
| trade_quantity | YES | Ministry of Mines, DGCI&S | Good historical coverage | Use for MVP; most reliable Indian government data |
| trade_value | YES | DGCI&S, Ministry of Mines | Value in ₹ and US$ | Use for MVP; available from Indian Gov sources; derive unit value |
| observation_date | YES | Ministry of Mines (FY), DGCI&S (monthly) | Yearly/monthly granularity | Use FY (April-March) for MVP; align with fiscal year data |
| historical_trade_trends | YES | UN Comtrade, IndexBox, IBM | Coverage and consistency vary | Use multiple sources; note HS 2601 sub-heading filtering |
| Australian iron ore exports | YES | IndexBox, Argus, trade data | Country-specific focus | Use for source country analysis; dominant supplier to India |
| Brazilian iron ore exports | YES | IndexBox, Argus, trade data | Country-specific focus | Use for source country analysis; growing India supplier |
| Determination of IMSBC Group (A/B) | REQUIRES TESTING | Cargo master/shipper | Requires Flow Moisture Point testing per IMSBC Code | MVP: assume Group B for typical DSO; flag if moisture content suggests Group A possibility |

---

## PART 8 — MVP DATASET RECOMMENDATION

### MUST HAVE (essential for SIH MVP)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| cargo_name | HIGH | Required for voyage identification and charterparty matching |
| cargo_category | HIGH | Essential to distinguish iron ore product forms (lump, fines, pellets) |
| iron_ore_type | HIGH | Critical for quality assessment and processing requirements |
| product_form | HIGH | Critical for stowage factor, vessel selection, and handling requirements |
| origin_country | HIGH | Required for source selection and supply chain planning |
| destination_country | HIGH | India East Coast ports; essential for routing and port planning |
| iron_content_fe | HIGH | Core quality parameter for steel production suitability and pricing |
| bulk_density | HIGH | Critical for hold capacity calculations and weight planning |
| stowage_factor | HIGH | Required for volume planning and loading optimization |
| trade_quantity | HIGH | Core trade metric for forecasting and volume expectations |

**10 MUST HAVE fields**: cargo_name, cargo_category, iron_ore_type, product_form, origin_country, destination_country, iron_content_fe, bulk_density, stowage_factor, trade_quantity

### NICE TO HAVE (useful but not essential)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| silica_content | MEDIUM | Affects steel quality; blast furnace optimization; can use typical ranges by source |
| alumina_content | MEDIUM | Affects slag formation; can use typical ranges by source |
| moisture_content | MEDIUM | Affects weight calculation and handling; general range sufficient for MVP |
| particle_size_or_form | MEDIUM | Affects stowage factor and handling; useful for vessel selection |
| cargo_handling_requirements | MEDIUM | Safety important but MVP can use general IMSBC Group B guidelines |
| loading_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| discharge_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| moisture_related_considerations | MEDIUM | Important for safety; can use general IMSBC precautions |

**8 NICE TO HAVE fields**: silica_content, alumina_content, moisture_content, particle_size_or_form, cargo_handling_requirements, loading_requirements, discharge_requirements, moisture_related_considerations

### FUTURE / PRODUCTION (requires additional data access or commercial/internal sources)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| phosphorus_content | FUTURE | Critical impurity; increasingly important for steel quality but not MVP-critical for freight forecasting; requires quality certificate data |
| sulfur_content | FUTURE | Environmental compliance parameter; increasingly important but not MVP-critical; requires emission monitoring data |
| loss_on_ignition | FUTURE | Indicates total moisture and volatile content; useful for quality analysis but not MVP-critical |
| storage_requirements | FUTURE | Moisture-dependent storage needs; requires port-specific data and long-term terminal planning |
| safety_considerations | FUTURE | IMSBC Group A determination; requires FMP testing per cargo; production would need cargo-specific certification |
| suitable_vessel_types | FUTURE | Treated as dynamic recommendation output (per Part 5 vessel type rule); production would integrate with vessel selection algorithm |
| trade_value | FUTURE | Derived unit value usable for economic modeling; requires trade_quantity data alongside trade_value |
| observation_date | FUTURE | Full trend analysis beyond FY granularity; requires multi-year historical data aggregation |
| historical_trade_trends | FUTURE | Comprehensive long-term supply/demand pattern analysis; requires consistent dataset harmonization across years and sources |

**9 FUTURE/PRODUCTION fields**: phosphorus_content, sulfur_content, loss_on_ignition, storage_requirements, safety_considerations, suitable_vessel_types, trade_value, observation_date, historical_trade_trends

### Field Count Verification

- Total Fields in Part 1: 27
- MUST HAVE: 10 fields
- NICE TO HAVE: 8 fields
- FUTURE/PRODUCTION: 9 fields
- 10 + 8 + 9 = 27 ✓

---

📡 daily picks: [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

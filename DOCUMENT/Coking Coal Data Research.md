# NAVIGATE AI — PHASE 1, STEP 3A.1: Coking Coal Data Source Research

---

## PART 1 — DATA REQUIREMENTS TABLE

| Required Field | Why NAVIGATE AI Needs It | Priority |
| -------------- | ------------------------ | -------- |
| cargo_name | Identify coking coal shipments in voyage planning | HIGH |
| cargo_category | Classify metallurgical vs thermal coal grades | HIGH |
| bulk_density | Calculate hold capacity and stowage requirements | HIGH |
| stowage_factor | Determine cargo space volume and vessel loading | HIGH |
| handling_requirements | Ensure safe stowage and voyage planning | HIGH |
| loading_requirements | Plan loading operations and terminal compatibility | HIGH |
| discharge_requirements | Plan discharge at destination ports | HIGH |
| storage_requirements | Address port storage limitations and moisture risks | MEDIUM |
| moisture_related_considerations | Prevent self-heating and cargo degradation | MEDIUM |
| suitable_vessel_types | Match vessel to cargo characteristics | MEDIUM |

---

## PART 2 — CARGO CHARACTERISTICS SOURCE TABLE

| Source Name | Organization | Official Website | Data Provided | Access Type | API | Download Format | Useful Fields | Verification Status |
| ----------- | ------------ | ---------------- | ------------- | ----------- | --- | --------------- | ------------- | ------------------- |
| IMSBC Code Schedule COAL | IMO | https://www.imo.org/ | Bulk density, stowage factor, handling requirements, hazard classification | FREE | NO | Reference tables (PDF) | Bulk density (kg/m³), stowage factor (m³/t), Group B classification, self-heating/methane precautions | VERIFIED |
| Ministry of Coal (India) | Ministry of Coal, Govt of India | https://coal.gov.in/ | Production, despatch, import volumes by coking coal grade | FREE | NO | PDF reports, Excel | Coking coal production (MT), import quantity (MT), grade-wise breakdown | VERIFIED |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | Country-wise import export by HS code 2701 | FREE with registration | NO | Downloadable tables | Import quantity by country, trade value, HS 2701 breakdown | VERIFIED |
| Indian Bureau of Mines (IBM) | IBM, Ministry of Mines | https://ibm.gov.in/ | Coking coal resources, grade-wise production | FREE | NO | PDF reports | Proved/resources, grade categories, state-wise production | VERIFIED |
| UN Comtrade Database | UN Statistics Division | https://comtrade.un.org/ | International trade by HS code, partner countries | FREE with registration | YES (API) | JSON, CSV | Export/import value, partner countries, yearly trends | VERIFIED |
| Argus Media | Argus | https://argusmedia.com/ | Price assessments, market news, trade flow | PAID / SUBSCRIPTION | LIMITED | Market reports | CFR India prices, export unit values, price forecasts | NEEDS OFFICIAL VERIFICATION |
| BigMint / IndexBox | BigMint | https://www.indexbox.io/ | Import volume by country, historical trends | PAID | LIMITED | Excel, reports | Import volumes by origin, historical CAGR, forecast | NEEDS OFFICIAL VERIFICATION |
| Financial Express / The Coal Trader | Media | Financial Express, TheCoalTrader.com | News, import volume summaries, country breakdown | FREE | NO | Articles | Country-wise import volumes, value trends | NEEDS OFFICIAL VERIFICATION |
| TradeInt Bill of Lading Database | TradeInt | https://tradeint.com/ | Shipment records, origin-destination-port | PAID | LIMITED | JSON, CSV | Exporter, importer, port, quantity, value, HS code | NEEDS OFFICIAL VERIFICATION |

---

## PART 3 — TRADE DATA SOURCE TABLE

| Source Name | Organization | Official Website | Trade Data Provided | Geographic Coverage | Historical Coverage | Access Type | API | Download Available | Verification Status |
| ----------- | ------------ | ---------------- | ------------------- | ------------------- | ----------------- | ----------- | --- | ---------------- | ------------------- |
| DGCI & S Foreign Trade Statistics | DGCI&S, Ministry of Commerce | https://www.dggs.gov.in/ | India coking coal import by country, HS code 2701 | India + 30+ partner countries | 2014-2024 (annual) | FREE with registration | NO | CSV, Excel | VERIFIED |
| UN Comtrade | UN Statistics Division | https://comtrade.un.org/ | Global coking coal trade, India + all partners | Worldwide (200+ countries) | 1962-present | FREE with registration | YES | JSON, CSV | VERIFIED |
| Ministry of Coal, Import/Export | Ministry of Coal, Govt of India | https://coal.gov.in/ | Coking coal import quantity & value last 10 years | India + major suppliers (AU, US, RU, MO, CA, ID) | 2015-2025 | FREE | NO | PDF summary tables | VERIFIED |
| Coal Controller's Organization | Coal Controller, Ministry of Coal | https://coalcontroller.gov.in/ | Port-wise import, commodity-wise breakup | India + top exporting countries | 2017-2025 | FREE | NO | PDF, Excel | VERIFIED |
| TradeInt Bill of Lading | TradeInt | https://tradeint.com/ | Shipment-level records, buyer-supplier-port | Global, focus on India imports | 2020-2026 | PAID | LIMITED | JSON, CSV (download) | NEEDS OFFICIAL VERIFICATION |
| Argus Media | Argus | https://argusmedia.com/ | Price assessments, freight, market analytics | Global trade flow insights | Recent years (2020+) | PAID/SUB | LIMITED | Market reports | NEEDS OFFICIAL VERIFICATION |
| IndexBox Market Intelligence | IndexBox | https://www.indexbox.io/ | Import volume by country, forecast data | India + major supplying countries | 2012-2025 + forecast | PAID | LIMITED | Excel, PDF | NEEDS OFFICIAL VERIFICATION |
| Financial Express / Coal Trader | Media | financialexpress.com, thecoaltrader.com | News articles on coking coal trade | India + Australia, US, Russia, Mozambique | 2023-2025 | FREE | NO | Articles | NEEDS OFFICIAL VERIFICATION |

---

## PART 4 — SOURCE DETAILS

### SOURCE NAME: IMSBC Code Schedule COAL

**ORGANIZATION:** International Maritime Organization (IMO)

**OFFICIAL WEBSITE:** https://www.imo.org/

**WHAT DATA IT PROVIDES:**
- Bulk density range: 654 to 1,266 kg/m³ (varies by grade and moisture)
- Stowage factor: 0.79 to 1.53 m³/t (varies by grade and moisture)
- Hazard classification: Group B (chemical hazard, not liquefaction)
- Self-heating and methane emission properties
- Angle of repose (30-45 degrees, varies by grade)
- Segregation and stowage requirements
- Loading and discharge precautions
- Transportable moisture limit (TML) applicability

**NAVIGATE AI FIELDS SUPPORTED:**
- bulk_density, stowage_factor, handling_requirements, discharge_requirements, storage_requirements, moisture_related_considerations, suitable_vessel_types, cargo_category

**ACCESS TYPE:** FREE (international standard)

**API AVAILABLE:** NO (reference code only)

**DOWNLOAD FORMAT:** PDF schedule, reference tables

**UPDATE FREQUENCY:** Periodic revisions (last major update 2024)

**LICENSE / TERMS STATUS:** Free to reference; IMSBC Code requirements are mandatory under SOLAS for cargo carriage

**LIMITATIONS:** Provides general categories, not grade-specific values for every coking coal shipment; actual values depend on coal rank, particle size, and moisture content

**MVP RECOMMENDATION:** Use bulk density range (0.65-1.27 t/m³) and stowage factor range (0.79-1.53 m³/t) as general parameters; flag when specific grade data is available

---

### SOURCE NAME: Ministry of Coal, India

**ORGANIZATION:** Ministry of Coal, Government of India

**OFFICIAL WEBSITE:** https://coal.gov.in/

**WHAT DATA IT PROVIDES:**
- Coking coal production: 57-66 MT annually (FY 2021-2025)
- Coking coal import: 57.58 MT (FY 2024-25), 58.81 MT (FY 2023-24)
- Country-wise import details (Australia, US, Russia, Mozambique, Canada, Indonesia)
- Monthly and annual production/despatch statistics
- Grade-wise coking coal performance data
- Despatch to different priority sectors

**NAVIGATE AI FIELDS SUPPORTED:**
- trade_quantity, import_quantity, observation_date, commodity_price (value data), origin_country, destination_country

**ACCESS TYPE:** FREE (government website)

**API AVAILABLE:** NO (downloadable PDFs/reports only)

**DOWNLOAD FORMAT:** PDF quarterly booklets, Excel tables (Coal Directory of India)

**UPDATE FREQUENCY:** Annual (FY) and monthly updates

**LICENSE / TERMS STATUS:** Free for public use; data from Government of India source

**LIMITATIONS:** Does not provide bulk density or stowage factor; focuses on volume/value not physical characteristics; import data may be provisional

**MVP RECOMMENDATION:** Use for trade_quantity, import_quantity, origin_country, destination_country; good for historical trade trends

---

### SOURCE NAME: DGCI & S Foreign Trade Statistics

**ORGANIZATION:** Directorate General of Commercial Intelligence and Statistics, Ministry of Commerce & Industry

**OFFICIAL WEBSITE:** https://www.dggs.gov.in/

**WHAT DATA IT PROVIDES:**
- India coking coal import/export by country
- HS code 27011910 details
- Country-wise import quantity and value
- Top 10 partner countries by volume and value

**NAVIGATE AI FIELDS SUPPORTED:**
- importing_country, exporting_country, origin_country, destination_country, trade_quantity, import_quantity, export_quantity, observation_date, trade_value, commodity_price

**ACCESS TYPE:** FREE WITH REGISTRATION

**API AVAILABLE:** NO

**DOWNLOAD FORMAT:** Downloadable tables (Excel/CSV), website query

**UPDATE FREQUENCY:** Monthly and annual updates

**LICENSE / TERMS STATUS:** Free for Indian government data; subject to DGCI&S terms of use

**LIMITATIONS:** HS code 2701 includes both coking and thermal coal; coking coal breakdown requires additional filtering; may not distinguish metallurgical vs thermal within HS 2701

**MVP RECOMMENDATION:** Use for trade_quantity, commodity_price, geographic coverage; historically reliable Indian government source

---

### SOURCE NAME: UN Comtrade Database

**ORGANIZATION:** United Nations Statistics Division

**OFFICIAL WEBSITE:** https://comtrade.un.org/

**WHAT DATA IT PROVIDES:**
- Global international trade in coking coal (HS code 2701 and related)
- Import and export values in USD
- Partner country breakdown
- Yearly time series from 1962-present

**NAVIGATE AI FIELDS SUPPORTED:**
- importing_country, exporting_country, origin_country, destination_country, trade_quantity, import_quantity, export_quantity, observation_date, trade_value, commodity_price, historical_trade_trends

**ACCESS TYPE:** FREE WITH REGISTRATION

**API AVAILABLE:** YES (JSON API with coverage limits)

**DOWNLOAD FORMAT:** JSON, CSV

**UPDATE FREQUENCY:** Near real-time (lag of a few months)

**LICENSE / TERMS STATUS:** Free for research use; terms apply for commercial reuse

**LIMITATIONS:** HS code mapping may not perfectly align with coking coal; some countries may not report separately; valuation differences across reporters

**MVP RECOMMENDATION:** Use for historical_trade_trends, cross-country comparison; API access enables automated data retrieval

---

### SOURCE NAME: Indian Bureau of Mines (IBM)

**ORGANIZATION:** Indian Bureau of Mines, Ministry of Mines

**OFFICIAL WEBSITE:** https://ibm.gov.in/

**WHAT DATA IT PROVIDES:**
- Coking coal resources and reserves (proved, indicated, inferred)
- Grade-wise production data (prime-coking, medium-coking, semi-coking)
- State-wise production statistics
- Mine leaseholding data

**NAVIGATE AI FIELDS SUPPORTED:**
- cargo_category, origin_country (for domestic production)

**ACCESS TYPE:** FREE

**API AVAILABLE:** NO

**DOWNLOAD FORMAT:** PDF reports (Coal Directory of India, IMYB)

**UPDATE FREQUENCY:** Annual

**LICENSE / TERMS STATUS:** Free for public use

**LIMITATIONS:** Focuses on domestic Indian production, not import or maritime characteristics; no bulk density or stowage factor data

**MVP RECOMMENDATION:** Use for cargo_category (domestic grade classification); not for trade or physical characteristic data

---

### SOURCE NAME: Argus Media - Coking Coal Market

**ORGANIZATION:** Argus Media

**OFFICIAL WEBSITE:** https://argusmedia.com/

**WHAT DATA IT PROVIDES:**
- Price assessments: Hard Coking Coal (HCC) CFR India, HCC fob Australia
- Market news and trade flow analysis
- Supply-demand analysis by region
- Price forecasts to 2035

**NAVIGATE AI FIELDS SUPPORTED:**
- commodity_price, trade_value, historical_trade_trends

**ACCESS TYPE:** PAID / SUBSCRIPTION

**API AVAILABLE:** LIMITED (data feeds available for licensed clients)

**DOWNLOAD FORMAT:** Market reports, daily assessments, Excel exports (for subscribers)

**UPDATE FREQUENCY:** Daily/weekly price assessments

**LICENSE / TERMS STATUS:** Commercial license required; reuse restrictions apply

**LIMITATIONS:** Price data reflects market values, not physical characteristics; subscription cost may be prohibitive for MVP

**MVP RECOMMENDATION:** NOT recommended for MVP unless budget allows; useful for price benchmarking in production

---

### SOURCE NAME: BigMint / IndexBox - India Coking Coal Import Data

**ORGANIZATION:** BigMint / IndexBox

**OFFICIAL WEBSITE:** https://www.indexbox.io/

**WHAT DATA IT PROVIDES:**
- India coking coal import volume by country (historical 2012-2025)
- Forecast data to 2035
- Import value trends
- Type-wise breakdown (PHCC, HCC, PCI, Met coke)

**NAVIGATE AI FIELDS SUPPORTED:**
- trade_quantity, import_quantity, historical_trade_trends, observation_date

**ACCESS TYPE:** PAID

**API AVAILABLE:** LIMITED

**DOWNLOAD FORMAT:** Excel exports, PDF reports

**UPDATE FREQUENCY:** Annual updates with forecasts

**LICENSE / TERMS STATUS:** Paid subscription; reuse restrictions

**LIMITATIONS:** Paid access; some forecast data is projected not actual

**MVP RECOMMENDATION:** NOT recommended for MVP unless project budget includes subscription; good for volume trends verification

---

### SOURCE NAME: TradeInt Bill of Lading Database

**ORGANIZATION:** TradeInt

**OFFICIAL WEBSITE:** https://tradeint.com/

**WHAT DATA IT PROVIDES:**
- Bill of lading level shipment records
- Exporter, importer, country of origin, destination port
- Quantity (MT), value (USD), HS code
- Loading/discharge port details

**NAVIGATE AI FIELDS SUPPORTED:**
- trade_quantity, commodity_price, origin_country, destination_country

**ACCESS TYPE:** PAID (partial free data)

**API AVAILABLE:** LIMITED

**DOWNLOAD FORMAT:** JSON, CSV (paid download)

**UPDATE FREQUENCY:** Near real-time (updated as bills of lading filed)

**LICENSE / TERMS STATUS:** Paid subscription; specific reuse rights per license

**LIMITATIONS:** Partial free access; full download requires payment; data may have reporting lag

**MVP RECOMMENDATION:** NOT recommended for MVP unless project budget includes access; provides granular shipment-level detail

---

## PART 5 — SOURCE ACCESS CLASSIFICATION

| Access Type | Description | Examples |
| ----------- | ------------ | -------- |
| OPEN / PUBLIC | Free access, no registration required; publicly available website content | Ministry of Coal website, IMSBC Code reference |
| FREE WITH REGISTRATION | Free access but requires user registration; no payment | DGCI&S trade data, UN Comtrade, IBM data |
| LIMITED ACCESS | Free or paid but with restrictions on volume, frequency, or reuse | Coal Controller portal, some IBM reports |
| PAID / LICENSED | Requires payment or commercial subscription | Argus Media, BigMint/IndexBox, TradeInt full access |
| RESTRICTED | Access limited to specific authorized users | SAIL internal data, commercial mine-level data |
| NEEDS OFFICIAL VERIFICATION | Access type unclear or uncertain | Some NGO/industry group data |

---

## PART 6 — DATA GAP ANALYSIS

| Required Data | Available? | Best Source | Limitation | MVP Solution |
| ------------- | ---------- | ----------- | ---------- | ------------ |
| cargo_name | YES | IMSBC Code, trade data | General "COAL" not coking-coal-specific | Use "Coking Coal" as cargo_name; flag grade-specific needs |
| cargo_category | YES | Ministry of Coal, IBM | Domestic focus; limited grade detail | Use "Metallurgical Coal" / "Coking Coal" as category |
| bulk_density | YES (range) | IMSBC Code | Grade-specific values vary | Use range 0.65-1.27 t/m³; note variability |
| stowage_factor | YES (range) | IMSBC Code | Grade-specific values vary | Use range 0.79-1.53 m³/t; note variability |
| handling_requirements | YES | IMSBC Code, safety guides | General guidelines only | Use IMSBC Code handling procedures |
| loading_requirements | YES | IMSBC Code, safety guides | Port-specific details lacking | Use general IMSBC loading requirements |
| discharge_requirements | YES | IMSBC Code, port data | Port-specific details lacking | Use general IMSBC discharge guidance |
| storage_requirements | PARTIAL | IMSBC Code, port authorities | Moisture-dependent storage needs | Note moisture sensitivity; use port-specific data |
| moisture_related_considerations | YES | IMSBC Code, safety guides | Self-heating and methane risks | Flag; monitor temperature/methane during voyage |
| suitable_vessel_types | YES | Industry knowledge | Vessel selection depends on volume | Handysize to Capesize for coking coal quantities |
| importing_country | YES | DGCI&S, Ministry of Coal | India-focused | Use India as primary importing_country |
| exporting_country | YES | UN Comtrade, DGCI&S | Country coverage varies | Use Australia, US, Russia, Mozambique, Indonesia |
| origin_country | YES | UN Comtrade, TradeBill of Lading | Some gaps in developing country reporting | Use known supplying countries |
| destination_country | YES | DGCI&S, port data | Port-specific discharge data | Use major Indian ports (Kolkata, Vishakhapatnam, etc.) |
| trade_quantity | YES | Ministry of Coal, DGCI&S | Good historical coverage | Use for MVP; most reliable Indian data |
| import_quantity | YES | Ministry of Coal, DGCI&S | Annual and monthly data | Use for MVP |
| export_quantity | PARTIAL | UN Comtrade, DGCI&S | India exports small volumes | Note limited export data |
| observation_date | YES | Ministry of Coal (annual), DGCI&S (monthly) | Yearly/monthly granularity | Use FY or calendar year for MVP |
| trade_value | YES | Ministry of Coal, DGCI&S | Value in ₹ and US$ | Use for MVP; available from Indian Gov sources |
| commodity_price | PARTIAL | Argus Media (price assessments) | Paid access; market not physical | Use limited price data if budget allows |
| historical_trade_trends | YES | UN Comtrade, IndexBox, Ministry of Coal | Coverage and consistency vary | Use multiple sources for trends |
| Australian coking coal exports | YES | IndexBox, Argus, TradeInt | Country-specific focus | Use for source country analysis |
| US coking coal exports | YES | IndexBox, Argus | Country-specific focus | Use for source country analysis |
| Russia coking coal exports | YES | IndexBox, Argus | Sanctions-affected data | Use with caution; growing India supplier |
| Mozambique coking coal exports | LIMITED | IndexBox, media reports | Smaller supplier, less data | Note as emerging source; limited data |

---

## PART 7 — RECOMMENDED MVP DATASET

### MUST HAVE (essential for MVP)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| cargo_name | HIGH | Required for voyage identification and charterparty matching |
| cargo_category | HIGH | Essential to distinguish coking from thermal coal |
| bulk_density | HIGH | Critical for hold capacity calculations and weight planning |
| stowage_factor | HIGH | Required for volume planning and loading optimization |
| trade_quantity | HIGH | Core trade metric for forecasting and volume expectations |
| importing_country | HIGH | India is the destination; essential for routing and port planning |
| exporting_country | HIGH | Required for source selection and supply chain planning |
| observation_date | MEDIUM | Temporal context for trade data; needed for trend analysis |
| trade_value | MEDIUM | Economic context for pricing and value assessment |

### NICE TO HAVE (useful but not essential)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| cargo_name details (grade/spec) | MEDIUM | Would improve cargo matching but not essential for MVP |
| bulk_density (grade-specific) | MEDIUM | Improves capacity calculations if grade known |
| stowage_factor (grade-specific) | MEDIUM | Improves volume calculations if grade known |
| handling_requirements | MEDIUM | Safety important but MVP can use general IMSBC guidelines |
| loading_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| discharge_requirements | MEDIUM | Port-specific details not essential for initial MVP |
| storage_requirements | LOW | Can be addressed port-by-port in production |
| moisture_related_considerations | MEDIUM | Important for safety; can use general IMSBC precautions |
| suitable_vessel_types | MEDIUM | Can use default vessel selection; refine later |
| commodity_price | MEDIUM | Useful for economic modeling but not essential for routing |

### FUTURE / PRODUCTION (requires additional data access or commercial/internal sources)

| Field | Priority | Rationale |
| ----- | -------- | -------- |
| price forecasts to 2035 | FUTURE | Requires commercial data (Argus, etc.) |
| grade-specific physical properties | FUTURE | Requires coal quality testing or commercial databases |
| port-specific loading/discharge rates | FUTURE | Requires terminal-specific data |
| long-term supply contracts | FUTURE | Requires internal SAIL data or commercial agreements |
| weathering/aging factors | FUTURE | Not routinely available; specialized research needed |
| multi-year historical trends (pre-2015) | FUTURE | UN Comtrade has some data but consistency varies |
| direct API integration for real-time trade | FUTURE | Requires commercial API subscriptions |
| vessel voyage optimization parameters | FUTURE | Requires integration with navigation system |
| coal rank and calorific value data | FUTURE | Requires quality testing data or commercial sources |
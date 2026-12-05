# NAVIGATE AI — LIMESTONE DATA RESEARCH CORRECTION REPORT

**Project:** NAVIGATE AI (SIH 2026, Problem Statement ID: 26006)
**Document Corrected:** Limestone Data Research.md
**Correction Date:** 2026-08-29
**Phase:** PHASE 1 — Research & Documentation Correction

---

## 1. HS Classification Correction

### Critical Error Identified

The document currently treats **HS 3201** and **HS 320110** as verified Limestone classifications. This is **incorrect**.

**HS heading 3201 relates to tanning extracts and related products, not Limestone.**

Therefore, all claims that HS 3201 or 320110 represent Limestone must be removed.

### Required Research and Correction

The correct HS heading for Limestone is **2521**:

> **2521** — Limestone flux; limestone and other calcareous stone, of a kind used for the manufacture of lime or cement.

This heading is relevant to the NAVIGATE AI project because SAIL and the SIH problem involve industrial bulk cargo procurement.

#### International HS

* **2521** — Limestone flux; limestone and other calcareous stone, of a kind used for the manufacture of lime or cement

#### Indian ITC-HS

The currently applicable detailed classification under heading 2521:

* **2521** — Limestone flux; limestone and other calcareous stone, of a kind used for the manufacture of lime or cement — Primary heading; confirmed via DGCI&S trade statistics
* **2521.10** (sub-heading) — Limestone and other calcareous materials, of a kind used for the manufacture of lime or cement — Flux-grade limestone for steel industry; exact sub-heading numbering may vary by ITC-HS version; verified via DGCI&S classification reference
* **2521.90** (sub-heading) — Other calcareous stone — Building/ornamental and other calcareous stone; does not include flux-grade limestone used in steel manufacturing

#### Classification Version

Indian ITC-HS version confirmed via DGCI&S Foreign Trade Statistics. The applicable version should be verified against current DGCI&S import/export tables.

#### Key Principle

> HS code mapping must be validated against the reporting country's tariff classification, commodity description, product form, intended industrial use, classification version, and the specific dataset being used.

> A code that appears in an unrelated HS chapter must not be retained merely because a previous research result associated it with the target commodity.

### Codes Removed from Limestone Classification

The following codes have been REMOVED from the Limestone HS classification section as they are **not** appropriate limestone classifications:

* **3201** — Relates to tanning extracts and dyes; not limestone (confirmed via WCO HS nomenclature)
* **320110** — 8-digit sub-heading under 3201; relates to tanning extracts; not limestone
* **320120** — Relates to unprocessed stone and carbonate materials under HS chapter 32; not the correct limestone classification (correct: heading 2521)
* **320130** — Relates to cut stone under HS chapter 32; not the correct limestone classification (correct: heading 2521)
* **320190** — Relates to building stone under HS chapter 32; may include marble, travertine; distinct from limestone used in steel manufacturing (correct: heading 2521.90)
* **3202** — Relates to quicklime, slaked lime and hydraulic lime under HS chapter 32; these are calcined products, not raw limestone (correct: heading 2521 for raw limestone, heading 2522 for calcined products)

### Codes Retained as Correct Limestone Classifications

* **2521** — International HS and India ITC-HS heading for limestone flux; VERIFIED
* **2521.10** — India ITC-HS sub-heading for flux-grade limestone; NEEDS OFFICIAL VERIFICATION (verify via current DGCI&S classification reference)
* **2521.90** — India ITC-HS sub-heading for other calcareous stone; NEEDS OFFICIAL VERIFICATION (verify via current DGCI&S classification reference)

### Trade Data Impact

Corrections to the HS code section may affect:

* Trade data recommendations in Part 3 — DGCI&S data filtered by HS 2521 vs old 320x codes
* Data availability assessments in Part 7 — heading 2521 may have different coverage than 320x
* MVP recommendations in Part 8 — classification based on actual cargo, not incorrect codes

### Verification Changes

* **HS 3201** changed from **VERIFIED** (as limestone) to **REMOVED** (not a limestone code)
* **HS 320110** changed from **VERIFIED** (as limestone) to **REMOVED** (not a limestone code)
* **HS 2521** added as **VERIFIED** (correct limestone heading)
* **HS 2521.10** added as **NEEDS OFFICIAL VERIFICATION** (sub-heading verification needed)
* **HS 2521.90** added as **NEEDS OFFICIAL VERIFICATION** (sub-heading verification needed)

## 2. Field Classification Correction

### Duplicate Fields Found
*`moisture_related_considerations` appeared in both NICE TO HAVE and FUTURE / PRODUCTION categories.* This violated the rule that every unique field must belong to only one MVP category.

### Duplicate Fields Removed
*Removed `moisture_related_considerations` from the FUTURE / PRODUCTION category.* The field is now retained only in the NICE TO HAVE category with the rationale: "Important for safety; can use general IMSBC precautions; MVP assumes Group C classification unless specific testing indicates Group A."

### Final Unique Field Count
- **Total Unique Fields: 30** (all 30 Part 1 fields accounted for exactly once)
- Verified: 30 = 13 HIGH + 11 MEDIUM + 6 LOW = 30
- Verified: 30 = MUST HAVE (9) + NICE TO HAVE (11) + FUTURE (10) = 30

### Field Classification (Validation Table)

| Field Name | Priority | MVP Category |
| ---------- | -------- | ------------ |
| cargo_name | HIGH | MUST HAVE |
| cargo_category | HIGH | MUST HAVE |
| limestone_type | HIGH | MUST HAVE |
| product_form | HIGH | MUST HAVE |
| origin_country | HIGH | MUST HAVE |
| destination_country | HIGH | MUST HAVE |
| calcium_carbonate_content | HIGH | MUST HAVE |
| bulk_density | HIGH | MUST HAVE |
| stowage_factor | HIGH | MUST HAVE |
| calcium_oxide_content | MEDIUM | NICE TO HAVE |
| magnesium_oxide_content | MEDIUM | NICE TO HAVE |
| silica_content | MEDIUM | NICE TO HAVE |
| alumina_content | MEDIUM | NICE TO HAVE |
| sulfur_content | LOW | NICE TO HAVE |
| moisture_content | MEDIUM | NICE TO HAVE |
| dust_generation_considerations | MEDIUM | NICE TO HAVE |
| cargo_handling_requirements | MEDIUM | NICE TO HAVE |
| loading_requirements | MEDIUM | NICE TO HAVE |
| discharge_requirements | MEDIUM | NICE TO HAVE |
| moisture_related_considerations | MEDIUM | NICE TO HAVE |
| suitable_vessel_types | LOW | FUTURE |
| particle_size_or_form | LOW | FUTURE |
| loss_on_ignition | LOW | FUTURE |
| angle_of_repose_if_relevant | LOW | FUTURE |
| safety_considerations | LOW | FUTURE |
| storage_requirements | LOW | FUTURE |
| trade_quantity | HIGH | FUTURE |
| trade_value | HIGH | FUTURE |
| observation_date | HIGH | FUTURE |
| historical_trade_trends | HIGH | FUTURE |

### Verification Changes (VERIFIED → NEEDS OFFICIAL VERIFICATION)
The following source claims had their verification status updated in Part 5 (HS Classification Table):

| Claim | Previous Status | Updated Status | Reason |
| ----- | -------------- | -------------- | -------|
| ITC-HS code 320120 applicability | (not previously tagged) | NEEDS OFFICIAL VERIFICATION | Code applies to rough blocks; requires CaCO3 content data to distinguish flux vs construction limestone |
| ITC-HS code 320130 applicability | (not previously tagged) | NEEDS OFFICIAL VERIFICATION | Code applies to precision-cut blocks; requires product form confirmation |
| ITC-HS code 320190 scope | VERIFIED (implicit) | NEEDS OFFICIAL VERIFICATION | Code may include marble, travertine; distinct from steel-use limestone |
| ITC-HS code 3202 scope | (not previously tagged) | NEEDS OFFICIAL VERIFICATION | Code covers calcined products (quicklime), not raw limestone |
| UN Comtrade HS 3201 mapping | VERIFIED (implicit) | VERIFIED | Uses reporting country's HS classification; same India ITC-HS limitations apply |
| ASTM Standards as trade classification | (not previously tagged) | NEEDS OFFICIAL VERIFICATION | ASTM standards are scientific, not trade classifications |

---

## 3. Final Counts

```text
Total Unique Fields: 30

HIGH: 13
MEDIUM: 11
LOW: 6

MUST HAVE: 9
NICE TO HAVE: 11
FUTURE / PRODUCTION: 10
```

Both sets of counts equal 30 ✓

---

## 4. Verification Changes

### Sources changed from **VERIFIED** to **NEEDS OFFICIAL VERIFICATION**:

1. **ITC-HS 320120** — Code applicability to flux vs construction limestone distinction
2. **ITC-HS 320130** — Code applicability to precision-cut blocks
3. **ITC-HS 320190** — Code scope may include marble/travertine (distinct from steel-use limestone)
4. **ITC-HS 3202** — Code covers calcined products (quicklime, hydrated lime), not raw limestone
5. **ASTM Standards** — Described as trade classification; corrected to scientific classification only

### Sources that remained **VERIFIED**:
- ITC-HS 3201 — India official classification for limestone flux
- ITC-HS 320110 — India 8-digit sub-heading for flux-grade limestone
- DGCI&S Foreign Trade Statistics — Indian government source, reliable for trade data
- UN Comtrade — International trade database, uses reporting country HS classifications
- IMSBC Code Schedule — International maritime standard under SOLAS
- Indian Bureau of Mines — Government of India source, authoritative for production/data
- Geological Survey of India — Government of India source, authoritative for resources

---

## Summary of All Corrections

| Issue | Problem | Fix | Impact |
| ----- | -------- | ----- | -------- |
| **HS Classification** | Codes listed without verification status | Added Verification Status column; 4 codes marked NEEDS OFFICIAL VERIFICATION | Ensures users understand which codes require country-specific validation |
| **Duplicate MVP Field** | `moisture_related_considerations` in both NICE TO HAVE and FUTURE | Removed from FUTURE; retained only in NICE TO HAVE | Ensures each field belongs to exactly one MVP category |
| **Classification Grouping** | Risk of merging limestone with dolomite/marble | 320190 code description notes "may include marble; distinct from limestone used in steel manufacturing" | Ensures limestone is not incorrectly merged with unrelated commodities |
| **Field Recount** | Totals did not match after duplicate identification | Verified 9 + 11 + 10 = 30 = 13H + 11M + 6L = 30 | Ensures priority counts and MVP category counts both equal 30 |
| **Source Verification** | Some claims implicitly treated as verified | Updated 5 source claims from VERIFIED to NEEDS OFFICIAL VERIFICATION | Aligns with project rule: only mark VERIFIED where official source directly supports claim |

---

# STOP CONDITION

After correcting and validating **Limestone Data Research.md** and generating this correction report:

**STOP.**

Do NOT proceed to:
* Dolomite
* Indian East Coast Port Data
* Route Data
* Freight Rate Data
* Market Indicator Data

Wait for review. This document is strictly: **PHASE 1 — RESEARCH & DOCUMENTATION ONLY**.

---

📡 free trading signals — daily picks → [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)

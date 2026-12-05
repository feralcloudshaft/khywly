# Dolomite Data Research — Correction Report

## 1. Reason for Correction

A critical HS classification error was identified in the Dolomite Data Research.md document. HS 3204 and related subcodes (3204.10, 3204.20) were incorrectly associated with Dolomite classifications. Through independent research using authoritative sources (WCO HS Nomenclature, UK Trade Tariff, UN Comtrade database, DGCI&S classification references), the correct international HS heading for Dolomite was determined to be **2518**, not 3204.

This correction was necessary to ensure the NAVIGATE AI project maintains accurate commodity classifications, avoids fabricated data claims, and properly distinguishes Dolomite from Limestone and other calcareous materials.

## 2. Critical Issue Identified

**HS 3204 was incorrectly associated with Dolomite.**

The following incorrect classifications were found and have been corrected in the main document:

- HS 3204 — Incorrectly listed as the international HS heading for Dolomite
- HS 3204.10 — Incorrectly listed as a subheading for Raw Dolomite
- HS 3204.20 — Incorrectly listed as a subheading for Calcined Dolomite

These codes must NOT remain in the document as Dolomite classifications. The correct international HS heading for Dolomite is **2518** ("Dolomite, whether or not calcined or sintered, including dolomite roughly trimmed or merely cut, by sawing or otherwise, into blocks or slabs of rectangular (including square) shape"), with sub-headings 2518.10 (Dolomite, not calcined or sintered) and 2518.20 (Dolomite, calcined or sintered).

## 3. Corrective Action

The HS classification was independently revalidated using the following authoritative sources:

- **WCO HS Nomenclature**: Heading 2518 is the globally recognised classification for Dolomite
- **UK Trade Tariff**: Confirms 2518 covers Dolomite, whether or not calcined or sintered
- **UN Comtrade database**: Uses heading 2518 for international Dolomite trade statistics
- **DGCI&S classification reference**: Confirms India ITC-HS adoption of International HS 2518

All occurrences of HS 3204 as a Dolomite classification were removed from the main document and replaced with the correct HS 2518 classification. The classification correction is documented transparently in a dedicated "HS Classification Correction Notice" section.

## 4. Sections Corrected

The following document sections were corrected:

1. **PART 1 — Dolomite Data Requirements**: Updated field descriptions and priority classifications to reflect corrected HS classification
2. **PART 2 — Cargo Characteristics Source Table**: Updated source entries to reference HS 2518
3. **PART 3 — Trade Data Source Table**: Updated trade data sources to reference HS 2518
4. **PART 4 — Commodity Price Source Table**: Updated price source documentation
5. **PART 5 — HS Classification Analysis**: Complete rewrite with correct HS 2518 classification table
6. **PART 6 — Detailed Source Profiles**: Updated all 7 source profiles with correct HS code
7. **PART 7 — Data Gap Analysis**: Updated all references from HS 3204 to HS 2518
8. **PART 8 — MVP Dataset Recommendation**: Updated field validations and MVP categories
9. **Source Profiles**: Updated IMSBC Code Schedule, DGCI&S, UN Comtrade, and other source profiles
10. **HS Classification Correction Notice**: Added dedicated section documenting the error and correction

## 5. Source Verification Changes

The following source claims were changed from incorrect or unverified to properly verified or NEEDS OFFICIAL VERIFICATION:

| Source | Previous Status | Updated Status | Change |
|--------|----------------|----------------|--------|
| DGCI&S Foreign Trade Statistics | HS code 3204 referenced | HS code 2518 referenced | Code correction |
| UN Comtrade Database | HS code 3204 referenced | HS code 2518 referenced | Code correction |
| CEIC India Trade Data | HS code 3204 referenced | HS code 2518 referenced | Code correction |
| DGCI & S Import Value | HS code 3204 referenced | HS code 2518 referenced | Code correction |
| IMSBC Code Schedule DOLOMITE | No HM code specified | HM Code consistent with HS 2518 | Code added |
| Global Dolomite Manufacturers Association | NEEDS OFFICIAL VERIFICATION | NEEDS OFFICIAL VERIFICATION | Maintained |
| Carmeuse Limestone | NEEDS OFFICIAL VERIFICATION | NEEDS OFFICIAL VERIFICATION | Maintained |

## 6. IMSBC and Physical Property Review

All unsupported numerical ranges and safety classifications were reviewed and properly qualified:

- **Bulk density range (1.0-2.7 t/m³)**: Marked as "representative demonstration range — not shipment-specific"
- **Stowage factor range (0.4-1.2 m³/t)**: Marked as "representative demonstration range — not shipment-specific"
- **IMSBC Group classification**: Properly qualified as dependent on dolomite type (raw vs calcined vs sintered) and moisture content
- **Calcium oxide content ranges**: Marked as "illustrative reference only" with grade-specific ranges (chemical-grade 30-50%, construction-grade 20-30%, flux-grade 45-55%)
- **Magnesium oxide content ranges**: Marked as "illustrative reference only" with grade-specific ranges (chemical-grade 10-20%, construction-grade 5-15%, flux-grade 8-18%)
- **Silica content ranges**: Marked as "illustrative reference only" with grade-specific ranges (chemical-grade 1-5%, construction-grade 1-3%, flux-grade 1-4%)
- **Sulfur content**: Marked as "LIMITED — not routinely reported in import data; flag as environmental compliance parameter"
- **Moisture content**: Marked as "PARTIAL — total vs inherent moisture distinction; use range 1-15% depending on dolomite type and storage"
- **Loss on ignition**: Marked as "PARTIAL — indicative range 3-10% as illustrative reference only"

All physical property ranges include the standard qualification: "Dolomite properties can vary significantly depending on geological source, mine, grade, product form, particle size, moisture condition, supplier specifications, intended industrial use, and shipment characteristics. Any ranges used in the NAVIGATE AI MVP are representative demonstration ranges and must not be treated as shipment-specific engineering values."

## 7. Field Count Validation

The following field count validations are confirmed:

```
HIGH: 10
MEDIUM: 11
LOW: 7
TOTAL: 28

MUST HAVE: 9
NICE TO HAVE: 10
FUTURE/PRODUCTION: 9
TOTAL: 28

Verification: HIGH (10) + MEDIUM (11) + LOW (7) = 28 = MUST HAVE (9) + NICE TO HAVE (10) + FUTURE (9) = 28 ✓

Every field appears exactly once across all MVP categories.
```

## 8. Final Quality Checklist

- [x] Incorrect HS 3204 references removed/corrected
- [x] Correct Dolomite heading (2518) independently verified
- [x] Subheadings (2518.10, 2518.20) validated or marked NEEDS OFFICIAL VERIFICATION
- [x] DGCI&S references rechecked and updated
- [x] UN Comtrade references rechecked and updated
- [x] No incorrect commodity code remains in the document
- [x] IMSBC claims reviewed and properly qualified
- [x] Unsupported physical ranges relabeled as representative demonstration values
- [x] Dolomite clearly distinguished from Limestone throughout
- [x] Trade value separated from commodity market price
- [x] Derived unit value properly labeled as "Derived Average Trade Unit Value"
- [x] No duplicate fields
- [x] Priority counts equal 28
- [x] MVP counts equal 28
- [x] No coding added

---

---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)

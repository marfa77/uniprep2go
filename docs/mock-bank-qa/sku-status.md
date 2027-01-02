# SKU status board

Generated 2027-01-02 by `npm run sku:status` from the live mock configs, the git bank exports, `audit:bank-quality` and the dated rows in `bank-audit-ledger.md`. Do not edit by hand: add a ledger row for the work, then re-run.

Status: **ok** = 0 FAIL gates, no padding, bank at floor, content review in the ledger · **thin-bank** = clean and reviewed but bank below the 2× floor · **unreviewed** = mechanically clean, never content-reviewed · **small-bank** = clean gates but the unique bank is too small for Mock Pass retakes (60-from-60, 75-from-75…) · **point-fix** = FAIL gates on ≤10% of items (or ≤6), fixable in place · **civic** = citizenship test built on the official question pool (separate standard; never rebuilt from mock fixes; gates shown for reference) · **rewrite** = FAIL on >10% of items, a bank-level FAIL (key bias, longest-correct rate) or length padding. Small banks also list “bank N for NQ session” under issues.

| Status | SKUs | with live Anki |
|---|---|---|
| ok | 96 | 54 |
| thin-bank | 0 | 0 |
| unreviewed | 2 | 1 |
| small-bank | 1 | 0 |
| point-fix | 0 | 0 |
| rewrite | 4 | 1 |
| civic | 19 | 19 |
| **total live mocks** | **122** | **75** |

Products without a mock and catalog totals: bottom of this file.

## Live mocks (+ linked Anki)

| Status | Mock | Anki | Session / bank | Last work | Issues |
|---|---|---|---|---|---|
| rewrite | `us-citizenship-readiness-check` | live | 30 / 128 | 2026-12-06 | FAIL (60 items + bank-level): correct, correct >40% longer than every distractor |
| rewrite | `dha-registered-nurse-readiness-check` | planned | 25 / 25 | 2027-01-02 | FAIL (3 items + bank-level): correct, correct >40% longer than every distractor; bank 25 for 25Q session |
| rewrite | `scfhs-snle-readiness-check` | planned | 25 / 25 | 2027-01-02 | FAIL (7 items + bank-level): correct, correct >40% longer than every distractor; bank 25 for 25Q session |
| rewrite | `uae-cisi-financial-rules-readiness-check` | planned | 25 / 25 | 2027-01-02 | FAIL (0 items + bank-level): correct; bank 25 for 25Q session |
| small-bank | `unarmed-security-officer-readiness-check` | planned | 60 / 60 | 2026-12-19 | bank 60 for 60Q session |
| unreviewed | `sie-quick-diagnostic` | live | 25 / 250 | 2026-11-14 | bank quality not audited: missing git export or audit result |
| unreviewed | `dubai-rera-broker-readiness-check` | planned | 60 / 265 | — | no content review in ledger |
| ok | `abo-optician-readiness-check` | live | 60 / 220 | 2026-11-23 | — |
| ok | `ace-cpt-readiness-check` | live | 60 / 300 | 2026-10-14 | — |
| ok | `acsm-cpt-readiness-check` | live | 60 / 120 | 2026-10-18 | — |
| ok | `al-real-estate-readiness-check` | live | 60 / 120 | 2026-10-20 | — |
| ok | `ardms-spi-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `ashrae-certifications-readiness-check` | live | 50 / 250 | 2026-10-30 | — |
| ok | `aspt-phlebotomy-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `bms-bas-readiness-check` | live | 60 / 120 | 2026-10-31 | — |
| ok | `california-real-estate-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `ccht-dialysis-readiness-check` | live | 60 / 220 | 2026-11-16 | — |
| ok | `cdcp-readiness-check` | live | 40 / 250 | 2026-12-19 | — |
| ok | `cem-readiness-check` | live | 50 / 250 | 2026-10-15 | — |
| ok | `cfa-level-1-readiness-check` | live | 60 / 300 | 2026-12-19 | — |
| ok | `cfa-level-2-readiness-check` | live | 60 / 250 | 2026-12-19 | — |
| ok | `cfp-certification-readiness-check` | live | 120 / 240 | 2026-11-07 | — |
| ok | `cfps-readiness-check` | live | 80 / 400 | 2026-10-14 | — |
| ok | `cscs-nsca-readiness-check` | live | 60 / 250 | 2026-11-25 | — |
| ok | `enrolled-agent-readiness-check` | live | 120 / 240 | 2026-11-07 | — |
| ok | `epa-608-readiness-check` | live | 40 / 200 | 2026-10-13 | — |
| ok | `fl-real-estate-readiness-check` | live | 60 / 120 | 2026-10-19 | — |
| ok | `frm-part-1-readiness-check` | live | 50 / 250 | 2026-12-19 | — |
| ok | `gmat-focus-readiness-check` | live | 45 / 200 | 2026-12-09 | — |
| ok | `gre-readiness-check` | live | 30 / 350 | 2026-10-18 | — |
| ok | `leed-ap-bd-c-readiness-check` | live | 60 / 120 | 2026-12-19 | — |
| ok | `leed-ap-om-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `leed-green-associate-readiness-check` | live | 60 / 220 | 2026-11-26 | — |
| ok | `life-and-health-insurance-readiness-check` | live | 60 / 250 | 2026-11-14 | — |
| ok | `medical-scribe-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `mortgage-loan-originator-readiness-check` | live | 120 / 240 | 2026-10-15 | — |
| ok | `mrics-quantity-surveying-readiness-check` | live | 50 / 250 | 2026-12-19 | — |
| ok | `mrics-readiness-check` | live | 50 / 250 | 2026-10-18 | — |
| ok | `nebosh-readiness-check` | live | 50 / 250 | 2026-10-14 | — |
| ok | `nha-cpct-readiness-check` | live | 120 / 240 | 2026-10-22 | — |
| ok | `ny-real-estate-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `parapro-readiness-check` | live | 60 / 220 | 2026-12-19 | — |
| ok | `pmp-readiness-check` | live | 51 / 346 | 2026-11-14 | — |
| ok | `property-casualty-insurance-readiness-check` | live | 60 / 250 | 2026-11-14 | — |
| ok | `ptcb-pharmacy-technician-mock` | live | 90 / 270 | 2026-12-19 | — |
| ok | `rd-exam-readiness-check` | live | 120 / 240 | 2026-10-16 | — |
| ok | `real-estate-appraiser-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `sat-readiness-check` | live | 49 / 160 | 2026-10-02 | — |
| ok | `series-6-readiness-check` | live | 120 / 240 | 2026-11-13 | — |
| ok | `series-63-readiness-check` | live | 60 / 250 | 2026-11-14 | — |
| ok | `series-65-readiness-check` | live | 120 / 240 | 2026-11-13 | — |
| ok | `series-66-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| ok | `series-7-readiness-check` | live | 60 / 250 | 2026-11-14 | — |
| ok | `series-79-readiness-check` | live | 120 / 240 | 2026-11-11 | — |
| ok | `series-99-readiness-check` | live | 120 / 240 | 2026-11-14 | — |
| ok | `servsafe-manager-mock` | live | 90 / 270 | 2026-11-14 | — |
| ok | `sie-full-mock` | live | 75 / 250 | 2026-11-14 | — |
| ok | `six-sigma-green-belt-readiness-check` | live | 60 / 120 | 2026-11-07 | — |
| ok | `tx-real-estate-readiness-check` | live | 60 / 120 | 2026-10-14 | — |
| ok | `veterinary-assistant-readiness-check` | live | 60 / 220 | 2026-12-19 | — |
| ok | `well-ap-readiness-check` | live | 50 / 250 | 2026-10-13 | — |
| ok | `aama-cma-readiness-check` | planned | 60 / 120 | 2026-10-15 | — |
| ok | `aapc-ccs-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `aapc-cpc-readiness-check` | planned | 60 / 120 | 2026-11-19 | — |
| ok | `aha-bls-provider-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `amt-rma-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `armed-security-officer-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `ascp-mls-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `ascp-mlt-readiness-check` | planned | 60 / 120 | 2026-11-20 | — |
| ok | `barber-state-readiness-check` | planned | 60 / 120 | 2026-11-20 | — |
| ok | `capm-readiness-check` | planned | 60 / 120 | 2026-10-28 | — |
| ok | `cda-childcare-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `cdl-general-knowledge-readiness-check` | planned | 60 / 120 | 2026-11-09 | — |
| ok | `cdl-hazmat-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `cdl-school-bus-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `crcst-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `danb-gc-readiness-check` | planned | 60 / 120 | 2026-11-20 | — |
| ok | `danb-ice-readiness-check` | planned | 60 / 120 | 2026-11-21 | — |
| ok | `electrical-journeyman-readiness-check` | planned | 60 / 120 | 2026-11-10 | — |
| ok | `first-aid-cpr-readiness-check` | planned | 60 / 120 | 2026-11-23 | — |
| ok | `forklift-operator-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `funeral-service-arts-readiness-check` | planned | 60 / 120 | 2026-10-29 | — |
| ok | `home-health-aide-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `issa-cpt-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `mblex-readiness-check` | planned | 60 / 120 | 2026-10-27 | — |
| ok | `medical-billing-specialist-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `medicare-counseling-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `medication-aide-readiness-check` | planned | 60 / 120 | 2026-11-20 | — |
| ok | `nasm-cpt-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `nbrc-tmc-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `nclex-rn-readiness-check` | planned | 60 / 120 | 2026-11-07 | — |
| ok | `nha-cbcs-readiness-check` | planned | 60 / 120 | 2026-12-09 | — |
| ok | `nha-cmaa-readiness-check` | planned | 60 / 120 | 2026-11-20 | — |
| ok | `nremt-aemt-readiness-check` | planned | 60 / 120 | 2026-10-28 | — |
| ok | `nremt-emr-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `nremt-emt-readiness-check` | planned | 60 / 120 | 2026-10-15 | — |
| ok | `nsca-cpt-readiness-check` | planned | 60 / 120 | 2026-11-12 | — |
| ok | `pest-control-applicator-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `pharmacy-technician-excpt-readiness-check` | planned | 60 / 128 | 2026-11-23 | — |
| ok | `rbt-behavior-technician-readiness-check` | planned | 60 / 120 | 2026-10-27 | — |
| ok | `shrm-cp-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `shrm-scp-readiness-check` | planned | 60 / 120 | 2026-10-14 | — |
| ok | `wastewater-operator-1-readiness-check` | planned | 60 / 120 | 2026-10-29 | — |
| civic | `australian-citizenship-readiness-check` | live | 60 / 199 | 2026-12-09 | FAIL (165 items + bank-level): near-duplicate / templated stems (>=0.8), thin/template explanations, correct, correct >40% longer than every distractor |
| civic | `belgium-flanders-mo-readiness-check` | live | 60 / 300 | 2026-12-19 | — |
| civic | `belgium-wallonie-citoyennete-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| civic | `canadian-citizenship-readiness-check` | live | 60 / 200 | 2026-12-09 | FAIL (132 items + bank-level): near-duplicate / templated stems (>=0.8), thin/template explanations, correct, correct >40% longer than every distractor |
| civic | `ccse-espana-readiness-check` | live | 60 / 60 | 2026-12-09 | FAIL (54 items + bank-level): thin/template explanations, correct, correct >40% longer than every distractor; bank 60 for 60Q session |
| civic | `czech-citizenship-readiness-check` | live | 60 / 60 | 2026-12-09 | FAIL (14 items + bank-level): correct, correct >40% longer than every distractor; bank 60 for 60Q session |
| civic | `denmark-indfoedsretsproeven-readiness-check` | live | 60 / 60 | 2026-12-09 | FAIL (15 items + bank-level): template/thin distractor notes, thin/template explanations, correct; bank 60 for 60Q session |
| civic | `finland-kansalaisuuskoe-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| civic | `leben-in-deutschland-readiness-check` | live | 60 / 296 | 2026-12-06 | FAIL (159 items + bank-level): near-duplicate / templated stems (>=0.8), thin/template explanations, correct, correct >40% longer than every distractor |
| civic | `life-in-the-uk-readiness-check` | live | 60 / 201 | 2026-12-09 | FAIL (160 items + bank-level): near-duplicate / templated stems (>=0.8), thin/template explanations, correct, correct >40% longer than every distractor |
| civic | `luxembourg-vivre-ensemble-readiness-check` | live | 40 / 168 | 2026-12-09 | — |
| civic | `naturalisation-francaise-readiness-check` | live | 40 / 200 | 2026-12-19 | FAIL (134 items + bank-level): near-duplicate / templated stems (>=0.8), thin/template explanations, correct, correct >40% longer than every distractor |
| civic | `naturalisation-suisse-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| civic | `naturalizzazione-svizzera-readiness-check` | live | 60 / 120 | 2026-12-09 | — |
| civic | `norway-statsborgerproven-readiness-check` | live | 60 / 60 | 2026-12-09 | FAIL (38 items + bank-level): template/thin distractor notes, thin/template explanations, correct, correct >40% longer than every distractor; bank 60 for 60Q session |
| civic | `polish-citizenship-readiness-check` | live | 60 / 60 | 2026-12-09 | FAIL (13 items + bank-level): correct, correct >40% longer than every distractor; bank 60 for 60Q session |
| civic | `portugal-nacionalidade-readiness-check` | live | 60 / 60 | 2026-12-09 | FAIL (1 items + bank-level): thin/template explanations, correct; bank 60 for 60Q session |
| civic | `sweden-medborgarskapsprov-readiness-check` | live | 60 / 60 | 2026-12-09 | FAIL (13 items + bank-level): thin/template explanations, correct; bank 60 for 60Q session |
| civic | `swiss-citizenship-readiness-check` | live | 60 / 120 | 2026-12-09 | — |

## Catalog totals

| Line | Count |
|---|---|
| Live mocks | 122 |
| … with a live Anki / PDF pair | 75 |
| … with a planned Anki pair | 47 |
| Products without a mock (Anki, PDF, app, bundle) | 118 (available 40, planned 78) |
| Catalog decks total (`decks.ts`) | 238 (available 114) |
| Language decks moved to Prep2Go (Gumroad file, Lemon pending) | 28 |

Gaivota comics, Prep2Go mock packs and Pro live in the CIPLE repo and are not on this board.

## Products without a mock

No bank gates apply; status comes from the ledger only (**reviewed** = has a dated ledger row).

| Status | Product | Sale | Category | Format | Last work |
|---|---|---|---|---|---|
| reviewed | `bench-energy-coal-trader-anki-deck` | available | professional | .apkg | 2026-11-02 |
| reviewed | `cfa-level-1-formula-reference-2026` | available | finance | PDF | 2026-12-19 |
| reviewed | `cfa-level-1-pass-pack` | available | finance | .apkg + PDF | 2026-12-19 |
| reviewed | `cfa-level-2-formula-reference-2026` | available | finance | PDF | 2026-12-19 |
| reviewed | `portuguese-survival-anki-deck` | available | language | .apkg | 2026-10-24 |
| reviewed | `ptcb-2026-pass-pack` | available | professional | .apkg + PDF | 2026-12-19 |
| reviewed | `ptcb-study-guide-2026` | available | professional | PDF | 2026-12-19 |
| reviewed | `aswb-bachelors-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `aswb-clinical-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `nail-technician-state-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `nate-core-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `phr-hrci-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `physical-therapy-aide-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `plumbing-journeyman-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `praxis-core-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `praxis-special-education-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `precision-nutrition-l1-anki-deck` | planned | professional | .apkg | 2026-10-04 |
| reviewed | `servsafe-food-handler-anki-deck` | planned | professional | .apkg | 2026-10-02 |
| reviewed | `veterinary-technician-vtne-anki-deck` | planned | professional | .apkg | 2026-10-15 |
| unreviewed | `ak-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `ar-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `australia-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `az-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `bench-energy-metal-trader-anki-deck` | available | professional | .apkg | — |
| unreviewed | `bench-energy-oil-trader-anki-deck` | available | professional | .apkg | — |
| unreviewed | `canada-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `cat4-level-d-anki-deck-printable-pdf` | available | academic | .apkg | — |
| unreviewed | `co-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `commodity-trader-pack-bundle` | available | professional | .apkg | — |
| unreviewed | `delf-prim-printable-french-flashcards` | available | language | PDF | — |
| unreviewed | `ga-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `germany-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `ib-biology-sl-anki-deck` | available | academic | .apkg | — |
| unreviewed | `il-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `japan-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `ma-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `mi-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `nc-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `netherlands-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `nj-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `oh-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `pa-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `portugal-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `saudi-arabia-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `servsafe-manager-complete-study-guide` | available | professional | PDF | — |
| unreviewed | `singapore-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `south-africa-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `uae-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `uk-survival-guide-prep2go-app` | available | immigration | App | — |
| unreviewed | `us-adaptation-english-prep2go-app` | available | immigration | App | — |
| unreviewed | `va-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `wa-real-estate-anki-deck` | available | professional | .apkg | — |
| unreviewed | `alcohol-server-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `arabic-survival-phrases-anki-deck` | planned | language | .apkg | — |
| unreviewed | `aswb-masters-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `australian-citizenship-prep2go-app` | planned | immigration | App | — |
| unreviewed | `canadian-citizenship-prep2go-app` | planned | immigration | App | — |
| unreviewed | `cdl-air-brakes-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `cdl-combination-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `cdl-doubles-triples-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `cdl-passenger-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `cdl-tankers-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `cfa-level-1-formula-deck` | planned | finance | .apkg | — |
| unreviewed | `citizenship-naturalization-anki-bundle` | planned | language | .apkg | — |
| unreviewed | `cosmetology-state-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `ct-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `de-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `esthetician-state-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `hi-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `ia-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `id-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `in-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `japanese-survival-phrases-anki-deck` | planned | language | .apkg | — |
| unreviewed | `korean-survival-phrases-anki-deck` | planned | language | .apkg | — |
| unreviewed | `ks-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `ky-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `la-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `leben-in-deutschland-prep2go-app` | planned | immigration | App | — |
| unreviewed | `life-in-the-uk-prep2go-app` | planned | immigration | App | — |
| unreviewed | `md-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `me-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `mn-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `mo-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `ms-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `mt-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nabcep-associate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `naturalisation-francaise-prep2go-app` | planned | immigration | App | — |
| unreviewed | `nbdhe-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nbstsa-cst-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nclex-pn-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nd-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `ne-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nh-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nha-ccma-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nha-cpt-phlebotomy-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nm-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nnaap-cna-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `notary-public-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nremt-paramedic-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `nv-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `ok-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `or-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `osha-10-general-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `praxis-elementary-education-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `ri-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `russian-survival-phrases-anki-deck` | planned | language | .apkg | — |
| unreviewed | `sc-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `sd-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `spanish-italian-paired-anki-deck` | planned | language | .apkg | — |
| unreviewed | `swiss-citizenship-anki-deck` | planned | language | .apkg | — |
| unreviewed | `tn-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `us-citizenship-test-prep2go-app` | planned | immigration | App | — |
| unreviewed | `ut-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `vt-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `water-treatment-operator-1-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `wi-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `wv-real-estate-anki-deck` | planned | professional | .apkg | — |
| unreviewed | `wy-real-estate-anki-deck` | planned | professional | .apkg | — |

## Language decks sold on Prep2Go

Source of truth: Prep2Go app DB (audit there, then rebuild apkg + Gumroad). Old UniPrep2Go URLs 301 to the shop page.

| Status | Deck | Shop page | Last work |
|---|---|---|---|
| unreviewed | `celi-b1-italian-anki-deck` | https://www.prep2go.study/shop/celi-a2-anki-deck | — |
| unreviewed | `ciple-a2-grammar-anki-deck` | https://www.prep2go.study/shop/deck/ciple-a2-grammar-anki-deck | — |
| unreviewed | `dele-a2-grammar-anki-deck` | https://www.prep2go.study/shop/deck/dele-a2-grammar-anki-deck | — |
| unreviewed | `dele-a2-spanish-anki-deck` | https://www.prep2go.study/shop/dele-a2-anki-deck | — |
| unreviewed | `delf-a2-printable-french-flashcards` | https://www.prep2go.study/shop/deck/delf-a2-printable-flashcards | — |
| unreviewed | `delf-b2-french-anki-deck` | https://www.prep2go.study/shop/delf-a2-anki-deck | — |
| unreviewed | `delf-b2-grammar-anki-deck` | https://www.prep2go.study/shop/deck/delf-b2-grammar-anki-deck | — |
| unreviewed | `dutch-a2-inburgering-anki-deck` | https://www.prep2go.study/shop/deck/inburgering-a2-anki-deck | — |
| unreviewed | `german-a2-anki-deck` | https://www.prep2go.study/shop/deck/goethe-telc-osd-anki-deck | — |
| unreviewed | `ielts-toefl-english-for-arabic-speakers-anki-deck` | https://www.prep2go.study/shop/deck/english-for-arabic-speakers-anki-deck | — |
| unreviewed | `ielts-toefl-english-for-portuguese-speakers-anki-deck` | https://www.prep2go.study/shop/deck/english-for-portuguese-speakers-anki-deck | — |
| reviewed | `ciple-a2-european-portuguese-anki-deck` | https://www.prep2go.study/shop/ciple-a2-anki-deck | 2026-10-24 |
| reviewed | `ciple-a2-for-russian-speakers-anki-deck` | https://www.prep2go.study/shop/ciple-a2-anki-deck | 2026-10-26 |
| reviewed | `czech-a2-cce-anki-deck` | https://www.prep2go.study/shop/deck/czech-cce-anki-deck | 2026-10-18 |
| reviewed | `danish-a2-prove-i-dansk-anki-deck` | https://www.prep2go.study/shop/deck/danish-prove-i-dansk-anki-deck | 2026-10-18 |
| reviewed | `dele-a2-ccse-spanish-citizenship-bundle` | https://www.prep2go.study/shop/dele-a2-anki-deck | 2026-10-15 |
| reviewed | `german-a2-for-russian-speakers-anki-deck` | https://www.prep2go.study/shop/deck/goethe-telc-osd-anki-deck | 2026-10-26 |
| reviewed | `german-a2-for-ukrainian-speakers-anki-deck` | https://www.prep2go.study/shop/deck/goethe-telc-osd-anki-deck | 2026-10-26 |
| reviewed | `greek-a2-ellinomatheia-anki-deck` | https://www.prep2go.study/shop/deck/greek-ellinomatheia-anki-deck | 2026-10-18 |
| reviewed | `ielts-toefl-english-for-french-speakers-anki-deck` | https://www.prep2go.study/shop/deck/english-for-french-speakers-anki-deck | 2026-10-13 |
| reviewed | `ielts-toefl-english-for-russian-speakers-anki-deck` | https://www.prep2go.study/shop/deck/english-for-russian-speakers-anki-deck | 2026-10-23 |
| reviewed | `ielts-toefl-english-for-spanish-speakers-anki-deck` | https://www.prep2go.study/shop/deck/english-for-spanish-speakers-anki-deck | 2026-10-13 |
| reviewed | `ielts-toefl-english-for-turkish-speakers-anki-deck` | https://www.prep2go.study/shop/deck/english-for-turkish-speakers-anki-deck | 2026-10-13 |
| reviewed | `ielts-toefl-english-for-ukrainian-speakers-anki-deck` | https://www.prep2go.study/shop/deck/english-for-ukrainian-speakers-anki-deck | 2026-10-13 |
| reviewed | `norwegian-a2-norskprove-anki-deck` | https://www.prep2go.study/shop/deck/norwegian-norskprove-anki-deck | 2026-10-18 |
| reviewed | `polish-a2-certyfikat-anki-deck` | https://www.prep2go.study/shop/deck/polish-a2-certyfikat-anki-deck | 2026-10-18 |
| reviewed | `polish-a2-for-ukrainian-speakers-anki-deck` | https://www.prep2go.study/shop/deck/polish-a2-for-ukrainian-speakers-anki-deck | 2026-10-26 |
| reviewed | `swedish-a2-sfi-anki-deck` | https://www.prep2go.study/shop/deck/swedish-sfi-anki-deck | 2026-10-18 |

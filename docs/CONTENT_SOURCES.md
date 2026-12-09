# Mock exam content sources (UniPrep2Go)

This document maps **live** timed mocks on https://uniprep2go.study to ops banks and the matching **git archive** JSON used for export/CI. **Do not edit** `src/data/_legacy/` JSON or orphan `*-preview.json` seeds for production audits.

## Runtime (production)

| Source | Path | Runtime |
|--------|------|---------|
| **Supabase ops** (`ops.mock_banks`, RPC `ops_get_live_mock_bank`) | Prep2Go project | **Yes** — only source for live mocks, cards API, samples, and grading |
| **Git JSON archive** | `src/data/mock-exams/<slug>.json` | **No** — seed / export / CI bank-quality scripts only |

Do not import `src/data/mock-exams/*.json` or `src/lib/mock-exams/question-bank.ts` from client components. The git loader is `server-only` and is **not** a fallback when Supabase is empty or not `review_status = ready`.

| Code | Role |
|------|------|
| `getLiveQuestionBank()` in `question-bank-ops.ts` | Loads ready ops banks |
| `loadMockSessionBank()` | Session API — Supabase only |
| `getQuestionBank(slug)` in `question-bank.ts` | Git archive for scripts/tests only |

Free diagnostic (25Q) and full mock use **one ops bank**; session size comes from `freeDiagnosticConfig` / mock config.

**France Examen civique:** slug `naturalisation-francaise-readiness-check` (`FR_EXAMEN_CIVIQUE_MOCK_SLUG`).

**Ops ↔ git sync:** `python3 scripts/ops-mock-banks/export-ready-to-git.py --write [slug]` when ops is newer than git (backup/QA; does not drive production).

### Coverage check

```bash
npm run check:supabase-bank-coverage
```

## Git import map

| Import module | Slugs |
|---------------|-------|
| `question-bank.ts` | Finance, building, insurance, SIE remap, etc. |
| `citizenship-banks.ts` | Civic / naturalization readiness checks (incl. FR) |
| `wave3-banks.ts` / `wave4-banks.ts` | Wave niche mocks |

Special remap: `sie-quick-diagnostic` → `src/data/mock-exams/sie-full-mock.json`.

## NOT LIVE (legacy)

| Location | Contents |
|----------|----------|
| `src/data/_legacy/mock-exams/` | `*-preview.json` seeds, duplicate `sie-quick-diagnostic.json` |
| `scripts/local-banks/*.json` | Authoring batches for `merge-local-mock-questions.mjs` only |

## Placeholder-option CI

`npm run check:live-mock-placeholders` scans **git archive** banks for unexpected civic filler text. Known debt: `src/lib/mock-exams/placeholder-option-debt.ts`.

## Live mocks — git archive file per slug

| Mock slug | Git JSON (archive) | Production | Questions | Notes |
|-----------|-------------------|------------|-----------|-------|
| aama-cma-readiness-check | src/data/mock-exams/aama-cma-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| aapc-ccs-readiness-check | src/data/mock-exams/aapc-ccs-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| aapc-cpc-readiness-check | src/data/mock-exams/aapc-cpc-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| abo-optician-readiness-check | src/data/mock-exams/abo-optician-readiness-check.json | Supabase ops only (git archive) | 220 |  |
| ace-cpt-readiness-check | src/data/mock-exams/ace-cpt-readiness-check.json | Supabase ops only (git archive) | 300 |  |
| acsm-cpt-readiness-check | src/data/mock-exams/acsm-cpt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| aha-bls-provider-readiness-check | src/data/mock-exams/aha-bls-provider-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ak-real-estate-readiness-check | src/data/mock-exams/ak-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| al-real-estate-readiness-check | src/data/mock-exams/al-real-estate-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| alcohol-server-readiness-check | src/data/mock-exams/alcohol-server-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| amt-rma-readiness-check | src/data/mock-exams/amt-rma-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ar-real-estate-readiness-check | src/data/mock-exams/ar-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| ardms-spi-readiness-check | src/data/mock-exams/ardms-spi-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| armed-security-officer-readiness-check | src/data/mock-exams/armed-security-officer-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ascp-mls-readiness-check | src/data/mock-exams/ascp-mls-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ascp-mlt-readiness-check | src/data/mock-exams/ascp-mlt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ashrae-certifications-readiness-check | src/data/mock-exams/ashrae-certifications-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| aspt-phlebotomy-readiness-check | src/data/mock-exams/aspt-phlebotomy-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| aswb-bachelors-readiness-check | src/data/mock-exams/aswb-bachelors-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| aswb-clinical-readiness-check | src/data/mock-exams/aswb-clinical-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| aswb-masters-readiness-check | src/data/mock-exams/aswb-masters-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| australian-citizenship-readiness-check | src/data/mock-exams/australian-citizenship-readiness-check.json | Supabase ops only (git archive) | 199 | placeholder debt: 75 Q (rewrite pending) |
| az-real-estate-readiness-check | src/data/mock-exams/az-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| barber-state-readiness-check | src/data/mock-exams/barber-state-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| belgium-flanders-mo-readiness-check | src/data/mock-exams/belgium-flanders-mo-readiness-check.json | Supabase ops only (git archive) | 300 |  |
| belgium-wallonie-citoyennete-readiness-check | src/data/mock-exams/belgium-wallonie-citoyennete-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| bms-bas-readiness-check | src/data/mock-exams/bms-bas-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| california-real-estate-readiness-check | src/data/mock-exams/california-real-estate-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| canadian-citizenship-readiness-check | src/data/mock-exams/canadian-citizenship-readiness-check.json | Supabase ops only (git archive) | 200 | placeholder debt: 39 Q (rewrite pending) |
| capm-readiness-check | src/data/mock-exams/capm-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ccht-dialysis-readiness-check | src/data/mock-exams/ccht-dialysis-readiness-check.json | Supabase ops only (git archive) | 220 |  |
| ccse-espana-readiness-check | src/data/mock-exams/ccse-espana-readiness-check.json | Supabase ops only (git archive) | 60 | placeholder debt: 39 Q (rewrite pending) |
| cda-childcare-readiness-check | src/data/mock-exams/cda-childcare-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| cdcp-readiness-check | src/data/mock-exams/cdcp-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| cdl-air-brakes-readiness-check | src/data/mock-exams/cdl-air-brakes-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| cdl-combination-readiness-check | src/data/mock-exams/cdl-combination-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| cdl-doubles-triples-readiness-check | src/data/mock-exams/cdl-doubles-triples-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| cdl-general-knowledge-readiness-check | src/data/mock-exams/cdl-general-knowledge-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| cdl-hazmat-readiness-check | src/data/mock-exams/cdl-hazmat-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| cdl-passenger-readiness-check | src/data/mock-exams/cdl-passenger-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| cdl-school-bus-readiness-check | src/data/mock-exams/cdl-school-bus-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| cdl-tankers-readiness-check | src/data/mock-exams/cdl-tankers-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| cem-readiness-check | src/data/mock-exams/cem-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| cfa-level-1-readiness-check | src/data/mock-exams/cfa-level-1-readiness-check.json | Supabase ops only (git archive) | 300 |  |
| cfa-level-2-readiness-check | src/data/mock-exams/cfa-level-2-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| cfp-certification-readiness-check | src/data/mock-exams/cfp-certification-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| cfps-readiness-check | src/data/mock-exams/cfps-readiness-check.json | Supabase ops only (git archive) | 400 |  |
| co-real-estate-readiness-check | src/data/mock-exams/co-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| cosmetology-state-readiness-check | src/data/mock-exams/cosmetology-state-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| crcst-readiness-check | src/data/mock-exams/crcst-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| cscs-nsca-readiness-check | src/data/mock-exams/cscs-nsca-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| ct-real-estate-readiness-check | src/data/mock-exams/ct-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| czech-citizenship-readiness-check | src/data/mock-exams/czech-citizenship-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| danb-gc-readiness-check | src/data/mock-exams/danb-gc-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| danb-ice-readiness-check | src/data/mock-exams/danb-ice-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| de-real-estate-readiness-check | src/data/mock-exams/de-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| denmark-indfoedsretsproeven-readiness-check | src/data/mock-exams/denmark-indfoedsretsproeven-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| electrical-journeyman-readiness-check | src/data/mock-exams/electrical-journeyman-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| enrolled-agent-readiness-check | src/data/mock-exams/enrolled-agent-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| epa-608-readiness-check | src/data/mock-exams/epa-608-readiness-check.json | Supabase ops only (git archive) | 200 |  |
| esthetician-state-readiness-check | src/data/mock-exams/esthetician-state-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| finland-kansalaisuuskoe-readiness-check | src/data/mock-exams/finland-kansalaisuuskoe-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| first-aid-cpr-readiness-check | src/data/mock-exams/first-aid-cpr-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| fl-real-estate-readiness-check | src/data/mock-exams/fl-real-estate-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| forklift-operator-readiness-check | src/data/mock-exams/forklift-operator-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| frm-part-1-readiness-check | src/data/mock-exams/frm-part-1-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| funeral-service-arts-readiness-check | src/data/mock-exams/funeral-service-arts-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ga-real-estate-readiness-check | src/data/mock-exams/ga-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| gmat-focus-readiness-check | src/data/mock-exams/gmat-focus-readiness-check.json | Supabase ops only (git archive) | 200 |  |
| gre-readiness-check | src/data/mock-exams/gre-readiness-check.json | Supabase ops only (git archive) | 350 |  |
| hi-real-estate-readiness-check | src/data/mock-exams/hi-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| home-health-aide-readiness-check | src/data/mock-exams/home-health-aide-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ia-real-estate-readiness-check | src/data/mock-exams/ia-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| id-real-estate-readiness-check | src/data/mock-exams/id-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| il-real-estate-readiness-check | src/data/mock-exams/il-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| in-real-estate-readiness-check | src/data/mock-exams/in-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| issa-cpt-readiness-check | src/data/mock-exams/issa-cpt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ks-real-estate-readiness-check | src/data/mock-exams/ks-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| ky-real-estate-readiness-check | src/data/mock-exams/ky-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| la-real-estate-readiness-check | src/data/mock-exams/la-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| leben-in-deutschland-readiness-check | src/data/mock-exams/leben-in-deutschland-readiness-check.json | Supabase ops only (git archive) | 296 | placeholder debt: 2 Q (rewrite pending) |
| leed-ap-bd-c-readiness-check | src/data/mock-exams/leed-ap-bd-c-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| leed-ap-om-readiness-check | src/data/mock-exams/leed-ap-om-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| leed-green-associate-readiness-check | src/data/mock-exams/leed-green-associate-readiness-check.json | Supabase ops only (git archive) | 220 |  |
| life-and-health-insurance-readiness-check | src/data/mock-exams/life-and-health-insurance-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| life-in-the-uk-readiness-check | src/data/mock-exams/life-in-the-uk-readiness-check.json | Supabase ops only (git archive) | 201 | placeholder debt: 33 Q (rewrite pending) |
| luxembourg-vivre-ensemble-readiness-check | src/data/mock-exams/luxembourg-vivre-ensemble-readiness-check.json | Supabase ops only (git archive) | 168 |  |
| ma-real-estate-readiness-check | src/data/mock-exams/ma-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| mblex-readiness-check | src/data/mock-exams/mblex-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| md-real-estate-readiness-check | src/data/mock-exams/md-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| me-real-estate-readiness-check | src/data/mock-exams/me-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| medical-billing-specialist-readiness-check | src/data/mock-exams/medical-billing-specialist-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| medical-scribe-readiness-check | src/data/mock-exams/medical-scribe-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| medicare-counseling-readiness-check | src/data/mock-exams/medicare-counseling-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| medication-aide-readiness-check | src/data/mock-exams/medication-aide-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| mi-real-estate-readiness-check | src/data/mock-exams/mi-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| mn-real-estate-readiness-check | src/data/mock-exams/mn-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| mo-real-estate-readiness-check | src/data/mock-exams/mo-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| mortgage-loan-originator-readiness-check | src/data/mock-exams/mortgage-loan-originator-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| mrics-quantity-surveying-readiness-check | src/data/mock-exams/mrics-quantity-surveying-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| mrics-readiness-check | src/data/mock-exams/mrics-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| ms-real-estate-readiness-check | src/data/mock-exams/ms-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| mt-real-estate-readiness-check | src/data/mock-exams/mt-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nabcep-associate-readiness-check | src/data/mock-exams/nabcep-associate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nail-technician-state-readiness-check | src/data/mock-exams/nail-technician-state-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nasm-cpt-readiness-check | src/data/mock-exams/nasm-cpt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nate-core-readiness-check | src/data/mock-exams/nate-core-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| naturalisation-francaise-readiness-check | src/data/mock-exams/naturalisation-francaise-readiness-check.json | Supabase ops only (git archive) | 200 | placeholder debt: 136 Q (rewrite pending) |
| naturalisation-suisse-readiness-check | src/data/mock-exams/naturalisation-suisse-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| naturalizzazione-svizzera-readiness-check | src/data/mock-exams/naturalizzazione-svizzera-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nbdhe-readiness-check | src/data/mock-exams/nbdhe-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nbrc-tmc-readiness-check | src/data/mock-exams/nbrc-tmc-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nbstsa-cst-readiness-check | src/data/mock-exams/nbstsa-cst-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nc-real-estate-readiness-check | src/data/mock-exams/nc-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nclex-pn-readiness-check | src/data/mock-exams/nclex-pn-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nclex-rn-readiness-check | src/data/mock-exams/nclex-rn-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nd-real-estate-readiness-check | src/data/mock-exams/nd-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| ne-real-estate-readiness-check | src/data/mock-exams/ne-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nebosh-readiness-check | src/data/mock-exams/nebosh-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| nh-real-estate-readiness-check | src/data/mock-exams/nh-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nha-cbcs-readiness-check | src/data/mock-exams/nha-cbcs-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nha-ccma-readiness-check | src/data/mock-exams/nha-ccma-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nha-cmaa-readiness-check | src/data/mock-exams/nha-cmaa-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nha-cpct-readiness-check | src/data/mock-exams/nha-cpct-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| nha-cpt-phlebotomy-readiness-check | src/data/mock-exams/nha-cpt-phlebotomy-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nj-real-estate-readiness-check | src/data/mock-exams/nj-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nm-real-estate-readiness-check | src/data/mock-exams/nm-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nnaap-cna-readiness-check | src/data/mock-exams/nnaap-cna-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| norway-statsborgerproven-readiness-check | src/data/mock-exams/norway-statsborgerproven-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| notary-public-readiness-check | src/data/mock-exams/notary-public-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nremt-aemt-readiness-check | src/data/mock-exams/nremt-aemt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nremt-emr-readiness-check | src/data/mock-exams/nremt-emr-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nremt-emt-readiness-check | src/data/mock-exams/nremt-emt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nremt-paramedic-readiness-check | src/data/mock-exams/nremt-paramedic-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| nsca-cpt-readiness-check | src/data/mock-exams/nsca-cpt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| nv-real-estate-readiness-check | src/data/mock-exams/nv-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| ny-real-estate-readiness-check | src/data/mock-exams/ny-real-estate-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| oh-real-estate-readiness-check | src/data/mock-exams/oh-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| ok-real-estate-readiness-check | src/data/mock-exams/ok-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| or-real-estate-readiness-check | src/data/mock-exams/or-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| osha-10-general-readiness-check | src/data/mock-exams/osha-10-general-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| pa-real-estate-readiness-check | src/data/mock-exams/pa-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| parapro-readiness-check | src/data/mock-exams/parapro-readiness-check.json | Supabase ops only (git archive) | 220 |  |
| pest-control-applicator-readiness-check | src/data/mock-exams/pest-control-applicator-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| pharmacy-technician-excpt-readiness-check | src/data/mock-exams/pharmacy-technician-excpt-readiness-check.json | Supabase ops only (git archive) | 128 |  |
| phr-hrci-readiness-check | src/data/mock-exams/phr-hrci-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| physical-therapy-aide-readiness-check | src/data/mock-exams/physical-therapy-aide-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| plumbing-journeyman-readiness-check | src/data/mock-exams/plumbing-journeyman-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| pmp-readiness-check | src/data/mock-exams/pmp-readiness-check.json | Supabase ops only (git archive) | 346 |  |
| polish-citizenship-readiness-check | src/data/mock-exams/polish-citizenship-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| portugal-nacionalidade-readiness-check | src/data/mock-exams/portugal-nacionalidade-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| praxis-core-readiness-check | src/data/mock-exams/praxis-core-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| praxis-elementary-education-readiness-check | src/data/mock-exams/praxis-elementary-education-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| praxis-special-education-readiness-check | src/data/mock-exams/praxis-special-education-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| precision-nutrition-l1-readiness-check | src/data/mock-exams/precision-nutrition-l1-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| property-casualty-insurance-readiness-check | src/data/mock-exams/property-casualty-insurance-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| ptcb-pharmacy-technician-mock | src/data/mock-exams/ptcb-pharmacy-technician-mock.json | Supabase ops only (git archive) | 270 |  |
| rbt-behavior-technician-readiness-check | src/data/mock-exams/rbt-behavior-technician-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| rd-exam-readiness-check | src/data/mock-exams/rd-exam-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| real-estate-appraiser-readiness-check | src/data/mock-exams/real-estate-appraiser-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| ri-real-estate-readiness-check | src/data/mock-exams/ri-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| sat-readiness-check | src/data/mock-exams/sat-readiness-check.json | Supabase ops only (git archive) | 160 |  |
| sc-real-estate-readiness-check | src/data/mock-exams/sc-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| sd-real-estate-readiness-check | src/data/mock-exams/sd-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| series-6-readiness-check | src/data/mock-exams/series-6-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| series-63-readiness-check | src/data/mock-exams/series-63-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| series-65-readiness-check | src/data/mock-exams/series-65-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| series-66-readiness-check | src/data/mock-exams/series-66-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| series-7-readiness-check | src/data/mock-exams/series-7-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| series-79-readiness-check | src/data/mock-exams/series-79-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| series-99-readiness-check | src/data/mock-exams/series-99-readiness-check.json | Supabase ops only (git archive) | 240 |  |
| servsafe-food-handler-readiness-check | src/data/mock-exams/servsafe-food-handler-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| servsafe-manager-mock | src/data/mock-exams/servsafe-manager-mock.json | Supabase ops only (git archive) | 270 |  |
| shrm-cp-readiness-check | src/data/mock-exams/shrm-cp-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| shrm-scp-readiness-check | src/data/mock-exams/shrm-scp-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| sie-full-mock | src/data/mock-exams/sie-full-mock.json | Supabase ops only (git archive) | 250 |  |
| sie-quick-diagnostic | src/data/mock-exams/sie-full-mock.json | Supabase ops only (git archive) | 250 |  |
| six-sigma-green-belt-readiness-check | src/data/mock-exams/six-sigma-green-belt-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| sweden-medborgarskapsprov-readiness-check | src/data/mock-exams/sweden-medborgarskapsprov-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| swiss-citizenship-readiness-check | src/data/mock-exams/swiss-citizenship-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| tn-real-estate-readiness-check | src/data/mock-exams/tn-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| tx-real-estate-readiness-check | src/data/mock-exams/tx-real-estate-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| unarmed-security-officer-readiness-check | src/data/mock-exams/unarmed-security-officer-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| us-citizenship-readiness-check | src/data/mock-exams/us-citizenship-readiness-check.json | Supabase ops only (git archive) | 128 | placeholder debt: 1 Q (rewrite pending) |
| ut-real-estate-readiness-check | src/data/mock-exams/ut-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| va-real-estate-readiness-check | src/data/mock-exams/va-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| veterinary-assistant-readiness-check | src/data/mock-exams/veterinary-assistant-readiness-check.json | Supabase ops only (git archive) | 220 |  |
| veterinary-technician-vtne-readiness-check | src/data/mock-exams/veterinary-technician-vtne-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| vt-real-estate-readiness-check | src/data/mock-exams/vt-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| wa-real-estate-readiness-check | src/data/mock-exams/wa-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| wastewater-operator-1-readiness-check | src/data/mock-exams/wastewater-operator-1-readiness-check.json | Supabase ops only (git archive) | 120 |  |
| water-treatment-operator-1-readiness-check | src/data/mock-exams/water-treatment-operator-1-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| well-ap-readiness-check | src/data/mock-exams/well-ap-readiness-check.json | Supabase ops only (git archive) | 250 |  |
| wi-real-estate-readiness-check | src/data/mock-exams/wi-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| wv-real-estate-readiness-check | src/data/mock-exams/wv-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |
| wy-real-estate-readiness-check | src/data/mock-exams/wy-real-estate-readiness-check.json | Supabase ops only (git archive) | 60 |  |

_Row count: 196. Regenerate: `node scripts/generate-content-sources-md.mjs`._

# AEO Audit — all

**Date:** 2026-12-21T08:08:02.943Z
**Site:** https://uniprep2go.study
**Overall score:** 68

## Executive summary
Local AEO audit: 113 indexed mocks, 131 high-intent queries, 34 rule issues (0c/33h/1m/0l). Live LLM endpoints: 0 checked, 0 failed.

## Inventory
- Indexed mocks: 113/118
- High-intent queries: 131
- Missing high-intent: sie-quick-diagnostic, tx-real-estate-readiness-check, crcst-readiness-check, issa-cpt-readiness-check, ny-real-estate-readiness-check, nbrc-tmc-readiness-check, pest-control-applicator-readiness-check, home-health-aide-readiness-check, rbt-behavior-technician-readiness-check, amt-rma-readiness-check, aapc-ccs-readiness-check, nremt-aemt-readiness-check, capm-readiness-check, six-sigma-green-belt-readiness-check, forklift-operator-readiness-check, first-aid-cpr-readiness-check, real-estate-appraiser-readiness-check, nremt-emr-readiness-check, medical-billing-specialist-readiness-check, shrm-scp-readiness-check
- Monetized decks missing exam-facts: fl-real-estate-anki-deck, tx-real-estate-anki-deck, ny-real-estate-anki-deck, aspt-phlebotomy-anki-deck, six-sigma-green-belt-anki-deck, enrolled-agent-anki-deck, series-65-anki-deck, series-66-anki-deck, series-6-anki-deck, real-estate-appraiser-anki-deck, series-79-anki-deck, cfp-certification-anki-deck, series-99-anki-deck

## Rule checks (34)
- **[medium]** `sitemap-no-llms` sitemap.ts: Main sitemap omits /llms.txt
- **[high]** `indexed-mock-no-high-intent` sie-quick-diagnostic: Indexed mock sie-quick-diagnostic has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` tx-real-estate-readiness-check: Indexed mock tx-real-estate-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` crcst-readiness-check: Indexed mock crcst-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` issa-cpt-readiness-check: Indexed mock issa-cpt-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` ny-real-estate-readiness-check: Indexed mock ny-real-estate-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` nbrc-tmc-readiness-check: Indexed mock nbrc-tmc-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` pest-control-applicator-readiness-check: Indexed mock pest-control-applicator-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` home-health-aide-readiness-check: Indexed mock home-health-aide-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` rbt-behavior-technician-readiness-check: Indexed mock rbt-behavior-technician-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` amt-rma-readiness-check: Indexed mock amt-rma-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` aapc-ccs-readiness-check: Indexed mock aapc-ccs-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` nremt-aemt-readiness-check: Indexed mock nremt-aemt-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` capm-readiness-check: Indexed mock capm-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` six-sigma-green-belt-readiness-check: Indexed mock six-sigma-green-belt-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` forklift-operator-readiness-check: Indexed mock forklift-operator-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` first-aid-cpr-readiness-check: Indexed mock first-aid-cpr-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` real-estate-appraiser-readiness-check: Indexed mock real-estate-appraiser-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` nremt-emr-readiness-check: Indexed mock nremt-emr-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` medical-billing-specialist-readiness-check: Indexed mock medical-billing-specialist-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `indexed-mock-no-high-intent` shrm-scp-readiness-check: Indexed mock shrm-scp-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
- **[high]** `monetized-deck-no-exam-facts` fl-real-estate-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` tx-real-estate-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` ny-real-estate-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` aspt-phlebotomy-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` six-sigma-green-belt-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` enrolled-agent-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` series-65-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` series-66-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` series-6-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` real-estate-appraiser-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` series-79-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` cfp-certification-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer
- **[high]** `monetized-deck-no-exam-facts` series-99-anki-deck: Deck with linked mock lacks exam-facts / candidate_qa layer

## Top actions
1. indexed-mock-no-high-intent: sie-quick-diagnostic — Indexed mock sie-quick-diagnostic has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
2. indexed-mock-no-high-intent: tx-real-estate-readiness-check — Indexed mock tx-real-estate-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
3. indexed-mock-no-high-intent: crcst-readiness-check — Indexed mock crcst-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
4. indexed-mock-no-high-intent: issa-cpt-readiness-check — Indexed mock issa-cpt-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
5. indexed-mock-no-high-intent: ny-real-estate-readiness-check — Indexed mock ny-real-estate-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
6. indexed-mock-no-high-intent: nbrc-tmc-readiness-check — Indexed mock nbrc-tmc-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
7. indexed-mock-no-high-intent: pest-control-applicator-readiness-check — Indexed mock pest-control-applicator-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
8. indexed-mock-no-high-intent: home-health-aide-readiness-check — Indexed mock home-health-aide-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
9. indexed-mock-no-high-intent: rbt-behavior-technician-readiness-check — Indexed mock rbt-behavior-technician-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation
10. indexed-mock-no-high-intent: amt-rma-readiness-check — Indexed mock amt-rma-readiness-check has no HIGH_INTENT_MOCK_BLOCKS entry for llms.txt citation

import type { MockEditorialBundle } from "./types";
import { frmPart1Editorial } from "./frm-part-1-readiness-check";
import { cfaLevel2Editorial } from "./cfa-level-2-readiness-check";
import { series6Editorial } from "./series-6-readiness-check";
import { series66Editorial } from "./series-66-readiness-check";
import { series79Editorial } from "./series-79-readiness-check";
import { series99Editorial } from "./series-99-readiness-check";
import { realEstateAppraiserEditorial } from "./real-estate-appraiser-readiness-check";
import { ptcbPharmacyEditorial } from "./ptcb-pharmacy-technician-mock";
import { sieFullMockEditorial } from "./sie-full-mock";
import { cfaLevel1Editorial } from "./cfa-level-1-readiness-check";
import { nbdheEditorial } from "./nbdhe-readiness-check";
import { series7Editorial } from "./series-7-readiness-check";
import { notaryPublicEditorial } from "./notary-public-readiness-check";
import { medicalBillingSpecialistEditorial } from "./medical-billing-specialist-readiness-check";
import { issaCptEditorial } from "./issa-cpt-readiness-check";
import { series63Editorial } from "./series-63-readiness-check";
import { cdlSchoolBusEditorial } from "./cdl-school-bus-readiness-check";
import { cdlTankersEditorial } from "./cdl-tankers-readiness-check";
import { forkliftOperatorEditorial } from "./forklift-operator-readiness-check";
import { danbGcEditorial } from "./danb-gc-readiness-check";
import { danbIceEditorial } from "./danb-ice-readiness-check";
import { lifeHealthInsuranceEditorial } from "./life-and-health-insurance-readiness-check";
import { propertyCasualtyInsuranceEditorial } from "./property-casualty-insurance-readiness-check";
import { pmpEditorial } from "./pmp-readiness-check";
import { acsmCptEditorial } from "./acsm-cpt-readiness-check";
import { ahaBlsProviderEditorial } from "./aha-bls-provider-readiness-check";
import { gmatFocusEditorial } from "./gmat-focus-readiness-check";
import { nscaCptEditorial } from "./nsca-cpt-readiness-check";
import { capmEditorial } from "./capm-readiness-check";
import { ascpMlsEditorial } from "./ascp-mls-readiness-check";
import { ascpMltEditorial } from "./ascp-mlt-readiness-check";
import { nclexRnEditorial } from "./nclex-rn-readiness-check";
import { pharmacyTechnicianExcptEditorial } from "./pharmacy-technician-excpt-readiness-check";
import { paraproEditorial } from "./parapro-readiness-check";
import { servsafeManagerEditorial } from "./servsafe-manager-mock";
import { mricsEditorial } from "./mrics-readiness-check";
import { mblexEditorial } from "./mblex-readiness-check";
import { nclexPnEditorial } from "./nclex-pn-readiness-check";
import { nremtEmrEditorial } from "./nremt-emr-readiness-check";
import { nremtEmtEditorial } from "./nremt-emt-readiness-check";
import { mortgageLoanOriginatorEditorial } from "./mortgage-loan-originator-readiness-check";
import { mricsQsEditorial } from "./mrics-quantity-surveying-readiness-check";
import { series65Editorial } from "./series-65-readiness-check";
import { cscsEditorial } from "./cscs-nsca-readiness-check";
import { leedGreenAssociateEditorial } from "./leed-green-associate-readiness-check";
import { cfpEditorial } from "./cfp-certification-readiness-check";
import { epa608Editorial } from "./epa-608-readiness-check";
import { enrolledAgentEditorial } from "./enrolled-agent-readiness-check";
import { sixSigmaGreenBeltEditorial } from "./six-sigma-green-belt-readiness-check";
import { txRealEstateEditorial } from "./tx-real-estate-readiness-check";
import { shrmCpEditorial } from "./shrm-cp-readiness-check";
import { shrmScpEditorial } from "./shrm-scp-readiness-check";
import { phrHrciEditorial } from "./phr-hrci-readiness-check";
import { nbrcTmcEditorial } from "./nbrc-tmc-readiness-check";
import { nyRealEstateEditorial } from "./ny-real-estate-readiness-check";
import { medicalScribeEditorial } from "./medical-scribe-readiness-check";
import { funeralServiceArtsEditorial } from "./funeral-service-arts-readiness-check";
import { veterinaryAssistantEditorial } from "./veterinary-assistant-readiness-check";
import { aceCptEditorial } from "./ace-cpt-readiness-check";
import { nbstsaCstEditorial } from "./nbstsa-cst-readiness-check";
import { rdExamEditorial } from "./rd-exam-readiness-check";
import { leedApOmEditorial } from "./leed-ap-om-readiness-check";
import { cosmetologyStateEditorial } from "./cosmetology-state-readiness-check";
import { barberStateEditorial } from "./barber-state-readiness-check";
import { estheticianStateEditorial } from "./esthetician-state-readiness-check";
import { nailTechnicianStateEditorial } from "./nail-technician-state-readiness-check";
import { nhaCcmaEditorial } from "./nha-ccma-readiness-check";
import { ashraeCertificationsEditorial } from "./ashrae-certifications-readiness-check";
import { cdcpMockEditorial } from "./cdcp-readiness-check";
import { flRealEstateEditorial } from "./fl-real-estate-readiness-check";
import { dubaiReraBrokerEditorial } from "./dubai-rera-broker-readiness-check";
import { firstAidCprEditorial } from "./first-aid-cpr-readiness-check";
import { bmsBasEditorial } from "./bms-bas-readiness-check";
import { cemEditorial } from "./cem-readiness-check";
import { rbtBehaviorTechnicianEditorial } from "./rbt-behavior-technician-readiness-check";
import { servsafeFoodHandlerEditorial } from "./servsafe-food-handler-readiness-check";
import { osha10GeneralEditorial } from "./osha-10-general-readiness-check";
import { vtneEditorial } from "./veterinary-technician-vtne-readiness-check";
import { praxisCoreEditorial } from "./praxis-core-readiness-check";
import { praxisElementaryEducationEditorial } from "./praxis-elementary-education-readiness-check";
import { praxisSpecialEducationEditorial } from "./praxis-special-education-readiness-check";
import { electricalJourneymanEditorial } from "./electrical-journeyman-readiness-check";
import { nnaapCnaEditorial } from "./nnaap-cna-readiness-check";
import { waterTreatmentOperatorEditorial } from "./water-treatment-operator-1-readiness-check";
import { wastewaterOperatorEditorial } from "./wastewater-operator-1-readiness-check";
import { medicationAideEditorial } from "./medication-aide-readiness-check";
import { medicareCounselingEditorial } from "./medicare-counseling-readiness-check";
import { physicalTherapyAideEditorial } from "./physical-therapy-aide-readiness-check";
import { aswbMastersEditorial } from "./aswb-masters-readiness-check";
import { cchtDialysisEditorial } from "./ccht-dialysis-readiness-check";
import { cdlAirBrakesEditorial } from "./cdl-air-brakes-readiness-check";
import { cdlHazmatEditorial } from "./cdl-hazmat-readiness-check";
import { cdlPassengerEditorial } from "./cdl-passenger-readiness-check";
import { nasmCptEditorial } from "./nasm-cpt-readiness-check";
import { cdaChildcareEditorial } from "./cda-childcare-readiness-check";
import { precisionNutritionL1Editorial } from "./precision-nutrition-l1-readiness-check";
import { satEditorial } from "./sat-readiness-check";
import { pestControlApplicatorEditorial } from "./pest-control-applicator-readiness-check";
import { alcoholServerEditorial } from "./alcohol-server-readiness-check";
import { unarmedSecurityOfficerEditorial } from "./unarmed-security-officer-readiness-check";
import { armedSecurityOfficerEditorial } from "./armed-security-officer-readiness-check";
import { plumbingJourneymanEditorial } from "./plumbing-journeyman-readiness-check";
import { nremtParamedicEditorial } from "./nremt-paramedic-readiness-check";
import { nremtAemtEditorial } from "./nremt-aemt-readiness-check";
import { homeHealthAideEditorial } from "./home-health-aide-readiness-check";
import { aamaCmaEditorial } from "./aama-cma-readiness-check";
import { aswbClinicalEditorial } from "./aswb-clinical-readiness-check";
import { aswbBachelorsEditorial } from "./aswb-bachelors-readiness-check";
import { amtRmaEditorial } from "./amt-rma-readiness-check";
import { aapcCpcEditorial } from "./aapc-cpc-readiness-check";
import { aapcCcsEditorial } from "./aapc-ccs-readiness-check";
import { nhaCptPhlebotomyEditorial } from "./nha-cpt-phlebotomy-readiness-check";
import { nhaCbcsEditorial } from "./nha-cbcs-readiness-check";
import { nhaCmaaEditorial } from "./nha-cmaa-readiness-check";
import { nhaCpctEditorial } from "./nha-cpct-readiness-check";
import { sieQuickDiagnosticEditorial } from "./sie-quick-diagnostic";
import { cdlGeneralKnowledgeEditorial } from "./cdl-general-knowledge-readiness-check";
import { leedApBdcEditorial } from "./leed-ap-bd-c-readiness-check";
import { cdlCombinationEditorial } from "./cdl-combination-readiness-check";
import { ardmsSpiEditorial } from "./ardms-spi-readiness-check";
import { crcstEditorial } from "./crcst-readiness-check";
import { nabcepAssociateEditorial } from "./nabcep-associate-readiness-check";
import { neboshEditorial } from "./nebosh-readiness-check";
import { californiaRealEstateEditorial } from "./california-real-estate-readiness-check";
import { greEditorial } from "./gre-readiness-check";
import { cfpsEditorial } from "./cfps-readiness-check";
import { nateCoreEditorial } from "./nate-core-readiness-check";
import { aboOpticianEditorial } from "./abo-optician-readiness-check";
import { asptPhlebotomyEditorial } from "./aspt-phlebotomy-readiness-check";
import { wellApEditorial } from "./well-ap-readiness-check";
import { cdlDoublesTriplesEditorial } from "./cdl-doubles-triples-readiness-check";
import { dhaRegisteredNurseEditorial } from "./dha-registered-nurse-readiness-check";
import { scfhsSnleEditorial } from "./scfhs-snle-readiness-check";
import { uaeCisiFinancialRulesEditorial } from "./uae-cisi-financial-rules-readiness-check";

export type { MockEditorialBundle, EditorialFaq, EditorialSection, EditorialSource } from "./types";
export { resolveWeightTableQuestions } from "./resolve-weight-table";

const ENRICHMENT_SLUGS = [
  "frm-part-1-readiness-check",
  "cfa-level-2-readiness-check",
  "series-6-readiness-check",
  "series-66-readiness-check",
  "series-79-readiness-check",
  "series-99-readiness-check",
  "real-estate-appraiser-readiness-check",
  "ptcb-pharmacy-technician-mock",
  "sie-full-mock",
  "cfa-level-1-readiness-check",
  "nbdhe-readiness-check",
  // Batch 2 (15 pages, one PR)
  "series-7-readiness-check",
  "notary-public-readiness-check",
  "medical-billing-specialist-readiness-check",
  "issa-cpt-readiness-check",
  "series-63-readiness-check",
  "cdl-school-bus-readiness-check",
  "cdl-tankers-readiness-check",
  "forklift-operator-readiness-check",
  "danb-gc-readiness-check",
  "danb-ice-readiness-check",
  "life-and-health-insurance-readiness-check",
  "property-casualty-insurance-readiness-check",
  "pmp-readiness-check",
  "acsm-cpt-readiness-check",
  "aha-bls-provider-readiness-check",
  "gmat-focus-readiness-check",
  "nsca-cpt-readiness-check",
  "capm-readiness-check",
  "ascp-mls-readiness-check",
  "ascp-mlt-readiness-check",
  "nclex-rn-readiness-check",
  "pharmacy-technician-excpt-readiness-check",
  "parapro-readiness-check",
  "servsafe-manager-mock",
  "mrics-readiness-check",
  "mblex-readiness-check",
  "nclex-pn-readiness-check",
  "nremt-emr-readiness-check",
  "nremt-emt-readiness-check",
  "mortgage-loan-originator-readiness-check",
  "mrics-quantity-surveying-readiness-check",
  "series-65-readiness-check",
  "cscs-nsca-readiness-check",
  "leed-green-associate-readiness-check",
  "cfp-certification-readiness-check",
  "epa-608-readiness-check",
  "enrolled-agent-readiness-check",
  "six-sigma-green-belt-readiness-check",
  "tx-real-estate-readiness-check",
  "shrm-cp-readiness-check",
  "shrm-scp-readiness-check",
  "phr-hrci-readiness-check",
  "nbrc-tmc-readiness-check",
  "ny-real-estate-readiness-check",
  "medical-scribe-readiness-check",
  "funeral-service-arts-readiness-check",
  "veterinary-assistant-readiness-check",
  "ace-cpt-readiness-check",
  "nbstsa-cst-readiness-check",
  "rd-exam-readiness-check",
  "leed-ap-om-readiness-check",
  "cosmetology-state-readiness-check",
  "barber-state-readiness-check",
  "esthetician-state-readiness-check",
  "nail-technician-state-readiness-check",
  "nha-ccma-readiness-check",
  "ashrae-certifications-readiness-check",
  "cdcp-readiness-check",
  "fl-real-estate-readiness-check",
  "dubai-rera-broker-readiness-check",
  "first-aid-cpr-readiness-check",
  "bms-bas-readiness-check",
  "cem-readiness-check",
  "rbt-behavior-technician-readiness-check",
  "servsafe-food-handler-readiness-check",
  "osha-10-general-readiness-check",
  "veterinary-technician-vtne-readiness-check",
  "praxis-core-readiness-check",
  "praxis-elementary-education-readiness-check",
  "praxis-special-education-readiness-check",
  "electrical-journeyman-readiness-check",
  "nnaap-cna-readiness-check",
  "water-treatment-operator-1-readiness-check",
  "wastewater-operator-1-readiness-check",
  "medication-aide-readiness-check",
  "medicare-counseling-readiness-check",
  "physical-therapy-aide-readiness-check",
  "aswb-masters-readiness-check",
  "ccht-dialysis-readiness-check",
  "cdl-air-brakes-readiness-check",
  "cdl-hazmat-readiness-check",
  "cdl-passenger-readiness-check",
  "nasm-cpt-readiness-check",
  "cda-childcare-readiness-check",
  "precision-nutrition-l1-readiness-check",
  "sat-readiness-check",
  "pest-control-applicator-readiness-check",
  "alcohol-server-readiness-check",
  "unarmed-security-officer-readiness-check",
  "armed-security-officer-readiness-check",
  "plumbing-journeyman-readiness-check",
  "nremt-paramedic-readiness-check",
  "nremt-aemt-readiness-check",
  "home-health-aide-readiness-check",
  "aama-cma-readiness-check",
  "aswb-clinical-readiness-check",
  "aswb-bachelors-readiness-check",
  "amt-rma-readiness-check",
  "aapc-cpc-readiness-check",
  "aapc-ccs-readiness-check",
  "nha-cpt-phlebotomy-readiness-check",
  "nha-cbcs-readiness-check",
  "nha-cmaa-readiness-check",
  "nha-cpct-readiness-check",
  "sie-quick-diagnostic",
  "cdl-general-knowledge-readiness-check",
  "leed-ap-bd-c-readiness-check",
  "cdl-combination-readiness-check",
  "ardms-spi-readiness-check",
  "crcst-readiness-check",
  "nabcep-associate-readiness-check",
  "nebosh-readiness-check",
  "california-real-estate-readiness-check",
  "gre-readiness-check",
  "cfps-readiness-check",
  "nate-core-readiness-check",
  "abo-optician-readiness-check",
  "aspt-phlebotomy-readiness-check",
  "well-ap-readiness-check",
  "cdl-doubles-triples-readiness-check",
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
] as const;

export type EnrichmentMockSlug = (typeof ENRICHMENT_SLUGS)[number];

const bundles: Partial<Record<EnrichmentMockSlug, MockEditorialBundle>> = {
  "frm-part-1-readiness-check": frmPart1Editorial,
  "cfa-level-2-readiness-check": cfaLevel2Editorial,
  "series-6-readiness-check": series6Editorial,
  "series-66-readiness-check": series66Editorial,
  "series-79-readiness-check": series79Editorial,
  "series-99-readiness-check": series99Editorial,
  "real-estate-appraiser-readiness-check": realEstateAppraiserEditorial,
  "ptcb-pharmacy-technician-mock": ptcbPharmacyEditorial,
  "sie-full-mock": sieFullMockEditorial,
  "cfa-level-1-readiness-check": cfaLevel1Editorial,
  "nbdhe-readiness-check": nbdheEditorial,
  "series-7-readiness-check": series7Editorial,
  "notary-public-readiness-check": notaryPublicEditorial,
  "medical-billing-specialist-readiness-check": medicalBillingSpecialistEditorial,
  "issa-cpt-readiness-check": issaCptEditorial,
  "series-63-readiness-check": series63Editorial,
  "cdl-school-bus-readiness-check": cdlSchoolBusEditorial,
  "cdl-tankers-readiness-check": cdlTankersEditorial,
  "forklift-operator-readiness-check": forkliftOperatorEditorial,
  "danb-gc-readiness-check": danbGcEditorial,
  "danb-ice-readiness-check": danbIceEditorial,
  "life-and-health-insurance-readiness-check": lifeHealthInsuranceEditorial,
  "property-casualty-insurance-readiness-check": propertyCasualtyInsuranceEditorial,
  "pmp-readiness-check": pmpEditorial,
  "acsm-cpt-readiness-check": acsmCptEditorial,
  "aha-bls-provider-readiness-check": ahaBlsProviderEditorial,
  "gmat-focus-readiness-check": gmatFocusEditorial,
  "nsca-cpt-readiness-check": nscaCptEditorial,
  "capm-readiness-check": capmEditorial,
  "ascp-mls-readiness-check": ascpMlsEditorial,
  "ascp-mlt-readiness-check": ascpMltEditorial,
  "nclex-rn-readiness-check": nclexRnEditorial,
  "pharmacy-technician-excpt-readiness-check": pharmacyTechnicianExcptEditorial,
  "parapro-readiness-check": paraproEditorial,
  "servsafe-manager-mock": servsafeManagerEditorial,
  "mrics-readiness-check": mricsEditorial,
  "mblex-readiness-check": mblexEditorial,
  "nclex-pn-readiness-check": nclexPnEditorial,
  "nremt-emr-readiness-check": nremtEmrEditorial,
  "nremt-emt-readiness-check": nremtEmtEditorial,
  "mortgage-loan-originator-readiness-check": mortgageLoanOriginatorEditorial,
  "mrics-quantity-surveying-readiness-check": mricsQsEditorial,
  "series-65-readiness-check": series65Editorial,
  "cscs-nsca-readiness-check": cscsEditorial,
  "leed-green-associate-readiness-check": leedGreenAssociateEditorial,
  "cfp-certification-readiness-check": cfpEditorial,
  "epa-608-readiness-check": epa608Editorial,
  "enrolled-agent-readiness-check": enrolledAgentEditorial,
  "six-sigma-green-belt-readiness-check": sixSigmaGreenBeltEditorial,
  "tx-real-estate-readiness-check": txRealEstateEditorial,
  "shrm-cp-readiness-check": shrmCpEditorial,
  "shrm-scp-readiness-check": shrmScpEditorial,
  "phr-hrci-readiness-check": phrHrciEditorial,
  "nbrc-tmc-readiness-check": nbrcTmcEditorial,
  "ny-real-estate-readiness-check": nyRealEstateEditorial,
  "medical-scribe-readiness-check": medicalScribeEditorial,
  "funeral-service-arts-readiness-check": funeralServiceArtsEditorial,
  "veterinary-assistant-readiness-check": veterinaryAssistantEditorial,
  "ace-cpt-readiness-check": aceCptEditorial,
  "nbstsa-cst-readiness-check": nbstsaCstEditorial,
  "rd-exam-readiness-check": rdExamEditorial,
  "leed-ap-om-readiness-check": leedApOmEditorial,
  "cosmetology-state-readiness-check": cosmetologyStateEditorial,
  "barber-state-readiness-check": barberStateEditorial,
  "esthetician-state-readiness-check": estheticianStateEditorial,
  "nail-technician-state-readiness-check": nailTechnicianStateEditorial,
  "nha-ccma-readiness-check": nhaCcmaEditorial,
  "ashrae-certifications-readiness-check": ashraeCertificationsEditorial,
  "cdcp-readiness-check": cdcpMockEditorial,
  "fl-real-estate-readiness-check": flRealEstateEditorial,
  "dubai-rera-broker-readiness-check": dubaiReraBrokerEditorial,
  "first-aid-cpr-readiness-check": firstAidCprEditorial,
  "bms-bas-readiness-check": bmsBasEditorial,
  "cem-readiness-check": cemEditorial,
  "rbt-behavior-technician-readiness-check": rbtBehaviorTechnicianEditorial,
  "servsafe-food-handler-readiness-check": servsafeFoodHandlerEditorial,
  "osha-10-general-readiness-check": osha10GeneralEditorial,
  "veterinary-technician-vtne-readiness-check": vtneEditorial,
  "praxis-core-readiness-check": praxisCoreEditorial,
  "praxis-elementary-education-readiness-check": praxisElementaryEducationEditorial,
  "praxis-special-education-readiness-check": praxisSpecialEducationEditorial,
  "electrical-journeyman-readiness-check": electricalJourneymanEditorial,
  "nnaap-cna-readiness-check": nnaapCnaEditorial,
  "water-treatment-operator-1-readiness-check": waterTreatmentOperatorEditorial,
  "wastewater-operator-1-readiness-check": wastewaterOperatorEditorial,
  "medication-aide-readiness-check": medicationAideEditorial,
  "medicare-counseling-readiness-check": medicareCounselingEditorial,
  "physical-therapy-aide-readiness-check": physicalTherapyAideEditorial,
  "aswb-masters-readiness-check": aswbMastersEditorial,
  "ccht-dialysis-readiness-check": cchtDialysisEditorial,
  "cdl-air-brakes-readiness-check": cdlAirBrakesEditorial,
  "cdl-hazmat-readiness-check": cdlHazmatEditorial,
  "cdl-passenger-readiness-check": cdlPassengerEditorial,
  "nasm-cpt-readiness-check": nasmCptEditorial,
  "cda-childcare-readiness-check": cdaChildcareEditorial,
  "precision-nutrition-l1-readiness-check": precisionNutritionL1Editorial,
  "sat-readiness-check": satEditorial,
  "pest-control-applicator-readiness-check": pestControlApplicatorEditorial,
  "alcohol-server-readiness-check": alcoholServerEditorial,
  "unarmed-security-officer-readiness-check": unarmedSecurityOfficerEditorial,
  "armed-security-officer-readiness-check": armedSecurityOfficerEditorial,
  "plumbing-journeyman-readiness-check": plumbingJourneymanEditorial,
  "nremt-paramedic-readiness-check": nremtParamedicEditorial,
  "nremt-aemt-readiness-check": nremtAemtEditorial,
  "home-health-aide-readiness-check": homeHealthAideEditorial,
  "aama-cma-readiness-check": aamaCmaEditorial,
  "aswb-clinical-readiness-check": aswbClinicalEditorial,
  "aswb-bachelors-readiness-check": aswbBachelorsEditorial,
  "amt-rma-readiness-check": amtRmaEditorial,
  "aapc-cpc-readiness-check": aapcCpcEditorial,
  "aapc-ccs-readiness-check": aapcCcsEditorial,
  "nha-cpt-phlebotomy-readiness-check": nhaCptPhlebotomyEditorial,
  "nha-cbcs-readiness-check": nhaCbcsEditorial,
  "nha-cmaa-readiness-check": nhaCmaaEditorial,
  "nha-cpct-readiness-check": nhaCpctEditorial,
  "sie-quick-diagnostic": sieQuickDiagnosticEditorial,
  "cdl-general-knowledge-readiness-check": cdlGeneralKnowledgeEditorial,
  "leed-ap-bd-c-readiness-check": leedApBdcEditorial,
  "cdl-combination-readiness-check": cdlCombinationEditorial,
  "ardms-spi-readiness-check": ardmsSpiEditorial,
  "crcst-readiness-check": crcstEditorial,
  "nabcep-associate-readiness-check": nabcepAssociateEditorial,
  "nebosh-readiness-check": neboshEditorial,
  "california-real-estate-readiness-check": californiaRealEstateEditorial,
  "gre-readiness-check": greEditorial,
  "cfps-readiness-check": cfpsEditorial,
  "nate-core-readiness-check": nateCoreEditorial,
  "abo-optician-readiness-check": aboOpticianEditorial,
  "aspt-phlebotomy-readiness-check": asptPhlebotomyEditorial,
  "well-ap-readiness-check": wellApEditorial,
  "cdl-doubles-triples-readiness-check": cdlDoublesTriplesEditorial,
  "dha-registered-nurse-readiness-check": dhaRegisteredNurseEditorial,
  "scfhs-snle-readiness-check": scfhsSnleEditorial,
  "uae-cisi-financial-rules-readiness-check": uaeCisiFinancialRulesEditorial,
};

export function getMockEditorialBundle(slug: string): MockEditorialBundle | null {
  return bundles[slug as EnrichmentMockSlug] ?? null;
}

export function getMockEditorialFaqs(slug: string) {
  return getMockEditorialBundle(slug)?.faqs ?? [];
}

export function getMockEditorialMetaDescriptionOverride(slug: string): string | undefined {
  return getMockEditorialBundle(slug)?.metaDescriptionOverride;
}

export function getMockEditorialDropFaqQuestions(slug: string): string[] {
  return getMockEditorialBundle(slug)?.dropDefaultFaqQuestions ?? [];
}

export function registerMockEditorialBundle(slug: EnrichmentMockSlug, bundle: MockEditorialBundle) {
  bundles[slug] = bundle;
}

export function enrichmentMockSlugs(): readonly string[] {
  return ENRICHMENT_SLUGS;
}
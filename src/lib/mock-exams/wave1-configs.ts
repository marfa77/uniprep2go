import { DUBAI_RERA_CURATED_BANK_ITEM_COUNT } from "@/lib/dubai-rera-bank-meta";
import { finalizeMockExamConfig } from "./taxonomy";
import type { MockExamConfig, MockExamConfigDraft, MockTopic } from "./types";

const DUBAI_BANK_ITEMS = DUBAI_RERA_CURATED_BANK_ITEM_COUNT;

const nicheDisclaimer =
  "This is an independent readiness diagnostic from UniPrep2Go. It is not official exam-board material and does not award certification or guarantee a passing score.";

/** Compact niche mock: 60 scored items (4 × 15) — timed diagnostic, not a 200-card sale bank. */
const WAVE1_TOPIC_QUESTIONS = 15;
const WAVE1_SESSION_QUESTIONS = WAVE1_TOPIC_QUESTIONS * 4;

function fourTopics(
  topics: Array<{ id: string; label: string }>,
  targetPercent = 70,
  perTopic = WAVE1_TOPIC_QUESTIONS,
): MockTopic[] {
  return topics.map((topic) => ({
    ...topic,
    questionCount: perTopic,
    weightPercent: 25,
    targetPercent,
  }));
}

function readinessConfig(
  partial: Omit<
    MockExamConfigDraft,
    "accessMode" | "passRule" | "disclaimer" | "lastUpdated" | "status"
  > & {
    status?: MockExamConfig["status"];
    passPercent?: number;
    lastUpdated?: string;
  },
): MockExamConfig {
  const { passPercent = 70, status = "live", lastUpdated = "2026-07-16", ...rest } = partial;
  return finalizeMockExamConfig({
    ...rest,
    accessMode: "free_demand_test",
    status,
    disclaimer: nicheDisclaimer,
    lastUpdated,
    passRule: {
      type: "readiness_check",
      passPercent,
      borderlinePercent: passPercent - 5,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
  });
}

/**
 * Wave 1 US niche mocks — text-only MCQ (no image/audio items).
 * Skipped from roadmap (need diagrams/strips): nha-cet-ekg, arrt-radiography, danb-rhs.
 */
export const wave1MockExamConfigs: MockExamConfig[] = [
  readinessConfig({
    slug: "cdl-general-knowledge-readiness-check",
    title: "CDL General Knowledge Readiness Check",
    shortTitle: "CDL General Knowledge",
    linkedDeckSlug: "cdl-general-knowledge-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "vehicle-systems", label: "Vehicle systems & inspection" },
      { id: "safe-driving", label: "Safe driving & space management" },
      { id: "cargo", label: "Cargo securement & weight" },
      { id: "emergencies-rules", label: "Emergencies, hours & rules" },
    ]),
    officialSourceNote:
      "Most state CDL General Knowledge sittings are ~50 questions / 80% (40 correct) from the FMCSA Commercial Driver’s Manual — verify your state DMV. This UniPrep check is a longer 60Q / 75 min diagnostic drawn from a 120-item bank. Skills/road testing and endorsement knowledge tests (Air Brakes, Combination, HazMat, etc.) are separate.",
    description:
      "A 60-question / 75-minute CDL General Knowledge readiness check (free 25-question version), drawn from a 120-item bank, with topic scoring across vehicle systems, safe driving, cargo, and rules — for CLP / Class A–B knowledge prep. Typical state GK forms are ~50Q / 80%; this is a longer diagnostic, not a DMV exam.",
    examBody: "State DMV / FMCSA",
    questionSourceNote: "120 questions, 30 per topic. Each session draws 60.",
  }),
  readinessConfig({
    slug: "nha-ccma-readiness-check",
    title: "NHA CCMA Clinical Medical Assistant Readiness Check",
    shortTitle: "NHA CCMA",
    linkedDeckSlug: "nha-ccma-anki-deck",
    durationMinutes: 60,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "clinical-patient-care", label: "Clinical patient care" },
      { id: "phlebotomy-ekg", label: "Phlebotomy & EKG basics (text)" },
      { id: "safety-infection", label: "Safety & infection control" },
      { id: "admin-communication", label: "Admin, EHR & communication" },
    ]),
    officialSourceNote:
      "Readiness check mapped to NHA CCMA domain themes. Not an NHA certification exam.",
    description:
      "60-question NHA CCMA readiness check (free 25-question version) with domain scoring for clinical medical assistant candidates.",
    examBody: "NHA",
    questionSourceNote: "Original UniPrep2Go local bank for CCMA knowledge domains.",
  }),
  readinessConfig({
    slug: "nremt-emt-readiness-check",
    title: "NREMT EMT Readiness Check",
    shortTitle: "NREMT EMT",
    linkedDeckSlug: "nremt-emt-anki-deck",
    durationMinutes: 60,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "airway-respiration", label: "Airway, respiration & ventilation" },
      { id: "cardiology-resuscitation", label: "Cardiology & resuscitation" },
      { id: "trauma", label: "Trauma" },
      { id: "medical-ops", label: "Medical & EMS operations" },
    ]),
    officialSourceNote:
      "Official NREMT EMT cognitive exam (2025 blueprint): computer-adaptive, 70–120 items (10 unscored pilot items), 2-hour limit, including technology-enhanced items. This check is a fixed 60-question / 60-minute multiple-choice diagnostic across airway, cardiology, trauma and medical/operations — not adaptive and not an NREMT certification exam.",
    description:
      "60-question NREMT EMT readiness check (free 25-question version) with topic scoring across airway, cardiology, trauma, and medical/ops.",
    examBody: "NREMT",
    lastUpdated: "2026-10-15",
    questionSourceNote: "Original UniPrep2Go bank: 120 unique EMT scenario items (30 per area), 60 drawn per attempt (expanded 2026-10-15).",
  }),
  readinessConfig({
    slug: "nha-cpt-phlebotomy-readiness-check",
    title: "NHA CPT Phlebotomy Technician Readiness Check",
    shortTitle: "NHA CPT Phlebotomy",
    linkedDeckSlug: "nha-cpt-phlebotomy-anki-deck",
    durationMinutes: 50,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "circulatory-anatomy", label: "Circulatory system & anatomy" },
      { id: "collection-equipment", label: "Collection equipment & order of draw" },
      { id: "specimen-handling", label: "Specimen handling & processing" },
      { id: "safety-patient", label: "Safety, infection & patient care" },
    ]),
    officialSourceNote:
      "Readiness check mapped to NHA CPT phlebotomy themes. Not an NHA certification exam.",
    description:
      "60-question NHA CPT phlebotomy readiness check (free 25-question version) with domain scoring for phlebotomy technician candidates.",
    examBody: "NHA",
    questionSourceNote: "Original UniPrep2Go local bank for CPT phlebotomy topics.",
  }),
  readinessConfig({
    slug: "fl-real-estate-readiness-check",
    title: "Florida Real Estate Sales Associate Readiness Check",
    shortTitle: "Florida Real Estate",
    linkedDeckSlug: "fl-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "license-law", label: "License law & FREC rules" },
      { id: "contracts-titles", label: "Contracts, titles & conveyances" },
      { id: "finance-appraisal", label: "Finance, appraisal & math" },
      { id: "property-practice", label: "Property, brokerage & practice" },
    ]),
    officialSourceNote:
      "Independent diagnostic on Florida DBPR / FREC sales associate themes. Official Florida sales associate exam (Pearson VUE for DBPR): 100 multiple-choice questions, 3.5 hours (210 minutes), pass at 75/100. This UniPrep2Go mock is 60 questions / 75 minutes / 70% readiness target — shorter than the official sitting. Not DBPR/FREC exam material.",
    description:
      "60-question Florida real estate sales associate readiness check (free 25-question version) with topic scoring for FREC candidates.",
    examBody: "DBPR / Florida Real Estate Commission",
    questionSourceNote:
      "Each attempt draws 60 questions from a 120-item original Florida bank (30 per topic), so Exam Pass retakes are not the same 60 stems.",
  }),
  readinessConfig({
    slug: "tx-real-estate-readiness-check",
    title: "Texas Real Estate Salesperson Readiness Check",
    shortTitle: "Texas Real Estate",
    linkedDeckSlug: "tx-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "license-law", label: "TRELA / TREC license law" },
      { id: "contracts-agency", label: "Contracts & agency" },
      { id: "finance-closing", label: "Finance, closing & math" },
      { id: "property-practice", label: "Property, land & practice" },
    ]),
    officialSourceNote:
      "Independent diagnostic on TREC salesperson themes. Official Texas sales agent exam (Pearson VUE for TREC) is a dual national + Texas-law sitting; candidates must pass each portion (~70% on scored items — confirm current Pearson Content Outline). This UniPrep2Go mock is 60 questions / 75 minutes / 70% readiness target — not full official length. Not TREC exam material.",
    description:
      "60-question Texas real estate salesperson readiness check (free 25-question version) with topic scoring for TREC candidates.",
    examBody: "TREC",
    questionSourceNote: "Original UniPrep2Go bank: 120 questions (30 per topic), reviewed and expanded 2026-10-14; each timed attempt draws 60.",
  }),
  readinessConfig({
    slug: "aapc-cpc-readiness-check",
    title: "AAPC CPC Medical Coding Readiness Check",
    shortTitle: "AAPC CPC",
    linkedDeckSlug: "aapc-cpc-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "coding-guidelines", label: "ICD-10-CM / CPT guidelines" },
      { id: "evaluation-management", label: "Evaluation & management" },
      { id: "surgery-anesthesia", label: "Surgery & anesthesia coding" },
      { id: "compliance-billing", label: "Compliance, HCPCS & billing" },
    ]),
    officialSourceNote:
      "AAPC's CPC exam page states 100 multiple-choice questions in four hours, one sitting, with a passing score of 70 percent (at least 70 of 100). Candidates use approved CPT, ICD-10-CM, and HCPCS Level II code books, and the exam ends with 10 medical-record cases. This UniPrep2Go check is a shorter 60-question / 75-minute text diagnostic (free 25-question version) in four equal topics. It does not use code books and it is not those area weights. Not an AAPC certification exam.",
    description:
      "60-question / 75-minute AAPC CPC readiness check (free 25-question version) drawn from a 120-item bank. Official CPC exam: 100 questions in 4 hours, pass 70 percent.",
    examBody: "AAPC",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions (30 per topic), reviewed and expanded 2026-11-19; each timed attempt draws 60.",
    lastUpdated: "2026-11-19",
  }),
  readinessConfig({
    slug: "mblex-readiness-check",
    title: "MBLEx Massage Therapy Readiness Check",
    shortTitle: "MBLEx",
    linkedDeckSlug: "mblex-anki-deck",
    durationMinutes: 60,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "anatomy-physiology", label: "Anatomy & physiology" },
      { id: "kinesiology", label: "Kinesiology & pathology" },
      { id: "assessment-treatment", label: "Client assessment & treatment" },
      { id: "ethics-business", label: "Ethics, laws & business" },
    ]),
    officialSourceNote:
      "FSMTB MBLEx Candidate Handbook effective 2026-09-17: 100 multiple-choice questions, 2-hour appointment, criterion-referenced PASS or FAIL with no published percent. Seven outline areas are scored here as four topics. Not an FSMTB exam.",
    description:
      "60-question / 60-minute MBLEx readiness check (free first 25) from a 120-item bank. Official exam: 100 questions in a 2-hour appointment, reported as PASS or FAIL.",
    examBody: "FSMTB",
    questionSourceNote: "Original UniPrep2Go 120-item bank, expanded 2026-10-27. Each timed attempt draws 60.",
    lastUpdated: "2026-10-27",
  }),
  readinessConfig({
    slug: "nha-cpct-readiness-check",
    title: "NHA CPCT/A Patient Care Technician Readiness Check",
    shortTitle: "NHA CPCT/A",
    linkedDeckSlug: "nha-cpct-anki-deck",
    durationMinutes: 120,
    questionCount: 120,
    topics: fourTopics(
      [
        { id: "patient-care", label: "Patient care & ADLs" },
        { id: "safety-infection", label: "Safety & infection control" },
        { id: "phlebotomy-ekg", label: "Phlebotomy & EKG basics (text)" },
        { id: "professional-practice", label: "Professional practice & communication" },
      ],
      70,
      30,
    ),
    officialSourceNote:
      "Official NHA CPCT/A (2025 test plan): 100 scored + 20 pretest / 2 hours / scaled 390 (200–500). This UniPrep2Go check is a 120-question / 120-minute text diagnostic with four topic buckets — all items scored here; official forms include 20 unscored pretest items and a skills lab. CPCT/A ≠ CCMA ≠ NHA CPT phlebotomy ≠ ASPT. Independent prep — not an NHA exam.",
    description:
      "120-question NHA CPCT/A readiness check (free 25-question version) with domain scoring for patient care technician candidates.",
    examBody: "NHA",
    lastUpdated: "2026-10-22",
    questionSourceNote:
      "Original UniPrep2Go bank: 240 unique CPCT/A items (60 per topic); each timed attempt draws 120 so Exam Pass retakes differ (expanded 2026-10-22).",
  }),
  readinessConfig({
    slug: "nremt-paramedic-readiness-check",
    title: "NREMT Paramedic Readiness Check",
    shortTitle: "NREMT Paramedic",
    linkedDeckSlug: "nremt-paramedic-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "airway-critical", label: "Airway & critical care" },
      { id: "cardiology", label: "Cardiology & ACLS concepts" },
      { id: "trauma-medical", label: "Trauma & medical emergencies" },
      { id: "ops-special", label: "Operations & special populations" },
    ]),
    officialSourceNote:
      "Readiness check aligned to NREMT Paramedic cognitive themes. Not an NREMT certification exam.",
    description:
      "60-question NREMT Paramedic readiness check (free 25-question version) with topic scoring for advanced EMS candidates.",
    examBody: "NREMT",
    questionSourceNote: "Original UniPrep2Go local bank for Paramedic cognitive topics.",
  }),
  readinessConfig({
    slug: "danb-ice-readiness-check",
    title: "DANB ICE Infection Control Readiness Check",
    shortTitle: "DANB ICE",
    linkedDeckSlug: "danb-ice-anki-deck",
    durationMinutes: 60,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "standard-precautions", label: "Standard precautions & PPE" },
      { id: "instrument-processing", label: "Instrument processing & sterilization" },
      { id: "environmental", label: "Environmental infection control" },
      { id: "occupational", label: "Occupational safety & regulations" },
    ]),
    officialSourceNote:
      "DANB ICE Exam Outline (effective 2025-03-12): 75 multiple-choice questions, 60 minutes, computer-adaptive, passing scaled score 400 (range 100–900). Domain weights: Prevention of Disease Transmission 20%, Prevention of Cross-contamination 34%, Process Instruments and Devices 26%, Occupational Safety and Administration Protocols 20%. This UniPrep2Go check is 60 questions / 60 minutes (free 25-question version) from a 120-item bank, in four equal topics, with a 70% diagnostic mark. That 70% is ours. It is not the DANB scaled score and not those domain weights. Not a DANB exam.",
    description:
      "60-question / 60-minute DANB ICE readiness check (free 25-question version) drawn from a 120-item bank. Official ICE exam: 75 questions in 60 minutes, computer-adaptive, scaled pass 400.",
    examBody: "DANB",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions (30 per topic), reviewed and expanded 2026-11-21; each timed attempt draws 60.",
    lastUpdated: "2026-11-21",
  }),
  readinessConfig({
    slug: "crcst-readiness-check",
    title: "HSPA CRCST Sterile Processing Readiness Check",
    shortTitle: "CRCST",
    linkedDeckSlug: "crcst-anki-deck",
    durationMinutes: 60,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "decontamination", label: "Decontamination & cleaning" },
      { id: "assembly-packaging", label: "Assembly & packaging" },
      { id: "sterilization", label: "Sterilization methods & monitoring" },
      { id: "storage-distribution", label: "Storage, distribution & quality" },
    ]),
    officialSourceNote:
      "HSPA CRCST (2026 handbook; content outline revised November 2023): 125 scored multiple-choice questions plus 25 unscored pretest items, 3 hours, fee $140. The pass score is criterion-referenced and HSPA does not publish a number. Full certification also requires 400 hours of hands-on work. This UniPrep2Go check is 60 questions / 60 minutes, drawn from a 120-item bank, with a 70% readiness target that is ours. The four topics are a study split, not the seven outline sections. There is no Anki deck for this exam. Not HSPA or IAHCSMM material.",
    description:
      "60-question / 60-minute CRCST readiness check (free 25-question version) drawn from a 120-item bank. HSPA does not publish a numeric cut score.",
    examBody: "HSPA (IAHCSMM)",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions (30 per topic), expanded 2026-11-14; each timed attempt draws 60.",
    lastUpdated: "2026-11-14",
  }),
  readinessConfig({
    slug: "nha-cmaa-readiness-check",
    title: "NHA CMAA Medical Administrative Assistant Readiness Check",
    shortTitle: "NHA CMAA",
    linkedDeckSlug: "nha-cmaa-anki-deck",
    durationMinutes: 50,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "scheduling-front", label: "Scheduling & front office" },
      { id: "medical-records", label: "Medical records & HIPAA" },
      { id: "billing-coding-basics", label: "Billing & coding basics" },
      { id: "communication-ethics", label: "Communication & ethics" },
    ]),
    officialSourceNote:
      "Official NHA CMAA (2021 test plan): 110 scored + 25 pretest (135 total) / 2 hours 15 minutes / scaled pass 390 on 200–500. This check is a shorter 60-question / 50-minute diagnostic mapped to CMAA themes — not an NHA exam and not CCMA/CBCS.",
    description:
      "60-question / 50-minute NHA CMAA readiness check (free first 25) from a 300-item bank. Official form: 135 questions (110 scored + 25 pretest) in 2 hours 15 minutes, scaled pass 390. Not CCMA or CPC.",
    examBody: "NHA",
    questionSourceNote: "Original UniPrep2Go 300-item bank, expanded 2026-10-27. Each timed attempt draws 60.",
    lastUpdated: "2026-10-27",
  }),
  readinessConfig({
    slug: "ardms-spi-readiness-check",
    title: "ARDMS SPI Sonography Principles Readiness Check",
    shortTitle: "ARDMS SPI",
    linkedDeckSlug: "ardms-spi-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    ankiDeckCardCount: 120,
    topics: fourTopics([
      { id: "physics-basics", label: "Ultrasound physics basics" },
      { id: "transducers-beam", label: "Transducers & beam formation" },
      { id: "doppler-hemodynamics", label: "Doppler & hemodynamics" },
      { id: "artifacts-safety", label: "Artifacts, quality & safety" },
    ]),
    officialSourceNote:
      "Text/physics readiness check aligned to ARDMS SPI themes (no image-interpretation items). Official SPI is about 110 multiple-choice questions / 2 hours / scaled pass 555 on 300–700 (Inteleos) — this check is a shorter 60Q / 75 min diagnostic from a bank of 120 questions. Not an ARDMS exam.",
    description:
      "60-question ARDMS SPI readiness check (free 25-question version) focused on ultrasound physics and instrumentation concepts, drawn from a bank of 120 questions.",
    examBody: "ARDMS",
    questionSourceNote:
      "Original UniPrep2Go local bank for SPI physics topics. Expanded to 120 unique 2026-10-07 for Exam Pass retakes; Anki Live Exam Pass $25 (lifetime)/120.",
    lastUpdated: "2026-10-18",
  }),
  readinessConfig({
    slug: "dubai-rera-broker-readiness-check",
    title: "Dubai Real Estate Broker Exam (DLD / RERA) Readiness Check",
    shortTitle: "Dubai Real Estate Broker (DLD / RERA)",
    linkedDeckSlug: "dubai-rera-broker-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    ankiDeckCardCount: DUBAI_BANK_ITEMS,
    topics: fourTopics([
      { id: "dld-licensing", label: "DLD / RERA licensing & broker card" },
      { id: "property-law", label: "Dubai property law & registration" },
      { id: "contracts-offplan", label: "Contracts, forms & off-plan / escrow" },
      { id: "rental-ethics-maths", label: "Tenancy, Ejari, ethics & real estate maths" },
    ]),
    officialSourceNote:
      "Independent practice for the Dubai Land Department (DLD) Real Estate Brokerage Exam pathway. Official brokerage training is delivered through DLD-accredited institutes; DLD runs exam registration (online e-service) and the annual broker/mediation test. DLD publishes a Real Estate Brokerage Practice Guide from the exam registration page — our topics mirror that syllabus at a high level (maths, laws, off-plan termination, forms, ethics). Online exam registration fees on DLD's e-service include AED 700 exam + AED 10 innovation + AED 10 knowledge + AED 50 ERES fee + VAT (total AED 772.5 on the fee table we read). Broker practice card (Trakheesi): AED 500 issue fee; applicants must pass the annual test unless exempt (over 55, five consecutive years in the same office, or start-up licence holders per DLD). We do not state the official exam question count, time limit, or pass score because DLD does not publish a single consistent figure on the pages we verified — treat this 60-question / 75-minute mock (free 25-question start) as unofficial readiness practice only. Not DLD, RERA, or accredited-institute material.",
    description:
      `60-question Dubai real estate broker readiness check (free 25-question fixed preview) aligned with DLD / RERA licensing themes — drawn from a ${DUBAI_BANK_ITEMS}-item curated bank for the Anki deck.`,
    examBody: "Dubai Land Department (DLD) / RERA",
    questionSourceNote: `Original UniPrep2Go bank: ${DUBAI_BANK_ITEMS} curated questions; each timed attempt draws 60. Card deck exports the same bank.`,
    lastUpdated: "2027-01-02",
  }),
  readinessConfig({
    slug: "nbstsa-cst-readiness-check",
    title: "NBSTSA CST Surgical Technologist Readiness Check",
    shortTitle: "NBSTSA CST",
    linkedDeckSlug: "nbstsa-cst-anki-deck",
    durationMinutes: 75,
    questionCount: WAVE1_SESSION_QUESTIONS,
    topics: fourTopics([
      { id: "perioperative", label: "Perioperative care" },
      { id: "asepsis-sterile", label: "Asepsis & sterile technique" },
      { id: "anatomy-surg", label: "Surgical anatomy & procedures" },
      { id: "equipment-safety", label: "Equipment, counts & safety" },
    ]),
    officialSourceNote:
      "Readiness check mapped to NBSTSA CST knowledge themes. Not an NBSTSA exam.",
    description:
      "60-question CST surgical technologist readiness check (free 25-question version) with domain scoring.",
    examBody: "NBSTSA",
    questionSourceNote: "Original UniPrep2Go local bank for CST topics.",
  }),
];

export const wave1MockSlugs = wave1MockExamConfigs.map((c) => c.slug);

export const WAVE1_SKIPPED_NEED_IMAGES = [
  "nha-cet-ekg",
  "arrt-radiography",
  "danb-rhs",
] as const;

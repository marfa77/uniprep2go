import type { MockExamConfig } from "./types";
import {
  fourNicheTopics,
  nicheReadinessConfig,
  NICHE_SESSION_QUESTIONS,
} from "./niche-readiness";

/** Wave 3 — 60 additional text-only US niche readiness checks. */
export const wave3MockExamConfigs: MockExamConfig[] = [
  nicheReadinessConfig({
    slug: "az-real-estate-readiness-check",
    title: "Arizona Real Estate Readiness Check",
    shortTitle: "Arizona Real Estate",
    linkedDeckSlug: "az-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Property ownership & land use" },
      { id: "finance-appraisal", label: "Finance & appraisal" },
      { id: "az-license-law", label: "Arizona license law" }
    ]),
    officialSourceNote: "Mapped to Arizona Department of Real Estate themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Arizona Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Arizona Department of Real Estate",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Arizona real estate", "AZ RE"],
  }),
  nicheReadinessConfig({
    slug: "ga-real-estate-readiness-check",
    title: "Georgia Real Estate Readiness Check",
    shortTitle: "Georgia Real Estate",
    linkedDeckSlug: "ga-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Property ownership" },
      { id: "finance-closing", label: "Finance & closing" },
      { id: "ga-license-law", label: "Georgia license law" }
    ]),
    officialSourceNote: "Mapped to Georgia Real Estate Commission themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Georgia Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Georgia Real Estate Commission",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Georgia real estate", "GA RE"],
  }),
  nicheReadinessConfig({
    slug: "il-real-estate-readiness-check",
    title: "Illinois Real Estate Readiness Check",
    shortTitle: "Illinois Real Estate",
    linkedDeckSlug: "il-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & disclosure" },
      { id: "property-ownership", label: "Ownership & transfer" },
      { id: "finance-math", label: "Finance & math" },
      { id: "il-license-law", label: "Illinois license law" }
    ]),
    officialSourceNote: "Mapped to IDFPR themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Illinois Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "IDFPR",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Illinois real estate", "IL RE"],
  }),
  nicheReadinessConfig({
    slug: "oh-real-estate-readiness-check",
    title: "Ohio Real Estate Readiness Check",
    shortTitle: "Ohio Real Estate",
    linkedDeckSlug: "oh-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Property interests" },
      { id: "finance-appraisal", label: "Finance & appraisal" },
      { id: "oh-license-law", label: "Ohio license law" }
    ]),
    officialSourceNote: "Mapped to Ohio Division of Real Estate themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Ohio Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Ohio Division of Real Estate",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Ohio real estate", "OH RE"],
  }),
  nicheReadinessConfig({
    slug: "pa-real-estate-readiness-check",
    title: "Pennsylvania Real Estate Readiness Check",
    shortTitle: "Pennsylvania Real Estate",
    linkedDeckSlug: "pa-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Ownership & deeds" },
      { id: "finance-closing", label: "Finance & closing" },
      { id: "pa-license-law", label: "Pennsylvania license law" }
    ]),
    officialSourceNote: "Mapped to Pennsylvania Real Estate Commission themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Pennsylvania Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Pennsylvania Real Estate Commission",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Pennsylvania real estate", "PA RE"],
  }),
  nicheReadinessConfig({
    slug: "nc-real-estate-readiness-check",
    title: "North Carolina Real Estate Readiness Check",
    shortTitle: "North Carolina Real Estate",
    linkedDeckSlug: "nc-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Property ownership" },
      { id: "finance-math", label: "Finance & math" },
      { id: "nc-license-law", label: "North Carolina license law" }
    ]),
    officialSourceNote: "Mapped to NCREC themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question North Carolina Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "NCREC",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["North Carolina real estate", "NC RE"],
  }),
  nicheReadinessConfig({
    slug: "va-real-estate-readiness-check",
    title: "Virginia Real Estate Readiness Check",
    shortTitle: "Virginia Real Estate",
    linkedDeckSlug: "va-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Ownership & land use" },
      { id: "finance-closing", label: "Finance & closing" },
      { id: "va-license-law", label: "Virginia license law" }
    ]),
    officialSourceNote: "Mapped to Virginia DPOR themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Virginia Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Virginia DPOR",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Virginia real estate", "VA RE"],
  }),
  nicheReadinessConfig({
    slug: "wa-real-estate-readiness-check",
    title: "Washington Real Estate Readiness Check",
    shortTitle: "Washington Real Estate",
    linkedDeckSlug: "wa-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Ownership & land use" },
      { id: "finance-appraisal", label: "Finance & appraisal" },
      { id: "wa-license-law", label: "Washington license law" }
    ]),
    officialSourceNote: "Mapped to Washington DOL themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Washington Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Washington DOL",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Washington real estate", "WA RE"],
  }),
  nicheReadinessConfig({
    slug: "co-real-estate-readiness-check",
    title: "Colorado Real Estate Readiness Check",
    shortTitle: "Colorado Real Estate",
    linkedDeckSlug: "co-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Ownership & conveyancing" },
      { id: "finance-closing", label: "Finance & closing" },
      { id: "co-license-law", label: "Colorado license law" }
    ]),
    officialSourceNote: "Mapped to Colorado Real Estate Commission themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Colorado Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Colorado Real Estate Commission",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Colorado real estate", "CO RE"],
  }),
  nicheReadinessConfig({
    slug: "nj-real-estate-readiness-check",
    title: "New Jersey Real Estate Readiness Check",
    shortTitle: "New Jersey Real Estate",
    linkedDeckSlug: "nj-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & ethics" },
      { id: "property-ownership", label: "Ownership & leases" },
      { id: "finance-math", label: "Finance & math" },
      { id: "nj-license-law", label: "New Jersey license law" }
    ]),
    officialSourceNote: "Mapped to New Jersey Real Estate Commission themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question New Jersey Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "New Jersey Real Estate Commission",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["New Jersey real estate", "NJ RE"],
  }),
  nicheReadinessConfig({
    slug: "ma-real-estate-readiness-check",
    title: "Massachusetts Real Estate Readiness Check",
    shortTitle: "Massachusetts Real Estate",
    linkedDeckSlug: "ma-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Ownership & transfer" },
      { id: "finance-closing", label: "Finance & closing" },
      { id: "ma-license-law", label: "Massachusetts license law" }
    ]),
    officialSourceNote: "Mapped to Massachusetts Board of Registration themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Massachusetts Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Massachusetts Board of Registration",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Massachusetts real estate", "MA RE"],
  }),
  nicheReadinessConfig({
    slug: "mi-real-estate-readiness-check",
    title: "Michigan Real Estate Readiness Check",
    shortTitle: "Michigan Real Estate",
    linkedDeckSlug: "mi-real-estate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "agency-law", label: "Agency & contracts" },
      { id: "property-ownership", label: "Ownership & land use" },
      { id: "finance-appraisal", label: "Finance & appraisal" },
      { id: "mi-license-law", label: "Michigan license law" }
    ]),
    officialSourceNote: "Mapped to Michigan LARA themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Michigan Real Estate readiness check (free 25-question version) with topic scoring.",
    examBody: "Michigan LARA",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Michigan real estate", "MI RE"],
  }),
  nicheReadinessConfig({
    slug: "cdl-air-brakes-readiness-check",
    title: "CDL Air Brakes Readiness Check",
    shortTitle: "CDL Air Brakes",
    linkedDeckSlug: "cdl-air-brakes-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "systems", label: "Air brake systems" },
      { id: "inspection", label: "Inspections & tests" },
      { id: "operation", label: "Safe operation" },
      { id: "failures", label: "Failures & emergencies" }
    ]),
    officialSourceNote: "Mapped to State DMV / FMCSA themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question CDL Air Brakes readiness check (free 25-question version) with topic scoring.",
    examBody: "State DMV / FMCSA",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["CDL air brakes", "air brake endorsement"],
  }),
  nicheReadinessConfig({
    slug: "cdl-combination-readiness-check",
    title: "CDL Combination Vehicles Readiness Check",
    shortTitle: "CDL Combination Vehicles",
    linkedDeckSlug: "cdl-combination-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "coupling", label: "Coupling & uncoupling" },
      { id: "handling", label: "Combination handling" },
      { id: "inspection", label: "Combination inspection" },
      { id: "safety", label: "Rollover & jackknife prevention" }
    ]),
    officialSourceNote: "Mapped to State DMV / FMCSA themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question CDL Combination Vehicles readiness check (free 25-question version) with topic scoring.",
    examBody: "State DMV / FMCSA",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["CDL combination", "Class A combination"],
  }),
  nicheReadinessConfig({
    slug: "cdl-doubles-triples-readiness-check",
    title: "CDL Doubles/Triples Readiness Check",
    shortTitle: "CDL Doubles/Triples",
    linkedDeckSlug: "cdl-doubles-triples-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "coupling", label: "Doubles coupling" },
      { id: "handling", label: "Handling doubles/triples" },
      { id: "inspection", label: "Inspection points" },
      { id: "safety", label: "Safety & limitations" }
    ]),
    officialSourceNote: "Mapped to State DMV / FMCSA themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question CDL Doubles/Triples readiness check (free 25-question version) with topic scoring.",
    examBody: "State DMV / FMCSA",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["CDL doubles", "triples endorsement", "T endorsement"],
  }),
  nicheReadinessConfig({
    slug: "cdl-tankers-readiness-check",
    title: "CDL Tank Vehicles Readiness Check",
    shortTitle: "CDL Tank Vehicles",
    linkedDeckSlug: "cdl-tankers-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "liquid-surge", label: "Liquid surge" },
      { id: "loading", label: "Loading & baffles" },
      { id: "driving", label: "Tank driving techniques" },
      { id: "emergency", label: "Emergencies & leaks" }
    ]),
    officialSourceNote: "Mapped to State DMV / FMCSA themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question CDL Tank Vehicles readiness check (free 25-question version) with topic scoring.",
    examBody: "State DMV / FMCSA",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["CDL tanker", "N endorsement", "tank vehicles"],
  }),
  nicheReadinessConfig({
    slug: "nclex-rn-readiness-check",
    title: "NCLEX-RN Readiness Check",
    shortTitle: "NCLEX-RN",
    linkedDeckSlug: "nclex-rn-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "safe-care", label: "Safe & effective care" },
      { id: "health-promo", label: "Health promotion" },
      { id: "psychosocial", label: "Psychosocial integrity" },
      { id: "physio", label: "Physiological integrity" }
    ]),
    officialSourceNote:
      "Mapped to NCSBN themes. Independent diagnostic: 60 questions / 75 minutes drawn from a 120-item bank. Not the official NCLEX-RN CAT.",
    description:
      "60-question NCLEX-RN readiness check (free 25-question version) drawn from a 120-item bank, with topic scoring. Not the official CAT.",
    examBody: "NCSBN",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions, 30 per topic. Each session draws 60. Not NCSBN material.",
    lastUpdated: "2026-11-07",
    searchAliases: ["NCLEX-RN", "RN license exam"],
  }),
  nicheReadinessConfig({
    slug: "medication-aide-readiness-check",
    title: "Medication Aide Readiness Check",
    shortTitle: "Medication Aide",
    linkedDeckSlug: "medication-aide-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "rights", label: "Six rights & orders" },
      { id: "routes", label: "Routes & forms" },
      { id: "safety", label: "Safety & side effects" },
      { id: "docs", label: "Documentation & scope" }
    ]),
    officialSourceNote:
      "Typical NCSBN MACE (where a state uses it) is 60 multiple-choice questions in 2 hours; some states use a 50-item form. This check is a 60-question / 75-minute / 70% diagnostic (free 25-question version) on six rights, routes, safety, and documentation — not RN/LPN and not NNAAP CNA. Independent UniPrep2Go practice — not NCSBN, Credentia, or a state board exam.",
    description:
      "60-question / 75-minute Medication Aide readiness check (free 25-question version) with topic scoring — shorter clock than typical 2-hour MACE.",
    lastUpdated: "2026-10-15",
    examBody: "State nurse aide / medication aide boards",
    questionSourceNote: "Original UniPrep2Go bank: 120 unique LTC med-pass scenarios (30 per area), 60 drawn per attempt (expanded 2026-10-15).",
    searchAliases: ["medication aide", "CMA med aide"],
  }),
  nicheReadinessConfig({
    slug: "home-health-aide-readiness-check",
    title: "Home Health Aide Readiness Check",
    shortTitle: "Home Health Aide",
    linkedDeckSlug: "home-health-aide-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "adls", label: "ADLs & personal care" },
      { id: "safety", label: "Home safety & infection" },
      { id: "obs", label: "Observation, reporting & communication" },
      { id: "ethics", label: "Ethics & boundaries" }
    ]),
    officialSourceNote:
      "Federal rule 42 CFR 484.80 requires at least 75 hours of home health aide training (including at least 16 hours of supervised practical training) and a competency evaluation by a registered nurse: communication, vital signs, hygiene and grooming, transfers, and range of motion must be observed with a patient or pseudo-patient; other subjects may be written, oral, or observed. There is no national question count, time limit, or pass score — the training program or agency sets them. This UniPrep2Go check is a 60-question / 75-minute diagnostic drawn from a 120-item bank (15 per topic each attempt), with a 70% readiness target. Not a state, CMS, or agency exam.",
    description:
      "60-question / 75-minute Home Health Aide practice test (free 25-question version) drawn from a 120-item bank, scored by topic: personal care, home safety and infection control, observation and reporting, ethics. Written to the 42 CFR 484.80 subjects; the real evaluation is set by your program.",
    examBody: "Home health agency / training program competency evaluation (42 CFR 484.80)",
    questionSourceNote:
      "Original UniPrep2Go 120-item home-care bank mapped to the 42 CFR 484.80 competency subjects (content-reviewed 2026-10-12).",
    lastUpdated: "2026-10-12",
    searchAliases: ["home health aide", "HHA exam", "home health aide practice test", "HHA competency test"],
  }),
  nicheReadinessConfig({
    slug: "rbt-behavior-technician-readiness-check",
    title: "RBT Readiness Check",
    shortTitle: "RBT",
    linkedDeckSlug: "rbt-behavior-technician-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "measurement", label: "Measurement" },
      { id: "assessment", label: "Assessment support" },
      { id: "skill-acq", label: "Skill acquisition & behavior reduction" },
      { id: "ethics", label: "Documentation & ethics" }
    ]),
    officialSourceNote:
      "BACB RBT Test Content Outline (3rd ed., examinations from 2026): 85 questions (75 scored + 10 unscored), 90 minutes, four choices. Six domains are scored here as four topics; behavior reduction sits with skill acquisition, and documentation sits with ethics. Independent UniPrep2Go check — not a BACB exam.",
    description:
      "60-question / 75-minute RBT readiness check (free first 25) from a 120-item bank. Official exam: 85 questions in 90 minutes. Topic scores include behavior reduction and documentation.",
    examBody: "BACB",
    questionSourceNote: "Original UniPrep2Go 120-item bank, expanded 2026-10-27. Each timed attempt draws 60.",
    lastUpdated: "2026-10-27",
    searchAliases: ["RBT", "registered behavior technician"],
  }),
  nicheReadinessConfig({
    slug: "amt-rma-readiness-check",
    title: "AMT RMA Readiness Check",
    shortTitle: "AMT RMA",
    linkedDeckSlug: "amt-rma-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "clinical", label: "Clinical procedures" },
      { id: "admin", label: "Administrative" },
      { id: "anatomy", label: "Anatomy & terminology" },
      { id: "law-ethics", label: "Law & ethics" }
    ]),
    officialSourceNote: "Mapped to American Medical Technologists themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question AMT RMA readiness check (free 25-question version) with topic scoring.",
    examBody: "American Medical Technologists",
    questionSourceNote: "Original UniPrep2Go bank: 120 questions (30 per topic), reviewed and expanded 2026-10-14; each timed attempt draws 60.",
    searchAliases: ["RMA", "AMT RMA", "registered medical assistant"],
  }),
  nicheReadinessConfig({
    slug: "ascp-mlt-readiness-check",
    title: "ASCP MLT Readiness Check",
    shortTitle: "ASCP MLT",
    linkedDeckSlug: "ascp-mlt-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "blood-bank", label: "Blood bank" },
      { id: "chemistry", label: "Chemistry" },
      { id: "hematology", label: "Hematology" },
      { id: "micro", label: "Microbiology" }
    ]),
    officialSourceNote:
      "Official ASCP BOC MLT(ASCP) is 100 CAT questions / 2 hours 30 minutes / scaled pass 400 (100–999). This check is a shorter 60-question / 75-minute linear diagnostic drawn from a 120-item bank (free 25-question version) on four benches (blood bank, chemistry, hematology, microbiology) — not CAT, not MLS, and not the California-only 80Q / 2h form. Independent UniPrep2Go practice — not ASCP BOC material.",
    description:
      "60-question / 75-minute ASCP MLT readiness check drawn from a 120-item bank (free 25-question version) with topic scoring — shorter than the official 100-question CAT.",
    examBody: "ASCP Board of Certification",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["MLT", "ASCP MLT", "medical lab technician"],
    lastUpdated: "2026-10-18",
  }),
  nicheReadinessConfig({
    slug: "aapc-ccs-readiness-check",
    title: "AHIMA CCS-style Inpatient Coding Readiness Check",
    shortTitle: "AHIMA CCS-style Inpatient Coding",
    linkedDeckSlug: "aapc-ccs-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "icd", label: "ICD diagnosis coding" },
      { id: "pcs", label: "ICD-10-PCS concepts" },
      { id: "guidelines", label: "Coding guidelines" },
      { id: "compliance", label: "Compliance & CDI" }
    ]),
    officialSourceNote: "Mapped to AHIMA / inpatient coding themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question AHIMA CCS-style Inpatient Coding readiness check (free 25-question version) with topic scoring.",
    examBody: "AHIMA / inpatient coding themes",
    questionSourceNote: "Original UniPrep2Go bank: 120 questions (30 per topic), reviewed and expanded 2026-10-14; each timed attempt draws 60.",
    searchAliases: ["CCS", "inpatient coding", "AHIMA CCS"],
  }),
  nicheReadinessConfig({
    slug: "medical-scribe-readiness-check",
    title: "Medical Scribe Readiness Check",
    shortTitle: "Medical Scribe",
    linkedDeckSlug: "medical-scribe-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    ankiDeckCardCount: 120,
    topics: fourNicheTopics([
      { id: "documentation", label: "Clinical documentation" },
      { id: "terminology", label: "Terminology" },
      { id: "workflow", label: "EHR workflow" },
      { id: "compliance", label: "Privacy & compliance" }
    ]),
    officialSourceNote:
      "Mapped to medical scribe documentation, terminology, EHR workflow, and HIPAA competencies. Independent UniPrep2Go readiness check — 60Q / 75 min / 70% from a 120 unique bank, not the AHDPG MSCE (~100Q / 75 min / 80%) and not an NHA CCMA or CMA clinical-assistant exam.",
    description: "60-question Medical Scribe readiness check (free 25-question version) with topic scoring.",
    examBody: "Employer / training-program scribe competencies (AHDPG MSCE, ACMSS-style paths)",
    questionSourceNote:
      "Original UniPrep Wave 3 medical-scribe bank (rewritten from CMA remap; expanded to 120 unique 2026-10-06).",
    lastUpdated: "2026-10-06",
    searchAliases: ["medical scribe", "scribe certification"],
  }),
  nicheReadinessConfig({
    slug: "nremt-aemt-readiness-check",
    title: "NREMT AEMT Readiness Check",
    shortTitle: "NREMT AEMT",
    linkedDeckSlug: "nremt-aemt-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "airway", label: "Airway, respiration & ventilation" },
      { id: "pharm", label: "AEMT pharmacology" },
      { id: "medical", label: "Medical, cardiology & OB" },
      { id: "trauma", label: "Trauma & EMS operations" }
    ]),
    officialSourceNote:
      "NREMT AEMT cognitive exam (public test plan, administered starting 2024-07-01): 135 items, 3 hours, 35 unscored pilots, linear, criterion-referenced pass with no published percent. Domains include airway, cardiology, trauma, medical/OB, EMS operations, and clinical judgment. This UniPrep2Go check is 60 questions / 75 minutes / 70% readiness target from a 120-item bank. Four topics collapse that outline; pharmacology is not its own NREMT domain. Not an official exam.",
    description:
      "60-question / 75-minute NREMT AEMT readiness check (free first 25) from a 120-item bank. Official exam: 135 questions in 3 hours, 35 unscored.",
    examBody: "NREMT",
    questionSourceNote:
      "Original UniPrep2Go AEMT bank, rewritten and expanded to 120 unique items on 2026-10-28. National scope only: supraglottic airway and AEMT medications, not paramedic intubation or arrest drips.",
    lastUpdated: "2026-10-28",
    searchAliases: ["AEMT", "NREMT AEMT", "advanced EMT"],
  }),
  nicheReadinessConfig({
    slug: "physical-therapy-aide-readiness-check",
    title: "Physical Therapy Aide Readiness Check",
    shortTitle: "Physical Therapy Aide",
    linkedDeckSlug: "physical-therapy-aide-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "modalities", label: "Modalities assist" },
      { id: "safety", label: "Safety & transfers" },
      { id: "anatomy", label: "Basic anatomy" },
      { id: "ethics", label: "Ethics & scope" }
    ]),
    officialSourceNote:
      "There is no single national PT aide exam — hiring and competency are employer- and state-specific. Aides work under a PT or PTA and do not independently evaluate, progress a plan, or deliver skilled modalities. This check is a 60-question / 75-minute knowledge diagnostic (free 25-question version) — not the NPTE and not a PTA exam. Independent UniPrep2Go practice.",
    description:
      "60-question / 75-minute Physical Therapy Aide readiness check (free 25-question version) with topic scoring — aide scope only, not NPTE/PTA.",
    lastUpdated: "2026-10-04",
    examBody: "Employer / state PT aide rules",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["PT aide", "physical therapy aide"],
  }),
  nicheReadinessConfig({
    slug: "aspt-phlebotomy-readiness-check",
    title: "ASPT Phlebotomy Readiness Check",
    shortTitle: "ASPT Phlebotomy",
    linkedDeckSlug: "aspt-phlebotomy-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "venipuncture", label: "Venipuncture" },
      { id: "tubes", label: "Order of draw & tubes" },
      { id: "safety", label: "Safety & infection" },
      { id: "processing", label: "Processing & QA" }
    ]),
    officialSourceNote:
      "ASPT (aspt.org, checked 2026-11-02) does not publish a question count or a passing score. Posted sittings are 2-hour in-person blocks and 3-hour online blocks; that is the calendar window, not an item count. A certification lapsed more than 3 years has to be retaken. ASPT is not NHA CPT and not ASCP PBT. This check is 60 questions / 75 minutes from a 120-item bank. The matching Anki deck is planned and is not a live download.",
    description:
      "60-question / 75-minute ASPT phlebotomy readiness check (free first 25) from a 120-item bank. ASPT does not publish an item count. Not NHA CPT and not ASCP PBT.",
    examBody: "ASPT",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions, 30 per topic. Each session is still 60 questions / 75 minutes and draws 15 from each topic.",
    lastUpdated: "2026-11-02",
    searchAliases: ["ASPT", "phlebotomy technician"],
  }),
  nicheReadinessConfig({
    slug: "abo-optician-readiness-check",
    title: "ABO Optician Readiness Check",
    shortTitle: "ABO Optician",
    linkedDeckSlug: "abo-optician-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "optics", label: "Basic optics" },
      { id: "lenses", label: "Lenses & materials" },
      { id: "fitting", label: "Fitting & adjustments" },
      { id: "instruments", label: "Instruments & regulations" }
    ]),
    officialSourceNote:
      "Independent diagnostic on ABO-NCLE National Opticianry Competency Exam (NOCE / ABO Basic) themes — optics, lenses, fitting, instruments/regs. Official NOCE is typically 125 MCQ / 2 hours (about 100 scored + pretest); pass is criterion-referenced (Modified Angoff) and ABO-NCLE does not publish a percent cut — verify the Basic Exam Handbook at abo-ncle.org. This UniPrep2Go check is 60 questions / 75 minutes / 70% readiness target, drawn from a 220-question bank. Spectacle NOCE only — not NCLE contact lenses and not optometry. Not ABO-NCLE exam material.",
    description:
      "60-question / 75-minute ABO Optician (NOCE) readiness check (free 25-question version) drawn from a 220-question bank — shorter than the official ~125Q / 2h form.",
    examBody: "ABO-NCLE (NOCE / ABO Basic)",
    questionSourceNote:
      "Original UniPrep2Go bank: 220 questions (optics 55, lenses 55, fitting 55, instruments 55). Each session is still 60 questions / 75 minutes and draws 15 from each topic.",
    searchAliases: ["ABO", "optician exam", "ABO-NCLE", "NOCE practice test"],
    lastUpdated: "2026-11-23",
  }),
  nicheReadinessConfig({
    slug: "acsm-cpt-readiness-check",
    title: "ACSM CPT Readiness Check",
    shortTitle: "ACSM CPT",
    linkedDeckSlug: "acsm-cpt-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "assessment", label: "Client assessment" },
      { id: "programming", label: "Exercise programming" },
      { id: "science", label: "Exercise science" },
      { id: "behavior", label: "Behavior & safety" },
    ]),
    officialSourceNote:
      "Mapped to ACSM-CPT themes (Domains I–IV). Official ACSM-CPT: 135 items (120 scored + 15 pretest), 150 minutes, scaled pass 550 on 200–800 — verify Candidate Handbook / FAQs at acsm.org. This UniPrep2Go check is a shorter 60-question / 75-minute diagnostic drawn from a 120-item bank (15 per topic each attempt), with a 70% readiness target. Independent UniPrep2Go prep — not ACSM exam material.",
    description:
      "60-question / 75-minute ACSM CPT readiness check (free 25-question version) with topic scoring, drawn from a 120-item bank — shorter than the official 135-item / 150-minute exam.",
    examBody: "ACSM",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality, content-reviewed 2026-10-12).",
    searchAliases: ["ACSM CPT", "ACSM personal trainer"],
    lastUpdated: "2026-10-18",
  }),
  nicheReadinessConfig({
    slug: "nsca-cpt-readiness-check",
    title: "NSCA-CPT Readiness Check",
    shortTitle: "NSCA-CPT",
    linkedDeckSlug: "nsca-cpt-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "assessment", label: "Assessment" },
      { id: "program-design", label: "Program design" },
      { id: "technique", label: "Exercise technique" },
      { id: "safety", label: "Safety & client consult" }
    ]),
    officialSourceNote:
      "Official NSCA-CPT is 155 questions (140 scored + 15 pretest) in 3 hours with a scaled pass of 70, including 25–35 video/image items. This check is a 60-question / 75-minute text diagnostic (free 25-question version) drawn from a 120-item bank — not CSCS (two papers) and not NASM/ACE/ACSM CPT. Independent UniPrep2Go practice — not NSCA exam material.",
    description:
      "60-question / 75-minute NSCA-CPT readiness check (free 25-question version) drawn from a 120-item bank — shorter than the official 155-question / 3-hour sitting, and text only.",
    lastUpdated: "2026-11-12",
    examBody: "NSCA",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions, 30 per topic. Each session is still 60 questions / 75 minutes and draws 15 from each topic.",
    searchAliases: ["NSCA-CPT", "NSCA personal trainer"],
  }),
  nicheReadinessConfig({
    slug: "precision-nutrition-l1-readiness-check",
    title: "Precision Nutrition L1 Readiness Check",
    shortTitle: "Precision Nutrition L1",
    linkedDeckSlug: "precision-nutrition-l1-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "coaching", label: "Client coaching" },
      { id: "nutrition-sci", label: "Nutrition science" },
      { id: "habits", label: "Habit change" },
      { id: "scopes", label: "Scope & ethics" }
    ]),
    officialSourceNote:
      "Precision Nutrition Level 1 is a coaching certification (behavior change + nutrition fundamentals), not an RDN credential and not a CPT exam. PN does not publish a single ETS-style national Q-count/clock comparable to this page. This check is a 60-question / 75-minute coaching diagnostic (free 25-question version). Independent UniPrep2Go practice — not Precision Nutrition material.",
    description:
      "60-question / 75-minute Precision Nutrition L1 readiness check (free 25-question version) with topic scoring — coaching scope, not RDN or CPT.",
    lastUpdated: "2026-10-04",
    examBody: "Precision Nutrition",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Precision Nutrition", "PN Level 1"],
  }),
  nicheReadinessConfig({
    slug: "cscs-nsca-readiness-check",
    title: "NSCA CSCS Readiness Check",
    shortTitle: "NSCA CSCS",
    linkedDeckSlug: "cscs-nsca-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "exercise-sci", label: "Exercise science" },
      { id: "nutrition", label: "Nutrition" },
      { id: "program-design", label: "Program design" },
      { id: "organization", label: "Organization & admin" }
    ]),
    officialSourceNote:
      "Independent UniPrep2Go diagnostic on NSCA CSCS themes. Official CSCS is two separately scored papers — Scientific Foundations (80 scored + 15 non-scored / 1.5h; exercise science 48, sport psychology 20, nutrition 12) and Practical/Applied (110 scored + 15 non-scored / 2.5h; program design 44, exercise technique 28, program implementation 22, organization 16, including 30–40 video/image items). Scaled pass is 70 or higher on each section, and a scaled 70 is not 70 percent correct (verify nsca.com). This 60-question / 75-minute check is drawn from a 250-question bank, is shorter than either paper, and has no video items. The four topics are drawn equally, not at the official domain weights. CSCS is not NASM/ACE/ACSM CPT and not NSCA-CPT. Not official NSCA exam material.",
    description:
      "60-question / 75-minute NSCA CSCS check (free first 25) from a 250-question bank. Official exam is two papers; this one is shorter and has no video.",
    lastUpdated: "2026-11-25",
    examBody: "NSCA",
    questionSourceNote:
      "Original UniPrep2Go bank: 250 questions (exercise science 63, nutrition 62, program design 63, organization 62). Each session is still 60 questions / 75 minutes and draws 15 from each topic. Expanded 2026-11-25.",
    searchAliases: ["CSCS", "NSCA CSCS", "strength coach"],
  }),
  nicheReadinessConfig({
    slug: "nail-technician-state-readiness-check",
    title: "Nail Technician Readiness Check",
    shortTitle: "Nail Technician",
    linkedDeckSlug: "nail-technician-state-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "infection", label: "Infection control" },
      { id: "nail-anatomy", label: "Nail anatomy" },
      { id: "services", label: "Manicure/pedicure services" },
      { id: "chemistry", label: "Products & chemistry" }
    ]),
    officialSourceNote:
      "Official NIC National Nail Technology Theory is 110 items (100 scored) / 90 minutes; practical is separate; pass is set by the state (often scaled 75). This check is a shorter 60-question / 75-minute theory diagnostic (free 25-question version) — not NIC Cosmetology Theory and not Barber Theory. Independent UniPrep2Go practice — not NIC or a state board exam.",
    description:
      "60-question / 75-minute Nail Technician theory readiness check (free 25-question version) with topic scoring — shorter than official NIC 110-item / 90-minute theory.",
    lastUpdated: "2026-10-04",
    examBody: "State cosmetology boards",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["nail tech exam", "manicurist license"],
  }),
  nicheReadinessConfig({
    slug: "barber-state-readiness-check",
    title: "Barber Readiness Check",
    shortTitle: "Barber",
    linkedDeckSlug: "barber-state-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "infection", label: "Infection control" },
      { id: "cutting", label: "Cutting & shaving" },
      { id: "chemistry", label: "Chemical services" },
      { id: "laws", label: "State laws & safety" }
    ]),
    officialSourceNote:
      "Official NIC National Barber Styling Theory (2026 CIB) is 110 items (100 scored + 10 unscored pretest) / 90 minutes; the practical exam is separate and passing scores are set by the state (often scaled 75). This check is a 60-question / 75-minute theory diagnostic drawn from a 120-item bank (free 25-question version) — not NIC Cosmetology Theory and not a skills sitting. Independent UniPrep2Go practice — not NIC or state-board material.",
    description:
      "60-question / 75-minute Barber theory readiness check drawn from a 120-item bank (free 25-question version) with topic scoring — not the NIC practical.",
    lastUpdated: "2026-10-21",
    examBody: "State barber boards",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["barber exam", "barber license"],
  }),
  nicheReadinessConfig({
    slug: "aswb-bachelors-readiness-check",
    title: "ASWB Bachelors Readiness Check",
    shortTitle: "ASWB Bachelors",
    linkedDeckSlug: "aswb-bachelors-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "hgb", label: "Human development" },
      { id: "assessment", label: "Assessment" },
      { id: "intervention", label: "Intervention" },
      { id: "ethics", label: "Ethics & law" }
    ]),
    officialSourceNote:
      "Official ASWB Bachelors from 3 August 2026 is 122 questions (110 scored + 12 pretest) in 4 hours on three content areas; pass is form-equated (generally about 66–78 of 110 scored). This check is a shorter 60-question / 75-minute generalist diagnostic (free 25-question version) — not Masters, not Clinical/LCSW. Independent UniPrep2Go practice — not ASWB material.",
    description:
      "60-question / 75-minute ASWB Bachelors readiness check (free 25-question version) with topic scoring — shorter than the official 122-question / 4-hour sitting.",
    lastUpdated: "2026-10-04",
    examBody: "ASWB",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["ASWB Bachelors", "LSW exam"],
  }),
  nicheReadinessConfig({
    slug: "aswb-clinical-readiness-check",
    title: "ASWB Clinical Readiness Check",
    shortTitle: "ASWB Clinical",
    linkedDeckSlug: "aswb-clinical-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "assessment", label: "Clinical assessment" },
      { id: "diagnosis", label: "Diagnosis concepts" },
      { id: "psychotherapy", label: "Psychotherapy" },
      { id: "ethics", label: "Ethics & law" }
    ]),
    officialSourceNote:
      "Official ASWB Clinical from 3 August 2026 is 122 questions (110 scored + 12 pretest) in 4 hours on three content areas; pass is form-equated (generally about 66–78 of 110 scored). This check is a shorter 60-question / 75-minute LCSW-level diagnostic (free 25-question version; assessment, diagnosis concepts, psychotherapy, ethics) — not Bachelors/LSW. Independent UniPrep2Go practice — not ASWB material.",
    description:
      "60-question / 75-minute ASWB Clinical readiness check (free 25-question version) with topic scoring — shorter than the official 122-question / 4-hour sitting.",
    lastUpdated: "2026-10-04",
    examBody: "ASWB",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["ASWB Clinical", "LCSW exam"],
  }),
  nicheReadinessConfig({
    slug: "shrm-cp-readiness-check",
    title: "SHRM-CP Readiness Check",
    shortTitle: "SHRM-CP",
    linkedDeckSlug: "shrm-cp-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "people", label: "People" },
      { id: "organization", label: "Organization" },
      { id: "workplace", label: "Workplace" },
      { id: "strategy", label: "Behavioral competencies" }
    ]),
    officialSourceNote: "Mapped to SHRM themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question SHRM-CP readiness check (free 25-question version) with topic scoring.",
    examBody: "SHRM",
    questionSourceNote: "Original UniPrep2Go bank: 120 questions (30 per topic), reviewed and expanded 2026-10-14; each timed attempt draws 60.",
    searchAliases: ["SHRM-CP", "SHRM certified professional"],
  }),
  nicheReadinessConfig({
    slug: "phr-hrci-readiness-check",
    title: "PHR Readiness Check",
    shortTitle: "PHR",
    linkedDeckSlug: "phr-hrci-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "talent", label: "Talent management" },
      { id: "employee-rel", label: "Employee relations" },
      { id: "comp-ben", label: "Compensation & benefits" },
      { id: "compliance", label: "Compliance & risk" }
    ]),
    officialSourceNote:
      "Official HRCI PHR is 90 scored + 25 pretest questions in 2 hours (plus 30 minutes administration) with a scaled pass of 500 (100–700). This check is a shorter 60-question / 75-minute operational-HR diagnostic (free 25-question version) — not SPHR and not SHRM-CP. Independent UniPrep2Go practice — not HRCI material.",
    description:
      "60-question / 75-minute PHR readiness check (free 25-question version) with topic scoring — shorter than the official 115-question / 2-hour sitting.",
    lastUpdated: "2026-10-04",
    examBody: "HRCI",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["PHR", "HRCI PHR"],
  }),
  nicheReadinessConfig({
    slug: "capm-readiness-check",
    title: "CAPM Readiness Check",
    shortTitle: "CAPM",
    linkedDeckSlug: "capm-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "framework", label: "Project fundamentals" },
      { id: "process", label: "Business analysis" },
      { id: "predictive", label: "Predictive methods" },
      { id: "agile", label: "Agile frameworks" }
    ]),
    officialSourceNote:
      "PMI CAPM Exam Content Outline (2023, still linked from pmi.org): 150 questions (135 scored + 15 pretest), 3 hours, one 10-minute break after question 75, no published pass percent. Domains: fundamentals 36%, predictive 17%, agile 20%, business analysis 27%. This UniPrep2Go check is 60 four-option questions / 75 minutes / 70% readiness target from a 120-item bank, in four equal topics, not those weights. The official exam also uses drag-and-drop, hotspot, and comic or animation items. Not PMI material.",
    description:
      "60-question / 75-minute CAPM readiness check (free first 25) from a 120-item bank. Official exam: 150 questions in 3 hours (135 scored + 15 pretest).",
    examBody: "PMI",
    questionSourceNote:
      "Original UniPrep2Go CAPM bank, rewritten to the 2023 exam content outline and expanded to 120 unique items on 2026-10-28.",
    lastUpdated: "2026-10-28",
    searchAliases: ["CAPM", "PMI CAPM"],
  }),
  nicheReadinessConfig({
    slug: "six-sigma-green-belt-readiness-check",
    title: "Six Sigma Green Belt Readiness Check",
    shortTitle: "Six Sigma Green Belt",
    linkedDeckSlug: "six-sigma-green-belt-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "dmaic", label: "DMAIC" },
      { id: "measure", label: "Measure & MSA" },
      { id: "analyze", label: "Analyze" },
      { id: "improve-control", label: "Improve & control" }
    ]),
    officialSourceNote:
      "ASQ CSSGB computer exam (asq.org/cert/six-sigma-green-belt, checked 2026-11-02): 110 questions (100 scored + 10 unscored), exam time 4 hours 18 minutes, open book, scaled pass 550 out of 750. The paper form is 100 questions in 4 hours. IASSC Certified Lean Six Sigma Green Belt (iassc.org/six-sigma-certification/green-belt-certification/, checked 2026-11-02): 100 questions, 3 hours, closed book, 70% to pass; some forms add up to 10 non-graded questions. ASQ asks for 3 years of experience. IASSC lists no prerequisite. This check is 60 four-option questions / 75 minutes / 70% readiness, drawn from a 120-item bank, 15 from each of four equal topics. It is not either official sitting. Not ASQ or IASSC material.",
    description:
      "60-question / 75-minute Six Sigma Green Belt readiness check (free first 25) from a 120-item bank. ASQ CSSGB computer exam is 110 questions (100 scored) in 4 hours 18 minutes, open book. IASSC Green Belt is 100 questions in 3 hours, closed book, 70%.",
    examBody: "ASQ and IASSC (separate exams)",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions, 30 per topic. Each session is still 60 questions / 75 minutes and draws 15 from each topic — DMAIC, Measure and MSA, Analyze, and Improve and control.",
    lastUpdated: "2026-11-02",
    searchAliases: ["Six Sigma Green Belt", "CSSGB", "IASSC Green Belt"],
  }),
  nicheReadinessConfig({
    slug: "enrolled-agent-readiness-check",
    title: "IRS Enrolled Agent Readiness Check",
    shortTitle: "IRS Enrolled Agent",
    linkedDeckSlug: "enrolled-agent-anki-deck",
    durationMinutes: 120,
    questionCount: 120,
    topics: fourNicheTopics(
      [
        { id: "individuals", label: "Individuals" },
        { id: "businesses", label: "Businesses" },
        { id: "representation", label: "Representation" },
        { id: "practices", label: "Practices & procedures" },
      ],
      70,
      30,
    ),
    officialSourceNote:
      "IRS SEE (irs.gov and Pub 5279, checked 2026-11-02): three separate parts. Each part is 100 multiple-choice questions, 85 scored and 15 unscored, 3.5 hours, scaled pass 500 on 200–800. PSI has delivered it since March 1, 2026. Fee $317 per part. This cycle's domestic window is July 1, 2026 through February 28, 2027. This check is one 120-question / 120-minute diagnostic drawn from a 240-item bank, 30 from each topic. It is not one SEE part and it is not scaled to 500.",
    description:
      "120-question / 120-minute IRS Enrolled Agent readiness check (free first 25) drawn from a 240-item bank. Not one SEE part.",
    examBody: "IRS",
    questionSourceNote:
      "Original UniPrep2Go bank: 240 questions, 60 per topic. Each session is still 120 questions / 120 minutes and draws 30 from each topic.",
    lastUpdated: "2026-11-02",
    searchAliases: ["enrolled agent", "EA exam", "SEE"],
  }),
  nicheReadinessConfig({
    slug: "series-65-readiness-check",
    title: "Series 65 Readiness Check",
    shortTitle: "Series 65",
    linkedDeckSlug: "series-65-anki-deck",
    durationMinutes: 120,
    questionCount: 120,
    topics: fourNicheTopics(
      [
        { id: "economics", label: "Economics & analysis" },
        { id: "products", label: "Investment products" },
        { id: "client", label: "Client recommendations" },
        { id: "ethics", label: "Laws & ethics" },
      ],
      70,
      30,
    ),
    officialSourceNote:
      "Independent diagnostic on NASAA Uniform Investment Adviser Law (Series 65) themes. Official Series 65 (FINRA delivery): 130 scored + 10 pretest questions, 180 minutes, pass at 92/130 scored — not a 70% percentage cut. This check is 120 questions / 120 minutes / 70% readiness target, drawn from a 240-item bank. Not NASAA/FINRA exam material.",
    description:
      "120-question / 120-minute Series 65 readiness check (free first 25) drawn from a 240-item bank.",
    examBody: "NASAA / FINRA delivery",
    questionSourceNote:
      "Original UniPrep2Go bank: 240 questions, 60 per topic. Each session is still 120 questions / 120 minutes and draws 30 from each topic.",
    lastUpdated: "2026-11-19",
    searchAliases: ["Series 65", "investment adviser exam"],
  }),
  nicheReadinessConfig({
    slug: "series-66-readiness-check",
    title: "Series 66 Readiness Check",
    shortTitle: "Series 66",
    linkedDeckSlug: "series-66-anki-deck",
    durationMinutes: 75,
    questionCount: 60,
    topics: fourNicheTopics(
      [
        { id: "products", label: "Investment products" },
        { id: "recommendations", label: "Recommendations" },
        { id: "state-law", label: "State law & economics" },
        { id: "ethics", label: "Ethics & supervision" },
      ],
      70,
      15,
    ),
    officialSourceNote:
      "NASAA Series 66, delivered by FINRA: 100 scored questions plus 10 unscored, 150 minutes, pass at 73 of the 100 scored. It is not a 70% cut. A valid SIE and Series 7 are co-requisites at registration. This UniPrep2Go check is 60 questions / 75 minutes from a 120-item bank, with a 70% readiness target that is ours. Not NASAA or FINRA material. The $25 Exam Pass includes the Series 66 Anki deck.",
    description:
      "60-question / 75-minute Series 66 check (free first 25) from a 120-item bank. Official exam: 110 questions, 150 minutes, pass 73 of 100.",
    lastUpdated: "2026-10-29",
    examBody: "NASAA / FINRA delivery",
    questionSourceNote: "Original UniPrep2Go local bank. Thin items rewritten 2026-10-29. Session is 60 from 120.",
    searchAliases: ["Series 66", "65+63 combo"],
  }),
  nicheReadinessConfig({
    slug: "series-6-readiness-check",
    title: "Series 6 Readiness Check",
    shortTitle: "Series 6",
    linkedDeckSlug: "series-6-anki-deck",
    durationMinutes: 120,
    questionCount: 120,
    topics: fourNicheTopics(
      [
        { id: "products", label: "Investment company products" },
        { id: "retirement", label: "Retirement & insurance" },
        { id: "suitability", label: "Suitability" },
        { id: "regulations", label: "Regulations" },
      ],
      70,
      30,
    ),
    officialSourceNote:
      "FINRA Series 6 (Investment Company and Variable Contracts Products): 50 scored questions plus 5 unscored pretest items, 1 hour 30 minutes, passing score 70 on an equated scale, not a raw percent. Fee on the FINRA page is $100. The SIE is a corequisite. This UniPrep2Go check is 120 questions / 120 minutes, drawn from a 240-item bank, with a 70% readiness target that is ours. Not Series 7. Not FINRA exam material.",
    description:
      "120-question / 120-minute Series 6 readiness check (free 25-question version) drawn from a 240-item bank. Official exam: 55 questions, 90 minutes, passing score 70.",
    lastUpdated: "2026-11-13",
    examBody: "FINRA",
    questionSourceNote:
      "Original UniPrep2Go bank: 240 questions, 60 per topic. Each session is still 120 questions / 120 minutes and draws 30 from each topic.",
    searchAliases: ["Series 6", "investment company products"],
  }),
  nicheReadinessConfig({
    slug: "praxis-core-readiness-check",
    title: "Praxis Core Readiness Check",
    shortTitle: "Praxis Core",
    linkedDeckSlug: "praxis-core-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "reading", label: "Reading" },
      { id: "writing", label: "Writing" },
      { id: "math", label: "Mathematics" },
      { id: "test-strat", label: "Academic skills strategy" }
    ]),
    officialSourceNote:
      "Official Praxis Core is three separate ETS tests: Reading 5713 (56 selected-response / 85 minutes), Writing 5723 (40 selected-response + 2 essays / 100 minutes), and Math 5733 (56 selected-response / 90 minutes). Passing scores are set by states. This check is a combined 60-question / 75-minute selected-response diagnostic (free 25-question version) — not three sittings and not constructed-response essays. Independent UniPrep2Go practice — not ETS material.",
    description:
      "60-question / 75-minute Praxis Core readiness check (free 25-question version) with topic scoring — combined diagnostic, not the three official Core sittings.",
    lastUpdated: "2026-10-04",
    examBody: "ETS",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["Praxis Core", "Praxis I"],
  }),
  nicheReadinessConfig({
    slug: "parapro-readiness-check",
    title: "ParaPro Readiness Check",
    shortTitle: "ParaPro",
    linkedDeckSlug: "parapro-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "reading", label: "Reading skills" },
      { id: "writing", label: "Writing skills" },
      { id: "math", label: "Math skills" },
      { id: "application", label: "Classroom application" }
    ]),
    officialSourceNote:
      "Official ETS ParaPro (1755): 90 selected-response questions in 150 minutes, about 30 each in reading, writing, and mathematics. About two-thirds of each subject test skills and about one-third apply them in class. Some items may be unscored. States and districts set the cut; there is no national percent. This UniPrep2Go check is 60 questions / 75 minutes drawn from a 220-question bank (reading 55, writing 55, math 55, classroom application 55). Independent practice, not ETS material.",
    description:
      "60-question / 75-minute ParaPro readiness check (free 25-question version) drawn from a 220-question bank. Official ETS form is 90 questions / 150 minutes.",
    examBody: "ETS",
    questionSourceNote:
      "Original UniPrep2Go bank: 220 questions (reading 55, writing 55, math 55, classroom application 55). Each session is still 60 questions / 75 minutes and draws 15 from each topic.",
    lastUpdated: "2026-11-25",
    searchAliases: ["ParaPro", "paraprofessional exam"],
  }),
  nicheReadinessConfig({
    slug: "unarmed-security-officer-readiness-check",
    title: "Unarmed Security Officer Readiness Check",
    shortTitle: "Unarmed Security Officer",
    linkedDeckSlug: "unarmed-security-officer-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "law", label: "Law & liability" },
      { id: "patrol", label: "Patrol & observation" },
      { id: "emergency", label: "Emergencies" },
      { id: "ethics", label: "Ethics & report writing" }
    ]),
    officialSourceNote:
      "There is no single national unarmed-guard exam — states set hours, written tests, and cards. This check is a 60-question / 75-minute unarmed knowledge diagnostic (free 25-question version). Firearm qualification and armed cards are separate. Independent UniPrep2Go practice — not a state board exam.",
    description:
      "60-question / 75-minute Unarmed Security Officer readiness check (free 25-question version) with topic scoring — unarmed only, not an armed/firearms card.",
    lastUpdated: "2026-10-04",
    examBody: "State security licensing boards",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["security officer exam", "unarmed guard card"],
  }),
  nicheReadinessConfig({
    slug: "alcohol-server-readiness-check",
    title: "Alcohol Server Readiness Check",
    shortTitle: "Alcohol Server",
    linkedDeckSlug: "alcohol-server-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "laws", label: "Alcohol laws" },
      { id: "intoxication", label: "Intoxication signs" },
      { id: "id-check", label: "ID checking" },
      { id: "intervention", label: "Intervention" }
    ]),
    officialSourceNote: "Mapped to State alcohol server / TIPS-style programs themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Alcohol Server readiness check (free 25-question version) with topic scoring.",
    examBody: "State alcohol server / TIPS-style programs",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["alcohol server", "TIPS", "Responsible Beverage"],
  }),
  nicheReadinessConfig({
    slug: "notary-public-readiness-check",
    title: "Notary Public Readiness Check",
    shortTitle: "Notary Public",
    linkedDeckSlug: "notary-public-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "duties", label: "Notarial duties" },
      { id: "id-journals", label: "ID & journals" },
      { id: "certificates", label: "Certificates" },
      { id: "misconduct", label: "Misconduct & liability" }
    ]),
    officialSourceNote: "Mapped to State notary commissioning offices themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question Notary Public readiness check (free 25-question version) with topic scoring.",
    examBody: "State notary commissioning offices",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["notary exam", "notary public"],
  }),
  nicheReadinessConfig({
    slug: "forklift-operator-readiness-check",
    title: "Forklift Operator Readiness Check",
    shortTitle: "Forklift Operator",
    linkedDeckSlug: "forklift-operator-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "stability", label: "Stability triangle" },
      { id: "inspection", label: "Inspection" },
      { id: "operation", label: "Safe operation" },
      { id: "pedestrians", label: "Pedestrians & loads" }
    ]),
    officialSourceNote:
      "OSHA 29 CFR 1910.178 covers powered industrial trucks. There is no national scored exam and no official pass percent. This UniPrep2Go check is 60 questions / 75 minutes from a 120-item bank. Employer certification is separate. Not OSHA material. The Anki deck is planned, not a live download.",
    description:
      "60-question / 75-minute forklift check (free first 25) from a 120-item bank. OSHA 1910.178 has no national scored exam.",
    lastUpdated: "2026-10-29",
    examBody: "OSHA 29 CFR 1910.178",
    questionSourceNote: "Original UniPrep2Go local bank. Expanded 2026-10-29.",
    searchAliases: ["forklift certification", "PIT operator"],
  }),
  nicheReadinessConfig({
    slug: "osha-10-general-readiness-check",
    title: "OSHA 10 General Industry Readiness Check",
    shortTitle: "OSHA 10 General Industry",
    linkedDeckSlug: "osha-10-general-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "intro", label: "Intro to OSHA" },
      { id: "walking", label: "Walking-working surfaces" },
      { id: "hazcom", label: "Hazard communication" },
      { id: "ppe-electrical", label: "PPE & electrical" }
    ]),
    officialSourceNote: "Mapped to OSHA Outreach / general industry themes themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question OSHA 10 General Industry readiness check (free 25-question version) with topic scoring.",
    examBody: "OSHA Outreach / general industry themes",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["OSHA 10", "OSHA 10 general industry"],
  }),
  nicheReadinessConfig({
    slug: "nate-core-readiness-check",
    title: "NATE Core Readiness Check",
    shortTitle: "NATE Core",
    linkedDeckSlug: "nate-core-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "safety", label: "Safety" },
      { id: "tools", label: "Tools & math" },
      { id: "electrical", label: "Electrical basics" },
      { id: "soft-skills", label: "Soft skills & ethics" }
    ]),
    officialSourceNote: "Mapped to NATE themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question NATE Core readiness check (free 25-question version) with topic scoring.",
    examBody: "NATE",
    lastUpdated: "2026-10-04",
    questionSourceNote: "Original UniPrep2Go local bank rewritten 2026-10-04 (Wave-template pass).",
    searchAliases: ["NATE Core", "HVAC NATE"],
  }),
  nicheReadinessConfig({
    slug: "servsafe-food-handler-readiness-check",
    title: "ServSafe Food Handler Readiness Check",
    shortTitle: "ServSafe Food Handler",
    linkedDeckSlug: "servsafe-food-handler-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 75,
    lastUpdated: "2026-10-02",
    topics: fourNicheTopics([
      { id: "contamination", label: "Contamination" },
      { id: "hygiene", label: "Personal hygiene" },
      { id: "time-temp", label: "Time & temperature" },
      { id: "cleaning", label: "Cleaning & allergens" }
    ], 75),
    officialSourceNote: "Mapped to National Restaurant Association themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question ServSafe Food Handler readiness check (free 25-question version) with topic scoring.",
    examBody: "National Restaurant Association",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["ServSafe Food Handler", "food handler card"],
  }),
  nicheReadinessConfig({
    slug: "first-aid-cpr-readiness-check",
    title: "First Aid / CPR Cognitive Readiness Check",
    shortTitle: "First Aid / CPR Cognitive",
    linkedDeckSlug: "first-aid-cpr-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "cpr", label: "CPR & AED" },
      { id: "bleeding", label: "Bleeding & shock" },
      { id: "medical", label: "Medical emergencies" },
      { id: "injury", label: "Injury & environment" }
    ]),
    officialSourceNote:
      "Lay first aid and CPR themes from the AHA 2025 adult basic life support guidance and Red Cross-style first aid. There is no single national written exam. When an American Red Cross First Aid/CPR/AED instructor gives the optional written exam, the December 2021 instructor manual says it runs 15 to 56 questions depending on the course and 80% to pass, and the certificate still requires the skills test. This UniPrep2Go check is 60 questions / 75 minutes / 70% drawn from a 120-question bank. The 70% mark is ours. It is not an AHA BLS Provider exam and it does not issue a skills card.",
    description:
      "60-question / 75-minute First Aid / CPR cognitive check (free 25-question version) drawn from a 120-question bank. Not a skills card.",
    examBody: "AHA 2025 lay rescuer / Red Cross-style first aid",
    questionSourceNote:
      "120 questions (CPR & AED 30, bleeding & shock 30, medical emergencies 30, injury & environment 30). Each session is still 60 questions / 75 minutes and draws 15 from each topic. Rewritten 2026-11-23.",
    lastUpdated: "2026-11-23",
    searchAliases: ["first aid practice test", "CPR first aid"],
  }),
  nicheReadinessConfig({
    slug: "mortgage-loan-originator-readiness-check",
    title: "SAFE MLO Readiness Check",
    shortTitle: "SAFE MLO",
    linkedDeckSlug: "mortgage-loan-originator-anki-deck",
    durationMinutes: 120,
    questionCount: 120,
    topics: fourNicheTopics(
      [
        { id: "origination", label: "Origination process" },
        { id: "products", label: "Mortgage products" },
        { id: "fed-law", label: "Federal law" },
        { id: "ethics", label: "Ethics & Uniform State Content" },
      ],
      70,
      30,
    ),
    officialSourceNote:
      "Independent diagnostic on NMLS SAFE MLO National Test with Uniform State Test content (origination, products, federal law, ethics/USC). Official national test: 120 items (115 scored + 5 pretest) / 190 minutes / 75% pass (SAFE Act floor) — verify the NMLS MLO Testing Handbook. This UniPrep2Go mock is 120 questions / 120 minutes / 70% readiness target (shorter clock, diagnostic cut — not the official 75%/190m form). Not NMLS exam material.",
    description:
      "120-question SAFE MLO readiness check (free 25-question version) with topic scoring — same item count as national, shorter than official 190 minutes.",
    examBody: "NMLS / SAFE MLO",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["SAFE MLO", "NMLS exam", "mortgage loan originator", "NMLS practice test"],
    lastUpdated: "2026-10-07",
  }),
  nicheReadinessConfig({
    slug: "wastewater-operator-1-readiness-check",
    title: "Wastewater Operator Level 1 Readiness Check",
    shortTitle: "Wastewater Operator Level 1",
    linkedDeckSlug: "wastewater-operator-1-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "process", label: "Treatment processes" },
      { id: "safety", label: "Safety & confined space" },
      { id: "labs", label: "Labs & sampling" },
      { id: "regs", label: "Regs & reporting" }
    ]),
    officialSourceNote:
      "States that use a WPI (formerly ABC) Class I wastewater exam typically give 100 scored multiple-choice questions in 3 hours, with a 70% cut where the state adopts it, and up to 10 unscored pretest items. Confirm the form with the state board. This UniPrep2Go check is 60 questions / 75 minutes from a 120-item bank. Not a state exam.",
    description:
      "60-question / 75-minute wastewater Level 1 check (free first 25) from a 120-item bank. WPI Class I is often 100 scored items in 3 hours.",
    examBody: "State wastewater operator boards",
    lastUpdated: "2026-10-29",
    questionSourceNote: "Original UniPrep2Go local bank expanded 2026-10-29.",
    searchAliases: ["wastewater operator", "WW operator exam"],
  }),
  nicheReadinessConfig({
    slug: "real-estate-appraiser-readiness-check",
    title: "Real Estate Appraiser Readiness Check",
    shortTitle: "Real Estate Appraiser",
    linkedDeckSlug: "real-estate-appraiser-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "uspaps", label: "USPAP concepts" },
      { id: "approaches", label: "Valuation approaches" },
      { id: "math", label: "Appraisal math" },
      { id: "ethics", label: "Ethics & reporting" }
    ]),
    officialSourceNote:
      "Independent diagnostic on AQB National Uniform Licensing Examination themes (USPAP ethics, valuation approaches, math, reporting). Official AQB national exam is commonly cited as ~125 questions with a scaled pass near 75 — confirm current AQB / state board outline. This UniPrep2Go check is 60 questions / 75 minutes from a 120-item bank, with a 70% readiness target that is ours. The live Anki deck is still 60 cards. Not AQB exam material.",
    description:
      "60-question / 75-minute appraiser check (free first 25) from a 120-item bank. Confirm the AQB length with the state board.",
    lastUpdated: "2026-10-29",
    examBody: "AQB / state appraiser boards",
    questionSourceNote: "Original UniPrep2Go local bank. Expanded 2026-10-29.",
    searchAliases: ["appraiser exam", "AQB national"],
  }),
  nicheReadinessConfig({
    slug: "funeral-service-arts-readiness-check",
    title: "Funeral Service Arts Readiness Check",
    shortTitle: "Funeral Service Arts",
    linkedDeckSlug: "funeral-service-arts-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "mortuary", label: "Cemetery, cremation & disposition" },
      { id: "law", label: "Legal & regulatory" },
      { id: "psychology", label: "Funeral service counseling" },
      { id: "business", label: "Arranging & merchandising" }
    ]),
    officialSourceNote:
      "NBE Arts (The Conference 2026 Candidate Handbook): 170 multiple-choice questions in 170 minutes, 150 scored and 20 pretest. Pass is a scaled score of 75, not a percent. Arts domains are arranging, marketing, counseling, legal, and cemetery/cremation. Embalming and restorative art are the Sciences section. This check is 60 questions / 75 minutes from a 120-item bank in four equal topics, not those weights. Not Conference material.",
    description:
      "60-question / 75-minute NBE Arts check (free first 25) from a 120-item bank. Official Arts: 170 questions, 170 minutes, 150 scored.",
    lastUpdated: "2026-10-29",
    examBody: "The Conference (NBE)",
    questionSourceNote: "Original UniPrep2Go local bank rewritten and expanded 2026-10-29. Arts only, not Sciences.",
    searchAliases: ["NBE Arts", "funeral director exam"],
  }),
  nicheReadinessConfig({
    slug: "nabcep-associate-readiness-check",
    title: "NABCEP Associate Readiness Check",
    shortTitle: "NABCEP Associate",
    linkedDeckSlug: "nabcep-associate-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "pv-basics", label: "PV system basics" },
      { id: "safety", label: "Electrical safety" },
      { id: "design", label: "System components" },
      { id: "codes", label: "Codes & applications" }
    ]),
    officialSourceNote: "Mapped to NABCEP themes. Independent UniPrep2Go readiness check — not an official exam.",
    description: "60-question NABCEP Associate readiness check (free 25-question version) with topic scoring.",
    examBody: "NABCEP",
    questionSourceNote: "Original UniPrep2Go local bank (Wave 3 quality).",
    searchAliases: ["NABCEP Associate", "PV Associate"],
  }),
  nicheReadinessConfig({
    slug: "veterinary-assistant-readiness-check",
    title: "Veterinary Assistant Readiness Check",
    shortTitle: "Veterinary Assistant",
    linkedDeckSlug: "veterinary-assistant-anki-deck",
    durationMinutes: 75,
    questionCount: NICHE_SESSION_QUESTIONS,
    topics: fourNicheTopics([
      { id: "restraint", label: "Animal restraint" },
      { id: "nursing", label: "Nursing assist" },
      { id: "hospital", label: "Hospital procedures" },
      { id: "safety", label: "Safety & zoonosis" }
    ]),
    officialSourceNote:
      "NAVTA Approved Veterinary Assistant (AVA) exam via VetMedTeam is typically 100 multiple-choice questions / 150 minutes / 75% pass / $100 per attempt — for graduates of a NAVTA-approved VA program only. This UniPrep check is a shorter 60Q / 75 min diagnostic. Independent — not NAVTA/VetMedTeam material. Not the VTNE (veterinary technician).",
    description:
      "A 60-question / 75-minute veterinary assistant readiness check (free 25-question version) with topic scoring across restraint, nursing assist, hospital procedures, and safety/zoonosis — for AVA-style prep. Official AVA is typically 100Q / 150 min / 75%; not VTNE.",
    examBody: "NAVTA / employer VA competencies",
    questionSourceNote:
      "220 original clinic-scenario questions (60 drawn per attempt, 15 per area: restraint, nursing assist, hospital procedures, and safety and zoonosis — 55 items in each area), with a specific note on every wrong option. Reviewed against low-stress handling (AAFP/ISFM, Fear Free), standard VA nursing and lab practice, and OSHA hazard-communication and zoonosis precautions. Expanded 2026-11-26.",
    lastUpdated: "2026-11-26",
    searchAliases: ["veterinary assistant", "AVA"],
  }),
];

export const wave3MockSlugs = wave3MockExamConfigs.map((c) => c.slug);


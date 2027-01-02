import { finalizeMockExamConfigs } from "./taxonomy";
import { isPausedMockSlug } from "./paused-mocks";
import type { MockExamConfig, MockExamConfigDraft } from "./types";
import { wave1MockExamConfigs } from "./wave1-configs";
import { wave2MockExamConfigs } from "./wave2-configs";
import { citizenshipMockExamConfigs } from "./citizenship-configs";
import { wave3MockExamConfigs } from "./wave3-configs";
import { wave4MockExamConfigs } from "./wave4-configs";
import { gulfMockExamConfigs } from "./gulf-configs";

const financeDisclaimer = (examBody: string) =>
  `This is an independent readiness diagnostic. It is not official ${examBody} exam material and does not guarantee an exam result.`;

const servSafeDisclaimer =
  "This is an independent readiness diagnostic. It is not official ServSafe or National Restaurant Association exam material and does not guarantee an exam result.";

const ptcbDisclaimer =
  "This is an independent readiness diagnostic. It is not official PTCB, PTCE, NHA, FDA, or DEA exam material and does not guarantee certification.";

const gmatDisclaimer =
  "This is an independent readiness diagnostic. It is not official GMAC GMAT exam material and does not predict your official GMAT score.";

const satDisclaimer =
  "This is an independent readiness diagnostic. It is not official College Board SAT exam material and does not predict your official Digital SAT score.";

const pmpDisclaimer =
  "This is an independent readiness diagnostic. It is not official PMI PMP exam material and does not award the Project Management Professional credential.";

const greDisclaimer =
  "This is an independent readiness diagnostic. It is not official ETS GRE exam material and does not predict your official GRE scores.";

const epa608Disclaimer =
  "This is an independent readiness diagnostic. It is not official U.S. EPA Section 608 exam material and does not certify you to handle refrigerants.";

const bmsDisclaimer =
  "This is an independent readiness diagnostic. It is not official Tridium, BACnet International, ASHRAE, or manufacturer certification material and does not award any vendor credential.";

const usgbcDisclaimer =
  "This is an independent readiness diagnostic. It is not official USGBC or GBCI exam material and does not award LEED credentials.";

const wellDisclaimer =
  "This is an independent readiness diagnostic. It is not official IWBI or GBCI WELL AP exam material and does not award the WELL Accredited Professional credential.";

const aeeDisclaimer =
  "This is an independent readiness diagnostic. It is not official AEE CEM exam material and does not certify you as a Certified Energy Manager.";

const ashraeDisclaimer =
  "This is an independent readiness diagnostic. It is not official ASHRAE certification exam material and does not award ASHRAE credentials (BCxP, BEMP, BEAP, CHD, HBDP, HFDP, OPMP).";

const cdcpDisclaimer =
  "This is an independent readiness diagnostic. It is not official EXIN or EPI CDCP exam material and does not award the Certified Data Centre Professional credential.";

const neboshDisclaimer =
  "This is an independent readiness diagnostic. It is not official NEBOSH assessment material and does not award NEBOSH qualifications (IGC, NGC, or other certificates).";

const cfpsDisclaimer =
  "This is an independent readiness diagnostic. It is not official NFPA CFPS exam material and does not award the Certified Fire Protection Specialist credential.";

const ricsDisclaimer =
  "This is an independent readiness diagnostic. It is not official RICS APC assessment material and does not award MRICS chartered membership.";

const citizenshipDisclaimer =
  "This is an independent civics practice tool. It is not official USCIS test material and does not guarantee naturalization interview results.";

const mockExamConfigDrafts: MockExamConfigDraft[] = [
  {
    slug: "sie-full-mock",
    title: "FINRA SIE Full Mock Exam",
    shortTitle: "SIE Full Mock",
    linkedDeckSlug: "sie-exam-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 105,
    questionCount: 75,
    passRule: {
      type: "score_threshold",
      passPercent: 70,
      borderlinePercent: 68,
      verdictLabels: {
        pass: "PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "capital-markets",
        label: "Knowledge of Capital Markets",
        questionCount: 12,
        weightPercent: 16,
        targetPercent: 70,
      },
      {
        id: "products-risks",
        label: "Understanding Products and Their Risks",
        questionCount: 33,
        weightPercent: 44,
        targetPercent: 70,
      },
      {
        id: "trading-accounts",
        label: "Understanding Trading, Customer Accounts, and Prohibited Activities",
        questionCount: 23,
        weightPercent: 31,
        targetPercent: 70,
      },
      {
        id: "regulatory-framework",
        label: "Overview of the Regulatory Framework",
        questionCount: 7,
        weightPercent: 9,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Official SIE: 80 items (75 scored + 5 unscored pretest), 105 minutes, passing score 70 on FINRA's equated scale. This 75-question diagnostic mirrors the scored portion with a UniPrep2Go readiness target of 70%. Each attempt draws 75 questions in FINRA's section mix (12 / 33 / 23 / 7) from a 337-question original bank, so Exam Pass retakes see new questions.",
    disclaimer: financeDisclaimer("FINRA"),
    description:
      "A timed 75-question SIE diagnostic drawn from a 337-question bank, with topic-weighted scoring, full question review, and a readiness verdict aligned to the official outline.",
    examBody: "FINRA",
    lastUpdated: "2026-11-19",
  },
  {
    slug: "sie-quick-diagnostic",
    title: "FINRA SIE Quick Diagnostic",
    shortTitle: "SIE Quick Diagnostic",
    linkedDeckSlug: "sie-exam-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 35,
    questionCount: 25,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 68,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "capital-markets",
        label: "Knowledge of Capital Markets",
        questionCount: 4,
        weightPercent: 16,
        targetPercent: 70,
      },
      {
        id: "products-risks",
        label: "Understanding Products and Their Risks",
        questionCount: 11,
        weightPercent: 44,
        targetPercent: 70,
      },
      {
        id: "trading-accounts",
        label: "Understanding Trading, Customer Accounts, and Prohibited Activities",
        questionCount: 8,
        weightPercent: 32,
        targetPercent: 70,
      },
      {
        id: "regulatory-framework",
        label: "Overview of the Regulatory Framework",
        questionCount: 2,
        weightPercent: 8,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Topic-weighted 25-question diagnostic sampled from the same 250-question FINRA SIE outline bank as the full 75-question mock. Not a full-length exam simulation.",
    disclaimer: financeDisclaimer("FINRA"),
    description:
      "A free 25-question SIE diagnostic (about 35 minutes) with topic-weighted scoring and a pass/no-pass readiness verdict — same 250-question outline bank as the full mock, built for candidates who want a fast gap check first.",
    examBody: "FINRA",
    lastUpdated: "2026-11-14",
    questionSourceNote:
      "Stratified sample from the UniPrep2Go SIE full-mock bank (same FINRA outline domains).",
  },
  {
    slug: "cfa-level-1-readiness-check",
    title: "CFA Level 1 Readiness Check",
    shortTitle: "CFA L1 Readiness",
    linkedDeckSlug: "cfa-level-1-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 90,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "ethics", label: "Ethical and Professional Standards", questionCount: 7, weightPercent: 12, targetPercent: 70 },
      { id: "quant", label: "Quantitative Methods", questionCount: 8, weightPercent: 13, targetPercent: 70 },
      { id: "economics", label: "Economics", questionCount: 5, weightPercent: 8, targetPercent: 70 },
      { id: "fra", label: "Financial Statement Analysis", questionCount: 7, weightPercent: 12, targetPercent: 70 },
      { id: "corp-finance", label: "Corporate Finance", questionCount: 4, weightPercent: 7, targetPercent: 70 },
      { id: "equity", label: "Equities", questionCount: 7, weightPercent: 12, targetPercent: 70 },
      { id: "fixed-income", label: "Fixed Income", questionCount: 7, weightPercent: 12, targetPercent: 70 },
      { id: "derivatives", label: "Derivatives and Risk Management", questionCount: 4, weightPercent: 6, targetPercent: 70 },
      { id: "alternatives", label: "Alternative Investments", questionCount: 5, weightPercent: 9, targetPercent: 70 },
      { id: "portfolio", label: "Portfolio Construction", questionCount: 6, weightPercent: 9, targetPercent: 70 },
    ],
    officialSourceNote:
      "Each attempt draws 60 questions on the 2027 CFA Level I topic weights read on cfainstitute.org on 23 November 2026: Ethical and Professional Standards 7 (10–15%), Quantitative Methods 8 (11–14%), Economics 5 (6–9%), Financial Statement Analysis 7 (11–14%), Corporate Finance 4 (6–9%), Equities 7 (11–14%), Fixed Income 7 (11–14%), Derivatives and Risk Management 4 (6–9%), Alternative Investments 5 (6–9%), Portfolio Construction 6 (8–12%). The 300-item bank is distributed across those ten topics (Ethics 50, Quantitative Methods 25, Economics 25, Financial Statement Analysis 35, Corporate Finance 20, Equities 35, Fixed Income 35, Derivatives and Risk Management 20, Alternative Investments 25, and Portfolio Construction 30), so retakes are not the same 60 stems shuffled. Official exam: 180 three-option multiple-choice questions in two 135-minute sessions (4.5 hours); CFA Institute sets the minimum passing score (MPS) after each administration and does not publish a fixed percentage. Our items use four options at the same 90-second pace. UniPrep2Go readiness target: 70%. Not a full CFA Institute mock exam.",
    disclaimer: financeDisclaimer("CFA Institute"),
    description:
      "A 60-question CFA Level 1 readiness diagnostic (free 25-question start) with weighted topic scoring, answer review, and a study plan for weak topics.",
    examBody: "CFA Institute",
    lastUpdated: "2026-11-23",
  },
  {
    slug: "cfa-level-2-readiness-check",
    title: "CFA Level 2 Readiness Check",
    shortTitle: "CFA L2 Readiness",
    linkedDeckSlug: "cfa-level-2-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 120,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "ethics", label: "Ethical and Professional Standards", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "quant", label: "Quantitative Methods", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "economics", label: "Economics", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "fra", label: "Financial Statement Analysis", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "corp-finance", label: "Corporate Issuers", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "equity", label: "Equity Valuation", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "fixed-income", label: "Fixed Income", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "derivatives", label: "Derivatives", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "alternatives", label: "Alternative Investments", questionCount: 6, weightPercent: 10, targetPercent: 70 },
      { id: "portfolio", label: "Portfolio Management", questionCount: 6, weightPercent: 10, targetPercent: 70 },
    ],
    officialSourceNote:
      "Readiness check with six mini-vignette questions in each of the ten 2026 CFA Level II topics (2 minutes per question), drawn from a 300-question bank so retakes see new cases. Official exam: 88 item-set questions in 22 vignettes across two 132-minute sessions (4h24 total); topic weights run 5-15%; CFA Institute sets the minimum passing score (MPS) after each administration. UniPrep2Go readiness target: 70%. Not a full CFA Institute mock exam.",
    disclaimer: financeDisclaimer("CFA Institute"),
    description:
      "A 60-question, 120-minute CFA Level 2 readiness diagnostic: short case vignettes with calculations and judgment calls, scored per topic across all ten curriculum areas. Independent prep — not CFA Institute material.",
    examBody: "CFA Institute",
    lastUpdated: "2026-11-19",
  },
  {
    slug: "us-citizenship-readiness-check",
    title: "U.S. Citizenship Civics Readiness Check",
    shortTitle: "U.S. Citizenship Readiness",
    linkedDeckSlug: "us-citizenship-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 30,
    questionCount: 30,
    passRule: {
      type: "readiness_check",
      passPercent: 80,
      borderlinePercent: 70,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "government", label: "American Government & Civics", questionCount: 10, weightPercent: 34, targetPercent: 80 },
      { id: "history", label: "American History", questionCount: 10, weightPercent: 33, targetPercent: 80 },
      { id: "geography", label: "Geography, Symbols & Holidays", questionCount: 10, weightPercent: 33, targetPercent: 80 },
    ],
    officialSourceNote:
      "Independent MCQ diagnostic on USCIS civics themes. Official naturalization civics is an oral interview: the 2025 test (N-400 filed on or after Oct 20, 2025) asks up to 20 of 128 questions, pass at 12; earlier filers take the 2008 test (up to 10 of 100, pass at 6). This page is 30 timed MCQs / 30 minutes / 80% — not the oral USCIS interview format.",
    disclaimer: citizenshipDisclaimer,
    description:
      "A 30-question U.S. citizenship civics readiness check covering government, history, and geography — pairs with the Exam Pass $25 (lifetime) U.S. Citizenship Anki deck. Independent prep — not USCIS material.",
    examBody: "USCIS",
    lastUpdated: "2026-11-22",
    questionSourceNote:
      "Original UniPrep2Go bank: the 128 official 2025 USCIS civics questions as MCQs, rewritten 2026-11-22. Each timed attempt draws 30. The Anki deck remains the 128-card official list.",
  },
  {
    slug: "frm-part-1-readiness-check",
    title: "FRM Part 1 Readiness Check",
    shortTitle: "FRM Part 1 Readiness",
    linkedDeckSlug: "frm-part-1-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 120,
    questionCount: 50,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "foundations", label: "Foundations of Risk Management", weightPercent: 20, questionCount: 10, targetPercent: 70 },
      { id: "quant-analysis", label: "Quantitative Analysis", weightPercent: 20, questionCount: 10, targetPercent: 70 },
      { id: "financial-markets", label: "Financial Markets and Products", weightPercent: 30, questionCount: 15, targetPercent: 70 },
      { id: "valuation-models", label: "Valuation and Risk Models", weightPercent: 30, questionCount: 15, targetPercent: 70 },
    ],
    officialSourceNote:
      "Readiness check aligned to 2026 FRM Part 1 topic weights. Official exam: 100 multiple-choice questions, 4 hours; GARP does not publish a fixed passing score and sets the cutoff each cycle. UniPrep2Go readiness target: 70%. Not official GARP exam material.",
    questionSourceNote:
      "Original UniPrep2Go questions for the FRM Part 1 readiness check: a 300-item bank across the four Part 1 areas, mostly calculation and scenario questions with a teaching note on every wrong answer. Most were written for the mock; the rest are converted from worked examples in the 444-card FRM Part 1 Anki deck. Each attempt draws 50 in the topic mix, so retakes see new questions.",
    disclaimer: financeDisclaimer("GARP"),
    description:
      "FRM Part 1 readiness diagnostic. The free start is 25 questions. The full check is 50 questions drawn from a 300-question bank, with weighted topic scoring, answer review, and a study plan for weak topics.",
    examBody: "GARP",
    lastUpdated: "2026-11-19",
  },
  {
    slug: "series-7-readiness-check",
    title: "Series 7 Readiness Check",
    shortTitle: "Series 7 Readiness",
    linkedDeckSlug: "series-7-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 90,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 72,
      borderlinePercent: 68,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "s7-f1", label: "Seeks Business for the Broker-Dealer", questionCount: 4, weightPercent: 7, targetPercent: 72 },
      { id: "s7-f2", label: "Opens Accounts After Evaluating Customer Profiles", questionCount: 6, weightPercent: 9, targetPercent: 72 },
      { id: "s7-f3", label: "Provides Investment Information and Recommendations", questionCount: 42, weightPercent: 73, targetPercent: 72 },
      { id: "s7-f4", label: "Obtains and Verifies Customer Instructions", questionCount: 8, weightPercent: 11, targetPercent: 72 },
    ],
    officialSourceNote:
      "Each attempt draws 60 questions weighted like FINRA's Series 7 outline (4 Seeks Business / 6 Opens Accounts / 42 Investment Recommendations / 8 Customer Instructions) from a 250-question bank of original scenario and calculation items, so Exam Pass retakes see new questions. Every wrong answer has a teaching note. Official Series 7 Top-Off: 130 questions (125 scored + 5 unscored pretest), 3 hours 45 minutes, passing score 72 on FINRA's equated scale, FINRA fee $395. UniPrep2Go readiness target: 72%. Not a full official FINRA practice exam.",
    disclaimer: financeDisclaimer("FINRA"),
    description:
      "A 60-question Series 7 readiness diagnostic (free 25-question version) drawn from a 250-question bank: options, muni, margin, tax and Reg BI scenarios weighted by FINRA job function, with answer review and a study plan for weak topics.",
    examBody: "FINRA",
    lastUpdated: "2026-11-19",
  },
  {
    slug: "series-63-readiness-check",
    title: "Series 63 Readiness Check",
    shortTitle: "Series 63 Readiness",
    linkedDeckSlug: "series-63-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 75,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 72,
      borderlinePercent: 68,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "s63-agent", label: "Agent Registration and Qualification", weightPercent: 13, targetPercent: 72, questionCount: 8 },
      { id: "s63-bd", label: "Broker-Dealer State Registration", weightPercent: 12, targetPercent: 72, questionCount: 7 },
      { id: "s63-ethics", label: "Ethical Practices and Fiduciary Duties", weightPercent: 25, targetPercent: 72, questionCount: 15 },
      { id: "s63-comm", label: "Communications, Records, and Sales Practices", weightPercent: 20, targetPercent: 72, questionCount: 12 },
      { id: "s63-remedies", label: "Enforcement, Remedies, and Penalties", weightPercent: 11, targetPercent: 72, questionCount: 7 },
      { id: "s63-securities", label: "Securities and Exemptions", weightPercent: 9, targetPercent: 72, questionCount: 5 },
      { id: "s63-ia", label: "Investment Advisers", weightPercent: 5, targetPercent: 72, questionCount: 3 },
      { id: "s63-iar", label: "Investment Adviser Representatives", weightPercent: 5, targetPercent: 72, questionCount: 3 },
    ],
    officialSourceNote:
      "Each 60-question session is drawn from a bank of 250 original scenario questions. The session keeps NASAA's scored Series 63 mix (15 ethics, 12 communications, 8 agents, 7 broker-dealers, 7 remedies, 5 securities, 3 investment advisers, 3 IARs), so retakes see new questions; every wrong answer has a teaching note. Official exam: 65 questions (60 scored + 5 unscored pretest) in 75 minutes; pass = 43 of 60 scored (72%). Not official NASAA exam material.",
    disclaimer: financeDisclaimer("NASAA"),
    description:
      "A 60-question Series 63 readiness diagnostic (free 25-question version) on the Uniform Securities Act: registration, ethics, communications and remedies scenarios in NASAA's scored mix, with full answer review.",
    examBody: "NASAA",
    lastUpdated: "2026-11-19",
  },
  {
    slug: "california-real-estate-readiness-check",
    title: "California Real Estate Exam Readiness Check",
    shortTitle: "CA Real Estate Readiness",
    linkedDeckSlug: "california-real-estate-exam-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 90,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 66,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "ca-practice", label: "Real Estate Practice and Disclosures", questionCount: 15, weightPercent: 25, targetPercent: 70 },
      { id: "ca-agency", label: "Agency and Fiduciary Duties", questionCount: 10, weightPercent: 17, targetPercent: 70 },
      { id: "ca-ownership", label: "Ownership, Land Use, and Property Rights", questionCount: 9, weightPercent: 15, targetPercent: 70 },
      { id: "ca-valuation", label: "Valuation and Market Analysis", questionCount: 8, weightPercent: 14, targetPercent: 70 },
      { id: "ca-contracts", label: "Contracts", questionCount: 7, weightPercent: 12, targetPercent: 70 },
      { id: "ca-financing", label: "Financing", questionCount: 6, weightPercent: 9, targetPercent: 70 },
      { id: "ca-transfer", label: "Transfer of Property", questionCount: 5, weightPercent: 8, targetPercent: 70 },
    ],
    officialSourceNote:
      "California DRE salesperson exam (dre.ca.gov/Examinees/TakingExam.html and RE 425 Rev. 6/25, checked 2026-11-03): 150 multiple-choice questions, 3 hours, 70% to pass. RE 425 weights are about 15% ownership, 17% agency, 14% valuation, 9% financing, 8% transfer, 25% practice, and 12% contracts. This check is 60 questions / 90 minutes from a 120-item bank. The 70% line is our readiness target. Not a DRE exam.",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions. Each session is still 60 questions / 90 minutes and draws 15 practice, 10 agency, 9 ownership, 8 valuation, 7 contracts, 6 financing, and 5 transfer.",
    disclaimer: financeDisclaimer("California DRE"),
    description:
      "A 60-question / 90-minute California salesperson readiness check (free first 25) from a 120-item bank. The DRE exam is 150 questions, 3 hours, and 70%.",
    examBody: "California DRE",
    lastUpdated: "2026-11-03",
  },
  {
    slug: "life-and-health-insurance-readiness-check",
    title: "Life & Health Insurance Exam Readiness Check",
    shortTitle: "Life & Health Readiness",
    linkedDeckSlug: "life-and-health-insurance-exam-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 90,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 66,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "ins-health", label: "Health Insurance", weightPercent: 21, questionCount: 13, targetPercent: 70 },
      { id: "ins-life-basics", label: "Life Insurance Basics", weightPercent: 18, questionCount: 11, targetPercent: 70 },
      { id: "ins-provisions", label: "Policy Provisions and Riders", weightPercent: 18, questionCount: 11, targetPercent: 70 },
      { id: "ins-general", label: "General Insurance Concepts", weightPercent: 12, questionCount: 7, targetPercent: 70 },
      { id: "ins-annuities", label: "Annuities", weightPercent: 11, questionCount: 6, targetPercent: 70 },
      { id: "ins-tax-regulation", label: "Taxation and Regulation", weightPercent: 11, questionCount: 7, targetPercent: 70 },
      { id: "ins-disability-ltc", label: "Disability and Long-Term Care", weightPercent: 9, questionCount: 5, targetPercent: 70 },
    ],
    officialSourceNote:
      "Each attempt draws 60 questions in this topic mix from a bank of 250 original items, so retakes see new questions. Life & Health licensing exams are set by each state, and length varies; check your state's candidate handbook for its outline, length and pass score.",
    disclaimer: financeDisclaimer("state insurance regulator"),
    description:
      "A timed 60-question Life & Health insurance licensing readiness diagnostic drawn from a 250-item original bank: health plans, life policies, provisions and riders, annuities, taxation, regulation, disability and long-term care.",
    examBody: "State insurance licensing authorities",
    lastUpdated: "2026-11-14",
  },
  {
    slug: "property-casualty-insurance-readiness-check",
    title: "Property & Casualty Insurance Exam Readiness Check",
    shortTitle: "P&C Readiness",
    linkedDeckSlug: "property-casualty-insurance-exam-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 90,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 66,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      { id: "pc-dwelling-homeowners", label: "Dwelling and Homeowners Policies", weightPercent: 22, questionCount: 13, targetPercent: 70 },
      { id: "pc-casualty", label: "Casualty and Liability", weightPercent: 18, questionCount: 11, targetPercent: 70 },
      { id: "pc-auto", label: "Personal and Commercial Auto", weightPercent: 15, questionCount: 9, targetPercent: 70 },
      { id: "pc-property-basics", label: "Property Insurance Basics", weightPercent: 13, questionCount: 8, targetPercent: 70 },
      { id: "pc-commercial-property", label: "Commercial Property", weightPercent: 13, questionCount: 8, targetPercent: 70 },
      { id: "pc-general", label: "General Insurance Concepts", weightPercent: 12, questionCount: 7, targetPercent: 70 },
      { id: "pc-policy-regulation", label: "Policy Conditions and Regulation", weightPercent: 7, questionCount: 4, targetPercent: 70 },
    ],
    officialSourceNote:
      "Each attempt draws 60 questions in this topic mix from a bank of 250 original items, so retakes see new questions. Property & Casualty licensing exams are set by each state, and length varies; check your state's candidate handbook for its outline, length and pass score.",
    disclaimer: financeDisclaimer("state insurance regulator"),
    description:
      "A timed 60-question Property & Casualty insurance licensing readiness diagnostic drawn from a 250-item original bank: dwelling and homeowners, casualty and liability, personal and commercial auto, property basics, commercial property, general concepts, and policy conditions.",
    examBody: "State insurance licensing authorities",
    lastUpdated: "2026-11-14",
  },
  {
    slug: "servsafe-manager-mock",
    title: "ServSafe Manager Mock Exam",
    shortTitle: "ServSafe Manager Mock",
    linkedDeckSlug: "servsafe-manager-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 120,
    questionCount: 90,
    passRule: {
      type: "score_threshold",
      passPercent: 75,
      borderlinePercent: 72,
      verdictLabels: {
        pass: "PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "foodborne-illness",
        label: "Foodborne Illness and Contamination",
        questionCount: 15,
        targetPercent: 75,
      },
      {
        id: "time-temperature",
        label: "Time and Temperature Control",
        questionCount: 15,
        targetPercent: 75,
      },
      {
        id: "personal-hygiene-contamination",
        label: "Personal Hygiene and Cross-Contamination",
        questionCount: 15,
        targetPercent: 75,
      },
      {
        id: "cleaning-storage",
        label: "Cleaning, Sanitizing, Receiving, and Storage",
        questionCount: 21,
        targetPercent: 75,
      },
      {
        id: "management-haccp",
        label: "HACCP and Manager Responsibilities",
        questionCount: 24,
        targetPercent: 75,
      },
    ],
    officialSourceNote:
      "Modeled on the ServSafe Manager exam: 90 questions (80 scored + 10 unscored pilot), 120 minutes. Official pass 70% (56/80 scored) per current ServSafe FAQ; our mock uses 75% as a UniPrep2Go readiness target (margin above the official standard). Each attempt draws 90 questions in the topic mix from a bank of 315 original items, so retakes see new questions.",
    disclaimer: servSafeDisclaimer,
    description:
      "A timed 90-question ServSafe Manager mock with topic-weighted scoring, full question review, and a pass/no-pass readiness verdict aligned to the official exam format.",
    examBody: "ServSafe / National Restaurant Association",
    lastUpdated: "2026-11-14",
  },
  {
    slug: "ptcb-pharmacy-technician-mock",
    title: "PTCB Pharmacy Technician Mock Exam",
    shortTitle: "PTCB / PTCE Mock",
    linkedDeckSlug: "ptcb-pharmacy-technician-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 110,
    questionCount: 90,
    passRule: {
      type: "score_threshold",
      passPercent: 70,
      borderlinePercent: 68,
      verdictLabels: {
        pass: "PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "medications",
        label: "Medications",
        questionCount: 32,
        weightPercent: 35,
        targetPercent: 70,
      },
      {
        id: "federal-requirements",
        label: "Federal Requirements",
        questionCount: 17,
        weightPercent: 19,
        targetPercent: 70,
      },
      {
        id: "patient-safety",
        label: "Patient Safety and Quality Assurance",
        questionCount: 21,
        weightPercent: 24,
        targetPercent: 70,
      },
      {
        id: "order-entry",
        label: "Order Entry and Processing",
        questionCount: 20,
        weightPercent: 22,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Modeled on the January 2026 PTCE outline: 90 questions (80 scored + 10 unscored pretest), 110 minutes, domain weights (Medications 35%, Federal Requirements 18.75%, Patient Safety 23.75%, Order Entry 22.5%). Official PTCE pass is a scaled 1,400 — this mock scores all 90 items at a 70% diagnostic threshold. Each attempt draws 90 questions in the outline's domain mix from a bank of 270, so retakes see new questions. Pearson VUE in-person (online PTCE suspended Dec 2025). Compounding/alligation are not standalone 2026 knowledge areas.",
    disclaimer: ptcbDisclaimer,
    description:
      "A timed 90-question PTCB / PTCE mock with 2026 domain-weighted scoring, full question review, and a pass/no-pass readiness verdict before you drill the linked Anki deck.",
    examBody: "PTCB / PTCE",
    lastUpdated: "2026-11-14",
  },
  {
    slug: "gmat-focus-readiness-check",
    title: "GMAT Focus Readiness Check",
    shortTitle: "GMAT Focus Readiness",
    linkedDeckSlug: "gmat-focus-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 90,
    questionCount: 45,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "quant",
        label: "Quantitative Reasoning",
        questionCount: 15,
        weightPercent: 33,
        targetPercent: 70,
      },
      {
        id: "verbal",
        label: "Verbal Reasoning",
        questionCount: 15,
        weightPercent: 34,
        targetPercent: 70,
      },
      {
        id: "data-insights",
        label: "Data Insights",
        questionCount: 15,
        weightPercent: 33,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Readiness check sampled across the three current GMAT sections (Quant 21, Verbal 23, Data Insights 20 on the official 64-question / 2h15 / 205–805 exam). SuperScore (best sections across attempts) has been live on Official Score Reports since 12 August 2026. Not a GMAC practice test and not adaptive.",
    disclaimer: gmatDisclaimer,
    description:
      "A 45-question GMAT readiness diagnostic (current 2026 exam: Quant, Verbal, Data Insights) with equal section scoring, pacing feedback, and full answer review. Independent prep — not GMAC material.",
    examBody: "GMAC",
    lastUpdated: "2026-10-04",
    questionSourceNote:
      "Original UniPrep2Go questions rewritten October 2026 for the current GMAT Exam (67 Quant + 67 Verbal + 66 Data Insights unique cards; 45-question timed session). No Sentence Correction, no Quant geometry, Data Sufficiency only in Data Insights.",
    ankiDeckCardCount: 200,
  },
  {
    slug: "sat-readiness-check",
    title: "Digital SAT Readiness Check",
    shortTitle: "SAT Readiness",
    linkedDeckSlug: "sat-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 70,
    questionCount: 49,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      // Official SAT reports two section scores (RW + Math); both must clear target for a pass.
      requireAllTopicsAtTarget: true,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "reading-and-writing",
        label: "Reading and Writing",
        questionCount: 27,
        weightPercent: 55,
        targetPercent: 70,
      },
      {
        id: "math",
        label: "Math",
        questionCount: 22,
        weightPercent: 45,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Modeled on the Digital SAT Suite: two scored sections — Reading and Writing (54 questions, 64 minutes) and Math (44 questions, 70 minutes) — combining to a 400–1600 total (200–800 each). This readiness check uses a 27+22 question sample with section-balanced scoring. Not a College Board practice test and not adaptive.",
    disclaimer: satDisclaimer,
    description:
      "A 49-question Digital SAT readiness diagnostic scored on the two official axes — Reading and Writing and Math — with pacing feedback and full answer review. Independent prep aligned to College Board section types.",
    examBody: "College Board",
    lastUpdated: "2026-10-04",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the Digital SAT readiness check (88 Reading and Writing + 72 Math unique cards in the live Anki bank; 49-question timed session). The matching Digital SAT Anki deck is a live Exam Pass $25 .apkg, not a waitlist product.",
    ankiDeckCardCount: 160,
  },
  {
    slug: "pmp-readiness-check",
    title: "PMP Readiness Check",
    shortTitle: "PMP Readiness",
    linkedDeckSlug: "pmp-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 70,
    questionCount: 51,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      // PMI reports domain performance; all three ECO domains must clear target for a pass.
      requireAllTopicsAtTarget: true,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "people",
        label: "People",
        questionCount: 17,
        weightPercent: 33,
        targetPercent: 70,
      },
      {
        id: "process",
        label: "Process",
        questionCount: 21,
        weightPercent: 41,
        targetPercent: 70,
      },
      {
        id: "business-environment",
        label: "Business Environment",
        questionCount: 13,
        weightPercent: 26,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Modeled on the PMI PMP Exam Content Outline (2026, live 9 July 2026): People 33%, Process 41%, Business Environment 26%. Official exam is 180 questions (170 scored + 10 pretest) in 240 minutes with two 10-minute breaks, ~40% predictive and ~60% agile/hybrid. No published percentage cut. This check is a 17+21+13 domain-weighted sample; all three domains must hit 70%. Not a PMI / Pearson VUE simulator.",
    disclaimer: pmpDisclaimer,
    description:
      "A 51-question PMP readiness diagnostic scored on the three official ECO domains — People, Process, and Business Environment — with pacing feedback and full answer review. Independent prep aligned to the 2026 PMI outline.",
    examBody: "PMI",
    lastUpdated: "2026-10-04",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the PMP readiness check (114 People + 142 Process + 90 Business Environment in the Anki bank, matching the 2026 ECO 33/41/26 weighting; 51-question timed session).",
    ankiDeckCardCount: 346,
  },
  {
    slug: "gre-readiness-check",
    title: "GRE General Readiness Check",
    shortTitle: "GRE Readiness",
    linkedDeckSlug: "gre-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 45,
    questionCount: 30,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      // Official GRE reports Verbal and Quant as separate 130–170 scores; both must clear target.
      requireAllTopicsAtTarget: true,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "verbal",
        label: "Verbal Reasoning",
        questionCount: 15,
        weightPercent: 50,
        targetPercent: 70,
      },
      {
        id: "quant",
        label: "Quantitative Reasoning",
        questionCount: 15,
        weightPercent: 50,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Modeled on the ETS GRE General Test: Verbal Reasoning and Quantitative Reasoning each report 130–170 (27 questions per measure across two section-level adaptive sections). Analytical Writing (0–6) is a separate essay measure and is not part of this MCQ readiness check. Sample session is 15+15. Not an ETS practice test and not adaptive.",
    disclaimer: greDisclaimer,
    description:
      "A 30-question GRE General readiness diagnostic scored on the two official MCQ axes — Verbal Reasoning and Quantitative Reasoning — with pacing feedback and full answer review. Independent prep aligned to ETS section types.",
    examBody: "ETS",
    lastUpdated: "2026-10-04",
    questionSourceNote:
      "Original UniPrep2Go questions rewritten 2026-10-04 for the GRE General readiness check (175 Verbal + 175 Quant in the Anki bank; 30-question timed session).",
    ankiDeckCardCount: 350,
  },
  {
    slug: "epa-608-readiness-check",
    title: "EPA Section 608 HVAC Certification Readiness Check",
    shortTitle: "EPA 608 Readiness",
    linkedDeckSlug: "hvac-epa-608-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 75,
    questionCount: 40,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "core",
        label: "Core (Clean Air Act, ozone, recovery, safety)",
        questionCount: 10,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "type-1",
        label: "Type I — Small Appliances",
        questionCount: 10,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "type-2",
        label: "Type II — High-Pressure Appliances",
        questionCount: 10,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "type-3",
        label: "Type III — Low-Pressure Appliances",
        questionCount: 10,
        weightPercent: 25,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Readiness check sampled across EPA Section 608 Core plus Types I–III (25 questions per official section; 18/25 minimum to pass each). Not an EPA-approved certifying exam.",
    disclaimer: epa608Disclaimer,
    description:
      "A 40-question EPA 608 readiness diagnostic for HVAC technicians with section scoring across Core, Type I, Type II, and Type III. Independent prep aligned to federal refrigerant certification topics.",
    examBody: "U.S. EPA",
    lastUpdated: "2026-06-02",
    questionSourceNote:
      "Original UniPrep2Go questions (200-item bank, 50 per EPA section) authored via OpenRouter with Gemini cross-validation; each session samples 10 per section.",
  },
  {
    slug: "bms-bas-readiness-check",
    title: "BMS / BAS Building Automation Readiness Check",
    shortTitle: "BMS / BAS Readiness",
    linkedDeckSlug: "bms-building-automation-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 75,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "bacnet-networking",
        label: "BACnet Protocol and Networking",
        questionCount: 15,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "hvac-control",
        label: "HVAC Control Sequences and Plant Logic",
        questionCount: 15,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "platform-ops",
        label: "Alarms, Trends, Schedules, and Operator Workflows",
        questionCount: 15,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "integration-commissioning",
        label: "Integration, Commissioning, and Troubleshooting",
        questionCount: 15,
        weightPercent: 25,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "No single U.S. federal BMS license exam exists. This 60-question / 75-minute / 70% diagnostic is drawn from a 120-item bank, 15 questions from each of four domains. Niagara 4 TCP is a multi-day vendor course with a practical assessment — not this MCQ. Independent prep — not Tridium, BACnet International, or BTL material.",
    disclaimer: bmsDisclaimer,
    description:
      "A 60-question building automation readiness diagnostic, drawn from a 120-item bank, for BMS technicians across BACnet, HVAC control logic, operator workflows, and commissioning. Independent prep — not vendor certification material.",
    examBody: "Building automation industry (BACnet / BAS)",
    lastUpdated: "2026-10-31",
    questionSourceNote:
      "Original UniPrep2Go bank: 120 questions, 30 per domain. Each session is still 60 questions / 75 minutes and draws 15 from each domain — BACnet networking, HVAC sequences, platform operations, and commissioning.",
  },
  {
    slug: "leed-green-associate-readiness-check",
    title: "LEED Green Associate Readiness Check",
    shortTitle: "LEED GA Readiness",
    linkedDeckSlug: "leed-green-associate-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 75,
    questionCount: 60,
    ankiDeckCardCount: 220,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "integrative-process",
        label: "LEED Process and Integrative Process",
        questionCount: 15,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "location-transportation",
        label: "Location and Transportation",
        questionCount: 6,
        weightPercent: 10,
        targetPercent: 70,
      },
      {
        id: "sites-water",
        label: "Sustainable Sites and Water Efficiency",
        questionCount: 13,
        weightPercent: 22,
        targetPercent: 70,
      },
      {
        id: "energy-atmosphere",
        label: "Energy and Atmosphere",
        questionCount: 11,
        weightPercent: 18,
        targetPercent: 70,
      },
      {
        id: "materials-ieq",
        label: "Materials, Resources, and Indoor Environmental Quality",
        questionCount: 15,
        weightPercent: 25,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Official GBCI LEED Green Associate exam (LEED v5 since 2026): 100 multiple-choice questions, 2 hours, scaled pass 170 on a 125–200 scale; 85 scored items across LEED Process (15), Integrative Process (6), Location and Transportation (9), Sustainable Sites (8), Water Efficiency (10), Energy and Atmosphere (15), Materials and Resources (11), and Indoor Environmental Quality (11). This UniPrep2Go check is a 60-question / 75-minute diagnostic drawn from a 220-item v5-aligned bank, weighted by that blueprint, with a 70% readiness target. Not USGBC or GBCI exam material.",
    disclaimer: usgbcDisclaimer,
    description:
      "A 60-question LEED Green Associate (v5) readiness diagnostic (free 25-question version) (75 minutes) drawn from a 220-item bank, weighted to the GBCI blueprint: LEED process, integrative process, location, sites, water, energy, materials, and IEQ. Independent prep, not USGBC material.",
    examBody: "USGBC / GBCI",
    lastUpdated: "2026-11-26",
    questionSourceNote:
      "Original UniPrep2Go 220-item bank written to the LEED v5 Green Associate test specifications (content-reviewed 2026-10-13, expanded 2026-11-16 and 2026-11-26). Topics: integrative process 55, location and transportation 22, sites and water 48, energy and atmosphere 40, materials and indoor environmental quality 55. Each session is still 60 questions / 75 minutes.",
  },
  {
    slug: "leed-ap-bd-c-readiness-check",
    title: "LEED AP BD+C Readiness Check",
    shortTitle: "LEED AP BD+C Readiness",
    linkedDeckSlug: "leed-ap-bd-c-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 75,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "process-location",
        label: "Integrative Process, Location, and Transportation",
        questionCount: 16,
        weightPercent: 26,
        targetPercent: 70,
      },
      {
        id: "sites-water",
        label: "Sustainable Sites and Water Efficiency",
        questionCount: 13,
        weightPercent: 22,
        targetPercent: 70,
      },
      {
        id: "energy-atmosphere",
        label: "Energy and Atmosphere",
        questionCount: 13,
        weightPercent: 22,
        targetPercent: 70,
      },
      {
        id: "materials-resources",
        label: "Materials and Resources",
        questionCount: 9,
        weightPercent: 15,
        targetPercent: 70,
      },
      {
        id: "indoor-environmental-quality",
        label: "Indoor Environmental Quality",
        questionCount: 9,
        weightPercent: 15,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Official GBCI LEED AP BD+C specialty exam: 100 multiple-choice questions, 2 hours, scaled pass 170; requires an active LEED Green Associate. USGBC says exams are now available for LEED v5. v5 blueprint: 85 scored items — LEED Process 7, Integrative Process 8, Location and Transportation 8, Sustainable Sites 9, Water Efficiency 9, Energy and Atmosphere 18, Materials and Resources 13, Indoor Environmental Quality 13. This UniPrep2Go check is a 60-question / 75-minute diagnostic drawn from a 120-item v5-aligned bank weighted by that blueprint, with a 70% readiness target.",
    disclaimer: usgbcDisclaimer,
    description:
      "A 60-question LEED AP BD+C (v5) readiness diagnostic (free 25-question version) (75 minutes) drawn from a 120-item bank weighted to the GBCI blueprint — integrative process and location, sites and water, energy, materials, and IEQ. Independent prep, not USGBC material.",
    examBody: "USGBC / GBCI",
    lastUpdated: "2026-10-13",
    questionSourceNote:
      "Original UniPrep2Go 120-item bank written to the LEED v5 AP BD+C test specifications (content-reviewed 2026-10-13); 60-question timed session.",
  },
  {
    slug: "leed-ap-om-readiness-check",
    title: "LEED AP O+M Readiness Check",
    shortTitle: "LEED AP O+M Readiness",
    linkedDeckSlug: "leed-ap-om-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 75,
    questionCount: 60,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "process-integrative",
        label: "LEED Process and Integrative Planning",
        questionCount: 14,
        weightPercent: 23,
        targetPercent: 70,
      },
      {
        id: "location-sites",
        label: "Location, Transportation, and Sustainable Sites",
        questionCount: 9,
        weightPercent: 15,
        targetPercent: 70,
      },
      {
        id: "water-efficiency",
        label: "Water Efficiency",
        questionCount: 6,
        weightPercent: 10,
        targetPercent: 70,
      },
      {
        id: "energy-atmosphere",
        label: "Energy and Atmosphere",
        questionCount: 15,
        weightPercent: 25,
        targetPercent: 70,
      },
      {
        id: "materials-ieq",
        label: "Materials, Resources, and Indoor Environmental Quality",
        questionCount: 16,
        weightPercent: 27,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Official GBCI LEED AP O+M specialty exam: 100 multiple-choice questions, 2 hours, scaled pass 170 on a 125–200 scale; requires an active LEED Green Associate. USGBC says exams are now available for LEED v5. v5 blueprint: 85 scored items — LEED Process 10, Integrative Process 10, Location and Transportation 8, Sustainable Sites 5, Water Efficiency 7, Energy and Atmosphere 21, Materials and Resources 7, Indoor Environmental Quality 17. This UniPrep2Go check is a 60-question / 75-minute diagnostic drawn from a 120-item v5-aligned bank weighted by that blueprint, with a 70% readiness target. Not USGBC or GBCI exam material.",
    disclaimer: usgbcDisclaimer,
    description:
      "A 60-question LEED AP O+M (v5) readiness diagnostic (free 25-question version) (75 minutes) drawn from a 120-item bank weighted to the GBCI blueprint — process and assessments, transportation and sites, water metering, energy and refrigerant performance, waste, and IEQ operations. Independent prep, not USGBC material.",
    examBody: "GBCI / USGBC",
    lastUpdated: "2026-10-13",
    questionSourceNote:
      "Original UniPrep2Go 120-item bank written to the LEED v5 AP O+M test specifications (content-reviewed 2026-10-13); 60-question timed session.",
    ankiDeckCardCount: 120,
  },
  {
    slug: "well-ap-readiness-check",
    title: "WELL Accredited Professional (WELL AP) Readiness Check",
    shortTitle: "WELL AP Readiness",
    linkedDeckSlug: "well-ap-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 100,
    questionCount: 50,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "air-water-nourishment",
        label: "Air, Water, and Nourishment",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "light-movement-thermal",
        label: "Light, Movement, and Thermal Comfort",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "sound-materials",
        label: "Sound and Materials",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "mind-community",
        label: "Mind and Community",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "well-certification-portfolio",
        label: "WELL Certification and Portfolio",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Official GBCI/IWBI WELL AP (verify candidate handbook): 115 MCQ (100 scored + 15 unscored), 2.5 hours, scaled pass 170 (125–200), closed book with embedded scenario + reference PDFs. Some third-party sites still cite outdated “100 questions / 2 hours / scale out of 300” — use IWBI sources. This UniPrep2Go check is a 50-question diagnostic, not a GBCI exam.",
    disclaimer: wellDisclaimer,
    description:
      "50-question WELL AP readiness check (free 25-question version) across WELL v2 concepts — air, water, nourishment, light, movement, materials, mind, community, and certification process. Independent prep, not IWBI material.",
    examBody: "IWBI / GBCI (International WELL Building Institute)",
    lastUpdated: "2026-11-19",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the WELL AP readiness check (250 cards across five WELL v2 concept groups; 50-question timed session). Distractor notes locally thickened August 2026.",
    ankiDeckCardCount: 250,
  },
  {
    slug: "cem-readiness-check",
    title: "Certified Energy Manager (CEM) Readiness Check",
    shortTitle: "CEM Readiness",
    linkedDeckSlug: "cem-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 50,
    questionCount: 50,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "policy-audits-economics",
        label: "Energy Policy, Audits, and Economics",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "electrical-lighting",
        label: "Electrical Systems, Motors, and Lighting",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "hvac-envelope-bas",
        label: "HVAC, Building Envelope, and BAS",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "industrial-boiler-renewables",
        label: "Industrial, Boiler/Steam, and Renewables",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "commissioning-espc",
        label: "Commissioning, ESPC, and M&V",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "This diagnostic is 50 questions in 50 minutes with a 70% UniPrep2Go readiness target — shorter than the official exam and not AEE’s paid 65-question / 2-hour self-evaluation. Official CEM exam: 130 questions (120 scored + 10 pretest), 4 hours, open book, scaled pass score 700 (0–1040 scale). Not AEE exam material.",
    disclaimer: aeeDisclaimer,
    description:
      "A 50-question / 50-minute CEM readiness diagnostic across five grouped AEE Body of Knowledge domains including audits, HVAC, electrical systems, renewables, and performance contracting. Independent prep, not AEE material.",
    examBody: "AEE (Association of Energy Engineers)",
    lastUpdated: "2026-10-06",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the CEM readiness check (250 cards across five Body of Knowledge groups; 50-question timed session).",
  },
  {
    slug: "ashrae-certifications-readiness-check",
    title: "ASHRAE Certifications Readiness Check",
    shortTitle: "ASHRAE Certifications Readiness",
    linkedDeckSlug: "ashrae-certifications-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 100,
    questionCount: 50,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "bemp-modeling",
        label: "Building Energy Modeling (BEMP)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "beap-assessment",
        label: "Building Energy Assessment (BEAP)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "bcxp-commissioning",
        label: "Building Commissioning (BCxP)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "chd-hbdp-design",
        label: "HVAC Design and High-Performance Design (CHD / HBDP / HFDP)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "opmp-operations",
        label: "Operations and Performance Management (OPMP)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Readiness check sampled across ASHRAE ANSI-accredited certification domains. Most ASHRAE exams: 115 items (100 scored + 15 pretest), 2.5 hours; BCxP: 130 items (120 scored); HFDP: 2 hours. Pass scores vary by credential (BEMP 69/100, BCxP 83/120, etc. — verify at ashrae.org). ASHRAE also sells its own 30-question practice exams for six credentials — our 50Q timed diagnostic is independent.",
    disclaimer: ashraeDisclaimer,
    scopeNote:
      "One general check across several ASHRAE credentials. Not a mock of any single exam: its weights and 70% target are ours.",
    description:
      "A 50-question ASHRAE certifications readiness diagnostic across BEMP, BEAP, BCxP, CHD/HBDP/HFDP, and OPMP knowledge areas. Independent prep, not ASHRAE exam material.",
    examBody: "ASHRAE",
    lastUpdated: "2026-07-24",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the ASHRAE certifications readiness check (250 cards across BEMP, BEAP, BCxP, CHD/HBDP, and OPMP; 50-question timed session).",
  },
  {
    slug: "cdcp-readiness-check",
    title: "Certified Data Centre Professional (CDCP) Readiness Check",
    shortTitle: "CDCP Readiness",
    linkedDeckSlug: "cdcp-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 60,
    questionCount: 40,
    ankiDeckCardCount: 250,
    passRule: {
      type: "readiness_check",
      passPercent: 68,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "site-standards-building",
        label: "Site, Standards, and Building",
        questionCount: 8,
        weightPercent: 20,
        targetPercent: 68,
      },
      {
        id: "power-emf-distribution",
        label: "Power Infrastructure and EMF",
        questionCount: 8,
        weightPercent: 20,
        targetPercent: 68,
      },
      {
        id: "cooling-water-thermal",
        label: "Cooling, Water, and Thermal Management",
        questionCount: 8,
        weightPercent: 20,
        targetPercent: 68,
      },
      {
        id: "fire-security-network",
        label: "Fire Protection, Security, and Network",
        questionCount: 8,
        weightPercent: 20,
        targetPercent: 68,
      },
      {
        id: "operations-management",
        label: "Data Centre Operations",
        questionCount: 8,
        weightPercent: 20,
        targetPercent: 68,
      },
    ],
    officialSourceNote:
      "Readiness check sized to the official EXIN EPI CDCP exam: 40 multiple-choice questions, 60 minutes, closed book, 68% pass mark (27/40). Facilities ~85%, Operations ~15%. Not EXIN or EPI exam material.",
    disclaimer: cdcpDisclaimer,
    description:
      "A 40-question CDCP readiness diagnostic across data centre facilities (power, cooling, fire, security) and operations, drawn from a 250-question bank shared with the CDCP Anki deck. Independent prep, not EXIN or EPI material.",
    examBody: "EXIN / EPI (Enterprise Products Integration)",
    lastUpdated: "2026-11-07",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the CDCP readiness check (250 cards across five data-centre domain groups; 40-question timed session).",
  },
  {
    slug: "nebosh-readiness-check",
    title: "NEBOSH International General Certificate Readiness Check",
    shortTitle: "NEBOSH IGC Readiness",
    linkedDeckSlug: "nebosh-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 100,
    questionCount: 50,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "hsm-systems-culture",
        label: "H&S Management Systems, Culture, and Monitoring",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "health-ergonomics",
        label: "Physical, Psychological, and Musculoskeletal Health",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "agents-workplace-hazards",
        label: "Chemical, Biological, and General Workplace Hazards",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "equipment-fire-electricity",
        label: "Work Equipment, Fire, and Electricity",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "gic2-risk-assessment",
        label: "Risk Assessment and Control (GIC2)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Independent MCQ knowledge diagnostic on NEBOSH IGC syllabus themes (GIC1 Elements 1–4 open book exam + GIC2 Elements 5–11 hazards and risk assessment practical). Official IGC (syllabus guide v2.2): GIC1 open-book scenario exam — 5 hours assessment time within a 24-hour window, 100 marks, 45% provisional pass; GIC2 practical — 4 hours, pass/refer. This UniPrep2Go mock is 50 MCQ / 100 minutes / 70% readiness — not the official assessment format. Not NEBOSH material.",
    disclaimer: neboshDisclaimer,
    description:
      "A 50-question NEBOSH IGC readiness diagnostic across management systems, workplace hazards, and risk assessment skills. Independent prep, not NEBOSH material.",
    examBody: "NEBOSH (National Examination Board in Occupational Safety and Health)",
    lastUpdated: "2026-11-19",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the NEBOSH IGC readiness check (250 cards across five syllabus groups; 50-question timed session).",
  },
  {
    slug: "cfps-readiness-check",
    title: "Certified Fire Protection Specialist (CFPS) Readiness Check",
    shortTitle: "CFPS Readiness",
    linkedDeckSlug: "cfps-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 80,
    questionCount: 80,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "fire-suppression",
        label: "Fire Suppression",
        questionCount: 10,
        weightPercent: 13,
        targetPercent: 70,
      },
      {
        id: "safety-built-environment",
        label: "Safety in the Built Environment",
        questionCount: 10,
        weightPercent: 13,
        targetPercent: 70,
      },
      {
        id: "detection-alarm",
        label: "Detection and Alarm",
        questionCount: 10,
        weightPercent: 13,
        targetPercent: 70,
      },
      {
        id: "fire-prevention-programs",
        label: "Fire Prevention: Programs, Materials, Processes, and Environments",
        questionCount: 10,
        weightPercent: 12,
        targetPercent: 70,
      },
      {
        id: "information-analysis",
        label: "Information and Analysis for Fire Protection and Fire Science",
        questionCount: 10,
        weightPercent: 12,
        targetPercent: 70,
      },
      {
        id: "facility-hazard-management",
        label: "Facility Fire Hazard Management",
        questionCount: 10,
        weightPercent: 12,
        targetPercent: 70,
      },
      {
        id: "organizing-fire-rescue",
        label: "Organizing for Fire and Rescue Services",
        questionCount: 10,
        weightPercent: 12,
        targetPercent: 70,
      },
      {
        id: "confining-fires",
        label: "Confining Fires",
        questionCount: 10,
        weightPercent: 13,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Readiness check: 80 questions in 80 minutes (10 per domain), drawn from a 400-question bank weighted to the NFPA CFPS exam blueprint. Official exam: 100 multiple-choice questions, 3 hours, open book (original print NFPA Fire Protection Handbook, 21st Edition only). NFPA reports pass/fail only — no published passing score. Not NFPA exam material.",
    disclaimer: cfpsDisclaimer,
    description:
      "An 80-question timed CFPS readiness diagnostic across NFPA's eight fire protection domains including suppression, detection, built environment safety, and hazard management. Independent prep, not NFPA material.",
    examBody: "NFPA (National Fire Protection Association)",
    lastUpdated: "2026-07-24",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the CFPS readiness check (400 cards across eight NFPA domains; 80-question timed session).",
  },
  {
    slug: "mrics-readiness-check",
    title: "MRICS Assessment of Professional Competence Readiness Check",
    shortTitle: "MRICS / APC Readiness",
    linkedDeckSlug: "mrics-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 100,
    questionCount: 50,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "mandatory-competencies",
        label: "Mandatory Competencies (Personal and Business Skills)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "ethics-rules-conduct",
        label: "Ethics, Rules of Conduct, and Professionalism Module",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "core-technical-pathway",
        label: "Core Technical Competencies (Level 1 Knowledge)",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "level2-level3-application",
        label: "Level 2 Application and Level 3 Reasoned Advice",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "case-study-interview",
        label: "Case Study, Submission, and Final Interview",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Readiness check for APC final assessment knowledge — not a substitute for written submission or interview. Official MRICS route: written summary of experience, 3,000-word case study, CPD record, Professionalism Module, then 60-minute final assessment interview (10-min presentation + questioning). No multiple-choice licensure exam. Not RICS assessment material.",
    disclaimer: ricsDisclaimer,
    description:
      "A 50-question MRICS/APC readiness diagnostic across mandatory competencies, ethics, technical pathway knowledge, and interview preparation. Independent prep, not RICS material.",
    examBody: "RICS (Royal Institution of Chartered Surveyors)",
    lastUpdated: "2026-07-24",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the MRICS/APC readiness check (250 cards across five competency groups; 50-question timed session).",
  },
  {
    slug: "mrics-quantity-surveying-readiness-check",
    title: "MRICS Quantity Surveying APC Readiness Check",
    shortTitle: "MRICS QS Readiness",
    linkedDeckSlug: "mrics-quantity-surveying-anki-deck",
    status: "live",
    accessMode: "free_demand_test",
    durationMinutes: 100,
    questionCount: 50,
    passRule: {
      type: "readiness_check",
      passPercent: 70,
      borderlinePercent: 65,
      verdictLabels: {
        pass: "READINESS PASS",
        noPass: "NO PASS",
        borderline: "BORDERLINE RISK",
      },
    },
    topics: [
      {
        id: "commercial-cost-planning",
        label: "Commercial Management or Design Economics and Cost Planning",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "quantification-measurement",
        label: "Quantification and Costing of Construction Works",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "contracts-procurement",
        label: "Contract Practice and Procurement & Tendering",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "project-finance-construction",
        label: "Project Finance and Construction Technology",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
      {
        id: "mandatory-ethics-optional",
        label: "Mandatory Competencies, Ethics, and Optional QS Skills",
        questionCount: 10,
        weightPercent: 20,
        targetPercent: 70,
      },
    ],
    officialSourceNote:
      "Readiness check for Quantity Surveying and Construction pathway APC knowledge. Official MRICS: six core competencies to Level 3 (including Commercial management OR Design economics and cost planning), two optional to Level 2, mandatory competencies, written submission, and 60-minute final interview — not a multiple-choice exam. Not RICS assessment material.",
    disclaimer: ricsDisclaimer,
    description:
      "A 50-question MRICS Quantity Surveying readiness diagnostic across QS core competencies — cost planning, measurement, contracts, procurement, project finance, and ethics. Independent prep, not RICS material.",
    examBody: "RICS — Quantity Surveying and Construction pathway",
    lastUpdated: "2026-10-15",
    questionSourceNote:
      "Original UniPrep2Go questions authored for the MRICS Quantity Surveying readiness check (250 cards across five QS competency groups; 50-question timed session).",
  },
  ...citizenshipMockExamConfigs,
  ...wave1MockExamConfigs,
  ...wave2MockExamConfigs,
  ...wave3MockExamConfigs,
  ...wave4MockExamConfigs,
  ...gulfMockExamConfigs,
];

/** Paused mocks (see paused-mocks.ts) are dropped everywhere: catalog, sitemaps, checkout, LLM docs. */
const allMockExamConfigsIncludingPaused: MockExamConfig[] =
  finalizeMockExamConfigs(mockExamConfigDrafts);

export const mockExamConfigs: MockExamConfig[] = allMockExamConfigsIncludingPaused.filter(
  (config) => !isPausedMockSlug(config.slug),
);

/** Static content modules (editorial bundles) still reference paused mocks; resolve them here only. */
export function getMockExamConfigIncludingPaused(slug: string) {
  return allMockExamConfigsIncludingPaused.find((config) => config.slug === slug);
}

/** Flagship live mock — used for homepage funnel defaults and LLM primary-product signals. */
export const primaryMockSlug = "sie-full-mock";

export function getPrimaryMock(): MockExamConfig {
  const config = getMockExamConfig(primaryMockSlug);
  if (!config) {
    throw new Error(`Primary mock config missing: ${primaryMockSlug}`);
  }
  return config;
}

export const primaryMock = getPrimaryMock();

export function getMockExamConfig(slug: string) {
  return mockExamConfigs.find((config) => config.slug === slug);
}

export function getLiveMockExams() {
  return mockExamConfigs.filter((config) => config.status === "live");
}

export function getAllMockExams() {
  return mockExamConfigs;
}

export function validateMockExamConfig(config: MockExamConfig) {
  const errors: string[] = [];

  if (!config.verticalId) {
    errors.push("verticalId is required");
  }

  if (!config.familyId) {
    errors.push("familyId is required");
  }

  if (config.topics.length === 0) {
    errors.push("At least one topic is required");
  }

  const countedTopics = config.topics.filter((topic) => typeof topic.questionCount === "number");

  if (countedTopics.length > 0) {
    const totalQuestions = countedTopics.reduce((sum, topic) => sum + (topic.questionCount ?? 0), 0);

    if (totalQuestions !== config.questionCount) {
      errors.push(
        `Topic question counts (${totalQuestions}) must equal questionCount (${config.questionCount})`,
      );
    }
  }

  const weightedTopics = config.topics.filter((topic) => typeof topic.weightPercent === "number");

  if (weightedTopics.length === config.topics.length) {
    const totalWeight = weightedTopics.reduce((sum, topic) => sum + (topic.weightPercent ?? 0), 0);

    if (totalWeight !== 100) {
      errors.push(`Topic weights must sum to 100 (got ${totalWeight})`);
    }
  }

  if (config.passRule.borderlinePercent && config.passRule.borderlinePercent >= config.passRule.passPercent) {
    errors.push("borderlinePercent must be lower than passPercent");
  }

  return errors;
}

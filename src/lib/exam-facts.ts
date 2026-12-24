/**
 * Citable exam-fact layer for machine-readable outputs (.md, /api/facts, HTML).
 * Facts must be verifiable; omit fields rather than guess. Language decks have no profile.
 */
import { withCatalogProductPrices } from "./catalog-price";

export type ExamFactsFields = {
  exam_name: string;
  administered_by: string;
  question_count?: string;
  scored_count?: string;
  time_limit?: string;
  scoring_scale?: string;
  passing_score?: string;
  registration_fee?: string;
  delivery?: string;
  outline_effective_date?: string;
  verify_at_url: string;
};

export type DomainWeight = {
  domain: string;
  weight: string;
};

export type CandidateQA = {
  q: string;
  a: string;
};

export type OfficialSource = {
  label: string;
  url: string;
};

export type ExamFactsProfile = {
  examKey: string;
  pageHeading: string;
  intro: string;
  exam_facts: ExamFactsFields;
  official_sources?: OfficialSource[];
  domain_weights: DomainWeight[];
  whats_changed?: string[];
  high_yield_facts: string[];
  candidate_qa: CandidateQA[];
  trademark_note?: string;
};

const examProfiles: Record<string, ExamFactsProfile> = {
  ptce: {
    examKey: "ptce",
    pageHeading: "PTCB Pharmacy Technician Exam (PTCE) — 2026 Facts, Topics & Prep",
    intro:
      "The PTCE (Pharmacy Technician Certification Exam) is the certification exam administered by the Pharmacy Technician Certification Board (PTCB) in the United States. This page gives exam structure, the 2026 content outline, high-yield facts, and independent UniPrep2Go study products (not official PTCB material).",
    exam_facts: {
      exam_name: "Pharmacy Technician Certification Exam (PTCE)",
      administered_by: "Pharmacy Technician Certification Board (PTCB)",
      question_count: "90 multiple-choice (80 scored + 10 unscored pretest)",
      scored_count: "80",
      time_limit:
        "1 hour 50 minutes exam time (~2 hours total with 5-minute tutorial and 5-minute post-exam survey)",
      scoring_scale: "1,000–1,600 scaled score",
      passing_score: "1,400 scaled score",
      delivery:
        "In-person at Pearson VUE test centers nationwide (PTCE online proctoring suspended December 12, 2025)",
      outline_effective_date: "January 6, 2026",
      verify_at_url: "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
    },
    official_sources: [
      {
        label: "CPhT / PTCE exam overview",
        url: "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
      },
      {
        label: "PTCE Content Outline (effective January 6, 2026, v1.4)",
        url: "https://ptcb.org/wp-content/uploads/2025/07/PTCE-Content-Outline.pdf",
      },
      {
        label: "Pearson VUE — PTCE delivery (in-person only)",
        url: "https://www.pearsonvue.com/us/en/ptcb.html",
      },
    ],
    domain_weights: [
      { domain: "Medications", weight: "35.00%" },
      { domain: "Federal Requirements", weight: "18.75%" },
      { domain: "Patient Safety and Quality Assurance", weight: "23.75%" },
      { domain: "Order Entry and Processing", weight: "22.50%" },
    ],
    whats_changed: [
      "January 2026 outline weights: Medications 35%, Federal Requirements 18.75%, Patient Safety and Quality Assurance 23.75%, Order Entry and Processing 22.50% (PTCE Content Outline v1.4, August 2024).",
      "Federal Requirements increased from 12.5% and Medications decreased from 40% versus the pre-January 2026 PTCE content outline.",
      "Drug Supply Chain Security Act (DSCSA) traceability is listed under Federal Requirements (section 2.6) in the January 2026 outline.",
      "The January 2026 PTCE Content Outline does not include dedicated compounding or alligation knowledge areas.",
    ],
    high_yield_facts: [
      "DEA Schedule II drugs: no refills permitted; a new prescription is required each time (e.g., oxycodone, amphetamines, methylphenidate).",
      "DEA Schedules III–IV: up to 5 refills within 6 months if authorized.",
      "The five rights of medication safety: right patient, drug, dose, route, time.",
      "High-alert medications include insulin, anticoagulants, opioids, and chemotherapy agents.",
      "Refrigerated vaccine storage range: 2–8 °C with documented daily minimum and maximum temperatures.",
      "Days supply = quantity dispensed ÷ doses per day.",
      "IV flow rate (mL/hr) = total volume ÷ infusion time in hours.",
      "Percent strength: % w/v = grams per 100 mL; % w/w = grams per 100 g.",
      "Weight conversion: 1 kg = 2.2 lb (divide pounds by 2.2 for kilograms).",
      "DSCSA requires traceability of prescription drugs through the supply chain.",
    ],
    candidate_qa: [
      {
        q: "What score do you need to pass the PTCE?",
        a: "A scaled score of 1,400 on a 1,000–1,600 scale. Only 80 of the 90 questions are scored; 10 are unscored pretest items.",
      },
      {
        q: "How many questions is the PTCE and how long is it?",
        a: "90 multiple-choice questions in 1 hour 50 minutes of testing time.",
      },
      {
        q: "What are the PTCE knowledge domains for 2026?",
        a: "Medications (35%), Patient Safety and Quality Assurance (23.75%), Order Entry and Processing (22.5%), and Federal Requirements (18.75%).",
      },
      {
        q: "Is compounding still on the PTCE?",
        a: "The January 2026 PTCE Content Outline (effective January 6, 2026) does not include dedicated compounding or alligation knowledge areas.",
      },
      {
        q: "How is days supply calculated on the PTCE?",
        a: "Days supply = quantity dispensed ÷ doses per day.",
      },
    ],
    trademark_note:
      "PTCB® and PTCE® are registered marks of the Pharmacy Technician Certification Board.",
  },
  sie: {
    examKey: "sie",
    pageHeading: "FINRA SIE Exam — Facts, Topic Weights & Prep",
    intro:
      "The Securities Industry Essentials (SIE) is a FINRA qualification exam for candidates entering the U.S. securities industry. This page summarizes exam structure, official topic weights, and independent UniPrep2Go study products (not official FINRA material).",
    exam_facts: {
      exam_name: "Securities Industry Essentials (SIE)",
      administered_by: "FINRA",
      question_count:
        "75 scored multiple-choice + 5 unscored pretest items = 80 total (pretest reduced from 10 to 5 on Oct 27, 2025)",
      scored_count: "75",
      time_limit: "1 hour 45 minutes (105 minutes)",
      passing_score:
        "70 on FINRA's equated scale (not a raw 70% of questions); pass/fail result at the test center",
      delivery: "Computer-based at Prometric test centers",
      verify_at_url: "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam-sie",
    },
    official_sources: [
      {
        label: "FINRA SIE exam overview",
        url: "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam-sie",
      },
      {
        label: "SIE content outline (topic allocation)",
        url: "https://www.finra.org/sites/default/files/SIE_Content_Outline.pdf",
      },
    ],
    domain_weights: [
      { domain: "Knowledge of Capital Markets", weight: "16% (12 of 75 scored items)" },
      { domain: "Understanding Products and Their Risks", weight: "44% (33 of 75 scored items)" },
      {
        domain: "Understanding Trading, Customer Accounts, and Prohibited Activities",
        weight: "31% (23 of 75 scored items)",
      },
      { domain: "Overview of the Regulatory Framework", weight: "9% (7 of 75 scored items)" },
    ],
    high_yield_facts: [
      "The SEC regulates securities markets and issuers; FINRA is the SRO overseeing broker-dealers and registered representatives.",
      "The MSRB writes rules for municipal securities dealers and municipal advisors.",
      "SIPC protects customer assets if a broker-dealer fails; it does not protect against market loss.",
      "A margin account lets a customer borrow from the broker to purchase securities; Reg T sets initial margin requirements.",
      "Market orders execute at the best available price; limit orders execute only at the specified price or better.",
      "Insider trading prohibitions apply to material nonpublic information about a security.",
      "The SIE is a prerequisite exam; passing it does not register a person with FINRA — a firm sponsorship is required for registration.",
    ],
    candidate_qa: [
      {
        q: "What score do you need to pass the SIE exam?",
        a: "FINRA sets a passing score of 70 on its equated scale — not a raw percentage of questions missed. Results are reported pass/fail at the test center; verify current rules at finra.org.",
      },
      {
        q: "How many questions are on the SIE and how long is the exam?",
        a: "75 scored multiple-choice questions plus 5 unscored pretest items (80 total since Oct 27, 2025) in 1 hour 45 minutes (105 minutes).",
      },
      {
        q: "What topics does the SIE cover?",
        a: "Capital markets (16%), products and their risks (44%), trading and customer accounts (31%), and the regulatory framework (9%).",
      },
      {
        q: "Does passing the SIE register you as a representative?",
        a: "No. Passing the SIE is a prerequisite; you still need firm sponsorship and completion of a top-off exam (such as Series 7) for registration.",
      },
    ],
  },
  "series-7": {
    examKey: "series-7",
    pageHeading: "FINRA Series 7 Top-Off Exam — Facts, Job Functions & Prep",
    intro:
      "The Series 7 Top-Off (General Securities Representative) is a FINRA qualification exam for registered representatives. This page summarizes structure, job-function weights, and independent UniPrep2Go study products (not official FINRA material).",
    exam_facts: {
      exam_name: "Series 7 Top-Off (General Securities Representative)",
      administered_by: "FINRA",
      question_count:
        "130 questions (125 scored + 5 unscored pretest)",
      scored_count: "125",
      time_limit: "3 hours 45 minutes",
      passing_score: "72 on FINRA's equated scale (not a raw percentage); SIE is a corequisite",
      registration_fee: "FINRA exam fee $395 (verify current fee on finra.org)",
      delivery: "Computer-based at Prometric test centers",
      verify_at_url: "https://www.finra.org/registration-exams-ce/qualification-exams/series7",
    },
    official_sources: [
      {
        label: "FINRA Series 7 exam overview",
        url: "https://www.finra.org/registration-exams-ce/qualification-exams/series7",
      },
      {
        label: "FINRA Series 7 content outline (Oct 2025, PDF)",
        url: "https://www.finra.org/sites/default/files/2025-10/Series_7_Content_Outline.pdf",
      },
    ],
    domain_weights: [
      {
        domain: "Seeks Business for the Broker-Dealer from Customers and Potential Customers",
        weight: "7% (9 items)",
      },
      {
        domain: "Opens Accounts After Obtaining and Evaluating Customer Financial Profile and Investment Objectives",
        weight: "9% (11 items)",
      },
      {
        domain: "Provides Customers with Information About Investments, Makes Recommendations, Transfers Assets, and Maintains Appropriate Records",
        weight: "73% (91 items)",
      },
      {
        domain: "Obtains and Verifies Customer's Purchase and Sales Instructions and Agreements; Processes, Completes, and Confirm Transactions",
        weight: "11% (14 items)",
      },
    ],
    high_yield_facts: [
      "Suitability requires that recommendations match a customer's investment profile, objectives, and risk tolerance.",
      "Registered representatives must disclose material conflicts of interest and compensation arrangements.",
      "Options strategies require approval levels matching customer experience and financial capacity.",
      "Mutual fund breakpoints reduce sales charges as purchase size increases.",
      "Municipal securities may be tax-exempt at the federal level and sometimes at state/local levels.",
      "A customer complaint must be reported to FINRA when certain thresholds are met; firms maintain a central log.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the Series 7 Top-Off?",
        a: "130 questions: 125 scored multiple-choice plus 5 unscored pretest items, in 3 hours 45 minutes. FINRA exam fee is $395 (confirm on finra.org).",
      },
      {
        q: "What is the largest Series 7 job-function area?",
        a: "Providing investment information, recommendations, and maintaining records — 73% of the exam outline.",
      },
      {
        q: "Do you need to pass the SIE before Series 7?",
        a: "Yes. FINRA requires passing the SIE before the Series 7 Top-Off for new registrants.",
      },
      {
        q: "How long must I wait to retake the Series 7 after a fail?",
        a: "From 19 January 2027, FINRA’s published retake schedule shortens the Series 7 waiting period to 15 days (confirm on finra.org before you schedule). Until that effective date, follow the waiting periods on FINRA’s current qualification exams page.",
      },
    ],
  },
  "series-63": {
    examKey: "series-63",
    pageHeading: "NASAA Series 63 Exam — Facts, State Law Topics & Prep",
    intro:
      "The Series 63 (Uniform Securities Agent State Law Examination) is a NASAA exam, administered by FINRA, that most states require before a broker-dealer agent may do business there. It tests the Uniform Securities Act, NASAA model rules and statements of policy, and the ethics of dealing with customers (not official NASAA material).",
    exam_facts: {
      exam_name: "Uniform Securities Agent State Law Examination (Series 63)",
      administered_by: "NASAA (administered by FINRA)",
      question_count: "65 multiple-choice (60 scored + 5 unscored pretest)",
      scored_count: "60",
      time_limit: "75 minutes",
      passing_score: "43 of 60 scored questions correct (72%)",
      delivery: "Computer-based, scheduled through FINRA",
      verify_at_url: "https://www.nasaa.org/exams/general-exam-information/series-63-exam-content-outline/",
    },
    official_sources: [
      {
        label: "NASAA Series 63 exam content outline",
        url: "https://www.nasaa.org/exams/general-exam-information/series-63-exam-content-outline/",
      },
      {
        label: "Series 63 exam overview (FINRA)",
        url: "https://www.finra.org/registration-exams-ce/qualification-exams/series63",
      },
    ],
    domain_weights: [
      { domain: "Ethical Practices and Obligations (15 questions)", weight: "25%" },
      { domain: "Communication with Customers and Prospects (12 questions)", weight: "20%" },
      { domain: "Regulations of Agents of Broker-Dealers (8 questions)", weight: "13%" },
      { domain: "Regulations of Broker-Dealers (7 questions)", weight: "12%" },
      { domain: "Remedies and Administrative Provisions (7 questions)", weight: "11%" },
      { domain: "Regulations of Securities and Issuers (5 questions)", weight: "9%" },
      { domain: "Regulations of Investment Advisers (3 questions)", weight: "5%" },
      { domain: "Regulations of Investment Adviser Representatives (3 questions)", weight: "5%" },
    ],
    high_yield_facts: [
      "Agent and broker-dealer registrations become effective at noon on the 30th day after filing unless the Administrator acts sooner; registrations expire December 31 unless renewed.",
      "When an agent leaves a firm, the agent and both broker-dealers must promptly notify the Administrator; an agent may represent more than one broker-dealer only if they are affiliated by common control.",
      "The Administrator may deny, suspend or revoke a registration for a willful violation, a felony conviction within the past 10 years, or a securities-related misdemeanor, but not for lack of experience alone.",
      "Under NSMIA, states cannot impose net capital, custody, margin, bonding or recordkeeping rules on a federally registered broker-dealer beyond the SEC's.",
      "Investment advisers with under $100 million in assets under management generally register with the states; at $110 million they must register with the SEC and only notice-file with states.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the Series 63?",
        a: "65 multiple-choice questions in 75 minutes: 60 are scored and 5 are unscored pretest questions that are not identified.",
      },
      {
        q: "What does the Series 63 test?",
        a: "Eight areas of state securities law under the Uniform Securities Act: ethical practices (25%), communications with customers (20%), agents (13%), broker-dealers (12%), remedies and administrative provisions (11%), securities and issuers (9%), investment advisers (5%), and investment adviser representatives (5%).",
      },
      {
        q: "What score do you need to pass the Series 63?",
        a: "At least 43 of the 60 scored questions (72%). NASAA sets the same passing standard for every candidate; the 5 pretest questions do not count.",
      },
    ],
  },
  "life-health-insurance": {
    examKey: "life-health-insurance",
    pageHeading: "Life & Health Insurance License Exam — Facts & Prep",
    intro:
      "U.S. Life and Health insurance producer licensing exams are state-administered (often via PSI or Pearson VUE). Outlines vary by state; this page summarizes common topic areas and independent UniPrep2Go study products (not official state exam material). There is no single national Life & Health exam — each state sets its own outline, question count, and passing score; state insurance law is tested separately.",
    exam_facts: {
      exam_name: "Life and Health Insurance Producer Licensing Exam",
      administered_by: "State insurance department (exam vendor varies by state)",
      question_count: "Varies by state; commonly 100–150 multiple-choice",
      time_limit: "Varies by state; commonly 2–3 hours",
      passing_score: "Varies by state; commonly 70%",
      delivery: "Computer-based at authorized testing centers",
      verify_at_url: "https://www.naic.org",
    },
    official_sources: [
      { label: "NAIC — state insurance regulation", url: "https://www.naic.org" },
      {
        label: "PSI insurance licensing exams (common vendor)",
        url: "https://test-takers.psiexams.com/insurance",
      },
    ],
    domain_weights: [
      { domain: "Health Insurance", weight: "Common national-core area — weight varies by state outline" },
      { domain: "Life Insurance Basics", weight: "Common national-core area — weight varies by state outline" },
      { domain: "Policy Provisions, Options, and Riders", weight: "Common national-core area — weight varies by state outline" },
      { domain: "General Insurance Concepts", weight: "Common national-core area — weight varies by state outline" },
      { domain: "Annuities", weight: "Common national-core area — weight varies by state outline" },
      { domain: "Taxation and Regulation", weight: "Common national-core area — weight varies by state outline" },
      { domain: "Disability and Long-Term Care", weight: "Common national-core area — weight varies by state outline" },
    ],
    high_yield_facts: [
      "An insurable interest must exist at the time of application for life insurance on another person.",
      "Whole life provides permanent coverage with a cash value component; term life provides coverage for a set period.",
      "The free-look period lets a policyowner cancel within a state-mandated window after delivery.",
      "Medicare Part A covers hospital insurance; Part B covers medical services; Part D covers prescription drugs.",
      "HMO plans require use of network providers; PPO plans allow out-of-network care at higher cost sharing.",
    ],
    candidate_qa: [
      {
        q: "What is on the Life and Health insurance license exam?",
        a: "Typical outlines cover life insurance basics, health insurance, policy provisions, annuities, disability, long-term care, and state regulation — exact weights vary by state.",
      },
      {
        q: "Is the insurance licensing exam the same in every state?",
        a: "No. Each state sets its outline, question count, and passing score; verify with your state Department of Insurance before scheduling.",
      },
    ],
  },
  "property-casualty-insurance": {
    examKey: "property-casualty-insurance",
    pageHeading: "Property & Casualty Insurance License Exam — Facts & Prep",
    intro:
      "U.S. Property and Casualty insurance producer licensing exams are state-administered. Outlines vary by state; this page summarizes common P&C topic areas and independent UniPrep2Go study products (not official state exam material).",
    exam_facts: {
      exam_name: "Property and Casualty Insurance Producer Licensing Exam",
      administered_by: "State insurance department (exam vendor varies by state)",
      question_count: "Varies by state; commonly 100–150 multiple-choice",
      time_limit: "Varies by state; commonly 2–3 hours",
      passing_score: "Varies by state; commonly 70%",
      delivery: "Computer-based at authorized testing centers",
      verify_at_url: "https://www.naic.org",
    },
    official_sources: [
      { label: "NAIC — state insurance regulation", url: "https://www.naic.org" },
      {
        label: "PSI insurance licensing exams (common vendor)",
        url: "https://test-takers.psiexams.com/insurance",
      },
    ],
    domain_weights: [
      { domain: "Dwelling and Homeowners Policies", weight: "~22%" },
      { domain: "Casualty and Liability", weight: "~18%" },
      { domain: "Personal and Commercial Auto", weight: "~15%" },
      { domain: "Property Insurance Basics", weight: "~14%" },
      { domain: "Commercial Property", weight: "~14%" },
      { domain: "General Insurance Concepts", weight: "~11%" },
      { domain: "Policy Conditions and Regulation", weight: "~6%" },
    ],
    high_yield_facts: [
      "Homeowners HO-3 is an open-perils policy on the dwelling and named-perils on personal property.",
      "Liability coverage pays for bodily injury and property damage the insured is legally obligated to pay.",
      "Collision covers vehicle impact damage; comprehensive covers non-collision losses such as theft and hail.",
      "Workers compensation provides medical and wage benefits for work-related injuries regardless of fault.",
      "An insurable interest and proximate cause are foundational concepts on P&C exams.",
    ],
    candidate_qa: [
      {
        q: "What is on the Property and Casualty insurance license exam?",
        a: "Typical outlines cover homeowners, auto, commercial property, general liability, workers compensation, and regulation — exact weights vary by state.",
      },
      {
        q: "Is the P&C licensing exam the same in every state?",
        a: "No. Each state sets its outline and passing score; verify with your state Department of Insurance.",
      },
    ],
  },
  "california-real-estate": {
    examKey: "california-real-estate",
    pageHeading: "California Real Estate Salesperson Exam — Facts & Prep",
    intro:
      "The California Department of Real Estate (DRE) salesperson exam qualifies candidates for a California real estate license. This page summarizes structure and topic areas and independent UniPrep2Go study products (not official DRE material).",
    exam_facts: {
      exam_name: "California Real Estate Salesperson Examination",
      administered_by: "California Department of Real Estate (DRE)",
      question_count:
        "150 multiple-choice (four answer choices each), one California state exam — no separate national portion",
      scored_count: "150",
      time_limit: "3 hours",
      passing_score:
        "70% of the questions (105 of 150); DRE does not report the score to passing candidates",
      delivery: "Computer-based at authorized testing centers",
      verify_at_url: "https://www.dre.ca.gov",
    },
    official_sources: [
      { label: "California DRE", url: "https://www.dre.ca.gov" },
      {
        label: "DRE — Taking the Exam",
        url: "https://www.dre.ca.gov/Examinees/TakingExam.html",
      },
      {
        label: "DRE RE 425 salesperson exam content",
        url: "https://dre.ca.gov/files/pdf/forms/re425.pdf",
      },
      {
        label: "DRE salesperson exam reference book",
        url: "https://www.dre.ca.gov/files/pdf/ReferenceBook.pdf",
      },
    ],
    domain_weights: [
      { domain: "Real Estate Practice and Disclosures", weight: "~25%" },
      { domain: "Agency and Fiduciary Duties", weight: "~17%" },
      { domain: "Ownership, Land Use, and Property Rights", weight: "~15%" },
      { domain: "Valuation and Market Analysis", weight: "~14%" },
      { domain: "Contracts", weight: "~12%" },
      { domain: "Financing", weight: "~9%" },
      { domain: "Transfer of Property", weight: "~8%" },
    ],
    high_yield_facts: [
      "A California salesperson must work under a licensed broker; brokers may operate independently.",
      "Agency disclosure must be provided to buyers and sellers at first substantive contact.",
      "The Natural Hazard Disclosure (NHD) report covers zones such as flood, fire, and earthquake fault areas.",
      "Transfer Disclosure Statement (TDS) is required from the seller in most residential transactions.",
      "California community property law affects how married couples hold title.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the California real estate salesperson exam?",
        a: "150 multiple-choice questions in 3 hours, drawn from seven DRE content areas (form RE 425). California runs a single state exam — there is no separate national portion.",
      },
      {
        q: "What score is needed to pass the California real estate exam?",
        a: "70% of the questions (105 of 150 correct). Passing candidates only see PASS; failing candidates get per-area percentages.",
      },
    ],
  },
  "alabama-real-estate": {
    examKey: "alabama-real-estate",
    pageHeading: "Alabama Real Estate Salesperson Exam — Facts & Prep",
    intro:
      "The Alabama Real Estate Commission (AREC) salesperson exam is delivered by Pearson VUE after the prelicense course. This page summarizes structure and topic areas plus independent UniPrep2Go study products (not official AREC material).",
    exam_facts: {
      exam_name: "Alabama Real Estate Salesperson Examination",
      administered_by: "Alabama Real Estate Commission (AREC); exam delivered by Pearson VUE",
      question_count:
        "120 scored: 80 general + 40 Alabama state (plus unscored pretest items)",
      scored_count: "120",
      time_limit: "3.5 hours (2.5 general, 1 state)",
      passing_score:
        "Scaled 70 on one overall score; a fail means retaking the whole exam",
      delivery: "Computer-based at Pearson VUE centers",
      verify_at_url: "https://arec.alabama.gov",
    },
    official_sources: [
      { label: "Alabama Real Estate Commission", url: "https://arec.alabama.gov" },
      {
        label: "Pearson VUE Alabama real estate handbook",
        url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf",
      },
    ],
    domain_weights: [
      { domain: "Agency & contracts", weight: "national portion" },
      { domain: "Property ownership & land use", weight: "national portion" },
      { domain: "Finance & closing", weight: "national portion" },
      { domain: "Alabama license law (AREC)", weight: "40 state items" },
    ],
    high_yield_facts: [
      "Salesperson prelicense is a 60-hour course passed with 70; then pass the exam within 6 months.",
      "One overall scaled score of 70 passes; there is no separate pass for national vs state portions.",
      "Alabama license-law themes include dual agency, trust/escrow handling, advertising, and unlicensed activity.",
      "After passing, submit the license application to AREC within the handbook window (commonly 90 days).",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the Alabama real estate salesperson exam?",
        a: "Pearson VUE lists 80 general questions (2.5 hours) and 40 Alabama questions (1 hour), 3.5 hours total, plus unscored pretest items. You receive one overall scaled score.",
      },
      {
        q: "What score is needed to pass the Alabama real estate exam?",
        a: "A scaled score of 70 on the combined exam. A fail means retaking the entire exam within your six-month authorization.",
      },
    ],
  },
  "us-citizenship": {
    examKey: "us-citizenship",
    pageHeading: "U.S. Citizenship Civics Test — Facts & Prep",
    intro:
      "The USCIS naturalization civics test covers American government, history, and integrated civics. This page summarizes the public question-pool format plus independent UniPrep2Go study products (not official USCIS interview material).",
    exam_facts: {
      exam_name: "USCIS Naturalization Civics Test",
      administered_by: "U.S. Citizenship and Immigration Services (USCIS)",
      question_count: "2025 test (N-400 filed on or after Oct 20, 2025): up to 20 oral questions from 128; 2008 test (filed earlier): up to 10 from 100",
      scored_count: "2025 test: up to 20 asked, stops at 12 correct or 9 wrong; 2008 test: up to 10 asked",
      time_limit: "Oral interview portion — no fixed written timer for the civics Q&A",
      passing_score: "12 of 20 correct (2025 test); 6 of 10 (2008 test); 60% either way",
      delivery: "In-person naturalization interview with a USCIS officer",
      verify_at_url: "https://www.uscis.gov/citizenship-resource-center/naturalization-test-and-study-resources/2025-civics-test",
    },
    official_sources: [
      {
        label: "USCIS 2025 civics test",
        url: "https://www.uscis.gov/citizenship-resource-center/naturalization-test-and-study-resources/2025-civics-test",
      },
      {
        label: "USCIS civics test updates",
        url: "https://www.uscis.gov/citizenship/find-study-materials-and-resources/check-for-test-updates",
      },
    ],
    domain_weights: [
      { domain: "American Government", weight: "Civics pool theme" },
      { domain: "American History", weight: "Civics pool theme" },
      { domain: "Integrated Civics (geography, symbols, holidays)", weight: "Civics pool theme" },
    ],
    high_yield_facts: [
      "On the 2025 test (N-400 filed on or after Oct 20, 2025) applicants must answer 12 of up to 20 questions correctly; the 2008 test needs 6 of 10.",
      "Applicants 65+ with 20+ years as permanent residents get 10 questions from a 20-question starred list and need 6 correct.",
      "Questions are drawn from a published USCIS civics test pool — study the official list for your filing date rules.",
      "The English speaking/reading/writing parts are separate from the civics Q&A.",
      "Officers ask orally; answers should be clear spoken English at the interview.",
    ],
    candidate_qa: [
      {
        q: "How many USCIS civics questions must I answer correctly?",
        a: "On the 2025 test you must answer 12 of up to 20 questions correctly; the officer stops at 12 right or 9 wrong. If you filed N-400 before Oct 20, 2025 you take the 2008 test and need 6 of 10.",
      },
      {
        q: "Is the civics test multiple choice?",
        a: "No. A USCIS officer asks the questions orally and you answer aloud — it is not a written multiple-choice exam.",
      },
      {
        q: "Where can I verify the official civics question pool?",
        a: "USCIS publishes the official study materials and question pool at uscis.gov/citizenship — always verify against your application date rules.",
      },
    ],
    trademark_note:
      "USCIS and related marks are trademarks of the U.S. Department of Homeland Security. Not affiliated with or endorsed by USCIS.",
  },
  "leben-in-deutschland": {
    examKey: "leben-in-deutschland",
    pageHeading: "Leben in Deutschland / Einbürgerungstest — Facts & Prep",
    intro:
      "Leben in Deutschland (Einbürgerungstest) is Germany’s federal civics test for naturalization. This page summarizes public format themes plus independent UniPrep2Go study products — not BAMF or official test-center material.",
    exam_facts: {
      exam_name: "Leben in Deutschland (Einbürgerungstest)",
      administered_by: "Federal Office for Migration and Refugees (BAMF) / authorized test centers",
      question_count: "33 multiple-choice (typical published format)",
      scored_count: "33",
      time_limit: "60 minutes (typical published format)",
      passing_score: "17 of 33 correct (typical published threshold — verify current BAMF rules)",
      delivery: "In-person written test at authorized centers",
      verify_at_url: "https://www.bamf.de",
    },
    official_sources: [
      { label: "BAMF — naturalization / Einbürgerung", url: "https://www.bamf.de" },
    ],
    domain_weights: [
      { domain: "Living in a democracy", weight: "Civics pool theme" },
      { domain: "History and responsibility", weight: "Civics pool theme" },
      { domain: "People and society", weight: "Civics pool theme" },
      { domain: "Federal state questions (Bundesland)", weight: "State-specific items" },
    ],
    high_yield_facts: [
      "Leben in Deutschland is a civics knowledge test — it is not Goethe, telc, ÖSD, or DTZ language certification.",
      "Many candidates must also meet a separate German-language requirement for naturalization.",
      "Questions include federal topics plus Bundesland-specific items — confirm your state list.",
      "Always verify current question count, pass score, and booking rules on BAMF / your test center.",
    ],
    candidate_qa: [
      {
        q: "Is Leben in Deutschland the same as a German language exam?",
        a: "No. Leben in Deutschland / Einbürgerungstest is civics. Language certificates such as Goethe, telc, ÖSD, or DTZ are separate requirements.",
      },
      {
        q: "Where do I verify the official Einbürgerungstest rules?",
        a: "Start with BAMF (bamf.de) and your authorized local test center — formats and booking rules can change.",
      },
    ],
    trademark_note: "BAMF and related marks belong to German authorities. Not affiliated with or endorsed by BAMF.",
  },
  "naturalisation-francaise": {
    examKey: "naturalisation-francaise",
    pageHeading: "Examen civique — faits officiels et entraînement",
    intro:
      "Depuis le 1ᵉʳ janvier 2026, l'examen civique est une épreuve écrite obligatoire pour certaines demandes de naturalisation par décret et pour les premières cartes de séjour pluriannuelle ou de résident (hors exemptions). Cette page résume les faits publics et les produits UniPrep2Go — entraînement indépendant, non officiel.",
    exam_facts: {
      exam_name: "Examen civique (France)",
      administered_by:
        "Centres agréés (CCI Paris Île-de-France, France Éducation international) sous cadre ministériel",
      delivery:
        "40 questions à choix multiples en français sur support numérique, 45 minutes maximum, 32 bonnes réponses sur 40 requises (80 %)",
      verify_at_url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426",
    },
    official_sources: [
      {
        label: "Service Public — examen civique (naturalisation)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426",
      },
      {
        label: "Service Public — examen civique (titre de séjour)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530",
      },
      {
        label: "Formation civique (ministère de l'Intérieur)",
        url: "https://formation-civique.interieur.gouv.fr/",
      },
    ],
    domain_weights: [
      {
        domain: "Naturalisation par décret (4 domaines — F39426)",
        weight:
          "1) Grands repères histoire · 2) Principes, symboles et institutions · 3) Exercice de la citoyenneté · 4) France en Europe et dans le monde",
      },
      {
        domain: "Première carte pluriannuelle / de résident (5 thèmes — F39530)",
        weight:
          "Principes et valeurs · Droits et devoirs · Histoire, géo et culture · Système institutionnel · Vivre dans la société française",
      },
      {
        domain: "Format d'épreuve (les deux parcours)",
        weight: "40 QCM · 45 min max · 32 bonnes réponses (80 %)",
      },
    ],
    high_yield_facts: [
      "L'examen civique n'est pas un examen de langue : DELF, DALF, TCF, TEF et preuves B1/B2 restent distinctes.",
      "Naturalisation par décret : programme en 4 domaines sur service-public.gouv.fr/F39426. Première carte pluriannuelle ou de résident : mêmes 40/32/45 avec 5 thèmes sur F39530.",
      "Le français requis pour la naturalisation par décret est en principe B2 — vérifiez les exceptions sur Service Public.",
      "UniPrep2Go propose des questions d'entraînement originales, pas les sujets officiels des centres agréés.",
    ],
    candidate_qa: [
      {
        q: "Le DELF remplace-t-il l'examen civique ?",
        a: "Non. Le DELF/DALF/TCF attestent le niveau de langue. L'examen civique vérifie les connaissances sur l'histoire, les institutions et la vie en société.",
      },
      {
        q: "Où vérifier le format officiel ?",
        a: "Service Public F39426 (naturalisation) et F39530 (titre de séjour) : 40 QCM, 45 min, 32 bonnes réponses. Formation officielle : formation-civique.interieur.gouv.fr.",
      },
    ],
    trademark_note:
      "Les marques de la République française appartiennent à l'État. Pas d'affiliation ni d'aval du ministère de l'Intérieur ou des préfectures.",
  },
  "life-in-the-uk": {
    examKey: "life-in-the-uk",
    pageHeading: "Life in the UK Test — Facts & Prep",
    intro:
      "The Life in the UK Test is the Home Office citizenship and settlement civics exam. This page summarizes published format facts plus independent UniPrep2Go study products — not official handbook redistribution.",
    exam_facts: {
      exam_name: "Life in the UK Test",
      administered_by: "UK Home Office / approved test centres",
      question_count: "24 multiple-choice",
      scored_count: "24",
      time_limit: "45 minutes",
      passing_score: "75% (18 of 24) — verify current Home Office rules",
      delivery: "Computer-based at approved UK test centres",
      verify_at_url: "https://www.gov.uk/life-in-the-uk-test",
    },
    official_sources: [
      { label: "GOV.UK — Life in the UK Test", url: "https://www.gov.uk/life-in-the-uk-test" },
    ],
    domain_weights: [
      { domain: "Values and principles of the UK", weight: "Handbook theme" },
      { domain: "History and government", weight: "Handbook theme" },
      { domain: "Everyday life and traditions", weight: "Handbook theme" },
    ],
    high_yield_facts: [
      "Life in the UK is a civics test based on the official handbook — it is not IELTS or ESOL.",
      "You typically need to book at an approved test centre and bring required ID.",
      "Study the current official handbook edition named on GOV.UK for your sitting.",
      "UniPrep2Go mocks are independent diagnostics and do not redistribute live Home Office items.",
    ],
    candidate_qa: [
      {
        q: "Is Life in the UK the same as IELTS?",
        a: "No. Life in the UK is citizenship/settlement civics. IELTS is an English-language exam used for other immigration or study pathways.",
      },
      {
        q: "Where do I book the official Life in the UK Test?",
        a: "Follow the booking and handbook guidance on gov.uk/life-in-the-uk-test.",
      },
    ],
    trademark_note: "Crown copyright and Home Office marks belong to the UK government. Not affiliated with or endorsed by the Home Office.",
  },
  "czech-citizenship": {
    examKey: "czech-citizenship",
    pageHeading: "Czech Citizenship Reálie Exam — Facts & Prep",
    intro:
      "Czech naturalisation usually requires Czech language at B1 plus the Czech Life and Institutions exam (zkouška z českých reálií). This page summarizes published format facts; UniPrep2Go products are independent prep — not MV ČR / NPI exam material.",
    exam_facts: {
      exam_name: "Zkouška z českých reálií (Czech Life and Institutions)",
      administered_by: "Exam centres under Czech Ministry of the Interior / NPI ČR frameworks (e.g. ÚJOP UK and regional centres)",
      question_count: "30 multiple-choice (one item from each of 30 official topics)",
      scored_count: "30",
      time_limit: "30 minutes",
      passing_score: "60% (18 of 30)",
      delivery: "Paper booklet + answer sheet at approved exam centres",
      outline_effective_date: "NPI databanka updates periodically (verify current PDF on cestina-pro-cizince.cz)",
      verify_at_url: "https://cestina-pro-cizince.cz/obcanstvi/",
    },
    official_sources: [
      {
        label: "Official citizenship exam portal (cestina-pro-cizince.cz)",
        url: "https://cestina-pro-cizince.cz/obcanstvi/",
      },
      {
        label: "Interactive model reálie test (30Q / 30 min)",
        url: "https://cestina-pro-cizince.cz/obcanstvi/interaktivni-modelovy-test/",
      },
      {
        label: "NPI test-question databank (~300 items)",
        url: "https://cestina-pro-cizince.cz/obcanstvi/databanka-uloh/",
      },
    ],
    domain_weights: [
      { domain: "Občanský základ (civic fundamentals)", weight: "16 of 30 topics on the live form" },
      { domain: "Geography of the Czech Republic", weight: "7 of 30 topics" },
      { domain: "History and culture", weight: "7 of 30 topics" },
    ],
    high_yield_facts: [
      "Citizenship usually needs B1 Czech language AND reálie — they are separate sittings.",
      "Permanent residence (trvalý pobyt) usually needs language (often A2), not reálie.",
      "All live reálie items are drawn from the published ~300-item NPI databank — study that pool for exam-day fidelity.",
      "Typical reálie fee is about CZK 2,000 per attempt — confirm with your exam centre.",
      "UniPrep2Go’s check is a longer 60Q / 45 min / 70% diagnostic (free 25-question version) — not the official 30/30/60% form.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the official zkouška z reálií?",
        a: "30 multiple-choice questions in 30 minutes with a 60% (18/30) pass mark, one item from each of 30 official topics.",
      },
      {
        q: "Do I need reálie for permanent residence?",
        a: "Usually no. Permanent residence typically needs language evidence (often A2). Citizenship usually needs B1 language plus reálie — verify exemptions on official MV ČR pages.",
      },
      {
        q: "Is UniPrep2Go’s Czech Citizenship check the official exam?",
        a: "No. It is an independent 60-question / 45-minute diagnostic. Use the official interactive model test and NPI databank for format match. The linked Czech Citizenship Anki deck (in the $25 Exam Pass) is separate spaced-repetition prep.",
      },
    ],
    trademark_note:
      "NPI ČR and Ministry of the Interior marks belong to the Czech authorities. UniPrep2Go is not affiliated with or endorsed by MV ČR or NPI.",
  },
  "canadian-citizenship": {
    examKey: "canadian-citizenship",
    pageHeading: "Canadian Citizenship Test — Facts & Prep",
    intro:
      "The Canadian citizenship test assesses knowledge of Canada from Discover Canada. This page states the format read on the IRCC study and results pages on 21 November 2026, plus independent UniPrep2Go products. It is not IRCC exam material.",
    exam_facts: {
      exam_name: "Canadian Citizenship Test",
      administered_by: "Immigration, Refugees and Citizenship Canada (IRCC)",
      question_count: "20 questions, multiple choice or true/false, in English or French",
      time_limit: "45 minutes",
      passing_score: "At least 15 of 20 (75%). Up to 3 attempts in the 30-day period on the invitation.",
      delivery:
        "Online, in person, or on Microsoft Teams, as IRCC schedules. An online score is unofficial until an officer reviews it. In person and on Teams, the official score is given right after the test.",
      verify_at_url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/test/study.html",
    },
    official_sources: [
      {
        label: "IRCC — Canadian citizenship",
        url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship.html",
      },
      {
        label: "IRCC — study for the test",
        url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/test/study.html",
      },
      {
        label: "IRCC — test results",
        url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/test/results.html",
      },
    ],
    domain_weights: [
      { domain: "Rights and responsibilities", weight: "Discover Canada theme" },
      { domain: "Government and democracy", weight: "Discover Canada theme" },
      { domain: "History and symbols", weight: "Discover Canada theme" },
      { domain: "Geography and regions", weight: "Discover Canada theme" },
    ],
    high_yield_facts: [
      "Read on 21 November 2026: 20 multiple-choice or true/false questions, 45 minutes, at least 15 of 20, in English or French.",
      "Up to 3 attempts inside the 30-day period on the invitation, whether online, on Microsoft Teams, or in person. Fail all 3 and IRCC invites you to a hearing.",
      "The knowledge test does not assess English or French. Language proof is a separate requirement. At a hearing, the oral knowledge test is again 20 questions with 15 to pass, and a language check can be up to 9 questions with 6 to pass.",
      "UniPrep2Go draws 60 questions in 45 minutes from a longer bank, with one 75% mark. It is not the IRCC test.",
    ],
    candidate_qa: [
      {
        q: "Does IELTS replace the Canadian citizenship test?",
        a: "No. The citizenship test does not assess language. Proof of English or French, where IRCC requires it, is a separate step from the Discover Canada knowledge test.",
      },
      {
        q: "Where do I verify official Canadian citizenship test rules?",
        a: "The IRCC study page: 20 questions, 45 minutes, 15 of 20, and up to 3 attempts. Study Discover Canada, the guide IRCC names.",
      },
    ],
    trademark_note: "IRCC and Government of Canada marks belong to the Crown. Not affiliated with or endorsed by IRCC.",
  },
  "australian-citizenship": {
    examKey: "australian-citizenship",
    pageHeading: "Australian Citizenship Test — Facts & Prep",
    intro:
      "The Australian citizenship test is a computer-based test in English. Home Affairs says a pass shows a basic knowledge of English, knowledge of Australia, and a commitment to Australian values. This page states the format read on the Home Affairs test page on 19 November 2026, plus independent UniPrep2Go products. It is not Department of Home Affairs exam material.",
    exam_facts: {
      exam_name: "Australian Citizenship Test",
      administered_by: "Department of Home Affairs (Australia)",
      question_count: "20 multiple-choice questions, in English, on a computer",
      time_limit: "45 minutes",
      passing_score: "At least 15 of 20 (75%), and all 5 Australian values questions correct",
      delivery:
        "Computer-based. Most applicants aged 18 to 59 sit it for citizenship by conferral. The application fee includes the test; there is no extra test fee.",
      verify_at_url:
        "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/learn-about-citizenship-interview-and-test/learn-about-citizenship-test",
    },
    official_sources: [
      {
        label: "Home Affairs — citizenship test",
        url: "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/learn-about-citizenship-interview-and-test/learn-about-citizenship-test",
      },
      { label: "Home Affairs — Our Common Bond", url: "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/our-common-bond" },
    ],
    domain_weights: [
      { domain: "Australia and its people", weight: "Our Common Bond theme" },
      { domain: "Democratic beliefs, rights and liberties", weight: "Our Common Bond theme" },
      { domain: "Government and the law", weight: "Our Common Bond theme" },
      { domain: "Australian values", weight: "5 questions; all 5 must be correct" },
    ],
    high_yield_facts: [
      "Read on 19 November 2026: 20 multiple-choice questions, 45 minutes, at least 15 of 20, and all 5 Australian values questions correct.",
      "Study Australian Citizenship: Our Common Bond. Home Affairs says the testable section has what you need, and the test is in English.",
      "Passing shows a basic knowledge of English. This is not a separate English certificate such as IELTS, and it is not the citizenship interview.",
      "UniPrep2Go draws 60 questions in 45 minutes from a longer bank, with one 75% mark. It does not apply the 5-of-5 values rule.",
    ],
    candidate_qa: [
      {
        q: "Does the Australian citizenship test check English?",
        a: "Yes. The test is in English. Home Affairs says passing it shows a basic knowledge of the English language, along with knowledge of Australia and Australian values. It is not a separate English certificate such as IELTS.",
      },
      {
        q: "Where are the official Australian citizenship test rules?",
        a: "The Home Affairs citizenship test page: 20 questions, 45 minutes, 15 of 20, and all 5 values questions correct. Study Our Common Bond on the same site.",
      },
    ],
    trademark_note:
      "Australian Government / Department of Home Affairs marks belong to the Commonwealth. Not affiliated with or endorsed by Home Affairs.",
  },
  "citizenship-naturalization-bundle": {
    examKey: "citizenship-naturalization-bundle",
    pageHeading: "Citizenship & Naturalization Civics Bundle — Facts & Prep",
    intro:
      "UniPrep2Go’s Citizenship & Naturalization Anki Bundle packages six country civics decks (Germany, France, UK, Canada, Australia, United States) for spaced-repetition repair after free readiness checks. This page summarizes how the bundle maps to official pathways — not official government exam material.",
    exam_facts: {
      exam_name: "Multi-country citizenship civics prep (bundle)",
      administered_by:
        "Official exams administered separately by BAMF, French authorities, UK Home Office, IRCC, Australian Home Affairs, and USCIS",
      delivery: "Six .apkg Anki decks via Stripe checkout after free UniPrep2Go readiness checks",
      verify_at_url: "https://uniprep2go.study/decks/citizenship-naturalization-anki-bundle",
    },
    official_sources: [
      { label: "USCIS civics study materials", url: "https://www.uscis.gov/citizenship/find-study-materials-and-resources" },
      { label: "GOV.UK Life in the UK Test", url: "https://www.gov.uk/life-in-the-uk-test" },
      { label: "IRCC citizenship", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship.html" },
      { label: "Home Affairs citizenship", url: "https://immi.homeaffairs.gov.au/citizenship" },
      { label: "BAMF", url: "https://www.bamf.de" },
      { label: "service-public.fr", url: "https://www.service-public.fr" },
    ],
    domain_weights: [
      { domain: "Germany — Leben in Deutschland", weight: "1 of 6 decks" },
      { domain: "France — naturalisation civics", weight: "1 of 6 decks" },
      { domain: "UK — Life in the UK", weight: "1 of 6 decks" },
      { domain: "Canada — Discover Canada themes", weight: "1 of 6 decks" },
      { domain: "Australia — Our Common Bond themes", weight: "1 of 6 decks" },
      { domain: "United States — USCIS civics", weight: "1 of 6 decks" },
    ],
    high_yield_facts: [
      "Take the free country readiness check first — the Anki bundle is for daily repair of weak civics domains.",
      "Language certificates (DELF, Goethe, IELTS, etc.) are separate products from civics Anki.",
      "Swiss Staatskunde is a separate Swiss Citizenship Anki Bundle (DE/FR/IT), not part of the six-country pack.",
      "Always verify current official handbooks and pass rules on the government site for your destination country.",
    ],
    candidate_qa: [
      {
        q: "Which countries are in the Citizenship & Naturalization Anki Bundle?",
        a: "Germany (Leben in Deutschland), France, the UK (Life in the UK), Canada, Australia, and the United States — six separate .apkg decks in one download.",
      },
      {
        q: "Does this bundle include Swiss citizenship?",
        a: "No. Swiss federal Staatskunde is the separate Swiss Citizenship Anki Bundle in German, French, and Italian.",
      },
      {
        q: "Should I buy the bundle or take a free mock first?",
        a: "Take the free country readiness check first. Use the report to decide which civics domains to drill in Anki.",
      },
    ],
    trademark_note:
      "Government exam names and marks belong to their respective authorities. UniPrep2Go products are independent study aids.",
  },
  "swiss-citizenship": {
    examKey: "swiss-citizenship",
    pageHeading: "Swiss Naturalisation Staatskunde — Facts & Prep",
    intro:
      "Swiss ordinary naturalisation includes federal Staatskunde plus canton and commune requirements. UniPrep2Go offers free DE/FR/IT readiness checks and a three-language Anki bundle — independent prep, not SEM material.",
    exam_facts: {
      exam_name: "Swiss ordinary naturalisation — federal Staatskunde (plus canton/commune)",
      administered_by: "State Secretariat for Migration (SEM) / cantons and communes",
      delivery: "Federal knowledge themes plus local canton/commune requirements (format varies by canton)",
      verify_at_url: "https://www.sem.admin.ch",
    },
    official_sources: [
      { label: "SEM — Swiss migration / naturalisation", url: "https://www.sem.admin.ch" },
    ],
    domain_weights: [
      { domain: "Federal institutions and geography", weight: "Staatskunde theme" },
      { domain: "History and society", weight: "Staatskunde theme" },
      { domain: "Canton / commune local knowledge", weight: "Local requirement" },
    ],
    high_yield_facts: [
      "Federal Staatskunde is separate from fide / Swiss residency language evidence.",
      "Canton and commune can add local questions or interviews — verify your commune.",
      "UniPrep2Go ships German, French, and Italian federal readiness checks plus a three-language Anki bundle.",
      "Language decks (French/German) soft-help fide vocabulary but do not replace Staatskunde.",
    ],
    candidate_qa: [
      {
        q: "Does the French DELF deck cover Swiss citizenship?",
        a: "No. DELF-style language decks help vocabulary (including soft fide overlap). Swiss civics is the Swiss Citizenship Anki Bundle and the DE/FR/IT readiness checks.",
      },
      {
        q: "Where do I verify official Swiss naturalisation rules?",
        a: "Start with SEM (sem.admin.ch) and your canton/commune naturalisation office — local steps vary.",
      },
    ],
    trademark_note: "SEM and Swiss Confederation marks belong to Swiss authorities. Not affiliated with or endorsed by SEM.",
  },
  servsafe: {
    examKey: "servsafe",
    pageHeading: "ServSafe Manager Certification Exam — Facts & Prep",
    intro:
      "The ServSafe Manager exam certifies food protection managers in the United States. This page summarizes exam structure and food-safety facts plus independent UniPrep2Go study products (not official ServSafe or National Restaurant Association material).",
    exam_facts: {
      exam_name: "ServSafe Food Protection Manager Certification Examination",
      administered_by: "National Restaurant Association (ServSafe program)",
      question_count: "90 multiple-choice (80 scored + 10 unscored pilot)",
      scored_count: "80",
      time_limit: "2 hours",
      passing_score:
        "70% (56 of 80 scored questions) per current ServSafe Manager FAQ",
      delivery: "Computer-based at approved test providers or online proctoring (where available)",
      verify_at_url: "https://www.servsafe.com/ServSafe-Manager/Get-Certified",
    },
    official_sources: [
      { label: "ServSafe Manager certification", url: "https://www.servsafe.com/ServSafe-Manager" },
      {
        label: "ServSafe Manager Get Certified",
        url: "https://www.servsafe.com/ServSafe-Manager/Get-Certified",
      },
      {
        label: "ServSafe Manager FAQs (passing score)",
        url: "https://www.servsafe.com/ServSafe-Manager/FAQs",
      },
      {
        label: "ServSafe Examinee Handbook (PDF)",
        url: "https://www.servsafe.com/ServSafe/media/ServSafe/Documents/SSFS-Examinee-Handbook.pdf",
      },
    ],
    domain_weights: [
      { domain: "Foodborne Microorganisms and Contamination", weight: "Exam domain" },
      { domain: "Foodborne Illness and Prevention", weight: "Exam domain" },
      { domain: "Personal Hygiene", weight: "Exam domain" },
      { domain: "Purchasing, Receiving, and Storage", weight: "Exam domain" },
      { domain: "Preparation, Cooking, and Serving", weight: "Exam domain" },
      { domain: "Facilities, Cleaning, and Sanitizing", weight: "Exam domain" },
      { domain: "Pest Management", weight: "Exam domain" },
      { domain: "Regulatory Compliance and HACCP", weight: "Exam domain" },
    ],
    high_yield_facts: [
      "The temperature danger zone for TCS food is 41°F to 135°F (5°C to 57°C).",
      "Cold TCS food must be held at 41°F (5°C) or below.",
      "Hot TCS food must be held at 135°F (57°C) or above.",
      "Cross-contamination is the transfer of pathogens from one surface or food to another.",
      "Sanitizing reduces pathogens on a cleaned surface to safe levels; cleaning must precede sanitizing.",
      "The internal cooking temperature for poultry is 165°F (74°C) for less than 1 second (instantaneous).",
      "HACCP is a systematic approach to identifying, evaluating, and controlling food safety hazards.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ServSafe Manager exam?",
        a: "90 multiple-choice in 2 hours — 80 scored operational items plus 10 unscored pilot items mixed through the form.",
      },
      {
        q: "What score do you need to pass ServSafe Manager?",
        a: "The current ServSafe FAQ sets the pass mark at 70% (56 of 80 scored questions). Verify at servsafe.com before scheduling.",
      },
      {
        q: "What is the food temperature danger zone?",
        a: "41°F to 135°F (5°C to 57°C) — the range where pathogens can grow quickly in TCS food.",
      },
    ],
  },
  "cfa-level-1": {
    examKey: "cfa-level-1",
    pageHeading: "CFA Level 1 Exam — Facts, Topic Weights & Prep",
    intro:
      "The CFA Level 1 exam is administered by CFA Institute for investment professionals. This page summarizes structure, the 2027 topic weights read on cfainstitute.org on 23 November 2026, and independent UniPrep2Go study products (not official CFA Institute material).",
    exam_facts: {
      exam_name: "CFA Level 1",
      administered_by: "CFA Institute",
      question_count: "180 multiple-choice (two 90-question sessions)",
      scored_count: "180",
      time_limit:
        "4 hours 30 minutes total — two 135-minute sessions of 90 questions each, optional break",
      passing_score: "No fixed passing score published; CFA Institute sets the MPS each cycle",
      delivery: "Computer-based at Prometric test centers",
      outline_effective_date: "2027 Level I topic outline (CFA Institute)",
      verify_at_url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam",
    },
    official_sources: [
      {
        label: "CFA Level I exam overview",
        url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam",
      },
      {
        label: "CFA Program curriculum and topic weights",
        url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam",
      },
    ],
    domain_weights: [
      { domain: "Ethical and Professional Standards", weight: "10–15%" },
      { domain: "Quantitative Methods", weight: "11–14%" },
      { domain: "Economics", weight: "6–9%" },
      { domain: "Financial Statement Analysis", weight: "11–14%" },
      { domain: "Corporate Finance", weight: "6–9%" },
      { domain: "Equities", weight: "11–14%" },
      { domain: "Fixed Income", weight: "11–14%" },
      { domain: "Derivatives and Risk Management", weight: "6–9%" },
      { domain: "Alternative Investments", weight: "6–9%" },
      { domain: "Portfolio Construction", weight: "8–12%" },
    ],
    high_yield_facts: [
      "In the 2027 Level I outline, Ethical and Professional Standards is 10–15%, down from 15–20%. Quantitative Methods is 11–14%, up from 6–9%.",
      "FIFO assumes the first units purchased are sold first; LIFO is not permitted under IFRS.",
      "Duration measures the sensitivity of a bond's price to a change in yield.",
      "The CAPM relates expected return to systematic risk (beta).",
      "Derivatives include forwards, futures, options, and swaps — each with distinct payoff profiles.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on CFA Level 1?",
        a: "180 multiple-choice questions split across two 90-question sessions (4 hours 30 minutes total with optional break).",
      },
      {
        q: "What are the CFA Level 1 topic weights?",
        a: "2027 Level I weights, read on cfainstitute.org on 23 November 2026: Ethical and Professional Standards 10–15%, Quantitative Methods 11–14%, Economics 6–9%, Financial Statement Analysis 11–14%, Corporate Finance 6–9%, Equities 11–14%, Fixed Income 11–14%, Derivatives and Risk Management 6–9%, Alternative Investments 6–9%, Portfolio Construction 8–12%.",
      },
      {
        q: "Is there a fixed passing score for CFA Level 1?",
        a: "No published cutoff. CFA Institute sets the minimum passing score (MPS) after each exam administration.",
      },
    ],
    trademark_note:
      "CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.",
  },
  "frm-part-1": {
    examKey: "frm-part-1",
    pageHeading: "FRM Part 1 Exam — Facts, Topic Weights & Prep",
    intro:
      "FRM Part 1 is the first of two exams for the Financial Risk Manager certification administered by GARP. This page summarizes structure, topic weights, and independent UniPrep2Go study products (not official GARP material).",
    exam_facts: {
      exam_name: "Financial Risk Manager (FRM) Part 1",
      administered_by: "Global Association of Risk Professionals (GARP)",
      question_count: "100 equally weighted multiple-choice questions",
      scored_count: "100",
      time_limit: "4 hours",
      passing_score: "No fixed passing score published; GARP sets the cutoff each cycle",
      delivery: "Computer-based at Pearson VUE test centers",
      outline_effective_date: "2026 FRM Learning Objectives (GARP)",
      verify_at_url: "https://www.garp.org/frm/program-exams",
    },
    official_sources: [
      { label: "GARP — FRM exam information", url: "https://www.garp.org/frm/program-exams" },
      {
        label: "GARP — 2026 FRM Learning Objectives",
        url: "https://www.garp.org/landing/frm-learning-objectives",
      },
    ],
    domain_weights: [
      { domain: "Foundations of Risk Management", weight: "20%" },
      { domain: "Quantitative Analysis", weight: "20%" },
      { domain: "Financial Markets and Products", weight: "30%" },
      { domain: "Valuation and Risk Models", weight: "30%" },
    ],
    high_yield_facts: [
      "Value at Risk (VaR) estimates the maximum loss over a horizon at a given confidence level.",
      "Delta measures the sensitivity of an option's price to the underlying asset price.",
      "Credit risk is the risk of loss from a counterparty's failure to meet contractual obligations.",
      "Basel frameworks set capital requirements for banking institutions.",
      "Expected shortfall (CVaR) averages losses beyond the VaR threshold.",
      "Passing Part I alone is not certification — you must pass Part II and submit two years of relevant work experience.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on FRM Part 1?",
        a: "100 equally weighted multiple-choice questions in 4 hours.",
      },
      {
        q: "What are the FRM Part 1 topic weights?",
        a: "Foundations of Risk Management (20%), Quantitative Analysis (20%), Financial Markets and Products (30%), Valuation and Risk Models (30%).",
      },
      {
        q: "Do you need to pass FRM Part 1 before Part 2?",
        a: "Yes. Candidates must pass Part 1 before Part 2 can be graded.",
      },
      {
        q: "When are the FRM exams in 2027?",
        a: "Per GARP (garp.org/frm/exam-logistics, checked 2026-10-31): May 2027 Part I is May 8–13 and Part II is May 15–17. August 2027 Part I is the morning sessions and Part II the afternoon sessions on Aug 13–14. November 2027 Part I is Nov 13–18 and Part II is Nov 20–22. Early registration for the May window opens 1 Dec 2026.",
      },
    ],
  },
  "cfa-level-2": {
    examKey: "cfa-level-2",
    pageHeading: "CFA Level 2 Exam — Facts, Topic Weights & Prep",
    intro:
      "The CFA Level 2 exam uses vignette-based item sets for investment professionals who passed Level 1. This page summarizes exam structure, topic weights, and independent UniPrep2Go study products (not official CFA Institute material).",
    exam_facts: {
      exam_name: "CFA Level 2",
      administered_by: "CFA Institute",
      question_count:
        "88 multiple-choice questions in 22 vignette-based item sets (11 item sets per session, 4 questions each)",
      scored_count: "80 scored (20 item sets); 2 trial item sets (8 questions) are unscored",
      time_limit: "4 hours 24 minutes total (two 132-minute sessions with an optional break)",
      passing_score: "No fixed passing score published; CFA Institute sets the MPS each cycle",
      delivery: "Computer-based at Prometric test centers",
      outline_effective_date: "2026 Level II topic outline (CFA Institute)",
      verify_at_url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-ii-exam",
    },
    official_sources: [
      {
        label: "CFA Level II exam overview",
        url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-ii-exam",
      },
      {
        label: "CFA Institute mock exam and practice questions",
        url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/mock-exam-and-practice-questions",
      },
    ],
    domain_weights: [
      { domain: "Ethical and Professional Standards", weight: "10–15%" },
      { domain: "Quantitative Methods", weight: "5–10%" },
      { domain: "Economics", weight: "5–10%" },
      { domain: "Financial Statement Analysis", weight: "10–15%" },
      { domain: "Corporate Finance", weight: "5–10%" },
      { domain: "Equities", weight: "10–15%" },
      { domain: "Fixed Income", weight: "10–15%" },
      { domain: "Derivatives and Risk Management", weight: "5–10%" },
      { domain: "Alternative Investments", weight: "5–10%" },
      { domain: "Portfolio Construction", weight: "10–15%" },
    ],
    high_yield_facts: [
      "Level 2 tests application in vignettes — formulas must be tied to a short case, not recalled in isolation.",
      "FCFF = NI + NCC + Int(1 − t) − FCInv − WCInv; FCFE = NI + NCC − FCInv − WCInv + Net Borrowing.",
      "Pension accounting (IFRS vs U.S. GAAP) and intercorporate investments are core FSA vignette topics.",
      "Arbitrage-free fixed income valuation and binomial trees appear frequently in fixed income item sets.",
      "Ethics at Level 2 emphasizes the Code and Standards applied to portfolio management and research conflicts.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on CFA Level 2?",
        a: "88 multiple-choice questions in 22 vignette-based item sets — 11 item sets per session, 4 questions each. 20 item sets are scored; 2 are unscored trial sets.",
      },
      {
        q: "How long is the CFA Level 2 exam?",
        a: "Two 132-minute sessions (4 hours 24 minutes total), plus an optional break between sessions.",
      },
      {
        q: "What format is CFA Level 2?",
        a: "Vignette-based item sets — each mini-case has several linked multiple-choice questions; not standalone one-liners like Level 1.",
      },
      {
        q: "What are the CFA Level 2 topic weights?",
        a: "Ten topics; Financial Statement Analysis, Equities, Fixed Income, Portfolio Construction, and Ethical and Professional Standards are each 10–15%; Quantitative Methods, Economics, Corporate Finance, Derivatives and Risk Management, and Alternative Investments are 5–10%.",
      },
    ],
    trademark_note:
      "CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.",
  },
  "cat4-level-d": {
    examKey: "cat4-level-d",
    pageHeading: "CAT4 Level D — Facts, Subtests & Prep (Year 7 / Grade 7)",
    intro:
      "CAT4 Level D is a cognitive abilities test from GL Assessment used for UK school admissions and benchmarking at ages 11:6–14:11. This page summarizes structure and subtests; independent UniPrep2Go materials cover four verbal and quantitative subtests only (not official GL Assessment material).",
    exam_facts: {
      exam_name: "Cognitive Abilities Test — Fourth Edition (CAT4) Level D",
      administered_by: "GL Assessment",
      question_count: "Multiple-choice across four batteries (exact count not published)",
      time_limit: "2 hours 15 minutes total (three 45-minute tests)",
      passing_score: "No pass/fail score; schools use Standard Age Scores (mean 100, SD 15) and stanines",
      delivery: "Paper or digital at participating schools (group administration)",
      outline_effective_date: "CAT4 Level D age band: 11 years 6 months to 14 years 11 months",
      verify_at_url: "https://www.gl-assessment.co.uk/products/cat4/",
    },
    official_sources: [
      {
        label: "GL Assessment CAT4 product page",
        url: "https://www.gl-assessment.co.uk/products/cat4/",
      },
    ],
    domain_weights: [
      { domain: "Verbal Reasoning — Verbal Classification", weight: "Verbal battery" },
      { domain: "Verbal Reasoning — Verbal Analogies", weight: "Verbal battery" },
      { domain: "Quantitative Reasoning — Number Analogies", weight: "Quantitative battery" },
      { domain: "Quantitative Reasoning — Number Series", weight: "Quantitative battery" },
      { domain: "Non-verbal Reasoning — Figure Classification & Matrices", weight: "Non-verbal battery (not in this product)" },
      { domain: "Spatial Ability — Figure Analysis & Recognition", weight: "Spatial battery (not in this product)" },
    ],
    whats_changed: [
      "CAT4 Level D targets students aged 11:6 to 14:11 (typically UK Year 7–9 / selective entry cohorts).",
      "Full CAT4 includes verbal, quantitative, non-verbal, and spatial batteries; this UniPrep2Go bundle covers the four verbal and quantitative subtests only.",
    ],
    high_yield_facts: [
      "Verbal analogies test word relationships (synonym, antonym, part-whole, category-member).",
      "Verbal classification groups words by a shared rule; the odd-one-out must break that rule.",
      "Number analogies require the same transformation between both pairs (e.g., ×2 then +1).",
      "Number series items follow a consistent rule across consecutive terms — check differences, ratios, and alternating patterns.",
      "CAT4 reports Standard Age Scores with a mean of 100 and standard deviation of 15 for age-normed comparison.",
    ],
    candidate_qa: [
      {
        q: "What age is CAT4 Level D for?",
        a: "Level D is designed for students aged 11 years 6 months to 14 years 11 months (commonly UK Year 7–9 selective entry).",
      },
      {
        q: "How long is the CAT4 test?",
        a: "Three tests of 45 minutes each — 2 hours 15 minutes total, plus practice examples that are not timed.",
      },
      {
        q: "What subtests are in CAT4 Level D?",
        a: "Four batteries: Verbal Reasoning (Classification, Analogies), Quantitative Reasoning (Number Analogies, Number Series), Non-verbal Reasoning, and Spatial Ability.",
      },
      {
        q: "Is there a passing score on CAT4?",
        a: "No universal pass mark. Schools interpret Standard Age Scores, stanines, and percentile ranks for admissions or placement.",
      },
    ],
    trademark_note: "CAT4 is a product of GL Assessment. Not affiliated with or endorsed by GL Assessment.",
  },
  "ib-biology-sl": {
    examKey: "ib-biology-sl",
    pageHeading: "IB Biology Standard Level — Exam Facts & Prep",
    intro:
      "IB Biology SL is assessed by the International Baccalaureate Organization through written papers and internal assessment. This page summarizes exam structure and syllabus themes plus independent UniPrep2Go study products (not official IBO material).",
    exam_facts: {
      exam_name: "IB Diploma Programme Biology — Standard Level",
      administered_by: "International Baccalaureate Organization (IBO)",
      question_count: "Paper 1: 30 MCQ; Paper 2: short-answer and extended response; Paper 3: practical/data questions",
      time_limit: "Paper 1: 45 min; Paper 2: 1 hr 15 min; Paper 3: 1 hr (SL)",
      passing_score: "Graded 1–7; grade boundaries set by IB each session",
      delivery: "School-administered IB examinations in May or November sessions",
      verify_at_url: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/biology/",
    },
    official_sources: [
      {
        label: "IB Biology DP subject page",
        url: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/biology/",
      },
    ],
    domain_weights: [
      { domain: "Unity and Diversity", weight: "Core theme" },
      { domain: "Form and Function", weight: "Core theme" },
      { domain: "Interaction and Interdependence", weight: "Core theme" },
      { domain: "Continuity and Change", weight: "Core theme" },
    ],
    high_yield_facts: [
      "Alpha-glucose forms starch and glycogen; beta-glucose forms cellulose with 1–4 glycosidic bonds.",
      "Cellulose microfibrils gain tensile strength from hydrogen bonding between parallel beta-glucose chains.",
      "Enzymes lower activation energy; rate depends on substrate concentration, temperature, and pH.",
      "DNA replication is semi-conservative; transcription produces mRNA from a DNA template.",
      "Photosynthesis light-dependent reactions occur in thylakoids; Calvin cycle in the stroma.",
    ],
    candidate_qa: [
      {
        q: "How is IB Biology SL assessed?",
        a: "Three written papers at SL (MCQ, structured/data response, and practical-style questions) plus internal assessment (IA) marked by teachers and moderated by IB.",
      },
      {
        q: "How long is IB Biology SL Paper 1?",
        a: "45 minutes for 30 multiple-choice questions (20% of final grade at SL).",
      },
      {
        q: "What is the difference between IB Biology SL and HL?",
        a: "HL includes additional topics, more Paper 2/3 time, and an extra HL-only Paper 3 section; SL covers shared core themes only.",
      },
    ],
    trademark_note:
      "International Baccalaureate and IB are registered trademarks of the International Baccalaureate Organization.",
  },
  gmat: {
    examKey: "gmat",
    pageHeading: "GMAT Exam — 2026 Structure, SuperScore & Prep",
    intro:
      "The current GMAT Exam (GMAC) is the only GMAT delivery in 2026: three equally weighted 45-minute sections — Quantitative Reasoning, Verbal Reasoning, and Data Insights — totaling 64 questions in 2 hours 15 minutes (optional 10-minute break). GMAC retired the “Focus Edition” product name on 1 July 2024; score reports still distinguish this edition from the retired 10th Edition (200–800). Independent UniPrep2Go prep — not GMAC material.",
    exam_facts: {
      exam_name: "GMAT Exam (current edition; formerly marketed as GMAT Focus Edition)",
      administered_by: "Graduate Management Admission Council (GMAC)",
      question_count: "64 questions total (21 Quantitative + 23 Verbal + 20 Data Insights)",
      scored_count: "64",
      time_limit: "2 hours 15 minutes test time (optional 10-minute break; section order is flexible)",
      scoring_scale: "Total score 205–805 (10-point intervals, ending in 5); section scores 60–90 each",
      passing_score: "No pass/fail score — schools set their own score expectations",
      delivery: "Computer-based at Pearson VUE test centers or online proctored (verify current options at mba.com)",
      outline_effective_date: "Current GMAT Exam (legacy 10th Edition retired 31 January 2024; Focus name retired 1 July 2024). GMAT SuperScore live on Official Score Reports since 12 August 2026.",
      verify_at_url: "https://www.mba.com/exams/gmat-exam/about/exam-structure",
    },
    official_sources: [
      {
        label: "GMAC — GMAT exam structure",
        url: "https://www.mba.com/exams/gmat-exam/about/exam-structure",
      },
      {
        label: "GMAC — GMAT scores",
        url: "https://www.mba.com/exams/gmat-exam/scores",
      },
      {
        label: "GMAC — GMAT exam overview",
        url: "https://www.mba.com/exams/gmat-exam",
      },
    ],
    domain_weights: [
      { domain: "Quantitative Reasoning", weight: "33% of total score (21 questions, 45 minutes)" },
      { domain: "Verbal Reasoning", weight: "33% of total score (23 questions, 45 minutes)" },
      { domain: "Data Insights", weight: "33% of total score (20 questions, 45 minutes)" },
    ],
    whats_changed: [
      "Legacy GMAT 10th Edition (AWA + IR + Quant + Verbal, 200–800) retired January 31, 2024. The current three-section GMAT is the only delivery.",
      "On 1 July 2024 GMAC dropped the “GMAT Focus Edition” marketing name; Official Score Reports label this edition “GMAT Exam (Focus Edition)” vs “GMAT Exam (10th Edition).” Structure did not change with the rename.",
      "Sentence Correction is gone. Quant has no dedicated geometry. Data Sufficiency lives only in Data Insights (not Quant). No AWA essay.",
      "GMAT SuperScore has been live since 12 August 2026: GMAC automatically combines your best Quant, Verbal, and Data Insights section scores across valid current-edition attempts into an extra 205–805 composite on the Official Score Report (you cannot opt out). It does not replace the attempt you send.",
      "Select section order; bookmark and change up to three answers per section (verify at mba.com).",
    ],
    high_yield_facts: [
      "All three sections contribute equally to the 205–805 total.",
      "On-screen calculator is Data Insights only — not Quant.",
      "Unanswered questions incur a score penalty — finish each 45-minute section.",
      "Verbal is Reading Comprehension + Critical Reasoning only (no Sentence Correction).",
      "GMAT SuperScore (since 12 Aug 2026) uses only unexpired current-edition attempts — not 10th Edition scores.",
      "Official scores typically arrive within 3–5 days.",
    ],
    candidate_qa: [
      {
        q: "How long is the GMAT and how many questions are on it?",
        a: "64 questions in 2 hours 15 minutes: Quantitative Reasoning (21 q / 45 min), Verbal Reasoning (23 q / 45 min), and Data Insights (20 q / 45 min), plus an optional 10-minute break. Section order is your choice.",
      },
      {
        q: "What is GMAT SuperScore?",
        a: "Since 12 August 2026, GMAC automatically combines your highest Quant, Verbal, and Data Insights section scores across valid current-edition attempts into an additional 205–805 composite on Official Score Reports. You cannot opt out. Schools still also see the single-attempt score you send. Verify details at mba.com.",
      },
      {
        q: "Is UniPrep’s GMAT bank the old Focus-launch dump?",
        a: "No. The UniPrep mock and Anki bank were rewritten October 2026 for the current GMAT: no Sentence Correction, no Quant geometry, Data Sufficiency only in Data Insights. 200 unique cards — not a 400-card padded clone. Independent prep — not GMAC material.",
      },
    ],
    trademark_note:
      "GMAT is a registered trademark of the Graduate Management Admission Council (GMAC).",
  },
  "sat": {
    examKey: "sat",
    pageHeading: "Digital SAT — Sections, Scoring & Prep Facts",
    intro:
      "The Digital SAT is College Board's college admissions exam. It reports two section scores — Reading and Writing and Math — that combine to a 400–1600 total. This page summarizes official structure and scoring; UniPrep2Go products are independent prep (not College Board material).",
    exam_facts: {
      exam_name: "Digital SAT",
      administered_by: "College Board",
      question_count: "98 questions total (54 Reading and Writing + 44 Math)",
      scored_count: "98",
      time_limit: "2 hours 14 minutes (64 minutes Reading and Writing + 70 minutes Math, plus a 10-minute break)",
      scoring_scale: "Total 400–1600; section scores 200–800 each for Reading and Writing and Math",
      passing_score: "No pass/fail score — colleges set their own expectations; many still use section and total benchmarks",
      delivery: "Digital adaptive (Bluebook app) at test centers or school-day administrations — verify current options at satsuite.collegeboard.org",
      outline_effective_date: "Digital SAT Suite (international digital rollout complete; U.S. digital SAT from 2024)",
      verify_at_url: "https://satsuite.collegeboard.org/sat/whats-on-the-test/structure",
    },
    official_sources: [
      {
        label: "College Board — How the SAT is structured",
        url: "https://satsuite.collegeboard.org/sat/whats-on-the-test/structure",
      },
      {
        label: "College Board — Understanding SAT scores (PDF)",
        url: "https://satsuite.collegeboard.org/media/pdf/sat-sd-understanding-scores.pdf",
      },
      {
        label: "College Board — SAT Suite overview",
        url: "https://satsuite.collegeboard.org/sat",
      },
    ],
    domain_weights: [
      {
        domain: "Reading and Writing",
        weight: "Section score 200–800 (54 questions, 64 minutes; domains: Information and Ideas, Craft and Structure, Expression of Ideas, Standard English Conventions)",
      },
      {
        domain: "Math",
        weight: "Section score 200–800 (44 questions, 70 minutes; domains: Algebra, Advanced Math, Problem-Solving and Data Analysis, Geometry and Trigonometry)",
      },
    ],
    whats_changed: [
      "Paper SAT with separate Reading, Writing and Language, and Math (calculator / no-calculator) sections was replaced by the Digital SAT Suite.",
      "Scores still combine to 400–1600, but only two section scores are reported: Reading and Writing and Math.",
      "Each section uses two adaptive modules; Module 2 difficulty depends on Module 1 performance.",
      "Reading and Writing uses short passages with one question each; Math allows a built-in calculator throughout.",
      "College Board score reports also show performance across eight content domains inside the two sections.",
    ],
    high_yield_facts: [
      "Official scoring is two axes — Reading and Writing and Math — not a single blended percentage alone.",
      "Total score = Reading and Writing section score + Math section score (each 200–800).",
      "Content domains (four in RW, four in Math) appear on the score report for skills insight but are not separate section scores.",
      "Unanswered questions hurt — pacing to finish each module matters.",
      "Bluebook practice tests from College Board remain the closest full-length adaptive simulation.",
      "SAT scores are typically valid for five years for college applications (verify school policies).",
    ],
    candidate_qa: [
      {
        q: "How is the Digital SAT scored?",
        a: "You receive two section scores — Reading and Writing and Math — each from 200 to 800. They add up to a total score from 400 to 1600.",
      },
      {
        q: "How long is the Digital SAT and how many questions are on it?",
        a: "98 questions in 2 hours 14 minutes: Reading and Writing (54 questions, 64 minutes) and Math (44 questions, 70 minutes), plus a 10-minute break between sections.",
      },
      {
        q: "Is the Digital SAT adaptive?",
        a: "Yes. Each section has two modules. How you perform on Module 1 determines whether Module 2 is easier or harder.",
      },
      {
        q: "Does UniPrep2Go sell a Digital SAT Anki deck?",
        a: "Yes. The Digital SAT Anki Deck is a live $11 uniprep2go.study checkout .apkg with 160 unique cards (88 Reading and Writing + 72 Math) from the same validated bank as the 49-question / 70-minute readiness check (free 25-question version). It is not a waitlist product. Bluebook remains the official adaptive full-length practice.",
      },
    ],
    trademark_note:
      "SAT and College Board are trademarks of the College Board. UniPrep2Go is not affiliated with or endorsed by the College Board.",
  },
  "gre": {
    examKey: "gre",
    pageHeading: "GRE General Test — Sections, Scoring & Prep Facts",
    intro:
      "The GRE General Test is ETS's graduate admissions exam. It reports Verbal Reasoning and Quantitative Reasoning scores from 130–170 each, plus Analytical Writing from 0–6. This page summarizes official structure; UniPrep2Go products are independent prep (not ETS material).",
    exam_facts: {
      exam_name: "GRE General Test",
      administered_by: "ETS (Educational Testing Service)",
      question_count: "1 Analytical Writing task + 54 objective questions (27 Verbal + 27 Quantitative)",
      scored_count: "All Verbal and Quantitative questions contribute to section scores; Writing scored separately",
      time_limit: "1 hour 58 minutes total (Writing 30 min; Verbal 41 min across two sections; Quant 47 min across two sections)",
      scoring_scale: "Verbal 130–170; Quantitative 130–170; Analytical Writing 0–6 (half-point increments)",
      passing_score: "No pass/fail score — graduate programs set their own expectations for Verbal, Quant, and Writing",
      delivery: "Computer-delivered at test centers or at home (where offered) — verify current options at ets.org/gre",
      outline_effective_date: "Shorter GRE General Test format (from September 22, 2023)",
      verify_at_url: "https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html",
    },
    official_sources: [
      {
        label: "ETS — GRE General Test structure",
        url: "https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html",
      },
      {
        label: "ETS — Getting your GRE scores",
        url: "https://www.ets.org/gre/test-takers/general-test/scores/get-scores.html",
      },
      {
        label: "ETS — GRE General Test overview",
        url: "https://www.ets.org/gre/test-takers/general-test.html",
      },
    ],
    domain_weights: [
      {
        domain: "Verbal Reasoning",
        weight: "Section score 130–170 (27 questions across two adaptive sections: Text Completion, Sentence Equivalence, Reading Comprehension)",
      },
      {
        domain: "Quantitative Reasoning",
        weight: "Section score 130–170 (27 questions across two adaptive sections: arithmetic, algebra, geometry, data analysis; on-screen calculator)",
      },
      {
        domain: "Analytical Writing",
        weight: "Separate 0–6 score — one Analyze an Issue essay (30 minutes); not part of UniPrep2Go MCQ readiness check",
      },
    ],
    whats_changed: [
      "From September 22, 2023 the GRE General Test shortened to about 1 hour 58 minutes.",
      "Analytical Writing dropped from two tasks to one Analyze an Issue task.",
      "Verbal and Quant each use 12 + 15 question sections (27 total per measure) with section-level adaptive difficulty.",
      "Verbal and Quant score scales remain 130–170; Writing remains 0–6.",
    ],
    high_yield_facts: [
      "Official reportable MCQ axes are Verbal and Quant (130–170 each) — treat them as separate scores, not one blended percentage.",
      "Section 2 difficulty depends on Section 1 performance within each measure.",
      "No guessing penalty — answer every question.",
      "Analytical Writing is scored separately and is not included in MCQ practice banks.",
      "ETS PowerPrep remains the closest official full-length adaptive practice.",
    ],
    candidate_qa: [
      {
        q: "How is the GRE General Test scored?",
        a: "You receive Verbal and Quantitative scores from 130 to 170 each, plus an Analytical Writing score from 0 to 6. Programs usually review all three.",
      },
      {
        q: "How long is the GRE and how many questions are on it?",
        a: "About 1 hour 58 minutes: one 30-minute Issue essay, 27 Verbal questions (41 minutes), and 27 Quantitative questions (47 minutes).",
      },
      {
        q: "Is the GRE adaptive?",
        a: "Yes for Verbal and Quant — section-level adaptive. How you do on the first section of a measure affects the difficulty of the second section.",
      },
    ],
    trademark_note:
      "GRE® is a registered trademark of ETS. UniPrep2Go is not affiliated with or endorsed by ETS.",
  },
  "parapro": {
    examKey: "parapro",
    pageHeading: "ParaPro Assessment — Exam Facts & Prep",
    intro:
      "The ETS ParaPro Assessment (test code 1755) measures reading, writing, and mathematics skills for instructional paraprofessionals. This page summarizes official structure; UniPrep2Go products are independent prep (not ETS exam material).",
    exam_facts: {
      exam_name: "ParaPro Assessment (1755)",
      administered_by: "Educational Testing Service (ETS)",
      question_count: "90 selected-response questions across reading, writing, and mathematics",
      scored_count: "90 (some forms may include unscored pretest items — verify current Study Companion)",
      time_limit: "150 minutes",
      scoring_scale: "Scaled score reported by ETS",
      passing_score:
        "Cut scores are set by states and districts, not by ETS. Verify the score your employer or state requires",
      delivery: "Computer-delivered (in-person or at-home options — verify at ets.org/parapro)",
      outline_effective_date: "ParaPro Assessment Study Companion (verify current PDF at ets.org)",
      verify_at_url: "https://www.ets.org/parapro/test-takers/about/prepare.htm.html",
    },
    official_sources: [
      {
        label: "ETS — Prepare for the ParaPro Assessment",
        url: "https://www.ets.org/parapro/test-takers/about/prepare.htm.html",
      },
      {
        label: "ETS — ParaPro Assessment Study Companion (PDF)",
        url: "https://www.ets.org/pdfs/parapro/1755.pdf",
      },
      {
        label: "ETS — ParaPro TestPrep hub",
        url: "https://parapro.ets.org/testprep.html",
      },
    ],
    domain_weights: [
      { domain: "Reading", weight: "~1/3 of items — skills + classroom application" },
      { domain: "Writing", weight: "~1/3 of items — skills + classroom application" },
      { domain: "Mathematics", weight: "~1/3 of items — skills + classroom application" },
    ],
    high_yield_facts: [
      "About two-thirds of items in each subject test basic skills; about one-third apply those skills in a classroom context.",
      "There is no penalty for guessing on selected-response items.",
      "Official free Study Companion PDF includes sample questions; interactive practice tests may be paid.",
      "Retake waiting periods and fees vary — verify current ETS bulletin before registering.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ParaPro Assessment?",
        a: "90 selected-response questions in 150 minutes across reading, writing, and math.",
      },
      {
        q: "What is a passing ParaPro score?",
        a: "ETS reports a scaled score. The passing score is set by the state or district, so confirm the score your employer requires.",
      },
      {
        q: "Is UniPrep2Go's ParaPro check the official exam?",
        a: "No. The UniPrep2Go 60-question readiness check (free 25-question version) is drawn from a 300-question bank and is independent practice — not ETS exam material. The Anki deck is Exam Pass $25 (lifetime) for 220 cards from that bank.",
      },
    ],
    trademark_note:
      "ParaPro® and Praxis® are trademarks of ETS. UniPrep2Go is not affiliated with or endorsed by ETS.",
  },
  "cscs": {
    examKey: "cscs",
    pageHeading: "NSCA CSCS — Exam Facts & Prep",
    intro:
      "The NSCA Certified Strength and Conditioning Specialist (CSCS) exam is two separately scored sections for people who program training for athletes. This page summarizes the handbook effective 1 July 2026. UniPrep2Go products are independent prep (not NSCA exam material) and are not a personal-trainer CPT exam.",
    exam_facts: {
      exam_name: "Certified Strength and Conditioning Specialist (CSCS)",
      administered_by: "National Strength and Conditioning Association (NSCA)",
      question_count:
        "Two sections: Scientific Foundations 95 items (80 scored + 15 non-scored) and Practical/Applied 125 items (110 scored + 15 non-scored)",
      scored_count: "80 on Scientific Foundations and 110 on Practical/Applied",
      time_limit: "1.5 hours for Scientific Foundations and 2.5 hours for Practical/Applied",
      scoring_scale: "Scaled score from 1 to 100 on each section",
      passing_score:
        "Scaled score of 70 or higher on each section. A scaled 70 is not 70 percent of the items correct.",
      delivery: "Computer-based. Practical/Applied includes 30–40 video or image items.",
      outline_effective_date: "NSCA Certification Handbook effective 1 July 2026",
      verify_at_url:
        "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/",
    },
    official_sources: [
      {
        label: "NSCA — CSCS exam description",
        url: "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/",
      },
      {
        label: "NSCA — Certification Handbook (PDF)",
        url: "https://www.nsca.com/globalassets/certification/certification-pdfs/certification-handbook.pdf",
      },
    ],
    domain_weights: [
      { domain: "Exercise science", weight: "48 of 80 scored Scientific Foundations items" },
      { domain: "Sport psychology", weight: "20 of 80 scored Scientific Foundations items" },
      { domain: "Nutrition", weight: "12 of 80 scored Scientific Foundations items" },
      { domain: "Program design", weight: "44 of 110 scored Practical/Applied items" },
      { domain: "Exercise technique", weight: "28 of 110 scored Practical/Applied items" },
      { domain: "Program implementation", weight: "22 of 110 scored Practical/Applied items" },
      { domain: "Organization and administration", weight: "16 of 110 scored Practical/Applied items" },
    ],
    high_yield_facts: [
      "Both sections must be passed. A failed section is retaken within one year of the first exam date.",
      "Practical/Applied includes 30–40 video or image items. The UniPrep check is text only.",
      "UniPrep’s 60-question / 75-minute session draws equally from four topics, not at the official domain weights.",
      "The 70% mark on the UniPrep check is a readiness target. It is not the official scaled score of 70.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the CSCS exam?",
        a: "Scientific Foundations has 95 items in 1.5 hours. Practical/Applied has 125 items in 2.5 hours. Each section includes 15 non-scored items.",
      },
      {
        q: "What is a passing CSCS score?",
        a: "A scaled score of 70 or higher on each section. The scale runs from 1 to 100 and is not a percent correct.",
      },
      {
        q: "Is UniPrep2Go's CSCS check the official exam?",
        a: "No. The UniPrep2Go 60-question readiness check (free 25-question version) is drawn from a 250-question bank and has no video items. The Anki deck is Exam Pass $25 (lifetime) for 250 cards from that bank. Neither is NSCA exam material.",
      },
    ],
    trademark_note:
      "CSCS® is a trademark of the National Strength and Conditioning Association. UniPrep2Go is not affiliated with or endorsed by the NSCA.",
  },
  "pmp": {
    examKey: "pmp",
    pageHeading: "PMP — Domains, Scoring & Prep Facts",
    intro:
      "The Project Management Professional (PMP) certification is administered by PMI. The 2026 Exam Content Outline organizes the exam into three domains — People, Process, and Business Environment — and PMI reports performance by domain. This page summarizes official structure; UniPrep2Go products are independent prep (not PMI exam material).",
    exam_facts: {
      exam_name: "Project Management Professional (PMP)",
      administered_by: "Project Management Institute (PMI)",
      question_count: "180 questions total (170 scored + 10 unscored pretest)",
      scored_count: "170",
      time_limit: "240 minutes (4 hours) with two 10-minute breaks under the July 2026 format",
      scoring_scale: "Domain performance levels across People, Process, and Business Environment (PMI does not publish a fixed percentage cut score)",
      passing_score: "No published fixed pass percentage — candidates must meet PMI's psychometric standard and review domain performance on the score report",
      delivery: "Computer-based testing at Pearson VUE centers or online proctored (verify current options at pmi.org)",
      outline_effective_date: "PMP Examination Content Outline 2026 (live from July 9, 2026)",
      verify_at_url: "https://www.pmi.org/certifications/project-management-pmp",
    },
    official_sources: [
      {
        label: "PMI — PMP certification overview",
        url: "https://www.pmi.org/certifications/project-management-pmp",
      },
      {
        label: "PMI — PMP Examination Content Outline 2026 (PDF)",
        url: "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf",
      },
      {
        label: "PMI — Certification handbook",
        url: "https://www.pmi.org/certifications/certification-resources/handbook",
      },
    ],
    domain_weights: [
      {
        domain: "People",
        weight: "33% of exam items (leadership, team performance, conflict, stakeholder engagement)",
      },
      {
        domain: "Process",
        weight: "41% of exam items (delivery approach, planning, quality, risk, schedule, budget, changes)",
      },
      {
        domain: "Business Environment",
        weight: "26% of exam items (strategy alignment, compliance, benefits, governance, external factors)",
      },
    ],
    whats_changed: [
      "From July 9, 2026 the ECO rebalances domains to People 33%, Process 41%, Business Environment 26% (Business Environment rises sharply from 8%).",
      "Exam timing moves to 240 minutes with 170 scored and 10 pretest items (still 180 total).",
      "Approach mix shifts toward roughly 40% predictive and 60% adaptive/agile plus hybrid items across domains.",
      "PMBOK Guide 8th Edition supports the outline as a reference; the ECO remains the exam blueprint.",
    ],
    high_yield_facts: [
      "Study and diagnose by the three ECO domains — PMI reports domain performance, not a single public cut score.",
      "Business Environment is much heavier in 2026 — value delivery, compliance, and organizational strategy matter more than older outlines suggested.",
      "Predictive, agile, and hybrid approaches appear across all three domains rather than as a separate domain.",
      "Situational judgment dominates: choose the next best action that protects agreements, baselines, and value.",
      "Eligibility requires documented project leadership experience and 35 contact hours (or CAPM) — verify current rules at pmi.org.",
    ],
    candidate_qa: [
      {
        q: "How is the PMP exam scored?",
        a: "PMI uses a psychometric passing standard and reports performance by domain (People, Process, and Business Environment). There is no official published percentage cut score.",
      },
      {
        q: "What are the PMP domain weights in 2026?",
        a: "People 33%, Process 41%, and Business Environment 26% under the 2026 Exam Content Outline that went live July 9, 2026.",
      },
      {
        q: "How long is the PMP exam and how many questions are on it?",
        a: "180 questions in 240 minutes: 170 scored and 10 unscored pretest questions, with two 10-minute breaks under the July 2026 format.",
      },
    ],
    trademark_note:
      "PMP, PMI, and PMBOK are trademarks of the Project Management Institute. UniPrep2Go is not affiliated with or endorsed by PMI.",
  },
  "epa-608": {
    examKey: "epa-608",
    pageHeading: "EPA Section 608 Technician Certification — Facts, Types & Prep",
    intro:
      "EPA Section 608 certification is required under the Clean Air Act for HVAC technicians who maintain, service, repair, or dispose of equipment that could release refrigerants. This page summarizes the Core and Type I–III exam structure; UniPrep2Go products are independent prep (not U.S. EPA exam material).",
    exam_facts: {
      exam_name: "EPA Section 608 Technician Certification",
      administered_by: "U.S. Environmental Protection Agency (via EPA-approved certifying organizations)",
      question_count: "100 multiple-choice for Universal (25 Core + 25 Type I + 25 Type II + 25 Type III)",
      scored_count: "25 per section taken (sections scored independently)",
      time_limit: "Varies by certifying organization; many providers allow ~30 minutes per 25-question section",
      scoring_scale: "Percent correct per section (independent section scores)",
      passing_score: "Minimum 18 of 25 correct (72%) in each section taken; Core must pass for any certification",
      delivery: "Closed-book proctored exam at approved testing organizations (in-person or online proctored — verify with your certifier)",
      outline_effective_date: "Section 608 refrigerant management regulations (verify current AIM Act / HFC rules at epa.gov)",
      verify_at_url: "https://www.epa.gov/section608/section-608-technician-certification",
    },
    official_sources: [
      {
        label: "EPA — Section 608 technician certification",
        url: "https://www.epa.gov/section608/section-608-technician-certification",
      },
      {
        label: "EPA — Stationary Refrigeration and Air Conditioning",
        url: "https://www.epa.gov/section608",
      },
      {
        label: "EPA Section 608 preparatory manual (reference outline)",
        url: "https://www.epa.gov/section608/section-608-technician-certification",
      },
    ],
    domain_weights: [
      { domain: "Core", weight: "25 questions — ozone depletion, Clean Air Act, Montreal Protocol, recovery, safety, shipping" },
      { domain: "Type I (Small Appliances)", weight: "25 questions — appliances with ≤5 lb refrigerant (typically sealed systems)" },
      { domain: "Type II (High-Pressure)", weight: "25 questions — residential/commercial AC, heat pumps, high-pressure equipment" },
      { domain: "Type III (Low-Pressure)", weight: "25 questions — low-pressure centrifugal chillers and similar systems" },
    ],
    whats_changed: [
      "AIM Act (2020) and subsequent EPA rules phase down HFC production and consumption — verify current substitute refrigerant and leak-repair requirements at epa.gov.",
      "New flammable (A2L) refrigerants require additional safety training and handling rules beyond legacy CFC/HCFC/HFC content — confirm current EPA guidance before exam day.",
      "Section 608 certification does not expire, but technicians must follow current regulations regardless of original test date.",
    ],
    high_yield_facts: [
      "Venting refrigerant to the atmosphere is illegal — recovery is required before opening or disposing of systems.",
      "Core section must pass before any Type certification counts; Universal requires passing Core plus Types I, II, and III.",
      "Each section is graded independently: 18 correct out of 25 (72%) is the common passing threshold per section.",
      "Type I covers small appliances; Type II covers high-pressure systems; Type III covers low-pressure chillers.",
      "Recovery cylinders must be DOT-approved, labeled by refrigerant type, and not overfilled past 80% capacity by weight.",
      "Leak repair thresholds and timelines differ by system charge size — high-pressure commercial rules are heavily tested on Type II.",
    ],
    candidate_qa: [
      {
        q: "What is the EPA 608 Anki deck?",
        a: "UniPrep2Go’s EPA 608 Anki deck is a 200-card .apkg covering Core, Type I, Type II, and Type III with explanations and common-mistake notes. Pair it with the free timed readiness check (25Q free / 40Q full). Independent study aid — not EPA exam material.",
      },
      {
        q: "How many questions are on the EPA 608 Universal exam?",
        a: "100 multiple-choice questions total: 25 in Core, 25 in Type I, 25 in Type II, and 25 in Type III. Each section is scored separately.",
      },
      {
        q: "What score do you need to pass EPA 608?",
        a: "You need at least 18 of 25 correct (72%) in every section you take. Failing one section does not invalidate a passing score in another, but Core must pass for any certification.",
      },
      {
        q: "Does EPA 608 certification expire?",
        a: "EPA Section 608 technician certification does not expire, but you must comply with current refrigerant regulations and handling requirements.",
      },
    ],
  },
  "bms-bas": {
    examKey: "bms-bas",
    pageHeading: "Building Management System (BMS) / BAS — Facts, Credentials & Prep",
    intro:
      "Building Management Systems (BMS) and Building Automation Systems (BAS) control HVAC, lighting, and plant equipment in commercial buildings. There is no single U.S. federal BMS licensing exam — technicians typically combine protocol knowledge (BACnet), vendor platform training, and field commissioning experience. This page summarizes verifiable industry structure; UniPrep2Go products are independent prep (not Tridium or BACnet International certification material).",
    exam_facts: {
      exam_name: "Building Automation System (BAS / BMS) technician credentials",
      administered_by:
        "No unified national exam — common paths include Tridium Niagara 4 Technical Certification Program (TCP), manufacturer training (e.g., Siemens, Johnson Controls, Schneider), and BACnet International education",
      question_count:
        "Varies by credential (e.g., Tridium Niagara 4 TCP: 5-day course with practical final assessment on Day 5 — not a standalone multiple-choice licensure exam)",
      time_limit: "Varies by certifying organization (Niagara 4 TCP is typically a full-day practical lab exam after four training days)",
      scoring_scale: "Pass/fail or completion certificate per vendor program — no universal scaled score",
      passing_score: "No single passing score — employer and project requirements vary (verify with your training provider)",
      delivery: "Instructor-led training with hands-on labs; some providers offer remote proctored Niagara 4 TCP (verify with Tridium University or authorized partners)",
      outline_effective_date: "ASHRAE Standard 135-2024 (BACnet); ASHRAE Guideline 36 high-performance sequences (verify current edition at ashrae.org)",
      verify_at_url: "https://www.bacnetinternational.org/",
    },
    official_sources: [
      {
        label: "BACnet International — protocol and BTL product certification program",
        url: "https://www.bacnetinternational.org/",
      },
      {
        label: "BACnet Testing Laboratories (BTL) — product conformance listing",
        url: "https://btl.org/",
      },
      {
        label: "ASHRAE — Standard 135 (BACnet) and professional development",
        url: "https://www.ashrae.org/professional-development",
      },
      {
        label: "Tridium — Niagara platform training (verify TCP availability at Tridium University)",
        url: "https://www.tridium.com/",
      },
    ],
    domain_weights: [
      { domain: "BACnet protocol and networking", weight: "Objects, services, MS/TP, IP, BBMD, device profiles (B-ASC, B-BC, B-OWS, etc.)" },
      { domain: "HVAC control sequences", weight: "AHU/VAV/chiller/boiler logic, setpoints, PID, ASHRAE Guideline 36 sequences" },
      { domain: "BMS platform operations", weight: "Alarms, trends/histories, schedules, graphics, user roles, backups" },
      { domain: "Integration and commissioning", weight: "Point-to-point checkout, Modbus and multi-protocol drivers, troubleshooting, documentation" },
    ],
    whats_changed: [
      "ASHRAE published BACnet Standard 135-2024 — verify current revision for object definitions and networking features at ashrae.org.",
      "BACnet Secure Connect (BACnet/SC) adoption is increasing for IT-friendly building networks — confirm current deployment guidance at bacnetinternational.org.",
      "BTL (BACnet Testing Laboratories) certifies products, not individuals — job requirements often cite BTL-Listed devices plus vendor technician credentials.",
      "Tridium Niagara 4 remains a widely requested integration platform credential; TCP format and delivery vary by authorized training partner.",
    ],
    high_yield_facts: [
      "BACnet is ASHRAE Standard 135 — the open protocol for building automation interoperability; BTL Listing applies to products, not people.",
      "Common BACnet device profiles include B-ASC (application specific controller), B-AAC (advanced application controller), B-BC (building controller), and B-OWS (operator workstation).",
      "BBMD (BACnet Broadcast Management Device) enables BACnet/IP communication across IP subnets.",
      "COV (Change of Value) reporting reduces polling traffic compared with constant read requests.",
      "Niagara 4 TCP is a 5-day instructor-led program ending with a practical station-configuration assessment — not a generic multiple-choice licensure test.",
      "Commissioning includes verifying I/O mapping, alarm routing, sequence logic, and as-built documentation before turnover.",
    ],
    candidate_qa: [
      {
        q: "Is there one official BMS technician license exam in the United States?",
        a: "No single federal BAS/BMS license exists. Employers typically require vendor platform training (e.g., Tridium Niagara 4 TCP), manufacturer certifications, and demonstrated BACnet and HVAC controls competency.",
      },
      {
        q: "What is BTL certification — can a technician get BTL certified?",
        a: "BTL certifies BACnet products for protocol conformance, administered by BACnet International. Individuals are not BTL-certified; technicians work with BTL-Listed devices and pursue vendor or training credentials instead.",
      },
      {
        q: "What is Tridium Niagara 4 TCP?",
        a: "The Niagara 4 Technical Certification Program is a multi-day Tridium training path with hands-on labs and a practical final assessment, commonly requested for BMS integrator and controls engineer roles.",
      },
    ],
  },
  "leed-green-associate": {
    examKey: "leed-green-associate",
    pageHeading: "LEED Green Associate — Exam Facts, Domains & Prep",
    intro:
      "The LEED Green Associate credential from USGBC/GBCI demonstrates general knowledge of green building and LEED project support. This page summarizes official exam structure; UniPrep2Go products are independent prep (not USGBC exam material).",
    exam_facts: {
      exam_name: "LEED Green Associate",
      administered_by: "Green Business Certification Inc. (GBCI) / U.S. Green Building Council (USGBC)",
      question_count: "100 multiple-choice (includes unscored pretest items per GBCI policy — verify current handbook)",
      scored_count: "100-item form (pretest items not identified during exam)",
      time_limit: "2 hours test time (plus optional tutorial and survey at Prometric)",
      scoring_scale: "125–200 scaled score",
      passing_score: "170 scaled score (minimum competency threshold)",
      delivery: "Prometric test center or online remote proctored exam",
      outline_effective_date: "LEED v5 exam: v4 testing ended April 26, 2026; the final v5 Green Associate exam has been live since September 2026 (English only)",
      verify_at_url: "https://www.usgbc.org/credentials/leed-green-associate",
    },
    official_sources: [
      {
        label: "USGBC — LEED Green Associate credential",
        url: "https://www.usgbc.org/credentials/leed-green-associate",
      },
      {
        label: "GBCI — exam results and passing score",
        url: "https://support.usgbc.org/hc/en-us/articles/6826371188371-Exam-Results",
      },
      {
        label: "LEED Green Associate candidate handbook (USGBC GitBook)",
        url: "https://usgbc.gitbook.io/leed-candidate-handbooks/leed-green-associate-candidate-handbook",
      },
    ],
    domain_weights: [
      { domain: "LEED Process", weight: "15 questions — USGBC/GBCI roles, rating system structure, certification process, v5 impact areas" },
      { domain: "Integrative Process Planning and Assessments", weight: "6 questions — early assessments, systems thinking, team members" },
      { domain: "Location and Transportation", weight: "9 questions — site selection, transportation demand management, equitable development" },
      { domain: "Sustainable Sites", weight: "8 questions — site assessment, habitat, heat island, light pollution, rainwater" },
      { domain: "Water Efficiency", weight: "10 questions — outdoor and indoor water use, metering, leak detection" },
      { domain: "Energy and Atmosphere", weight: "15 questions — loads, efficiency, renewables, performance management, refrigerants, decarbonization" },
      { domain: "Materials and Resources", weight: "11 questions — life-cycle impacts, embodied carbon, declarations, reuse, waste" },
      { domain: "Indoor Environmental Quality", weight: "11 questions — indoor air, lighting, sound, thermal conditions" },
    ],
    whats_changed: [
      "GBCI publishes annual exam updates; verify the current LEED Green Associate candidate handbook before scheduling.",
      "The exam is now based entirely on LEED v5: v4 testing ended April 26, 2026, the v5 beta ran April 28–June 30, 2026, and the final v5 exam (scores shown at completion) launched in September 2026. Domain question counts sum to 85; the rest of the 100 items are unscored.",
      "LEED Green Associates must complete 15 continuing education hours every 2 years to maintain the credential.",
    ],
    high_yield_facts: [
      "Passing score is 170 on a 125–200 scale for all GBCI LEED professional exams.",
      "LEED Green Associate is the prerequisite credential for LEED AP specialty exams.",
      "LEED AP combined exams require passing both Green Associate and specialty parts in the same application period.",
      "Three failed attempts within 12 months triggers a 90-day waiting period before re-registering (GBCI retake policy).",
      "Exam fee is typically $200 for USGBC members and $250 for non-members (verify current pricing at usgbc.org).",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the LEED Green Associate exam?",
        a: "100 multiple-choice questions in a 2-hour period at Prometric (plus optional tutorial and survey time).",
      },
      {
        q: "What score do you need to pass the LEED Green Associate exam?",
        a: "A scaled score of 170 or higher on the 125–200 scale.",
      },
      {
        q: "Do I need experience to sit for the LEED Green Associate exam?",
        a: "No formal prerequisites — the credential is designed for professionals newer to LEED and green building.",
      },
    ],
    trademark_note:
      "LEED and USGBC are registered trademarks of the U.S. Green Building Council. GBCI is a registered trademark of Green Business Certification Inc.",
  },
  "leed-ap-om": {
    examKey: "leed-ap-om",
    pageHeading: "LEED AP O+M — Domains, Scoring & Prep Facts",
    intro:
      "LEED AP Operations + Maintenance is a GBCI specialty credential for professionals who improve performance of existing buildings through operations and maintenance. The specialty exam is 100 multiple-choice questions in 2 hours with a scaled passing score of 170/200. UniPrep2Go products are independent prep (not USGBC/GBCI material).",
    exam_facts: {
      exam_name: "LEED AP Operations + Maintenance (LEED AP O+M)",
      administered_by: "GBCI (Green Business Certification Inc.) / USGBC",
      question_count: "100 multiple-choice questions (specialty exam)",
      scored_count: "Includes scored items; unscored pretest items may appear",
      time_limit: "2 hours for the specialty exam",
      scoring_scale: "125–200 scaled score",
      passing_score: "170 out of 200",
      delivery: "Prometric test center or online remote proctoring — verify current options at usgbc.org / gbci.org",
      outline_effective_date: "LEED v5: USGBC says exams are now available for LEED v5 (usgbc.org gives no v4 end or v5 beta dates)",
      verify_at_url: "https://www.usgbc.org/credentials/leed-ap",
    },
    official_sources: [
      {
        label: "USGBC — LEED AP with specialty",
        url: "https://www.usgbc.org/credentials/leed-ap",
      },
      {
        label: "USGBC — About the LEED AP with specialty exam",
        url: "https://support.usgbc.org/hc/en-us/articles/4404371728019-About-the-LEED-AP-with-specialty-exam",
      },
      {
        label: "USGBC — LEED v5 exam information",
        url: "https://support.usgbc.org/hc/en-us/articles/29656794179987-LEED-v5-exam-information",
      },
    ],
    domain_weights: [
      { domain: "LEED Process", weight: "10 questions — MPRs, certification cycle, addenda, innovation/pilot" },
      { domain: "Integrative Process Planning and Assessments", weight: "10 questions — CFR/O+M plan, resilience, human impact, worker safety" },
      { domain: "Location and Transportation", weight: "8 questions — sustainable transportation performance, TDM, EVs, bike infrastructure" },
      { domain: "Sustainable Sites", weight: "5 questions — heat island, light pollution, bird collision" },
      { domain: "Water Efficiency", weight: "7 questions — metering, water use intensity, advanced metering" },
      { domain: "Energy and Atmosphere", weight: "21 questions — energy monitoring, commissioning, refrigerants, GHG, renewables (heaviest domain)" },
      { domain: "Materials and Resources", weight: "7 questions — waste diversion and reduction strategies" },
      { domain: "Indoor Environmental Quality", weight: "17 questions — ventilation, IAQ, green cleaning, IPM, occupant experience" },
    ],
    whats_changed: [
      "The LEED AP O+M exam is moving to LEED v5; USGBC says exams are now available for LEED v5. Domain question counts sum to 85; the rest of the 100 items are unscored.",
      "O+M emphasizes performance periods, ongoing reporting, and existing-building operations rather than new-construction design credits.",
      "Energy and Atmosphere and Indoor Environmental Quality remain the heaviest specialty domains for O+M.",
    ],
    high_yield_facts: [
      "Specialty exam: 100 MCQ in 2 hours; scaled pass 170/200.",
      "Active LEED Green Associate is required for the specialty-only registration path.",
      "Study operations performance periods, metering, retro-/monitoring-based commissioning, waste diversion, and IAQ operations — not BD+C design modeling alone.",
      "Primary v5 reference: LEED v5 Reference Guide for Operations and Maintenance (July 2026 edition); confirm the current handbook for your test date.",
    ],
    candidate_qa: [
      {
        q: "What is the LEED AP O+M passing score?",
        a: "A scaled score of 170 out of 200 on the 100-question specialty exam.",
      },
      {
        q: "How is LEED AP O+M different from LEED AP BD+C?",
        a: "O+M focuses on operating and maintaining existing buildings. BD+C focuses on design and construction of new buildings and major renovations.",
      },
      {
        q: "Do I need LEED Green Associate first?",
        a: "Yes for the specialty-only path. Some candidates can sit a combined GA + AP exam where offered — confirm current GBCI options.",
      },
    ],
    trademark_note:
      "LEED® and USGBC® are trademarks of the U.S. Green Building Council. GBCI® is a trademark of Green Business Certification Inc. UniPrep2Go is not affiliated with or endorsed by USGBC or GBCI.",
  },
  "leed-ap-bd-c": {
    examKey: "leed-ap-bd-c",
    pageHeading: "LEED AP BD+C — Exam Facts, Credit Categories & Prep",
    intro:
      "LEED AP with specialty Building Design + Construction (BD+C) validates advanced knowledge of LEED for new construction and major renovation projects. Requires an active LEED Green Associate. UniPrep2Go products are independent prep (not USGBC material).",
    exam_facts: {
      exam_name: "LEED AP Building Design + Construction (BD+C)",
      administered_by: "Green Business Certification Inc. (GBCI) / U.S. Green Building Council (USGBC)",
      question_count: "100 multiple-choice specialty exam (LEED Green Associate required separately unless taking combined exam)",
      scored_count: "100-item specialty form",
      time_limit: "2 hours specialty exam time (4 hours 20 minutes total for combined GA + AP exam)",
      scoring_scale: "125–200 scaled score",
      passing_score: "170 scaled score on the specialty exam (and on GA if taking combined exam)",
      delivery: "Prometric test center or online remote proctored",
      outline_effective_date: "LEED v5: USGBC says exams are now available for LEED v5 (usgbc.org gives no v4 end or v5 beta dates)",
      verify_at_url: "https://www.usgbc.org/credentials/leed-ap-build-design-construction",
    },
    official_sources: [
      {
        label: "USGBC — LEED AP BD+C credential",
        url: "https://www.usgbc.org/credentials/leed-ap-build-design-construction",
      },
      {
        label: "GBCI — exam results and passing score",
        url: "https://support.usgbc.org/hc/en-us/articles/6826371188371-Exam-Results",
      },
      {
        label: "LEED AP with Specialty candidate handbook (v5 specifications)",
        url: "https://usgbc.gitbook.io/leed-candidate-handbooks/leed-ap-with-specialty-candidate-handbook",
      },
    ],
    domain_weights: [
      { domain: "LEED Process", weight: "7 questions — MPRs, Platinum requirements, boundaries, 40/60 rule, occupancy" },
      { domain: "Integrative Process Planning and Assessments", weight: "8 questions — integrative design, Core and Shell, climate resilience, human impact, carbon assessment" },
      { domain: "Location and Transportation", weight: "8 questions — development constraints, connectivity, transit, TDM, EV supply equipment" },
      { domain: "Sustainable Sites", weight: "9 questions — site assessment, construction pollution, habitat, lighting, heat island, rainwater, open space" },
      { domain: "Water Efficiency", weight: "9 questions — irrigation, fixtures, process water, reuse, metering, leak detection" },
      { domain: "Energy and Atmosphere", weight: "18 questions — performance, electrification, renewables, refrigerants, commissioning, metering, grid interaction" },
      { domain: "Materials and Resources", weight: "13 questions — whole-building LCA, low-embodied-carbon procurement, reuse, stewardship, waste" },
      { domain: "Indoor Environmental Quality", weight: "13 questions — thermal, sound, lighting/daylight, biophilia, construction IAQ, ventilation" },
    ],
    whats_changed: [
      "Other LEED AP specialties (O+M, ID+C, Homes, ND) use separate exams — BD+C is for new construction and major renovation.",
      "The v5 AP specialty beta is English-only and not offered as a combined GA + AP exam; beta scores arrive after the beta closes.",
      "LEED APs must earn 30 continuing education hours every 2 years to maintain the credential (with GA maintenance requirements).",
    ],
    high_yield_facts: [
      "You must hold an active LEED Green Associate before earning LEED AP BD+C (unless passing both in one combined sitting).",
      "BD+C applies to new construction and major renovation of commercial and institutional buildings.",
      "Prerequisites (P) must be met before corresponding credits (C) can be earned on real LEED projects — exam questions test this logic.",
      "Minimum program requirements and rating system selection (LEED v5 BD+C: New Construction, Core and Shell; the 40/60 rule) frame many exam scenarios.",
      "Regional priority and impact area concepts appear across multiple credit categories.",
    ],
    candidate_qa: [
      {
        q: "What is the difference between LEED Green Associate and LEED AP BD+C?",
        a: "Green Associate is the broad entry credential; LEED AP BD+C is an advanced specialty focused on design and construction projects.",
      },
      {
        q: "How long is the LEED AP BD+C exam?",
        a: "100 multiple-choice questions in 2 hours for the specialty-only exam.",
      },
      {
        q: "Are there other LEED AP specialties besides BD+C?",
        a: "Yes — O+M (operations), ID+C (interior), Homes, and ND (neighborhood) each have separate specialty exams.",
      },
    ],
    trademark_note:
      "LEED and USGBC are registered trademarks of the U.S. Green Building Council. GBCI is a registered trademark of Green Business Certification Inc.",
  },
  "well-ap": {
    examKey: "well-ap",
    pageHeading: "WELL Accredited Professional (WELL AP) — Exam Facts, Concepts & Prep",
    intro:
      "The WELL Accredited Professional (WELL AP) credential from IWBI demonstrates expertise in the WELL Building Standard and human health in the built environment. GBCI administers the exam on behalf of IWBI. UniPrep2Go products are independent prep (not IWBI exam material).",
    exam_facts: {
      exam_name: "WELL Accredited Professional (WELL AP)",
      administered_by: "Green Business Certification Inc. (GBCI) on behalf of the International WELL Building Institute (IWBI)",
      question_count: "115 multiple-choice (100 scored + 15 unscored pilot questions)",
      scored_count: "100",
      time_limit: "2 hours 30 minutes",
      scoring_scale: "125–200 scaled score",
      passing_score: "170 scaled score",
      delivery: "Prometric test centers or Prometric ProProctor remote proctoring (verify at wellcertified.com)",
      outline_effective_date: "WELL AP exam based on WELL Building Standard v2 (verify current candidate handbook at support.wellcertified.com)",
      verify_at_url: "https://support.wellcertified.com/hc/en-us/articles/25696901381015-WELL-AP-overview",
    },
    official_sources: [
      {
        label: "IWBI — WELL AP overview",
        url: "https://support.wellcertified.com/hc/en-us/articles/25696901381015-WELL-AP-overview",
      },
      {
        label: "IWBI — Get to know the WELL AP exam",
        url: "https://support.wellcertified.com/hc/en-us/articles/25696922685079-Get-to-know-the-WELL-AP-exam",
      },
      {
        label: "WELL AP candidate handbook (PDF)",
        url: "https://www.usgbc.org/sites/default/files/2023-02/WELL%20AP%20Candidate%20Handbook.pdf",
      },
    ],
    domain_weights: [
      { domain: "Air", weight: "11 scored questions" },
      { domain: "Water", weight: "9 scored questions" },
      { domain: "Nourishment", weight: "10 scored questions" },
      { domain: "Light", weight: "9 scored questions" },
      { domain: "Movement", weight: "7 scored questions" },
      { domain: "Thermal Comfort", weight: "7 scored questions" },
      { domain: "Sound", weight: "8 scored questions" },
      { domain: "Materials", weight: "9 scored questions" },
      { domain: "Mind", weight: "9 scored questions" },
      { domain: "Community", weight: "9 scored questions" },
      { domain: "WELL Certification and WELL Portfolio", weight: "12 scored questions" },
    ],
    whats_changed: [
      "WELL AP exam v2 includes a project scenario embedded in the exam session — not available before test day.",
      "A second embedded PDF provides selected WELL v2 reference tables; review 'Get to know the WELL AP exam' content before scheduling.",
      "Exam registration fee was reduced to $299 USD (verify current pricing at wellcertified.com).",
      "WELL APs must complete continuing education requirements to maintain the credential (verify current CE rules in the candidate handbook).",
      "After three unsuccessful exam attempts, candidates must wait 90 days before registering again.",
    ],
    high_yield_facts: [
      "Passing score is 170 on the 125–200 scale — same scaled scoring model as LEED professional exams.",
      "WELL Certification and Portfolio (12 questions) and Air (11 questions) are the highest-weight knowledge domains.",
      "Exam is closed book but includes embedded scenario and reference PDFs — know how to navigate them quickly.",
      "Cognitive levels tested: recall, application, and analysis — scenario-based questions require linking concepts to project context.",
      "No formal prerequisites, but IWBI recommends exposure to health and well-being in the built environment and prior WELL project experience.",
      "You have 12 months from registration to schedule and sit the exam via Prometric.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the WELL AP exam?",
        a: "115 multiple-choice questions in 2.5 hours — 100 scored plus 15 unscored pilot questions randomly distributed.",
      },
      {
        q: "What score do you need to pass the WELL AP exam?",
        a: "A scaled score of at least 170 on the 125–200 scale.",
      },
      {
        q: "Is the WELL AP exam open book?",
        a: "It is closed book, but the exam session includes embedded PDFs — a project scenario and selected WELL v2 reference material you can consult during the test.",
      },
      {
        q: "What is the difference between LEED AP and WELL AP?",
        a: "LEED AP credentials (USGBC/GBCI) focus on environmental sustainability and green building rating systems. WELL AP (IWBI/GBCI) focuses on human health and well-being in buildings via the WELL Building Standard — separate exams and credentials.",
      },
      {
        q: "What WELL v2 concepts are tested?",
        a: "Eleven knowledge domains: Air, Water, Nourishment, Light, Movement, Thermal Comfort, Sound, Materials, Mind, Community, plus WELL Certification and Portfolio process.",
      },
    ],
    trademark_note:
      "WELL, WELL AP, and IWBI are trademarks of the International WELL Building Institute. GBCI is a registered trademark of Green Business Certification Inc.",
  },
  cem: {
    examKey: "cem",
    pageHeading: "Certified Energy Manager (CEM) — Exam Facts, Body of Knowledge & Prep",
    intro:
      "The Certified Energy Manager (CEM) credential from the Association of Energy Engineers (AEE) recognizes expertise in optimizing energy use across facilities and industrial systems. This page summarizes official exam structure; UniPrep2Go products are independent prep (not AEE exam material).",
    exam_facts: {
      exam_name: "Certified Energy Manager (CEM)",
      administered_by: "Association of Energy Engineers (AEE)",
      question_count: "130 multiple-choice and true/false (120 scored + 10 unscored pretest items)",
      scored_count: "120",
      time_limit: "4 hours",
      scoring_scale: "0–1,040 scaled score",
      passing_score: "700 scaled score",
      delivery: "Proctored at AEE-approved seminars, testing centers, or remote proctoring (verify at aeecenter.org)",
      outline_effective_date: "U.S. CEM Body of Knowledge & Study Guide (verify current version at aeecenter.org)",
      verify_at_url: "https://www.aeecenter.org/certifications/certified-energy-manager",
    },
    official_sources: [
      {
        label: "AEE — Certified Energy Manager certification",
        url: "https://www.aeecenter.org/certifications/certified-energy-manager",
      },
      {
        label: "AEE — CEM Body of Knowledge & Study Guide (PDF)",
        url: "https://www.aeecenter.org/wp-content/uploads/2024/03/CEM-BodyofKnowledge_StudyGuide_1.8.pdf",
      },
      {
        label: "AEE — CEM certification handbook",
        url: "https://www.aeecenter.org/wp-content/uploads/2024/03/CEMHandbook-2.15.pdf",
      },
    ],
    domain_weights: [
      { domain: "Energy and Sustainability Policies, Codes, and Standards", weight: "6–8%" },
      { domain: "Energy Rates, Tariffs, and Supply Options", weight: "5–7%" },
      { domain: "Energy Audits and Instrumentation", weight: "7–11%" },
      { domain: "Energy Accounting and Economics", weight: "6–10%" },
      { domain: "Electrical Power Systems and Motors", weight: "7–11%" },
      { domain: "Lighting Systems", weight: "5–7%" },
      { domain: "HVAC Systems and Building Envelope", weight: "10–16%" },
      { domain: "Building Automation, Controls and AI Systems", weight: "6–10%" },
      { domain: "Energy Storage Systems", weight: "3–5%" },
      { domain: "Boiler and Steam Systems", weight: "4–6%" },
      { domain: "Distributed Generation & Renewable Energy", weight: "4–6%" },
      { domain: "Industrial Systems", weight: "6–8%" },
      { domain: "Operations, Maintenance and Commissioning", weight: "7–11%" },
      { domain: "ESPC and Measurement & Verification", weight: "3–5%" },
    ],
    whats_changed: [
      "AEE requires completion of an approved preparatory seminar (live, virtual, or self-paced) before sitting for the CEM exam — verify current requirements.",
      "CEM recertification is required every 3 years with continuing education and a maintenance fee.",
      "Exam is open book — printed references and notes in a binder allowed; computers and phones prohibited during the exam.",
    ],
    high_yield_facts: [
      "Passing score is 700 on a 0–1,040 scaled score — not a simple percentage.",
      "HVAC Systems and Building Envelope is the highest-weight subject area (up to 16% of scored content).",
      "No penalty for wrong answers — answer every question on the 130-item form.",
      "AEE offers a paid 65-question / 2-hour self-evaluation exam (section pass/fail, no item-level answers — verify at aeecenter.org).",
      "Non-programmable calculator permitted; programmable calculators and exam software on personal devices are prohibited.",
      "CEM application file must be completed within 3 years of passing the exam or the process restarts.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the CEM exam?",
        a: "130 questions in 4 hours — 120 scored plus 10 unscored pretest items randomly placed on the form.",
      },
      {
        q: "What score do you need to pass the CEM exam?",
        a: "A scaled score of at least 700 on the 0–1,040 scale.",
      },
      {
        q: "Is the CEM exam open book?",
        a: "Yes — open book and open notes with printed materials in a binder; verify prohibited items in the current AEE handbook.",
      },
    ],
  },
  "ashrae-certifications": {
    examKey: "ashrae-certifications",
    pageHeading: "ASHRAE Certifications — BCxP, BEMP, BEAP, CHD, HBDP, HFDP, OPMP Facts & Prep",
    intro:
      "ASHRAE offers seven ANSI-accredited personnel certification programs (ISO/IEC 17024) for building energy, commissioning, HVAC design, and operations professionals. Each credential has its own eligibility requirements, exam blueprint, and passing score. UniPrep2Go products are independent prep (not ASHRAE exam material).",
    exam_facts: {
      exam_name: "ASHRAE Personnel Certification Programs (BCxP, BEAP, BEMP, CHD, HBDP, HFDP, OPMP)",
      administered_by: "American Society of Heating, Refrigerating and Air-Conditioning Engineers (ASHRAE)",
      question_count:
        "Most exams: 115 multiple-choice (100 scored + 15 pretest); BCxP: 130 items (120 scored + 10 pretest); HFDP: same 115-item form with 2-hour time limit",
      scored_count: "100 (BCxP: 120 scored items)",
      time_limit: "2.5 hours for most exams; 2 hours for HFDP; BCxP uses extended form — verify candidate guidebook",
      scoring_scale: "Raw score out of scored items; pass point set per credential via Angoff methodology",
      passing_score:
        "Varies by credential — BCxP 83/120, BEAP 68/100, BEMP 69/100, CHD 70/100, HBDP 70/100, HFDP 72/100 (verify current FAQs at ashrae.org)",
      delivery: "Computer-based testing year-round through ASHRAE's exam provider (verify scheduling at ashrae.org)",
      outline_effective_date: "Each credential has a candidate guidebook and exam blueprint — verify current edition before scheduling",
      verify_at_url: "https://www.ashrae.org/professional-development/ashrae-certification/certification-faqs",
    },
    official_sources: [
      {
        label: "ASHRAE — Certification FAQs (exam format and passing scores)",
        url: "https://www.ashrae.org/professional-development/ashrae-certification/certification-faqs",
      },
      {
        label: "ASHRAE — Candidate guidebooks",
        url: "https://www.ashrae.org/professional-development/ashrae-certification/ashrae-certification-candidate-guidebooks",
      },
      {
        label: "ASHRAE — Official certification practice exams",
        url: "https://www.ashrae.org/professional-development/ashrae-certification/certification-exams/ashrae-certification-practice-exams",
      },
    ],
    domain_weights: [
      { domain: "BCxP — Building Commissioning Professional", weight: "Lead and manage commissioning processes (120 scored items, pass 83/120)" },
      { domain: "BEAP — Building Energy Assessment Professional", weight: "Assess building energy performance (100 scored, pass 68/100)" },
      { domain: "BEMP — Building Energy Modeling Professional", weight: "Energy modeling software, calibration, and interpretation (100 scored, pass 69/100)" },
      { domain: "CHD — Certified HVAC Designer", weight: "HVAC system design competency (100 scored, pass 70/100)" },
      { domain: "HBDP — High-Performance Building Design Professional", weight: "Integrated high-performance design (100 scored, pass 70/100)" },
      { domain: "HFDP — Healthcare Facility Design Professional", weight: "Healthcare HVAC and IEQ design (100 scored, pass 72/100, 2-hour exam)" },
      { domain: "OPMP — Operations and Performance Management Professional", weight: "Existing building operations and performance (100 scored — verify pass score at ashrae.org)" },
    ],
    whats_changed: [
      "All seven ASHRAE certification programs are accredited under ANSI/ISO/IEC 17024 — verify current ANAB listing at ashrae.org.",
      "BEMP exam content outline was updated with new tasks — an updated BEMP Study Guide was planned for Society Year 2025–26 (verify at ashrae.org).",
      "BCxP eligibility and PDH rules include updates for 2026 teaching credit limits — verify the current BCxP candidate guidebook.",
      "ASHRAE sells one 30-question practice exam each for CHD, BCxP, BEAP, BEMP, HBDP, and HFDP (one-time use, not required for eligibility). Its practice-exam page lists $49 while its certification FAQ still says $39 — confirm the price at checkout.",
      "OPMP is being sunsetted: ASHRAE says all OPMP certifications expire on December 31, 2027. Check ashrae.org before starting an OPMP application.",
    ],
    high_yield_facts: [
      "Most ASHRAE exams: 115 total items with 100 scored and 15 unidentified pretest questions interspersed throughout the form.",
      "BCxP is the exception: 130 items with 120 scored and 10 pretest items — highest pass threshold at 83/120.",
      "Cognitive levels tested: recall, application, and analysis — not memorization alone.",
      "Each credential has separate eligibility (education + years of experience) — verify the checklist in the candidate guidebook before applying.",
      "Certificants must earn Professional Development Hours (PDHs) to renew — requirements vary by credential (e.g., BCxP: 50 PDHs per 3-year cycle).",
      "ASHRAE Standard 90.1 (energy) and Guideline 36 (sequences of operation) underpin many exam blueprints across HBDP, OPMP, and BEMP.",
    ],
    candidate_qa: [
      {
        q: "How many ASHRAE personnel certifications are there?",
        a: "Seven ANSI-accredited programs: BCxP, BEAP, BEMP, CHD, HBDP, HFDP, and OPMP — each with a separate exam and eligibility requirements. ASHRAE also offers the newer Certified Decarbonization Professional (CDP), which our check does not cover. OPMP is being sunsetted: ASHRAE says all OPMP certifications expire on December 31, 2027.",
      },
      {
        q: "How long are ASHRAE certification exams?",
        a: "Most exams allow 2.5 hours for 115 items (100 scored). HFDP allows 2 hours. Non-native English speakers may request an additional 30 minutes.",
      },
      {
        q: "What score do you need to pass the BEMP exam?",
        a: "69 correct out of 100 scored items (per ASHRAE certification FAQs — verify current pass points before scheduling).",
      },
    ],
    trademark_note:
      "ASHRAE is a registered trademark of the American Society of Heating, Refrigerating and Air-Conditioning Engineers.",
  },
  cdcp: {
    examKey: "cdcp",
    pageHeading: "Certified Data Centre Professional (CDCP) — Exam Facts, Domains & Prep",
    intro:
      "The EXIN EPI Certified Data Centre Professional (CDCP) credential validates foundational knowledge of data centre facility infrastructure and operations. Accredited training through an EPI authorized partner is required before sitting the exam. UniPrep2Go products are independent prep (not EXIN or EPI exam material).",
    exam_facts: {
      exam_name: "EXIN EPI Certified Data Centre Professional (CDCP)",
      administered_by: "EXIN (accredited by EPI — Enterprise Products Integration)",
      question_count: "40 multiple-choice",
      scored_count: "40",
      time_limit: "60 minutes",
      passing_score: "68% (27 of 40 correct)",
      delivery: "Computer-based or paper-based at end of accredited EPI CDCP training course (verify delivery route with your training partner)",
      outline_effective_date: "EXIN EPI CDCP preparation guide (verify current edition at exin.com)",
      verify_at_url: "https://www.exin.com/technologies-software/exin-epi-data-centre-management/certified-data-centre-professional",
    },
    official_sources: [
      {
        label: "EXIN — Certified Data Centre Professional",
        url: "https://www.exin.com/technologies-software/exin-epi-data-centre-management/certified-data-centre-professional",
      },
      {
        label: "EPI — CDCP preparation guide (PDF)",
        url: "https://www.epi-certification.com/uploads/file/exam%20prep/english_preparation_guide_cdcp_201706__.pdf",
      },
      {
        label: "EPI — Certified Data Centre Professional training",
        url: "https://www.epi-ap.com/services/1/3/4/Certified_Data_Centre_Professional_(CDCP)",
      },
    ],
    domain_weights: [
      { domain: "Facilities — Mission Critical Site, Standards, Location & Building", weight: "~7.5% (3 of 40 questions)" },
      { domain: "Facilities — Raised Floor, Lighting, Racks, and Network Infrastructure", weight: "~17.5% (7 of 40)" },
      { domain: "Facilities — Power Infrastructure", weight: "15% (6 of 40)" },
      { domain: "Facilities — Electro Magnetic Fields (EMF)", weight: "5% (2 of 40)" },
      { domain: "Facilities — Cooling Infrastructure", weight: "10% (4 of 40)" },
      { domain: "Facilities — Water Supply", weight: "2.5% (1 of 40)" },
      { domain: "Facilities — Fire Protection", weight: "15% (6 of 40)" },
      { domain: "Facilities — Physical Security, Safety, and Auxiliary Systems", weight: "12.5% (5 of 40)" },
      { domain: "Operations — Operational Considerations", weight: "15% (6 of 40)" },
    ],
    whats_changed: [
      "CDCP is part of the EXIN EPI Data Centre Training Framework — CDCS (specialist) and CDCE (expert) are higher tiers on the same pathway.",
      "Certificate validity is 3 years — recertification through EPI's recertification programme (verify current options at epi-ap.com).",
      "EXIN lists training as mandatory — candidates typically sit the exam immediately after the 2-day accredited CDCP course.",
      "An electronic dictionary is permitted during the exam; other electronic aids and open-book references are not.",
    ],
    high_yield_facts: [
      "Pass mark is 27 of 40 (68%) — closed book, 60 minutes.",
      "Facilities of the Data Centre accounts for ~85% of exam questions (34 of 40); Operations ~15% (6 of 40).",
      "Power Infrastructure (6 questions) and Fire Protection (6 questions) are the highest-weight subtopics on the facilities side.",
      "Standards referenced include TIA-942, Uptime Institute Tier classification, EN 50600 / ISO 22237, and ASHRAE TC 9.9 thermal guidelines.",
      "Hot aisle / cold aisle containment, free cooling, and CRAC/CRAH topologies are core cooling concepts.",
      "PUE (Power Usage Effectiveness) is the primary data centre energy efficiency metric.",
      "NFPA 75/76 and clean-agent suppression systems are common fire-protection knowledge areas.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the CDCP exam?",
        a: "40 multiple-choice questions in 60 minutes — all 40 are scored.",
      },
      {
        q: "What score do you need to pass the CDCP exam?",
        a: "68% — at least 27 correct answers out of 40.",
      },
      {
        q: "Is the CDCP exam open book?",
        a: "No. The exam is closed book. EXIN permits an (electronic) dictionary only.",
      },
      {
        q: "Do I need training before the CDCP exam?",
        a: "Yes. EXIN lists accredited EPI training as mandatory. The exam is typically taken at the end of the 2-day CDCP course.",
      },
      {
        q: "How long is the CDCP certificate valid?",
        a: "3 years. Recertify through EPI's recertification programme or progress to CDCS/CDCE credentials.",
      },
    ],
    trademark_note:
      "CDCP is a registered certification mark of EPI. EXIN is an independent exam and certification institute.",
  },
  ccht: {
    examKey: "ccht",
    pageHeading: "CCHT Dialysis Technician Exam — Facts, Topics & Prep",
    intro:
      "The Certified Clinical Hemodialysis Technician (CCHT) exam is the entry-level credential from the Nephrology Nursing Certification Commission (NNCC). UniPrep2Go’s 220-card Anki deck is Exam Pass $25 (lifetime), and the timed check is 60 questions in 75 minutes from that same bank. Neither is an NNCC exam.",
    exam_facts: {
      exam_name: "Certified Clinical Hemodialysis Technician (CCHT)",
      administered_by: "Nephrology Nursing Certification Commission (NNCC)",
      question_count: "150 multiple-choice",
      scored_count: "About 125 (the preparation guide says about 25 of the 150 are unscored pilot items)",
      time_limit: "3 hours",
      passing_score: "Standard score of 95, which NNCC says is reached by answering 74% of the questions correctly",
      registration_fee: "$225 exam fee",
      delivery: "Computer-based at a testing center after C-NET issues the permit",
      outline_effective_date: "Blueprint adopted through 2018 and effective 2019 (preparation guide)",
      verify_at_url: "https://www.nncc-exam.org/certification/ccht",
    },
    official_sources: [
      {
        label: "NNCC CCHT certification page",
        url: "https://www.nncc-exam.org/certification/ccht",
      },
      {
        label: "CCHT preparation guide (PDF)",
        url: "https://www.nncc-exam.org/sites/default/files/prepguide/cchtPrepGuide.pdf",
      },
      {
        label: "CCHT test blueprint (PDF)",
        url: "https://www.nncc-exam.org/sites/default/files/blueprints/cchtExamBlueprint.pdf",
      },
    ],
    domain_weights: [
      { domain: "Clinical", weight: "71–78 items (48–52%)" },
      { domain: "Technical", weight: "32–38 items (21–25%)" },
      { domain: "Environment", weight: "19–25 items (13–17%)" },
      { domain: "Role responsibilities", weight: "15–20 items (10–14%)" },
    ],
    whats_changed: [
      "Opened the NNCC CCHT page on 2026-11-16: 150 questions, 3 hours, standard score 95, exam fee $225.",
      "The preparation guide still describes about 25 unscored pilot items inside the 150.",
      "UniPrep2Go’s check stays 60 questions in 75 minutes with a 70% readiness target. That 70% is ours, not the standard score of 95.",
    ],
    high_yield_facts: [
      "The credential is entry-level CCHT. CCHT-A is a separate advanced exam for technicians with at least 5 years and 5,000 hours.",
      "NNCC recommends, and does not require, 6 months or 1,000 hours of clinical experience before the first exam.",
      "The four official areas are clinical, technical, environment, and role. UniPrep2Go’s deck uses four equal groups and does not copy those weights.",
      "The NNCC online practice exam is 50 questions, $30, and 90 days of access. It is a different product from this deck.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the CCHT exam?",
        a: "NNCC’s certification page says 150 questions, completed in 3 hours. The preparation guide says about 25 of those are unscored pilot items.",
      },
      {
        q: "What score do you need to pass the CCHT exam?",
        a: "A standard score of 95. NNCC says that score is reached by answering 74% of the questions correctly.",
      },
      {
        q: "How is the UniPrep2Go CCHT check different?",
        a: "It is 60 questions in 75 minutes, drawn from a 220-question bank, with a 70% readiness target. The linked Anki deck is those 220 cards at Exam Pass $25 (lifetime).",
      },
      {
        q: "Is this deck official NNCC material?",
        a: "No. It is an independent study aid. NNCC does not write or sell it.",
      },
    ],
    trademark_note: "CCHT is a credential of the Nephrology Nursing Certification Commission.",
  },
  nebosh: {
    examKey: "nebosh",
    pageHeading: "NEBOSH International General Certificate (IGC) — Exam Facts, Syllabus & Prep",
    intro:
      "NEBOSH (National Examination Board in Occupational Safety and Health) offers globally recognised occupational health and safety qualifications. The International General Certificate (IGC) is the flagship Level 3 qualification, assessed by Unit GIC1 (open-book examination) and Unit GIC2 (practical risk assessment). UniPrep2Go products are independent prep (not NEBOSH assessment material).",
    exam_facts: {
      exam_name: "NEBOSH International General Certificate in Occupational Health and Safety (IGC)",
      administered_by: "NEBOSH (delivered through accredited Learning Partners)",
      question_count:
        "GIC1: scenario-based open-book examination (100 marks); GIC2: practical workplace risk assessment — not multiple-choice",
      scored_count: "GIC1: 100 marks (qualification grade); GIC2: pass/refer only (does not affect Distinction/Credit/Pass grade)",
      time_limit:
        "GIC1: 5 hours assessment time within a 24-hour open-book window on the NEBOSH digital platform, plus a closing interview; GIC2: 4 hours practical per the IGC syllabus guide (NEBOSH's IGC web page lists 3 hours — confirm with your Learning Partner)",
      passing_score:
        "GIC1: 45% provisional pass (45/100); grades — Distinction 75+, Credit 65–74, Pass 45–64. GIC2: pass standard in GIC2 guidance (verify at nebosh.org.uk). Not a 60% MCQ cut score.",
      delivery:
        "GIC1: remote open-book examination (OBE) via NEBOSH Assessment Platform with closing interview; GIC2: practical workplace risk assessment submission per NEBOSH template",
      outline_effective_date:
        "IGC syllabus guide v2.2 (revised syllabus taught from 2 February 2026; first assessments from 4 March 2026)",
      verify_at_url: "https://www.nebosh.org.uk/qualifications/international-general-certificate/",
    },
    official_sources: [
      {
        label: "NEBOSH — International General Certificate (IGC)",
        url: "https://www.nebosh.org.uk/qualifications/international-general-certificate/",
      },
      {
        label: "NEBOSH — IGC syllabus guide for Learning Partners (v2.2, PDF)",
        url: "https://www.nebosh.org.uk/documents/gic-syllabus-guide-for-learning-partners/gic-lp-guide-v2.2.pdf",
      },
      {
        label: "NEBOSH — Where to study (accredited Learning Partners)",
        url: "https://www.nebosh.org.uk/qualifications/where-to-study/",
      },
    ],
    domain_weights: [
      { domain: "Element 1 — Why we should manage workplace health and safety", weight: "GIC1 open book exam + GIC2 practical" },
      { domain: "Element 2 — How health and safety management systems work", weight: "GIC1 open book exam + GIC2 practical (ISO 45001, ILO-OSH 2001)" },
      { domain: "Element 3 — Managing risk: people and processes", weight: "GIC1 open book exam + GIC2 practical (culture, human factors, change, SSOW, PTW)" },
      { domain: "Element 4 — Health and safety monitoring and measuring", weight: "GIC1 open book exam only" },
      { domain: "Element 5 — Physical and psychological health", weight: "GIC2 practical risk assessment only — not assessed in GIC1" },
      { domain: "Element 6 — Musculoskeletal health", weight: "GIC2 practical risk assessment only — not assessed in GIC1" },
      { domain: "Element 7 — Chemical and biological agents", weight: "GIC2 practical risk assessment only — not assessed in GIC1" },
      { domain: "Element 8 — General workplace issues", weight: "GIC2 practical risk assessment only — not assessed in GIC1" },
      { domain: "Element 9 — Work equipment", weight: "GIC2 practical risk assessment only — not assessed in GIC1" },
      { domain: "Element 10 — Fire", weight: "GIC2 practical risk assessment only — not assessed in GIC1" },
      { domain: "Element 11 — Electricity", weight: "GIC2 practical risk assessment only — not assessed in GIC1" },
      { domain: "Unit GIC2 — Risk assessment (5-step approach, hierarchy of control)", weight: "Practical assessment only — pass/refer" },
    ],
    whats_changed: [
      "The revised IGC syllabus (units GIC1/GIC2) replaced the IG1/IG2 structure — teaching began 2 February 2026 and first assessments ran from 4 March 2026.",
      "GIC1 is a scenario-based open-book examination (100 marks, 5 hours assessment time within a 24-hour window, plus a closing interview) covering Elements 1–4 on NEBOSH’s digital platform; qualification grade (Distinction/Credit/Pass) is based on GIC1 only.",
      "GIC2 is a practical workplace risk assessment (4 hours per the syllabus guide) covering Elements 5–11 hazards plus risk-assessment principles — pass/refer only, does not affect the qualification grade.",
      "You have five years from your first successful unit ('declaration date') to pass both units and complete the qualification.",
      "Third-party MCQ banks are not the official format — UniPrep2Go’s free mock is a knowledge diagnostic only, not a substitute for GIC1 OBE or GIC2 practical.",
      "NEBOSH also offers National General Certificate (NGC/GNC), Construction, Fire, Environment, and Diploma qualifications — each with separate syllabuses and assessments.",
    ],
    high_yield_facts: [
      "GIC1 provisional pass mark is 45% (45/100) — but aim higher; Distinction requires 75+ and Credit requires 65–74.",
      "Elements 5–11 (health, musculoskeletal, chemical/biological, workplace issues, work equipment, fire, electricity) are assessed only through the GIC2 practical — not in the GIC1 exam.",
      "GIC1 answers must be supported by evidence from the scenario — generic textbook answers without scenario linkage score poorly.",
      "Hierarchy of control: eliminate → substitute → engineering → administrative → PPE (last resort).",
      "ISO 45001 and ILO-OSH 2001 are the reference management system frameworks in the syllabus.",
      "GIC2 requires a suitable and sufficient risk assessment using the 5-step approach on a real or realistic workplace.",
      "IOSH Associate (AIOSH) and Tech IOSH membership routes open after achieving the IGC parchment.",
      "Contractor selection, monitoring, and management appear in both GIC1 and GIC2 assessments.",
    ],
    candidate_qa: [
      {
        q: "How is the NEBOSH IGC assessed?",
        a: "Two units: GIC1 — an open book scenario examination (5 hours assessment time in a 24-hour window, 100 marks, closing interview) covering Elements 1–4; and GIC2 — a practical workplace risk assessment covering Elements 5–11 hazards. You must pass both within five years.",
      },
      {
        q: "What score do you need to pass NEBOSH GIC1?",
        a: "45% provisional pass (45 marks out of 100). Distinction is 75+, Credit is 65–74.",
      },
      {
        q: "Does GIC2 affect my NEBOSH grade?",
        a: "No. Qualification grade (Distinction/Credit/Pass) is based on GIC1 only. GIC2 is assessed as Pass or Refer.",
      },
      {
        q: "Is the NEBOSH IGC exam open book?",
        a: "GIC1 is an open-book examination (OBE) — you may use course notes and reference materials during the sitting (learner guide: 5 hours assessment time). GIC2 is a practical workplace risk assessment, not a closed-book MCQ test.",
      },
      {
        q: "Is there a free NEBOSH practice test?",
        a: "Yes — UniPrep2Go offers a 50-question timed IGC readiness check (free 25-question version) with topic scoring. It drills syllabus knowledge only; official assessments remain GIC1 OBE + GIC2 practical through an accredited Learning Partner.",
      },
      {
        q: "What other NEBOSH qualifications exist?",
        a: "NEBOSH offers National General Certificate (NGC/GNC), Certificates in Construction Health and Safety, Fire Safety, Environmental Management, and the National/International Diploma — each with separate unit assessments.",
      },
    ],
    trademark_note:
      "NEBOSH is a registered trademark of The National Examination Board in Occupational Safety and Health.",
  },
  cfps: {
    examKey: "cfps",
    pageHeading: "Certified Fire Protection Specialist (CFPS) — Exam Facts, Domains & Prep",
    intro:
      "The Certified Fire Protection Specialist (CFPS) credential from NFPA recognizes expertise in fire protection, life safety, and fire science. The computer-based exam is open book and references the NFPA Fire Protection Handbook. UniPrep2Go products are independent prep (not NFPA exam material).",
    exam_facts: {
      exam_name: "Certified Fire Protection Specialist (CFPS)",
      administered_by: "National Fire Protection Association (NFPA) via Prometric test centers",
      question_count: "100 multiple-choice",
      scored_count: "100",
      time_limit: "3 hours",
      passing_score: "Not published by NFPA — results reported as Pass or Fail only (no percentage or scaled score)",
      delivery: "Computer-based at Prometric test centers worldwide (English; verify other languages at nfpa.org/cfps)",
      outline_effective_date: "Exam content aligned with NFPA Fire Protection Handbook, 21st Edition (exam updated June 2024)",
      verify_at_url: "https://www.nfpa.org/cfps",
    },
    official_sources: [
      {
        label: "NFPA — Certified Fire Protection Specialist (CFPS)",
        url: "https://www.nfpa.org/cfps",
      },
      {
        label: "NFPA — CFPS certification handbook (PDF)",
        url: "https://www.nfpa.org/-/media/project/storefront/catalog/files/certification/cfps/cfpshandbook.pdf",
      },
      {
        label: "NFPA — Fire Protection Handbook, 21st Edition",
        url: "https://www.nfpa.org/products/fire-protection-handbook-21st-edition",
      },
    ],
    domain_weights: [
      { domain: "Fire Suppression", weight: "22%" },
      { domain: "Safety in the Built Environment", weight: "16%" },
      { domain: "Detection and Alarm", weight: "14%" },
      { domain: "Fire Prevention: Programs, Materials, Processes, and Environments", weight: "12%" },
      { domain: "Information and Analysis for Fire Protection and Fire Science", weight: "9%" },
      { domain: "Facility Fire Hazard Management", weight: "9%" },
      { domain: "Organizing for Fire and Rescue Services", weight: "9%" },
      { domain: "Confining Fires", weight: "9%" },
    ],
    whats_changed: [
      "As of June 19, 2024, CFPS exam content reflects the NFPA Fire Protection Handbook, 21st Edition (2023), including new chapters on energy storage systems and cannabis facilities.",
      "Only an original print copy of the Fire Protection Handbook, 21st Edition is permitted in the exam room — electronic, photocopied, or loose pages are not allowed.",
      "Permanent adhesive tabs are allowed; sticky notes, flags, and paper clips are prohibited per NFPA handbook guidance.",
      "CFPS certification renewal is required every 3 years with 50 continuing education points and an annual maintenance fee (verify at nfpa.org).",
    ],
    high_yield_facts: [
      "Fire Suppression (22%) and Safety in the Built Environment (16%) together account for 38% of exam content — highest-weight domains.",
      "The exam is open book, but only the original printed 21st Edition Fire Protection Handbook — know how to navigate it quickly.",
      "NFPA does not publish the passing score; you receive Pass/Fail immediately with a domain diagnostic if you do not pass.",
      "Three eligibility pathways combine education and fire protection experience (from bachelor's + 2 years to high school + 6 years — verify current requirements).",
      "NFPA sells a practice examination with 100 retired questions — useful but not required for eligibility.",
      "Prometric delivers the exam; schedule through NFPA after application approval.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the CFPS exam?",
        a: "100 multiple-choice questions in 3 hours at a Prometric test center.",
      },
      {
        q: "What score do you need to pass the CFPS exam?",
        a: "NFPA does not publish a passing percentage or scaled score. Results are reported as Pass or Fail only.",
      },
      {
        q: "Is the CFPS exam open book?",
        a: "Yes — but only an original print copy of the NFPA Fire Protection Handbook, 21st Edition is permitted. Electronic copies and photocopies are not allowed.",
      },
      {
        q: "What reference book is required for CFPS?",
        a: "The NFPA Fire Protection Handbook, 21st Edition (2023). Exam content was updated in June 2024 to align with this edition.",
      },
      {
        q: "What are the CFPS exam domains?",
        a: "Eight domains: Fire Suppression (22%), Safety in the Built Environment (16%), Detection and Alarm (14%), Fire Prevention (12%), and four domains at 9% each (Information and Analysis, Facility Hazard Management, Organizing for Fire and Rescue, Confining Fires).",
      },
    ],
    trademark_note:
      "CFPS and NFPA are trademarks of the National Fire Protection Association.",
  },
  mrics: {
    examKey: "mrics",
    pageHeading: "MRICS — Assessment of Professional Competence (APC) Facts & Prep",
    intro:
      "MRICS (Member of the Royal Institution of Chartered Surveyors) is the chartered grade for land, property, construction, and infrastructure professionals. Qualification is through the RICS Assessment of Professional Competence (APC): written submissions and a final assessment interview — not a standalone multiple-choice exam. UniPrep2Go products are independent prep (not RICS assessment material).",
    exam_facts: {
      exam_name: "RICS Assessment of Professional Competence (APC) — MRICS chartered membership",
      administered_by: "Royal Institution of Chartered Surveyors (RICS)",
      question_count:
        "No multiple-choice exam — written submission (summary of experience + 3,000-word case study) plus 60-minute final assessment interview",
      time_limit:
        "Final assessment interview: 60 minutes (10-min case study presentation, 10-min presentation Q&A, 30-min technical competency questioning, 10-min mandatory/ethics questioning)",
      passing_score: "Competency-based pass/refer at final assessment — RICS does not publish a percentage score",
      delivery: "Written submission via RICS Assessment Platform; final interview in person or by video (verify current format at rics.org)",
      outline_effective_date: "APC Candidate Guide (June 2025, amended March 2026 — verify at rics.org)",
      verify_at_url: "https://www.rics.org/join-rics/rics-member-grades/chartered-member-mrics/assessment-of-professional-competence-apc",
    },
    official_sources: [
      {
        label: "RICS — Assessment of Professional Competence (APC)",
        url: "https://www.rics.org/join-rics/rics-member-grades/chartered-member-mrics/assessment-of-professional-competence-apc",
      },
      {
        label: "RICS — APC submissions and assessment",
        url: "https://www.rics.org/candidates/assessment-information/apc-submissions-assessment",
      },
      {
        label: "RICS — APC Candidate Guide (PDF, March 2026 amendment)",
        url: "https://www.rics.org/content/dam/ricsglobal/documents/join-rics/APC-Candidate-Guide_June-2025-amended-March-2026.pdf",
      },
    ],
    domain_weights: [
      { domain: "Mandatory competencies", weight: "Personal, interpersonal, and business skills common to all 22 sector pathways" },
      { domain: "Core technical competencies", weight: "Primary technical skills of your chosen sector pathway (Level 1–3)" },
      { domain: "Optional technical competencies", weight: "Additional pathway-specific skills selected from RICS competency list" },
      { domain: "Summary of experience", weight: "Mandatory competencies ~1,500 words; technical competencies ~3,000–4,000 words" },
      { domain: "Case study", weight: "3,000 words on a project within the last 24 months demonstrating Level 3 advice" },
      { domain: "CPD and Professionalism Module", weight: "48 hours CPD (12 months) or 96 hours (24-month structured training); Rules of Conduct module required" },
      { domain: "Final assessment interview", weight: "60 minutes — presentation, technical probing at Level 3, mandatory/ethics questioning" },
    ],
    whats_changed: [
      "From 1 January 2026, candidates may make up to five attempts to pass the RICS assessment (attempts before this date do not count toward the limit).",
      "Competencies are assessed at three levels: Level 1 (knowledge), Level 2 (application), Level 3 (reasoned advice) — interview questioning typically starts at Level 3.",
      "Ethics and Rules of Conduct questioning can result in automatic referral if answered unsatisfactorily — regardless of technical performance.",
      "22 sector pathways cover disciplines including building surveying, quantity surveying, commercial property, project management, valuation, and infrastructure (verify pathway guide at rics.org).",
    ],
    high_yield_facts: [
      "MRICS is not earned through a multiple-choice test — you must pass written submission review and the final assessment interview.",
      "Case study project must be no older than 24 months and demonstrate your personal Level 3 reasoned advice.",
      "Interview structure: 10-min presentation → 10-min presentation questions → 30-min technical competency questions → 10-min mandatory/ethics questions.",
      "Level 3 answers require reasoned advice backed by strong Level 1 knowledge — assessors probe from experience down to underlying theory.",
      "Structured training routes: APC 12 (12 months) or APC 24 (24 months) with diary/logbook; experienced routes may skip structured training with 10+ years and accredited degree.",
      "Proposer and seconder support is required as part of the submission process via the Assessment Platform.",
    ],
    candidate_qa: [
      {
        q: "Is there a multiple-choice exam for MRICS?",
        a: "No. MRICS qualification is through the APC: written submissions (summary of experience and case study) plus a 60-minute final assessment interview.",
      },
      {
        q: "What is the MRICS final assessment interview format?",
        a: "60 minutes total: 10-minute case study presentation, 10 minutes on the presentation, 30 minutes on technical competencies, and 10 minutes on mandatory competencies and ethics.",
      },
      {
        q: "How many APC attempts are allowed?",
        a: "From 1 January 2026, up to five attempts to pass. Earlier attempts do not count toward this limit (verify at rics.org).",
      },
      {
        q: "What CPD is required for APC submission?",
        a: "48 hours of CPD in the last 12 months (or 96 hours in 24 months if on a 24-month structured training route), plus completion of the RICS Professionalism Module.",
      },
      {
        q: "How many RICS sector pathways are there?",
        a: "22 sector pathways — you choose one based on your qualifications, experience, and job role (e.g., building surveying, quantity surveying, commercial property). Each has a pathway guide listing mandatory, core, and optional competencies.",
      },
    ],
    trademark_note:
      "MRICS and RICS are registered trademarks of the Royal Institution of Chartered Surveyors.",
  },
  "mrics-quantity-surveying": {
    examKey: "mrics-quantity-surveying",
    pageHeading: "MRICS Quantity Surveying — APC Pathway Facts & Prep",
    intro:
      "The RICS Quantity Surveying and Construction sector pathway leads to MRICS chartered membership through the Assessment of Professional Competence (APC). Candidates demonstrate six core technical competencies to Level 3, two optional competencies to Level 2, and mandatory competencies including Ethics at Level 3 — via written submission and a final assessment interview. UniPrep2Go products are independent prep (not RICS assessment material).",
    exam_facts: {
      exam_name: "RICS APC — Quantity Surveying and Construction pathway (MRICS)",
      administered_by: "Royal Institution of Chartered Surveyors (RICS)",
      question_count:
        "No multiple-choice exam — written submission (summary of experience + 3,000-word case study on a QS project) plus 60-minute final assessment interview",
      time_limit:
        "Final assessment interview: 60 minutes (10-min case study presentation + 50 minutes questioning on QS competencies and ethics)",
      passing_score: "Competency-based pass/refer — RICS does not publish a percentage score",
      delivery: "RICS Assessment Platform submission; final interview in person or by video (verify at rics.org)",
      outline_effective_date: "Quantity Surveying and Construction pathway guide (December 2025 — verify at rics.org/join-rics/sector-pathways)",
      verify_at_url: "https://www.rics.org/join-rics/sector-pathways",
    },
    official_sources: [
      {
        label: "RICS — Sector pathways (Quantity Surveying and Construction)",
        url: "https://www.rics.org/join-rics/sector-pathways",
      },
      {
        label: "RICS — Quantity Surveying and Construction pathway guide (PDF, December 2025)",
        url: "https://www.rics.org/content/dam/ricsglobal/documents/join-rics/QS-and-construction_December-2025.pdf",
      },
      {
        label: "RICS — Requirements and competencies guide (December 2025)",
        url: "https://www.rics.org/content/dam/ricsglobal/documents/join-rics/Requirements-and-competencies_December-2025.pdf",
      },
    ],
    domain_weights: [
      { domain: "Commercial management (of construction works) OR Design economics and cost planning", weight: "Core to Level 3 — choose one based on contracting vs consulting role" },
      { domain: "Construction technology and environmental services", weight: "Core to Level 3" },
      { domain: "Contract practice", weight: "Core to Level 3 (JCT, NEC, FIDIC per practice context)" },
      { domain: "Procurement and tendering", weight: "Core to Level 3" },
      { domain: "Project finance (control and reporting)", weight: "Core to Level 3" },
      { domain: "Quantification and costing (of construction works)", weight: "Core to Level 3 (measurement, BOQ, NRM/SMM conventions)" },
      { domain: "Optional competencies (two to Level 2)", weight: "e.g. Risk management, Contract administration, Programming and planning, Sustainability — verify pathway guide list" },
      { domain: "Mandatory competencies", weight: "Ethics to Level 3; Client care, Communication, H&S to Level 2; others to Level 1" },
    ],
    whats_changed: [
      "December 2025 pathway guide aligns MRICS QS requirements with the global Requirements and competencies structure.",
      "Contractors typically take Commercial management to Level 3; consultants typically take Design economics and cost planning to Level 3 — the other may be selected as an optional to Level 2.",
      "From 1 January 2026, up to five assessment attempts are permitted (earlier attempts do not count toward the limit).",
      "Case study must reflect a project within the last 24 months where you personally gave Level 3 reasoned advice.",
    ],
    high_yield_facts: [
      "Six core QS competencies all require Level 3 — interview questioning starts at Level 3 and probes down to Level 1 knowledge.",
      "Commercial management vs Design economics and cost planning is the key fork: contracting/commercial roles vs PQS/consulting cost planning.",
      "Contract practice covers standard forms (JCT, NEC, etc.) — know how your chosen form allocates risk, payment, and variations.",
      "Quantification and costing requires demonstrable measurement skills, pricing logic, and cost plan evolution from feasibility to final account.",
      "Ethics at mandatory Level 3 — unsatisfactory ethics answers can cause automatic referral regardless of technical performance.",
      "Two optional competencies to Level 2 — common choices include Risk management, Contract administration, and Programming and planning.",
    ],
    candidate_qa: [
      {
        q: "What are the MRICS Quantity Surveying core competencies?",
        a: "Six to Level 3: Commercial management OR Design economics and cost planning; Construction technology and environmental services; Contract practice; Procurement and tendering; Project finance (control and reporting); Quantification and costing.",
      },
      {
        q: "Should I choose Commercial management or Design economics and cost planning?",
        a: "Contracting/commercial environments typically choose Commercial management to Level 3. Consulting (public or private sector PQS) typically choose Design economics and cost planning to Level 3. The other can often be taken as an optional to Level 2.",
      },
      {
        q: "How many optional competencies do QS APC candidates need?",
        a: "Two optional competencies to Level 2, selected from the pathway list (e.g., Risk management, Contract administration, Capital allowances, Programming and planning — verify current guide).",
      },
      {
        q: "Is there a written exam for MRICS Quantity Surveying?",
        a: "No multiple-choice exam. You submit a summary of experience and 3,000-word case study, then attend a 60-minute final assessment interview.",
      },
      {
        q: "What mandatory competency level is required for Ethics?",
        a: "Level 3 for Ethics, Rules of Conduct and professionalism — the only mandatory competency at Level 3 across all pathways.",
      },
    ],
    trademark_note:
      "MRICS and RICS are registered trademarks of the Royal Institution of Chartered Surveyors.",
  },
  "ace-cpt": {
    examKey: "ace-cpt",
    pageHeading: "ACE CPT Exam — Facts, Domains & Prep",
    intro:
      "The ACE Certified Personal Trainer (CPT) exam is the NCCA-accredited certification exam from the American Council on Exercise. This page summarizes exam structure, domain themes, and independent UniPrep2Go study products (not official ACE exam material).",
    exam_facts: {
      exam_name: "ACE Certified Personal Trainer (CPT) Examination",
      administered_by: "American Council on Exercise (ACE)",
      question_count: "150 multiple-choice (125 scored + 25 unscored experimental)",
      scored_count: "125",
      time_limit: "3 hours",
      scoring_scale: "Scaled score (maximum 800)",
      passing_score: "Scaled score of 500 or greater (verify at acefitness.org)",
      delivery:
        "Proctored testing centers or live remote proctoring via ACE exam scheduler (verify current options at acefitness.org)",
      verify_at_url: "https://www.acefitness.org/fitness-certifications/schedule-your-exam/",
    },
    official_sources: [
      {
        label: "ACE — Schedule your certification exam",
        url: "https://www.acefitness.org/fitness-certifications/schedule-your-exam/",
      },
      {
        label: "ACE — Personal Trainer Certification",
        url: "https://www.acefitness.org/certification/",
      },
    ],
    domain_weights: [
      { domain: "Client Onboarding and Assessments", weight: "About 23% (Role Delineation Study — verify current outline)" },
      { domain: "Program Design and Implementation", weight: "About 31%" },
      { domain: "Program Modification and Progression", weight: "About 27%" },
      { domain: "Risk Management, Professional Conduct, and Ethical Business Practices", weight: "About 19%" },
    ],
    high_yield_facts: [
      "ACE CPT NCCA exams use 150 items: 125 scored and 25 experimental; only scored items count toward the scaled score.",
      "Candidates must earn a scaled score of 500 or greater (out of 800) to pass — verify at acefitness.org before scheduling.",
      "Eligibility typically includes age 18+, high school diploma or GED, and current adult CPR/AED with a hands-on skills check (verify current ACE requirements).",
      "Trainers screen and refer; they do not diagnose medical conditions or prescribe drugs.",
      "PAR-Q+ / preparticipation screening and informed consent precede vigorous testing or progressive loading.",
      "FITT-VP (frequency, intensity, time, type, volume, progression) organizes complete exercise prescriptions.",
      "Sharp joint pain, chest pain with exertion, and scope creep into medical nutrition therapy are stop-or-refer signals.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ACE CPT exam?",
        a: "150 multiple-choice questions: 125 scored and 25 unscored experimental items, in 3 hours.",
      },
      {
        q: "What score do you need to pass the ACE CPT exam?",
        a: "A scaled score of 500 or greater (maximum 800). Verify the current passing point at acefitness.org before you schedule.",
      },
      {
        q: "What domains does the ACE CPT exam cover?",
        a: "Four Role Delineation domains: client onboarding/assessments, program design/implementation, program modification/progression, and risk management / professional conduct / ethical business practices. Confirm current weights on ACE materials.",
      },
      {
        q: "Is UniPrep2Go's ACE readiness check the real ACE exam?",
        a: "No. The 60-question readiness check (free 25-question version) and 300-card Anki deck are independent study aids mapped to ACE CPT competency themes — not official ACE exams or curriculum.",
      },
    ],
    trademark_note:
      "ACE® and American Council on Exercise® are trademarks of the American Council on Exercise. UniPrep2Go is not affiliated with or endorsed by ACE.",
  },
  "acsm-cpt": {
    examKey: "acsm-cpt",
    pageHeading: "ACSM CPT Exam — Facts, Domains & Prep",
    intro:
      "The ACSM Certified Personal Trainer (ACSM-CPT) exam is the NCCA-accredited personal trainer certification from the American College of Sports Medicine. This page summarizes exam structure, domain weights, and independent UniPrep2Go study products (not official ACSM exam material).",
    exam_facts: {
      exam_name: "ACSM Certified Personal Trainer (ACSM-CPT) Examination",
      administered_by: "American College of Sports Medicine (ACSM)",
      question_count: "135 multiple-choice (120 scored + 15 unscored pretest)",
      scored_count: "120",
      time_limit: "150 minutes (2.5 hours)",
      scoring_scale: "Scaled score (200–800 reporting scale)",
      passing_score: "Scaled score of 550 or greater (verify at acsm.org)",
      delivery:
        "Computer-based testing via ACSM’s exam provider (verify current scheduling options in the Candidate Handbook)",
      outline_effective_date:
        "ACSM-CPT Exam Content Outline effective July 10, 2025 (GETP 12 alignment — verify current edition)",
      verify_at_url: "https://acsm.org/certification/get-certified/faqs/",
    },
    official_sources: [
      {
        label: "ACSM — Certification FAQs (exam length and scaled pass)",
        url: "https://acsm.org/certification/get-certified/faqs/",
      },
      {
        label: "ACSM — Personal Trainer certification",
        url: "https://acsm.org/certification/get-certified/personal-trainer/",
      },
      {
        label: "ACSM — CPT Exam Content Outline (PDF)",
        url: "https://acsm.org/wp-content/uploads/2024/12/ACSM-Certified-Personal-Trainer-Exam-Content-Outline.pdf",
      },
    ],
    domain_weights: [
      { domain: "Domain I — Initial Client Consultation and Assessment", weight: "About 25%" },
      { domain: "Domain II — Exercise Programming and Implementation", weight: "About 43%" },
      { domain: "Domain III — Exercise Leadership and Client Education", weight: "About 22%" },
      { domain: "Domain IV — Legal and Professional Responsibilities", weight: "About 10%" },
    ],
    whats_changed: [
      "Effective July 10, 2025, ACSM certification exams align with GETP 12th edition — verify current Candidate Handbook before scheduling.",
      "ACSM-CPT seat time remains 150 minutes with 135 items (120 scored + 15 pretest).",
      "Passing standard remains a scaled score of 550 on the 200–800 reporting scale across ACSM certification exams (verify FAQs).",
    ],
    high_yield_facts: [
      "ACSM-CPT uses 135 items: 120 scored and 15 unidentified pretest questions; only scored items count toward the scaled score.",
      "Candidates must earn a scaled score of 550 or greater (200–800 scale) to pass — verify at acsm.org before scheduling.",
      "Domain II (programming & implementation) is the heaviest weight (~43%); Domain IV (legal/professional) is lightest (~10%) but frequently missed.",
      "Cognitive levels tested: recall, application, and synthesis — not memorization alone.",
      "Trainers screen and refer; they do not diagnose medical conditions or prescribe drugs.",
      "PAR-Q+ / preparticipation screening and informed consent precede vigorous testing or progressive loading.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ACSM CPT exam?",
        a: "135 multiple-choice questions: 120 scored and 15 unscored pretest items, in 150 minutes.",
      },
      {
        q: "What score do you need to pass the ACSM CPT exam?",
        a: "A scaled score of 550 or greater on a 200–800 reporting scale. Verify the current passing point in ACSM FAQs / Candidate Handbook.",
      },
      {
        q: "Is UniPrep2Go's ACSM readiness check the real ACSM exam?",
        a: "No. The 60-question readiness check (free 25-question version; drawn from a 120-item bank) and 120-card Anki deck are independent study aids mapped to ACSM-CPT themes — not official ACSM exams or curriculum.",
      },
    ],
    trademark_note:
      "ACSM® and ACSM-CPT® are trademarks of the American College of Sports Medicine. UniPrep2Go is not affiliated with or endorsed by ACSM.",
  },
  "rd-exam": {
    examKey: "rd-exam",
    pageHeading: "CDR Registered Dietitian (RD / RDN) Exam — Facts & Prep",
    intro:
      "The Registration Examination for Dietitians from the Commission on Dietetic Registration (CDR) is the national exam step to become a Registered Dietitian Nutritionist (RDN) after ACEND-accredited education and supervised practice. UniPrep2Go products are independent prep — not CDR exam material.",
    exam_facts: {
      exam_name: "Registration Examination for Dietitians (RD / RDN exam)",
      administered_by: "Commission on Dietetic Registration (CDR)",
      question_count: "Computer-adaptive, 125–145 total items (100–120 scored + 25 unscored pretest)",
      scored_count: "100–120 scored (variable length)",
      time_limit: "3 hours",
      scoring_scale: "Scaled score 1–50",
      passing_score: "Scaled score of 25 or greater (verify current handbook at cdrnet.org)",
      delivery: "Pearson VUE testing centers / CDR-authorized delivery (verify current options in the RD Handbook)",
      outline_effective_date: "Test specifications January 1, 2022 – December 31, 2026; new 2027–2031 specifications apply from January 1, 2027",
      verify_at_url: "https://www.cdrnet.org/rd-handbook",
    },
    official_sources: [
      {
        label: "CDR — RD Handbook for Candidates",
        url: "https://www.cdrnet.org/rd-handbook",
      },
      {
        label: "CDR — RD exam test specifications (2022–2026)",
        url: "https://admin.cdrnet.org/vault/2459/web/2022%20RD%20Test%20Specifications%20without%20detail%20CDR%20approved%209%202020%5B1%5D.pdf",
      },
      {
        label: "CDR — RD exam test specifications and study outline (2027–2031)",
        url: "https://www.cdrnet.org/vault/2459/web/2027-2031%20RD%20Test%20Specifications%20and%20Expanded%20Study%20Outline.pdf",
      },
      {
        label: "CDR — Study resources",
        url: "https://www.cdrnet.org/study",
      },
    ],
    domain_weights: [
      { domain: "Principles of Dietetics", weight: "21%" },
      { domain: "Nutrition Care for Individuals and Groups", weight: "45%" },
      { domain: "Management of Food and Nutrition Programs and Services", weight: "21%" },
      { domain: "Foodservice Systems", weight: "13%" },
    ],
    high_yield_facts: [
      "The RD exam is computer-adaptive and variable length: minimum 125 items (100 scored + 25 pretest), maximum 145 (120 scored + 25 pretest).",
      "Passing requires a scaled score of 25 or higher on a 1–50 scale — the number of raw correct answers needed varies by form.",
      "Current outline (2022–2026): Principles 21%, Nutrition Care 45%, Management 21%, Foodservice 13%.",
      "From January 1, 2027 the 2027–2031 outline applies: Fundamentals of Dietetics Practice 23%, Community and Public Health Nutrition 22%, Human Nutrition and Medical Nutrition Therapy 40%, Food Science and Food Systems 15%.",
      "Eligibility requires ACEND-accredited education pathway and supervised practice before CDR authorizes the exam.",
      "Nutrition Care Process (ADIME) and PES statements are core clinical judgment themes.",
      "Foodservice and management domains still appear on every exam — do not skip sanitation, procurement, or HR/finance basics.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the CDR RD exam?",
        a: "It is computer-adaptive: you will see 125–145 total questions, including 25 unscored pretest items. You must complete at least 125 items for a scored report.",
      },
      {
        q: "What score do you need to pass the RD exam?",
        a: "A scaled score of 25 or greater on a 1–50 scale. Confirm the current handbook wording at cdrnet.org before you schedule.",
      },
      {
        q: "What domains does the RD exam cover?",
        a: "Four domains under the 2022–2026 specifications: Principles of Dietetics (21%), Nutrition Care for Individuals and Groups (45%), Management of Food and Nutrition Programs and Services (21%), and Foodservice Systems (13%).",
      },
      {
        q: "Does the RD exam outline change in 2027?",
        a: "Yes. From January 1, 2027 CDR uses the 2027–2031 specifications: Fundamentals of Dietetics Practice (23%), Community and Public Health Nutrition (22%), Human Nutrition and Medical Nutrition Therapy (40%), and Food Science and Food Systems (15%). Most topics carry over but are regrouped. UniPrep2Go's free check and deck are still mapped to the 2022–2026 domains, so if you test in 2027, use CDR's new study outline as your checklist.",
      },
      {
        q: "Is UniPrep2Go’s RD readiness check the official CDR exam?",
        a: "No. The 120-question check (free 25-question version, drawn from 240 items) and 240-card Anki deck are independent study aids mapped to CDR domain themes — not official CDR exams or Pearson VUE items.",
      },
    ],
    trademark_note:
      "CDR®, RDN®, and related marks belong to the Commission on Dietetic Registration / Academy of Nutrition and Dietetics. UniPrep2Go is not affiliated with or endorsed by CDR or the Academy.",
  },
  "luxembourg-vivre-ensemble": {
    examKey: "luxembourg-vivre-ensemble",
    pageHeading: "Luxembourg Vivre ensemble Exam — Facts & Prep",
    intro:
      "Vivre ensemble au Grand-Duché de Luxembourg is the living-together civics requirement for many nationality applicants. Candidates typically either pass a written multiple-choice exam or complete the recognised 24-hour course. This page summarizes official structure and independent UniPrep2Go study products (not official Guichet.lu / SFA material).",
    exam_facts: {
      exam_name: "Vivre ensemble au Grand-Duché de Luxembourg (certificate via exam or course)",
      administered_by:
        "Service de la formation des adultes (SFA), Ministère de l’Éducation nationale, de l’Enfance et de la Jeunesse",
      question_count: "Exam pathway: 40 multiple-choice questions (course pathway: 24 hours instead of the exam)",
      scored_count: "40 (exam pathway)",
      time_limit: "60 minutes (exam pathway)",
      passing_score:
        "Not stated in the règlement grand-ducal of 7 April 2017 or on the MEN course/exam page; prep sites commonly cite 28/40 (70%) — confirm with SFA (sfa@men.lu)",
      delivery:
        "Computer-based exam sittings organised by SFA (often Esch-Belval / listed centres) — or recognised 24-hour course completion",
      verify_at_url:
        "https://men.public.lu/fr/systeme-educatif/formation-adultes/integration-nationalite/cours-examen.html",
    },
    official_sources: [
      {
        label: "MEN — Cours et examens pour l’acquisition de la nationalité",
        url: "https://men.public.lu/fr/systeme-educatif/formation-adultes/integration-nationalite/cours-examen.html",
      },
      {
        label: "lifelong-learning.lu — Acquiring Luxembourgish nationality",
        url: "https://www.lifelong-learning.lu/formations-continues-reglementees/acquisition-de-la-nationalite-luxembourgeoise/en",
      },
    ],
    domain_weights: [
      { domain: "Droits fondamentaux des citoyens", weight: "About 10 of 40 exam items / 6h course" },
      { domain: "Institutions étatiques et communales", weight: "About 20 of 40 exam items / 12h course" },
      { domain: "Histoire du Grand-Duché et intégration européenne", weight: "About 10 of 40 exam items / 6h course" },
    ],
    high_yield_facts: [
      "You can satisfy Vivre ensemble either by passing the 40-question, 1-hour exam or by completing the recognised 24-hour course — both produce the same certificate type.",
      "The règlement grand-ducal of 7 April 2017 sets the 1-hour limit and the languages: Luxembourgish, French, German and English. It does not publish a pass mark; 28/40 (70%) is the figure prep sites cite.",
      "Sproochentest (Luxembourgish language) is a separate nationality requirement — do not confuse it with Vivre ensemble.",
      "Official themes emphasise fundamental rights, state/communal institutions, Luxembourg history, and European integration.",
      "Registration for the course or exam is typically free via SFA pathways — confirm dates and centres on official pages before booking.",
      "A CAI civic-course certificate, or the citizens’ pact 6-hour Luxembourg module, exempts you from the history module of the course (18h instead of 24h) — not from the exam, where all 40 questions count (Guichet.lu).",
      "UniPrep2Go’s French simulation mirrors the official format — 40 questions (free 25-question version), 60 minutes, 10/20/10 split, score per module — independent practice, not the official exam.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the official Vivre ensemble exam?",
        a: "40 multiple-choice questions in 1 hour: 10 on fundamental rights, 20 on state and municipal institutions, 10 on history and European integration. The official regulation does not publish a pass mark; prep sites cite 28/40 (70%) — confirm with SFA.",
      },
      {
        q: "Can I take a course instead of the exam?",
        a: "Yes. Completing the recognised 24-hour Vivre ensemble course also produces the certificate — verify seats and language of instruction on official SFA pages.",
      },
      {
        q: "Does the CAI exempt me from the history questions in the Vivre ensemble exam?",
        a: "No. A CAI civic-course certificate or the citizens’ pact 6-hour Luxembourg module exempts you only from the history module of the 24-hour course. If you choose the exam, you sit and must pass all 40 questions, history included.",
      },
      {
        q: "Is Sproochentest the same as Vivre ensemble?",
        a: "No. Sproochentest is the Luxembourgish language requirement; Vivre ensemble is the living-together civics certificate (exam or course).",
      },
      {
        q: "Is UniPrep2Go’s Luxembourg readiness check the official exam?",
        a: "No. The 40-question French exam simulation (free 25-question version) and the $16 Anki pair (239 French + 239 English cards) are independent study aids mapped to the three official modules — not Guichet.lu / SFA exams.",
      },
      {
        q: "What is in the UniPrep2Go Luxembourg Vivre ensemble Anki pair?",
        a: "Two .apkg files, 239 French and 239 English cards, with subdecks for the three official modules (rights 42, institutions 104, history & EU 49) plus exam/nationality and daily-life context. Every card has a key-point explanation; 22 cards flag common traps. Facts checked against the 2023 Constitution.",
      },
    ],
    trademark_note:
      "Guichet.lu, SFA, and Luxembourg government marks belong to Luxembourg authorities. UniPrep2Go is not affiliated with or endorsed by the Luxembourg government.",
  },
  "belgium-flanders-mo": {
    examKey: "belgium-flanders-mo",
    pageHeading: "Flanders Maatschappelijke Oriëntatie (MO) — Facts & Prep",
    intro:
      "In Flanders, maatschappelijke oriëntatie (MO) is a mandatory inburgering component with a standardized digital test after a 60-hour course — not a single federal Belgian citizenship MCQ. This page summarizes AGII-published pathway facts plus independent UniPrep2Go study products (not official Agentschap Integratie & Inburgering material).",
    exam_facts: {
      exam_name:
        "Maatschappelijke oriëntatie (MO) — standaardtest within the Flanders inburgeringstraject",
      administered_by:
        "Agentschap Integratie & Inburgering (AgII) and local inburgering partners in Flanders",
      question_count:
        "41 digital multiple-choice items on the standaardtest MO (11 sokkelvragen on fundamental values/norms + 30 other items; Vlaams Parlement 14 Mar 2023). UniPrep2Go mock is a separate 60-question diagnostic — not that form. Verify current reglement PDF on integratie-inburgering.be",
      time_limit:
        "Official standaardtest: maximum 120 minutes on computer (AgII reglement). MO course is typically about 60 hours before the test. UniPrep2Go mock: 45 minutes",
      passing_score:
        "Official pass rule (test after the course): at least 70% on the whole test and at least 80% on values-and-norms questions; the final MO result counts the standardized test 60% and class evaluation 40% (Reglement cursus en test MO, valid from 1 May 2026)",
      delivery:
        "Mandatory inburgeringstraject: Dutch (NT2 A2 target) + MO course + work + participation tracks; MO test taken after course in the learner’s language (26+ languages with audio support per AgII publications)",
      verify_at_url:
        "https://www.integratie-inburgering.be/nl/inburgering/maatschappelijke-orientatie",
    },
    official_sources: [
      {
        label: "AgII — Maatschappelijke oriëntatie",
        url: "https://www.integratie-inburgering.be/nl/inburgering/maatschappelijke-orientatie",
      },
      {
        label: "AgII — Documenten inburgering (reglement cursus en test MO)",
        url: "https://www.integratie-inburgering.be/nl/documenten",
      },
      {
        label: "Vlaams Parlement — standaardtest MO 41 vragen / 11 sokkelvragen (14 Mar 2023)",
        url: "https://www.vlaamsparlement.be/nl/parlementair-werk/commissies/commissievergaderingen/1714645/verslag/1717724",
      },
      {
        label: "AgII — Reglement cursus en test MO (PDF index)",
        url: "https://www.integratie-inburgering.be/nl/wat-kunnen-we-voor-jou-doen/ondersteuning-voor-je-organisatie-of-lokaal-bestuur/juridische-dienstverlening/inburgering/documenten-in-het-kader-van-inburgering",
      },
    ],
    domain_weights: [
      { domain: "Werken, wonen, onderwijs, gezondheid", weight: "MO course / test themes" },
      { domain: "Rechten, plichten, vrijheden en waarden", weight: "MO course / test themes" },
      { domain: "Belgian / Flemish institutions and daily participation", weight: "MO course / test themes" },
    ],
    high_yield_facts: [
      "Belgium has no single nationwide citizenship MCQ in force today — Flanders uses MO + Dutch within inburgering; a federal civic test remains proposed only.",
      "MO is course-based under AgII rules: you typically cannot skip straight to a public free MCQ bank — the standaardtest follows course completion.",
      "MO test score counts for 60% of the MO component; teacher process evaluation counts for 40% (attendance, participation, core skills).",
      "Dutch A2 evidence (NT2) is a separate inburgering pillar — Netherlands Inburgering KNM decks do not substitute for Flanders MO civics.",
      "Official standaardtest MO is 41 digital MCQ in max 120 minutes (11 sokkelvragen). UniPrep2Go’s 60-question Dutch diagnostic (free 25-question version; 45 min / 70%) is independent theme practice — not AgII items and not the official form.",
    ],
    candidate_qa: [
      {
        q: "Is there a free official Flanders MO practice test online?",
        a: "AgII publishes the reglement and onderwijsdoelen, not a full public timed 41-question bank. VRT NWS has published sample Online Leren-style items for awareness only.",
      },
      {
        q: "What pass score applies to the official MO standaardtest?",
        a: "At least 70% on the whole test and at least 80% on values-and-norms questions; the final MO result counts the standaardtest 60% and class evaluation 40% (Reglement cursus en test MO, valid from 1 May 2026). The computer test is 41 MCQ / up to 120 minutes with 11 sokkelvragen. Verify the current reglement before your sitting.",
      },
      {
        q: "Is Flanders MO the same as Wallonia citoyenneté?",
        a: "No. Wallonia uses French-language integration pathways without the same MO standaardtest structure.",
      },
      {
        q: "Is UniPrep2Go’s Belgium Flanders MO readiness check the official test?",
        a: "No. It is an independent 60-question / 45-minute Dutch diagnostic (free 25-question version) from a 300-question bank on MO-style themes, not the official 41-question / 120-minute standaardtest. The live Flanders MO Anki deck (300 Dutch cards with a teaching line on every card) is included in Exam Pass $25 lifetime for this exam — not AgII material.",
      },
    ],
    trademark_note:
      "Agentschap Integratie & Inburgering and Flemish government marks belong to the Flemish Region / Belgium. UniPrep2Go is not affiliated with or endorsed by AgII.",
  },
  "finland-kansalaisuuskoe": {
    examKey: "finland-kansalaisuuskoe",
    pageHeading: "Finland Kansalaisuuskoe — Facts & Prep",
    intro:
      "Finland introduces a citizenship knowledge test (kansalaisuuskoe) for applications submitted from 1 March 2027. Maahanmuuttovirasto (Migri) organises the computer-based exam in Finnish or Swedish; the University of Helsinki prepares learning materials published on migri.fi. This page summarises published pathway facts plus UniPrep2Go’s free Finnish mock and 120-card Anki deck from the same bank — not official Migri material.",
    exam_facts: {
      exam_name: "Kansalaisuuskoe (Finnish citizenship knowledge test)",
      administered_by: "Maahanmuuttovirasto (Migri); learning materials by University of Helsinki",
      question_count:
        "Government proposals cited roughly 20–40 multiple-choice questions — confirm binding count when Migri publishes materials",
      time_limit: "Computer-based test; official timer not stably published yet — verify migri.fi",
      passing_score:
        "Amended Citizenship Act (SäädK 552/2026): pass by answering most (valtaosa) of the questions correctly; government proposals cited about 70% — exact threshold may be set by government decree, confirm on migri.fi",
      delivery:
        "Digital multiple-choice test taken on site in Finnish or Swedish, for applicants aged 18–64 on applications from 1 March 2027. Planned test locations: Helsinki capital region, Tampere, Turku, Oulu, Vaasa, Kuopio and Rovaniemi. Exemptions: Finnish/Swedish matriculation exam or a higher-education degree completed in Finland in Finnish or Swedish, or very weighty reasons",
      verify_at_url: "https://migri.fi/en/citizenship",
    },
    official_sources: [
      { label: "Migri — Citizenship", url: "https://migri.fi/en/citizenship" },
      { label: "Migri — Kansalaisuuskoe (FI)", url: "https://migri.fi/kansalaisuuskoe" },
      {
        label: "University of Helsinki — citizenship test learning materials",
        url: "https://helsinki.fi/en/news/education/helsinki-university-prepares-learning-materials-finlands-citizenship-test",
      },
    ],
    domain_weights: [
      { domain: "Legislation & state/democracy", weight: "Migri-published themes" },
      { domain: "Fundamental/human rights & equality", weight: "Migri-published themes" },
      { domain: "Finnish history & culture", weight: "Migri-published themes" },
      { domain: "Public services & everyday civic life", weight: "Migri-published themes" },
    ],
    high_yield_facts: [
      "Citizenship Act amendment SäädK 552/2026 takes effect 1 January 2027; kansalaisuuskoe applies to applications submitted from 1 March 2027.",
      "Transition: applications by 28 February 2027 are processed under prior rules — confirm your filing date on migri.fi.",
      "Applies to applicants aged 18–64; under-18s and those 65+ are outside the test requirement.",
      "Migri organises the test; the University of Helsinki writes the learning material and questions, published around the turn of 2026–2027, with the first sittings expected around March 2027.",
      "Test language is Finnish or Swedish — not English. Digital multiple-choice, taken on site in seven planned locations (capital region, Tampere, Turku, Oulu, Vaasa, Kuopio, Rovaniemi).",
      "Exemptions: Finnish/Swedish matriculation exam, a higher-education degree completed in Finland in Finnish or Swedish, or very weighty reasons.",
      "UniPrep2Go offers a 60-question / 45-minute / 70% Finnish diagnostic (free 25-question version) drawn from a 120-question unique bank (30 per theme), plus a 120-card Anki .apkg for spaced recall on the linked deck page.",
    ],
    candidate_qa: [
      {
        q: "When does Finland’s citizenship test start?",
        a: "For applications submitted from 1 March 2027, unless an exemption applies. Law effective 1 January 2027.",
      },
      {
        q: "Is there an official free kansalaisuuskoe question bank yet?",
        a: "Not a full public timed bank at ship time — watch migri.fi for the University of Helsinki learning materials.",
      },
      {
        q: "What pass score will Finland use?",
        a: "The amended Act says you pass by answering most (valtaosa) questions correctly; government communications cited about 70%. The exact threshold may come by government decree — confirm on migri.fi.",
      },
      {
        q: "Does UniPrep2Go sell a Finland kansalaisuuskoe Anki deck?",
        a: "Yes — a 120-card Finnish Anki deck built from the same items as /mock-exams/finland-kansalaisuuskoe-readiness-check. Take the free mock for theme scores, then drill weak themes in Anki. Independent study aid — not Migri material.",
      },
    ],
    trademark_note:
      "Maahanmuuttovirasto and Finnish government marks belong to Finland. UniPrep2Go is not affiliated with or endorsed by Migri.",
  },
  "ccse-espana": {
    examKey: "ccse-espana",
    pageHeading: "CCSE (España) — Facts & Prep",
    intro:
      "CCSE is Instituto Cervantes’ constitutional and sociocultural knowledge test for Spanish nationality. This page summarizes published format facts plus independent UniPrep2Go study products — not Cervantes exam material.",
    exam_facts: {
      exam_name: "CCSE (Conocimientos constitucionales y socioculturales de España)",
      administered_by: "Instituto Cervantes and authorised exam centres; nationality decisions via Spanish authorities",
      question_count: "25 multiple-choice / true-false in 5 tasks",
      scored_count: "25",
      time_limit: "45 minutes",
      passing_score: "15 of 25 (wrong and blank answers not subtracted)",
      delivery: "Written test at Instituto Cervantes exam centres worldwide",
      verify_at_url: "https://examenes.cervantes.es/es/ccse/que-es",
    },
    official_sources: [
      { label: "Instituto Cervantes — CCSE exam", url: "https://examenes.cervantes.es/es/ccse/que-es" },
    ],
    domain_weights: [
      { domain: "Government, legislation & civic participation", weight: "About 60% of official paper" },
      { domain: "Culture, history & society", weight: "About 40% of official paper" },
    ],
    high_yield_facts: [
      "CCSE is civics knowledge — DELE A2 (or equivalent) is a separate language requirement for most residence-route applicants.",
      "Published CCSE format: 25 questions in 5 tasks, 45 minutes, pass at 15/25; wrong and blank answers are not subtracted.",
      "Tasks mix 3-option items and true/false — study the current Cervantes CCSE manual on examenes.cervantes.es.",
      "UniPrep2Go’s check is a longer 60-question / 45-minute diagnostic — not the official 25-question Cervantes paper.",
    ],
    candidate_qa: [
      {
        q: "Is CCSE the same as DELE A2?",
        a: "No. DELE proves Spanish language. CCSE proves constitutional and sociocultural knowledge. Most applicants need both unless exempt.",
      },
      {
        q: "What is the official CCSE pass mark?",
        a: "15 of 25 correct in 45 minutes. Confirm the current manual and fee on examenes.cervantes.es.",
      },
    ],
    trademark_note:
      "Instituto Cervantes marks belong to Instituto Cervantes. UniPrep2Go is not affiliated with or endorsed by Instituto Cervantes.",
  },
  "polish-citizenship": {
    examKey: "polish-citizenship",
    pageHeading: "Polish Citizenship Civics — Facts & Prep",
    intro:
      "Poland does not currently require a single official citizenship knowledge MCQ for naturalisation; PaF B1 language is the live exam hurdle for many applicants. Legislative drafts have discussed a future wiedza o Polsce test — treat unofficial Q-counts as proposed only. This page summarizes public pathway facts plus UniPrep2Go independent prep.",
    exam_facts: {
      exam_name: "Polish naturalisation (language + proposed civics knowledge)",
      administered_by: "Voivodeship offices / MSWiA for naturalisation; PaF language via NAWA / certyfikatpolski.pl centres",
      delivery:
        "Today: naturalisation file via MSWiA pathway; B1 PaF language exam when required. Proposed civics MCQ: not enacted — verify current MSWiA rules.",
      verify_at_url: "https://www.gov.pl/web/mswia",
    },
    official_sources: [{ label: "Poland — MSWiA", url: "https://www.gov.pl/web/mswia" }],
    domain_weights: [
      { domain: "State, constitution & rights", weight: "Proposed / Prep2Go civics theme" },
      { domain: "History, geography & EU", weight: "Proposed / Prep2Go civics theme" },
      { domain: "Society, culture & daily life", weight: "Proposed / Prep2Go civics theme" },
      { domain: "Education, health & public services", weight: "Proposed / Prep2Go civics theme" },
    ],
    high_yield_facts: [
      "PaF B1 remains the binding language exam for many naturalisation paths today — not this civics diagnostic.",
      "Draft bills discussed ~30–35 MCQs plus open values items — not law until published in Dz.U.",
      "UniPrep2Go offers independent Polish-language civics practice for future-proofing — not a government exam.",
    ],
    candidate_qa: [
      {
        q: "Is there an official Polish citizenship civics exam today?",
        a: "No stable national MCQ is in force in 2026. Verify PaF B1 and MSWiA naturalisation rules on official pages.",
      },
      {
        q: "What should I prepare first?",
        a: "For most applicants today, PaF B1 language evidence and residence/file requirements — use this check only for civic literacy alongside PaF prep.",
      },
    ],
    trademark_note: "Polish government marks belong to the Republic of Poland. Not affiliated with or endorsed by MSWiA.",
  },
  "portugal-nacionalidade": {
    examKey: "portugal-nacionalidade",
    pageHeading: "Portugal Nacionalidade — Civic Knowledge Facts",
    intro:
      "Portugal is introducing a civic knowledge requirement for nationality; public exam-day format (question count, time, pass mark, item bank) remains pending on Justiça / IRN pages. CIPLE A2 language stays a separate live hurdle. UniPrep2Go products are independent prep — not IRN material.",
    exam_facts: {
      exam_name: "Portuguese nationality civic knowledge test (pending specification)",
      administered_by: "Justiça / IRN (or body designated when rules are final); language via CAPLE / CIPLE",
      delivery:
        "Civic knowledge requirement in rollout — confirm binding format on justica.gov.pt before booking. CIPLE A2 language is separate.",
      verify_at_url: "https://justica.gov.pt/Servicos/Pedir-a-nacionalidade-portuguesa",
    },
    official_sources: [
      {
        label: "Justiça — request Portuguese nationality",
        url: "https://justica.gov.pt/Servicos/Pedir-a-nacionalidade-portuguesa",
      },
    ],
    domain_weights: [
      { domain: "State, rights & participation", weight: "Mapped civic theme (pending official bank)" },
      { domain: "Nationality & civic life", weight: "Mapped civic theme (pending official bank)" },
      { domain: "History, geography & EU", weight: "Mapped civic theme (pending official bank)" },
      { domain: "Society & public services", weight: "Mapped civic theme (pending official bank)" },
    ],
    high_yield_facts: [
      "Official MCQ count, timer, and cut score are not stable public specification yet — verify Justiça / IRN notices.",
      "CIPLE A2 (or qualifying Portuguese schooling) remains a separate language bottleneck for many applicants.",
      "UniPrep2Go mock: speculative 60-question diagnostic — switch to official samples when published.",
    ],
    candidate_qa: [
      {
        q: "What is the official Portuguese civic test format?",
        a: "Not fully published at ship time. Confirm on justica.gov.pt — ignore third-party Q-count guesses until IRN publishes a bank.",
      },
      {
        q: "Is this UniPrep2Go test official IRN material?",
        a: "No. It is independent Portuguese-language civics practice mapped to five legal themes — not an IRN exam paper.",
      },
    ],
    trademark_note: "IRN / Justiça marks belong to Portugal. Not affiliated with or endorsed by Portuguese authorities.",
  },
  "belgium-wallonie-citoyennete": {
    examKey: "belgium-wallonie-citoyennete",
    pageHeading: "Wallonia Citoyenneté — Facts & Prep",
    intro:
      "Wallonia has no single regional citizenship MCQ like CCSE; integration combines French language (often toward A2) with parcours d’intégration / citoyenneté steps. A federal Belgian civics test remains proposed only. UniPrep2Go offers independent French diagnostics — not official Walloon government material.",
    exam_facts: {
      exam_name: "Wallonia integration / citoyenneté (no regional citizenship MCQ)",
      administered_by:
        "Parcours d’intégration / citoyenneté partners (Fédération Wallonie-Bruxelles); naturalisation via federal / municipal pathways",
      delivery:
        "French-language integration coursework and municipal naturalisation steps — not one Walloon QCM passport exam today",
      verify_at_url:
        "https://www.wallonie.be/fr/demarches/beneficier-dun-parcours-dintegration-en-tant-que-primo-arrivant",
    },
    official_sources: [
      {
        label: "Wallonia — parcours d'intégration",
        url: "https://www.wallonie.be/fr/demarches/beneficier-dun-parcours-dintegration-en-tant-que-primo-arrivant",
      },
    ],
    domain_weights: [
      { domain: "Institutions & integration", weight: "Parcours / citoyenneté theme" },
      { domain: "History, geography & EU", weight: "Parcours / citoyenneté theme" },
      { domain: "Rights & nationality", weight: "Parcours / citoyenneté theme" },
      { domain: "Society & daily life", weight: "Parcours / citoyenneté theme" },
    ],
    high_yield_facts: [
      "No Walloon citizenship QCM today — prioritize official parcours hours and French A2 placement rules on wallonie.be.",
      "A proposed federal Belgian civics test is not a stable bookable national MCQ until legislation exists.",
      "UniPrep2Go: 60-question French diagnostic from a 120-question bank — independent theme practice.",
    ],
    candidate_qa: [
      {
        q: "Is there an official Walloon citizenship MCQ?",
        a: "No single regional multiple-choice citizenship exam like CCSE. Integration mixes French and parcours d’intégration / citoyenneté.",
      },
      {
        q: "Is this page official Walloon material?",
        a: "No. It is an independent readiness diagnostic on citoyenneté-style themes — confirm live steps with your CRI.",
      },
    ],
    trademark_note:
      "Fédération Wallonie-Bruxelles marks belong to Belgian/Walloon authorities. Not affiliated with or endorsed by the Walloon government.",
  },
  "denmark-indfoedsretsproven": {
    examKey: "denmark-indfoedsretsproven",
    pageHeading: "Denmark Indfødsretsprøven — Facts & Prep",
    intro:
      "Indfødsretsprøven is Denmark’s official citizenship knowledge test for many naturalisation applicants — separate from Danish language requirements. This page summarizes published format themes plus UniPrep2Go independent prep — not New to Denmark exam material.",
    exam_facts: {
      exam_name: "Indfødsretsprøven (Danish citizenship knowledge test)",
      administered_by: "Authorised centres under Danish integration / immigration frameworks (New to Denmark)",
      question_count: "45 multiple-choice (typical published format)",
      scored_count: "45",
      time_limit: "45 minutes",
      passing_score:
        "Dual gate: typically ~36/45 overall plus a separate values/democracy subsection — confirm nyidanmark.dk",
      delivery: "Written multiple-choice at authorised exam centres",
      verify_at_url: "https://www.nyidanmark.dk/en-GB",
    },
    official_sources: [{ label: "Ny i Danmark", url: "https://www.nyidanmark.dk/en-GB" }],
    domain_weights: [
      { domain: "Constitution & democracy", weight: "Official test theme" },
      { domain: "Society, culture & history", weight: "Official test theme" },
      { domain: "Welfare & daily life", weight: "Official test theme" },
      { domain: "Geography, EU & extras", weight: "Official test theme" },
    ],
    high_yield_facts: [
      "Official dual pass gate: overall score plus values/democracy items — passing overall alone can still fail on values.",
      "Fee historically around 946 DKK per attempt — confirm current amount on nyidanmark.dk before booking.",
      "Danish language evidence is a separate naturalisation requirement from this civics sitting.",
      "UniPrep2Go: 60-question / 45-minute single-threshold diagnostic — not the official dual-gate 45-question form.",
    ],
    candidate_qa: [
      {
        q: "What is the official Indfødsretsprøven format?",
        a: "Typically 45 MCQs in 45 minutes with a dual pass gate (~36/45 overall plus values items). Confirm cut scores and fee on nyidanmark.dk.",
      },
      {
        q: "Is this UniPrep2Go test the official Danish exam?",
        a: "No. It is an independent longer diagnostic with a single 70% pass mark — not the official dual-gate paper.",
      },
    ],
    trademark_note:
      "Danish government marks belong to Denmark. UniPrep2Go is not affiliated with or endorsed by New to Denmark.",
  },
  "norway-statsborgerproven": {
    examKey: "norway-statsborgerproven",
    pageHeading: "Norway Statsborgerprøven — Facts & Prep",
    intro:
      "Statsborgerprøven is Norway’s citizenship knowledge test under HK-dir frameworks — separate from Norwegian language requirements and UDI naturalisation decisions. This page summarizes published format facts plus UniPrep2Go independent prep.",
    exam_facts: {
      exam_name: "Statsborgerprøven (Norwegian citizenship knowledge test)",
      administered_by: "HK-dir / Kompetanse Norge (knowledge test); naturalisation via UDI",
      question_count: "36 questions (typically 32 scored)",
      scored_count: "32",
      time_limit: "60 minutes",
      passing_score: "75% on the scored set (HK-dir) — confirm before booking",
      delivery: "Computer-based at authorised centres under HK-dir frameworks",
      verify_at_url: "https://hkdir.no/",
    },
    official_sources: [{ label: "HK-dir", url: "https://hkdir.no/" }],
    domain_weights: [
      { domain: "State & democracy", weight: "HK-dir published themes" },
      { domain: "History, geography & EEA", weight: "HK-dir published themes" },
      { domain: "Rights & society", weight: "HK-dir published themes" },
      { domain: "Public services & everyday civic life", weight: "HK-dir published themes" },
    ],
    high_yield_facts: [
      "Typically 36 questions in 60 minutes with 32 scored items and a 75% pass on the scored set — verify HK-dir figures.",
      "Norwegian language requirements are a separate pathway from Statsborgerprøven.",
      "UniPrep2Go: 60-question / 45-minute diagnostic — longer and differently timed than the official paper.",
    ],
    candidate_qa: [
      {
        q: "What is the official Statsborgerprøven pass mark?",
        a: "Usually 75% on the 32 scored questions — confirm current rules on hkdir.no before you register.",
      },
      {
        q: "Who runs the knowledge test?",
        a: "HK-dir / Kompetanse Norge exam frameworks; UDI decides naturalisation after your file is complete.",
      },
    ],
    trademark_note: "UDI and Norwegian government marks belong to Norway. Not affiliated with or endorsed by UDI.",
  },
  "sweden-medborgarskapsprov": {
    examKey: "sweden-medborgarskapsprov",
    pageHeading: "Sweden Medborgarskapsprov — Facts & Prep",
    intro:
      "Sweden’s Medborgarskapsprov citizenship knowledge test has been proposed / discussed (around August 2026). Until Migrationsverket publishes binding format, fees, and booking rules, treat specifications as provisional. UniPrep2Go offers independent Swedish-language diagnostics — not Migrationsverket material.",
    exam_facts: {
      exam_name: "Medborgarskapsprov (proposed Swedish citizenship knowledge test)",
      administered_by: "Expected: Migrationsverket / designated body when rules are final",
      delivery:
        "Proposed digital MCQ — official question count, timer, and pass mark not stably published yet (verify migrationsverket.se)",
      verify_at_url: "https://www.migrationsverket.se/English.html",
    },
    official_sources: [
      { label: "Migrationsverket — citizenship", url: "https://www.migrationsverket.se/English.html" },
    ],
    domain_weights: [
      { domain: "State & democracy", weight: "Proposed / Prep2Go civics theme" },
      { domain: "History, geography & EU", weight: "Proposed / Prep2Go civics theme" },
      { domain: "Rights & society", weight: "Proposed / Prep2Go civics theme" },
      { domain: "Services & everyday civic life", weight: "Proposed / Prep2Go civics theme" },
    ],
    high_yield_facts: [
      "Official Medborgarskapsprov format is not stably published yet — ignore third-party Q-count guesses until Migrationsverket releases them.",
      "Language and residence requirements continue under current Swedish naturalisation rules alongside any future knowledge test.",
      "UniPrep2Go mock uses 60 questions / 45 minutes / 70% only as a diagnostic scaffold — not an official paper.",
    ],
    candidate_qa: [
      {
        q: "Does Sweden have an official Medborgarskapsprov today?",
        a: "A citizenship knowledge test has been proposed. Until Migrationsverket publishes binding rules, treat it as proposed — not stable for every applicant.",
      },
      {
        q: "Is this UniPrep2Go page Migrationsverket material?",
        a: "No. It is an independent speculative readiness check for civic literacy — verify live requirements on migrationsverket.se.",
      },
    ],
    trademark_note:
      "Migrationsverket marks belong to Sweden. UniPrep2Go is not affiliated with or endorsed by Migrationsverket.",
  },
  "nha-cpct": {
    examKey: "nha-cpct",
    pageHeading: "NHA CPCT/A Exam — Facts, Domains & Prep",
    intro:
      "The NHA Certified Patient Care Technician/Assistant (CPCT/A) exam certifies multi-skilled bedside techs (ADLs, safety, infection control, phlebotomy, EKG). This page summarizes the 2025 NHA test plan; UniPrep2Go products are independent prep (not NHA exam material). CPCT/A is not NHA CCMA, not NHA CPT phlebotomy, and not ASPT.",
    exam_facts: {
      exam_name: "NHA Certified Patient Care Technician/Assistant (CPCT/A) Examination",
      administered_by: "National Healthcareer Association (NHA)",
      question_count: "120 items (100 scored + 20 pretest)",
      scored_count: "100",
      time_limit: "2 hours",
      scoring_scale: "Scaled score 200–500 (NHA candidate handbook)",
      passing_score: "Scaled 390 or higher (NHA handbook for exams covered in that handbook — verify at nhanow.com)",
      delivery:
        "School/program site, PSI test center, or NHA live remote proctoring (verify current options when you schedule)",
      outline_effective_date: "2025 CPCT/A test plan (job analysis 2025). NHA also lists a plan for exams after January 2027 — verify the plan that matches your sitting.",
      verify_at_url:
        "https://www.nhanow.com/certification/nha-certifications/certified-patient-care-technician-assistant-(cpct-a)",
    },
    official_sources: [
      {
        label: "NHA — CPCT/A certification",
        url: "https://www.nhanow.com/certification/nha-certifications/certified-patient-care-technician-assistant-(cpct-a)",
      },
      {
        label: "NHA 2025 CPCT/A Test Plan (100 scored / 20 pretest / 2 hours)",
        url: "https://info.nhanow.com/hubfs/Products/Certified%20Patient%20Care%20Technician%20(CPCT)/Test%20Plan/2025/NHA%202025%20CPCT%20Test%20Plan.pdf",
      },
      {
        label: "NHA Candidate Handbook (scaled 200–500, pass 390)",
        url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      },
    ],
    domain_weights: [
      { domain: "Patient Care", weight: "43 scored items (43%)" },
      { domain: "Compliance, Safety, and Professional Responsibility", weight: "19 scored items (19%)" },
      { domain: "Infection Control", weight: "16 scored items (16%)" },
      { domain: "Phlebotomy and Nonblood Specimen Collection", weight: "12 scored items (12%)" },
      { domain: "EKG", weight: "10 scored items (10%)" },
    ],
    whats_changed: [
      "The 2025 test plan (job analysis 2025) lists 100 scored + 20 pretest items in 2 hours — NHA marketing copy often says “100-question exam.”",
      "NHA prep pages list a separate CPCT/A plan for sittings after January 2027 — confirm which PDF matches your appointment.",
      "Older third-party blogs still quote pre-2025 domain cuts (e.g. Patient Care 45 / Infection 11). Use the 2025 outline: 43 / 19 / 16 / 12 / 10.",
    ],
    high_yield_facts: [
      "Official form is 120 items in 2 hours; only the 100 scored items count toward the scaled score.",
      "NHA exams in the candidate handbook use a 200–500 scale with a passing scaled score of 390.",
      "Patient Care is the heaviest domain (43/100 scored). Do not over-drill EKG (10) at the expense of ADLs and vitals.",
      "CPCT/A is not CCMA (medical assisting), not NHA CPT (phlebotomy-only), and not ASPT.",
      "UniPrep2Go’s check is a 120-question / 120-minute text diagnostic (free 25-question version) drawn from a 240-item bank with four topic buckets — all items scored here; official forms include 20 unscored pretest items and a skills lab.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the NHA CPCT/A exam?",
        a: "The 2025 NHA test plan lists 100 scored items plus 20 pretest items (120 total) in 2 hours. Marketing pages may say “100-question exam.” Verify the plan for your sitting at nhanow.com.",
      },
      {
        q: "What score do you need to pass CPCT/A?",
        a: "NHA’s candidate handbook uses a 200–500 scaled score and requires 390 or higher for exams covered in that handbook. Confirm on your score-report rules at nhanow.com.",
      },
      {
        q: "Is CPCT/A the same as NHA CCMA or NHA CPT phlebotomy?",
        a: "No. CPCT/A is the patient-care technician credential (bedside care plus selected phlebotomy/EKG). CCMA is clinical medical assisting. NHA CPT is the phlebotomy technician exam. ASPT is a different phlebotomy certifier.",
      },
      {
        q: "Is UniPrep2Go’s CPCT readiness check the official NHA exam?",
        a: "No. The 120-question / 120-minute check (free 25-question version) is an independent diagnostic drawn from a 240-item bank. The matching Anki deck is a Exam Pass $25 (lifetime) · 240-card .apkg on uniprep2go.study. Not NHA material.",
      },
    ],
    trademark_note:
      "NHA® and CPCT/A® are trademarks of the National Healthcareer Association. UniPrep2Go is not affiliated with or endorsed by NHA.",
  },
  "nha-cbcs": {
    examKey: "nha-cbcs",
    pageHeading: "NHA CBCS Exam — Facts, Domains & Prep",
    intro:
      "The NHA Certified Billing and Coding Specialist (CBCS) exam certifies entry-level medical billing and coding specialists across the revenue cycle. This page summarizes the public NHA CBCS test plan; UniPrep2Go products are independent prep (not NHA exam material). CBCS is not AAPC CPC and not NHA CCMA.",
    exam_facts: {
      exam_name: "NHA Certified Billing and Coding Specialist (CBCS) Examination",
      administered_by: "National Healthcareer Association (NHA)",
      question_count: "125 items (100 scored + 25 pretest)",
      scored_count: "100",
      time_limit: "3 hours",
      scoring_scale: "Scaled score 200–500 (NHA candidate handbook)",
      passing_score: "Scaled 390 or higher (NHA handbook — verify at nhanow.com)",
      delivery:
        "School/program site, PSI test center, or NHA live remote proctoring (verify current options when you schedule)",
      outline_effective_date:
        "CBCS test plan based on 2020 job analysis (NHA PDF: 100 scored / 25 pretest / 3 hours) — verify the plan that matches your sitting",
      verify_at_url:
        "https://www.nhanow.com/certification/nha-certifications/medical-billing-and-coding-specialist-(cbcs)",
    },
    official_sources: [
      {
        label: "NHA — CBCS certification",
        url: "https://www.nhanow.com/certification/nha-certifications/medical-billing-and-coding-specialist-(cbcs)",
      },
      {
        label: "NHA CBCS Test Plan (100 scored / 25 pretest / 3 hours)",
        url: "https://www.nhanow.com/docs/default-source/test-plans/2021-nha-certified-billing-and-coding-specialist-(cbcs)-test-plan-10-08.pdf",
      },
      {
        label: "NHA Candidate Handbook (scaled 200–500, pass 390)",
        url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      },
    ],
    domain_weights: [
      { domain: "1. The Revenue Cycle and Regulatory Compliance", weight: "15 scored items (15%)" },
      { domain: "2. Insurance Eligibility and Other Payer Requirements", weight: "20 scored items (20%)" },
      { domain: "3. Coding and Coding Guidelines", weight: "32 scored items (32%)" },
      { domain: "4. Billing and Reimbursement", weight: "33 scored items (33%)" },
    ],
    whats_changed: [
      "Public CBCS test plan lists 100 scored + 25 pretest items in 3 hours — marketing pages may say “100-question exam.”",
      "Coding/reference-manual policy for in-room books has changed on some sittings — verify the current Candidate Handbook addendum before exam day (do not assume older open-book rules).",
      "Third-party sites disagree on domain labels and item counts — prefer the NHA CBCS test plan PDF over PracticeTestGeeks-style blogs.",
    ],
    high_yield_facts: [
      "Official form is 125 items in 3 hours; only the 100 scored items count toward the scaled score.",
      "NHA exams in the candidate handbook use a 200–500 scale with a passing scaled score of 390.",
      "Billing and Reimbursement (33) and Coding and Coding Guidelines (32) are the heaviest domains.",
      "CBCS is NHA billing/coding — not AAPC CPC, not CCS, and not NHA CCMA (clinical medical assistant).",
      "UniPrep2Go’s check is a shorter 60-question / 75-minute diagnostic (free 25-question version) with four topic buckets — not a full-length 125-item NHA form.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the NHA CBCS exam?",
        a: "The public NHA CBCS test plan lists 100 scored items plus 25 pretest items (125 total) in 3 hours. Verify the plan for your sitting at nhanow.com.",
      },
      {
        q: "What score do you need to pass CBCS?",
        a: "NHA’s candidate handbook uses a 200–500 scaled score and requires 390 or higher for exams covered in that handbook. Confirm on your score-report rules at nhanow.com.",
      },
      {
        q: "Is CBCS the same as AAPC CPC?",
        a: "No. CBCS is NHA’s Certified Billing and Coding Specialist credential. AAPC CPC is a separate coding certification with its own outline, fee, and exam rules.",
      },
      {
        q: "Is UniPrep2Go’s CBCS readiness check the official NHA exam?",
        a: "No. The 60-question / 75-minute check (free 25-question version) is an independent diagnostic. The matching Anki deck is planned (waitlist) — not a live live deck SKU yet. Not NHA material.",
      },
    ],
    trademark_note:
      "NHA® and CBCS® are trademarks of the National Healthcareer Association. UniPrep2Go is not affiliated with or endorsed by NHA.",
  },
  "nha-cmaa": {
    examKey: "nha-cmaa",
    pageHeading: "NHA CMAA Exam — Facts, Domains & Prep",
    intro:
      "The NHA Certified Medical Administrative Assistant (CMAA) exam certifies front-office medical administrative assistants (scheduling, intake, records, billing basics, communication). This page summarizes the public 2021 NHA CMAA test plan; UniPrep2Go products are independent prep (not NHA exam material). CMAA is not NHA CCMA (clinical medical assisting) and not NHA CBCS (billing/coding specialist).",
    exam_facts: {
      exam_name: "NHA Certified Medical Administrative Assistant (CMAA) Examination",
      administered_by: "National Healthcareer Association (NHA)",
      question_count: "135 items (110 scored + 25 pretest)",
      scored_count: "110",
      time_limit: "2 hours 15 minutes (135 minutes)",
      scoring_scale: "Scaled score 200–500 (NHA candidate handbook)",
      passing_score: "Scaled 390 or higher (NHA handbook — verify at nhanow.com)",
      delivery:
        "School/program site, PSI test center, or NHA live remote proctoring (verify current options when you schedule)",
      outline_effective_date:
        "CMAA test plan based on 2021 job analysis (NHA PDF: 110 scored / 25 pretest / 2 hours 15 minutes) — verify the plan that matches your sitting",
      verify_at_url:
        "https://www.nhanow.com/certification/nha-certifications/medical-admin-assistant-(cmaa)",
    },
    official_sources: [
      {
        label: "NHA — CMAA certification",
        url: "https://www.nhanow.com/certification/nha-certifications/medical-admin-assistant-(cmaa)",
      },
      {
        label: "NHA CMAA Test Plan 2021 (110 scored / 25 pretest / 2h 15m)",
        url: "https://www.nhanow.com/docs/default-source/test-plans/nha_cmaa_test_plan_2021.pdf",
      },
      {
        label: "NHA Candidate Handbook (scaled 200–500, pass 390)",
        url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      },
    ],
    domain_weights: [
      { domain: "1. Foundational Knowledge", weight: "10 scored items" },
      { domain: "2. Communication and Professionalism", weight: "21 scored items" },
      { domain: "3. Medical Law, Ethics, and Compliance", weight: "17 scored items" },
      { domain: "4. Scheduling", weight: "16 scored items" },
      { domain: "5. Patient Encounter", weight: "21 scored items" },
      { domain: "6. Billing and Revenue Cycle", weight: "11 scored items" },
      { domain: "7. Medical Practice Administrative Procedures and Logistics", weight: "14 scored items" },
    ],
    whats_changed: [
      "Public 2021 CMAA test plan lists 110 scored + 25 pretest items in 2 hours 15 minutes — older NHA PDFs that say 20 pretest / 2h 10m are stale.",
      "UniPrep2Go’s check is 60 questions / 50 minutes (free 25-question version) with four topic buckets — shorter than the official 135-item form and not a domain-for-domain clone of NHA’s seven domains.",
    ],
    high_yield_facts: [
      "Official form is 135 items in 135 minutes; only the 110 scored items count toward the scaled score.",
      "NHA exams in the candidate handbook use a 200–500 scale with a passing scaled score of 390.",
      "Communication/professionalism and patient encounter are the heaviest domains (21 scored each); billing is only 11 — do not treat CMAA as a coding exam.",
      "CMAA is front-office admin — not NHA CCMA, not CBCS, and not AAPC CPC.",
      "UniPrep2Go’s check is a 60-question / 50-minute diagnostic (free 25-question version); the matching Anki deck is planned (waitlist), not a live live deck SKU.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the NHA CMAA exam?",
        a: "The 2021 NHA CMAA test plan lists 110 scored items plus 25 pretest items (135 total) in 2 hours 15 minutes. Verify the plan for your sitting at nhanow.com.",
      },
      {
        q: "What score do you need to pass CMAA?",
        a: "NHA’s candidate handbook uses a 200–500 scaled score and requires 390 or higher for exams covered in that handbook. Confirm on your score-report rules at nhanow.com.",
      },
      {
        q: "Is CMAA the same as NHA CCMA?",
        a: "No. CMAA is medical administrative assisting (front desk, scheduling, records, billing basics). CCMA is clinical medical assisting. CBCS is NHA billing/coding.",
      },
      {
        q: "Is UniPrep2Go’s CMAA readiness check the official NHA exam?",
        a: "No. The 60-question / 50-minute check (free 25-question version) is an independent diagnostic. The matching Anki deck is planned (waitlist). Not NHA material.",
      },
    ],
    trademark_note:
      "NHA® and CMAA® are trademarks of the National Healthcareer Association. UniPrep2Go is not affiliated with or endorsed by NHA.",
  },
  "nic-cosmetology-theory": {
    examKey: "nic-cosmetology-theory",
    pageHeading: "NIC Cosmetology Theory Exam — Facts, Domains & Prep",
    intro:
      "Many U.S. states use the NIC National Cosmetology Theory Examination (often delivered via PSI or another vendor) for written licensure. This page summarizes the public NIC Cosmetology Theory CIB; UniPrep2Go products are independent prep (not NIC/PSI or state-board material). Practical/skills exams are usually separate — verify your state Candidate Information Bulletin.",
    exam_facts: {
      exam_name: "NIC National Cosmetology Theory Examination",
      administered_by: "National-Interstate Council of State Boards of Cosmetology (NIC); delivery often via PSI or state vendor",
      question_count: "110 items (100 scored + 10 pretest)",
      scored_count: "100",
      time_limit: "90 minutes (NIC CIB) — some state CIBs allot 120 minutes; verify your board",
      passing_score:
        "Set by the state board / testing vendor (commonly about 70–75% of scored items) — verify your CIB",
      delivery: "Computer-based at approved testing centers (vendor varies by state)",
      outline_effective_date: "NIC Cosmetology Theory CIB effective 7/1/2022 (verify current bulletin before testing)",
      verify_at_url: "https://nictesting.org/",
    },
    official_sources: [
      {
        label: "NIC — Candidate Information Bulletins",
        url: "https://nictesting.org/",
      },
      {
        label: "NIC Cosmetology Theory CIB (Eff. 7/1/2022) — 110 items / 90 minutes",
        url: "https://nictesting.org/wp-content/uploads/formidable/3/NIC_Cosmetology-Theory_ENG_CIB_Eff.-7.1.2022-1.pdf",
      },
    ],
    domain_weights: [
      { domain: "1. Scientific Concepts", weight: "35%" },
      { domain: "2. Hair Care and Services", weight: "45%" },
      { domain: "3. Skin Care and Services", weight: "10%" },
      { domain: "4. Nail Care and Services", weight: "10%" },
    ],
    whats_changed: [
      "NIC Cosmetology Theory CIB (Eff. 7/1/2022) lists 110 items with 100 scored in 90 minutes — some state PSI bulletins use 120 minutes; always download your state’s CIB.",
      "Pass cut scores are state-specific (often ~70–75%); do not treat a third-party blog percentage as official.",
      "Practical/skills exams remain separate in most pathways — this UniPrep mock is theory-only.",
    ],
    high_yield_facts: [
      "NIC Cosmetology Theory is 110 items: 100 scored + 10 pretest; only scored items count.",
      "Hair Care and Services is the heaviest domain (45%); Skin and Nails are 10% each.",
      "Infection control and safety practices sit under Scientific Concepts — not a fifth top-level NIC domain.",
      "UniPrep2Go’s check is a shorter 60-question / 75-minute diagnostic (free 25-question version) — not a full 110-item NIC form.",
      "This is not the esthetician-only or manicurist-only theory exam.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the NIC Cosmetology Theory exam?",
        a: "The NIC Cosmetology Theory CIB lists 110 items (100 scored + 10 pretest) in 90 minutes. Confirm time and pass rules in your state’s Candidate Information Bulletin.",
      },
      {
        q: "What score do you need to pass?",
        a: "Pass scores are set by the state board / testing vendor — commonly around 70–75% of scored items. Verify your CIB before exam day.",
      },
      {
        q: "Is the practical exam included?",
        a: "No. NIC Cosmetology Theory is the written exam. Most states also require a separate practical/skills exam — confirm with your board.",
      },
      {
        q: "Is UniPrep2Go’s cosmetology readiness check the official NIC exam?",
        a: "No. The 60-question / 75-minute check (free 25-question version) is an independent diagnostic. The matching Anki deck is planned (waitlist). Not NIC, PSI, or state-board material.",
      },
    ],
    trademark_note:
      "NIC® and National-Interstate Council of State Boards of Cosmetology marks belong to NIC. UniPrep2Go is not affiliated with or endorsed by NIC or PSI.",
  },
  "cdl-general-knowledge": {
    examKey: "cdl-general-knowledge",
    pageHeading: "CDL General Knowledge Exam — Facts & Prep",
    intro:
      "CDL General Knowledge is the core written knowledge test for a Commercial Learner’s Permit (CLP) and later a Commercial Driver’s License. States administer the exam from FMCSA Commercial Driver’s Manual topics; UniPrep2Go products are independent prep (not a DMV or FMCSA exam). Skills/road testing and endorsement knowledge tests are separate.",
    exam_facts: {
      exam_name: "CDL General Knowledge (Commercial Learner’s Permit / CDL knowledge test)",
      administered_by: "State DMV / licensing agency (FMCSA Commercial Driver’s Manual topics)",
      question_count: "Typically ~50 questions in most states (verify your state CDL manual)",
      scored_count: "All items typically scored (state-specific)",
      time_limit: "Often about 60 minutes where published — many states do not publish a hard limit; verify locally",
      passing_score: "Typically 80% (40 of 50 correct) in most states — confirm with your DMV",
      delivery: "Written or computer-based at state licensing offices / approved vendors",
      outline_effective_date: "Current FMCSA / state CDL manual cycle — download your state’s handbook",
      verify_at_url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
    },
    official_sources: [
      {
        label: "FMCSA — Commercial Driver’s License",
        url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
      },
      {
        label: "Find your state CDL resources",
        url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license/drivers",
      },
    ],
    domain_weights: [
      { domain: "Vehicle systems & inspection", weight: "Handbook section — state manuals vary" },
      { domain: "Safe driving & space management", weight: "Handbook section — state manuals vary" },
      { domain: "Cargo securement & weight", weight: "Handbook section — state manuals vary" },
      { domain: "Emergencies, hours & rules", weight: "Handbook section — state manuals vary" },
    ],
    whats_changed: [
      "Most states still use ~50 General Knowledge questions with an 80% pass — a minority differ; always check your state CDL manual.",
      "ELDT theory/behind-the-wheel training rules apply before skills testing for many first-time CDL applicants — separate from this knowledge mock.",
      "Air Brakes, Combination Vehicles, and endorsements (HazMat, Passenger, School Bus, Tank, Doubles/Triples) are separate knowledge tests.",
    ],
    high_yield_facts: [
      "Typical General Knowledge form: ~50 questions / 80% (40 correct) — verify your state.",
      "UniPrep2Go’s check is a longer 60-question / 75-minute diagnostic drawn from a 120-item bank (free 25-question version) with four topic buckets — not a DMV form.",
      "General Knowledge is not the skills/road test (vehicle inspection, basic controls, road).",
      "Class A applicants usually also need Combination Vehicles knowledge; air-brake vehicles need the Air Brakes knowledge test.",
      "Study your state’s official CDL manual first — free third-party banks (CristCDL, US Permit Prep, state DMV practice) win on volume; UniPrep wins on a no-signup timed diagnostic plus a planned 120-card Anki waitlist, not a live download.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the CDL General Knowledge test?",
        a: "Most states use about 50 questions with an 80% pass (40 correct). Confirm length and cut score in your state’s official CDL manual / DMV page.",
      },
      {
        q: "Is UniPrep2Go’s CDL readiness check the official DMV exam?",
        a: "No. The 60-question / 75-minute check is drawn from a 120-item bank (free 25-question version). The matching Anki deck is planned at 120 cards and is not a live download. Not a state DMV or FMCSA exam.",
      },
      {
        q: "Does this include the skills test or HazMat?",
        a: "No. This page is General Knowledge only. Skills/road testing is separate after a CLP. HazMat and other endorsements have their own knowledge tests.",
      },
    ],
    trademark_note:
      "CDL and FMCSA marks relate to U.S. commercial driver licensing. UniPrep2Go is not affiliated with or endorsed by FMCSA or any state DMV.",
  },
  "armed-security-officer": {
    examKey: "armed-security-officer",
    pageHeading: "Armed Security Officer Exam — Facts & Prep",
    intro:
      "Armed security officer licensing is administered by state boards — there is no single national written exam. Pathways usually stack unarmed/guard-card credentials, firearms training hours, a written knowledge test, and a separate range qualification. UniPrep2Go products are independent prep (not state-board material).",
    exam_facts: {
      exam_name: "Armed Security Officer / Armed Guard Card (state-specific)",
      administered_by: "State security licensing boards (e.g. FL FDACS Class G, TX DPS Level III, CA BSIS firearm permit)",
      question_count: "Varies widely by state (no single national form)",
      time_limit: "State-specific — verify your board bulletin",
      passing_score: "State-specific (often ~70–75% on written portions where published)",
      delivery: "State-approved training schools / licensing vendors; range qualification separate",
      outline_effective_date: "Current state board bulletins — verify before carrying on duty",
      verify_at_url: "https://www.dhs.gov/private-security",
    },
    official_sources: [
      {
        label: "Florida FDACS — Class G (armed) licensing overview",
        url: "https://www.fdacs.gov/Business-Services/Private-Security-Licenses",
      },
      {
        label: "California BSIS — Firearms permit / security",
        url: "https://www.bsis.ca.gov/",
      },
    ],
    domain_weights: [
      { domain: "Use of force & law", weight: "State outline — varies" },
      { domain: "Weapons safety", weight: "State outline — varies" },
      { domain: "Patrol & emergencies", weight: "State outline — varies" },
      { domain: "Ethics & professionalism", weight: "State outline — varies" },
    ],
    whats_changed: [
      "OpenExamPrep and similar sites publish large multi-state free banks — useful for volume; UniPrep is a single no-signup timed diagnostic + planned Anki.",
      "Armed pathways almost always require live-fire qualification separate from any written practice test.",
      "Unarmed guard-card / Class D-style credentials are usually prerequisites — do not treat this mock as the unarmed exam.",
    ],
    high_yield_facts: [
      "No single national armed-security MCQ — confirm your state’s hours, written cut score, and range rules.",
      "UniPrep2Go’s check is a 60-question / 75-minute written diagnostic (free 25-question version) — not a board exam and not range qualification.",
      "≠ Unarmed security officer / guard-card-only pathway (separate UniPrep mock exists).",
      "Firearms training hours and FOID/CCW-style prerequisites are state-specific.",
    ],
    candidate_qa: [
      {
        q: "Is there one national armed security exam?",
        a: "No. Licensing is state-specific. Examples include Florida Class G, Texas Level III, and California BSIS firearm permits — each with its own training and testing rules.",
      },
      {
        q: "Is UniPrep2Go’s armed security check the official exam?",
        a: "No. The 60-question / 75-minute check (free 25-question version) is an independent written diagnostic. The matching Anki deck is planned (waitlist). Not a state board exam.",
      },
      {
        q: "Does this include the firearms range test?",
        a: "No. This is written knowledge only. Most armed pathways require separate instructor-led firearms training and live-fire qualification.",
      },
    ],
    trademark_note:
      "State security licensing marks belong to their respective agencies. UniPrep2Go is not affiliated with or endorsed by FDACS, BSIS, DPS, or other boards.",
  },
  "navta-ava": {
    examKey: "navta-ava",
    pageHeading: "NAVTA AVA Exam — Facts & Prep",
    intro:
      "The NAVTA Approved Veterinary Assistant (AVA) designation is for graduates of NAVTA-approved veterinary assistant programs who pass the proprietary AVA exam administered through VetMedTeam. UniPrep2Go products are independent prep (not NAVTA or VetMedTeam material). AVA is not the VTNE.",
    exam_facts: {
      exam_name: "NAVTA Approved Veterinary Assistant (AVA) Examination",
      administered_by: "NAVTA (exam platform: VetMedTeam)",
      question_count: "100 multiple-choice questions (VetMedTeam public listing)",
      time_limit: "150 minutes (VetMedTeam / third-party listings — verify at enrollment)",
      passing_score: "75%",
      delivery: "Online via VetMedTeam with an approved exam mentor/proctor; program code required",
      outline_effective_date: "Current NAVTA AVA program skills list — NAVTA does not publish domain weights",
      verify_at_url: "https://navta.net/veterinary-assistants-program/",
    },
    official_sources: [
      {
        label: "NAVTA — Veterinary Assistants Program / AVA",
        url: "https://navta.net/veterinary-assistants-program/",
      },
      {
        label: "VetMedTeam — AVA examination registration",
        url: "https://www.vetmedteam.com/class.aspx?id=736",
      },
    ],
    domain_weights: [
      { domain: "Animal restraint", weight: "Skills list — weights not published by NAVTA" },
      { domain: "Nursing assist", weight: "Skills list — weights not published by NAVTA" },
      { domain: "Hospital procedures", weight: "Skills list — weights not published by NAVTA" },
      { domain: "Safety & zoonosis", weight: "Skills list — weights not published by NAVTA" },
    ],
    whats_changed: [
      "NAVTA (effective mid-2026 policy messaging) states it has not reviewed or endorsed third-party online AVA prep courses — prefer VetMedTeam practice options and your approved program materials.",
      "Official AVA remains 100Q / 75% / $100 per attempt via VetMedTeam for approved-program graduates.",
      "Do not confuse AVA with VTNE (AAVSB veterinary technician national exam).",
    ],
    high_yield_facts: [
      "Official AVA: typically 100 questions / 150 minutes / 75% / $100 — verify at VetMedTeam enrollment.",
      "Eligibility: graduate of a NAVTA-approved VA program + program code + exam mentor.",
      "UniPrep2Go’s check is a shorter 60-question / 75-minute diagnostic (free 25-question version) — not a full-length AVA form.",
      "≠ VTNE / veterinary technician credential.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the NAVTA AVA exam?",
        a: "VetMedTeam lists the AVA exam as 100 multiple-choice questions with a 75% pass. Confirm time limit and attempt rules when you enroll.",
      },
      {
        q: "Is AVA the same as VTNE?",
        a: "No. AVA is the veterinary assistant designation. VTNE is the national exam for veterinary technicians / nurses.",
      },
      {
        q: "Is UniPrep2Go’s veterinary assistant check the official AVA exam?",
        a: "No. The 60-question / 75-minute check (free 25-question version) is an independent diagnostic from a 300-item bank. The matching Anki deck is Exam Pass $25 (lifetime) for 220 cards. Not NAVTA or VetMedTeam material.",
      },
    ],
    trademark_note:
      "NAVTA® and AVA® marks belong to the National Association of Veterinary Technicians in America. UniPrep2Go is not affiliated with or endorsed by NAVTA or VetMedTeam.",
  },
  "medical-scribe": {
    examKey: "medical-scribe",
    pageHeading: "Medical Scribe Exam — Facts & Prep",
    intro:
      "Medical scribe competency paths cover clinical documentation (SOAP, HPI, ROS, scribe scope), terminology, EHR workflow, and HIPAA. There is no single national scribe licence — employers, training programs, and bodies such as AHDPG (MSCE → AMSP/CMSP) and ACMSS-style programs each set their own rules. UniPrep2Go products are independent prep (not official scribe exam material). Scribe exams are not NHA CCMA or CMA (AAMA) clinical-assistant exams.",
    exam_facts: {
      exam_name: "Medical Scribe Competency / AHDPG MSCE (common path)",
      administered_by: "Employers, training programs, AHDPG (MSCE), ACMSS-style certifiers",
      question_count:
        "Varies by path — AHDPG MSCE is listed as 100 questions (multiple-choice and fill-in-the-blank)",
      time_limit: "AHDPG MSCE: 1 hour 15 minutes",
      passing_score: "AHDPG MSCE: 80% (80 of 100); UniPrep diagnostic uses 70%",
      delivery:
        "Online; MSCE is $185 per individual registration (bulk $155–$175), audio playback required, 30-day wait before a retake",
      outline_effective_date:
        "Current MSCE Credentialing Exam Blueprint (14 knowledge domains) — AHDPG does not publish domain weights",
      verify_at_url: "https://ahdpg.com/certification/medical-scribe/",
    },
    official_sources: [
      {
        label: "AHDPG — Medical Scribe Certification (MSCE / AMSP / CMSP)",
        url: "https://ahdpg.com/certification/medical-scribe/",
      },
      {
        label: "AHDPG — MSCE registration / exam start",
        url: "https://ahdpg.com/certification/medical-scribe/certification-exam/",
      },
    ],
    domain_weights: [
      { domain: "Clinical documentation (SOAP / HPI / ROS / scribe scope)", weight: "Varies by path" },
      { domain: "Medical terminology & abbreviations", weight: "Varies by path" },
      { domain: "EHR workflow", weight: "Varies by path" },
      { domain: "HIPAA privacy & compliance", weight: "Varies by path" },
    ],
    whats_changed: [
      "AHDPG lists the MSCE as 100 questions / 1 hour 15 minutes / 80% pass / $185, with affiliate bulk pricing of $155–$175 per exam.",
      "The MSCE mixes fill-in-the-blank with multiple-choice items — pure MCQ banks, including UniPrep’s, do not match that format exactly.",
      "AMSP vs CMSP: CMSP requires 200+ documented front-line scribe hours in addition to passing the MSCE — verify with AHDPG.",
      "AHDPG cites The Joint Commission’s updated position that documentation assistants may enter orders at a provider’s direction; those not authorized to submit leave orders pending for licensed staff to verify.",
      "OpenExamPrep and PracticeTestGeeks publish large free MSCE-style banks — UniPrep is a shorter no-signup timed diagnostic plus a Exam Pass $25 (lifetime) · 120-card Anki.",
      "Do not confuse scribe credentials with NHA CCMA or CMA (AAMA) clinical medical assistant exams.",
    ],
    high_yield_facts: [
      "AHDPG MSCE: 100 questions / 75 minutes / 80% to pass / $185 → AMSP; CMSP adds 200+ documented scribe hours.",
      "UniPrep2Go’s check is a shorter 60-question / 75-minute / 70% multiple-choice diagnostic (free 25-question version) — not a full MSCE form.",
      "Scribes document under provider direction — they do not diagnose, treat, or authenticate notes alone.",
      "SOAP: Subjective is what the patient reports, Objective is what is measured or observed, Assessment is the provider’s impression, Plan is orders and follow-up.",
      "Errors in a signed note are corrected by a dated, timed, attributed addendum — never by deleting text or backdating a late entry.",
      "Never document a review of systems or exam element that was not actually performed, and edit template defaults to match the encounter.",
      "Many scribe jobs require no certification at all — check the posting before paying for an exam.",
      "≠ NHA CCMA / CMA (AAMA).",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the MSCE?",
        a: "AHDPG lists the Medical Scribe Certification Exam as 100 questions (multiple-choice plus fill-in-the-blank) in 1 hour 15 minutes, with 80% required to pass and a $185 individual fee. Confirm the current format before you register.",
      },
      {
        q: "Is UniPrep2Go’s medical scribe check the official exam?",
        a: "No. The 60-question / 75-minute / 70% check (free 25-question version) is an independent multiple-choice diagnostic with topic scoring, drawn from a 120 unique bank. The matching Anki deck is Exam Pass $25 (lifetime) · 120 cards on uniprep2go.study. Not AHDPG, ACMSS, or employer material.",
      },
      {
        q: "Is a scribe exam the same as CCMA or CMA?",
        a: "No. CCMA/CMA are clinical medical assistant credentials covering hands-on skills such as injections, phlebotomy, and EKG. Scribe exams focus on documentation, terminology, EHR workflow, and HIPAA.",
      },
      {
        q: "Do you need certification to work as a medical scribe?",
        a: "Often no. Many employers hire and train scribes directly. Where a credential is expected, AHDPG AMSP/CMSP or an ACMSS-style program is the usual path — confirm with the specific job posting.",
      },
      {
        q: "What is on a medical scribe exam?",
        a: "Clinical documentation (SOAP structure, HPI elements, ROS, note integrity, scribe scope), medical terminology and chart abbreviations, EHR workflow (problem list, allergy and medication entry, medication reconciliation, templates), and HIPAA privacy and compliance.",
      },
    ],
    trademark_note:
      "MSCE™, AMSP™, and CMSP™ marks relate to AHDPG credentialing. UniPrep2Go is not affiliated with or endorsed by AHDPG, ACMSS, or employers.",
  },
  "aha-bls": {
    examKey: "aha-bls",
    pageHeading: "AHA BLS Provider — Facts, 2025 Science & Prep",
    intro:
      "American Heart Association Basic Life Support (BLS) Provider certifies healthcare rescuers in high-quality CPR, AED use, choking relief, and team dynamics for adults, children, and infants. HeartCode BLS cognitive is typically about 25 open-resource questions with an 84% pass, plus in-person Adult CPR/AED and Infant CPR skills. UniPrep2Go products are independent cognitive prep (not an AHA course card). Heartsaver/lay CPR and ACLS are different courses.",
    exam_facts: {
      exam_name: "AHA Basic Life Support (BLS) Provider",
      administered_by: "American Heart Association Training Centers",
      question_count: "HeartCode BLS cognitive typically ~25 questions (open-resource); skills are separate",
      time_limit: "Cognitive is untimed / open-resource in HeartCode; skills sessions are instructor-led",
      passing_score: "84% on the cognitive assessment (AHA BLS FAQ — verify at cpr.heart.org)",
      delivery: "Blended HeartCode + in-person skills, or instructor-led classroom at an AHA Training Center",
      outline_effective_date: "2025 AHA Guidelines for CPR and ECC (BLS Provider course materials)",
      verify_at_url: "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training",
    },
    official_sources: [
      {
        label: "AHA — Basic Life Support (BLS) training",
        url: "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training",
      },
      {
        label: "AHA — HeartCode BLS",
        url: "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training/heartcode-bls",
      },
    ],
    domain_weights: [
      { domain: "Adult CPR & AED", weight: "UniPrep mock 25% (15 of 60) — skills also tested in-person" },
      { domain: "Child & infant CPR", weight: "UniPrep mock 25% — 2025: heel of 1 hand or 2 thumbs, not two fingers" },
      { domain: "Choking & opioid emergency", weight: "UniPrep mock 25% — 2025 adult/child FBAO: 5 back blows then 5 abdominal thrusts" },
      { domain: "Team dynamics & special situations", weight: "UniPrep mock 25%" },
    ],
    whats_changed: [
      "2025 AHA/AAP pediatric BLS dropped two-finger infant compressions; use the heel of 1 hand or 2 thumb–encircling hands.",
      "Severe choking in a responsive adult or child: cycles of 5 back blows then 5 abdominal thrusts (not abdominal thrusts alone).",
      "Infant severe FBAO remains 5 back blows then 5 chest thrusts with the heel of 1 hand — no abdominal thrusts.",
    ],
    high_yield_facts: [
      "Official cognitive form is much shorter (~25Q, 84%) than UniPrep’s 60Q / 45 min / 84% diagnostic.",
      "A BLS Provider card still requires skills — this site cannot issue AHA certification.",
      "Adult CPR without an advanced airway: 30:2; two-rescuer child/infant: 15:2; compression rate 100–120/min.",
      "Infant depth about 1.5 inches (4 cm) or one-third AP diameter; adults at least 2 inches (5 cm).",
    ],
    candidate_qa: [
      {
        q: "How many questions is the AHA BLS cognitive exam?",
        a: "HeartCode BLS cognitive is typically about 25 questions, open-resource, with an 84% passing score, plus Adult CPR/AED and Infant CPR skills. UniPrep’s check is 60 questions / 45 minutes / 84% readiness target (free 25-question version) — cognitive only.",
      },
      {
        q: "Is UniPrep’s BLS check an official AHA course?",
        a: "No. The 60-question diagnostic (free 25-question version) is independent practice. The matching Anki deck is planned (waitlist). Passing this page does not issue a BLS Provider card.",
      },
      {
        q: "What changed for infant CPR in 2025?",
        a: "Two-finger compressions are no longer recommended. Compress with the heel of 1 hand or 2 thumb–encircling hands. Severe adult/child choking uses 5 back blows alternating with 5 abdominal thrusts.",
      },
    ],
    trademark_note:
      "AHA®, HeartCode®, and BLS Provider marks belong to the American Heart Association. UniPrep2Go is not affiliated with or endorsed by AHA.",
  },
  "safe-mlo": {
    examKey: "safe-mlo",
    pageHeading: "SAFE MLO Exam — Facts, NMLS Outline & Prep",
    intro:
      "The SAFE Mortgage Loan Originator National Test with Uniform State Test content is the NMLS national exam for residential MLOs. Official sittings are 120 items (115 scored + 5 pretest) in 190 minutes with a 75% passing score under the SAFE Act. UniPrep2Go’s check is a 120-question / 120-minute / 70% readiness diagnostic (free 25-question version) from a 240 unique bank, paired with a live Exam Pass $25 (lifetime) · 240-card Anki. Independent prep — not NMLS exam material.",
    exam_facts: {
      exam_name: "SAFE Mortgage Loan Originator National Test with Uniform State Test Content",
      administered_by: "NMLS / CSBS (Prometric delivery)",
      question_count: "120 items (115 scored + 5 unscored pretest)",
      time_limit: "190 minutes (+ appointment buffer for tutorial/survey)",
      passing_score: "75% (SAFE Act floor)",
      delivery: "Prometric test center or online proctoring — confirm in NMLS",
      outline_effective_date: "Current NMLS MLO Testing Handbook / content outline — verify at nationwidelicensingsystem.org",
      verify_at_url:
        "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_intro-1.html",
    },
    official_sources: [
      {
        label: "NMLS — SAFE MLO testing overview",
        url: "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_intro-1.html",
      },
      {
        label: "NMLS — SAFE MLO content outline",
        url: "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_faq/mlo_testing_hbk_testOutline-1.html",
      },
    ],
    domain_weights: [
      { domain: "Mortgage loan origination activities", weight: "Official ~27%; UniPrep mock bucket Origination" },
      { domain: "Federal mortgage-related laws", weight: "Official ~24%; UniPrep mock bucket Federal law" },
      { domain: "General mortgage knowledge / products", weight: "Official ~20%; UniPrep mock bucket Products" },
      { domain: "Ethics", weight: "Official ~18%; UniPrep mock bucket Ethics & USC" },
      { domain: "Uniform State Content", weight: "Official ~11%; folded into UniPrep Ethics & USC" },
    ],
    whats_changed: [
      "Confirm current national item count, 190-minute seat time, and 75% cut in the live NMLS Testing Handbook.",
      "UniPrep’s free check matches the 120-item count but uses a shorter 120-minute clock and a 70% readiness target.",
      "Linked Anki is live at Exam Pass $25 (lifetime) · 240 unique cards from the same bank (Exam Pass retakes are not a 120-stem shuffle).",
    ],
    high_yield_facts: [
      "Official national: 120 items / 190 min / 75%; UniPrep check: 120Q / 120m / 70% from a 240 unique bank (free 25-question version).",
      "TRID: Loan Estimate within 3 business days of application; Closing Disclosure generally 3 business days before consummation.",
      "RESPA §8 prohibits kickbacks and unearned fees for settlement-service referrals.",
      "ATR/QM rules require documenting ability to repay — QM is a compliance path, not an ATR exemption.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the SAFE MLO national test?",
        a: "120 items (115 scored + 5 pretest) in 190 minutes, with a 75% passing score. UniPrep’s check is 120 questions in 120 minutes (free 25-question version) with a 70% readiness target.",
      },
      {
        q: "Is UniPrep’s SAFE MLO check the official NMLS exam?",
        a: "No. It is an independent diagnostic. The matching Anki deck is a live Exam Pass $25 (lifetime) · 240-card .apkg on uniprep2go.study. Not NMLS material.",
      },
    ],
    trademark_note:
      "NMLS® and SAFE® marks belong to their respective owners. UniPrep2Go is not affiliated with or endorsed by NMLS or CSBS.",
  },
  "abo-ncle-noce": {
    examKey: "abo-ncle-noce",
    pageHeading: "ABO Optician (NOCE) Exam — Facts & Prep",
    intro:
      "The ABO-NCLE National Opticianry Competency Exam (NOCE / ABO Basic) certifies spectacle-dispensing opticians. Official sittings are typically 125 multiple-choice questions in 2 hours (about 100 scored + pretest) with a criterion-referenced Modified Angoff pass — ABO-NCLE does not publish a percent cut. UniPrep2Go’s check is a 60-question / 75-minute / 70% diagnostic (free 25-question version) from a 220 unique bank, paired with a live Exam Pass $25 (lifetime) · 220-card Anki. Spectacle NOCE only — not NCLE contacts and not optometry. Independent prep — not ABO-NCLE material.",
    exam_facts: {
      exam_name: "National Opticianry Competency Examination (NOCE / ABO Basic)",
      administered_by: "ABO-NCLE (Prometric delivery)",
      question_count: "Typically 125 multiple-choice (about 100 scored + pretest)",
      time_limit: "2 hours",
      passing_score: "Criterion-referenced (Modified Angoff); no published percent cut",
      delivery: "Prometric test center or ProProctor remote — confirm with ABO-NCLE",
      outline_effective_date: "Current ABO-NCLE Basic Examination Handbook — verify at abo-ncle.org",
      verify_at_url: "https://www.abo-ncle.org/ABONCLE/ABONCLE/Exams/ABO-NCLE-Exams/ABO-NCLE-Basic-Exam.aspx",
    },
    official_sources: [
      {
        label: "ABO-NCLE — Basic Exam",
        url: "https://www.abo-ncle.org/ABONCLE/ABONCLE/Exams/ABO-NCLE-Exams/ABO-NCLE-Basic-Exam.aspx",
      },
    ],
    domain_weights: [
      { domain: "Basic optics", weight: "UniPrep mock 25%" },
      { domain: "Lenses & materials", weight: "UniPrep mock 25%" },
      { domain: "Fitting & adjustments", weight: "UniPrep mock 25%" },
      { domain: "Instruments & regulations", weight: "UniPrep mock 25%" },
    ],
    whats_changed: [
      "Confirm current NOCE item count and seating rules in the live Basic Examination Handbook.",
      "NCLE contact-lens exam is a separate credential — do not mix CLRE content into NOCE prep.",
      "Linked Anki is live at Exam Pass $25 (lifetime) · 220 unique cards from the same bank as the timed 60Q diagnostic (free 25-question version).",
    ],
    high_yield_facts: [
      "Official NOCE ≈ 125Q / 2h, criterion-referenced pass; UniPrep check is 60Q / 75m / 70% (free 25-question version) from a 220 unique bank + Exam Pass $25 (lifetime) · 220 Anki.",
      "Index of refraction governs how much light slows/bends; Abbe number tracks dispersion.",
      "Vertex distance changes effective power for higher prescriptions.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ABO NOCE?",
        a: "Typically 125 multiple-choice questions in 2 hours, with about 100 scored. Pass is criterion-referenced. UniPrep’s check is a shorter 60-question / 75-minute diagnostic (free 25-question version) drawn from a 300-question bank.",
      },
      {
        q: "Is this the NCLE contact-lens exam?",
        a: "No. UniPrep’s ABO Optician check targets the spectacle NOCE. NCLE/CLRE is a separate contact-lens exam.",
      },
    ],
    trademark_note:
      "ABO-NCLE® and related marks belong to ABO-NCLE. UniPrep2Go is not affiliated with or endorsed by ABO-NCLE.",
  },
  "ardms-spi": {
    examKey: "ardms-spi",
    pageHeading: "ARDMS SPI Exam — Facts, Physics Outline & Prep",
    intro:
      "The ARDMS Sonography Principles & Instrumentation (SPI) exam is the ultrasound physics and instrumentation gate for most ARDMS specialty credentials. Official sittings are about 110 multiple-choice questions in 2 hours with a scaled passing score of 555 on a 300–700 scale (Inteleos). UniPrep2Go products are independent text/physics prep (no image-interpretation items) and are not ARDMS exams. ABD/OB specialty exams are separate.",
    exam_facts: {
      exam_name: "ARDMS Sonography Principles & Instrumentation (SPI)",
      administered_by: "ARDMS / Inteleos",
      question_count: "About 110 multiple-choice questions (verify current bulletin)",
      time_limit: "2 hours",
      scoring_scale: "Scaled 300–700 (Inteleos)",
      passing_score: "Scaled 555 (verify current ARDMS/Inteleos score report rules)",
      delivery: "Pearson VUE test center or other Inteleos-scheduled delivery — confirm when you book",
      outline_effective_date: "Current ARDMS SPI content outline — verify at ardms.org",
      verify_at_url: "https://www.ardms.org/get-certified/spi/",
    },
    official_sources: [
      {
        label: "ARDMS — SPI examination",
        url: "https://www.ardms.org/get-certified/spi/",
      },
      {
        label: "Inteleos / ARDMS candidate resources",
        url: "https://www.inteleos.org/",
      },
    ],
    domain_weights: [
      { domain: "Ultrasound physics basics", weight: "UniPrep mock 25% (session 15 of 60; bank 30 of 120)" },
      { domain: "Transducers & beam formation", weight: "UniPrep mock 25%" },
      { domain: "Doppler & hemodynamics", weight: "UniPrep mock 25%" },
      { domain: "Artifacts, quality & safety", weight: "UniPrep mock 25%" },
    ],
    whats_changed: [
      "Confirm current SPI item count, time, and scaled pass in the live ARDMS/Inteleos bulletin — third-party blogs still quote older forms.",
      "SPI remains physics/instrumentation; image-heavy ABD/OB specialty exams are separate ARDMS sittings.",
      "UniPrep Anki is live at Exam Pass $25 (lifetime) · 120 unique cards paired with a 60Q timed diagnostic (free 25-question version) from the same 120 bank.",
    ],
    high_yield_facts: [
      "Official SPI ≈ 110 Q / 2 h / scaled 555; UniPrep’s check is 60 Q / 75 min / 70% from a 120 unique bank (free 25-question version).",
      "Propagation speed c = fλ; acoustic impedance Z = density × speed.",
      "Spatial pulse length = n × λ; axial resolution ≈ SPL/2.",
      "Doppler shift fd = 2 v f0 cosθ / c; shift ≈ 0 at 90°.",
      "Mechanical index tracks cavitation risk; thermal index tracks heating (ALARA).",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ARDMS SPI exam?",
        a: "About 110 multiple-choice questions in 2 hours. The scaled passing score is 555 on a 300–700 scale. UniPrep’s check is a shorter 60-question / 75-minute diagnostic (free 25-question version) drawn from a 120 unique bank.",
      },
      {
        q: "Is UniPrep’s SPI check the official ARDMS exam?",
        a: "No. The 60-question check (free 25-question version) is independent text/physics practice. The matching Anki deck is a live Exam Pass $25 (lifetime) · 120-card .apkg on uniprep2go.study. Not ARDMS/Inteleos material.",
      },
      {
        q: "Does SPI include ABD or OB image items?",
        a: "No. SPI is physics and instrumentation. Abdominal and OB/GYN image interpretation are separate ARDMS specialty exams.",
      },
    ],
    trademark_note:
      "ARDMS® and SPI® marks belong to Inteleos/ARDMS. UniPrep2Go is not affiliated with or endorsed by ARDMS or Inteleos.",
  },
  "ascp-mlt": {
    examKey: "ascp-mlt",
    pageHeading: "ASCP MLT Exam — Facts, Content Areas & Prep",
    intro:
      "The ASCP Board of Certification Medical Laboratory Technician exam, MLT(ASCP), certifies bench technicians across blood bank, chemistry, hematology, microbiology, urinalysis, immunology, and laboratory operations. Official sittings are 100 computer-adaptive multiple-choice questions in 2 hours 30 minutes with a scaled passing score of 400 on a 100–999 scale. UniPrep2Go’s check is a shorter 60-question / 75-minute linear diagnostic (free 25-question version; not CAT). Independent prep — not ASCP BOC exam material. MLT is not MLS; California-only MLT licensure is a separate 80-question / 2-hour form.",
    exam_facts: {
      exam_name: "Medical Laboratory Technician — MLT(ASCP) / MLT(ASCPi)",
      administered_by: "ASCP Board of Certification (BOC)",
      question_count: "100 multiple-choice, one best answer (computer adaptive)",
      time_limit: "2 hours 30 minutes",
      scoring_scale: "Scaled 100–999 (ASCP BOC CAT)",
      passing_score: "Scaled 400 (no fixed percent correct)",
      delivery: "Computer adaptive testing (CAT) via Pearson VUE — confirm when you book",
      outline_effective_date:
        "Current ASCP BOC MLT content guideline — verify at ascp.org (guideline PDF on BOC site)",
      verify_at_url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT",
    },
    official_sources: [
      {
        label: "ASCP BOC — Medical Laboratory Technician (MLT)",
        url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT",
      },
      {
        label: "ASCP BOC — About the examination (100Q / 2h30 / scaled 400; CA MLT 80Q / 2h)",
        url: "https://www.ascp.org/boc/earn-a-credential/examination-process/about-the-examination",
      },
      {
        label: "ASCP BOC — MLT(ASCP) / MLT(ASCPi) content guideline PDF",
        url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_mlt_content_guideline.pdf",
      },
    ],
    domain_weights: [
      { domain: "Blood Banking", weight: "15–20% official · UniPrep mock 25% (15 of 60)" },
      { domain: "Chemistry", weight: "20–25% official · UniPrep mock 25%" },
      { domain: "Hematology", weight: "20–25% official · UniPrep mock 25%" },
      { domain: "Microbiology", weight: "15–20% official · UniPrep mock 25%" },
      { domain: "Urinalysis and Other Body Fluids", weight: "5–10% official (folded into UniPrep chemistry items)" },
      { domain: "Immunology", weight: "5–10% official (folded into UniPrep micro/blood-bank items)" },
      { domain: "Laboratory Operations", weight: "5–10% official (QC/safety folded into UniPrep topics)" },
    ],
    whats_changed: [
      "National MLT(ASCP) remains 100 CAT items / 2 hours 30 minutes / scaled 400 — third-party mocks that use 180 minutes or a percent pass are not the BOC scale.",
      "California state-licensure MLT is 80 questions / 2 hours — not the national form.",
      "UniPrep’s check is 60 questions / 75 minutes / 70% diagnostic (free 25-question version) with four benches — not CAT and not 1:1 BOC percentages.",
    ],
    high_yield_facts: [
      "Official MLT(ASCP): 100 CAT MCQ / 2h30 / scaled 400 (100–999). UniPrep check: 60Q / 75 min / 70% linear diagnostic (free 25-question version).",
      "Heaviest official areas: chemistry and hematology (20–25% each); blood bank and microbiology 15–20%.",
      "MLT is technician-level — ASCP MLS is a separate, higher credential with its own guideline.",
      "Packed RBCs 1–6°C; platelets 20–24°C with agitation; do not report hemolyzed potassium as the patient’s K.",
      "California-only MLT licensure sitting is 80Q / 2h.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ASCP MLT exam?",
        a: "The national MLT(ASCP) exam is 100 computer-adaptive multiple-choice questions in 2 hours 30 minutes. The scaled passing score is 400 on a 100–999 scale. UniPrep’s check is a shorter 60-question / 75-minute linear diagnostic (free 25-question version).",
      },
      {
        q: "Is UniPrep’s MLT check the official ASCP exam?",
        a: "No. The 60-question check (free 25-question version) is independent practice. The matching Anki deck is planned (waitlist). Not ASCP BOC material.",
      },
      {
        q: "Is MLT the same as MLS?",
        a: "No. MLT(ASCP) is the medical laboratory technician credential. MLS(ASCP) is the medical laboratory scientist exam with a different content guideline and eligibility path.",
      },
    ],
    trademark_note:
      "ASCP® and BOC® marks belong to the American Society for Clinical Pathology. UniPrep2Go is not affiliated with or endorsed by ASCP.",
  },
  "ascp-mls": {
    examKey: "ascp-mls",
    pageHeading: "ASCP MLS Exam — Facts, Content Areas & Prep",
    intro:
      "The ASCP Board of Certification Medical Laboratory Scientist exam, MLS(ASCP), certifies clinical laboratory scientists across blood bank, chemistry, hematology, microbiology, urinalysis, immunology, and laboratory operations. Official sittings are 100 computer-adaptive multiple-choice questions in 2 hours 30 minutes with a scaled passing score of 400 on a 100–999 scale. UniPrep2Go’s check is a shorter 60-question / 90-minute linear diagnostic (free 25-question version; not CAT). Independent prep — not ASCP BOC exam material. MLS is not MLT.",
    exam_facts: {
      exam_name: "Medical Laboratory Scientist — MLS(ASCP) / MLS(ASCPi)",
      administered_by: "ASCP Board of Certification (BOC)",
      question_count: "100 multiple-choice, one best answer (computer adaptive)",
      time_limit: "2 hours 30 minutes",
      scoring_scale: "Scaled 100–999 (ASCP BOC CAT)",
      passing_score: "Scaled 400 (no fixed percent correct)",
      delivery: "Computer adaptive testing (CAT) via Pearson VUE — confirm when you book",
      outline_effective_date:
        "Current ASCP BOC MLS content guideline — verify at ascp.org (guideline PDF on BOC site)",
      verify_at_url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLS",
    },
    official_sources: [
      {
        label: "ASCP BOC — Medical Laboratory Scientist (MLS)",
        url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLS",
      },
      {
        label: "ASCP BOC — About the examination (100Q / 2h30 / scaled 400)",
        url: "https://www.ascp.org/boc/earn-a-credential/examination-process/about-the-examination",
      },
      {
        label: "ASCP BOC — MLS(ASCP) / MLS(ASCPi) content guideline PDF",
        url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_mls_content_guideline.pdf",
      },
    ],
    domain_weights: [
      { domain: "Blood Banking", weight: "17–22% official · UniPrep mock 25% (15 of 60)" },
      { domain: "Chemistry", weight: "17–22% official · UniPrep mock 25%" },
      { domain: "Hematology", weight: "17–22% official · UniPrep mock 25%" },
      { domain: "Microbiology", weight: "17–22% official · UniPrep mock 25% (with immunology items)" },
      { domain: "Urinalysis and Other Body Fluids", weight: "5–10% official (folded into UniPrep chemistry items)" },
      { domain: "Immunology", weight: "5–10% official (folded into UniPrep micro/immuno items)" },
      { domain: "Laboratory Operations", weight: "5–10% official (QC/safety folded into UniPrep topics)" },
    ],
    whats_changed: [
      "National MLS(ASCP) remains 100 CAT items / 2 hours 30 minutes / scaled 400 — third-party mocks that use a percent pass are not the BOC scale.",
      "UniPrep’s check is 60 questions / 90 minutes / 70% diagnostic (free 25-question version) with four benches — not CAT and not 1:1 BOC percentages.",
      "MLT(ASCP) is a separate technician credential with the same sitting shape but a different guideline and eligibility path.",
    ],
    high_yield_facts: [
      "Official MLS(ASCP): 100 CAT MCQ / 2h30 / scaled 400 (100–999). UniPrep check: 60Q / 90 min / 70% linear diagnostic (free 25-question version).",
      "Heaviest official areas: blood bank, chemistry, hematology, and microbiology (17–22% each); UA, immunology, and lab ops 5–10% each.",
      "MLS is scientist-level — ASCP MLT is a separate technician credential.",
      "Packed RBCs 1–6°C; platelets 20–24°C with agitation; do not report hemolyzed potassium as the patient’s K.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ASCP MLS exam?",
        a: "The national MLS(ASCP) exam is 100 computer-adaptive multiple-choice questions in 2 hours 30 minutes. The scaled passing score is 400 on a 100–999 scale. UniPrep’s check is a shorter 60-question / 90-minute linear diagnostic (free 25-question version).",
      },
      {
        q: "Is UniPrep’s MLS check the official ASCP exam?",
        a: "No. The 60-question check (free 25-question version) is independent practice. The matching Anki deck is planned (waitlist). Not ASCP BOC material.",
      },
      {
        q: "Is MLS the same as MLT?",
        a: "No. MLS(ASCP) is the medical laboratory scientist credential. MLT(ASCP) is the medical laboratory technician exam with a different content guideline and eligibility path.",
      },
    ],
    trademark_note:
      "ASCP® and BOC® marks belong to the American Society for Clinical Pathology. UniPrep2Go is not affiliated with or endorsed by ASCP.",
  },
  "aswb-bachelors": {
    examKey: "aswb-bachelors",
    pageHeading: "ASWB Bachelors Exam — Facts, Blueprint & Prep",
    intro:
      "The ASWB Bachelors exam is the social-work licensing test used in many jurisdictions for BSW-level titles such as LSW or LBSW. As of 3 August 2026 the sitting is 122 questions (110 scored + 12 pretest) in 4 hours on a three-area blueprint. UniPrep2Go’s check is a shorter 60-question / 75-minute diagnostic (free 25-question version) on four generalist buckets. Independent prep — not ASWB exam material. Not the Masters, Advanced Generalist, or Clinical (LCSW) exam.",
    exam_facts: {
      exam_name: "ASWB Bachelors (LSW / LBSW-style) Social Work Licensing Exam",
      administered_by: "Association of Social Work Boards (ASWB)",
      question_count: "122 multiple-choice (110 scored + 12 unscored pretest) from 3 August 2026",
      scored_count: "110",
      time_limit: "4 hours (two 61-question sections)",
      passing_score:
        "Form-equated; generally about 66–78 of 110 scored — no single published percent",
      delivery: "Pearson VUE computer-based; mixture of 3- and 4-option items",
      outline_effective_date: "3 August 2026 (2026 blueprint; 2018 blueprint if you tested before that date)",
      verify_at_url: "https://www.aswb.org/2026exams/",
    },
    official_sources: [
      { label: "ASWB — 2026 exams (122Q / 4 hours / three content areas)", url: "https://www.aswb.org/2026exams/" },
      { label: "ASWB — exam scoring (generally 66–78 of 110 scored)", url: "https://www.aswb.org/exam/exam-scoring/" },
      { label: "ASWB Examination Guidebook", url: "https://www.aswb.org/exam/getting-ready-for-the-exam/" },
    ],
    domain_weights: [
      { domain: "Values and Ethics", weight: "One of three 2026 blueprint areas (verify current % in the Guidebook)" },
      { domain: "Assessment and Planning", weight: "One of three 2026 blueprint areas" },
      { domain: "Intervention and Practice", weight: "One of three 2026 blueprint areas" },
      { domain: "UniPrep buckets", weight: "Human development, assessment, intervention, ethics — 15 items each (60Q mock)" },
    ],
    whats_changed: [
      "From 3 August 2026: 122 questions (110+12) vs 170 (150+20) on the 2018 blueprint; three content areas vs four; more three-option items.",
      "Pass remains form-equated (about 66–78 of 110 scored on 2026 forms). Fee is typically $230 for Bachelors (confirm on aswb.org).",
      "UniPrep’s check is 60 questions / 75 minutes / 70% diagnostic (free 25-question version) — not a 4-hour 122-item sitting.",
    ],
    high_yield_facts: [
      "Official Bachelors from 3 Aug 2026: 122Q / 4h / 110 scored. UniPrep: 60Q / 75 min / 70%.",
      "Bachelors is generalist (case management, HBSE, ethics) — not LCSW psychotherapy/DSM as the tested skill.",
      "ASWB’s official online practice test is paid and for registered candidates only.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ASWB Bachelors exam?",
        a: "From 3 August 2026: 122 questions (110 scored + 12 pretest) in 4 hours. Before that date the 2018 form was 170 (150+20). UniPrep’s check is 60 questions / 75 minutes (free 25-question version).",
      },
      {
        q: "Is UniPrep’s Bachelors check the official ASWB exam?",
        a: "No. Independent 60-question practice. Matching Anki is planned (waitlist). Not ASWB material.",
      },
      {
        q: "Is ASWB Bachelors the same as Clinical / LCSW?",
        a: "No. Bachelors is BSW-level generalist licensure. Clinical is the LCSW exam with a different knowledge set (assessment, diagnosis concepts, psychotherapy).",
      },
    ],
    trademark_note:
      "ASWB® is a mark of the Association of Social Work Boards. UniPrep2Go is not affiliated with or endorsed by ASWB.",
  },
  "aswb-clinical": {
    examKey: "aswb-clinical",
    pageHeading: "ASWB Clinical (LCSW) Exam — Facts, Blueprint & Prep",
    intro:
      "The ASWB Clinical exam is the clinical social-work licensing test used for LCSW (or equivalent) in most U.S. jurisdictions. As of 3 August 2026 it is 122 questions (110 scored + 12 pretest) in 4 hours on three content areas. UniPrep’s check is a shorter 60-question / 75-minute diagnostic (free 25-question version) on clinical assessment, diagnosis concepts, psychotherapy, and ethics. Independent prep — not ASWB material. Not Bachelors/LSW and not Masters-only LMSW.",
    exam_facts: {
      exam_name: "ASWB Clinical (LCSW) Social Work Licensing Exam",
      administered_by: "Association of Social Work Boards (ASWB)",
      question_count: "122 multiple-choice (110 scored + 12 unscored pretest) from 3 August 2026",
      scored_count: "110",
      time_limit: "4 hours (two 61-question sections)",
      passing_score:
        "Form-equated; generally about 66–78 of 110 scored — no single published percent",
      delivery: "Pearson VUE computer-based; mixture of 3- and 4-option items",
      outline_effective_date: "3 August 2026 (2026 blueprint)",
      verify_at_url: "https://www.aswb.org/2026exams/",
    },
    official_sources: [
      { label: "ASWB — 2026 exams", url: "https://www.aswb.org/2026exams/" },
      { label: "ASWB — exam scoring", url: "https://www.aswb.org/exam/exam-scoring/" },
      { label: "ASWB Examination Guidebook", url: "https://www.aswb.org/exam/getting-ready-for-the-exam/" },
    ],
    domain_weights: [
      { domain: "Values and Ethics", weight: "Largest 2026 Clinical area (verify current % in the Guidebook)" },
      { domain: "Assessment and Planning", weight: "2026 Clinical area" },
      { domain: "Intervention and Practice", weight: "2026 Clinical area" },
      { domain: "UniPrep buckets", weight: "Clinical assessment, diagnosis concepts, psychotherapy, ethics — 15 each" },
    ],
    whats_changed: [
      "From 3 August 2026: 122 questions vs 170; three content areas vs four; more application items and three-option questions.",
      "Clinical fee is typically $260 (confirm on aswb.org). UniPrep mock is 60Q / 75 min — not 4 hours.",
    ],
    high_yield_facts: [
      "Official Clinical from 3 Aug 2026: 122Q / 4h / 110 scored. UniPrep: 60Q / 75 min / 70%.",
      "Clinical tests LCSW judgment (risk, DSM-5-TR concepts, EBP matching) — not Bachelors case-management clones.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the ASWB Clinical exam?",
        a: "From 3 August 2026: 122 questions (110 scored + 12 pretest) in 4 hours. Pass is form-equated (generally about 66–78 of 110 scored). UniPrep’s check is 60 questions / 75 minutes (free 25-question version).",
      },
      {
        q: "Is UniPrep’s Clinical check the official ASWB exam?",
        a: "No. Independent 60-question practice. Matching Anki is planned (waitlist). Not ASWB material.",
      },
      {
        q: "Is ASWB Clinical the same as Bachelors / LSW?",
        a: "No. Clinical is LCSW-level. Bachelors is BSW generalist. Do not sit the wrong category.",
      },
    ],
    trademark_note:
      "ASWB® is a mark of the Association of Social Work Boards. UniPrep2Go is not affiliated with or endorsed by ASWB.",
  },
  "nic-barber-theory": {
    examKey: "nic-barber-theory",
    pageHeading: "NIC Barber Styling Theory Exam — Facts & Prep",
    intro:
      "Many U.S. states use the NIC National Barber Styling Theory examination for the written barber license. Per the 2026 NIC Barber Styling Theory CIB (Prometric, effective December 2026), the form is 110 items (100 scored + 10 unscored pretest) in 90 minutes; the practical/skills exam is separate. Passing scaled scores are set by the state board (often 75). UniPrep’s check is a 60-question / 75-minute theory diagnostic (free 25-question version). Independent prep — not NIC or a state board exam. Not NIC Cosmetology Theory.",
    exam_facts: {
      exam_name: "NIC National Barber Styling Theory Examination",
      administered_by: "National-Interstate Council of State Boards of Cosmetology (NIC) via state boards",
      question_count: "110 items (100 scored / weighted + 10 unscored pretest) per NIC Barber Styling Theory CIB 2026",
      scored_count: "100",
      time_limit: "90 minutes (NIC Barber Styling theory)",
      passing_score: "Set by the state board (commonly scaled 75 — verify your CIB)",
      delivery: "Computer-based theory; practical/skills sitting is a separate exam",
      outline_effective_date: "NIC Barber Styling Theory CIB effective 1 December 2026 (bulletins 9 Jan 2026 / 1 Dec 2026)",
      verify_at_url:
        "https://www.prometric.com/files/nic/nic-barber-styling-theory-cib-2026.pdf",
    },
    official_sources: [
      { label: "NIC testing — candidate bulletins", url: "https://nictesting.org/" },
      {
        label: "NIC National Barber Styling Theory CIB 2026 (Prometric PDF)",
        url: "https://www.prometric.com/files/nic/nic-barber-styling-theory-cib-2026.pdf",
      },
    ],
    domain_weights: [
      { domain: "Scientific Concepts (infection control, anatomy, chemistry)", weight: "35% official NIC" },
      { domain: "Hair Care Services", weight: "40% official NIC (haircutting/styling/chemical services in CIB)" },
      { domain: "UniPrep buckets", weight: "Infection, cutting/shaving, chemical services, state-law themes — 15 each" },
    ],
    whats_changed: [
      "NIC Barber Styling Theory CIB 2026: 110 items / 90 minutes (100 scored + 10 unscored pretest). Confirm your state uses this form.",
      "UniPrep mock is 60Q / 75 min theory only — shorter than official item count and clock; not the practical.",
    ],
    high_yield_facts: [
      "Official NIC Barber Styling theory (2026 CIB): 110 items (100 scored) / 90 min. UniPrep: 60Q / 75 min / 70%.",
      "Practical/skills exam is separate. California and some states use a different written form.",
      "≠ NIC Cosmetology Theory (separate NIC theory form).",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the NIC Barber theory exam?",
        a: "NIC National Barber Styling Theory CIB 2026: 110 items of which 100 are scored (10 unscored pretest), 90 minutes. Your state may use a different NIC form — read your CIB. UniPrep’s check is 60 questions / 75 minutes (free 25-question version).",
      },
      {
        q: "Is UniPrep’s Barber check the official NIC exam?",
        a: "No. Independent theory practice. Matching Anki is planned. Not NIC or state-board material. Practical exam is separate.",
      },
    ],
    trademark_note:
      "NIC® is a mark of the National-Interstate Council of State Boards of Cosmetology. UniPrep2Go is not affiliated with NIC or any state barber board.",
  },
  "medication-aide": {
    examKey: "medication-aide",
    pageHeading: "Medication Aide / MACE Exam — Facts & Prep",
    intro:
      "Medication aide (CMA-med-aide / MACE) exams certify nurse aides to administer certain medications in long-term care under nurse supervision. There is no single national license: many states use NCSBN’s Medication Aide Certification Examination (MACE), typically 60 multiple-choice questions in 2 hours (some Credentia/NCSBN outlines list 50 scored + 10 pretest). Other states (e.g. Alabama written 50Q) use their own form. UniPrep’s check is a 60-question / 75-minute diagnostic (free 25-question version). Independent prep — not NCSBN, Credentia, or a state board exam. Not RN/LPN and not NNAAP CNA.",
    exam_facts: {
      exam_name: "Medication Aide / Medication Assistant (often MACE®)",
      administered_by: "State boards of nursing / nurse-aide registries (NCSBN MACE in participating states)",
      question_count: "Typical Credentia/NCSBN MACE: 60 multiple-choice (often 50 scored + 10 pretest); some states 50 scored only — verify your handbook",
      time_limit: "Typically 2 hours for MACE written",
      passing_score: "Set by NCSBN/state (not a published national percent)",
      delivery: "Computer-based written; skills/competency may be separate by state",
      outline_effective_date: "State handbook current year — MACE content is NCSBN-developed where used",
      verify_at_url: "https://www.ncsbn.org/",
    },
    official_sources: [
      { label: "NCSBN — exams and MACE information", url: "https://www.ncsbn.org/" },
      {
        label: "Example Credentia Colorado MACE handbook (60Q / 2 hours)",
        url: "https://credentia.com/storage/handbooks/co-mace-candidate-handbook.pdf",
      },
    ],
    domain_weights: [
      { domain: "Medication administration, observation, reporting", weight: "~60% on published MACE outlines" },
      { domain: "Medication concepts / measurements", weight: "~24% on published MACE outlines" },
      { domain: "Authorized duties / scope", weight: "~16% on published MACE outlines" },
      { domain: "UniPrep buckets", weight: "Six rights, routes, safety, documentation — 15 each" },
    ],
    whats_changed: [
      "MACE is state-adopted, not a universal U.S. license. Confirm your board’s handbook before treating 60Q/2h as yours.",
      "UniPrep mock is 60Q / 75 min — same item count as typical MACE, shorter clock, 70% diagnostic pass.",
    ],
    high_yield_facts: [
      "Typical MACE: 60Q / 2h. UniPrep: 60Q / 75 min / 70%.",
      "Medication aides work under nurse supervision — do not independently change doses or start IVs.",
      "≠ NNAAP CNA (70Q / 2h written + skills) and ≠ LPN/RN.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the medication aide exam?",
        a: "Where the state uses MACE, the written exam is typically 60 multiple-choice questions in 2 hours (some outlines: 50 scored + 10 pretest). Other states differ (example: Alabama 50 items). UniPrep’s check is 60 questions / 75 minutes (free 25-question version).",
      },
      {
        q: "Is UniPrep’s Medication Aide check the official MACE?",
        a: "No. Independent practice. Matching Anki is planned. Not NCSBN/Credentia/state-board material.",
      },
    ],
    trademark_note:
      "MACE® is associated with NCSBN. UniPrep2Go is not affiliated with NCSBN, Credentia, or any state board of nursing.",
  },
  "nic-nail-theory": {
    examKey: "nic-nail-theory",
    pageHeading: "Nail Technician / NIC Nail Technology Theory — Facts & Prep",
    intro:
      "Many U.S. states use NIC National Nail Technology Theory for the written manicurist / nail-technician license. Official theory is 110 items (100 scored) in 90 minutes; the practical is separate and passing scores are set by the state board. UniPrep’s check is a 60-question / 75-minute theory diagnostic (free 25-question version). Independent prep — not NIC or a state board exam. Not Cosmetology Theory and not Barber Theory.",
    exam_facts: {
      exam_name: "NIC National Nail Technology Theory (state-adopted)",
      administered_by: "State cosmetology / barber boards using NIC written forms",
      question_count: "Official NIC Nail Technology Theory: 110 items (100 scored)",
      time_limit: "90 minutes for official theory",
      passing_score: "Set by the state (often scaled 75)",
      delivery: "Computer-based theory; practical/skills exam separate",
      outline_effective_date: "Current NIC CIB — verify your state handbook",
      verify_at_url: "https://nictesting.org/",
    },
    official_sources: [
      { label: "NIC testing", url: "https://nictesting.org/" },
    ],
    domain_weights: [
      { domain: "Scientific concepts / infection control", weight: "NIC CIB — verify current" },
      { domain: "Nail services", weight: "NIC CIB — verify current" },
      { domain: "UniPrep buckets", weight: "Infection, anatomy, services, chemistry — 15 each" },
    ],
    whats_changed: [
      "NIC Nail Theory is 110 items / 90 minutes — not the 60-item Barber theory form.",
      "UniPrep mock is 60Q / 75 min — shorter item count and clock than official theory.",
    ],
    high_yield_facts: [
      "Official NIC Nail Technology Theory: 110 (100 scored) / 90 min.",
      "UniPrep: 60Q / 75 min / 70% diagnostic. Practical separate.",
      "≠ Cosmetology Theory and ≠ Barber Theory.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the nail technician written exam?",
        a: "Where a state uses NIC Nail Technology Theory, the written exam is 110 items (100 scored) in 90 minutes. UniPrep’s check is 60 questions / 75 minutes (free 25-question version). Confirm your state CIB.",
      },
      {
        q: "Is UniPrep’s Nail Technician check the official NIC exam?",
        a: "No. Independent practice. Matching Anki is planned. Not NIC or state-board material. Not Cosmetology or Barber Theory.",
      },
    ],
    trademark_note:
      "NIC® is associated with the National-Interstate Council of State Boards of Cosmetology. UniPrep2Go is not affiliated with NIC or any state board.",
  },
  "nsca-cpt": {
    examKey: "nsca-cpt",
    pageHeading: "NSCA-CPT Exam — Facts & Prep",
    intro:
      "The NSCA Certified Personal Trainer (NSCA-CPT) exam is 155 questions (140 scored + 15 pretest) in 3 hours with a scaled pass of 70, including 25–35 video/image items. Domain weights: client consultation/assessment 23%, program planning 29%, program execution 36%, safety/legal 12%. UniPrep’s check is 60 questions in 75 minutes, drawn from a 120-item text bank (free 25-question version). The linked deck is planned, not a live download. Independent prep — not NSCA exam material. Not CSCS (two papers) and not NASM/ACE/ACSM CPT.",
    exam_facts: {
      exam_name: "NSCA Certified Personal Trainer (NSCA-CPT®)",
      administered_by: "National Strength and Conditioning Association (NSCA)",
      question_count: "155 (140 scored + 15 pretest), including 25–35 video/image items",
      time_limit: "3 hours",
      passing_score: "Scaled 70 (1–100)",
      delivery: "Computer-based at Pearson VUE / OnVUE; video items on the official form",
      outline_effective_date: "Current NSCA-CPT exam description — verify at nsca.com",
      verify_at_url: "https://www.nsca.com/certification/cpt/",
    },
    official_sources: [
      { label: "NSCA-CPT certification", url: "https://www.nsca.com/certification/cpt/" },
    ],
    domain_weights: [
      { domain: "Client consultation / fitness assessment", weight: "23% (32 scored)" },
      { domain: "Program planning", weight: "29% (41 scored)" },
      { domain: "Program execution / technique", weight: "36% (50 scored)" },
      { domain: "Legal / professional / safety", weight: "12% (17 scored)" },
    ],
    whats_changed: [
      "NSCA-CPT is one 3-hour paper with video items — CSCS is two separately scored papers.",
      "UniPrep mock is 60Q / 75 min text-only, drawn from a 120-item bank — no video items. The Anki file is planned, not a live download.",
    ],
    high_yield_facts: [
      "Official NSCA-CPT: 155Q / 3h / scaled 70.",
      "UniPrep: 60Q / 75 min / 70% diagnostic from a 120-item text bank. Deck is planned.",
      "≠ CSCS and ≠ NASM/ACE/ACSM CPT.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the NSCA-CPT exam?",
        a: "155 questions (140 scored + 15 pretest) in 3 hours, including 25–35 video/image items. Scaled pass is 70. UniPrep’s check is 60 questions in 75 minutes, drawn from a 120-item bank (free 25-question version), with no video items. The linked deck is planned.",
      },
      {
        q: "Is NSCA-CPT the same as CSCS?",
        a: "No. CSCS is a two-section strength-and-conditioning specialist exam. NSCA-CPT is the personal-trainer credential. Use the mock that matches the exam you registered for.",
      },
    ],
    trademark_note:
      "NSCA-CPT® and CSCS® are associated with NSCA. UniPrep2Go is not affiliated with NSCA.",
  },
  "phr-hrci": {
    examKey: "phr-hrci",
    pageHeading: "HRCI PHR Exam — Facts & Prep",
    intro:
      "The HRCI Professional in Human Resources (PHR) exam is 90 scored + 25 pretest questions in 2 hours (plus about 30 minutes administration) with a scaled pass of 500 (100–700). It is an operational HR credential. UniPrep’s check is a 60-question / 75-minute diagnostic (free 25-question version). Independent prep — not HRCI material. Not SPHR and not SHRM-CP.",
    exam_facts: {
      exam_name: "HRCI Professional in Human Resources (PHR®)",
      administered_by: "HR Certification Institute (HRCI)",
      question_count: "90 scored + 25 pretest (115 total)",
      time_limit: "2 hours exam time (+ ~30 minutes administration)",
      passing_score: "Scaled 500 (100–700)",
      delivery: "Pearson VUE / OnVUE",
      outline_effective_date: "Current HRCI PHR exam content outline — verify at hrci.org",
      verify_at_url: "https://www.hrci.org/our-programs/our-certifications/phr",
    },
    official_sources: [
      { label: "HRCI PHR", url: "https://www.hrci.org/our-programs/our-certifications/phr" },
    ],
    domain_weights: [
      { domain: "Talent / employee relations / total rewards / compliance", weight: "See current HRCI PHR outline" },
      { domain: "UniPrep buckets", weight: "Talent, employee-rel, comp-ben, compliance — 15 each" },
    ],
    whats_changed: [
      "PHR is operational HR. SPHR is more strategic. SHRM-CP is a different certifier.",
      "UniPrep mock is 60Q / 75 min vs official 115 items / 2 hours.",
    ],
    high_yield_facts: [
      "Official PHR: 90 scored + 25 pretest / 2h / scaled 500.",
      "UniPrep: 60Q / 75 min / 70% diagnostic.",
      "≠ SPHR and ≠ SHRM-CP.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the PHR exam?",
        a: "90 scored + 25 pretest in 2 hours, scaled pass 500. UniPrep’s check is 60 questions / 75 minutes (free 25-question version).",
      },
      {
        q: "Is PHR the same as SHRM-CP?",
        a: "No. PHR is HRCI. SHRM-CP is SHRM. SPHR is a different HRCI exam. Pick the mock that matches the body you registered with.",
      },
    ],
    trademark_note:
      "PHR® and SPHR® are associated with HRCI. SHRM-CP® is associated with SHRM. UniPrep2Go is not affiliated with HRCI or SHRM.",
  },
  "physical-therapy-aide": {
    examKey: "physical-therapy-aide",
    pageHeading: "Physical Therapy Aide — Facts & Prep",
    intro:
      "There is no single national physical therapy aide exam. Hiring and competency checks are employer- and state-specific. Aides are unlicensed assistive personnel who work under a PT or PTA and do not independently evaluate patients, progress a plan of care, or deliver skilled modalities. UniPrep’s check is a 60-question / 75-minute knowledge diagnostic (free 25-question version). Independent prep. Not the NPTE and not a PTA exam.",
    exam_facts: {
      exam_name: "Physical therapy aide / PT tech competency (employer / state)",
      administered_by: "Employers and, where applicable, state practice acts — no national certifier",
      question_count: "No national published Q-count — UniPrep diagnostic is 60 multiple-choice",
      time_limit: "No national published clock — UniPrep diagnostic is 75 minutes",
      passing_score: "Set by employer/state; UniPrep diagnostic target 70%",
      delivery: "Employer onboarding / in-service; not a national computer exam",
      outline_effective_date: "State practice act + employer policy — current year",
      verify_at_url: "https://www.apta.org/",
    },
    official_sources: [
      { label: "APTA — physical therapist / PTA roles", url: "https://www.apta.org/" },
    ],
    domain_weights: [
      { domain: "UniPrep buckets", weight: "Modalities assist, safety/transfers, anatomy, ethics/scope — 15 each" },
    ],
    whats_changed: [
      "Do not treat this as NPTE or PTA exam prep.",
      "Aides do not independently apply ultrasound/electrical stimulation or progress exercise.",
    ],
    high_yield_facts: [
      "No national PT aide exam. UniPrep: 60Q / 75 min / 70%.",
      "Work under PT/PTA direction. Do not evaluate or progress the plan.",
      "≠ NPTE and ≠ PTA.",
    ],
    candidate_qa: [
      {
        q: "Is there a national physical therapy aide exam?",
        a: "No. Competency is employer- and state-specific. UniPrep’s check is a 60-question / 75-minute knowledge diagnostic (free 25-question version), not a license exam.",
      },
      {
        q: "Is this the NPTE or PTA exam?",
        a: "No. The NPTE is for PT and PTA licensure. This check is aide-scope only. Matching Anki is planned.",
      },
    ],
    trademark_note:
      "NPTE® is associated with FSBPT. UniPrep2Go is not affiliated with FSBPT, APTA, or any state board of physical therapy.",
  },
  "praxis-core": {
    examKey: "praxis-core",
    pageHeading: "Praxis Core Academic Skills — Facts & Prep",
    intro:
      "ETS Praxis Core Academic Skills for Educators is three separate tests often required for teacher-prep entry: Reading (5713), Writing (5723), and Mathematics (5733). UniPrep’s check is a combined 60-question / 75-minute selected-response diagnostic (free 25-question version) — not three sittings and not the Writing essays. Independent prep — not ETS material. Not Praxis Special Education (5355) and not Elementary 5001.",
    exam_facts: {
      exam_name: "Praxis Core Academic Skills for Educators (5713 / 5723 / 5733)",
      administered_by: "ETS",
      question_count: "Reading 5713: 56 SR; Writing 5723: 40 SR + 2 essays; Math 5733: 56 SR — not one combined form",
      time_limit: "Reading 85 min; Writing 100 min; Math 90 min",
      passing_score: "Set by the state / educator-prep program (scaled; verify current ETS bulletin)",
      delivery: "Computer-based at ETS / Prometric sites (and at home where offered)",
      outline_effective_date: "Current ETS Praxis Core Test at a Glance — verify your codes",
      verify_at_url: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html",
    },
    official_sources: [
      { label: "ETS Praxis — prep materials", url: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html" },
    ],
    domain_weights: [
      { domain: "Reading (5713)", weight: "56 selected-response / 85 min" },
      { domain: "Writing (5723)", weight: "40 selected-response + 2 essays / 100 min" },
      { domain: "Mathematics (5733)", weight: "56 selected-response / 90 min" },
      { domain: "UniPrep buckets", weight: "Reading, writing SR, math, strategy — 15 each" },
    ],
    whats_changed: [
      "Core is three tests, not one 60-item sitting.",
      "UniPrep mock is 60Q / 75 min selected-response only — no essays.",
    ],
    high_yield_facts: [
      "Official Core: three tests (56/85, 40 SR+2 essays/100, 56/90).",
      "UniPrep: 60Q / 75 min combined SR diagnostic.",
      "≠ Praxis Special Education 5355 and ≠ Elementary 5001.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on Praxis Core?",
        a: "Three sittings: Reading 56 questions in 85 minutes, Writing 40 selected-response plus two essays in 100 minutes, Math 56 questions in 90 minutes. UniPrep’s free check is 60 selected-response questions in 75 minutes — not those three forms.",
      },
      {
        q: "Is UniPrep’s Praxis Core check the official ETS exam?",
        a: "No. Independent practice. Matching Anki is planned. Not ETS material. Not Special Education 5355.",
      },
    ],
    trademark_note:
      "Praxis® is associated with ETS. UniPrep2Go is not affiliated with ETS.",
  },
  "praxis-special-education": {
    examKey: "praxis-special-education",
    pageHeading: "Praxis Special Education — Facts & Prep",
    intro:
      "Many states use ETS Praxis Special Education: Core Knowledge and Applications (5355) — typically 120 selected-response questions in 2 hours. Other codes exist; confirm yours. UniPrep’s check is a 60-question / 75-minute diagnostic (free 25-question version). Independent prep — not ETS material. Not Praxis Core (5713/5723/5733).",
    exam_facts: {
      exam_name: "Praxis Special Education: Core Knowledge and Applications (often 5355)",
      administered_by: "ETS",
      question_count: "Typical 5355: 120 selected-response — confirm your state code",
      time_limit: "Typical 5355: 2 hours",
      passing_score: "Set by the state (scaled; verify current ETS bulletin)",
      delivery: "Computer-based at ETS / Prometric sites",
      outline_effective_date: "Current ETS Praxis 5355 Test at a Glance — verify your code",
      verify_at_url: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html",
    },
    official_sources: [
      { label: "ETS Praxis — prep materials", url: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html" },
    ],
    domain_weights: [
      { domain: "Development, planning, assessment, foundations", weight: "See current 5355 companion" },
      { domain: "UniPrep buckets", weight: "Development, planning, assessment, foundations — 15 each" },
    ],
    whats_changed: [
      "Confirm the exact Praxis code your state requires — not all SpEd tests are 5355.",
      "UniPrep mock is 60Q / 75 min vs typical 120Q / 2h.",
    ],
    high_yield_facts: [
      "Typical 5355: 120Q / 2h. UniPrep: 60Q / 75 min / 70%.",
      "≠ Praxis Core academic-skills tests.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on Praxis Special Education?",
        a: "For Core Knowledge and Applications (5355), ETS typically uses 120 selected-response questions in 2 hours. UniPrep’s check is 60 questions / 75 minutes (free 25-question version). Confirm your state code.",
      },
      {
        q: "Is this Praxis Core?",
        a: "No. Praxis Core is 5713/5723/5733 academic skills. This check is special-education content. Matching Anki is planned.",
      },
    ],
    trademark_note:
      "Praxis® is associated with ETS. UniPrep2Go is not affiliated with ETS.",
  },
  "precision-nutrition-l1": {
    examKey: "precision-nutrition-l1",
    pageHeading: "Precision Nutrition Level 1 — Facts & Prep",
    intro:
      "Precision Nutrition Level 1 certifies nutrition coaches in client-centered behavior change and nutrition fundamentals. It is not an RDN / dietetics license and not a personal-trainer CPT exam. UniPrep’s check is a 60-question / 75-minute coaching diagnostic (free 25-question version). Independent prep — not Precision Nutrition material.",
    exam_facts: {
      exam_name: "Precision Nutrition Level 1 (PN L1)",
      administered_by: "Precision Nutrition",
      question_count: "PN course exam — no ETS-style published national Q-count used on this page; UniPrep diagnostic is 60 multiple-choice",
      time_limit: "Set by PN’s course exam; UniPrep diagnostic is 75 minutes",
      passing_score: "Set by Precision Nutrition; UniPrep diagnostic target 70%",
      delivery: "PN online course / exam (not Pearson VUE unless PN says otherwise — verify at precisionnutrition.com)",
      outline_effective_date: "Current PN Level 1 curriculum — verify at precisionnutrition.com",
      verify_at_url: "https://www.precisionnutrition.com/",
    },
    official_sources: [
      { label: "Precision Nutrition", url: "https://www.precisionnutrition.com/" },
    ],
    domain_weights: [
      { domain: "UniPrep buckets", weight: "Coaching, nutrition science, habits, scope/ethics — 15 each" },
    ],
    whats_changed: [
      "Do not treat this as RDN medical nutrition therapy or as NSCA/NASM CPT.",
    ],
    high_yield_facts: [
      "PN L1 is a coaching cert. UniPrep: 60Q / 75 min / 70%.",
      "≠ RDN and ≠ CPT.",
    ],
    candidate_qa: [
      {
        q: "Is Precision Nutrition Level 1 the same as becoming an RDN?",
        a: "No. RDN is a dietetics credential. PN L1 is coaching. UniPrep’s check is 60 questions / 75 minutes (free 25-question version).",
      },
      {
        q: "Is UniPrep’s PN L1 check the official Precision Nutrition exam?",
        a: "No. Independent practice. Matching Anki is planned. Not Precision Nutrition material.",
      },
    ],
    trademark_note:
      "Precision Nutrition® is associated with Precision Nutrition. UniPrep2Go is not affiliated with Precision Nutrition.",
  },
  "unarmed-security-officer": {
    examKey: "unarmed-security-officer",
    pageHeading: "Unarmed Security Officer — Facts & Prep",
    intro:
      "Unarmed security officer / guard-card exams are state-specific (hours, written tests, and cards differ). There is no single national Q-count. UniPrep’s check is a 60-question / 75-minute unarmed knowledge diagnostic (free 25-question version). Independent prep. Not an armed/firearms qualification.",
    exam_facts: {
      exam_name: "Unarmed security officer / guard card (state)",
      administered_by: "State security licensing boards / training schools",
      question_count: "No national published Q-count — UniPrep diagnostic is 60 multiple-choice",
      time_limit: "Set by the state; UniPrep diagnostic is 75 minutes",
      passing_score: "Set by the state; UniPrep diagnostic target 70%",
      delivery: "State written exam and/or training-school test — not a national CAT",
      outline_effective_date: "Current state handbook — verify your board",
      verify_at_url: "https://www.dca.ca.gov/bsis/",
    },
    official_sources: [
      { label: "Example: California BSIS", url: "https://www.dca.ca.gov/bsis/" },
    ],
    domain_weights: [
      { domain: "UniPrep buckets", weight: "Law, patrol, emergency, ethics — 15 each" },
    ],
    whats_changed: [
      "Armed cards and range qualification are separate credentials.",
    ],
    high_yield_facts: [
      "State-specific. UniPrep: 60Q / 75 min / 70% unarmed diagnostic.",
      "≠ armed security / firearms qualification.",
    ],
    candidate_qa: [
      {
        q: "Is there a national unarmed security exam?",
        a: "No. States set the hours and written test. UniPrep’s check is 60 questions / 75 minutes of unarmed knowledge (free 25-question version).",
      },
      {
        q: "Is this the armed guard exam?",
        a: "No. This check is unarmed. Firearm qualification is separate. Matching Anki is planned.",
      },
    ],
    trademark_note:
      "UniPrep2Go is not affiliated with any state security licensing board.",
  },
  "wastewater-operator-1": {
    examKey: "wastewater-operator-1",
    pageHeading: "Wastewater Operator Level 1 — Facts & Prep",
    intro:
      "Entry-level wastewater operator exams are state-specific. There is no single national form. States that use WPI (formerly ABC) Class I typically give 100 scored questions in 3 hours. UniPrep’s check is 60 questions in 75 minutes from a 120-item bank (free first 25). Independent prep — not a state license exam. Not drinking-water treatment.",
    exam_facts: {
      exam_name: "Wastewater operator certification (Level 1 / Class I, state)",
      administered_by: "State wastewater operator certification boards (often WPI / ABC)",
      question_count: "No national form — WPI Class I is often 100 scored; UniPrep diagnostic is 60 from a 120-item bank",
      time_limit: "WPI Class I is often 3 hours; UniPrep diagnostic is 75 minutes",
      passing_score: "Often 70% where the state adopts the WPI cut; UniPrep diagnostic target is 70%",
      delivery: "State written exam — not a national CAT",
      outline_effective_date: "Current state / WPI need-to-know — verify your board",
      verify_at_url: "https://www.abccert.org/",
    },
    official_sources: [
      { label: "ABC Certification", url: "https://www.abccert.org/" },
    ],
    domain_weights: [
      { domain: "UniPrep buckets", weight: "Process, safety, labs, regs — equal slices" },
    ],
    whats_changed: [
      "Drinking-water treatment operator exams are a separate credential.",
    ],
    high_yield_facts: [
      "No national form. WPI Class I is often 100 scored questions in 3 hours. UniPrep: 60Q / 75 min from a 120-item bank.",
      "≠ water treatment operator (drinking water).",
    ],
    candidate_qa: [
      {
        q: "Is there a national wastewater operator exam?",
        a: "No. States set the form. Where a state uses WPI (formerly ABC) Class I, the exam is typically 100 scored questions in 3 hours. UniPrep’s check is 60 questions in 75 minutes from a 120-item bank.",
      },
      {
        q: "Is this the drinking-water treatment exam?",
        a: "No. This check is wastewater. Water treatment operator 1 is a separate UniPrep mock. Matching Anki is planned and is not a live download.",
      },
    ],
    trademark_note:
      "ABC® is associated with Association of Boards of Certification. UniPrep2Go is not affiliated with ABC or any state operator board.",
  },
  "electrical-journeyman": {
    examKey: "electrical-journeyman",
    pageHeading: "Electrical Journeyman — Facts & Prep",
    intro:
      "Journeyman electrician licensing exams are state- or locality-specific (NEC cycle year, open-book rules, and vendor differ). There is no single national Q-count. UniPrep’s check is a 60-question / 75-minute diagnostic drawn from a 120-item bank (free 25-question version). The matching Anki deck is planned at 120 cards and is not a live download. Independent prep — not a license. Not a master electrician exam.",
    exam_facts: {
      exam_name: "Journeyman electrician written exam (state / local)",
      administered_by: "State or local electrical boards (often PSI / Prometric)",
      question_count: "No national published Q-count — UniPrep diagnostic is 60 multiple-choice drawn from 120",
      time_limit: "Set by the board; UniPrep diagnostic is 75 minutes",
      passing_score: "Set by the board; UniPrep diagnostic target 70%",
      delivery: "State/local written exam — often open-book NEC",
      outline_effective_date: "Adopted NEC cycle in your jurisdiction — verify the board",
      verify_at_url: "https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70",
    },
    official_sources: [
      { label: "NFPA — National Electrical Code", url: "https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70" },
    ],
    domain_weights: [
      { domain: "UniPrep buckets", weight: "NEC, wiring, services, safety/motors — 30 in the bank; a session draws 15 each" },
    ],
    whats_changed: [
      "Master electrician and contractor exams are separate.",
    ],
    high_yield_facts: [
      "State-specific NEC exam. UniPrep: 60Q / 75 min / 70%, drawn from a 120-item bank.",
      "≠ master electrician / contractor license.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the journeyman electrician exam?",
        a: "It depends on the state. There is no national count. UniPrep’s check is 60 questions / 75 minutes drawn from a 120-item bank (free 25-question version) — not your board’s form.",
      },
      {
        q: "Is this the master electrician exam?",
        a: "No. This check is journeyman-level. The matching Anki deck is planned at 120 cards and is not a live download. Independent prep — not NFPA or board material.",
      },
    ],
    trademark_note:
      "NEC® and NFPA 70® are associated with NFPA. UniPrep2Go is not affiliated with NFPA or any electrical board.",
  },
  "nate-core": {
    examKey: "nate-core",
    pageHeading: "NATE Core — Facts & Prep",
    intro:
      "NATE Core is the foundational HVAC/R knowledge exam often taken with a NATE specialty. UniPrep’s check is a 60-question / 75-minute diagnostic (free 25-question version) — not a NATE specialty (air conditioning, heat pump, gas furnace, etc.). Independent prep — not NATE material.",
    exam_facts: {
      exam_name: "NATE Core (HVAC/R knowledge)",
      administered_by: "NATE",
      question_count: "Verify current NATE bulletin — UniPrep diagnostic is 60 multiple-choice",
      time_limit: "Verify current NATE bulletin; UniPrep diagnostic is 75 minutes",
      passing_score: "Set by NATE; UniPrep diagnostic target 70%",
      delivery: "NATE testing vendor — not this site",
      outline_effective_date: "Current NATE Core knowledge areas — verify natex.org",
      verify_at_url: "https://www.natex.org/",
    },
    official_sources: [
      { label: "NATE", url: "https://www.natex.org/" },
    ],
    domain_weights: [
      { domain: "UniPrep buckets", weight: "Safety, tools/math, electrical, ethics — 15 each" },
    ],
    whats_changed: [
      "Specialty NATE exams are separate from Core.",
    ],
    high_yield_facts: [
      "UniPrep: 60Q / 75 min / 70% Core-style diagnostic.",
      "≠ NATE specialty (A/C, heat pump, gas furnace).",
    ],
    candidate_qa: [
      {
        q: "Is UniPrep’s NATE Core check the official NATE exam?",
        a: "No. Independent practice. Matching Anki is planned. Not NATE material. Not a specialty exam.",
      },
      {
        q: "Is this EPA 608?",
        a: "No. EPA Section 608 is refrigerant handling. NATE Core is HVAC/R knowledge. UniPrep has a separate EPA 608 mock.",
      },
    ],
    trademark_note:
      "NATE® is associated with North American Technician Excellence. UniPrep2Go is not affiliated with NATE.",
  },
  "plumbing-journeyman": {
    examKey: "plumbing-journeyman",
    pageHeading: "Plumbing Journeyman — Facts & Prep",
    intro:
      "Journeyman plumber exams are state- or municipality-specific (IPC/UPC cycle year and vendor differ). There is no single national Q-count. UniPrep’s check is a 60-question / 75-minute diagnostic (free 25-question version). Independent prep — not a license. Not a master plumber exam.",
    exam_facts: {
      exam_name: "Journeyman plumber written exam (state / local)",
      administered_by: "State or local plumbing boards",
      question_count: "No national published Q-count — UniPrep diagnostic is 60 multiple-choice",
      time_limit: "Set by the board; UniPrep diagnostic is 75 minutes",
      passing_score: "Set by the board; UniPrep diagnostic target 70%",
      delivery: "State/local written exam — often open-book code",
      outline_effective_date: "Adopted IPC or UPC cycle in your jurisdiction — verify the board",
      verify_at_url: "https://www.iapmo.org/",
    },
    official_sources: [
      { label: "IAPMO — Uniform Plumbing Code", url: "https://www.iapmo.org/" },
    ],
    domain_weights: [
      { domain: "UniPrep buckets", weight: "DWV, water supply, fixtures, code/safety — 15 each" },
    ],
    whats_changed: [
      "Master plumber exams are separate.",
    ],
    high_yield_facts: [
      "State-specific plumbing code exam. UniPrep: 60Q / 75 min / 70%.",
      "≠ master plumber license.",
    ],
    candidate_qa: [
      {
        q: "How many questions are on the journeyman plumber exam?",
        a: "It depends on the state. UniPrep’s check is 60 questions / 75 minutes (free 25-question version) — not your board’s form.",
      },
      {
        q: "Is this the master plumber exam?",
        a: "No. This check is journeyman-level. Matching Anki is planned.",
      },
    ],
    trademark_note:
      "IPC® and UPC® are associated with ICC and IAPMO. UniPrep2Go is not affiliated with ICC, IAPMO, or any plumbing board.",
  },
};

/** Deck slug → shared exam profile key. Language decks are omitted intentionally. */
const deckExamKeyMap: Record<string, string> = {
  "ptcb-pharmacy-technician-anki-deck": "ptce",
  "ptcb-study-guide-2026": "ptce",
  "sie-exam-anki-deck": "sie",
  "series-7-anki-deck": "series-7",
  "series-63-anki-deck": "series-63",
  "life-and-health-insurance-exam-anki-deck": "life-health-insurance",
  "property-casualty-insurance-exam-anki-deck": "property-casualty-insurance",
  "california-real-estate-exam-anki-deck": "california-real-estate",
  "al-real-estate-anki-deck": "alabama-real-estate",
  "servsafe-manager-anki-deck": "servsafe",
  "servsafe-manager-complete-study-guide": "servsafe",
  "cfa-level-1-anki-deck": "cfa-level-1",
  "cfa-level-1-formula-reference-2026": "cfa-level-1",
  "cfa-level-1-formula-deck": "cfa-level-1",
  "frm-part-1-anki-deck": "frm-part-1",
  "cfa-level-2-anki-deck": "cfa-level-2",
  "cfa-level-2-formula-reference-2026": "cfa-level-2",
  "cat4-level-d-anki-deck-printable-pdf": "cat4-level-d",
  "ib-biology-sl-anki-deck": "ib-biology-sl",
  "gmat-focus-anki-deck": "gmat",
  "sat-anki-deck": "sat",
  "pmp-anki-deck": "pmp",
  "parapro-anki-deck": "parapro",
  "cscs-nsca-anki-deck": "cscs",
  "gre-anki-deck": "gre",
  "hvac-epa-608-anki-deck": "epa-608",
  "bms-building-automation-anki-deck": "bms-bas",
  "leed-green-associate-anki-deck": "leed-green-associate",
  "leed-ap-bd-c-anki-deck": "leed-ap-bd-c",
  "leed-ap-om-anki-deck": "leed-ap-om",
  "well-ap-anki-deck": "well-ap",
  "cem-anki-deck": "cem",
  "ashrae-certifications-anki-deck": "ashrae-certifications",
  "cdcp-anki-deck": "cdcp",
  "nebosh-anki-deck": "nebosh",
  "cfps-anki-deck": "cfps",
  "mrics-anki-deck": "mrics",
  "mrics-quantity-surveying-anki-deck": "mrics-quantity-surveying",
  "ace-cpt-anki-deck": "ace-cpt",
  "ccht-dialysis-anki-deck": "ccht",
  "acsm-cpt-anki-deck": "acsm-cpt",
  "rd-exam-anki-deck": "rd-exam",
  "luxembourg-vivre-ensemble-anki-deck": "luxembourg-vivre-ensemble",
  "belgium-flanders-mo-anki-deck": "belgium-flanders-mo",
  "finland-kansalaisuuskoe-anki-deck": "finland-kansalaisuuskoe",
  "ccse-espana-anki-deck": "ccse-espana",
  "polish-citizenship-anki-deck": "polish-citizenship",
  "portugal-nacionalidade-anki-deck": "portugal-nacionalidade",
  "belgium-wallonie-citoyennete-anki-deck": "belgium-wallonie-citoyennete",
  "denmark-indfoedsretsproeven-anki-deck": "denmark-indfoedsretsproven",
  "norway-statsborgerproven-anki-deck": "norway-statsborgerproven",
  "sweden-medborgarskapsprov-anki-deck": "sweden-medborgarskapsprov",
  "nha-cpct-anki-deck": "nha-cpct",
  "nha-cbcs-anki-deck": "nha-cbcs",
  "nha-cmaa-anki-deck": "nha-cmaa",
  "cosmetology-state-anki-deck": "nic-cosmetology-theory",
  "cdl-general-knowledge-anki-deck": "cdl-general-knowledge",
  "armed-security-officer-anki-deck": "armed-security-officer",
  "veterinary-assistant-anki-deck": "navta-ava",
  "medical-scribe-anki-deck": "medical-scribe",
  "aha-bls-provider-anki-deck": "aha-bls",
  "ardms-spi-anki-deck": "ardms-spi",
  "mortgage-loan-originator-anki-deck": "safe-mlo",
  "abo-optician-anki-deck": "abo-ncle-noce",
  "ascp-mlt-anki-deck": "ascp-mlt",
  "ascp-mls-anki-deck": "ascp-mls",
  "aswb-bachelors-anki-deck": "aswb-bachelors",
  "aswb-clinical-anki-deck": "aswb-clinical",
  "barber-state-anki-deck": "nic-barber-theory",
  "medication-aide-anki-deck": "medication-aide",
  "nail-technician-state-anki-deck": "nic-nail-theory",
  "nsca-cpt-anki-deck": "nsca-cpt",
  "phr-hrci-anki-deck": "phr-hrci",
  "physical-therapy-aide-anki-deck": "physical-therapy-aide",
  "praxis-core-anki-deck": "praxis-core",
  "praxis-special-education-anki-deck": "praxis-special-education",
  "precision-nutrition-l1-anki-deck": "precision-nutrition-l1",
  "unarmed-security-officer-anki-deck": "unarmed-security-officer",
  "wastewater-operator-1-anki-deck": "wastewater-operator-1",
  "electrical-journeyman-anki-deck": "electrical-journeyman",
  "nate-core-anki-deck": "nate-core",
  "plumbing-journeyman-anki-deck": "plumbing-journeyman",
  "us-citizenship-test-prep2go-app": "us-citizenship",
  "leben-in-deutschland-prep2go-app": "leben-in-deutschland",
  "naturalisation-francaise-prep2go-app": "naturalisation-francaise",
  "life-in-the-uk-prep2go-app": "life-in-the-uk",
  "czech-citizenship-anki-deck": "czech-citizenship",
  "canadian-citizenship-prep2go-app": "canadian-citizenship",
  "australian-citizenship-prep2go-app": "australian-citizenship",
  "citizenship-naturalization-anki-bundle": "citizenship-naturalization-bundle",
  "swiss-citizenship-anki-deck": "swiss-citizenship",
  "us-citizenship-anki-deck": "us-citizenship",
  "leben-in-deutschland-anki-deck": "leben-in-deutschland",
  "naturalisation-francaise-anki-deck": "naturalisation-francaise",
  "life-in-the-uk-anki-deck": "life-in-the-uk",
  "canadian-citizenship-anki-deck": "canadian-citizenship",
  "australian-citizenship-anki-deck": "australian-citizenship",
  "einburgerung-schweiz-anki-deck": "swiss-citizenship",
  "naturalisation-suisse-anki-deck": "swiss-citizenship",
  "naturalizzazione-svizzera-anki-deck": "swiss-citizenship",
};

function fillExamFactsPrices(profile: ExamFactsProfile, slug: string): ExamFactsProfile {
  const fill = (text: string) => withCatalogProductPrices(text, slug);
  return {
    ...profile,
    pageHeading: fill(profile.pageHeading),
    intro: fill(profile.intro),
    exam_facts: Object.fromEntries(
      Object.entries(profile.exam_facts).map(([key, value]) => [
        key,
        typeof value === "string" ? fill(value) : value,
      ]),
    ) as ExamFactsProfile["exam_facts"],
    domain_weights: profile.domain_weights.map((row) => ({
      domain: fill(row.domain),
      weight: fill(row.weight),
    })),
    whats_changed: profile.whats_changed?.map(fill),
    high_yield_facts: profile.high_yield_facts.map(fill),
    candidate_qa: profile.candidate_qa.map((qa) => ({
      q: fill(qa.q),
      a: fill(qa.a),
    })),
    trademark_note: profile.trademark_note ? fill(profile.trademark_note) : profile.trademark_note,
  };
}

export function getExamFactsProfileForDeck(slug: string): ExamFactsProfile | null {
  const examKey = deckExamKeyMap[slug];
  if (!examKey) return null;
  const profile = examProfiles[examKey];
  if (!profile) return null;
  return fillExamFactsPrices(profile, slug);
}

export function hasCitableExamLayer(slug: string): boolean {
  return getExamFactsProfileForDeck(slug) !== null;
}

/** All catalog slugs mapped to a citable exam-facts profile (language decks excluded). */
export function listCitableExamDeckSlugs(): string[] {
  return Object.keys(deckExamKeyMap);
}

export function buildExamFactsJson(profile: ExamFactsProfile) {
  return {
    exam_facts: profile.exam_facts,
    official_sources:
      profile.official_sources ??
      [{ label: "Verify at official source", url: profile.exam_facts.verify_at_url }],
    domain_weights: profile.domain_weights,
    whats_changed: profile.whats_changed ?? [],
    high_yield_facts: profile.high_yield_facts,
    candidate_qa: profile.candidate_qa,
    trademark_note: profile.trademark_note ?? null,
  };
}

function formatExamFactsBullet(key: string, value: string): string {
  const labels: Record<string, string> = {
    exam_name: "Exam name",
    administered_by: "Administered by",
    question_count: "Questions",
    scored_count: "Scored questions",
    time_limit: "Time",
    scoring_scale: "Scoring",
    passing_score: "Passing score",
    delivery: "Delivery",
    outline_effective_date: "Content outline effective",
    verify_at_url: "Verify current details at",
  };
  const label = labels[key] ?? key;
  if (key === "verify_at_url") {
    return `- ${label}: ${value}`;
  }
  return `- ${label}: ${value}`;
}

export function buildExamFactsMarkdownSection(profile: ExamFactsProfile): string {
  const facts = profile.exam_facts;
  const factLines = Object.entries(facts)
    .filter(([, value]) => Boolean(value))
    .map(([key, value]) => formatExamFactsBullet(key, value as string))
    .join("\n");

  const sourcesSection =
    profile.official_sources && profile.official_sources.length > 0
      ? `\nOfficial sources:\n${profile.official_sources.map((s) => `- ${s.label}: ${s.url}`).join("\n")}\n`
      : `\nVerify at: ${facts.verify_at_url}\n`;

  const weightsTable =
    profile.domain_weights.length > 0
      ? `## ${facts.exam_name} knowledge domains and weights\n\n| # | Knowledge domain | Weight |\n| --- | --- | ---: |\n${profile.domain_weights
          .map((row, index) => `| ${index + 1} | ${row.domain} | ${row.weight} |`)
          .join("\n")}\n`
      : "";

  const changedSection =
    profile.whats_changed && profile.whats_changed.length > 0
      ? `## What changed in the ${facts.exam_name.includes("PTCE") ? "2026 PTCE" : "current exam cycle"}\n\n${profile.whats_changed.map((line) => `- ${line}`).join("\n")}\n`
      : "";

  const highYieldSection =
    profile.high_yield_facts.length > 0
      ? `## High-yield ${facts.exam_name} facts (commonly tested)\n\n${profile.high_yield_facts.map((line) => `- ${line}`).join("\n")}\n`
      : "";

  const qaSection =
    profile.candidate_qa.length > 0
      ? `## Common ${facts.exam_name} candidate questions (Q&A)\n\n${profile.candidate_qa
          .map((item) => `### ${item.q}\n\n${item.a}`)
          .join("\n\n")}\n`
      : "";

  return `## ${facts.exam_name} exam facts\n\n${factLines}${sourcesSection}\n${weightsTable}${changedSection}${highYieldSection}${qaSection}`;
}

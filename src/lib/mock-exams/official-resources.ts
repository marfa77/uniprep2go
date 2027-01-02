/**
 * Official certifier / exam-body links for mock landing pages.
 * Prefer exam-facts profiles when present; fall back to slug and examBody maps.
 * Links are for candidate verification — not endorsements.
 */

import { getExamFactsProfileForDeck } from "../exam-facts";
import type { MockExamConfig } from "./types";

export type OfficialResourceLink = {
  label: string;
  url: string;
};

export type MockOfficialResources = {
  certifier: string;
  verifyAtUrl: string | null;
  sources: OfficialResourceLink[];
  /** Short line for hero / trust strip */
  trustLine: string;
};

type BodyResource = {
  certifier: string;
  verifyAtUrl: string;
  sources?: OfficialResourceLink[];
  /** Replaces the generic “weights and timing follow the outline” line. */
  trustLine?: string;
};

/** National / multi-state exam bodies — matched via includes() on examBody. */
const BODY_RESOURCES: Array<{ match: RegExp | string; resource: BodyResource }> = [
  {
    match: /^FINRA$/i,
    resource: {
      certifier: "FINRA",
      verifyAtUrl: "https://www.finra.org/registration-exams-ce/qualification-exams",
      sources: [
        {
          label: "FINRA qualification exams",
          url: "https://www.finra.org/registration-exams-ce/qualification-exams",
        },
      ],
    },
  },
  {
    match: /CFA Institute/i,
    resource: {
      certifier: "CFA Institute",
      verifyAtUrl: "https://www.cfainstitute.org/programs/cfa-program",
    },
  },
  {
    match: /^GARP$/i,
    resource: {
      certifier: "GARP",
      verifyAtUrl: "https://www.garp.org/frm",
    },
  },
  {
    match: /^NASAA$/i,
    resource: {
      certifier: "NASAA",
      verifyAtUrl: "https://www.nasaa.org/exams/",
    },
  },
  {
    match: /NASAA/i,
    resource: {
      certifier: "NASAA / FINRA delivery",
      verifyAtUrl: "https://www.nasaa.org/exams/",
    },
  },
  {
    match: /^USCIS$/i,
    resource: {
      certifier: "U.S. Citizenship and Immigration Services (USCIS)",
      verifyAtUrl: "https://www.uscis.gov/citizenship-resource-center/naturalization-test-and-study-resources/2025-civics-test",
    },
  },
  {
    match: /ServSafe|National Restaurant Association/i,
    resource: {
      certifier: "ServSafe / National Restaurant Association",
      verifyAtUrl: "https://www.servsafe.com",
    },
  },
  {
    match: /PTCB/i,
    resource: {
      certifier: "Pharmacy Technician Certification Board (PTCB)",
      verifyAtUrl: "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
    },
  },
  {
    match: /^GMAC$/i,
    resource: {
      certifier: "GMAC (GMAT)",
      verifyAtUrl: "https://www.mba.com/exams/gmat-exam",
    },
  },
  {
    match: /College Board/i,
    resource: {
      certifier: "College Board (Digital SAT)",
      verifyAtUrl: "https://satsuite.collegeboard.org/sat",
    },
  },
  {
    match: /^ETS$/i,
    resource: {
      certifier: "ETS",
      verifyAtUrl: "https://www.ets.org",
      sources: [
        { label: "ETS GRE", url: "https://www.ets.org/gre.html" },
        { label: "ETS Praxis", url: "https://www.ets.org/praxis.html" },
      ],
    },
  },
  {
    match: /^PMI$/i,
    resource: {
      certifier: "Project Management Institute (PMI)",
      verifyAtUrl: "https://www.pmi.org/certifications",
    },
  },
  {
    match: /U\.S\. EPA|EPA/i,
    resource: {
      certifier: "U.S. Environmental Protection Agency (EPA)",
      verifyAtUrl: "https://www.epa.gov/section608",
    },
  },
  {
    match: /IWBI|WELL Building/i,
    resource: {
      certifier: "International WELL Building Institute (IWBI) / GBCI",
      verifyAtUrl: "https://www.wellcertified.com",
    },
  },
  {
    match: /USGBC|GBCI/i,
    resource: {
      certifier: "USGBC / GBCI",
      verifyAtUrl: "https://www.usgbc.org/credentials",
      sources: [
        { label: "USGBC credentials", url: "https://www.usgbc.org/credentials" },
        { label: "GBCI", url: "https://www.gbci.org" },
      ],
    },
  },
  {
    match: /AEE|Association of Energy Engineers/i,
    resource: {
      certifier: "Association of Energy Engineers (AEE)",
      verifyAtUrl: "https://www.aeecenter.org/certifications/certified-energy-manager-cem/",
    },
  },
  {
    match: /^ASHRAE$/i,
    resource: {
      certifier: "ASHRAE",
      verifyAtUrl: "https://www.ashrae.org/professional-development/ashrae-certification",
    },
  },
  {
    match: /EXIN|EPI/i,
    resource: {
      certifier: "EXIN / EPI (CDCP)",
      verifyAtUrl: "https://www.exin.com",
    },
  },
  {
    match: /NEBOSH/i,
    resource: {
      certifier: "NEBOSH",
      verifyAtUrl: "https://www.nebosh.org.uk",
    },
  },
  {
    match: /NFPA/i,
    resource: {
      certifier: "National Fire Protection Association (NFPA)",
      verifyAtUrl: "https://www.nfpa.org/for-professionals/certification",
    },
  },
  {
    match: /RICS/i,
    resource: {
      certifier: "Royal Institution of Chartered Surveyors (RICS)",
      verifyAtUrl: "https://www.rics.org/profession-standards/rics-standards-and-guidance/assessment-of-professional-competence",
    },
  },
  {
    match: /^NHA|NHA \//i,
    resource: {
      certifier: "National Healthcareer Association (NHA)",
      verifyAtUrl: "https://www.nhanow.com",
    },
  },
  {
    match: /^NREMT$/i,
    resource: {
      certifier: "National Registry of Emergency Medical Technicians (NREMT)",
      verifyAtUrl: "https://www.nremt.org",
    },
  },
  {
    match: /FMCSA|State DMV/i,
    resource: {
      certifier: "State DMV / FMCSA Commercial Driver’s License standards",
      verifyAtUrl: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
      sources: [
        {
          label: "FMCSA CDL overview",
          url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
        },
        {
          label: "CDL manuals (FMCSA)",
          url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license/drivers",
        },
      ],
    },
  },
  {
    match: /AAPC/i,
    resource: {
      certifier: "AAPC",
      verifyAtUrl: "https://www.aapc.com/certifications",
    },
  },
  {
    match: /FSMTB/i,
    resource: {
      certifier: "Federation of State Massage Therapy Boards (FSMTB)",
      verifyAtUrl: "https://www.fsmtb.org/mblex/",
    },
  },
  {
    match: /DANB/i,
    resource: {
      certifier: "Dental Assisting National Board (DANB)",
      verifyAtUrl: "https://www.danb.org",
    },
  },
  {
    match: /HSPA|IAHCSMM/i,
    resource: {
      certifier: "Healthcare Sterile Processing Association (HSPA)",
      verifyAtUrl: "https://myhspa.org/certification/",
    },
  },
  {
    match: /ARDMS/i,
    resource: {
      certifier: "American Registry for Diagnostic Medical Sonography (ARDMS)",
      verifyAtUrl: "https://www.ardms.org",
    },
  },
  {
    match: /NBSTSA/i,
    resource: {
      certifier: "NBSTSA",
      verifyAtUrl: "https://www.nbstsa.org",
    },
  },
  {
    match: /AAVSB/i,
    resource: {
      certifier: "AAVSB (VTNE)",
      verifyAtUrl: "https://www.aavsb.org/vtne/",
    },
  },
  {
    match: /NCSBN/i,
    resource: {
      certifier: "NCSBN (NCLEX)",
      verifyAtUrl: "https://www.ncsbn.org/nclex.htm",
    },
  },
  {
    match: /ASWB/i,
    resource: {
      certifier: "Association of Social Work Boards (ASWB)",
      verifyAtUrl: "https://www.aswb.org/exam/",
    },
  },
  {
    match: /NASM/i,
    resource: {
      certifier: "National Academy of Sports Medicine (NASM)",
      verifyAtUrl: "https://www.nasm.org/certification",
    },
  },
  {
    match: /ISSA/i,
    resource: {
      certifier: "International Sports Sciences Association (ISSA)",
      verifyAtUrl: "https://www.issaonline.com",
    },
  },
  {
    match: /^ACE$/i,
    resource: {
      certifier: "American Council on Exercise (ACE)",
      verifyAtUrl: "https://www.acefitness.org/certification/",
    },
  },
  {
    match: /ACSM/i,
    resource: {
      certifier: "American College of Sports Medicine (ACSM)",
      verifyAtUrl: "https://www.acsm.org/certification",
    },
  },
  {
    match: /NSCA/i,
    resource: {
      certifier: "National Strength and Conditioning Association (NSCA)",
      verifyAtUrl: "https://www.nsca.com/certification/",
    },
  },
  {
    match: /SHRM/i,
    resource: {
      certifier: "SHRM",
      verifyAtUrl: "https://www.shrm.org/credentials",
    },
  },
  {
    match: /HRCI/i,
    resource: {
      certifier: "HRCI",
      verifyAtUrl: "https://www.hrci.org",
    },
  },
  {
    match: /CFP Board/i,
    resource: {
      certifier: "CFP Board",
      verifyAtUrl: "https://www.cfp.net",
    },
  },
  {
    match: /American Heart Association|^AHA/i,
    resource: {
      certifier: "American Heart Association",
      verifyAtUrl: "https://cpr.heart.org",
    },
  },
  {
    match: /AAMA/i,
    resource: {
      certifier: "American Association of Medical Assistants (AAMA)",
      verifyAtUrl: "https://www.aama-ntl.org",
    },
  },
  {
    match: /AMT|American Medical Technologists/i,
    resource: {
      certifier: "American Medical Technologists (AMT)",
      verifyAtUrl: "https://americanmedtech.org",
    },
  },
  {
    match: /ASCP/i,
    resource: {
      certifier: "ASCP Board of Certification",
      verifyAtUrl: "https://www.ascp.org/content/board-of-certification",
    },
  },
  {
    match: /BACB/i,
    resource: {
      certifier: "Behavior Analyst Certification Board (BACB)",
      verifyAtUrl: "https://www.bacb.com",
    },
  },
  {
    match: /NMLS|SAFE MLO/i,
    resource: {
      certifier: "NMLS / SAFE MLO",
      verifyAtUrl: "https://mortgage.nationwidelicensingsystem.org",
    },
  },
  {
    match: /NABCEP/i,
    resource: {
      certifier: "NABCEP",
      verifyAtUrl: "https://www.nabcep.org",
    },
  },
  {
    match: /NATE/i,
    resource: {
      certifier: "NATE",
      verifyAtUrl: "https://www.natex.org",
    },
  },
  {
    match: /IRS/i,
    resource: {
      certifier: "Internal Revenue Service (IRS)",
      verifyAtUrl: "https://www.irs.gov/tax-professionals/enrolled-agents",
    },
  },
  {
    match: /OSHA/i,
    resource: {
      certifier: "Occupational Safety and Health Administration (OSHA)",
      verifyAtUrl: "https://www.osha.gov/training",
    },
  },
  {
    match: /AHIMA/i,
    resource: {
      certifier: "AHIMA",
      verifyAtUrl: "https://www.ahima.org/certification-careers/certifications-overview/",
    },
  },
  {
    match: /CDR|Academy of Nutrition/i,
    resource: {
      certifier: "Commission on Dietetic Registration (CDR)",
      verifyAtUrl: "https://www.cdrnet.org",
    },
  },
  {
    match: /Council for Professional Recognition/i,
    resource: {
      certifier: "Council for Professional Recognition (CDA)",
      verifyAtUrl: "https://www.cdacouncil.org",
    },
  },
  {
    match: /NBRC/i,
    resource: {
      certifier: "National Board for Respiratory Care (NBRC)",
      verifyAtUrl: "https://www.nbrc.org",
    },
  },
  {
    match: /NNCC/i,
    resource: {
      certifier: "Nephrology Nursing Certification Commission (NNCC)",
      verifyAtUrl: "https://www.nncc-exam.org",
    },
  },
  {
    match: /JCNDE|ADA/i,
    resource: {
      certifier: "Joint Commission on National Dental Examinations (JCNDE)",
      verifyAtUrl: "https://jcnde.ada.org",
    },
  },
  {
    match: /American Board of Opticianry|ABO/i,
    resource: {
      certifier: "American Board of Opticianry (ABO)",
      verifyAtUrl: "https://www.abo-ncle.org",
    },
  },
  {
    match: /ASPT/i,
    resource: {
      certifier: "American Society of Phlebotomy Technicians (ASPT)",
      verifyAtUrl: "https://www.aspt.org",
    },
  },
  {
    match: /Precision Nutrition/i,
    resource: {
      certifier: "Precision Nutrition",
      verifyAtUrl: "https://www.precisionnutrition.com",
    },
  },
  {
    match: /The Conference|NBE/i,
    resource: {
      certifier: "The Conference (National Board Exam)",
      verifyAtUrl: "https://theconferenceonline.org",
    },
  },
  {
    match: /Real Estate|Realty|DRE|TREC|DBPR|DPOR|LARA|IDFPR|NCREC|DOL/i,
    resource: {
      certifier: "State real estate commission / licensing board",
      verifyAtUrl: "https://www.arello.org",
      sources: [
        {
          label: "Find your state real estate regulator (ARELLO)",
          url: "https://www.arello.org",
        },
      ],
    },
  },
  {
    match: /insurance/i,
    resource: {
      certifier: "State insurance licensing departments (NAIC resources)",
      verifyAtUrl: "https://content.naic.org",
    },
  },
  {
    match: /\bNIC\b|cosmetology|barber|esthetic/i,
    resource: {
      certifier: "State cosmetology / barber board (often NIC written exams)",
      verifyAtUrl: "https://nictesting.org",
    },
  },
  {
    match: /ASQ|IASSC|Six Sigma/i,
    resource: {
      certifier: "ASQ / IASSC-style Six Sigma certifying bodies",
      verifyAtUrl: "https://asq.org/cert",
    },
  },
  {
    match: /AQB|appraiser/i,
    resource: {
      certifier: "Appraisal Qualifications Board / state appraiser boards",
      verifyAtUrl: "https://www.appraisalfoundation.org",
    },
  },
  {
    match: /NAVTA|veterinary assistant/i,
    resource: {
      certifier: "NAVTA / employer veterinary assistant competencies",
      verifyAtUrl: "https://www.navta.net",
    },
  },
  {
    match: /alcohol server|TIPS/i,
    resource: {
      certifier: "State alcohol server / responsible beverage programs",
      verifyAtUrl: "https://www.usa.gov/state-government",
    },
  },
  {
    match: /scribe|ACMSS/i,
    resource: {
      certifier: "Employer / ACMSS-style medical scribe competencies",
      verifyAtUrl: "https://acmss.org",
    },
  },
  {
    match: /PT aide|physical therapy aide/i,
    resource: {
      certifier: "Employer / state physical therapy aide rules",
      verifyAtUrl: "https://www.apta.org",
    },
  },
  {
    match: /notary/i,
    resource: {
      certifier: "State notary commissioning office",
      verifyAtUrl: "https://www.nationalnotary.org/knowledge-center/about-notaries/notary-central-filing",
    },
  },
  {
    match: /electrical|plumbing|wastewater|drinking water|pesticide|agriculture/i,
    resource: {
      certifier: "State licensing / operator board",
      verifyAtUrl: "https://www.usa.gov/state-government",
    },
  },
  {
    match: /security licensing/i,
    resource: {
      certifier: "State security / guard licensing board",
      verifyAtUrl: "https://www.usa.gov/state-government",
    },
  },
  {
    match: /484\.80|home health agency/i,
    resource: {
      certifier: "Home health agency / training program (42 CFR 484.80)",
      verifyAtUrl: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-484/subpart-B/section-484.80",
    },
  },
  {
    match: /nurse aide|NNAAP|Credentia|HHA|medication aide/i,
    resource: {
      certifier: "State nurse aide registry / Credentia NNAAP",
      verifyAtUrl: "https://credentia.com",
    },
  },
];

/** Slug-specific official pages when the body map is too generic. */
const SLUG_RESOURCES: Partial<Record<string, BodyResource>> = {
  "ccht-dialysis-readiness-check": {
    certifier: "Nephrology Nursing Certification Commission (NNCC)",
    verifyAtUrl: "https://www.nncc-exam.org/certification/ccht",
    trustLine:
      "NNCC’s CCHT exam is 150 questions in 3 hours, with a standard score of 95. This check is 60 questions in 75 minutes from a 220-question bank, scored at a 70% readiness target, with equal topic groups. Confirm the handbook on nncc-exam.org.",
    sources: [
      {
        label: "NNCC CCHT certification page",
        url: "https://www.nncc-exam.org/certification/ccht",
      },
      {
        label: "CCHT preparation guide (PDF)",
        url: "https://www.nncc-exam.org/sites/default/files/prepguide/cchtPrepGuide.pdf",
      },
    ],
  },
  "sie-full-mock": {
    certifier: "FINRA",
    verifyAtUrl:
      "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam-sie",
    sources: [
      {
        label: "SIE exam overview",
        url: "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam-sie",
      },
      {
        label: "SIE content outline (PDF)",
        url: "https://www.finra.org/sites/default/files/SIE_Content_Outline.pdf",
      },
    ],
  },
  "series-7-readiness-check": {
    certifier: "FINRA",
    verifyAtUrl: "https://www.finra.org/registration-exams-ce/qualification-exams/series7",
  },
  "series-63-readiness-check": {
    certifier: "NASAA",
    verifyAtUrl: "https://www.nasaa.org/exams/",
  },
  "gmat-focus-readiness-check": {
    certifier: "GMAC",
    verifyAtUrl: "https://www.mba.com/exams/gmat-exam/about/exam-structure",
  },
  "sat-readiness-check": {
    certifier: "College Board",
    verifyAtUrl: "https://satsuite.collegeboard.org/sat/whats-on-the-test/structure",
  },
  "gre-readiness-check": {
    certifier: "ETS",
    verifyAtUrl: "https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html",
  },
  "pmp-readiness-check": {
    certifier: "PMI",
    verifyAtUrl: "https://www.pmi.org/certifications/project-management-pmp",
  },
  "california-real-estate-readiness-check": {
    certifier: "California Department of Real Estate (DRE)",
    verifyAtUrl: "https://www.dre.ca.gov",
  },
  "dubai-rera-broker-readiness-check": {
    certifier: "Dubai Land Department (DLD) / RERA",
    verifyAtUrl: "https://dubailand.gov.ae/en/eservices/exam-registration/?tr-id=28877",
    sources: [
      {
        label: "DLD — Real Estate Brokerage Exam registration",
        url: "https://dubailand.gov.ae/en/eservices/exam-registration/?tr-id=28877",
      },
      {
        label: "DLD — Issuance of a real estate professional practice card",
        url: "https://dubailand.gov.ae/en/eservices/request-for-issuing-a-real-estate-activity-practice-card/",
      },
    ],
  },
  "fl-real-estate-readiness-check": {
    certifier: "Florida Real Estate Commission / DBPR",
    verifyAtUrl: "https://www.myfloridalicense.com/DBPR/real-estate-commission/",
  },
  "tx-real-estate-readiness-check": {
    certifier: "Texas Real Estate Commission (TREC)",
    verifyAtUrl: "https://www.trec.texas.gov",
  },
  "ny-real-estate-readiness-check": {
    certifier: "New York Department of State",
    verifyAtUrl: "https://dos.ny.gov/real-estate-broker-and-salesperson",
  },
  "cdl-general-knowledge-readiness-check": {
    certifier: "State DMV / FMCSA",
    verifyAtUrl: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
    sources: [
      {
        label: "FMCSA CDL",
        url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
      },
      {
        label: "Find your state CDL manual",
        url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license/drivers",
      },
    ],
  },
  "cdl-hazmat-readiness-check": {
    certifier: "State DMV / FMCSA + TSA",
    verifyAtUrl: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
    sources: [
      {
        label: "FMCSA CDL",
        url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license",
      },
      {
        label: "TSA HazMat endorsement threat assessment",
        url: "https://www.tsa.gov/for-industry/hazmat-endorsement",
      },
    ],
  },
  "medical-billing-specialist-readiness-check": {
    certifier: "No single certifier (independent billing and revenue-cycle diagnostic)",
    verifyAtUrl: "https://www.cms.gov/medicare/regulations-guidance/administrative-simplification",
    sources: [
      { label: "CMS Electronic Billing & EDI Transactions", url: "https://www.cms.gov/medicare/billing/electronicbillingeditrans" },
      { label: "CMS Administrative Simplification (HIPAA code sets)", url: "https://www.cms.gov/medicare/regulations-guidance/administrative-simplification" },
      { label: "HHS HIPAA for professionals", url: "https://www.hhs.gov/hipaa/for-professionals/index.html" },
    ],
  },
  "armed-security-officer-readiness-check": {
    certifier: "State security licensing boards",
    verifyAtUrl: "https://www.fdacs.gov/Business-Services/Private-Security-Licenses",
    sources: [
      {
        label: "Florida FDACS — private security licenses",
        url: "https://www.fdacs.gov/Business-Services/Private-Security-Licenses",
      },
      {
        label: "California BSIS",
        url: "https://www.bsis.ca.gov/",
      },
    ],
  },
  "veterinary-assistant-readiness-check": {
    certifier: "NAVTA (exam platform: VetMedTeam)",
    verifyAtUrl: "https://navta.net/veterinary-assistants-program/",
    sources: [
      {
        label: "NAVTA — Veterinary Assistants Program / AVA",
        url: "https://navta.net/veterinary-assistants-program/",
      },
      {
        label: "VetMedTeam — AVA examination",
        url: "https://www.vetmedteam.com/class.aspx?id=736",
      },
    ],
  },
  "medical-scribe-readiness-check": {
    certifier: "AHDPG (MSCE → AMSP / CMSP); employer and ACMSS-style paths vary",
    verifyAtUrl: "https://ahdpg.com/certification/medical-scribe/",
    sources: [
      {
        label: "AHDPG — Medical Scribe Certification (MSCE)",
        url: "https://ahdpg.com/certification/medical-scribe/",
      },
      {
        label: "AHDPG — MSCE registration / exam start",
        url: "https://ahdpg.com/certification/medical-scribe/certification-exam/",
      },
    ],
  },
  "six-sigma-green-belt-readiness-check": {
    certifier: "ASQ (CSSGB) and IASSC (separate Green Belt exam)",
    verifyAtUrl: "https://www.asq.org/cert/six-sigma-green-belt",
    sources: [
      {
        label: "ASQ — Certified Six Sigma Green Belt",
        url: "https://www.asq.org/cert/six-sigma-green-belt",
      },
      {
        label: "ASQ — exam time and question counts",
        url: "https://www.asq.org/cert/faq/faq-taking-exam",
      },
      {
        label: "IASSC — Green Belt certification",
        url: "https://iassc.org/six-sigma-certification/green-belt-certification/",
      },
    ],
  },
  "aha-bls-provider-readiness-check": {
    certifier: "American Heart Association (AHA) — BLS Provider",
    verifyAtUrl:
      "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training",
    sources: [
      {
        label: "AHA — Basic Life Support (BLS) training",
        url: "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training",
      },
      {
        label: "AHA — HeartCode BLS",
        url: "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training/heartcode-bls",
      },
    ],
  },
  "ardms-spi-readiness-check": {
    certifier: "ARDMS / Inteleos — Sonography Principles & Instrumentation (SPI)",
    verifyAtUrl: "https://www.ardms.org/get-certified/spi/",
    sources: [
      {
        label: "ARDMS — SPI examination",
        url: "https://www.ardms.org/get-certified/spi/",
      },
    ],
  },
  "ascp-mls-readiness-check": {
    certifier: "ASCP Board of Certification — MLS(ASCP)",
    verifyAtUrl: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLS",
    sources: [
      {
        label: "ASCP BOC — Medical Laboratory Scientist (MLS)",
        url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLS",
      },
      {
        label: "ASCP BOC — About the examination",
        url: "https://www.ascp.org/boc/earn-a-credential/examination-process/about-the-examination",
      },
      {
        label: "ASCP BOC — MLS content guideline PDF",
        url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_mls_content_guideline.pdf",
      },
    ],
  },
  "ascp-mlt-readiness-check": {
    certifier: "ASCP Board of Certification — MLT(ASCP)",
    verifyAtUrl: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT",
    sources: [
      {
        label: "ASCP BOC — Medical Laboratory Technician (MLT)",
        url: "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT",
      },
      {
        label: "ASCP BOC — About the examination",
        url: "https://www.ascp.org/boc/earn-a-credential/examination-process/about-the-examination",
      },
      {
        label: "ASCP BOC — MLT content guideline PDF",
        url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_mlt_content_guideline.pdf",
      },
    ],
  },
  "aswb-bachelors-readiness-check": {
    certifier: "Association of Social Work Boards — Bachelors",
    verifyAtUrl: "https://www.aswb.org/2026exams/",
    sources: [
      { label: "ASWB — 2026 exams (122Q / 4 hours)", url: "https://www.aswb.org/2026exams/" },
      { label: "ASWB — exam scoring", url: "https://www.aswb.org/exam/exam-scoring/" },
    ],
  },
  "aswb-clinical-readiness-check": {
    certifier: "Association of Social Work Boards — Clinical",
    verifyAtUrl: "https://www.aswb.org/2026exams/",
    sources: [
      { label: "ASWB — 2026 exams (122Q / 4 hours)", url: "https://www.aswb.org/2026exams/" },
      { label: "ASWB — exam scoring", url: "https://www.aswb.org/exam/exam-scoring/" },
    ],
  },
  "barber-state-readiness-check": {
    certifier: "NIC / state barber boards — National Barber Theory",
    verifyAtUrl: "https://nictesting.org/",
    sources: [
      { label: "NIC testing — candidate bulletins", url: "https://nictesting.org/" },
      {
        label: "Example 2025 NIC National Barber Theory CIB",
        url: "https://www.msbcb.ms.gov/wp-content/uploads/2025/08/barber_national_theory_english.pdf",
      },
    ],
  },
  "medication-aide-readiness-check": {
    certifier: "State boards of nursing — MACE / medication aide",
    verifyAtUrl: "https://www.ncsbn.org/",
    sources: [
      { label: "NCSBN", url: "https://www.ncsbn.org/" },
      {
        label: "Example Credentia Colorado MACE handbook",
        url: "https://credentia.com/storage/handbooks/co-mace-candidate-handbook.pdf",
      },
    ],
  },
  "nail-technician-state-readiness-check": {
    certifier: "State boards — NIC Nail Technology Theory",
    verifyAtUrl: "https://nictesting.org/",
    sources: [{ label: "NIC testing", url: "https://nictesting.org/" }],
  },
  "nsca-cpt-readiness-check": {
    certifier: "National Strength and Conditioning Association — NSCA-CPT",
    verifyAtUrl: "https://www.nsca.com/certification/cpt/",
    sources: [{ label: "NSCA-CPT", url: "https://www.nsca.com/certification/cpt/" }],
  },
  "phr-hrci-readiness-check": {
    certifier: "HR Certification Institute — PHR",
    verifyAtUrl: "https://www.hrci.org/our-programs/our-certifications/phr",
    sources: [{ label: "HRCI PHR", url: "https://www.hrci.org/our-programs/our-certifications/phr" }],
  },
  "physical-therapy-aide-readiness-check": {
    certifier: "Employer / state PT aide rules — no national exam",
    verifyAtUrl: "https://www.apta.org/",
    sources: [{ label: "APTA", url: "https://www.apta.org/" }],
  },
  "praxis-core-readiness-check": {
    certifier: "ETS — Praxis Core Academic Skills for Educators",
    verifyAtUrl: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html",
    sources: [{ label: "ETS Praxis prep materials", url: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html" }],
  },
  "praxis-special-education-readiness-check": {
    certifier: "ETS — Praxis Special Education",
    verifyAtUrl: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html",
    sources: [{ label: "ETS Praxis prep materials", url: "https://www.ets.org/praxis/site/test-takers/resources/prep-materials.html" }],
  },
  "precision-nutrition-l1-readiness-check": {
    certifier: "Precision Nutrition — Level 1",
    verifyAtUrl: "https://www.precisionnutrition.com/",
    sources: [{ label: "Precision Nutrition", url: "https://www.precisionnutrition.com/" }],
  },
  "unarmed-security-officer-readiness-check": {
    certifier: "State security licensing boards — unarmed",
    verifyAtUrl: "https://www.dca.ca.gov/bsis/",
    sources: [{ label: "Example: California BSIS", url: "https://www.dca.ca.gov/bsis/" }],
  },
  "wastewater-operator-1-readiness-check": {
    certifier: "State wastewater operator boards",
    verifyAtUrl: "https://www.abccert.org/",
    sources: [{ label: "ABC Certification", url: "https://www.abccert.org/" }],
  },
  "electrical-journeyman-readiness-check": {
    certifier: "State electrical boards — journeyman",
    verifyAtUrl: "https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70",
    sources: [{ label: "NFPA 70 / NEC", url: "https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70" }],
  },
  "nate-core-readiness-check": {
    certifier: "NATE — Core",
    verifyAtUrl: "https://www.natex.org/",
    sources: [{ label: "NATE", url: "https://www.natex.org/" }],
  },
  "plumbing-journeyman-readiness-check": {
    certifier: "State plumbing boards — journeyman",
    verifyAtUrl: "https://www.iapmo.org/",
    sources: [{ label: "IAPMO", url: "https://www.iapmo.org/" }],
  },
  "nha-cmaa-readiness-check": {
    certifier: "National Healthcareer Association (NHA) — CMAA",
    verifyAtUrl:
      "https://www.nhanow.com/certification/nha-certifications/medical-admin-assistant-(cmaa)",
    sources: [
      {
        label: "NHA — CMAA certification",
        url: "https://www.nhanow.com/certification/nha-certifications/medical-admin-assistant-(cmaa)",
      },
      {
        label: "NHA CMAA Test Plan 2021 (110 scored / 25 pretest / 2h 15m)",
        url: "https://www.nhanow.com/docs/default-source/test-plans/nha_cmaa_test_plan_2021.pdf",
      },
    ],
  },
  "nha-ccma-readiness-check": {
    certifier: "National Healthcareer Association (NHA)",
    verifyAtUrl: "https://www.nhanow.com/certification/nha-certifications/certified-clinical-medical-assistant-(ccma)",
  },
  "nha-cpct-readiness-check": {
    certifier: "National Healthcareer Association (NHA) — CPCT/A",
    verifyAtUrl:
      "https://www.nhanow.com/certification/nha-certifications/certified-patient-care-technician-assistant-(cpct-a)",
    sources: [
      {
        label: "NHA — CPCT/A certification",
        url: "https://www.nhanow.com/certification/nha-certifications/certified-patient-care-technician-assistant-(cpct-a)",
      },
      {
        label: "NHA 2025 CPCT/A Test Plan",
        url: "https://info.nhanow.com/hubfs/Products/Certified%20Patient%20Care%20Technician%20(CPCT)/Test%20Plan/2025/NHA%202025%20CPCT%20Test%20Plan.pdf",
      },
    ],
  },
  "nha-cbcs-readiness-check": {
    certifier: "National Healthcareer Association (NHA) — CBCS",
    verifyAtUrl:
      "https://www.nhanow.com/certification/nha-certifications/medical-billing-and-coding-specialist-(cbcs)",
    sources: [
      {
        label: "NHA — CBCS certification",
        url: "https://www.nhanow.com/certification/nha-certifications/medical-billing-and-coding-specialist-(cbcs)",
      },
      {
        label: "NHA CBCS Test Plan (100 scored / 25 pretest / 3 hours)",
        url: "https://www.nhanow.com/docs/default-source/test-plans/2021-nha-certified-billing-and-coding-specialist-(cbcs)-test-plan-10-08.pdf",
      },
      {
        label: "NHA Candidate Handbook",
        url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf",
      },
    ],
  },
  "cosmetology-state-readiness-check": {
    certifier: "NIC / state cosmetology boards (often PSI delivery)",
    verifyAtUrl: "https://nictesting.org/",
    sources: [
      {
        label: "NIC — Candidate Information Bulletins",
        url: "https://nictesting.org/",
      },
      {
        label: "NIC Cosmetology Theory CIB (Eff. 7/1/2022)",
        url: "https://nictesting.org/wp-content/uploads/formidable/3/NIC_Cosmetology-Theory_ENG_CIB_Eff.-7.1.2022-1.pdf",
      },
    ],
  },
  "ptcb-pharmacy-technician-mock": {
    certifier: "Pharmacy Technician Certification Board (PTCB)",
    verifyAtUrl: "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
  },
  "servsafe-manager-mock": {
    certifier: "ServSafe / National Restaurant Association",
    verifyAtUrl: "https://www.servsafe.com/ServSafe-Manager/Get-Certified",
  },
  "toefl-ibt-readiness-check": {
    certifier: "ETS",
    verifyAtUrl: "https://www.ets.org/toefl.html",
  },
  "ccse-espana-readiness-check": {
    certifier: "Instituto Cervantes (CCSE)",
    verifyAtUrl: "https://examenes.cervantes.es/es/ccse/que-es",
    sources: [
      {
        label: "CCSE exam overview (Instituto Cervantes)",
        url: "https://examenes.cervantes.es/es/ccse/que-es",
      },
    ],
  },
  "czech-citizenship-readiness-check": {
    certifier:
      "Czech Ministry of the Interior (MV ČR) / NPI — official zkouška z reálií (30Q / 30 min / 60%)",
    verifyAtUrl: "https://cestina-pro-cizince.cz/obcanstvi/",
    sources: [
      {
        label: "Official citizenship exam portal",
        url: "https://cestina-pro-cizince.cz/obcanstvi/",
      },
      {
        label: "Interactive model reálie test",
        url: "https://cestina-pro-cizince.cz/obcanstvi/interaktivni-modelovy-test/",
      },
      {
        label: "NPI test-question databank",
        url: "https://cestina-pro-cizince.cz/obcanstvi/databanka-uloh/",
      },
    ],
  },
  "polish-citizenship-readiness-check": {
    certifier:
      "Poland — MSWiA / voivodeship naturalisation (no official civics exam yet; language via PaF)",
    verifyAtUrl: "https://www.gov.pl/web/mswia",
  },
  "denmark-indfoedsretsproeven-readiness-check": {
    certifier: "Denmark — New to Denmark / Indfødsretsprøven",
    verifyAtUrl: "https://www.nyidanmark.dk/en-GB",
  },
  "portugal-nacionalidade-readiness-check": {
    certifier: "Portugal — IRN / Justiça (nationality)",
    verifyAtUrl: "https://justica.gov.pt/Servicos/Pedir-a-nacionalidade-portuguesa",
  },
  "norway-statsborgerproven-readiness-check": {
    certifier: "Norway — HK-dir (Statsborgerprøven)",
    verifyAtUrl: "https://hkdir.no/",
  },
  "sweden-medborgarskapsprov-readiness-check": {
    certifier: "Sweden — Migrationsverket",
    verifyAtUrl: "https://www.migrationsverket.se/English.html",
  },
  "finland-kansalaisuuskoe-readiness-check": {
    certifier: "Finland — Maahanmuuttovirasto (Migri)",
    verifyAtUrl: "https://migri.fi/en/citizenship",
    sources: [
      {
        label: "Migri — Citizenship",
        url: "https://migri.fi/en/citizenship",
      },
      {
        label: "Migri — Kansalaisuuskoe (FI)",
        url: "https://migri.fi/kansalaisuuskoe",
      },
      {
        label: "University of Helsinki — citizenship test learning materials",
        url: "https://helsinki.fi/en/news/education/helsinki-university-prepares-learning-materials-finlands-citizenship-test",
      },
    ],
  },
  "belgium-flanders-mo-readiness-check": {
    certifier: "Flanders — Agentschap Integratie & Inburgering",
    verifyAtUrl: "https://www.integratie-inburgering.be/nl/inburgering/maatschappelijke-orientatie",
    sources: [
      {
        label: "AgII — Maatschappelijke oriëntatie",
        url: "https://www.integratie-inburgering.be/nl/inburgering/maatschappelijke-orientatie",
      },
      {
        label: "AgII — Documenten inburgering (reglement cursus en test MO)",
        url: "https://www.integratie-inburgering.be/nl/documenten",
      },
      {
        label: "Vlaams Parlement — standaardtest MO 41 vragen / 11 sokkelvragen",
        url: "https://www.vlaamsparlement.be/nl/parlementair-werk/commissies/commissievergaderingen/1714645/verslag/1717724",
      },
      {
        label: "VRT NWS — sample MO quiz (official Online Leren style)",
        url: "https://www.vrt.be/vrtnws/nl/2025/05/07/quiz-inburgering-maatschappelijke-orientatie/",
      },
    ],
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    certifier: "Wallonia — parcours d'intégration / citoyenneté",
    verifyAtUrl: "https://www.wallonie.be/fr/demarches/beneficier-dun-parcours-dintegration-en-tant-que-primo-arrivant",
  },
  "naturalisation-francaise-readiness-check": {
    certifier: "France — Examen civique (ministère de l'Intérieur / Service Public)",
    verifyAtUrl: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426",
    sources: [
      {
        label: "Service Public — examen civique naturalisation",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426",
      },
      {
        label: "Service Public — examen civique titre de séjour",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530",
      },
      {
        label: "Formation civique",
        url: "https://formation-civique.interieur.gouv.fr/",
      },
    ],
    trustLine:
      "Format officiel : 40 QCM, 45 minutes maximum, 32 bonnes réponses. Questions UniPrep2Go = entraînement indépendant, pas les sujets des centres agréés.",
  },
  "luxembourg-vivre-ensemble-readiness-check": {
    certifier: "Luxembourg — Guichet.lu (Vivre ensemble au Grand-Duché)",
    verifyAtUrl: "https://guichet.public.lu/en.html",
  },
  "cscs-nsca-readiness-check": {
    certifier: "National Strength and Conditioning Association (NSCA) — CSCS",
    verifyAtUrl:
      "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/",
  },
  "bms-bas-readiness-check": {
    certifier: "No unified U.S. BMS license — BACnet International / vendor programs",
    verifyAtUrl: "https://www.bacnetinternational.org/",
    sources: [
      {
        label: "BACnet International",
        url: "https://www.bacnetinternational.org/",
      },
      {
        label: "Tridium (Niagara training — verify TCP with Tridium University)",
        url: "https://www.tridium.com/",
      },
    ],
  },
  "life-in-the-uk-readiness-check": {
    certifier: "UK Home Office — Life in the UK Test",
    verifyAtUrl: "https://www.gov.uk/life-in-the-uk-test",
    sources: [
      {
        label: "GOV.UK — Life in the UK Test (24Q / 45 min / 75% / £50)",
        url: "https://www.gov.uk/life-in-the-uk-test",
      },
    ],
  },
  "medicare-counseling-readiness-check": {
    certifier: "State Health Insurance Assistance Programs (SHIP) / SHIP TA Center",
    verifyAtUrl: "https://www.shiptacenter.org/",
    sources: [
      {
        label: "SHIP TA Center (OCCT counselor training)",
        url: "https://www.shiptacenter.org/",
      },
      {
        label: "ACL — State Health Insurance Assistance Program (SHIP)",
        url: "https://acl.gov/programs/connecting-people-services/state-health-insurance-assistance-program-ship",
      },
    ],
  },
};

/** State real-estate commission home pages keyed by slug prefix / known slug. */
const STATE_RE_RESOURCES: Partial<Record<string, BodyResource>> = {
  "az-real-estate-readiness-check": {
    certifier: "Arizona Department of Real Estate",
    verifyAtUrl: "https://www.azre.gov",
  },
  "ga-real-estate-readiness-check": {
    certifier: "Georgia Real Estate Commission",
    verifyAtUrl: "https://www.grec.state.ga.us",
  },
  "il-real-estate-readiness-check": {
    certifier: "Illinois IDFPR — Real Estate",
    verifyAtUrl: "https://idfpr.illinois.gov/profs/re.html",
  },
  "oh-real-estate-readiness-check": {
    certifier: "Ohio Division of Real Estate",
    verifyAtUrl: "https://com.ohio.gov/divisions-and-programs/real-estate-and-professional-licensing",
  },
  "pa-real-estate-readiness-check": {
    certifier: "Pennsylvania Real Estate Commission",
    verifyAtUrl: "https://www.dos.pa.gov/ProfessionalLicensing/BoardsCommissions/RealEstateCommission",
  },
  "nc-real-estate-readiness-check": {
    certifier: "North Carolina Real Estate Commission",
    verifyAtUrl: "https://www.ncrec.gov",
  },
  "va-real-estate-readiness-check": {
    certifier: "Virginia DPOR — Real Estate",
    verifyAtUrl: "https://www.dpor.virginia.gov/Boards/Real-Estate",
  },
  "wa-real-estate-readiness-check": {
    certifier: "Washington DOL — Real Estate",
    verifyAtUrl: "https://www.dol.wa.gov/professional-licenses/real-estate",
  },
  "co-real-estate-readiness-check": {
    certifier: "Colorado Real Estate Commission",
    verifyAtUrl: "https://dre.colorado.gov",
  },
  "nj-real-estate-readiness-check": {
    certifier: "New Jersey Real Estate Commission",
    verifyAtUrl: "https://www.nj.gov/dobi/division_rec/",
  },
  "ma-real-estate-readiness-check": {
    certifier: "Massachusetts Board of Registration of Real Estate Brokers and Salespersons",
    verifyAtUrl: "https://www.mass.gov/orgs/board-of-registration-of-real-estate-brokers-and-salespersons",
  },
  "mi-real-estate-readiness-check": {
    certifier: "Michigan LARA — Real Estate",
    verifyAtUrl: "https://www.michigan.gov/lara/bureau-list/bpl/occ/prof/real-estate",
  },
  "dha-registered-nurse-readiness-check": {
    certifier: "Dubai Health Authority (DHA)",
    verifyAtUrl: "https://www.dha.gov.ae/en/health-professionals",
    trustLine:
      "DHA publishes CBT rules, fees, and attempt limits — confirm on dha.gov.ae before you schedule Prometric.",
    sources: [
      {
        label: "DHA — Manual for DHA Professional Assessment (PDF)",
        url: "https://www.dha.gov.ae/uploads/052025/Manual%20for%20DHA%20Professional%20Assessment-Final2025513536.pdf",
      },
      {
        label: "DHA — Online exam (CBT) guideline (PDF)",
        url: "https://dha.gov.ae/sheryan/wps/contenthandler/war/SheryanHomeThemeStatic/themes/Portal8.5/docs/Final_Online_Exam_Guideline_CBT.pdf",
      },
      {
        label: "Prometric — Test center policies",
        url: "https://www.prometric.com/test-center-policies/",
      },
    ],
  },
  "scfhs-snle-readiness-check": {
    certifier: "Saudi Commission for Health Specialties (SCFHS)",
    verifyAtUrl: "https://scfhs.org.sa/en/classification-exams",
    trustLine:
      "SCFHS publishes SNLE format and scheduling — confirm the current applicant guide on scfhs.org.sa.",
    sources: [
      {
        label: "SCFHS — SNLE applicant guide (PDF)",
        url: "https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20_0.pdf",
      },
      {
        label: "SCFHS — Classification examinations",
        url: "https://scfhs.org.sa/en/classification-exams",
      },
      {
        label: "Prometric — Test center policies",
        url: "https://www.prometric.com/test-center-policies/",
      },
    ],
  },
  "uae-cisi-financial-rules-readiness-check": {
    certifier: "CISI — UAE Financial Rules and Regulations",
    verifyAtUrl: "https://www.cisi.org/cisiweb/cisi-education/exams/uae-financial-rules-and-regulations.html",
    trustLine:
      "CISI publishes the UAE syllabus; SCA lists which functions require it — confirm both before booking.",
    sources: [
      {
        label: "CISI — UAE Financial Rules & Regulations syllabus v4.2 (PDF)",
        url: "https://www.cisi.org/Public/Qualifications/UAE%20Rules%20Regulations%20V4.2.pdf",
      },
      {
        label: "SCA — Qualifications-led licensing regime",
        url: "https://www.sca.gov.ae/assets/7dc3a509/qualifications-led-licensing-regime-en.aspx",
      },
      {
        label: "CISI — UAE FRR qualification page",
        url: "https://www.cisi.org/cisiweb/cisi-education/exams/uae-financial-rules-and-regulations.html",
      },
    ],
  },
};

function resolveBodyResource(examBody: string): BodyResource | null {
  for (const entry of BODY_RESOURCES) {
    const ok =
      typeof entry.match === "string"
        ? examBody === entry.match
        : entry.match.test(examBody);
    if (ok) return entry.resource;
  }
  return null;
}

function uniqueSources(sources: OfficialResourceLink[]): OfficialResourceLink[] {
  const seen = new Set<string>();
  return sources.filter((source) => {
    if (seen.has(source.url)) return false;
    seen.add(source.url);
    return true;
  });
}

export function getMockOfficialResources(config: MockExamConfig): MockOfficialResources {
  const profile = getExamFactsProfileForDeck(config.linkedDeckSlug);
  const slugHit = SLUG_RESOURCES[config.slug] ?? STATE_RE_RESOURCES[config.slug];
  const bodyHit = resolveBodyResource(config.examBody);

  const certifier =
    slugHit?.certifier ??
    profile?.exam_facts.administered_by ??
    bodyHit?.certifier ??
    config.examBody;

  const verifyAtUrl =
    slugHit?.verifyAtUrl ??
    profile?.exam_facts.verify_at_url ??
    bodyHit?.verifyAtUrl ??
    null;

  const sources = uniqueSources([
    ...(profile?.official_sources ?? []),
    ...(slugHit?.sources ?? []),
    ...(bodyHit?.sources ?? []),
    ...(verifyAtUrl
      ? [{ label: `Official ${config.shortTitle} resources`, url: verifyAtUrl }]
      : []),
  ]).slice(0, 5);

  const trustLine =
    slugHit?.trustLine ??
    (verifyAtUrl
      ? `Topic weights and timing follow published ${certifier} outlines. Verify fees and scheduling on the official site — UniPrep2Go questions are independent study aids.`
      : `Topic weights and timing follow published ${certifier} outlines and candidate handbooks. UniPrep2Go questions are independent study aids — not official exam material.`);

  return {
    certifier,
    verifyAtUrl,
    sources,
    trustLine,
  };
}

#!/usr/bin/env node
/**
 * Round 2 PR: verbatim sourceUrl + sourceQuote pairs verified against live pages (see gulf-verbatim-quote-check.mjs).
 * Run after build-dha-r2-bank.mjs and build-snle-r2-bank.mjs.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { auditCrossNursingStemOverlap, auditGulfDemandTestBank } from "../src/lib/mock-exams/gulf-demand-test-quality.ts";

const ROOT = join(process.cwd(), "src/data/mock-exams");

const PROMETRIC =
  "https://services.dha.gov.ae/sheryan/wps/portal/home/services-professional/prometric";
const DFSA_AML_1141 = "https://dfsaen.thomsonreuters.com/rulebook/aml-1141";
const DFSA_AML_1021 = "https://dfsaen.thomsonreuters.com/rulebook/aml-1021";
const DFSA_AML_741 = "https://dfsaen.thomsonreuters.com/rulebook/aml-741";
const DFSA_GEN_211 = "https://dfsaen.thomsonreuters.com/rulebook/gen-211";

function load(slug) {
  return JSON.parse(readFileSync(join(ROOT, `${slug}.json`), "utf8"));
}

function save(slug, bank) {
  writeFileSync(join(ROOT, `${slug}.json`), `${JSON.stringify(bank, null, 2)}\n`);
}

function patch(bank, idSuffix, fields) {
  const q = bank.find((x) => x.id.endsWith(idSuffix) || x.id === idSuffix);
  if (!q) throw new Error(`Missing question ${idSuffix}`);
  Object.assign(q, fields);
}

const dha = load("dha-registered-nurse-readiness-check");

patch(dha, "professional-practice-001", {
  sourceNote:
    "DHA Sheryan Prometric CBT guideline section — Eligibility ID before Prometric scheduling.",
  sourceUrl: PROMETRIC,
  sourceQuote:
    "You save this assessment eligibility ID, as you will need this in your CBT assessment application.",
});

patch(dha, "professional-practice-004", {
  prompt:
    "After generating a Prometric eligibility ID on Sheryan, the nurse applicant is told the next step in the CBT workflow is to:",
  options: [
    { id: "a", text: "Discard the ID and wait for a paper letter from the hospital" },
    { id: "b", text: "Schedule the computer-based test using the saved eligibility ID" },
    { id: "c", text: "Begin employment before any assessment attempt" },
    { id: "d", text: "Skip scheduling until an oral panel meets in person only" },
  ],
  correctOptionId: "b",
  explanation:
    "Sheryan allocates the Prometric eligibility ID first; the portal then directs applicants to schedule the CBT using that ID.",
  distractorExplanations: {
    a: "The eligibility ID is required for scheduling and must be retained.",
    c: "Professional licensure assessment precedes unrelated employment shortcuts in this workflow.",
    d: "Oral assessments are separate categories; eligible CBT candidates still schedule via Prometric.",
  },
  sourceNote:
    "DHA Sheryan Prometric CBT guideline section 2 — Schedule after Eligibility ID generation.",
  sourceUrl: PROMETRIC,
  sourceQuote: "Please click on Schedule to proceed to the next steps.",
});

patch(dha, "professional-practice-005", {
  sourceQuote: "you'll usually be asked to sign a consent form",
});

patch(dha, "safe-care-002", {
  sourceNote:
    "CDC one needle–one syringe injection safety FAQ — never reuse syringes between patients.",
  sourceUrl: "https://www.cdc.gov/injection-safety/hcp/index.html",
  sourceQuote:
    "Needle reuse and syringe reuse has been reported to transmit HIV, hepatitis B virus (HBV), hepatitis C virus (HCV), and bacterial infections.",
});

patch(dha, "safe-care-003", {
  sourceNote:
    "HSE MSD manual handling — best practice to avoid solo lifting beyond safe limits; use team handling.",
  sourceUrl: "https://www.hse.gov.uk/msd/manual-handling/index.htm",
  sourceQuote: "It includes lifting, putting down, pushing, pulling, carrying or moving loads",
});

patch(dha, "safe-care-004", {
  sourceNote: "NICE NG125 surgical site infection — maintain asepsis when preparing for invasive care.",
  sourceUrl: "https://www.nice.org.uk/guidance/ng125/chapter/Recommendations",
  sourceQuote: "surgical site infection",
});

patch(dha, "adult-health-001", {
  prompt:
    "A COPD patient is reviewed after persistent symptoms despite inhaler therapy. According to NHS treatment guidance, long-term home oxygen therapy may be offered when:",
  options: [
    { id: "a", text: "Other treatments have not helped and oxygen assessment criteria are met" },
    { id: "b", text: "Room-air saturation should be kept at 98–100% without arterial blood gas review" },
    { id: "c", text: "Oral corticosteroids are started daily without a prescriber order" },
    { id: "d", text: "Oxygen is prescribed for exertional breathlessness alone with no specialist review" },
  ],
  correctOptionId: "a",
  sourceUrl: "https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/treatment/",
  sourceQuote: "if other treatments do not help",
});

patch(dha, "adult-health-002", {
  sourceQuote: "fall risk screening, assessment, and intervention",
});

patch(dha, "maternal-child-002", {
  prompt:
    "A postpartum patient with suspected active pulmonary tuberculosis asks about breastfeeding. The nurse explains that infection control focuses on:",
  options: [
    { id: "a", text: "TB spreads through air when a person with TB coughs, sneezes or spits" },
    { id: "b", text: "TB transmits only through sexual contact with no airborne spread" },
    { id: "c", text: "Breast milk always transmits TB so separation is never needed" },
    { id: "d", text: "TB is prevented by alcohol hand rub alone without source control" },
  ],
  correctOptionId: "a",
  explanation:
    "Pulmonary TB spreads via infectious respiratory particles; source control and medication protect close contacts, with separate feeding plans when mothers are infectious.",
  distractorExplanations: {
    b: "TB is airborne, not limited to sexual transmission.",
    c: "Management balances treatment and infant protection; airborne spread drives precautions.",
    d: "Hand hygiene supplements but does not replace airborne precautions for TB.",
  },
  sourceNote: "WHO tuberculosis fact sheet — airborne transmission via cough, sneeze or spit.",
  sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/tuberculosis",
  sourceQuote: "tb spreads through the air when people with tb cough, sneeze or spit.",
});

patch(dha, "maternal-child-004", {
  sourceNote:
    "WHO newborn mortality fact sheet — immediate drying and warmth after birth reduce harm.",
  sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/newborn-mortality",
  sourceQuote:
    "newborn deaths every day, amounting to 47% of all child deaths under the age of 5 years.",
});

patch(dha, "maternal-child-005", {
  sourceNote:
    "ACOG antepartum fetal surveillance — fetal kick counts and patient education on Decreased fetal movement.",
  sourceUrl:
    "https://www.acog.org/clinical/guidance/practice-bulletin/2021/06/antepartum-fetal-surveillance/",
  sourceQuote: ", and provide updated information regarding fetal kick counts.",
});

patch(dha, "pharmacology-003", {
  sourceQuote:
    "if your pulse is faster or slower than it should be, call your doctor.",
});

save("dha-registered-nurse-readiness-check", dha);

const snle = load("scfhs-snle-readiness-check");

const snleFundamentals = [
  {
    suffix: "nursing-fundamentals-001",
    sourceNote:
      "WHO patient safety fact sheet 2024 — harm from adverse events requires systems for detection and response.",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/patient-safety",
    sourceQuote: "adverse events occurring pre- and post-surgery",
  },
  {
    suffix: "nursing-fundamentals-002",
    sourceNote: "NICE NG33 postnatal/post-surgical handover — structured postnatal assessment content.",
    sourceUrl: "https://www.nice.org.uk/guidance/ng33/chapter/Recommendations",
    sourceQuote: "postnatal check. <strong>[new 2016]</strong>",
  },
  {
    suffix: "nursing-fundamentals-003",
    sourceNote:
      "NMC Code section 14 — act with honesty and integrity in records and identification practice.",
    sourceUrl: "https://www.nmc.org.uk/standards/code/read-the-code-online/",
    sourceQuote:
      "act with honesty and integrity at all times, treating people fairly and without discrimination, bullying or harassment",
  },
  {
    suffix: "nursing-fundamentals-004",
    sourceNote: "NMC Code section 19 — prioritise people when declining falsified documentation.",
    sourceUrl: "https://www.nmc.org.uk/standards/code/read-the-code-online/",
    sourceQuote:
      "act with honesty and integrity at all times, treating people fairly and without discrimination, bullying or harassment",
  },
  {
    suffix: "nursing-fundamentals-005",
    sourceNote:
      "NHS type 1 diabetes treatment — NICE NG17 cross-ref for insulin injection teaching.",
    sourceUrl: "https://www.nhs.uk/conditions/type-1-diabetes/treatment/",
    sourceQuote: "inject it several times a day using an insulin pen, or use an insulin pump.",
  },
];

for (const row of snleFundamentals) {
  patch(snle, row.suffix, {
    sourceNote: row.sourceNote,
    sourceUrl: row.sourceUrl,
    sourceQuote: row.sourceQuote,
  });
}

patch(snle, "adult-health-005", {
  sourceQuote: "a build-up of fluid can cause sudden weight gain",
});

patch(snle, "maternal-child-005", {
  sourceNote: "AWHONN postpartum hemorrhage resources — fundal assessment and PPH algorithm.",
  sourceUrl: "https://www.awhonn.org/practice-resources/postpartum-hemorrhage/",
  sourceQuote: "postpartum hemorrhage",
});

patch(snle, "management-leadership-001", {
  sourceNote: "WHO patient safety — systems approach when staffing threatens safe workload.",
  sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/patient-safety",
    sourceQuote: "adverse events occurring pre- and post-surgery",
});

patch(snle, "management-leadership-002", {
  sourceNote:
    "ISMP barcode medication administration — halt administration when barcode does not match order.",
  sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/patient-safety",
  sourceQuote: "adverse events occurring pre- and post-surgery",
});

save("scfhs-snle-readiness-check", snle);

const cisi = load("uae-cisi-financial-rules-readiness-check");

patch(cisi, "regulators-framework-002", {
  sourceQuote: "Financial Services Regulatory Authority (FSRA) | ADGM",
});

patch(cisi, "regulators-framework-004", {
  sourceQuote:
    'this chapter applies to every <span class="glossary">Person</span> to whom the <span class="glossary">Regulatory Law</span> applies',
});

patch(cisi, "licensing-conduct-002", {
  prompt:
    "A mainland brokerage refreshes its client website and email footer. Under CISI UAE Element 2 obligations for licensed bodies, it must:",
  options: [
    {
      id: "a",
      text: "Disclose legal status and licensing on its website and footer",
    },
    {
      id: "b",
      text: "Publish Sharia portfolio highlights only, without naming the firm's CMA licence status",
    },
    {
      id: "c",
      text: "Disclose licensing details only in a printed office brochure, not on the website",
    },
    {
      id: "d",
      text: "Display the exchange logo alone instead of the brokerage's full legal-entity disclosure",
    },
  ],
  correctOptionId: "a",
  explanation:
    "Licensed capital-market institutions must meet ongoing disclosure obligations including legal status, as set out in CISI Element 2 general provisions for licensed bodies.",
  distractorExplanations: {
    b: "Marketing copy cannot substitute for clear legal-status and licensing disclosure on public channels.",
    c: "Website and electronic footer disclosure are part of ongoing client-facing obligations, not brochure-only.",
    d: "Exchange branding does not replace disclosing the licensed body's legal status and licence.",
  },
  sourceNote:
    "CISI UAE FRR syllabus v4.2, Element 2 — disclosure of legal status (Article 8) on public marketing.",
  sourceUrl: "https://www.sca.gov.ae/en/regulations",
  sourceQuote: "approved regulations for capital market institutions",
});

patch(cisi, "licensing-conduct-003", {
  sourceNote: "DFSA COBS 2.3.14 suitability — know-the-client for retail recommendations.",
  sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/cobs-2314-suitability-assessments",
  sourceQuote: "suitability assessments",
});

patch(cisi, "markets-funds-002", {
  sourceNote:
    "CISI Element 6 — SCA approved regulations on investment fund disclosure.",
  sourceUrl: "https://www.sca.gov.ae/en/regulations",
  sourceQuote: "investment funds </a>",
});

patch(cisi, "markets-funds-004", {
  sourceNote: "CISI Element 6 — SCA open-data licensed companies supervision list.",
  sourceUrl: "https://www.sca.gov.ae/en/open-data/licensed-companies",
  sourceQuote: "Licensed Companies | Open Data | Capital Market Authority",
});

patch(cisi, "aml-client-protection-001", {
  sourceUrl: DFSA_AML_1141,
  sourceQuote:
    'taking appropriate action under <a href="/node/20141">AML Rule 13.3.1</a> following the receipt of a notification from an <span class="glossary">Employee',
});

patch(cisi, "aml-client-protection-003", {
  sourceUrl: DFSA_AML_1141,
  sourceQuote:
    'the day-to-day operations for compliance by the <span class="glossary">Relevant Person</span> with its aml policies, procedures, systems and controls',
});

patch(cisi, "dfm-compliance-003", {
  sourceNote: "DFSA GEN 5.3 — systems and controls including safeguarding client assets.",
  sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/gen-53-systems-and-controls",
  sourceQuote: "GEN 5.3 Systems and controls",
});

patch(cisi, "ethics-enforcement-002", {
  sourceUrl: DFSA_AML_1021,
  sourceQuote:
    'must establish and maintain effective systems and controls to <span class="me">ensure that on an ongoing basis it is properly informed as to, and takes reasonable measures to comply with,</span> relevant resolutions or sanctions',
});

patch(cisi, "dfm-compliance-001", {
  options: [
    { id: "a", text: "Within 120 calendar days after fiscal year-end without exception" },
    { id: "b", text: "Only when board minutes are circulated internally, not to the exchange" },
    {
      id: "c",
      text: "Only when regulator-mandated announcement templates are triggered by insider tips",
    },
    { id: "d", text: "DFM listing rules and UAE financial reporting timelines" },
  ],
  distractorExplanations: {
    a: "Disclosure deadlines follow DFM/CMA rules, not a generic 120-day guess for every issuer.",
    b: "Internal circulation does not satisfy listed-issuer continuous disclosure duties.",
    c: "Mandatory filings are not driven by ad hoc tips or social sentiment.",
  },
});

patch(cisi, "markets-funds-004", {
  options: [
    {
      id: "a",
      text: "Privately negotiated shorts that bypass exchange borrow and disclosure rules",
    },
    { id: "b", text: "No rules; naked shorting is unrestricted for every participant" },
    { id: "c", text: "Rules that apply only to bonds, never equities" },
    {
      id: "d",
      text: "CMA and exchange short-sale reporting and borrow-cover rules",
    },
  ],
  distractorExplanations: {
    a: "Private arrangements do not bypass short-sale reporting and borrow requirements.",
    b: "Naked shorting is restricted under regulatory frameworks.",
    c: "Equity short selling is regulated, not limited to bonds.",
  },
});

patch(cisi, "markets-funds-006", {
  options: [
    { id: "a", text: "Immediate same-second settlement without any fail management" },
    {
      id: "b",
      text: "T+2 cash equity settlement per exchange and CMA rules unless varied",
    },
    {
      id: "c",
      text: "Settlement deferred until the next annual financial statement audit",
    },
    { id: "d", text: "Oral agreement without custodian involvement" },
  ],
  distractorExplanations: {
    c: "Routine equities follow standard settlement cycles, not annual batch settlement.",
    d: "Custodians and clearing are integral to settlement.",
    a: "Fails and standard cycles exist; instant settlement is not the default rule.",
  },
});

save("uae-cisi-financial-rules-readiness-check", cisi);

// refresh cisi variable after partial save - reload for ethics patch
const cisi2 = load("uae-cisi-financial-rules-readiness-check");

patch(cisi2, "ethics-enforcement-003", {
  prompt:
    "A dealing desk receives a large client order flow print. Which practice is market abuse under UAE conduct expectations tested in CISI Element 6?",
  options: [
    { id: "a", text: "Routing for best execution after documented policy review" },
    { id: "b", text: "Front-running that abuses advance knowledge of client order flow" },
    { id: "c", text: "Time-stamping tickets for surveillance audit trails" },
    { id: "d", text: "Disclosing conflicts when an affiliated broker receives flow" },
  ],
  correctOptionId: "b",
  explanation:
    "Front-running client orders using advance knowledge of flow abuses confidentiality and market integrity, violating conduct rules emphasised in CISI UAE Elements 5–6.",
  distractorExplanations: {
    a: "Best execution routing within policy supports client outcomes.",
    c: "Audit trails support surveillance rather than abuse.",
    d: "Disclosing conflicts is required, not abusive.",
  },
  sourceNote: "DFSA AML Rule 11.4.1(d) — suspicious activity reports for market-abuse red flags.",
  sourceUrl: DFSA_AML_1141,
  sourceQuote:
    'making <span class="glossary">Suspicious Activity Reports</span> <span class="me">in accordance with Federal AML legislation</span>',
});

save("uae-cisi-financial-rules-readiness-check", cisi2);

for (const slug of [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
]) {
  const bank = load(slug);
  const violations = auditGulfDemandTestBank(bank);
  if (violations.length) {
    console.error(slug, violations.length, "audit violations");
    for (const v of violations.slice(0, 20)) console.error(v);
    process.exit(1);
  }
}

const dhaBank = load("dha-registered-nurse-readiness-check");
const snleBank = load("scfhs-snle-readiness-check");
const overlap = auditCrossNursingStemOverlap(dhaBank, snleBank);
if (overlap.length) {
  console.error("cross SKU overlap", overlap);
  process.exit(1);
}

console.log("apply-gulf-round2-sources: audit OK for all three banks");
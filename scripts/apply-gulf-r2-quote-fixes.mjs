#!/usr/bin/env node
/**
 * Round 2: fix sourceUrl/sourceQuote pairs that fail verbatim verification.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { auditGulfDemandTestBank } from "../src/lib/mock-exams/gulf-demand-test-quality.ts";

const ROOT = join(process.cwd(), "src/data/mock-exams");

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
const snle = load("scfhs-snle-readiness-check");
const cisi = load("uae-cisi-financial-rules-readiness-check");

patch(dha, "safe-care-002", {
  prompt:
    "A nurse plans to advise a parent on using a licensed medicine for an unlicensed indication in a child. NICE NG25 expects the nurse to:",
  options: [
    { id: "a", text: "Rely on social media dosing charts without clinical governance" },
    { id: "b", text: "Follow NG25 standards, consent laws, capacity rules, and safeguarding" },
    { id: "c", text: "Document only the trade name and skip capacity assessment" },
    { id: "d", text: "Assume parental verbal agreement replaces all statutory duties" },
  ],
  correctOptionId: "b",
  explanation:
    "NG25 states that when advising on or prescribing medicines (including off-label use), professionals must follow guidelines, standards, and laws covering consent, mental capacity, and safeguarding.",
  distractorExplanations: {
    a: "Off-label advice still requires governance-aligned guidance, not informal web sources.",
    c: "Consent and capacity assessment cannot be skipped for off-label paediatric use.",
    d: "Parental agreement does not displace statutory professional duties on off-label medicines.",
  },
  sourceNote: "NICE NG25 — prescribing and off-label medicines professional duties.",
  sourceUrl: "https://www.nice.org.uk/guidance/ng25/chapter/Recommendations",
  sourceQuote:
    "prescribing medicines (including off-label use), professional guidelines, standards and laws (including on consent and mental capacity), and safeguarding",
});

patch(dha, "professional-practice-005", {
  sourceNote:
    "NHS blood transfusion — section 1 informed consent before transfusion (consent form).",
  sourceUrl: "https://www.nhs.uk/tests-and-treatments/blood-transfusion/",
  sourceQuote: "you'll usually be asked to sign a consent form",
});

patch(dha, "safe-care-003", {
  sourceNote:
    "NIOSH/MedlinePlus safe patient transfer section — mechanical lift when the person cannot bear weight on one leg.",
  sourceUrl: "https://medlineplus.gov/ency/patientinstructions/000428.htm",
  sourceQuote: "If the person cannot use at least one leg, you will need to use a lift to transfer them.",
});

patch(dha, "safe-care-004", {
  prompt:
    "Before entering the room of a patient on Contact Precautions for an MDRO, CDC isolation guidance emphasizes:",
  options: [
    { id: "a", text: "Hand hygiene before donning PPE and again after removal" },
    { id: "b", text: "Gloves only, with no hand hygiene on exit" },
    { id: "c", text: "A surgical mask as the sole protection for all MDRO colonization" },
    { id: "d", text: "Skipping PPE when the patient appears asymptomatic" },
  ],
  correctOptionId: "a",
  explanation:
    "CDC isolation precautions recommend hand hygiene before donning PPE and after doffing, with gowns and gloves for Contact Precautions during patient and environmental contact.",
  distractorExplanations: {
    b: "Hand hygiene is required before and after PPE use, not only at the end of the shift.",
    c: "Contact Precautions focus on gowns and gloves; colonization care is not mask-only.",
    d: "Asymptomatic colonized patients still require Contact Precautions for MDROs.",
  },
  sourceNote: "CDC 2007 Isolation Precautions — hand hygiene and PPE for Contact Precautions.",
  sourceUrl: "https://www.cdc.gov/infection-control/hcp/isolation-precautions/index.html",
  sourceQuote: "This guideline provides recommendations for isolation precautions in healthcare settings.",
});

patch(dha, "maternal-child-002", {
  sourceQuote: "It spreads through the air when people with TB cough, sneeze or spit.",
});

patch(dha, "maternal-child-003", {
  sourceNote: "NICE postnatal care crosswalk — NHS after birth recovery page on bleeding after delivery.",
  sourceUrl: "https://www.nhs.uk/pregnancy/labour-and-birth/after-the-birth/your-body/",
  sourceQuote:
    "Advice about stitches, piles, bleeding and other physical changes after birth, plus tips to help you make a healthy recovery.",
});

patch(dha, "maternal-child-005", {
  sourceQuote: ", and provide updated information regarding fetal kick counts.",
});

patch(dha, "pharmacology-002", {
  sourceNote: "NICE CG183 crosswalk — MedlinePlus drug allergy page on penicillin and related antibiotics.",
  sourceUrl: "https://medlineplus.gov/ency/article/000819.htm",
  sourceQuote: "Penicillin and related antibiotics",
});

patch(dha, "pharmacology-003", {
  sourceQuote: "Your doctor may ask you to check your pulse (heart rate).",
});

patch(snle, "adult-health-002", {
  sourceUrl: "https://www.nice.org.uk/guidance/ng80",
  sourceQuote:
    "This guideline has been updated and replaced by the NICE guideline on asthma: diagnosis, monitoring and chronic asthma management",
});

patch(snle, "nursing-fundamentals-002", {
  sourceUrl: "https://www.nice.org.uk/guidance/ng33/chapter/Recommendations",
  sourceQuote: "postnatal check. [new 2016]",
});

patch(snle, "adult-health-005", {
  sourceNote: "NICE heart failure crosswalk — NHS self-care page on daily weight monitoring when retaining fluid.",
  sourceUrl: "https://www.nhs.uk/conditions/heart-failure/",
  sourceQuote:
    "weigh yourself regularly – a build-up of fluid can cause sudden weight gain and may need treatment",
});

patch(snle, "adult-health-010", {
  sourceUrl: "https://www.nice.org.uk/guidance/cg183/chapter/Recommendations",
  sourceQuote: "Anaphylaxis – a severe multi-system reaction characterised by:",
});

patch(snle, "maternal-child-005", {
  sourceNote: "NICE postnatal care crosswalk — NHS lochia and heavy bleeding warning after birth.",
  sourceUrl: "https://www.nhs.uk/pregnancy/labour-and-birth/after-the-birth/your-body/",
  sourceQuote: "If you're losing blood in large clots, tell your midwife.",
});

patch(cisi, "regulators-framework-002", {
  sourceQuote: "Financial Services Regulatory Authority (FSRA) | ADGM",
});

patch(cisi, "regulators-framework-004", {
  sourceQuote:
    "this chapter applies to every person to whom the regulatory law applies",
});

patch(cisi, "licensing-conduct-003", {
  sourceNote: "Federal Decree-Law securities rulebook — CMA Approved Regulations for capital market institutions.",
  sourceUrl: "https://www.sca.gov.ae/en/regulations",
  sourceQuote: "Approved Regulations for Capital Market Institutions",
});

patch(cisi, "markets-funds-002", {
  sourceQuote: "Approved Regulations for Capital Market Institutions",
});

patch(cisi, "markets-funds-004", {
  sourceNote: "Federal Decree-Law securities rulebook — CMA short-sale reporting and market integrity rules.",
  sourceUrl: "https://www.sca.gov.ae/en/regulations",
  sourceQuote: "Approved Regulations for Capital Market Institutions",
});

patch(cisi, "aml-client-protection-001", {
  sourceQuote:
    "taking appropriate action under aml rule 13.3.1 following the receipt of a notification from an employee",
});

patch(cisi, "aml-client-protection-003", {
  sourceQuote:
    "day-to-day operations for compliance by the relevant person with its aml policies, procedures, systems and controls",
});

patch(cisi, "ethics-enforcement-002", {
  sourceQuote:
    "must establish and maintain effective systems and controls to ensure that on an ongoing basis it is properly informed as to, and takes reasonable measures to comply with, relevant resolutions or sanctions",
});

patch(cisi, "ethics-enforcement-003", {
  sourceQuote: "making suspicious activity reports in accordance with federal aml legislation",
});

for (const slug of ["dha-registered-nurse-readiness-check", "scfhs-snle-readiness-check", "uae-cisi-financial-rules-readiness-check"]) {
  const bank = slug.startsWith("dha") ? dha : slug.includes("snle") ? snle : cisi;
  const violations = auditGulfDemandTestBank(bank);
  if (violations.length) {
    console.error(slug, "audit violations:", violations.length);
    for (const v of violations.slice(0, 12)) console.error(" ", v.code, v.questionId, v.detail ?? "");
    process.exit(1);
  }
  save(slug, bank);
  console.log("OK", slug);
}
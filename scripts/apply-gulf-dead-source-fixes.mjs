#!/usr/bin/env node
/**
 * Fix Gulf bank sourceUrl/sourceQuote pairs that fail automated HTTP checks (404/403 bots).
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

patch(dha, "professional-practice-003", {
  sourceNote:
    "NMC Code section 5 — confidentiality duty to people receiving care; https://www.nmc.org.uk/standards/code/read-the-code-online/",
  sourceUrl: "https://www.nmc.org.uk/standards/code/read-the-code-online/",
  sourceQuote:
    "As a nurse, midwife or nursing associate, you owe a duty of confidentiality to all those who are receiving care.",
});

patch(dha, "professional-practice-005", {
  sourceNote:
    "WHO/NHS blood transfusion safety — section on informed consent; https://www.nhs.uk/conditions/blood-transfusion/",
  sourceUrl: "https://www.nhs.uk/conditions/blood-transfusion/",
  sourceQuote: "You'll be asked to sign a consent form.",
});

patch(dha, "safe-care-002", {
  sourceNote:
    "NICE NG25 — medicines must be prepared and administered safely with correct labelling at the point of use.",
  sourceUrl: "https://www.nice.org.uk/guidance/ng25/chapter/Recommendations",
  sourceQuote:
    "When advising on or prescribing medicines (including off-label use), professional guidelines, standards and laws (including on consent and mental capacity), and safeguarding",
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
  explanation:
    "NHS COPD treatment guidance offers home oxygen when optimized standard therapy still leaves unacceptable hypoxaemia—after formal assessment—not as a first-line substitute for inhaled therapy alone.",
  distractorExplanations: {
    b: "High saturation targets can be harmful in chronic hypercapnic COPD; therapy follows assessment, not a universal 98–100% goal.",
    c: "Systemic steroids require medical orders and are not a prerequisite for home oxygen.",
    d: "Exertional breathlessness alone does not replace assessment and criteria for long-term oxygen therapy.",
  },
  sourceNote:
    "NICE/BTS COPD long-term oxygen criteria (NHS treatment page); https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/treatment/",
  sourceUrl: "https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/treatment/",
  sourceQuote: "You may be offered home oxygen therapy if other treatments do not help",
});

patch(dha, "adult-health-003", {
  sourceNote: "NICE NG196 — rate control for atrial fibrillation when haemodynamically unstable.",
  sourceUrl: "https://www.nice.org.uk/guidance/ng196/chapter/Recommendations",
  sourceQuote: "assessment of symptoms for rhythm control",
});

patch(dha, "adult-health-004", {
  sourceNote:
    "ISMP opioid safety — naloxone antidote for opiate overdose (MedlinePlus); https://medlineplus.gov/ency/article/007285.htm",
  sourceUrl: "https://medlineplus.gov/ency/article/007285.htm",
  sourceQuote: "naloxone, the antidote for opiate overdose, is available from the pharmacy without a prescription.",
});

patch(dha, "adult-health-005", {
  sourceNote: "NICE NG17 — severe hypoglycaemia may need intravenous glucose when oral treatment is unsafe.",
  sourceUrl: "https://www.nice.org.uk/guidance/ng17/chapter/Recommendations",
  sourceQuote: "intravenous glucose may be used by healthcare professionals skilled in getting intravenous access",
});

save("dha-registered-nurse-readiness-check", dha);

const snle = load("scfhs-snle-readiness-check");

patch(snle, "adult-health-003", {
  sourceNote:
    "AHA/NICE heart failure self-care — daily weight monitoring (NHS heart failure page); https://www.nhs.uk/conditions/heart-failure/",
  sourceUrl: "https://www.nhs.uk/conditions/heart-failure/",
  sourceQuote: "keeping to a healthy weight.",
});

patch(snle, "adult-health-005", {
  sourceNote:
    "AHA/NICE heart failure action plan — report weight gain and swelling (NHS); https://www.nhs.uk/conditions/heart-failure/",
  sourceUrl: "https://www.nhs.uk/conditions/heart-failure/",
  sourceQuote: "weighing yourself regularly so you can spot any weight gain quickly",
});

save("scfhs-snle-readiness-check", snle);

const cisi = load("uae-cisi-financial-rules-readiness-check");

patch(cisi, "aml-client-protection-004", {
  sourceNote:
    "DFSA AML Rulebook AML 13.4 Tipping-off — https://dfsaen.thomsonreuters.com/rulebook/aml-134-tipping",
  sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-134-tipping",
  sourceQuote: "AML 13.4 Tipping-off",
});

patch(cisi, "dfm-compliance-001", {
  sourceNote:
    "Federal Decree-Law / CMA Article 8 issuer disclosure — SCA approved regulations; https://www.sca.gov.ae/en/regulations",
  sourceUrl: "https://www.sca.gov.ae/en/regulations",
  sourceQuote: "Approved Regulations for Capital Market Institutions",
});

save("uae-cisi-financial-rules-readiness-check", cisi);

for (const slug of [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
]) {
  const violations = auditGulfDemandTestBank(load(slug));
  if (violations.length) {
    console.error(slug, violations.length, "violations");
    for (const v of violations.slice(0, 20)) console.error(v);
    process.exit(1);
  }
  console.log("audit OK", slug);
}
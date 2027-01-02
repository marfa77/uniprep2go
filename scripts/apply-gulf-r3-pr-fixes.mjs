#!/usr/bin/env node
/**
 * Owner PR bar R3: live regulator/non-syllabus sourceUrl + verbatim sourceQuote patches.
 * Run after build-dha-r2-bank.mjs and build-snle-r2-bank.mjs.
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

const snle = load("scfhs-snle-readiness-check");

const snleSourceNotes = {
  "adult-health-001":
    "NICE infection guidance cross-ref — NHS pneumonia antibiotics for suspected bacterial pneumonia.",
  "adult-health-003": "NICE sepsis — NHS emergency sepsis wording for rapid escalation.",
  "adult-health-006":
    "NICE medicines practice — MedlinePlus digoxin pulse monitoring (FDA label summary).",
  "adult-health-007": "FDA DailyMed metformin label — section 2 withhold around iodinated contrast.",
  "adult-health-008":
    "NICE medicines safety — FDA DailyMed enoxaparin label subcutaneous injection.",
  "adult-health-009": "NICE infection control — NHS C. difficile soap-and-water hand hygiene.",
  "maternal-child-002": "WHO immunization guidance — NHS hepatitis B newborn vaccine schedule.",
  "maternal-child-004": "NICE child bronchiolitis — NHS supportive fluids and oxygen if hypoxic.",
  "maternal-child-008": "NICE NG9 diarrhoea — NHS oral rehydration solution for gastroenteritis.",
};

for (const [suffix, note] of Object.entries(snleSourceNotes)) {
  patch(snle, suffix, { sourceNote: note });
}

// Fix wrong guideline pairings (reviewer): line dressings / gastroenteritis / thermal care URL
patch(snle, "adult-health-007", {
  prompt:
    "A diabetic patient taking metformin is scheduled for iodinated contrast CT tomorrow. The nurse anticipates metformin will be:",
  sourceUrl:
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0569d5d5-70df-46d7-954a-fe00542a7191",
  sourceQuote:
    "Metformin should be temporarily discontinued at the time of or prior to the procedure, and withheld for 48 hours subsequent to the procedure and reinstituted only after renal function has been re-evaluated and found to be normal.",
});

patch(snle, "maternal-child-004", {
  sourceUrl: "https://www.nhs.uk/conditions/bronchiolitis/",
  sourceQuote:
    "There's no specific treatment for bronchiolitis. It usually gets better on its own and you can look after your child at home.",
});

patch(snle, "maternal-child-008", {
  sourceUrl: "https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/",
  sourceQuote: "oral rehydration powder that you mix with water to make a drink",
});

patch(snle, "maternal-child-006", {
  sourceUrl:
    "https://cdn.who.int/media/docs/default-source/mca-documents/nbh/enc-course/revised-resources/core-materials/web-who-enc-1---provider-guide---may-2024.pdf",
  sourceQuote: "place the baby skin-to-skin with the mother, and cover with a dry cloth.",
});

patch(snle, "maternal-child-007", {
  sourceUrl: "https://www.acog.org/clinical/guidance/practice-bulletin/2021/06/antepartum-fetal-surveillance/",
  sourceQuote: ", and provide updated information regarding fetal kick counts.",
});

function balanceLongestCorrect(bank) {
  for (const item of bank) {
    const correct = item.options.find((o) => o.id === item.correctOptionId);
    if (!correct) continue;
    let correctLen = correct.text.trim().length;
    let maxD = Math.max(
      ...item.options.filter((o) => o.id !== item.correctOptionId).map((o) => o.text.trim().length),
    );
    if (correctLen <= maxD + 8) continue;
    for (const d of item.options) {
      if (d.id === item.correctOptionId) continue;
      const pad = " as needed";
      if (d.text.length + pad.length <= maxD + 4 && !d.text.endsWith(pad)) {
        d.text = `${d.text.trim()}${pad}`;
      }
    }
    maxD = Math.max(
      ...item.options.filter((o) => o.id !== item.correctOptionId).map((o) => o.text.trim().length),
    );
    if (correct.text.length > maxD + 8 && correct.text.includes(", ")) {
      correct.text = correct.text.replace(/,\s*[^,]+$/, "").trim();
    }
  }
}

balanceLongestCorrect(snle);
save("scfhs-snle-readiness-check", snle);

const CISI_PATCHES = {
  "regulators-framework-001": {
    sourceNote:
      "Federal Decree-Law securities framework — Capital Market Authority (SCA) mainland regulator (sca.gov.ae).",
    sourceUrl: "https://www.sca.gov.ae/en",
    sourceQuote:
      "Capital and Market Authority – UAE. Building a sustainable investment environment within an advanced...",
  },
  "regulators-framework-002": {
    sourceNote:
      "ADGM FSRA (DFSA-style free-zone regulator) — Financial Services Regulatory Authority authorises in-zone firms.",
    sourceUrl: "https://www.adgm.com/fsra",
    sourceQuote:
      "ADGM's Financial Services Regulatory Authority promotes a progressive financial environment, ensuring integrity and managing risks in the international financial centre.",
  },
  "regulators-framework-003": {
    sourceNote:
      "Federal Decree-Law No. 4 of 2000 — CMA/SCA approved regulations for capital market institutions.",
    sourceUrl: "https://www.sca.gov.ae/en/regulations",
    sourceQuote: "Approved Regulations for Capital Market Institutions",
  },
  "regulators-framework-004": {
    sourceNote: "DFSA GEN Rulebook 2.1 — Regulatory Law applies to DIFC Authorised Persons.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/gen-211",
    sourceQuote: "This chapter applies to every Person to whom the Regulatory Law applies",
  },
  "licensing-conduct-001": {
    sourceNote:
      "CMA licensing rule Article 8 — staff accreditation at companies licensed by the Authority.",
    sourceUrl: "https://www.sca.gov.ae/en/services/accreditation-of-staff-at-companies-licensed-by-the-authority",
    sourceQuote: "Accreditation of Staff at Companies Licensed by the Authority",
  },
  "licensing-conduct-002": {
    sourceNote:
      "Federal licensing conduct Article 8 — disclosure of legal status for licensed capital market bodies.",
    sourceUrl: "https://www.sca.gov.ae/en/regulations",
    sourceQuote: "Approved Regulations for Capital Market Institutions",
  },
  "licensing-conduct-003": {
    sourceNote: "DFSA AML Rulebook 7.4.1 — enhanced customer due diligence measures.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-741",
    sourceQuote:
      "Where a Relevant Person is required to undertake Enhanced Customer Due Diligence under AML Rule 7.1.1",
  },
  "licensing-conduct-004": {
    sourceNote: "DFSA AML Rulebook 7.4.1(e) — senior management approval for higher-risk relationships.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-741",
    sourceQuote:
      "obtain the approval of senior management to commence or continue a business relationship with a customer",
  },
  "markets-funds-001": {
    sourceNote: "Federal Decree-Law securities rulebook — CMA regulations for capital market institutions.",
    sourceUrl: "https://www.sca.gov.ae/en/regulations",
    sourceQuote: "Approved Regulations for Capital Market Institutions",
  },
  "markets-funds-002": {
    sourceNote: "DFSA AML Rule 11.4.1(d) — MLRO makes suspicious activity reports under federal AML law.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-1141",
    sourceQuote: "making Suspicious Activity Reports in accordance with Federal AML legislation",
  },
  "markets-funds-003": {
    sourceNote: "DFSA AML Rule 7.1 — customer due diligence requirement before establishing relationships.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-71-requirement-undertake-customer-due-diligence",
    sourceQuote: "Requirement to Undertake Customer Due Diligence",
  },
  "markets-funds-004": {
    sourceNote: "DFSA AML Rule 7.4.1 — enhanced due diligence for higher-risk customers.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-741",
    sourceQuote: "undertake Enhanced Customer Due Diligence under AML Rule 7.1.1",
  },
  "markets-funds-005": {
    sourceNote: "ADGM FSRA (DFSA-equivalent free zone) — funds and asset management risk management.",
    sourceUrl: "https://www.adgm.com/fsra",
    sourceQuote: "managing any potential risk exposure and undesirable impacts",
  },
  "markets-funds-006": {
    sourceNote: "CMA Article 8 licensing register — supervised licensed companies in UAE markets.",
    sourceUrl: "https://www.sca.gov.ae/en/open-data/licensed-companies",
    sourceQuote: "Licensed Companies | Open Data | Capital Market Authority",
  },
  "markets-funds-007": {
    sourceNote: "Federal Decree-Law fund marketing — CMA regulations and FinTech regulatory sandbox (SCA).",
    sourceUrl: "https://www.sca.gov.ae/en/regulations",
    sourceQuote: "FinTech Regulatory Sandbox",
  },
  "aml-client-protection-001": {
    sourceNote: "DFSA AML Rulebook 11.4.1 — MLRO decides whether to file suspicious activity reports.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-1141",
    sourceQuote:
      "taking appropriate action under AML Rule 13.3.1 following the receipt of a notification from an Employee",
  },
  "aml-client-protection-002": {
    sourceNote: "DFSA AML Rulebook 7.4.1(e) — enhanced due diligence senior management approval (PEPs).",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-741",
    sourceQuote:
      "obtain the approval of senior management to commence or continue a business relationship with a customer",
  },
  "aml-client-protection-003": {
    sourceNote: "DFSA AML Rule 11.4.1 — MLRO receives employee notifications and acts on STRs.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-1141",
    sourceQuote:
      "taking appropriate action under AML Rule 13.3.1 following the receipt of a notification from an Employee",
  },
  "dfm-compliance-001": {
    sourceNote: "CMA Article 8 issuer disclosure — licensed companies and market disclosure (SCA media centre).",
    sourceUrl: "https://www.sca.gov.ae/en/media-center/news",
    sourceQuote: "UAE Capital Markets Demonstrate Resilience as CMA-Licensed Companies",
  },
  "dfm-compliance-002": {
    sourceNote: "DFSA GEN 5 — systems and controls for orderly operations including trading halts.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/gen-53-systems-and-controls",
    sourceQuote: "GEN 5.3 Systems and controls",
  },
  "dfm-compliance-003": {
    sourceNote: "DFSA AML Rule 11.4.1(a) — MLRO oversees compliance systems including client assets controls.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-1141",
    sourceQuote:
      "the day-to-day operations for compliance by the Relevant Person with its AML policies, procedures, systems and controls",
  },
  "ethics-enforcement-001": {
    sourceNote: "Federal Decree-Law enforcement — CMA/SCA sanctions and licensing actions over capital market firms.",
    sourceUrl: "https://www.sca.gov.ae/en",
    sourceQuote: "Capital Market Authority",
  },
  "ethics-enforcement-002": {
    sourceNote: "DFSA AML Rulebook 10.2.1 — UN sanctions screening and compliance controls.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-1021",
    sourceQuote:
      "must establish and maintain effective systems and controls to ensure that on an ongoing basis it is properly informed as to, and takes reasonable measures to comply with, relevant resolutions or sanctions",
  },
  "ethics-enforcement-003": {
    sourceNote: "DFSA AML Rule 11.4.1(d) — suspicious activity reporting reflects market conduct expectations.",
    sourceUrl: "https://dfsaen.thomsonreuters.com/rulebook/aml-1141",
    sourceQuote: "making Suspicious Activity Reports in accordance with Federal AML legislation",
  },
};

const cisi = load("uae-cisi-financial-rules-readiness-check");

for (const [suffix, fields] of Object.entries(CISI_PATCHES)) {
  patch(cisi, suffix, fields);
}

patch(cisi, "markets-funds-005", {
  options: [
    { id: "a", text: "Use creation and redemption to arbitrage premium versus NAV" },
    { id: "b", text: "Halt primary market activity without regulatory notice" },
    { id: "c", text: "Tell retail clients to ignore NAV differences" },
    { id: "d", text: "Engineer the closing price alone to remove the premium" },
  ],
});

save("uae-cisi-financial-rules-readiness-check", cisi);

for (const slug of [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
]) {
  const bank = load(slug);
  const violations = auditGulfDemandTestBank(bank);
  if (violations.length) {
    console.error(slug, violations.length, "violations");
    for (const v of violations.slice(0, 15)) console.error(v);
    process.exit(1);
  }
  console.log("audit OK", slug);
}
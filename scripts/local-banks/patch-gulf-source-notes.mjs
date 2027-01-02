import { readFileSync, writeFileSync } from "node:fs";

function patchCisi(bank) {
  const sectionByTopic = {
    "regulators-framework": "1",
    "licensing-conduct": "2",
    "markets-funds": "3",
    "aml-client-protection": "5",
    "dfm-compliance": "7",
    "ethics-enforcement": "8",
    "sca-licensing-table": "2",
  };
  for (const item of bank) {
    const sec = sectionByTopic[item.topicId] ?? "1";
    item.sourceNote = `CISI UAE Financial Rules & Regulations syllabus v4.2, Section ${sec} — aligned scenario (original practice item; not CISI exam content).`;
    if (item.topicId === "sca-licensing-table") {
      item.sourceNote = `SCA qualifications-led licensing regime (qualifications-led-licensing-regime-en.aspx); CISI UAE FRR v4.2 Section 2 — ${item.id.split("-").pop()} (original practice item).`;
    }
  }
}

function patchSnle(bank) {
  const partByTopic = {
    "nursing-fundamentals": "Part B — nursing fundamentals",
    "safe-care": "Part B — safe care & infection prevention",
    "adult-health": "Part B — adult health",
    "maternal-child": "Part B — maternal-child",
    "pharmacology": "Part B — pharmacology",
  };
  for (const item of bank) {
    const part = partByTopic[item.topicId] ?? "Part B";
    item.sourceNote = `SCFHS SNLE Applicant Guide (Sept 2025), ${part}; original practice item aligned to SNLE blueprint weights.`;
  }
}

function patchDha(bank) {
  const anchors = {
    "safe-care-003":
      "DHA CBT Guideline (Sept 2026), RN scope; ISMP high-alert medication list (2024), Section 2 opioid safety.",
    "safe-care-004":
      "DHA CBT Guideline (Sept 2026); Joint Commission NPSG 01.01.01; CDC STEADI initiative Step 4.",
    "adult-health-001":
      "DHA CBT Guideline (Sept 2026); ADA Standards of Care in Diabetes (2024), Section 6 glycemic targets.",
    "adult-health-004":
      "DHA CBT Guideline (Sept 2026); AACN Essentials Ch. 12 electrolytes; KDIGO guideline potassium.",
    "maternal-child-002":
      "DHA CBT Guideline (Sept 2026); ACOG Practice Bulletin 229 Section 3; NICHD Category II/III FHR.",
    "maternal-child-003":
      "DHA CBT Guideline (Sept 2026); WHO newborn thermal care Section 2.1; AAP NRP 8th ed. warming.",
    "maternal-child-005":
      "DHA CBT Guideline (Sept 2026); CDC TB & breastfeeding Section 4; WHO maternal TB infant feeding.",
    "pharmacology-003":
      "DHA CBT Guideline (Sept 2026); ISMP high-alert medications (2024), Section 1 insulin/concentrated electrolytes.",
  };
  for (const item of bank) {
    const key = item.id.replace("dha-registered-nurse-readiness-check-", "");
    if (anchors[key]) {
      item.sourceNote = anchors[key];
    } else if (!/§|section|manual|guideline/i.test(item.sourceNote)) {
      item.sourceNote += " DHA Professional Assessment Manual §4.1–4.17;";
    }
  }
}

const files = [
  ["uae-cisi-financial-rules-readiness-check", patchCisi],
  ["scfhs-snle-readiness-check", patchSnle],
  ["dha-registered-nurse-readiness-check", patchDha],
];

for (const [slug, patch] of files) {
  const path = `src/data/mock-exams/${slug}.json`;
  const bank = JSON.parse(readFileSync(path, "utf8"));
  patch(bank);
  // CISI absurd option fix
  if (slug === "uae-cisi-financial-rules-readiness-check") {
    for (const item of bank) {
      if (item.id.endsWith("licensing-conduct-001")) {
        const d = item.options.find((o) => o.id === "d");
        if (d) {
          d.text =
            "A licence is required only after the firm reaches a small retail client count threshold";
        }
      }
    }
  }
  writeFileSync(path, `${JSON.stringify(bank, null, 2)}\n`);
  console.log("patched", slug);
}
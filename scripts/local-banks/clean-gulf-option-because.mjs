import { readFileSync, writeFileSync } from "node:fs";

const slugs = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
];

function cleanBecause(text) {
  let t = text.trim();
  const idx = t.toLowerCase().indexOf(" because ");
  if (idx > 0) {
    t = t.slice(0, idx).replace(/[,;]\s*$/, "").trim();
  }
  return t;
}

for (const slug of slugs) {
  const path = `src/data/mock-exams/${slug}.json`;
  const bank = JSON.parse(readFileSync(path, "utf8"));
  for (const item of bank) {
    for (const opt of item.options) {
      opt.text = cleanBecause(opt.text);
    }
    item.prompt = item.prompt.replace(/\bemphasised in the syllabus\b/gi, "under UAE rules");
  }
  writeFileSync(path, `${JSON.stringify(bank, null, 2)}\n`);
  console.log("cleaned", slug);
}
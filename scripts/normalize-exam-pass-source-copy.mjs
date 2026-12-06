#!/usr/bin/env node
/**
 * One-shot / idempotent rewrites of retired offer strings in exam-product source data.
 * Run: node scripts/normalize-exam-pass-source-copy.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const P = 25;
const OFFER = `Exam Pass $${P} (lifetime)`;

const FILES = [
  "src/lib/mock-exams/seo.ts",
  "src/lib/exam-facts.ts",
  "src/lib/deck-money-page-content.ts",
  "src/lib/deck-seo.ts",
  "src/lib/hub-intros.ts",
  "src/lib/intent-pages.ts",
  "src/lib/mock-exams/citizenship-configs.ts",
  "src/lib/mock-exams/citizenship-explainers.ts",
  "src/lib/mock-exams/practice-options-compared.ts",
  "src/lib/mock-exams/hub-clusters.ts",
  "src/lib/mock-exams/wave1-configs.ts",
  "src/lib/exam-llm-layer.ts",
];

function transform(text) {
  let out = text;
  out = out.replace(/\bMock Pass \$19\b/gi, OFFER);
  out = out.replace(/\bMock Pass\b/g, "Exam Pass");
  out = out.replace(/\bBank Pass\b/g, "Exam Pass");
  out = out.replace(/\$19 unlimited full mocks/gi, `${OFFER}`);
  out = out.replace(/\$19 unlimited\b/gi, `${OFFER}`);
  out = out.replace(/via Mock Pass \(\$19[^)]*\)/gi, `via ${OFFER}`);
  out = out.replace(/on Mock Pass;/gi, `on ${OFFER};`);
  out = out.replace(/\bMock Pass runs\b/gi, "Exam Pass runs");
  out = out.replace(/\$9\.99 \/ (\d[\d,]*-card)/gi, `${OFFER} · $1`);
  out = out.replace(/\$9\.99 \/ (\d+)/gi, `${OFFER} · $1`);
  out = out.replace(/the \$9\.99 ([^.`\n]+)/gi, `the ${OFFER} $1`);
  out = out.replace(/\[\$9\.99 ([^\]]+)\]/gi, `[${OFFER} $1]`);
  out = out.replace(/Live \$9\.99/gi, `Live ${OFFER}`);
  out = out.replace(/Then \$9\.99/gi, `Then ${OFFER}`);
  out = out.replace(/then repair with the \$9\.99/gi, `then repair with the ${OFFER}`);
  out = out.replace(/then the \$9\.99/gi, `then the ${OFFER}`);
  out = out.replace(/Then \$9\.99/gi, `Then ${OFFER}`);
  out = out.replace(/\$11 \/ (\d)/gi, `${OFFER} · $1`);
  out = out.replace(/medical-scribe[^`\n]*\$11/gi, (m) => m.replace(/\$11/g, `$${P} Exam Pass`));
  out = out.replace(/\$19 \/ (\d[\d,]*-card)/gi, `${OFFER} · $1`);
  out = out.replace(/\(\$19, (\d+)/gi, `(${OFFER}, $1`);
  out = out.replace(/\$23\/\$29/g, `$${P} Exam Pass`);
  out = out.replace(/\$23 \/ (\d)/gi, `${OFFER} · $1`);
  out = out.replace(/\$29 Pass Pack/gi, OFFER);
  out = out.replace(/CFA Level 1 Pass Pack \(\$29\)/gi, OFFER);
  out = out.replace(/CFA L1 Pass Pack \$29/gi, OFFER);
  out = out.replace(/PTCB 2026 Pass Pack \$24/gi, OFFER);
  out = out.replace(/\$24 Pass Pack/gi, OFFER);
  out = out.replace(/Pass Pack/gi, "Exam Pass bundle (retired)");
  out = out.replace(/Exam Pass bundle \(retired\)/g, "Exam Pass");
  out = out.replace(/formula PDF companion/gi, "formula reference (included in Exam Pass when bundled)");
  out = out.replace(/catalog key/gi, "Exam Pass");
  out = out.replace(/\bGumroad\b/gi, "Stripe checkout on uniprep2go.study");
  out = out.replace(/https:\/\/pixidstudio\.gumroad\.com\/[^\s)\]"']+/gi, "uniprep2go.study checkout");
  out = out.replace(/same civics Q&A as the matching \$9\.99 country Anki deck/gi, `civics themes pair with the matching country Anki deck on ${OFFER}`);
  return out;
}

let changed = 0;
for (const rel of FILES) {
  const path = join(root, rel);
  const before = readFileSync(path, "utf8");
  const after = transform(before);
  if (after !== before) {
    writeFileSync(path, after);
    changed += 1;
    console.log(`Updated ${rel}`);
  }
}
console.log(`Done. ${changed} file(s) changed.`);
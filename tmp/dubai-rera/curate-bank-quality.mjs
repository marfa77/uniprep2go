#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const bankPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/data/mock-exams/dubai-rera-broker-readiness-check.json",
);
const reportPath = "/opt/cursor/artifacts/dubai-rera-quality-drop-report.json";

const MECH_TAIL =
  /\s+(in Dubai brokerage practice|under DLD\/RERA oversight|on Trakheesi compliance checks|within Dubai REST workflows)/i;

const ABSOLUTE_RE = /\b(always|never|only|must|cannot|all applicants|every broker)\b/i;

function sourceSuffix(topicId) {
  const map = {
    "dld-licensing":
      "Source: DLD Real Estate Brokerage Practice Guide (2024); DLD broker e-services (dubailand.gov.ae).",
    "property-law":
      "Source: DLD Real Estate Brokerage Practice Guide (2024); Law No. 7 of 2006 (property registration).",
    "contracts-offplan":
      "Source: DLD Real Estate Brokerage Practice Guide (2024); Law No. 8 of 2007 (escrow accounts).",
    "rental-ethics-maths":
      "Source: DLD Real Estate Brokerage Practice Guide (2024); Law No. 26 of 2007 (tenancy).",
  };
  return map[topicId] ?? "Source: DLD Real Estate Brokerage Practice Guide (2024).";
}

function enrichExplanation(q) {
  let exp = (q.explanation ?? "").trim();
  if (exp.length < 60) return null;
  if (!/\bSource:\b/i.test(exp)) exp = `${exp} ${sourceSuffix(q.topicId)}`;
  return exp;
}

/** Lengthen distractors using their teaching notes (not generic padding). */
function balanceOptions(q) {
  const correct = q.options.find((o) => o.id === q.correctOptionId);
  if (!correct) return q;
  const notes = q.distractorExplanations ?? {};
  const options = q.options.map((o) => {
    if (o.id === q.correctOptionId) return o;
    const clen = correct.text.length;
    if (o.text.length >= clen * 0.82) return o;
    const note = (notes[o.id] ?? "").trim();
    const clip = note.split(/[.;]/)[0]?.trim() ?? "";
    if (clip.length < 12 || o.text.includes(" — ")) return o;
    const extra = clip.length > 90 ? `${clip.slice(0, 87)}…` : clip;
    return { ...o, text: `${o.text} — ${extra}` };
  });
  return { ...q, options };
}

const raw = JSON.parse(fs.readFileSync(bankPath, "utf8"));
const drops = [];
const kept = [];

for (const q of raw) {
  const reasons = [];
  if (q.options.some((o) => MECH_TAIL.test(o.text))) reasons.push("mechanical-option-padding");
  if ((q.explanation ?? "").length < 60) reasons.push("thin-explanation");
  const notes = q.distractorExplanations ?? {};
  for (const o of q.options) {
    if (o.id === q.correctOptionId) continue;
    if ((notes[o.id] ?? "").trim().length < 25) reasons.push(`thin-distractor-${o.id}`);
  }
  const wrong = q.options.filter((o) => o.id !== q.correctOptionId);
  if (wrong.filter((o) => ABSOLUTE_RE.test(o.text)).length >= 2) reasons.push("absolute-distractor-cluster");

  const exp = enrichExplanation(q);
  if (!exp) reasons.push("thin-explanation");

  if (reasons.length) {
    drops.push({ id: q.id, reasons });
    continue;
  }
  const cleanNotes = { ...(q.distractorExplanations ?? {}) };
  delete cleanNotes[q.correctOptionId];
  kept.push(balanceOptions({ ...q, explanation: exp, distractorExplanations: cleanNotes }));
}

fs.writeFileSync(bankPath, `${JSON.stringify(kept, null, 2)}\n`);
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, JSON.stringify({ before: raw.length, after: kept.length, drops }, null, 2));
console.log(`Curated ${raw.length} → ${kept.length} (dropped ${drops.length})`);
const topics = {};
for (const q of kept) topics[q.topicId] = (topics[q.topicId] ?? 0) + 1;
console.log("topics", topics);
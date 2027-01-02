#!/usr/bin/env node
/** Pad shorter distractors so correct answer is not a length giveaway (audit bank-quality). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const bankPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/data/mock-exams/dubai-rera-broker-readiness-check.json",
);
const items = JSON.parse(fs.readFileSync(bankPath, "utf8"));
const tails = [
  " in Dubai brokerage practice",
  " under DLD/RERA oversight",
  " on Trakheesi compliance checks",
  " within Dubai REST workflows",
];

let touched = 0;
for (const q of items) {
  const correct = q.options.find((o) => o.id === q.correctOptionId);
  if (!correct) continue;
  const clen = correct.text.length;
  const wrong = q.options.filter((o) => o.id !== q.correctOptionId);
  const maxWrong = Math.max(...wrong.map((o) => o.text.length));
  if (correct.text.length < clen * 0.95 && correct.text.length <= maxWrong * 1.4) continue;
  if (correct.text.length !== Math.max(...q.options.map((o) => o.text.length)) && correct.text.length <= maxWrong * 1.4) {
    continue;
  }
  const target = Math.max(Math.floor(clen * 0.88), maxWrong);
  wrong.forEach((o, i) => {
    if (o.text.length >= clen * 0.85) return;
    let t = o.text;
    let n = 0;
    while (t.length < target && t.length < clen - 3 && n < 4) {
      t += tails[(i + n) % tails.length];
      n += 1;
    }
    if (t !== o.text) {
      o.text = t;
      touched += 1;
    }
  });
  // Extend thin distractor notes while editing
  const notes = q.distractorExplanations ?? {};
  for (const o of wrong) {
    const note = notes[o.id] ?? "";
    if (note.length > 0 && note.length < 25) {
      notes[o.id] = `${note} Confuses related DLD procedures.`;
    }
  }
  q.distractorExplanations = notes;
}

fs.writeFileSync(bankPath, `${JSON.stringify(items, null, 2)}\n`);
console.log("Balanced option text on", touched, "distractors across", items.length, "items");
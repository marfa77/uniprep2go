#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const chunks = [
  "chunk-dld-licensing.json",
  "chunk-property-law.json",
  "chunk-contracts-offplan.json",
  "chunk-rental-ethics-maths.json",
];
const mockSlug = "dubai-rera-broker-readiness-check";
const out = path.join(dir, "../../src/data/mock-exams", `${mockSlug}.json`);
const all = [];
for (const f of chunks) {
  const p = path.join(dir, f);
  const items = JSON.parse(fs.readFileSync(p, "utf8"));
  for (const q of items) {
    all.push({
      ...q,
      examSlug: mockSlug,
      difficulty: q.difficulty ?? "medium",
      sourceNote: q.sourceNote ?? "Original UniPrep2Go local bank (Dubai RERA broker pathway).",
    });
  }
}
fs.writeFileSync(out, `${JSON.stringify(all, null, 2)}\n`);
console.log(`Wrote ${all.length} → ${out}`);
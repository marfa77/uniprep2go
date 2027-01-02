#!/usr/bin/env node
import fs from "node:fs";

const path = process.argv[2];
if (!path) {
  console.error("usage: node validate-chunk.mjs <chunk.json>");
  process.exit(1);
}
const items = JSON.parse(fs.readFileSync(path, "utf8"));
if (!Array.isArray(items) || items.length === 0) {
  console.error("not a non-empty array");
  process.exit(1);
}
const keys = { a: 0, b: 0, c: 0, d: 0 };
let fail = 0;
const ids = new Set();
for (const q of items) {
  if (!q.id || ids.has(q.id)) {
    console.error("bad id", q.id);
    fail++;
  }
  ids.add(q.id);
  if (!q.topicId || !q.prompt || !q.correctOptionId) fail++;
  const opts = q.options ?? [];
  if (opts.length !== 4) fail++;
  for (const o of opts) {
    if (!["a", "b", "c", "d"].includes(o.id)) fail++;
  }
  if (["a", "b", "c", "d"].includes(q.correctOptionId)) {
    keys[q.correctOptionId]++;
  } else fail++;
  const expl = q.explanation ?? "";
  if (expl.length < 60) {
    console.error("thin explanation", q.id);
    fail++;
  }
  const de = q.distractorExplanations ?? {};
  for (const k of ["a", "b", "c", "d"]) {
    if (k === q.correctOptionId) continue;
    if (!de[k] || de[k].length < 20) {
      console.error("thin distractor note", q.id, k);
      fail++;
    }
  }
}
for (const [k, n] of Object.entries(keys)) {
  const pct = (n / items.length) * 100;
  if (pct < 15 || pct > 35) {
    console.error(`key bias ${k}: ${pct.toFixed(1)}%`);
    fail++;
  }
}
if (fail) process.exit(1);
console.log(`OK ${items.length} items`);
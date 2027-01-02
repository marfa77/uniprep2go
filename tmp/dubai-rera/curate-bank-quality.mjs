#!/usr/bin/env node
/**
 * Drop weak items; strip option leaks; content-based sources; no option padding.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { stripOptionLeak, stripQuestionOptions } from "./strip-option-leaks.mjs";
import { attachSource, inferSourceLine } from "./infer-source.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const bankPath = join(__dirname, "../../src/data/mock-exams/dubai-rera-broker-readiness-check.json");
let questions = JSON.parse(readFileSync(bankPath, "utf8"));

const ABS_CLUSTER = new Set([
  "No notice required; vacancy automatically ends the tenancy.",
  "The Ejari registration can be skipped if rent is paid in full annually.",
  "An AED 200 penalty applies for every day Ejari remains unregistered.",
  "Only the property owner may register Ejari — brokers cannot assist.",
  "The Ejari registration is optional if the lease is under 12 months.",
]);

function isBadP0(q) {
  if (/product team labels the mock|practice guide theme:/i.test(q.prompt)) return true;
  const texts = q.options.map((o) => stripOptionLeak(o.text));
  const absHits = texts.filter((t) => ABS_CLUSTER.has(t));
  return absHits.length >= 2;
}

function cleanQ(q) {
  let qq = stripQuestionOptions(q);
  const src = inferSourceLine(qq);
  const newExp = attachSource(qq.explanation, src);
  if (!newExp) return null;
  qq = { ...qq, explanation: newExp };
  return qq;
}

const dropped = [];
const kept = [];
for (const q of questions) {
  if (isBadP0(q)) {
    dropped.push(q.id);
    continue;
  }
  const c = cleanQ(q);
  if (!c) {
    dropped.push(q.id);
    continue;
  }
  kept.push(c);
}

writeFileSync(bankPath, `${JSON.stringify(kept, null, 2)}\n`);
console.log(`Curated: kept ${kept.length}, dropped ${dropped.length}`);
if (dropped.length) console.log("Dropped ids:", dropped.join(", "));
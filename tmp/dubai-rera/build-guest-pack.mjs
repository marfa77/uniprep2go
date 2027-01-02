#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const slug = "dubai-rera-broker-readiness-check";
const bankPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/data/mock-exams/dubai-rera-broker-readiness-check.json",
);
const previewOut = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/data/mock-exams/free-preview/dubai-rera-broker-readiness-check.json",
);
const mdOut = "/opt/cursor/artifacts/dubai-rera-guest-visible-questions.md";

const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));

function guestScore(q) {
  const prompt = q.prompt.trim();
  let s = 40 + Math.min(prompt.length, 220) / 3;
  if (/\b(broker|landlord|tenant|buyer|seller|developer|AED)\b/i.test(prompt)) s += 25;
  if (/^(a|an|after|before|during|if|when|while)\b/i.test(prompt)) s += 12;
  if (/\bLaw No\.|Decree|Ejari|Form [ABFIU]|escrow|Oqood|Trakheesi|commission|sq\s*m|sqm/i.test(prompt)) s += 15;
  if (prompt.length < 45) s -= 20;
  if (/\bSource:\b/i.test(q.explanation ?? "")) s += 5;
  return s;
}

const byTopic = {};
for (const q of bank) {
  (byTopic[q.topicId] ??= []).push(q);
}
for (const t of Object.keys(byTopic)) {
  byTopic[t].sort((a, b) => guestScore(b) - guestScore(a));
}

const perTopic = { "dld-licensing": 7, "property-law": 6, "contracts-offplan": 6, "rental-ethics-maths": 6 };
const topicOrder = ["dld-licensing", "property-law", "contracts-offplan", "rental-ethics-maths"];
const keyQuota = { a: 6, b: 6, c: 6, d: 7 };

function keyCounts(items) {
  const c = { a: 0, b: 0, c: 0, d: 0 };
  for (const q of items) c[q.correctOptionId] = (c[q.correctOptionId] ?? 0) + 1;
  return c;
}

function selectBalanced() {
  const needTopic = { ...perTopic };
  const needKey = { ...keyQuota };
  const picked = [];
  const used = new Set();

  function backtrack() {
    if (picked.length === 25) {
      const kc = keyCounts(picked);
      return ["a", "b", "c", "d"].every((l) => kc[l] >= 5 && kc[l] <= 8);
    }
    for (const tid of topicOrder) {
      if (needTopic[tid] <= 0) continue;
      for (const q of byTopic[tid] ?? []) {
        if (used.has(q.id)) continue;
        const k = q.correctOptionId;
        if ((needKey[k] ?? 0) <= 0) continue;
        used.add(q.id);
        picked.push(q);
        needTopic[tid] -= 1;
        needKey[k] -= 1;
        if (backtrack()) return true;
        needKey[k] += 1;
        needTopic[tid] += 1;
        picked.pop();
        used.delete(q.id);
      }
      return false;
    }
    return false;
  }
  if (!backtrack()) throw new Error("Could not build balanced 25-question preview");
  const byT = Object.fromEntries(topicOrder.map((t) => [t, picked.filter((q) => q.topicId === t)]));
  const interleaved = [];
  for (let r = 0; interleaved.length < 25; r++) {
    for (const tid of topicOrder) {
      const q = byT[tid][r];
      if (q) interleaved.push(q);
    }
  }
  return interleaved;
}

const selected = selectBalanced();

const preview = selected.map((q, i) => ({
  ...q,
  id: `${slug}-preview-${String(i + 1).padStart(3, "0")}`,
  examSlug: slug,
  difficulty: q.difficulty ?? "medium",
}));

fs.mkdirSync(path.dirname(previewOut), { recursive: true });
fs.writeFileSync(previewOut, `${JSON.stringify(preview, null, 2)}\n`);

const pinIds = [];
for (const tid of topicOrder) {
  const pick = selected.find((q) => q.topicId === tid);
  if (pick) pinIds.push(pick.id);
}
while (pinIds.length < 5) {
  const extra = selected.find((q) => !pinIds.includes(q.id));
  if (!extra) break;
  pinIds.push(extra.id);
}
fs.writeFileSync(
  "/opt/cursor/artifacts/dubai-rera-sample-pin-ids.json",
  JSON.stringify({ samplePins: pinIds, previewBankIds: selected.map((q) => q.id) }, null, 2),
);

function fmt(q, title) {
  const lines = [`## ${title}`, "", `**ID:** \`${q.id}\` · **Topic:** \`${q.topicId}\``, "", q.prompt, ""];
  for (const o of q.options) {
    const mark = o.id === q.correctOptionId ? " ✓" : "";
    lines.push(`- **${o.id})** ${o.text}${mark}`);
  }
  lines.push("", `**Explanation:** ${q.explanation}`, "");
  const notes = q.distractorExplanations ?? {};
  for (const o of q.options) {
    if (o.id === q.correctOptionId) continue;
    lines.push(`- *Why not ${o.id}:* ${notes[o.id] ?? "—"}`);
  }
  lines.push("", "---", "");
  return lines.join("\n");
}

const md = [
  "# Dubai RERA broker — guest-visible practice questions",
  "",
  `Generated ${new Date().toISOString().slice(0, 10)}. Bank size after quality curation: **${bank.length}** items.`,
  "",
  "## Free fixed 25 (curated preview)",
  "",
  "Same set on every free diagnostic attempt (`hasCuratedPreview`).",
  "",
  ...preview.flatMap((q, i) => fmt(q, `Free preview ${i + 1} — ${q.id}`)),
  "## Landing sample pins (5)",
  "",
  ...selected.slice(0, 5).map((q, i) => fmt(q, `Landing sample ${i + 1}`)),
].join("\n");

fs.mkdirSync(path.dirname(mdOut), { recursive: true });
fs.writeFileSync(mdOut, md);

console.log("Preview", preview.length, "→", previewOut);
console.log("Pins", pinIds.join(", "));
console.log("Markdown", mdOut);
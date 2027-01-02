#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const preview = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/mock-exams/free-preview/dubai-rera-broker-readiness-check.json"), "utf8"),
);
const bank = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/mock-exams/dubai-rera-broker-readiness-check.json"), "utf8"),
);
const mdOut = "/opt/cursor/artifacts/dubai-rera-guest-visible-questions.md";

function fmt(q, title) {
  const lines = [`## ${title}`, "", `**ID:** \`${q.id}\` · **Topic:** \`${q.topicId}\``, "", q.prompt, ""];
  for (const o of q.options) {
    lines.push(`- **${o.id})** ${o.text}${o.id === q.correctOptionId ? " ✓" : ""}`);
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

const pinMatch = fs
  .readFileSync(path.join(root, "src/lib/mock-exams/sample-pins.ts"), "utf8")
  .match(/"dubai-rera-broker-readiness-check": \[([\s\S]*?)\]/);
const pinIds = pinMatch
  ? [...pinMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1])
  : [];
const byId = new Map(bank.map((q) => [q.id, q]));
const pinQuestions = pinIds.map((id) => byId.get(id)).filter(Boolean);

const md = [
  "# Dubai RERA broker — guest-visible practice questions",
  "",
  `Generated ${new Date().toISOString().slice(0, 10)}. Curated bank size: **${bank.length}** unique items.`,
  "",
  "## Free fixed 25 (curated preview)",
  "",
  preview.flatMap((q, i) => fmt(q, `Free preview ${i + 1}`)),
  "## Landing sample pins (5)",
  "",
  pinQuestions.flatMap((q, i) => fmt(q, `Landing sample ${i + 1}`)),
].join("\n");

fs.mkdirSync(path.dirname(mdOut), { recursive: true });
fs.writeFileSync(mdOut, md);
console.log("Wrote", mdOut);
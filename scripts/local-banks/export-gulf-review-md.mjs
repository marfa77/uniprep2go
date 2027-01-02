import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const slugs = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
];

mkdirSync("/opt/cursor/artifacts", { recursive: true });

for (const slug of slugs) {
  const bank = JSON.parse(readFileSync(`src/data/mock-exams/${slug}.json`, "utf8"));
  const lines = [`# ${slug} — question review (${bank.length} items)\n`];
  for (const [i, item] of bank.entries()) {
    const key = item.options.find((o) => o.id === item.correctOptionId);
    lines.push(`## ${i + 1}. ${item.id}`);
    lines.push(`**Topic:** ${item.topicId} · **Difficulty:** ${item.difficulty}\n`);
    lines.push(`**Stem:** ${item.prompt}\n`);
    for (const opt of item.options) {
      const mark = opt.id === item.correctOptionId ? " ✓" : "";
      lines.push(`- (${opt.id}) ${opt.text}${mark}`);
    }
    lines.push(`\n**Correct answer:** (${item.correctOptionId}) ${key?.text ?? ""}\n`);
    lines.push(`**Explanation:** ${item.explanation}\n`);
    lines.push("**Distractor notes:**");
    for (const [id, note] of Object.entries(item.distractorExplanations ?? {})) {
      lines.push(`- (${id}) ${note}`);
    }
    lines.push(`\n**Source:** ${item.sourceNote}\n`);
  }
  const out = `/opt/cursor/artifacts/gulf-${slug}-questions.md`;
  writeFileSync(out, lines.join("\n"));
  console.log("wrote", out);
}
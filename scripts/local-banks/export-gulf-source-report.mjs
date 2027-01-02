import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SLUGS = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
];

const root = join(process.cwd(), "src/data/mock-exams");
const lines = ["# Gulf round-2 source report", ""];
let n = 0;
for (const slug of SLUGS) {
  const bank = JSON.parse(readFileSync(join(root, `${slug}.json`), "utf8"));
  lines.push(`## ${slug}`, "");
  for (const q of bank) {
    n += 1;
    const key = q.options?.find((o) => o.id === q.correctOptionId)?.text ?? "";
    lines.push(
      `### ${n}. ${q.id}`,
      "",
      `**Stem:** ${q.prompt}`,
      "",
      `**Key (${q.correctOptionId}):** ${key}`,
      "",
      `**sourceNote:** ${q.sourceNote ?? ""}`,
      "",
      `**sourceUrl:** ${q.sourceUrl ?? "(missing)"}`,
      "",
      `**sourceQuote:** ${q.sourceQuote ?? "(missing)"}`,
      "",
    );
  }
}
mkdirSync(join(process.cwd(), "tmp"), { recursive: true });
const out = join(process.cwd(), "tmp/gulf-round2-source-report.md");
writeFileSync(out, lines.join("\n"), "utf8");
console.log(`Wrote ${out} (${n} items)`);
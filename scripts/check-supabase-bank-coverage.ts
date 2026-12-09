/**
 * List every live mock slug and whether a ready, runnable Supabase ops bank exists.
 * Usage: npm run check:supabase-bank-coverage
 * Requires PREP2GO_SUPABASE_URL + PREP2GO_SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_* aliases).
 */
import { getAllMockExams } from "../src/lib/mock-exams/configs";
import { loadLiveQuestionBank, type LiveQuestionBankResult } from "../src/lib/mock-exams/question-bank-ops";

import { readFileSync } from "node:fs";

function loadDotEnvLocal() {
  try {
    for (const line of readFileSync(".env.local", "utf8").split("\n")) {
      const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
      }
    }
  } catch {
    // optional
  }
}

function row(slug: string, result: LiveQuestionBankResult) {
  if (result.ok) {
    return { slug, status: "ready", count: result.questions.length };
  }
  return { slug, status: result.reason, detail: result.detail ?? "" };
}

async function main() {
  loadDotEnvLocal();
  const hasCreds = Boolean(
    (process.env.PREP2GO_SUPABASE_URL || process.env.SUPABASE_URL) &&
      (process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY),
  );
  if (!hasCreds) {
    console.error(
      "Missing Supabase credentials. Set PREP2GO_SUPABASE_URL and PREP2GO_SUPABASE_SERVICE_ROLE_KEY.",
    );
    process.exit(1);
  }

  const exams = getAllMockExams().filter((exam) => exam.status !== "coming_soon");
  const rows: ReturnType<typeof row>[] = [];
  for (const exam of exams) {
    rows.push(row(exam.slug, await loadLiveQuestionBank(exam.slug)));
  }

  const ready = rows.filter((r) => r.status === "ready");
  const notReady = rows.filter((r) => r.status !== "ready");

  console.log(`Mock SKUs checked: ${rows.length}`);
  console.log(`Ready in Supabase (runnable): ${ready.length}`);
  console.log(`Would be unavailable at runtime: ${notReady.length}`);
  console.log("");
  console.log("--- ready ---");
  for (const r of ready.sort((a, b) => a.slug.localeCompare(b.slug))) {
    console.log(`${r.slug}\t${"count" in r ? r.count : ""}`);
  }
  console.log("");
  console.log("--- not ready ---");
  for (const r of notReady.sort((a, b) => a.slug.localeCompare(b.slug))) {
    console.log(`${r.slug}\t${r.status}${r.detail ? `\t${r.detail}` : ""}`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
#!/usr/bin/env node
/** Regenerate docs/CONTENT_SOURCES.md from `listLiveGitMockBankRefs()`. */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { listLiveGitMockBankRefs } from "../src/lib/mock-exams/live-mock-bank-git-fallback.ts";
import { PLACEHOLDER_OPTION_DEBT_BY_SLUG } from "../src/lib/mock-exams/placeholder-option-debt.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const refs = listLiveGitMockBankRefs();
const lines = refs.map((r) => {
  const debt = PLACEHOLDER_OPTION_DEBT_BY_SLUG[r.slug];
  const note = debt ? `placeholder debt: ${debt} Q (rewrite pending)` : "";
  return `| ${r.slug} | ${r.gitPath} | Prep2Go ops → git fallback | ${r.questionCount} | ${note} |`;
});

const header = `# Mock exam content sources (UniPrep2Go)

This document maps **live** timed mocks on https://uniprep2go.study to the data the app actually serves. **Do not edit** \`src/data/_legacy/\` JSON or orphan \`*-preview.json\` seeds for production audits.

## Runtime (production)

| Step | Source | Code |
|------|--------|------|
| 1 Primary | Prep2Go Supabase — \`ops_get_live_mock_bank\` when \`mock_banks.review_status = ready\` | \`src/lib/mock-exams/question-bank-ops.ts\` → \`getLiveQuestionBank()\` |
| 2 Fallback | Git JSON bundled in the Next.js app | \`getQuestionBank(slug)\` in \`src/lib/mock-exams/question-bank.ts\` |
| 3 Session API | Same bank as above | \`POST /api/mock-exams/{slug}/session/questions\` via \`loadMockSessionBank()\` |

Free diagnostic (25Q) and full mock use **one bank**; session size comes from \`freeDiagnosticConfig\` / mock config.

**France Examen civique:** slug \`naturalisation-francaise-readiness-check\` (\`FR_EXAMEN_CIVIQUE_MOCK_SLUG\`).

**Ops ↔ git sync:** \`python3 scripts/ops-mock-banks/export-ready-to-git.py --write [slug]\` when ops is newer than git.

## Git import map

| Import module | Slugs |
|---------------|-------|
| \`question-bank.ts\` | Finance, building, insurance, SIE remap, etc. |
| \`citizenship-banks.ts\` | Civic / naturalization readiness checks (incl. FR) |
| \`wave3-banks.ts\` / \`wave4-banks.ts\` | Wave niche mocks |

Special remap: \`sie-quick-diagnostic\` → \`src/data/mock-exams/sie-full-mock.json\`.

## NOT LIVE (legacy)

| Location | Contents |
|----------|----------|
| \`src/data/_legacy/mock-exams/\` | \`*-preview.json\` seeds, duplicate \`sie-quick-diagnostic.json\` |
| \`scripts/local-banks/*.json\` | Authoring batches for \`merge-local-mock-questions.mjs\` only |

## Placeholder-option CI

\`npm run check:live-mock-placeholders\` scans live git fallback banks. Known civic filler debt: \`src/lib/mock-exams/placeholder-option-debt.ts\`.

## Live mocks — git fallback file per slug

| Mock slug | Git JSON (fallback) | Production load order | Questions | Notes |
|-----------|---------------------|----------------------|-----------|-------|
`;

const md = `${header}${lines.join("\n")}\n\n_Row count: ${refs.length}. Regenerate: \`node scripts/generate-content-sources-md.mjs\`._\n`;
writeFileSync(join(root, "docs/CONTENT_SOURCES.md"), md);
console.log(`Wrote docs/CONTENT_SOURCES.md (${refs.length} mocks)`);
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
  return `| ${r.slug} | ${r.gitPath} | Supabase ops only (git archive) | ${r.questionCount} | ${note} |`;
});

const header = `# Mock exam content sources (UniPrep2Go)

This document maps **live** timed mocks on https://uniprep2go.study to ops banks and the matching **git archive** JSON used for export/CI. **Do not edit** \`src/data/_legacy/\` JSON or orphan \`*-preview.json\` seeds for production audits.

## Runtime (production)

| Source | Path | Runtime |
|--------|------|---------|
| **Supabase ops** (\`ops.mock_banks\`, RPC \`ops_get_live_mock_bank\`) | Prep2Go project | **Yes** — only source for live mocks, cards API, samples, and grading |
| **Git JSON archive** | \`src/data/mock-exams/<slug>.json\` | **No** — seed / export / CI bank-quality scripts only |

Do not import \`src/data/mock-exams/*.json\` or \`src/lib/mock-exams/question-bank.ts\` from client components. The git loader is \`server-only\` and is **not** a fallback when Supabase is empty or not \`review_status = ready\`.

| Code | Role |
|------|------|
| \`getLiveQuestionBank()\` in \`question-bank-ops.ts\` | Loads ready ops banks |
| \`loadMockSessionBank()\` | Session API — Supabase only |
| \`getQuestionBank(slug)\` in \`question-bank.ts\` | Git archive for scripts/tests only |

Free diagnostic (25Q) and full mock use **one ops bank**; session size comes from \`freeDiagnosticConfig\` / mock config.

**France Examen civique:** slug \`naturalisation-francaise-readiness-check\` (\`FR_EXAMEN_CIVIQUE_MOCK_SLUG\`).

**Ops ↔ git sync:** \`python3 scripts/ops-mock-banks/export-ready-to-git.py --write [slug]\` when ops is newer than git (backup/QA; does not drive production).

### Coverage check

\`\`\`bash
npm run check:supabase-bank-coverage
\`\`\`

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

\`npm run check:live-mock-placeholders\` scans **git archive** banks for unexpected civic filler text. Known debt: \`src/lib/mock-exams/placeholder-option-debt.ts\`.

## Live mocks — git archive file per slug

| Mock slug | Git JSON (archive) | Production | Questions | Notes |
|-----------|-------------------|------------|-----------|-------|
`;

const md = `${header}${lines.join("\n")}\n\n_Row count: ${refs.length}. Regenerate: \`node scripts/generate-content-sources-md.mjs\`._\n`;
writeFileSync(join(root, "docs/CONTENT_SOURCES.md"), md);
console.log(`Wrote docs/CONTENT_SOURCES.md (${refs.length} mocks)`);
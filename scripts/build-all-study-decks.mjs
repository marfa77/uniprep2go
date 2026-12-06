#!/usr/bin/env node
/**
 * Build study JSON + manifest for every live exam SKU with a purchasable deck
 * (listExamSkusWithDecks / resolveExamSkuFromDeckSlug).
 *
 *   node scripts/build-all-study-decks.mjs
 *   node scripts/build-all-study-decks.mjs --slugs cfa-level-1-anki-deck
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AUTHORED_STUDY_CSV, resolveAuthoredCsv } from "./study-deck-authored-csv.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
}

const onlySlugs = arg("slugs")?.split(",").map((s) => s.trim()).filter(Boolean);

const waveSpecs = JSON.parse(fs.readFileSync(path.join(root, "src/data/wave-deck-specs.json"), "utf8"));
const buildingSpecs = JSON.parse(
  fs.existsSync(path.join(root, "src/data/building-deck-specs.json"))
    ? fs.readFileSync(path.join(root, "src/data/building-deck-specs.json"), "utf8")
    : "{}",
);
const allSpecs = { ...waveSpecs, ...buildingSpecs };

const studyDir = path.join(root, "src/data/study");
const existingStudy = new Set(
  fs
    .readdirSync(studyDir)
    .filter((f) => f.endsWith(".json") && f !== "manifest.json")
    .map((f) => f.replace(/\.json$/, "")),
);

const targets = JSON.parse(
  execFileSync("npx", ["tsx", "scripts/list-study-deck-targets.ts"], { cwd: root, encoding: "utf8" }),
);
let work = targets;
if (onlySlugs?.length) {
  const allow = new Set(onlySlugs);
  work = targets.filter((t) => allow.has(t.deckSlug));
}

const built = [];
const skipped = [];
const PARTIAL_MIN_RATIO = 0.85;

function runBuild(args) {
  execFileSync(process.execPath, ["scripts/build-study-deck.mjs", ...args], {
    cwd: root,
    stdio: "pipe",
  });
}

function existingCardCount(deckSlug) {
  const jsonPath = path.join(studyDir, `${deckSlug}.json`);
  if (!fs.existsSync(jsonPath)) return 0;
  return JSON.parse(fs.readFileSync(jsonPath, "utf8")).cards?.length ?? 0;
}

function tryAuthoredCsv(target) {
  const authored = resolveAuthoredCsv(target.deckSlug);
  if (!authored) return false;
  const deckTitle = authored.title ?? target.title;
  runBuild([
    "--slug",
    target.deckSlug,
    "--csv",
    authored.files[0],
    "--title",
    deckTitle,
  ]);
  return true;
}

function keepExisting(target, reason) {
  if (!existingStudy.has(target.deckSlug)) return false;
  const jsonPath = path.join(studyDir, `${target.deckSlug}.json`);
  if (!fs.existsSync(jsonPath)) return false;
  built.push(target.deckSlug);
  skipped.push(`${target.deckSlug}: ${reason} (kept committed study JSON)`);
  return true;
}

for (const target of work) {
  const { deckSlug, examSlug, title, targetCardCount, specCardCount, mockBankLength, hasSpec } =
    target;
  const spec = allSpecs[deckSlug];
  const wantCount = specCardCount ?? targetCardCount ?? mockBankLength;

  try {
    if (tryAuthoredCsv(target)) {
      built.push(deckSlug);
      continue;
    }

    if (
      AUTHORED_STUDY_CSV[deckSlug] &&
      existingCardCount(deckSlug) >= Math.floor((targetCardCount ?? 0) * 0.95)
    ) {
      built.push(deckSlug);
      continue;
    }

    if (hasSpec && mockBankLength >= specCardCount) {
      runBuild(["--from-wave", "--slug", deckSlug]);
      built.push(deckSlug);
      continue;
    }

    if (mockBankLength > 0) {
      const exportCount = Math.min(
        mockBankLength,
        specCardCount ?? targetCardCount ?? mockBankLength,
      );
      const ratio = wantCount ? exportCount / wantCount : 1;
      if (!hasSpec && wantCount && exportCount < wantCount * PARTIAL_MIN_RATIO) {
        if (keepExisting(target, `mock bank ${mockBankLength} < ${Math.round(PARTIAL_MIN_RATIO * 100)}% of ${wantCount} deck (authored CSV missing)`)) {
          continue;
        }
        skipped.push(
          `${deckSlug}: mock bank ${mockBankLength} < ${wantCount} sold deck count; Anki Generator CSV not in build env`,
        );
        continue;
      }
      runBuild([
        "--from-mock",
        "--slug",
        deckSlug,
        "--mock-slug",
        examSlug,
        "--title",
        title,
        "--limit",
        String(exportCount),
      ]);
      built.push(deckSlug);
      if (ratio < 1) {
        skipped.push(
          `${deckSlug}: exported ${exportCount}/${wantCount} cards from mock bank only (note in manifest)`,
        );
      }
      continue;
    }

    if (keepExisting(target, "no mock bank")) continue;
    skipped.push(`${deckSlug}: no mock bank and no authored CSV`);
  } catch (e) {
    skipped.push(`${deckSlug}: build failed (${e.message ?? e})`);
  }
}

const manifestDecks = [...new Set(built)]
  .sort()
  .map((slug) => {
    const json = JSON.parse(fs.readFileSync(path.join(studyDir, `${slug}.json`), "utf8"));
    const examSlug =
      work.find((t) => t.deckSlug === slug)?.examSlug ??
      allSpecs[slug]?.mockSlug ??
      slug.replace(/-anki-deck$/, "-readiness-check");
    return {
      slug,
      title: json.title ?? slug,
      cardCount: json.cards?.length ?? 0,
      examSlug,
    };
  });

const manifest = {
  generatedAt: new Date().toISOString(),
  decks: manifestDecks,
};

fs.writeFileSync(path.join(studyDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

const loaderLines = manifestDecks
  .map(
    (d) =>
      `  "${d.slug}": async () =>\n    (await import("@/data/study/${d.slug}.json")).default as StudyDeck,`,
  )
  .join("\n");

const generated = `/**
 * Auto-generated by scripts/build-all-study-decks.mjs — do not edit by hand.
 */
import type { StudyDeck } from "@/lib/study/deck-store";

export const STUDY_DECK_LOADERS: Record<string, () => Promise<StudyDeck>> = {
${loaderLines}
};
`;

fs.writeFileSync(path.join(studyDir, "deck-loaders.generated.ts"), generated);

const reportPath = path.join(studyDir, "build-report.json");
fs.writeFileSync(
  reportPath,
  `${JSON.stringify(
    {
      generatedAt: manifest.generatedAt,
      built: manifestDecks,
      skipped,
      authoredMap: Object.keys(AUTHORED_STUDY_CSV),
    },
    null,
    2,
  )}\n`,
);

console.log(`[build-all-study-decks] manifest: ${manifestDecks.length} decks`);
for (const d of manifestDecks) {
  console.log(`  ${d.slug}: ${d.cardCount} cards`);
}
if (skipped.length) {
  console.log("[build-all-study-decks] notes/skipped:");
  for (const line of skipped) console.log(`  ${line}`);
}
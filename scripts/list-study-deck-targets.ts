/**
 * JSON list of unique exam SKUs with purchasable decks (stdout for build-all-study-decks.mjs).
 */
import fs from "node:fs";
import path from "node:path";
import { listExamSkusWithDecks } from "../src/lib/exam-sku";
import { resolveDeckCardCount } from "../src/lib/deck-card-count";
import { getCatalogDeckBySlug } from "../src/lib/decks";

const root = process.cwd();
const wave = JSON.parse(fs.readFileSync(path.join(root, "src/data/wave-deck-specs.json"), "utf8")) as Record<
  string,
  { mockSlug?: string; cardCount?: number; deckName?: string; shortTitle?: string; topics?: Record<string, string> }
>;
const building = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/building-deck-specs.json"), "utf8"),
) as typeof wave;

const seen = new Set<string>();
const targets = [];

for (const sku of listExamSkusWithDecks()) {
  const deckSlug = sku.deckSlug!;
  if (seen.has(deckSlug)) continue;
  seen.add(deckSlug);

  const spec = wave[deckSlug] ?? building[deckSlug];
  const mockSlug = sku.examSlug;
  const mockPath = path.join(root, `src/data/mock-exams/${mockSlug}.json`);
  const mockBankLength = fs.existsSync(mockPath)
    ? (JSON.parse(fs.readFileSync(mockPath, "utf8")) as unknown[]).length
    : 0;

  const catalog = getCatalogDeckBySlug(deckSlug);
  const title =
    spec?.deckName ??
    spec?.shortTitle ??
    catalog?.title?.replace(/\s*Anki.*/i, "").trim() ??
    deckSlug;

  targets.push({
    deckSlug,
    examSlug: mockSlug,
    title,
    targetCardCount: resolveDeckCardCount(deckSlug),
    specCardCount: typeof spec?.cardCount === "number" ? spec.cardCount : null,
    mockBankLength,
    hasSpec: Boolean(spec),
  });
}

targets.sort((a, b) => a.deckSlug.localeCompare(b.deckSlug));
process.stdout.write(JSON.stringify(targets, null, 0));
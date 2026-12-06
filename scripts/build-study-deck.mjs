#!/usr/bin/env node
/**
 * Export deck content into JSON for the Telegram study Mini App.
 *
 * Authored CSV (Anki Generator):
 *   node scripts/build-study-deck.mjs \
 *     --csv "../Anki Generator/internal_deck_generator/Finance/cfa_level1_complete.csv" \
 *     --slug cfa-level-1-anki-deck --title "CFA Level 1"
 *
 * Wave / building mock bank:
 *   node scripts/build-study-deck.mjs --from-wave --slug belgium-flanders-mo-anki-deck
 *
 * Output: src/data/study/<slug>.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
}

function hasFlag(name) {
  return process.argv.includes(`--${name}`);
}

const fromWave = hasFlag("from-wave");
const fromMock = hasFlag("from-mock");
const slug = arg("slug");
const csvPath = arg("csv");
const title = arg("title");
const mockSlugArg = arg("mock-slug");
const limitArg = arg("limit");

if (!slug) {
  console.error(
    "usage: --slug <deck-slug> with --from-wave | --from-mock | --csv <file> --title <title>",
  );
  process.exit(1);
}

if ([fromWave, fromMock, Boolean(csvPath)].filter(Boolean).length !== 1) {
  console.error("pick exactly one of --from-wave, --from-mock, or --csv");
  process.exit(1);
}

/** RFC 4180 CSV parser (quoted fields, escaped quotes, newlines inside quotes). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim()));
}

const CFA_TOPICS = {
  ETHICS: "Ethics",
  QM: "Quantitative Methods",
  ECON: "Economics",
  FRA: "Financial Statement Analysis",
  CF: "Corporate Issuers",
  EQUITY: "Equity",
  FI: "Fixed Income",
  DERIV: "Derivatives",
  AI: "Alternative Investments",
  PM: "Portfolio Management",
};

function stripHtml(html) {
  return String(html ?? "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function loadSpec(slug) {
  for (const file of ["wave-deck-specs.json", "building-deck-specs.json"]) {
    const p = path.join(root, "src/data", file);
    if (!fs.existsSync(p)) continue;
    const specs = JSON.parse(fs.readFileSync(p, "utf8"));
    if (specs[slug]) return specs[slug];
  }
  return null;
}

function buildFromWave(deckSlug) {
  const spec = loadSpec(deckSlug);
  if (!spec) {
    console.error(`no wave/building spec for ${deckSlug}`);
    process.exit(1);
  }
  const mockSlug = spec.mockSlug;
  const bankPath = path.join(root, `src/data/mock-exams/${mockSlug}.json`);
  if (!fs.existsSync(bankPath)) {
    console.error(`mock bank missing: ${bankPath}`);
    process.exit(1);
  }
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  const cardCount = Number(spec.cardCount);
  const topics = spec.topics ?? {};
  const use = bank.slice(0, cardCount);
  if (use.length < cardCount) {
    console.error(`bank ${use.length} < cardCount ${cardCount}`);
    process.exit(1);
  }
  const cards = [];
  for (const item of use) {
    const prompt = stripHtml(item.prompt);
    if (!prompt) continue;
    const correctId = item.correctOptionId;
    const correct = (item.options ?? []).find((o) => o.id === correctId);
    const back = stripHtml(correct?.text);
    if (!back) continue;
    const topicId = item.topicId ?? "general";
    const topic = topics[topicId] ?? topicId.replace(/-/g, " ");
    const explanation = stripHtml(item.explanation);
    const card = {
      id: String(item.id ?? `${deckSlug}-${cards.length + 1}`),
      topic,
      front: prompt,
      back,
    };
    if (explanation) card.example = explanation;
    cards.push(card);
  }
  return {
    slug: deckSlug,
    title: spec.deckName ?? spec.shortTitle ?? deckSlug,
    cards,
  };
}

function mockItemsToCards(deckSlug, items, topics, deckTitle) {
  const cards = [];
  for (const item of items) {
    const prompt = stripHtml(item.prompt);
    if (!prompt) continue;
    const correctId = item.correctOptionId;
    const correct = (item.options ?? []).find((o) => o.id === correctId);
    const back = stripHtml(correct?.text);
    if (!back) continue;
    const topicId = item.topicId ?? "general";
    const topic = topics[topicId] ?? topicId.replace(/-/g, " ");
    const explanation = stripHtml(item.explanation);
    const card = {
      id: String(item.id ?? `${deckSlug}-${cards.length + 1}`),
      topic,
      front: prompt,
      back,
    };
    if (explanation) card.example = explanation;
    cards.push(card);
  }
  return {
    slug: deckSlug,
    title: deckTitle ?? deckSlug,
    cards,
  };
}

function buildFromMock(deckSlug) {
  const spec = loadSpec(deckSlug);
  const mockSlug = mockSlugArg ?? spec?.mockSlug;
  if (!mockSlug) {
    console.error(`--from-mock needs mock bank (--mock-slug or wave spec)`);
    process.exit(1);
  }
  const bankPath = path.join(root, `src/data/mock-exams/${mockSlug}.json`);
  if (!fs.existsSync(bankPath)) {
    console.error(`mock bank missing: ${bankPath}`);
    process.exit(1);
  }
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  const limit = limitArg ? Number(limitArg) : bank.length;
  if (!Number.isFinite(limit) || limit < 1) {
    console.error(`invalid --limit ${limitArg}`);
    process.exit(1);
  }
  const use = bank.slice(0, Math.min(limit, bank.length));
  const topics = spec?.topics ?? {};
  const deckTitle =
    title ?? spec?.deckName ?? spec?.shortTitle ?? deckSlug.replace(/-anki-deck$/, "");
  return mockItemsToCards(deckSlug, use, topics, deckTitle);
}

function buildFromCsv(deckSlug, csvFile, deckTitle) {
  if (!csvFile || !deckTitle) {
    console.error("CSV mode needs --csv and --title");
    process.exit(1);
  }
  const [header, ...body] = parseCsv(fs.readFileSync(path.resolve(csvFile), "utf8"));
  const col = (name) => header.findIndex((h) => h.trim().toLowerCase().startsWith(name));
  const idx = {
    section: col("section"),
    front: col("front"),
    back: col("back"),
    formula: col("formula"),
    example: col("example"),
    mistake: col("common mistake"),
    guid: col("note guid"),
  };
  if (idx.front < 0 || idx.back < 0) {
    console.error("CSV needs Front and Back columns");
    process.exit(1);
  }
  const clean = (v) => (v ?? "").trim();
  const seen = new Set();
  const cards = body
    .map((r, n) => {
      const section = clean(r[idx.section]);
      const prefix = section.split(" - ")[0].trim().toUpperCase();
      let id = clean(r[idx.guid]) || `${deckSlug}-${n + 1}`;
      if (seen.has(id)) id = `${id}-${n + 1}`;
      seen.add(id);
      const card = {
        id,
        topic: CFA_TOPICS[prefix] ?? (section || "General"),
        front: clean(r[idx.front]),
        back: clean(r[idx.back]),
      };
      const formula = clean(r[idx.formula]);
      const example = clean(r[idx.example]);
      const mistake = clean(r[idx.mistake]);
      if (formula) card.formula = formula.replace(/^\$\$|\$\$$/g, "").trim();
      if (example) card.example = example;
      if (mistake) card.mistake = mistake;
      return card;
    })
    .filter((c) => c.front && c.back);
  return { slug: deckSlug, title: deckTitle, cards };
}

const deck = fromWave
  ? buildFromWave(slug)
  : fromMock
    ? buildFromMock(slug)
    : buildFromCsv(slug, csvPath, title);

const outDir = path.join(root, "src/data/study");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, `${slug}.json`);
fs.writeFileSync(out, JSON.stringify(deck, null, 0) + "\n");
console.log(`[build-study-deck] ${deck.cards.length} cards → ${path.relative(root, out)}`);
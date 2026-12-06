#!/usr/bin/env node
/**
 * Export an Anki Generator source CSV into the JSON the Telegram study Mini App serves.
 *
 *   node scripts/build-study-deck.mjs \
 *     --csv "../Anki Generator/internal_deck_generator/Finance/cfa_level1_complete.csv" \
 *     --slug cfa-level-1-anki-deck --title "CFA Level 1"
 *
 * Output: src/data/study/<slug>.json (server-only; never import it from a client component).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
}

const csvPath = arg("csv");
const slug = arg("slug");
const title = arg("title");
if (!csvPath || !slug || !title) {
  console.error("usage: --csv <file> --slug <deck-slug> --title <title>");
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

const TOPICS = {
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

const [header, ...body] = parseCsv(fs.readFileSync(path.resolve(csvPath), "utf8"));
const col = (name) => header.findIndex((h) => h.trim().toLowerCase().startsWith(name));
const idx = {
  section: col("section"),
  term: col("term"),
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
const cards = body.map((r, n) => {
  const section = clean(r[idx.section]);
  const prefix = section.split(" - ")[0].trim().toUpperCase();
  let id = clean(r[idx.guid]) || `${slug}-${n + 1}`;
  if (seen.has(id)) id = `${id}-${n + 1}`;
  seen.add(id);
  const card = {
    id,
    topic: TOPICS[prefix] ?? (section || "General"),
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
}).filter((c) => c.front && c.back);

const outDir = path.join(root, "src/data/study");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, `${slug}.json`);
fs.writeFileSync(out, JSON.stringify({ slug, title, cards }, null, 0) + "\n");
console.log(`[build-study-deck] ${cards.length} cards → ${path.relative(root, out)}`);

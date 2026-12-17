/**
 * One-shot generator for src/data/civic-locale-exam-facts-overrides.json
 * Run: node scripts/generate-civic-locale-exam-facts-overrides.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

// Load compiled would need build — use dynamic import of ts via tsx only
async function main() {
  const { getExamFactsProfileForDeck } = await import(
    path.join(root, "src/lib/exam-facts.ts")
  );
  const deckByKey = {
    "czech-citizenship": "czech-citizenship-anki-deck",
    "belgium-flanders-mo": "belgium-flanders-mo-anki-deck",
    "leben-in-deutschland": "leben-in-deutschland-anki-deck",
    "luxembourg-vivre-ensemble": "luxembourg-vivre-ensemble-anki-deck",
    "finland-kansalaisuuskoe": "finland-kansalaisuuskoe-anki-deck",
    "polish-citizenship": "polish-citizenship-anki-deck",
    "portugal-nacionalidade": "portugal-nacionalidade-anki-deck",
    "naturalisation-francaise": "naturalisation-francaise-anki-deck",
    "ccse-espana": "ccse-espana-anki-deck",
    "belgium-wallonie-citoyennete": "belgium-wallonie-citoyennete-anki-deck",
    "naturalisation-suisse": "naturalisation-suisse-anki-deck",
    "swiss-citizenship": "swiss-citizenship-anki-deck",
    "denmark-indfoedsretsproven": "denmark-indfoedsretsproeven-anki-deck",
    "norway-statsborgerproven": "norway-statsborgerproven-anki-deck",
    "sweden-medborgarskapsprov": "sweden-medborgarskapsprov-anki-deck",
    "naturalizzazione-svizzera": "naturalizzazione-svizzera-anki-deck",
  };

  const localeByKey = {
    "czech-citizenship": "cs",
    "belgium-flanders-mo": "nl",
    "leben-in-deutschland": "de",
    "luxembourg-vivre-ensemble": "fr",
    "finland-kansalaisuuskoe": "fi",
    "polish-citizenship": "pl",
    "portugal-nacionalidade": "pt",
    "naturalisation-francaise": "fr",
    "ccse-espana": "es",
    "belgium-wallonie-citoyennete": "fr",
    "naturalisation-suisse": "fr",
    "swiss-citizenship": "de",
    "denmark-indfoedsretsproven": "da",
    "norway-statsborgerproven": "nb",
    "sweden-medborgarskapsprov": "sv",
    "naturalizzazione-svizzera": "it",
  };

  // Translations keyed by examKey — see companion import
  const { TRANSLATIONS } = await import("./civic-locale-exam-facts-translations.mjs");

  const out = {};
  for (const [examKey, locale] of Object.entries(localeByKey)) {
    const deck = deckByKey[examKey];
    const profile = getExamFactsProfileForDeck(deck);
    if (!profile) {
      console.error("missing profile", examKey, deck);
      process.exit(1);
    }
    const tr = TRANSLATIONS[examKey];
    if (!tr) {
      console.error("missing translations", examKey);
      process.exit(1);
    }
    out[examKey] = { [locale]: tr };
  }

  const target = path.join(root, "src/data/civic-locale-exam-facts-overrides.json");
  fs.writeFileSync(target, JSON.stringify(out, null, 2) + "\n");
  console.log("wrote", target);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
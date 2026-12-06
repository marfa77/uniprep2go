/** Authored deck CSV sources under Anki Generator (sibling of uniprep2go). */
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ANKI_ROOT = process.env.ANKI_GENERATOR_ROOT?.trim() || join(dirname(root), "Anki Generator");
const FINANCE = join(ANKI_ROOT, "internal_deck_generator", "Finance");
const INSURANCE = join(ANKI_ROOT, "internal_deck_generator", "Insurance");
const SERVSAFE = join(ANKI_ROOT, "internal_deck_generator", "ServSafe");
const RE = join(ANKI_ROOT, "internal_deck_generator", "Real_Estate");

/** @type {Record<string, { files: string[], title?: string }>} */
export const AUTHORED_STUDY_CSV = {
  "sie-exam-anki-deck": { files: [join(FINANCE, "sie_300_authored.csv")] },
  "series-7-anki-deck": { files: [join(FINANCE, "series7_300_authored.csv")] },
  "series-63-anki-deck": { files: [join(FINANCE, "series63_250_authored.csv")] },
  "frm-part-1-anki-deck": { files: [join(FINANCE, "frm_part1_v2_authored.csv")] },
  "cfa-level-1-anki-deck": {
    files: [join(FINANCE, "cfa_level1_complete.csv")],
    title: "CFA Level 1",
  },
  "cfa-level-2-anki-deck": {
    files: [join(FINANCE, "cfa_level2_complete.csv")],
    title: "CFA Level 2",
  },
  "life-and-health-insurance-exam-anki-deck": {
    files: [join(INSURANCE, "life_health_250_authored.csv")],
  },
  "property-casualty-insurance-exam-anki-deck": {
    files: [join(INSURANCE, "property_casualty_250_authored.csv")],
  },
  "servsafe-manager-anki-deck": { files: [join(SERVSAFE, "servsafe_manager_300_authored.csv")] },
  "ptcb-pharmacy-technician-anki-deck": {
    files: [join(ANKI_ROOT, "internal_deck_generator", "PTCB", "ptcb_pharmacy_tech_300_authored.csv")],
  },
  "california-real-estate-exam-anki-deck": {
    files: [join(RE, "ca_salesperson_400_authored.csv")],
  },
};

export function resolveAuthoredCsv(slug) {
  const entry = AUTHORED_STUDY_CSV[slug];
  if (!entry) return null;
  const existing = entry.files.filter((f) => existsSync(f));
  if (!existing.length) return null;
  return { ...entry, files: existing };
}

export function ankiGeneratorRoot() {
  return ANKI_ROOT;
}
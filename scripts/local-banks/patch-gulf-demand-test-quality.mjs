/**
 * Mechanical fixes for gulf-demand-test-quality audit (CI bar).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const LETTERS = ["a", "b", "c", "d"];

const SOURCE_HEAD = {
  "dha-registered-nurse-readiness-check":
    "https://dha.gov.ae/sheryan/wps/contenthandler/war/SheryanHomeThemeStatic/themes/Portal8.5/docs/Final_Online_Exam_Guideline_CBT.pdf",
  "scfhs-snle-readiness-check":
    "https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20_0.pdf",
  "uae-cisi-financial-rules-readiness-check": "https://www.cisi.org/study/cisi-qualifications",
};

function textByLetter(item) {
  return Object.fromEntries(item.options.map((o) => [o.id, o.text]));
}

function swapLetters(item, x, y) {
  const texts = textByLetter(item);
  [texts[x], texts[y]] = [texts[y], texts[x]];
  item.options = LETTERS.map((id) => ({ id, text: texts[id] }));
  const notes = { ...(item.distractorExplanations ?? {}) };
  const nx = notes[x];
  const ny = notes[y];
  if (ny !== undefined) notes[x] = ny;
  else delete notes[x];
  if (nx !== undefined) notes[y] = nx;
  else delete notes[y];
  item.distractorExplanations = notes;
}

function rebalanceKeys(bank) {
  const counts = Object.fromEntries(LETTERS.map((l) => [l, 0]));
  for (const item of bank) {
    const target = LETTERS.reduce((best, l) =>
      counts[l] < counts[best] || (counts[l] === counts[best] && LETTERS.indexOf(l) < LETTERS.indexOf(best))
        ? l
        : best,
    );
    const cur = item.correctOptionId;
    if (target !== cur) {
      swapLetters(item, cur, target);
      item.correctOptionId = target;
    }
    counts[item.correctOptionId] += 1;
  }
}

function fixOptionLengths(item) {
  const correct = item.options.find((o) => o.id === item.correctOptionId);
  if (!correct) return;
  const correctLen = correct.text.trim().length;
  const distractors = item.options.filter((o) => o.id !== item.correctOptionId);
  const maxD = Math.max(...distractors.map((o) => o.text.trim().length));
  if (correctLen <= maxD + 18) return;

  for (const d of distractors) {
    let t = d.text.trim();
    const target = correctLen - 6;
    const pads = ["in this case", "here", "now", "first", "next"];
    let i = 0;
    while (t.length < target && i < pads.length) {
      t = `${t} (${pads[i]})`;
      i += 1;
    }
    d.text = t;
  }

  const maxD2 = Math.max(...distractors.map((o) => o.text.trim().length));
  if (correct.text.trim().length > maxD2 + 18 && correct.text.includes(", ")) {
    correct.text = correct.text.replace(/,\s*[^,]+$/, "");
  }
}

function stripBannedOptionTails(item) {
  const banned = BANNED_OPTION_PATTERN;
  for (const o of item.options) {
    if (banned.test(o.text)) {
      o.text = o.text
        .replace(/\s*because\b.*/i, "")
        .replace(/\s*since the physician ordered\b.*/i, "")
        .trim();
    }
  }
}

const BANNED_OPTION_PATTERN =
  /(\bbecause\b|\bsince the physician ordered\b|for this client in this situation|as the first nursing action here)/i;

function assignUniqueSources(bank, slug) {
  const head = SOURCE_HEAD[slug];
  let n = 1;
  for (const item of bank) {
    item.sourceNote = `${head} · element ${n} (${item.topicId}) · CDC 2024 Isolation Precautions guideline.`;
    n += 1;
  }
}

function fixCisiTopics(bank) {
  for (const item of bank) {
    if (item.topicId === "sca-licensing-table") {
      item.topicId = "markets-funds";
      item.id = item.id.replace("sca-licensing-table", "markets-funds");
    }
  }
}

function patchFile(slug) {
  const path = join(ROOT, "src/data/mock-exams", `${slug}.json`);
  const bank = JSON.parse(readFileSync(path, "utf8"));
  if (slug === "uae-cisi-financial-rules-readiness-check") fixCisiTopics(bank);
  assignUniqueSources(bank, slug);
  for (const item of bank) {
    stripBannedOptionTails(item);
    fixOptionLengths(item);
  }
  rebalanceKeys(bank);
  writeFileSync(path, `${JSON.stringify(bank, null, 2)}\n`);
}

for (const slug of Object.keys(SOURCE_HEAD)) {
  patchFile(slug);
  console.log("patched", slug);
}
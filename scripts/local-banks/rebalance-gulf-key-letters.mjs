/**
 * Spread correct-answer letters by swapping option text between letter slots.
 */
import { readFileSync, writeFileSync } from "node:fs";

const LETTERS = ["a", "b", "c", "d"];

function textByLetter(item) {
  return Object.fromEntries(item.options.map((o) => [o.id, o.text]));
}

function swapLetters(item, x, y) {
  const texts = textByLetter(item);
  const tx = texts[x];
  texts[x] = texts[y];
  texts[y] = tx;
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

function rebalanceBank(path) {
  const bank = JSON.parse(readFileSync(path, "utf8"));
  const counts = Object.fromEntries(LETTERS.map((l) => [l, 0]));

  for (const item of bank) {
    const cur = item.correctOptionId;
    const target = LETTERS.reduce((best, l) =>
      counts[l] < counts[best] || (counts[l] === counts[best] && LETTERS.indexOf(l) < LETTERS.indexOf(best))
        ? l
        : best,
    );
    if (target !== cur) {
      swapLetters(item, cur, target);
      item.correctOptionId = target;
    }
    counts[item.correctOptionId] += 1;
  }

  writeFileSync(path, `${JSON.stringify(bank, null, 2)}\n`);
  return counts;
}

for (const slug of [
  "uae-cisi-financial-rules-readiness-check",
  "dha-registered-nurse-readiness-check",
]) {
  const path = `src/data/mock-exams/${slug}.json`;
  const counts = rebalanceBank(path);
  console.log(slug, counts);
}
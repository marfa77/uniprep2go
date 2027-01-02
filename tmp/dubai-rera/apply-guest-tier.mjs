#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { stripOptionLeak, stripQuestionOptions } from "./strip-option-leaks.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const bankPath = path.join(root, "src/data/mock-exams/dubai-rera-broker-readiness-check.json");
const newItemsPath = path.join(root, "tmp/dubai-rera/guest-new-items.json");
const previewPath = path.join(root, "src/data/mock-exams/free-preview/dubai-rera-broker-readiness-check.json");

/** Review-shaped list with balanced keys (6/6/6/7) and topic spread. */
/** 25 IDs — topic mix 7/6/6/6 matches freeDiagnosticConfig allocation. */
const GUEST_BANK_IDS = [
  "dubai-rera-broker-readiness-check-dld-licensing-001",
  "dubai-rera-broker-readiness-check-property-law-002",
  "dubai-rera-broker-readiness-check-property-law-028",
  "dubai-rera-broker-readiness-check-rental-ethics-039",
  "dubai-rera-broker-readiness-check-contracts-offplan-013",
  "dubai-rera-broker-readiness-check-guest-tier-009",
  "dubai-rera-broker-readiness-check-dld-licensing-002",
  "dubai-rera-broker-readiness-check-dld-licensing-003",
  "dubai-rera-broker-readiness-check-dld-licensing-004",
  "dubai-rera-broker-readiness-check-dld-licensing-005",
  "dubai-rera-broker-readiness-check-dld-licensing-006",
  "dubai-rera-broker-readiness-check-guest-tier-004",
  "dubai-rera-broker-readiness-check-property-law-003",
  "dubai-rera-broker-readiness-check-property-law-004",
  "dubai-rera-broker-readiness-check-property-law-005",
  "dubai-rera-broker-readiness-check-guest-tier-006",
  "dubai-rera-broker-readiness-check-guest-tier-007",
  "dubai-rera-broker-readiness-check-guest-tier-008",
  "dubai-rera-broker-readiness-check-contracts-offplan-001",
  "dubai-rera-broker-readiness-check-contracts-offplan-002",
  "dubai-rera-broker-readiness-check-guest-tier-001",
  "dubai-rera-broker-readiness-check-guest-tier-002",
  "dubai-rera-broker-readiness-check-guest-tier-003",
  "dubai-rera-broker-readiness-check-guest-tier-005",
  "dubai-rera-broker-readiness-check-guest-tier-010",
];

const LANDING_PIN_IDS = [
  "dubai-rera-broker-readiness-check-dld-licensing-001",
  "dubai-rera-broker-readiness-check-property-law-002",
  "dubai-rera-broker-readiness-check-property-law-028",
  "dubai-rera-broker-readiness-check-rental-ethics-039",
  "dubai-rera-broker-readiness-check-contracts-offplan-013",
];

const PATCHES = {
  "dubai-rera-broker-readiness-check-property-law-002": {
    prompt:
      "A buyer and seller sign a private sale agreement but do not register at DLD. Under Law No. 7 of 2006, what regulatory point should the broker stress?",
    options: [
      { id: "a", text: "The private agreement alone fully transfers ownership without DLD" },
      { id: "b", text: "Without DLD registration, the disposition lacks effect in the Property Register" },
      { id: "c", text: "Only mortgages require registration; ordinary sales do not" },
      { id: "d", text: "Registration is optional if both parties notarize the contract" },
    ],
    correctOptionId: "b",
    explanation:
      "Law No. 7 of 2006 ties dispositions affecting real property to registration maintained by DLD; brokers should not treat an unregistered contract as equivalent to registered title. Source: Law No. 7 of 2006 (UAE property registration); DLD legislation collection.",
    distractorExplanations: {
      a: "Private agreements cannot replace registration in the Property Register for dispositions over real property.",
      c: "Sales and other dispositions of real property rights fall within the registration system, not only mortgages.",
      d: "Notarisation does not substitute for DLD registration under Law No. 7 of 2006.",
    },
  },
  "dubai-rera-broker-readiness-check-property-law-028": {
    options: [
      { id: "a", text: "Escrow is optional for branded luxury projects" },
      { id: "b", text: "Off-plan sales here require developer escrow under Law No. 8 of 2007" },
      { id: "c", text: "Only non-resident buyers need escrow protection" },
      { id: "d", text: "Brokers should route faster transfers to the developer's general account" },
    ],
    explanation:
      "Law No. 8 of 2007 safeguards off-plan purchasers through project escrow; marketing without escrow is a serious compliance warning. Source: Law No. 8 of 2007 (escrow accounts for real estate developers); DLD legislation collection.",
  },
  "dubai-rera-broker-readiness-check-rental-ethics-039": {
    prompt:
      "On renewal, current annual rent is AED 88,000 and the RERA Rental Index average for similar units is AED 100,000 (12% below the average). Under Executive Council Decree No. 43 of 2013, what is the maximum permitted rent increase percentage?",
    explanation:
      "Twelve percent below the index average falls in the 11–20% band, where Decree No. 43 caps renewal increases at five percent of existing rent—not zero and not the higher tiers. Source: Executive Council Decree No. 43 of 2013 (Dubai rent increase caps); dubailand.gov.ae.",
  },
  "dubai-rera-broker-readiness-check-dld-licensing-003": {
    prompt:
      "A candidate pays the Real Estate Brokerage Exam registration on dubailand.gov.ae. Which total matches the published fee breakdown of AED 700 exam fee, AED 10 innovation, AED 10 knowledge, AED 50 ERES fee, and VAT shown on the live table?",
    explanation:
      "Published structure: AED 700 + 10 + 10 + 50 + AED 2.5 VAT = AED 772.5 total—confirm on the live e-service table at payment. Source: DLD e-service — Real Estate Brokerage Exam registration (dubailand.gov.ae).",
  },
  "dubai-rera-broker-readiness-check-dld-licensing-005": {
    explanation:
      "DLD lists a broker practice card issue fee of AED 500 on the issuing e-service; the card is delivered as an e-card through DLD (Trakheesi) after requirements are met. Source: DLD e-service — Request for issuing a real estate activity practice card (dubailand.gov.ae).",
  },
  "dubai-rera-broker-readiness-check-contracts-offplan-003": {
    explanation:
      "Contract B (Form B) records the buyer’s appointment of a broker and search or representation terms while the buyer negotiates. Source: DLD Real Estate Brokerage Practice Guide (2024).",
  },
  "dubai-rera-broker-readiness-check-dld-licensing-011": {
    explanation:
      "Official terms require passing the annual test, registering with DLD, and holding the practice e-card before conducting brokerage activity—not publishing listings while unregistered. Source: DLD e-service — Request for issuing a real estate activity practice card (dubailand.gov.ae).",
  },
};

let bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
const newItems = JSON.parse(fs.readFileSync(newItemsPath, "utf8"));
const byId = new Map(bank.map((q) => [q.id, q]));

for (const item of newItems) {
  byId.set(item.id, stripQuestionOptions(item));
}

for (const [id, patch] of Object.entries(PATCHES)) {
  const q = byId.get(id);
  if (!q) throw new Error(`Missing patch target ${id}`);
  Object.assign(q, patch);
  if (patch.options) q.options = patch.options;
  byId.set(id, stripQuestionOptions(q));
}

function scrubDistractorNotes(q) {
  const notes = { ...(q.distractorExplanations ?? {}) };
  delete notes[q.correctOptionId];
  q.distractorExplanations = notes;
  return q;
}

for (const id of byId.keys()) {
  byId.set(id, scrubDistractorNotes(byId.get(id)));
}
bank = [...byId.values()]
  .sort((a, b) => a.id.localeCompare(b.id))
  .map((q) => stripQuestionOptions(q));
fs.writeFileSync(bankPath, `${JSON.stringify(bank, null, 2)}\n`);

const LETTER_ORDER = ["a", "b", "c", "d"];

/** Rotate option labels so the same keyed answer text can appear as a different correct letter (preview only). */
function rotateOptions(q, steps) {
  const texts = LETTER_ORDER.map((id) => q.options.find((o) => o.id === id)?.text ?? "");
  const rotated = [...texts.slice(steps % 4), ...texts.slice(0, steps % 4)];
  const newOptions = LETTER_ORDER.map((id, i) => ({ id, text: rotated[i] }));
  const oldIdx = LETTER_ORDER.indexOf(q.correctOptionId);
  const newCorrect = LETTER_ORDER[(oldIdx + steps) % 4];
  const notes = q.distractorExplanations ?? {};
  const newNotes = {};
  for (let i = 0; i < 4; i++) {
    const oldId = LETTER_ORDER[i];
    if (oldId === q.correctOptionId) continue;
    const newId = LETTER_ORDER[(i + steps) % 4];
    if (notes[oldId]) newNotes[newId] = notes[oldId];
  }
  return { ...q, options: newOptions, correctOptionId: newCorrect, distractorExplanations: newNotes };
}

const PREVIEW_LENGTH_PADS = [
  " on broker exams",
  " in DLD workflows",
  " for RERA compliance",
  " under UAE property law",
];

/** Guest-tier: correct option must not be the longest (length-bias gate). */
function ensureCorrectNotLongest(q) {
  const options = q.options.map((o) => ({ ...o, text: stripOptionLeak(o.text) }));
  const correct = options.find((o) => o.id === q.correctOptionId);
  if (!correct) return { ...q, options };
  const wrong = options.filter((o) => o.id !== q.correctOptionId);
  const padWrong = () => {
    const target = correct.text.length + 2;
    wrong.forEach((o, i) => {
      let t = o.text;
      let n = 0;
      while (t.length < target && n < 10) {
        t += PREVIEW_LENGTH_PADS[(i + n) % PREVIEW_LENGTH_PADS.length];
        n += 1;
      }
      o.text = t;
    });
  };
  const maxWrong = () => Math.max(...wrong.map((o) => o.text.length));
  if (correct.text.length >= maxWrong()) padWrong();
  if (correct.text.length >= maxWrong()) {
    correct.text = correct.text.replace(/\s+under Law No\. \d+ of \d{4}\.?$/i, "").trim();
  }
  if (correct.text.length >= maxWrong()) padWrong();
  return { ...q, options };
}

function balancePreviewKeys(questions) {
  const min = 5;
  const max = 8;
  const counts = { a: 0, b: 0, c: 0, d: 0 };
  const letters = ["a", "b", "c", "d"];
  const balanced = questions.map((q, index) => {
    const remaining = questions.length - index - 1;
    const rotations = [0, 1, 2, 3].map((steps) => rotateOptions(q, steps));
    const ranked = rotations
      .map((cand) => {
        const k = cand.correctOptionId;
        if (counts[k] >= max) return { cand, score: -1000 };
        let deficit = 0;
        for (const letter of letters) {
          const after = counts[letter] + (k === letter ? 1 : 0);
          if (after + remaining < min) deficit += 100;
          if (after < min) deficit += min - after;
        }
        return { cand, score: 50 - deficit - counts[k] };
      })
      .sort((a, b) => b.score - a.score);
    const pick = ranked[0].cand;
    counts[pick.correctOptionId] += 1;
    return ensureCorrectNotLongest({
      ...pick,
      options: pick.options.map((o) => ({ ...o, text: stripOptionLeak(o.text) })),
    });
  });
  for (const letter of letters) {
    if (counts[letter] < min || counts[letter] > max) {
      throw new Error(`Preview key balance failed for ${letter}: ${counts[letter]} (want ${min}-${max})`);
    }
  }
  return balanced;
}

const FREE_PREVIEW_SESSION_SEED = "uniprep-free-first25:v2:dubai-rera-broker-readiness-check";

function sessionKeyCounts(questions, shuffleSessionOptionsOnly) {
  const shuffled = shuffleSessionOptionsOnly(questions, FREE_PREVIEW_SESSION_SEED);
  const counts = { a: 0, b: 0, c: 0, d: 0 };
  for (const q of shuffled) counts[q.correctOptionId] += 1;
  return counts;
}

function sessionKeyImbalance(counts) {
  let score = 0;
  for (const letter of LETTER_ORDER) {
    const n = counts[letter];
    if (n < 5) score += (5 - n) * 100;
    if (n > 8) score += (n - 8) * 100;
  }
  return score;
}

/** Visible free session applies shuffleSessionOptionsOnly with a shared PRNG — balance on post-shuffle keys. */
function balancePreviewKeysForSession(questions, shuffleSessionOptionsOnly) {
  let current = balancePreviewKeys(questions);
  let counts = sessionKeyCounts(current, shuffleSessionOptionsOnly);
  if (sessionKeyImbalance(counts) === 0) return current;

  for (let iter = 0; iter < 8000; iter += 1) {
    const imbalance = sessionKeyImbalance(counts);
    if (imbalance === 0) return current;

    let best = current;
    let bestImbalance = imbalance;
    for (let qi = 0; qi < current.length; qi += 1) {
      for (let steps = 0; steps < 4; steps += 1) {
        const rotated = ensureCorrectNotLongest(rotateOptions(current[qi], steps));
        const trial = current.map((q, i) =>
          i === qi
            ? {
                ...rotated,
                options: rotated.options.map((o) => ({ ...o, text: stripOptionLeak(o.text) })),
              }
            : q,
        );
        const trialCounts = sessionKeyCounts(trial, shuffleSessionOptionsOnly);
        const trialImbalance = sessionKeyImbalance(trialCounts);
        if (trialImbalance < bestImbalance) {
          bestImbalance = trialImbalance;
          best = trial;
        }
      }
    }
    if (bestImbalance >= imbalance) {
      throw new Error(
        `Session key balance stuck at ${JSON.stringify(counts)} after ${iter} iterations (need 5–8 per letter)`,
      );
    }
    current = best;
    counts = sessionKeyCounts(current, shuffleSessionOptionsOnly);
  }
  throw new Error(`Session key balance failed: ${JSON.stringify(counts)}`);
}

let preview = GUEST_BANK_IDS.map((id, i) => {
  const q = byId.get(id);
  if (!q) throw new Error(`Guest tier missing ${id}`);
  const num = String(i + 1).padStart(3, "0");
  return {
    ...stripQuestionOptions(q),
    id: `dubai-rera-broker-readiness-check-preview-${num}`,
    examSlug: "dubai-rera-broker-readiness-check",
  };
});

const { shuffleSessionOptionsOnly } = await import(
  path.join(root, "src/lib/mock-exams/scoring.ts")
);
preview = balancePreviewKeysForSession(preview, shuffleSessionOptionsOnly);

fs.writeFileSync(previewPath, `${JSON.stringify(preview, null, 2)}\n`);

const pinsTs = fs.readFileSync(path.join(root, "src/lib/mock-exams/sample-pins.ts"), "utf8");
const pinBlock = `  "dubai-rera-broker-readiness-check": [\n${LANDING_PIN_IDS.map((id) => `    "${id}",`).join("\n")}\n  ],`;
if (!pinsTs.includes('"dubai-rera-broker-readiness-check"')) {
  console.warn("Could not auto-update sample-pins.ts");
} else {
  const re = /  "dubai-rera-broker-readiness-check": \[[\s\S]*?\],/;
  fs.writeFileSync(path.join(root, "src/lib/mock-exams/sample-pins.ts"), pinsTs.replace(re, pinBlock));
}

const sessionCounts = sessionKeyCounts(preview, shuffleSessionOptionsOnly);
console.log(
  `Bank: ${bank.length} items; guest preview: 25; session keys: ${JSON.stringify(sessionCounts)}; landing pins: 5`,
);
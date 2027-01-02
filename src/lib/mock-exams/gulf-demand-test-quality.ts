import type { MockQuestion } from "./types";

/** Demand-test Gulf banks must pass these content rules (owner review bar). */
export const GULF_DEMAND_TEST_MOCK_SLUGS = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
] as const;

const META_STEM =
  /\b(this (mock|practice test|item)|how many questions|syllabus (asks|emphas|states)|the (applicant |exam )?guide (says|states)|what does the guide|according to this guide)\b/i;

const ABSURD_OPTION =
  /\b(vat registration certificate|maritime insurance law|astronaut|store the mixture for reuse|social media alone|100 active client accounts|automatically renews all other)\b/i;

const JUNK_OPTION_SUFFIX = /\((now|here|first|next)\)/i;

const BANNED_OPTION_PATTERN =
  /(\.\.\.|—\s*.+\b(because|since|as|here|not)\b|\bbecause\b|\bsince the physician ordered\b|for this client in this situation|as the first nursing action here|before other less urgent steps|under current regulatory rules)/i;

const VAGUE_SOURCE_TAIL =
  /—\s*(original practice item\.?|ADGM\/FSRA|AML\/CFT|market integrity|markets & trading|licensing & firms|UAE regulators? & legal framework)\s*$/i;

const GENERIC_AUTO_SOURCE =
  /(original practice item aligned to SNLE blueprint|aligned scenario \(original practice item|Part B —|syllabus v4\.2, Section \d+ — aligned|DHA Professional Assessment Manual §4\.1–4\.17)/i;

const SPECIFIC_SOURCE_PATTERN =
  /(element\s+\d+|article\s+\d+|§[\d.]+\s*[\d.-]*|section\s+\d+|publication\s+[\d-]+|rulebook\s+[\d.]+|recommendation\s+\d+|practice bulletin\s+\d+|committee opinion\s+\d+|federal decree|board decision|best practice|bmp\s+\d|ismp|who|cdc|acog|bts|gold|accp|ada|nice|steadi|sbar|mlro|hbig|dka|clabsi|niosh|aha|asa|aap|acr|ashp|dfsa|civil defense|fire safety|module\s+\d|pp\.\s*\d|pages?\s+\d|applicant guide|cb?t guideline|syllabus v4\.2|qualifications-led-licensing|decree-law)/i;

const KEY_LETTERS = ["a", "b", "c", "d"] as const;

/** Correct option may be at most this many chars longer than the longest distractor (owner round 2). */
export const GULF_CORRECT_LONGEST_TOLERANCE_CHARS = 8;

/** At n=25, no more than this many items may have the keyed option as strict longest. */
export const GULF_CORRECT_LONGEST_MAX_COUNT_AT_25 = 8;

const SOURCE_URL_PATTERN = /^https:\/\/.+\..+/i;

function tokenizeStem(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3),
  );
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 1;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter += 1;
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

export type GulfDemandTestViolation = {
  questionId: string;
  code: string;
  detail: string;
};

export function auditGulfDemandTestQuestion(question: MockQuestion): GulfDemandTestViolation[] {
  const out: GulfDemandTestViolation[] = [];
  const stem = String(question.prompt ?? "").trim();

  if (META_STEM.test(stem)) {
    out.push({ questionId: question.id, code: "meta_stem", detail: stem.slice(0, 120) });
  }

  const lengths = question.options.map((o) => o.text.trim().length);
  const maxLen = Math.max(...lengths);
  const minLen = Math.min(...lengths);
  if (maxLen - minLen > 72) {
    out.push({
      questionId: question.id,
      code: "option_length_spread",
      detail: `spread=${maxLen - minLen}`,
    });
  }

  for (const option of question.options) {
    const text = option.text.trim();
    if (BANNED_OPTION_PATTERN.test(text)) {
      out.push({
        questionId: question.id,
        code: "option_rationale_padding",
        detail: `${option.id}: ${text.slice(0, 100)}`,
      });
    }
    if (ABSURD_OPTION.test(text)) {
      out.push({
        questionId: question.id,
        code: "absurd_option",
        detail: `${option.id}: ${text.slice(0, 100)}`,
      });
    }
    if (JUNK_OPTION_SUFFIX.test(text)) {
      out.push({
        questionId: question.id,
        code: "junk_option_suffix",
        detail: `${option.id}: ${text.slice(0, 100)}`,
      });
    }
    if (/^[a-z]/.test(text) && text.length < 8) {
      out.push({ questionId: question.id, code: "thin_option", detail: option.id });
    }
  }

  const sourceUrl = String(question.sourceUrl ?? "").trim();
  const sourceQuote = String(question.sourceQuote ?? "").trim();
  if (!sourceUrl || !SOURCE_URL_PATTERN.test(sourceUrl)) {
    out.push({ questionId: question.id, code: "missing_source_url", detail: sourceUrl || "empty" });
  } else if (/wikipedia\.org|\/wiki\//i.test(sourceUrl)) {
    out.push({ questionId: question.id, code: "banned_source_url", detail: sourceUrl });
  }
  if (!sourceQuote || sourceQuote.length < 20) {
    out.push({
      questionId: question.id,
      code: "missing_source_quote",
      detail: `len=${sourceQuote.length}`,
    });
  }

  const source = String(question.sourceNote ?? "").trim();
  if (!source || source.length < 24) {
    out.push({ questionId: question.id, code: "missing_source", detail: "sourceNote too short" });
  } else if (
    VAGUE_SOURCE_TAIL.test(source) ||
    GENERIC_AUTO_SOURCE.test(source) ||
    !SPECIFIC_SOURCE_PATTERN.test(source)
  ) {
    out.push({
      questionId: question.id,
      code: "vague_source",
      detail: source.slice(0, 140),
    });
  }

  const correct = question.options.find((o) => o.id === question.correctOptionId);
  if (correct) {
    const correctLen = correct.text.trim().length;
    const maxDistractor = Math.max(
      ...question.options
        .filter((o) => o.id !== question.correctOptionId)
        .map((o) => o.text.trim().length),
    );
    if (correctLen > maxDistractor + GULF_CORRECT_LONGEST_TOLERANCE_CHARS) {
      out.push({
        questionId: question.id,
        code: "correct_longest_option",
        detail: `correct=${correctLen}, max_distractor=${maxDistractor}`,
      });
    }
  }

  return out;
}

export function auditGulfCorrectLongestCount(questions: MockQuestion[]): GulfDemandTestViolation[] {
  let count = 0;
  for (const question of questions) {
    const correct = question.options.find((o) => o.id === question.correctOptionId);
    if (!correct) continue;
    const correctLen = correct.text.trim().length;
    const maxDistractor = Math.max(
      ...question.options
        .filter((o) => o.id !== question.correctOptionId)
        .map((o) => o.text.trim().length),
    );
    if (correctLen > maxDistractor + GULF_CORRECT_LONGEST_TOLERANCE_CHARS) count += 1;
  }
  const n = questions.length;
  const maxAllowed =
    n >= 25
      ? GULF_CORRECT_LONGEST_MAX_COUNT_AT_25
      : Math.max(2, Math.ceil(n * (GULF_CORRECT_LONGEST_MAX_COUNT_AT_25 / 25)));
  if (count > maxAllowed) {
    return [
      {
        questionId: "bank",
        code: "too_many_longest_correct",
        detail: `${count}/${n} exceed +${GULF_CORRECT_LONGEST_TOLERANCE_CHARS} chars (max ${maxAllowed})`,
      },
    ];
  }
  return [];
}

export function auditGulfDemandTestKeyDistribution(questions: MockQuestion[]): GulfDemandTestViolation[] {
  const counts = Object.fromEntries(KEY_LETTERS.map((k) => [k, 0])) as Record<string, number>;
  for (const q of questions) {
    if (q.correctOptionId in counts) counts[q.correctOptionId] += 1;
  }
  const n = questions.length;
  const maxAllowed = Math.ceil(n * 0.28);
  const minAllowed = Math.floor(n * 0.12);
  const out: GulfDemandTestViolation[] = [];
  for (const letter of KEY_LETTERS) {
    if (counts[letter] > maxAllowed || counts[letter] < minAllowed) {
      out.push({
        questionId: "bank",
        code: "key_letter_skew",
        detail: `${letter}=${counts[letter]} (allowed ${minAllowed}-${maxAllowed} at n=${n})`,
      });
    }
  }
  return out;
}

export function auditGulfDuplicateSourceNotes(questions: MockQuestion[]): GulfDemandTestViolation[] {
  const bySource = new Map<string, string[]>();
  for (const q of questions) {
    const key = String(q.sourceNote ?? "").trim().toLowerCase();
    if (!key) continue;
    const list = bySource.get(key) ?? [];
    list.push(q.id);
    bySource.set(key, list);
  }
  const out: GulfDemandTestViolation[] = [];
  for (const [source, ids] of bySource) {
    if (ids.length >= 2) {
      out.push({
        questionId: ids[0],
        code: "duplicate_source_note",
        detail: `${ids.length} items share: ${source.slice(0, 100)}`,
      });
    }
  }
  return out;
}

export function auditCrossNursingStemOverlap(
  dha: MockQuestion[],
  snle: MockQuestion[],
): GulfDemandTestViolation[] {
  const out: GulfDemandTestViolation[] = [];
  const snleStems = snle.map((q) => ({ id: q.id, tokens: tokenizeStem(String(q.prompt ?? "")) }));
  for (const q of dha) {
    const tokens = tokenizeStem(String(q.prompt ?? ""));
    for (const other of snleStems) {
      const score = jaccard(tokens, other.tokens);
      if (score >= 0.42) {
        out.push({
          questionId: q.id,
          code: "cross_sku_near_duplicate",
          detail: `jaccard=${score.toFixed(2)} with SNLE ${other.id}`,
        });
      }
    }
  }
  return out;
}

export function auditGulfDemandTestBank(questions: MockQuestion[]): GulfDemandTestViolation[] {
  const out = [
    ...questions.flatMap(auditGulfDemandTestQuestion),
    ...auditGulfDemandTestKeyDistribution(questions),
    ...auditGulfDuplicateSourceNotes(questions),
    ...auditGulfCorrectLongestCount(questions),
  ];
  const stems = questions.map((q) => ({
    id: q.id,
    tokens: tokenizeStem(String(q.prompt ?? "")),
  }));

  for (let i = 0; i < stems.length; i += 1) {
    for (let j = i + 1; j < stems.length; j += 1) {
      const score = jaccard(stems[i].tokens, stems[j].tokens);
      if (score >= 0.55) {
        out.push({
          questionId: stems[i].id,
          code: "near_duplicate_stem",
          detail: `jaccard=${score.toFixed(2)} with ${stems[j].id}`,
        });
      }
    }
  }

  return out;
}
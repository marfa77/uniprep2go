import type { MockQuestion } from "./types";

/** Demand-test Gulf banks must pass these content rules (owner review bar). */
export const GULF_DEMAND_TEST_MOCK_SLUGS = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
] as const;

const CISI_DEMAND_TEST_SLUG = "uae-cisi-financial-rules-readiness-check" as const;

function isCisiDemandTest(question: MockQuestion) {
  return question.examSlug === CISI_DEMAND_TEST_SLUG;
}

const META_STEM =
  /\b(this (mock|practice test|item)|how many questions|syllabus (asks|emphas|states)|the (applicant |exam )?guide (says|states)|what does the guide|according to this guide)\b/i;

const ABSURD_OPTION =
  /\b(astronaut|store the mixture for reuse|social media alone|100 active client accounts|automatically renews all other)\b/i;

/** Option text must not carry rationale tails or exam-meta padding. */
const BANNED_OPTION_PATTERN =
  /(\.\.\.|—\s*.+\b(because|since|as|here|not)\b|\bbecause\b|\bsince the physician ordered\b|for this client in this situation|as the first nursing action here|before other less urgent steps|under current regulatory rules)/i;

/**
 * sourceNote must name a concrete official anchor (section, module, paragraph, table row),
 * not only a topic bucket like "— pharmacology (original practice item)".
 */
const VAGUE_SOURCE_TAIL =
  /—\s*(original practice item\.?|ADGM\/FSRA|AML\/CFT|market integrity|markets & trading|licensing & firms|UAE regulators? & legal framework)\s*$/i;

/** CISI only: reject patch-script buckets and bare "Section N — aligned scenario" notes. */
const CISI_GENERIC_AUTO_SOURCE =
  /(original practice item aligned to SNLE blueprint|aligned scenario \(original practice item|Part B —|syllabus v4\.2, Section \d+ — aligned|DHA Professional Assessment Manual §4\.1)/i;

const CISI_SPECIFIC_SOURCE_PATTERN =
  /(element\s+\d+|§[\d.]+\s*[\d.]*|WHO|CDC|ACOG|BTS|GOLD|ACCP|ISMP|ADA|NICE|FSRA|DFSA|CMA|Federal Decree|Practice Bulletin|STEADI|GBR|applicant guide,\s*(pp?\.|pages?|chapter|module)|\b20\d{2}\b.*(?:guideline|manual|standard)|https:\/\/\S+)/i;

const NURSING_SPECIFIC_SOURCE_PATTERN =
  /(§|section|sec\.|module|part|chapter|ch\.|paragraph|p\.|table|appendix|blueprint|manual|guideline|applicant guide|cb?t guideline|syllabus v4\.2,\s*section|qualifications-led-licensing-regime|https:\/\/(www\.)?(dha|scfhs|cisi|sca)\.)/i;

const KEY_LETTERS = ["a", "b", "c", "d"] as const;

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
    if (/^[a-z]/.test(text) && text.length < 8) {
      out.push({ questionId: question.id, code: "thin_option", detail: option.id });
    }
  }

  const source = String(question.sourceNote ?? "").trim();
  const cisiStrict = isCisiDemandTest(question);
  const specificPattern = cisiStrict
    ? CISI_SPECIFIC_SOURCE_PATTERN
    : NURSING_SPECIFIC_SOURCE_PATTERN;

  if (!source || source.length < 24) {
    out.push({ questionId: question.id, code: "missing_source", detail: "sourceNote too short" });
  } else if (
    VAGUE_SOURCE_TAIL.test(source) ||
    (cisiStrict && CISI_GENERIC_AUTO_SOURCE.test(source)) ||
    !specificPattern.test(source)
  ) {
    out.push({
      questionId: question.id,
      code: "vague_source",
      detail: source.slice(0, 140),
    });
  }

  if (cisiStrict) {
    const correct = question.options.find((o) => o.id === question.correctOptionId);
    if (correct) {
      const correctLen = correct.text.trim().length;
      const distractorLens = question.options
        .filter((o) => o.id !== question.correctOptionId)
        .map((o) => o.text.trim().length);
      const maxDistractor = Math.max(...distractorLens);
      if (correctLen > maxDistractor + 18) {
        out.push({
          questionId: question.id,
          code: "correct_longest_option",
          detail: `correct=${correctLen}, max_distractor=${maxDistractor}`,
        });
      }
    }
  }

  return out;
}

export function auditGulfDemandTestKeyDistribution(questions: MockQuestion[]): GulfDemandTestViolation[] {
  const counts = Object.fromEntries(KEY_LETTERS.map((k) => [k, 0])) as Record<string, number>;
  for (const q of questions) {
    const id = q.correctOptionId;
    if (id in counts) counts[id] += 1;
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

/** Same clinical stem family across DHA + SNLE nursing banks (owner: no shared duplicate topics). */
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
  const cisiStrict = questions.length > 0 && questions.every(isCisiDemandTest);
  const out = [...questions.flatMap(auditGulfDemandTestQuestion)];
  if (cisiStrict) {
    out.push(...auditGulfDemandTestKeyDistribution(questions));
    out.push(...auditGulfDuplicateSourceNotes(questions));
  }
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
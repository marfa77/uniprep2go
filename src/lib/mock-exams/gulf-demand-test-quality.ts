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

const SPECIFIC_SOURCE_PATTERN =
  /(§|section|sec\.|module|part|chapter|ch\.|paragraph|p\.|table|appendix|blueprint|manual|guideline|applicant guide|cb?t guideline|syllabus v4\.2,\s*section|qualifications-led-licensing-regime|https:\/\/(www\.)?(dha|scfhs|cisi|sca)\.)/i;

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
  if (!source || source.length < 24) {
    out.push({ questionId: question.id, code: "missing_source", detail: "sourceNote too short" });
  } else if (VAGUE_SOURCE_TAIL.test(source) || !SPECIFIC_SOURCE_PATTERN.test(source)) {
    out.push({
      questionId: question.id,
      code: "vague_source",
      detail: source.slice(0, 140),
    });
  }

  return out;
}

export function auditGulfDemandTestBank(questions: MockQuestion[]): GulfDemandTestViolation[] {
  const out = questions.flatMap(auditGulfDemandTestQuestion);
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
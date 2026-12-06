/**
 * Civic readiness-check MCQ guards (cross-question distractors, broken thousands, wrong country).
 */

export const CIVIC_MOCK_SLUGS = [
  "leben-in-deutschland-readiness-check",
  "canadian-citizenship-readiness-check",
  "life-in-the-uk-readiness-check",
  "australian-citizenship-readiness-check",
  "ccse-espana-readiness-check",
  "us-citizenship-readiness-check",
  "naturalisation-francaise-readiness-check",
] as const;

export type CivicMcqItem = {
  id: string;
  prompt: string;
  topicId?: string;
  correctOptionId: string;
  options: { id: string; text: string }[];
  officialOptions?: boolean;
};

const CONTENT_WORD = /[a-zàâäáåãæçéèêëíìîïñóòôöõœúùûüýÿßąćęłńóśźż]{4,}/gi;
export const BROKEN_SPACED_NUMBER = /\d{1,3} \d(?!\d)/;

const FORBIDDEN_COUNTRY: Record<string, string[]> = {
  "life-in-the-uk-readiness-check": [
    "australia",
    "australian",
    "canada",
    "canadian",
    "united states",
    "american",
  ],
  "canadian-citizenship-readiness-check": ["australia", "australian"],
  "australian-citizenship-readiness-check": ["canada", "canadian", "united states", "american"],
  "us-citizenship-readiness-check": [
    "australia",
    "australian",
    "canada",
    "canadian",
    "united kingdom",
    "british",
    "england",
  ],
  "naturalisation-francaise-readiness-check": [
    "australia",
    "australian",
    "canada",
    "canadian",
    "united kingdom",
    "british",
    "united states",
    "american",
    "germany",
    "german",
  ],
  "leben-in-deutschland-readiness-check": [
    "australia",
    "australian",
    "united kingdom",
    "british",
    "united states",
    "american",
    "france",
    "français",
  ],
  "ccse-espana-readiness-check": [
    "australia",
    "canadian",
    "united kingdom",
    "british",
    "united states",
    "american",
    "germany",
    "german",
  ],
};

function fold(text: string): string {
  return text.replace(/\s+/g, " ").trim().toLowerCase();
}

function normKey(text: string): string {
  return fold(text)
    .replace(/ß/g, "ss")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function contentWords(text: string): Set<string> {
  const out = new Set<string>();
  for (const m of text.matchAll(CONTENT_WORD)) {
    out.add(m[0].toLowerCase());
  }
  return out;
}

export type CivicGuardViolation = {
  questionId: string;
  kind: "borrowed-distractor" | "duplicate-option" | "broken-number" | "wrong-country";
  detail: string;
};

export function auditCivicMcqBank(slug: string, items: CivicMcqItem[]): CivicGuardViolation[] {
  const violations: CivicGuardViolation[] = [];
  const correctByKey = new Map<string, string>();
  for (const q of items) {
    const correct = q.options.find((o) => o.id === q.correctOptionId)?.text ?? "";
    const key = normKey(correct);
    if (key.length >= 12 && !correctByKey.has(key)) {
      correctByKey.set(key, q.id);
    }
  }

  for (const q of items) {
    const promptWords = contentWords(q.prompt);
    const texts = q.options.map((o) => o.text);
    const folded = texts.map((t) => fold(t));
    if (new Set(folded).size !== folded.length) {
      violations.push({
        questionId: q.id,
        kind: "duplicate-option",
        detail: "duplicate option text in same item",
      });
    }
    for (const o of q.options) {
      if (o.id === q.correctOptionId) continue;
      const key = normKey(o.text);
      const source = key.length >= 12 ? correctByKey.get(key) : undefined;
      const distractorWords = contentWords(o.text);
      let shared = 0;
      for (const w of distractorWords) if (promptWords.has(w)) shared += 1;
      if (source && source !== q.id && shared === 0 && !q.officialOptions) {
        violations.push({
          questionId: q.id,
          kind: "borrowed-distractor",
          detail: `distractor matches correct answer of ${source}`,
        });
      }
      if (BROKEN_SPACED_NUMBER.test(o.text)) {
        violations.push({
          questionId: q.id,
          kind: "broken-number",
          detail: o.text.slice(0, 80),
        });
      }
      const low = o.text.toLowerCase();
      for (const term of FORBIDDEN_COUNTRY[slug] ?? []) {
        if (low.includes(term)) {
          violations.push({
            questionId: q.id,
            kind: "wrong-country",
            detail: `option mentions “${term}”`,
          });
          break;
        }
      }
    }
  }
  return violations;
}
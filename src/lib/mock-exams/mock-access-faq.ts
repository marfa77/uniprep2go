import { formatExamPassListPriceWithTaxHint } from "@/lib/exam-pass-checkout-pricing";
import { mockRunnerUiLocale } from "./runner-ui-locale";
import { FREE_DIAGNOSTIC_QUESTIONS } from "./free-diagnostic";
import { hasCuratedPreview } from "./free-preview";
import { EXAM_PASS_OFFER, EXAM_PASS_PRICE_USD, EXAM_PASS_PRODUCT_NAME, examPassOfferFor } from "./exam-pass-buyer";

function mockAccessTail(examSlug?: string): string {
  const offer = examPassOfferFor(examSlug ? { examSlug } : undefined);
  const priceLabel = examSlug
    ? formatExamPassListPriceWithTaxHint({
        examSlug,
        locale: mockRunnerUiLocale(examSlug),
      })
    : `$${EXAM_PASS_PRICE_USD}`;
  return (
    `includes the first ${FREE_DIAGNOSTIC_QUESTIONS} questions free across all topics (Exam or Learn mode, no signup) with unlimited retakes on that sample; ` +
    `full-length mocks, readiness score, and complete error explanations use one ${priceLabel} ${EXAM_PASS_PRODUCT_NAME} (${offer}).`
  );
}

export const MOCK_ACCESS_FAQ_SUFFIX = `Every UniPrep2Go mock ${mockAccessTail()}`;

/** Names the exam so the disclosure is not one identical sentence across every deck page. */
export function mockAccessSuffixFor(exam?: string, examSlug?: string): string {
  const name = exam?.trim();
  const tail = mockAccessTail(examSlug);
  return name
    ? `Every UniPrep2Go mock, including this ${name} one, ${tail}`
    : examSlug
      ? `Every UniPrep2Go mock ${tail}`
      : MOCK_ACCESS_FAQ_SUFFIX;
}

const FREE_PRACTICE_QUESTION =
  /^(is there|are there|where is|where can i (take|find)|which .+ have|do you have)\b[^?]*\bfree\b([^?]*)\b(practice tests?|mocks?|readiness checks?|diagnostics?)\b/i;

const ALREADY_DISCLOSED =
  /first \d+ questions free across all topics|first \d+ questions|\d+ questions free across all topics|unlimited retakes on that sample|first (UniPrep2Go )?(timed )?(mock|attempt)\b[^.;]{0,80}\bfree|first mock free|free \d+-question diagnostic/i;

function examFromQuestion(match: RegExpMatchArray): string | undefined {
  const name = match[3]
    ?.replace(/\b(online|timed|full|official|an?|the|uniprep2go)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return name && name.length <= 60 ? name : undefined;
}

/** "Is there a free X practice test?" answers must carry the one-free-mock rule. */
export function withMockAccessDisclosure<T extends { question: string; answer: string }>(faqs: T[], slug?: string): T[] {
  return faqs.map((faq) => {
    const match = faq.question.trim().match(FREE_PRACTICE_QUESTION);
    if (!match || ALREADY_DISCLOSED.test(faq.answer)) {
      return faq;
    }
    const answer = faq.answer.trimEnd();
    const joiner = /[.!?)]$/.test(answer) ? " " : ". ";
    const suffix = slug && hasCuratedPreview(slug)
      ? `Free retakes repeat the same ${FREE_DIAGNOSTIC_QUESTIONS} questions across all topics. Exam Pass includes full timed sessions and complete answer explanations.`
      : mockAccessSuffixFor(examFromQuestion(match), slug);
    return { ...faq, answer: `${answer}${joiner}${suffix}` };
  });
}

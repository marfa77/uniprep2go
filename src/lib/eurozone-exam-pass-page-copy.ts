import {
  EUROZONE_EXAM_PASS_EXAM_SLUGS,
  examPassChargesInEuro,
  formatExamPassListPriceWithTaxHint,
} from "@/lib/exam-pass-checkout-pricing";
import { getMockSlugForDeckSlug } from "@/lib/exam-sku";
import {
  EXAM_PASS_CHECKOUT_BUTTON,
  EXAM_PASS_PRICE_USD,
  examPassAccessRuleFor,
  examPassCheckoutButtonFor,
  examPassOfferFor,
} from "@/lib/mock-exams/exam-pass-buyer";
import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";
import { civicMockRunnerUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { examPassCheckoutLabelForLocale } from "@/lib/mock-exams/mock-result-copy";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import type { ExamFactsProfile } from "@/lib/exam-facts";
import { publicSiteCheckoutFooterLine } from "@/lib/public-buy-surfaces";

export function resolveEurozoneExamSlug(input?: {
  examSlug?: string;
  deckSlug?: string;
}): string | null {
  const examSlug =
    input?.examSlug?.trim() ??
    (input?.deckSlug ? getMockSlugForDeckSlug(input.deckSlug) : null);
  if (!examSlug || !EUROZONE_EXAM_PASS_EXAM_SLUGS.has(examSlug)) return null;
  return examSlug;
}

export function eurozonePageChromeLocale(input?: {
  examSlug?: string;
  deckSlug?: string;
}): MockRunnerUiLocale | null {
  const examSlug = resolveEurozoneExamSlug(input);
  if (!examSlug) return null;
  return civicMockRunnerUiLocale(examSlug) ?? mockRunnerUiLocale(examSlug);
}

export function examPassCheckoutButtonLabelForContext(input?: {
  examSlug?: string;
  deckSlug?: string;
}): string {
  const examSlug = resolveEurozoneExamSlug(input);
  if (examSlug && examPassChargesInEuro({ examSlug, deckSlug: input?.deckSlug })) {
    return examPassCheckoutButtonFor({ examSlug });
  }
  return EXAM_PASS_CHECKOUT_BUTTON;
}

export function examPassHeroPriceHeadline(input?: {
  examSlug?: string;
  deckSlug?: string;
}): string {
  const examSlug = resolveEurozoneExamSlug(input);
  if (!examSlug) {
    return `Exam Pass — $${EXAM_PASS_PRICE_USD} · lifetime`;
  }
  const locale = eurozonePageChromeLocale(input) ?? mockRunnerUiLocale(examSlug);
  const price = formatExamPassListPriceWithTaxHint({
    examSlug,
    deckSlug: input?.deckSlug,
    locale,
  });
  return `Exam Pass — ${price} · lifetime`;
}

export function publicSiteCheckoutFooterLineForContext(input?: {
  examSlug?: string;
  deckSlug?: string;
}): string {
  if (examPassChargesInEuro(input)) {
    return "Stripe on uniprep2go.study — Exam Pass per exam (lifetime), billed in EUR (tax-inclusive) where applicable";
  }
  return publicSiteCheckoutFooterLine();
}

function eurozonePriceLabels(examSlug: string, deckSlug?: string) {
  const locale = civicMockRunnerUiLocale(examSlug) ?? mockRunnerUiLocale(examSlug);
  const price = formatExamPassListPriceWithTaxHint({ examSlug, deckSlug, locale });
  const checkout = examPassCheckoutLabelForLocale(locale, examSlug);
  const offer = examPassOfferFor({ examSlug, deckSlug });
  const accessRule = examPassAccessRuleFor({ examSlug });
  return { price, checkout, offer, accessRule, locale };
}

/** Replace hardcoded $25 Exam Pass strings in buyer-visible copy for eurozone SKUs. */
export function scrubEurozoneExamPassUsdLeaks(
  text: string,
  input?: { examSlug?: string; deckSlug?: string },
): string {
  if (!text?.trim()) return text;
  const examSlug = resolveEurozoneExamSlug(input);
  if (!examSlug) return text;

  const { price, checkout, offer, accessRule } = eurozonePriceLabels(examSlug, input?.deckSlug);
  let out = text;

  out = out.replace(/Get Exam Pass — \$25 · lifetime/gi, checkout);
  out = out.replace(/Exam Pass — \$25 · lifetime/gi, `Exam Pass — ${price} · lifetime`);
  out = out.replace(/\$25 Exam Pass ·/gi, `${price} Exam Pass ·`);
  out = out.replace(/\$25 Exam Pass/gi, `${price} Exam Pass`);
  out = out.replace(/Exam Pass \$25 · lifetime/gi, `Exam Pass ${price} · lifetime`);
  out = out.replace(/Exam Pass 25 \$ à vie/gi, `Exam Pass ${civicExamPassListPriceLabel(examSlug, "fr")} à vie`);
  out = out.replace(/Un seul achat 25 \$ à vie/gi, `Un seul achat ${civicExamPassListPriceLabel(examSlug, "fr")} à vie`);
  out = out.replace(/\$25 Exam Pass \(lifetime, this exam\)/gi, offer);
  out = out.replace(/Exam Pass \$25 \(lifetime\)/gi, `Exam Pass ${price} (lifetime)`);
  out = out.replace(/included in the \$25 Exam Pass/gi, `included in the ${price} Exam Pass`);
  out = out.replace(/is included in Exam Pass \$25 lifetime for this exam/gi, `is included in Exam Pass ${price} lifetime for this exam`);
  out = out.replace(/is included in Exam Pass \$25 lifetime/gi, `is included in Exam Pass ${price} lifetime`);
  out = out.replace(/Exam Pass \$25 lifetime for this exam/gi, `Exam Pass ${price} lifetime for this exam`);
  out = out.replace(/Exam Pass \$25 lifetime/gi, `Exam Pass ${price} lifetime`);
  out = out.replace(/retakes · \$25 Exam Pass \(lifetime, this exam\)/gi, `retakes · ${offer}`);
  out = out.replace(/Price and ownership: Exam Pass \$25 \(lifetime\)/gi, `Price and ownership: Exam Pass ${price} (lifetime)`);
  out = out.replace(/one \$25 UniPrep2Go Exam Pass/gi, accessRule.replace(/^Each UniPrep2Go exam has one /i, "one "));
  out = out.replace(/Each UniPrep2Go exam has one \$25 Exam Pass/gi, accessRule.split(".")[0]);
  out = out.replace(/Exam Pass \$25 per exam \(lifetime\)/gi, "Exam Pass per exam (lifetime), EUR where applicable");
  out = out.replace(/Stripe on uniprep2go\.study — Exam Pass \$25 per exam \(lifetime\)\.?/gi, publicSiteCheckoutFooterLineForContext({ examSlug, deckSlug: input?.deckSlug }));

  return out;
}

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

/** After deepScrubBuyerPayload, fix eurozone RSC strings that still say $25. */
export function deepScrubEurozoneExamPassPayload<T>(
  value: T,
  input: { examSlug?: string; deckSlug?: string },
  depth = 0,
): T {
  if (!examPassChargesInEuro(input)) return value;
  if (depth > 24) return value;
  if (typeof value === "string") {
    return scrubEurozoneExamPassUsdLeaks(value, input) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => deepScrubEurozoneExamPassPayload(item, input, depth + 1)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      out[key] = deepScrubEurozoneExamPassPayload(entry, input, depth + 1);
    }
    return out as T;
  }
  return value;
}

/** Strip script tags for HTML leak tests (RSC payloads may still contain $25 in JSON — test both). */
export function scrubEurozoneExamFactsProfile(
  profile: ExamFactsProfile,
  deckSlug: string,
): ExamFactsProfile {
  if (!examPassChargesInEuro({ deckSlug })) return profile;
  const scrub = (text: string) => scrubEurozoneExamPassUsdLeaks(text, { deckSlug });
  return {
    ...profile,
    candidate_qa: profile.candidate_qa?.map((row) => ({
      q: scrub(row.q),
      a: scrub(row.a),
    })),
    high_yield_facts: profile.high_yield_facts?.map(scrub),
    whats_changed: profile.whats_changed?.map(scrub),
    trademark_note: profile.trademark_note ? scrub(profile.trademark_note) : profile.trademark_note,
  };
}

export function stripScriptsFromHtml(html: string): string {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

export function assertNoUsdTwentyFiveLeaks(html: string, label: string): void {
  if (html.includes("$25") || /25\s+\$/.test(html)) {
    throw new Error(`${label}: found $25 or "25 $" in HTML`);
  }
}
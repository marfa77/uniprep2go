/** Premium Gulf chrome — scoped to Dubai RERA broker mock + deck only. */

import { getQuestionBank } from "@/lib/mock-exams/question-bank";

export const DUBAI_RERA_BROKER_MOCK_SLUG = "dubai-rera-broker-readiness-check";
export const DUBAI_RERA_BROKER_DECK_SLUG = "dubai-rera-broker-anki-deck";

/** Live ops bank is not ready yet — serve bundled git JSON in production for this SKU only. */
export const DUBAI_RERA_PRODUCTION_GIT_BANK_FALLBACK = true;

/** Canonical curated bank size (git JSON + Anki export). */
export function dubaiReraCuratedBankItemCount(): number {
  return getQuestionBank(DUBAI_RERA_BROKER_MOCK_SLUG).length;
}

export function dubaiReraCuratedBankItemLabel(): string {
  return String(dubaiReraCuratedBankItemCount());
}

export const DUBAI_CERTIFICATE_DISCLAIMER =
  "Practice completion certificate issued by UniPrep2Go. Not issued, endorsed or accredited by Dubai Land Department, RERA or any UAE authority. Does not qualify the holder to practise as a broker.";

export const DUBAI_CERTIFICATE_EXAM_TITLE =
  "Dubai Real Estate Broker Exam (DLD / RERA) — Practice Programme";

export function isDubaiReraBrokerMockSlug(slug: string): boolean {
  return slug === DUBAI_RERA_BROKER_MOCK_SLUG;
}

export function isDubaiReraBrokerDeckSlug(slug: string): boolean {
  return slug === DUBAI_RERA_BROKER_DECK_SLUG;
}

export function usesDubaiReraBrokerPremiumChrome(slug: string): boolean {
  return isDubaiReraBrokerMockSlug(slug) || isDubaiReraBrokerDeckSlug(slug);
}

/** Tailwind bundles for landing chrome (WCAG AA on navy panels). */
export const dubaiPremium = {
  pageMain: "min-h-screen bg-[#080c12] text-[#f2ebe0]",
  pageMainPractice: "min-h-screen bg-[#0f141c] text-[#f2ebe0]",
  eyebrow: "text-sm tracking-wide text-[#d4bc7a] sm:text-base",
  heading:
    "font-serif text-3xl font-semibold tracking-tight text-balance sm:mt-4 sm:text-5xl bg-gradient-to-r from-[#f0dca8] via-[#d4af6a] to-[#c49a3c] bg-clip-text text-transparent",
  lead: "text-lg leading-8 text-[#e0d6c8]",
  bodyMuted: "text-base leading-7 text-[#c9bfb0]",
  link: "font-medium text-[#e8d49a] underline-offset-4 hover:underline",
  card: "rounded-2xl border border-[#c9a962]/25 bg-[#101820]/95 px-6 py-8 sm:px-10 shadow-[0_24px_80px_rgba(0,0,0,0.45)]",
  cardInset: "mt-10 space-y-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-[#f0dca8] [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-[#e8d49a] [&_p]:text-[#e0d6c8] [&_li]:text-[#e0d6c8] [&_a]:text-[#e8d49a]",
  divider: "h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-[#c9a962]/60 to-transparent",
  priceAccent: "font-serif bg-gradient-to-r from-[#f0dca8] to-[#c49a3c] bg-clip-text text-transparent",
} as const;
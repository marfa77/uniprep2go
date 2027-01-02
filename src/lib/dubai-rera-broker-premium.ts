/** Premium Gulf chrome — scoped to Dubai RERA broker mock + deck only. */

export {
  DUBAI_RERA_BROKER_DECK_SLUG,
  DUBAI_RERA_BROKER_MOCK_SLUG,
  DUBAI_RERA_CURATED_BANK_ITEM_COUNT,
  DUBAI_RERA_PRODUCTION_GIT_BANK_FALLBACK,
  dubaiReraCuratedBankItemLabel,
} from "@/lib/dubai-rera-bank-meta";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";

export const DUBAI_CERTIFICATE_DISCLAIMER =
  "Practice completion certificate issued by UniPrep2Go. Not issued, endorsed or accredited by Dubai Land Department, RERA or any UAE authority. Does not qualify the holder to practise as a broker.";

export const DUBAI_CERTIFICATE_EXAM_TITLE =
  "Dubai Real Estate Broker Exam (DLD / RERA) — Practice Programme";

export function isDubaiReraBrokerMockSlug(slug: string): boolean {
  return slug === "dubai-rera-broker-readiness-check";
}

export function isDubaiReraBrokerDeckSlug(slug: string): boolean {
  return slug === "dubai-rera-broker-anki-deck";
}

export function usesDubaiReraBrokerPremiumChrome(slug: string): boolean {
  return isDubaiReraBrokerMockSlug(slug) || isDubaiReraBrokerDeckSlug(slug);
}

/** Buyer-facing deck hero (not internal SEO headline). */
export const DUBAI_RERA_DECK_HERO_HEADLINE =
  "Dubai Real Estate Broker (DLD / RERA) Exam Prep";

export function dubaiReraDeckHeroLead(bankItems: number, sessionQuestions: number, freePreview: number): string {
  return `Timed practice tests for the DLD broker pathway: free ${freePreview}-question diagnostic, ${sessionQuestions}-question full mocks, and a ${bankItems}-question curated bank. Unofficial UniPrep2Go content — not DLD or RERA exam papers.`;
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
  siteHeader:
    "border-b border-[#c9a962]/20 bg-[#060a10] text-[#f2ebe0] shadow-[0_8px_32px_rgba(0,0,0,0.35)]",
  siteHeaderNavLink:
    "font-medium text-[#e0d6c8] underline-offset-4 hover:text-[#f5edd8] hover:underline whitespace-nowrap px-1 text-[0.8125rem] xl:text-sm",
  siteHeaderLogo: "shrink-0 font-serif text-xl font-normal tracking-tight text-[#f5edd8] xl:text-2xl",
  siteHeaderCtaPurchase:
    "inline-flex min-h-10 shrink-0 items-center justify-center rounded-md border border-[#c9a962]/45 bg-gradient-to-b from-[#c9a962]/25 to-[#8a6d2e]/20 px-3 py-2 text-center text-[0.8125rem] font-semibold leading-tight whitespace-nowrap text-[#f5edd8] shadow-sm transition hover:border-[#d4bc7a]/60 lg:text-sm",
  siteHeaderCtaStatus:
    "inline-flex min-h-10 shrink-0 items-center justify-center rounded-md border border-[#3d6b4a]/50 bg-[#1a2e22]/80 px-3 py-2 text-center text-[0.8125rem] font-semibold leading-tight whitespace-nowrap text-[#d8f0e0] lg:text-sm",
  practiceHeader:
    "border-t-4 border-[#c9a962]/45 border-b border-[#c9a962]/15 bg-[#060a10]",
  runnerShell:
    "mx-auto flex min-h-dvh w-full max-w-2xl flex-col border-t-4 border-[#c9a962]/40 bg-[#0f141c] font-sans text-[#f2ebe0] antialiased",
  runnerChrome:
    "sticky top-0 z-20 border-b border-[#c9a962]/20 bg-[#080c12]/95 px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-sm sm:px-6 sm:py-4",
} as const;

/** Fits mobile header / sticky buy chip without clipping (full button copy stays in hero). */
export function dubaiReraCompactExamPassCheckoutLabel(): string {
  return `Exam Pass — $${EXAM_PASS_PRICE_USD}`;
}
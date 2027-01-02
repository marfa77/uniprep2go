import type { ClientProductAccess } from "@/lib/mock-exams/client-access";

export type DubaiSiteHeaderCta = {
  href: string;
  label: string;
  tone?: "purchase" | "status" | "secondary";
};
import { isDubaiReraBrokerDeckSlug } from "@/lib/dubai-rera-broker-premium";
import { headerDeckCtaLabel } from "@/lib/mock-exams/checkout-cta-labels";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import type { ExamSkuAccessSnapshot } from "@/lib/exam-sku-access";

/** Header badge row — exam-scoped pages never show legacy site-wide Mock Pass. */
export function siteHeaderBadgeLabels(
  access: Pick<
    ClientProductAccess,
    "examPassUnlocked" | "bankPassUnlocked" | "mockPassRemaining" | "mockPassGranted" | "mockPassHasSession"
  >,
  options?: { examSlug?: string | null },
): string[] {
  if (access.examPassUnlocked) return ["Exam Pass · active"];
  if (options?.examSlug) return [];
  if (access.bankPassUnlocked) return ["Bank Pass · active"];
  return [];
}

export function initialSiteHeaderBadgeLabelsFromExamAccess(
  snap: Pick<ExamSkuAccessSnapshot, "examPassActive"> | null | undefined,
): string[] {
  return snap?.examPassActive ? ["Exam Pass · active"] : [];
}

/** Deck / exam money pages: no purchase chip in header when this exam is already unlocked. */
export function siteHeaderCtaForExamAccess(input: {
  snap: Pick<ExamSkuAccessSnapshot, "examPassActive" | "mockUnlocked"> | null | undefined;
  practiceMockHref?: string | null;
  purchase: DubaiSiteHeaderCta;
}): DubaiSiteHeaderCta {
  const practiceHref = input.practiceMockHref ?? input.purchase.href;
  if (input.snap?.examPassActive) {
    return { href: practiceHref, label: "Exam Pass · active", tone: "status" };
  }
  if (input.snap?.mockUnlocked && input.practiceMockHref) {
    return { href: input.practiceMockHref, label: "Free practice test", tone: "secondary" };
  }
  return { ...input.purchase, tone: "purchase" };
}

export function deckPageHeaderPurchaseCta(input: {
  deckSlug: string;
  priceAmount: number;
  pricePending?: boolean;
}): DubaiSiteHeaderCta {
  if (input.pricePending || input.priceAmount <= 0) {
    return { href: "#deck-hero-cta", label: "View this deck", tone: "secondary" };
  }
  const label = isDubaiReraBrokerDeckSlug(input.deckSlug)
    ? `Exam Pass — $${EXAM_PASS_PRICE_USD}`
    : headerDeckCtaLabel(undefined, input.deckSlug);
  return {
    href: "#deck-hero-cta",
    label,
    tone: "purchase",
  };
}
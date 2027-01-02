"use client";

import Link from "next/link";
import type { SiteHeaderCta } from "@/lib/site-header-access";
import { dubaiPremium } from "@/lib/dubai-rera-broker-premium";
import { useExamPassAccessUi } from "@/lib/use-exam-pass-access-ui";
import { btnPrimarySm, btnSecondarySm, cx } from "@/lib/ui-button-classes";

type SiteHeaderPurchaseCtaProps = {
  cta: SiteHeaderCta;
  examSlug?: string | null;
  premiumDark?: boolean;
  /** Server knows Exam Pass is active — skip chip entirely. */
  hidePurchaseCta?: boolean;
  initialExamPassActive?: boolean;
};

export function SiteHeaderPurchaseCta({
  cta,
  examSlug,
  premiumDark = false,
  hidePurchaseCta = false,
  initialExamPassActive = false,
}: SiteHeaderPurchaseCtaProps) {
  const access = useExamPassAccessUi(examSlug ?? undefined, {
    examPassActive: initialExamPassActive,
  });
  const paid = hidePurchaseCta || Boolean(access.examPassActive);
  if (paid) return null;

  return (
    <Link
      className={cx(
        premiumDark
          ? cta.tone === "purchase"
            ? dubaiPremium.siteHeaderCtaPurchase
            : cta.tone === "status"
              ? dubaiPremium.siteHeaderCtaStatus
              : dubaiPremium.siteHeaderNavLink
          : cta.tone === "status"
            ? btnSecondarySm
            : btnPrimarySm,
        premiumDark &&
          cta.tone === "purchase" &&
          "max-w-[11rem] whitespace-normal text-center leading-tight lg:max-w-none lg:whitespace-nowrap",
      )}
      href={cta.href}
    >
      {cta.label}
    </Link>
  );
}
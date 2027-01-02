"use client";

import Link from "next/link";
import type { DubaiSiteHeaderCta } from "@/lib/dubai-rera/site-header-access";
import { dubaiPremium } from "@/lib/dubai-rera-broker-premium";
import { useExamPassAccessUi } from "@/lib/dubai-rera/use-exam-pass-access-ui";
import { btnPrimarySm, btnSecondarySm, cx } from "@/lib/ui-button-classes";

type DubaiReraHeaderPurchaseCtaProps = {
  cta: DubaiSiteHeaderCta;
  examSlug?: string | null;
  hidePurchaseCta?: boolean;
  initialExamPassActive?: boolean;
};

export function DubaiReraHeaderPurchaseCta({
  cta,
  examSlug,
  hidePurchaseCta = false,
  initialExamPassActive = false,
}: DubaiReraHeaderPurchaseCtaProps) {
  const access = useExamPassAccessUi(examSlug ?? undefined, {
    examPassActive: initialExamPassActive,
  });
  const paid = hidePurchaseCta || Boolean(access.examPassActive);
  if (paid) return null;

  return (
    <Link
      className={cx(
        cta.tone === "purchase"
          ? dubaiPremium.siteHeaderCtaPurchase
          : cta.tone === "status"
            ? dubaiPremium.siteHeaderCtaStatus
            : dubaiPremium.siteHeaderNavLink,
        cta.tone === "purchase" &&
          "max-w-[11rem] whitespace-normal text-center leading-tight lg:max-w-none lg:whitespace-nowrap",
      )}
      href={cta.href}
    >
      {cta.label}
    </Link>
  );
}
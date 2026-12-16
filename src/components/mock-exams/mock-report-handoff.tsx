"use client";

import Link from "next/link";
import { TrackedCheckoutLink } from "@/components/funnel-tracked-checkout-link";
import { getMockRepairCheckoutCtaLabel } from "@/lib/mock-exams/mock-repair-cta-label";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { trackMockEvent } from "./mock-analytics";

export type LinkedDeckCheckout = {
  deckSlug: string;
  checkoutUrl: string;
  ctaLabel: string;
};

type MockReportHandoffProps = {
  deckSlug: string;
  deckPageUrl: string;
  deckShortName: string;
  linkedCheckout: LinkedDeckCheckout | null;
  mockSlug: string;
  recommendDeck: boolean;
  retakeHref: string;
  onRetake?: () => void;
  weakTopicLabels?: string[];
  checkoutPrice?: { priceLabel: string; fullPriceLabel?: string };
  uiLocale?: MockRunnerUiLocale;
};

export function MockReportHandoff({
  deckSlug,
  deckPageUrl,
  deckShortName,
  linkedCheckout,
  mockSlug,
  recommendDeck,
  retakeHref,
  onRetake,
  weakTopicLabels = [],
  checkoutPrice,
  uiLocale = "en",
}: MockReportHandoffProps) {
  const copy = getMockResultCopy(uiLocale);
  function trackDeckClick(source: string) {
    trackMockEvent({
      name: "mock_deck_cta_click",
      deckSlug,
      mockSlug,
      source,
      destinationUrl: deckPageUrl,
    });
  }

  const weakLabel =
    weakTopicLabels.length > 0
      ? weakTopicLabels.slice(0, 3).join(", ")
      : null;

  const primaryCheckoutLabel = checkoutPrice
    ? getMockRepairCheckoutCtaLabel({
        weakTopicLabels,
        priceLabel: checkoutPrice.priceLabel,
        maxTopics: 3,
        locale: uiLocale,
      })
    : getMockRepairCheckoutCtaLabel({
        weakTopicLabels,
        existingCtaLabel: linkedCheckout?.ctaLabel,
        maxTopics: 3,
        locale: uiLocale,
      });

  const primaryDeckLabel = weakLabel ? copy.handoffFixWeakDeck : copy.handoffOpenDeck;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {linkedCheckout ? (
        <TrackedCheckoutLink
          className="inline-flex rounded-lg bg-[#1f3a5f] px-5 py-2.5 text-sm font-semibold text-[#fffaf0] transition hover:bg-[#152238]"
          deckSlug={linkedCheckout.deckSlug}
          href={linkedCheckout.checkoutUrl}
          source={`mock_report:${mockSlug}:checkout`}
        >
          {primaryCheckoutLabel}
          {checkoutPrice?.fullPriceLabel ? (
            <s className="ml-2 font-normal text-[#fffaf0]/70">{checkoutPrice.fullPriceLabel}</s>
          ) : null}
        </TrackedCheckoutLink>
      ) : (
        <Link
          className="inline-flex rounded-lg bg-[#18140f] px-5 py-2.5 text-sm font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f]"
          href={deckPageUrl}
          onClick={() => trackDeckClick(`mock_report:${mockSlug}:deck_primary`)}
        >
          {primaryDeckLabel}
        </Link>
      )}
      {linkedCheckout ? (
        <Link
          className="inline-flex rounded-lg border border-[#18140f]/20 px-5 py-2.5 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f]"
          href={deckPageUrl}
          onClick={() => trackDeckClick(`mock_report:${mockSlug}:deck_details`)}
        >
          {weakLabel ? copy.handoffViewWeakTopics : copy.handoffViewDeck}
        </Link>
      ) : null}
      {onRetake ? (
        <button
          className="inline-flex rounded-lg border border-[#18140f]/20 px-5 py-2.5 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f]"
          onClick={onRetake}
          type="button"
        >
          {copy.handoffRetake}
        </button>
      ) : (
        <Link
          className="inline-flex rounded-lg border border-[#18140f]/20 px-5 py-2.5 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f]"
          href={retakeHref}
        >
          {copy.handoffRetake}
        </Link>
      )}
      {recommendDeck ? (
        <p className="w-full text-sm leading-7 text-[#4f493e]">
          {copy.handoffRecommend(weakLabel, deckShortName)}
        </p>
      ) : null}
    </div>
  );
}

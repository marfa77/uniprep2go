"use client";

import Link from "next/link";
import { TrackedCheckoutLink } from "@/components/funnel-tracked-checkout-link";
import { getMockRepairCheckoutCtaLabel } from "@/lib/mock-exams/mock-repair-cta-label";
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
}: MockReportHandoffProps) {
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
      })
    : getMockRepairCheckoutCtaLabel({
        weakTopicLabels,
        existingCtaLabel: linkedCheckout?.ctaLabel,
        maxTopics: 3,
      });

  const primaryDeckLabel = weakLabel
    ? "Fix your weak topics before retake"
    : "Open linked exam prep deck";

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
          {weakLabel ? "View weak topics on deck" : "View deck details"}
        </Link>
      ) : null}
      {onRetake ? (
        <button
          className="inline-flex rounded-lg border border-[#18140f]/20 px-5 py-2.5 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f]"
          onClick={onRetake}
          type="button"
        >
          Retake this mock
        </button>
      ) : (
        <Link
          className="inline-flex rounded-lg border border-[#18140f]/20 px-5 py-2.5 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f]"
          href={retakeHref}
        >
          Retake this mock
        </Link>
      )}
      {recommendDeck ? (
        <p className="w-full text-sm leading-7 text-[#4f493e]">
          Recommended next step: fix {weakLabel ?? "your weakest topics"} with {deckShortName}
          , then retake in 3–7 days.
        </p>
      ) : null}
    </div>
  );
}

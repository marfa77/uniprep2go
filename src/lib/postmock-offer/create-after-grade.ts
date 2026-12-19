import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import { resolveExamSkuFromExamSlug } from "@/lib/exam-sku";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import type { MockReport } from "@/lib/mock-exams/types";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { isPostmockOfferConfigured } from "./config";
import { buildPostmockOfferCopy } from "./copy";
import {
  buildPostmockOfferRecord,
  type PostmockOfferRecord,
  writePostmockOffer,
} from "./store";
import {
  POSTMOCK_OFFER_DISCOUNTED_PRICE_USD,
  POSTMOCK_OFFER_LIST_PRICE_USD,
} from "./constants";

export type PostmockOfferClientPayload = {
  token: string;
  expiresAt: string;
  listPriceUsd: number;
  discountedPriceUsd: number;
  heading: string;
  body: string;
  hasDeck: boolean;
};

export function postmockOfferToClientPayload(record: PostmockOfferRecord): PostmockOfferClientPayload {
  return {
    token: record.token,
    expiresAt: record.expiresAt,
    listPriceUsd: POSTMOCK_OFFER_LIST_PRICE_USD,
    discountedPriceUsd: POSTMOCK_OFFER_DISCOUNTED_PRICE_USD,
    heading: record.heading,
    body: record.body,
    hasDeck: record.hasDeck,
  };
}

export async function createPostmockOfferAfterGrade(input: {
  examSlug: string;
  attemptSeed: string;
  visitorId: string | null | undefined;
  report: MockReport;
}): Promise<PostmockOfferClientPayload | null> {
  // A configured coupon must still work for outstanding 24-hour offers.
  // Issuing new discounts is independent from honoring those links.
  if (process.env.POSTMOCK_ISSUE_DISCOUNTS !== "1") return null;
  if (!isMockPaywallEnabled() || !isPostmockOfferConfigured()) return null;

  const visitorId = input.visitorId?.trim();
  if (!visitorId) return null;

  const sku = resolveExamSkuFromExamSlug(input.examSlug);
  if (!sku) return null;

  const access = await snapshotExamSkuAccess(input.examSlug);
  if (access.examPassActive || access.skuFullyOwned) return null;

  const config = getMockExamConfig(input.examSlug);
  const examShortName = config?.shortTitle?.trim() || input.report.examTitle.trim() || sku.productTitle;
  const copy = buildPostmockOfferCopy({
    locale: mockRunnerUiLocale(input.examSlug),
    report: input.report,
    examShortName,
    examSlug: input.examSlug,
    hasDeck: sku.hasDeck,
  });

  const record = buildPostmockOfferRecord({
    visitorId,
    attemptSeed: input.attemptSeed,
    examSlug: input.examSlug,
    deckSlug: sku.deckSlug ?? config?.linkedDeckSlug ?? "",
    heading: copy.heading,
    body: copy.body,
    hasDeck: sku.hasDeck,
  });

  await writePostmockOffer(record);
  return postmockOfferToClientPayload(record);
}
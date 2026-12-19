import { getMocksByVertical } from "./mock-exams/hub-clusters";
import type { MockVerticalId } from "./mock-exams/types";
import { isGscHiddenWeakVerticalHub } from "./gsc-hidden-skus";

const MOCK_VERTICAL_HUB_PREFIX = "/mock-exams/v/";

/** Vertical hub pages that return 200 (not hidden and at least one listable mock). */
export function isMockVerticalHubRoutable(verticalId: string): boolean {
  if (isGscHiddenWeakVerticalHub(verticalId)) {
    return false;
  }
  return getMocksByVertical(verticalId as MockVerticalId).length > 0;
}

export function mockVerticalHubHref(verticalId: string): string {
  return isMockVerticalHubRoutable(verticalId)
    ? `${MOCK_VERTICAL_HUB_PREFIX}${verticalId}`
    : "/mock-exams";
}

export function verticalIdFromMockVerticalHubHref(href: string): string | undefined {
  const path = href.split("#")[0]?.split("?")[0] ?? href;
  if (!path.startsWith(MOCK_VERTICAL_HUB_PREFIX)) {
    return undefined;
  }
  return path.slice(MOCK_VERTICAL_HUB_PREFIX.length).replace(/\/$/, "") || undefined;
}
/**
 * Real-count social proof only — no marketing floors.
 * Show purchase/start counts when real activity is at least DECK_PURCHASE_PUBLISH_MIN (3).
 */

export type SocialProofKind = "mockStarts" | "deckPurchases";

/** @deprecated Floors removed — kept for callers that still import the symbol. */
export const SOCIAL_PROOF_OVERRIDES: Partial<
  Record<SocialProofKind, Record<string, number>>
> = {
  mockStarts: {},
  deckPurchases: {},
};

/** @deprecated Tier heuristics were only used for floors. */
export type SocialProofTierId = "S" | "A" | "B" | "C";

/** @deprecated */
export function socialProofTier(_slug: string): SocialProofTierId {
  return "C";
}

/** @deprecated Always 0 — use publicMockStartCount / publicDeckPurchaseCount. */
export function socialProofFloor(_kind: SocialProofKind, _slug: string): number {
  return 0;
}

/** Public number = real activity only (no floor). */
export function withSocialProofFloor(
  _kind: SocialProofKind,
  _slug: string,
  realCount: number | null | undefined,
): number {
  const real =
    typeof realCount === "number" && Number.isFinite(realCount) && realCount > 0
      ? Math.floor(realCount)
      : 0;
  return real;
}

/** Compact tile label — homepage / hub cards. */
export function formatCompactMockStarts(count: number): string {
  return `${count.toLocaleString("en-US")} started`;
}

export function formatCompactDeckPurchases(count: number): string {
  return `${count.toLocaleString("en-US")} purchased`;
}
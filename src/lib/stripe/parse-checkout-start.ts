import { parseCheckoutKind } from "./fulfillment";

export type StripeCheckoutStartParams = {
  kind: NonNullable<ReturnType<typeof parseCheckoutKind>>;
  deckSlug?: string;
  examSlug?: string;
  returnPath?: string;
};

/** Parse `/api/stripe/checkout?...` paths used in UI (relative only). */
export function parseStripeCheckoutStartPath(href: string): StripeCheckoutStartParams | null {
  const trimmed = href.trim();
  if (!trimmed.startsWith("/api/stripe/checkout")) {
    return null;
  }
  const query = trimmed.includes("?") ? trimmed.slice(trimmed.indexOf("?") + 1) : "";
  const params = new URLSearchParams(query);
  const kind = parseCheckoutKind(params.get("kind"));
  if (!kind) return null;

  const deckSlug = params.get("deckSlug")?.trim() || undefined;
  const examSlug = params.get("examSlug")?.trim() || undefined;
  const returnPath = params.get("returnPath")?.trim() || undefined;

  if ((kind === "deck" || kind === "catalog_key") && !deckSlug) {
    return null;
  }
  if (kind === "exam_pass" && !examSlug && !deckSlug) {
    return null;
  }

  return { kind, deckSlug, examSlug, returnPath };
}

export function stripeCheckoutFallbackPath(input: StripeCheckoutStartParams): string {
  const returnPath = input.returnPath?.trim();
  if (returnPath?.startsWith("/")) {
    return returnPath;
  }
  if (input.deckSlug) {
    return `/decks/${input.deckSlug}`;
  }
  return "/mock-exams";
}
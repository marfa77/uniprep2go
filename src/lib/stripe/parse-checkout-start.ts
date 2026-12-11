import { parseCheckoutKind } from "./checkout-kind";

export type StripeCheckoutStartParams = {
  kind: NonNullable<ReturnType<typeof parseCheckoutKind>>;
  deckSlug?: string;
  examSlug?: string;
  returnPath?: string;
};

function stripeCheckoutPathAndQuery(href: string): string | null {
  const trimmed = href.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/api/stripe/checkout")) {
    return trimmed;
  }
  try {
    const url = new URL(trimmed);
    if (!url.pathname.startsWith("/api/stripe/checkout")) {
      return null;
    }
    return `${url.pathname}${url.search}`;
  } catch {
    return null;
  }
}

/** Parse `/api/stripe/checkout?...` paths used in UI (relative or same-site absolute). */
export function parseStripeCheckoutStartPath(href: string): StripeCheckoutStartParams | null {
  const pathAndQuery = stripeCheckoutPathAndQuery(href);
  if (!pathAndQuery) {
    return null;
  }
  const query = pathAndQuery.includes("?") ? pathAndQuery.slice(pathAndQuery.indexOf("?") + 1) : "";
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
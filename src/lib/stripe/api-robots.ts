/** Applied to all /api/stripe/* responses so crawlers do not index checkout APIs. */
export const STRIPE_API_X_ROBOTS = "noindex, nofollow";

export function applyStripeApiRobotsHeaders(headers: Headers) {
  headers.set("X-Robots-Tag", STRIPE_API_X_ROBOTS);
}

export function stripeApiJson(
  body: unknown,
  init?: ResponseInit & { status?: number },
): Response {
  const headers = new Headers(init?.headers);
  applyStripeApiRobotsHeaders(headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return Response.json(body, { ...init, headers });
}
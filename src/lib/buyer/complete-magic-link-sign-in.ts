import type { cookies } from "next/headers";
import { applyPurchaseEntitlementsToCookies } from "@/lib/buyer/grant-product-cookies";
import { listStripePurchasesByEmail } from "@/lib/buyer/purchases-by-email";
import { backfillStripePurchasesForEmail } from "@/lib/buyer/stripe-email-backfill";
import {
  BUYER_SESSION_COOKIE,
  BUYER_SESSION_MAX_AGE_SEC,
  signBuyerSession,
} from "@/lib/buyer/session-token";
import type { BuyerMagicLinkGrant } from "./magic-link-token";

type CookieJar = Awaited<ReturnType<typeof cookies>>;

const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: BUYER_SESSION_MAX_AGE_SEC,
};

/** After a magic link grant is consumed, set buyer session + product entitlements. */
export async function completeBuyerMagicLinkSignIn(
  jar: CookieJar,
  grant: BuyerMagicLinkGrant,
): Promise<"ok" | "unavailable"> {
  const sessionToken = signBuyerSession(grant.email);
  if (!sessionToken) return "unavailable";

  await backfillStripePurchasesForEmail(grant.email);
  const purchases = await listStripePurchasesByEmail(grant.email);

  jar.set(BUYER_SESSION_COOKIE, sessionToken, sessionCookieOptions);
  applyPurchaseEntitlementsToCookies(jar, purchases);
  return "ok";
}
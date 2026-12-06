import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { applyPurchaseEntitlementsToCookies } from "@/lib/buyer/grant-product-cookies";
import {
  consumeBuyerMagicLinkToken,
  isBuyerMagicLinkReady,
} from "@/lib/buyer/magic-link-token";
import { listStripePurchasesByEmail } from "@/lib/buyer/purchases-by-email";
import { backfillStripePurchasesForEmail } from "@/lib/buyer/stripe-email-backfill";
import {
  BUYER_SESSION_COOKIE,
  BUYER_SESSION_MAX_AGE_SEC,
  signBuyerSession,
} from "@/lib/buyer/session-token";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isBuyerMagicLinkReady()) {
    return redirect("/login?error=unavailable");
  }

  const url = new URL(request.url);
  const token = url.searchParams.get("token")?.trim() ?? "";
  const grant = await consumeBuyerMagicLinkToken(token);
  if (!grant) {
    return redirect("/login?error=link");
  }

  await backfillStripePurchasesForEmail(grant.email);
  const purchases = await listStripePurchasesByEmail(grant.email);

  const sessionToken = signBuyerSession(grant.email);
  if (!sessionToken) {
    return redirect("/login?error=unavailable");
  }

  const jar = await cookies();
  jar.set(BUYER_SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: BUYER_SESSION_MAX_AGE_SEC,
  });

  applyPurchaseEntitlementsToCookies(jar, purchases);

  return redirect("/account");
}
import { cookies } from "next/headers";
import { getBuyerSession } from "@/lib/buyer/get-buyer-session";
import { purchaseEmailMatchesBuyer } from "@/lib/buyer/purchases-by-email";
import { readStripePurchase } from "@/lib/stripe/fulfillment-store";
import { issueStripeDownloadToken, stripeDownloadUrl } from "@/lib/stripe/download-token";
import { stripePublicSiteUrl } from "@/lib/stripe/config";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await getBuyerSession();
  if (!session) {
    return Response.json({ ok: false, message: "Sign in required." }, { status: 401 });
  }

  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id")?.trim() ?? "";
  if (!sessionId) {
    return Response.json({ ok: false, message: "Missing session_id." }, { status: 400 });
  }

  const purchase = await readStripePurchase(sessionId);
  if (!purchase || !purchaseEmailMatchesBuyer(purchase, session.email)) {
    return Response.json({ ok: false, message: "Purchase not found." }, { status: 404 });
  }

  if ((purchase.kind !== "deck" && purchase.kind !== "exam_pass") || !purchase.deckSlug) {
    return Response.json({ ok: false, message: "No downloadable deck for this purchase." }, { status: 400 });
  }

  const token = await issueStripeDownloadToken({
    sessionId: purchase.sessionId,
    deckSlug: purchase.deckSlug,
    email: purchase.email,
  });
  if (!token) {
    return Response.json({ ok: false, message: "Download temporarily unavailable." }, { status: 503 });
  }

  const downloadUrl = stripeDownloadUrl(token, stripePublicSiteUrl());
  return Response.redirect(downloadUrl, 302);
}
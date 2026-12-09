import { NextResponse } from "next/server";
import { isPostmockOfferConfigured } from "@/lib/postmock-offer/config";
import { processPostmockOfferReminders } from "@/lib/postmock-offer/process-reminders";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return true;
  return request.headers.get("authorization") === `Bearer ${secret}`;
}

/** Every ~30m: one reminder email ~4h before a post-mock offer expires. */
export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isPostmockOfferConfigured()) {
    return NextResponse.json({ ok: true, skipped: "postmock_offer_not_configured" });
  }

  const result = await processPostmockOfferReminders();

  return NextResponse.json({ ok: true, ...result });
}
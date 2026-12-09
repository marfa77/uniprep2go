import { NextResponse } from "next/server";
import { suppressPostmockOfferEmailsForAddress } from "@/lib/postmock-offer/email-suppression";
import { verifyPostmockOfferUnsubscribeToken } from "@/lib/postmock-offer/unsub-token";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function htmlPage(title: string, body: string): NextResponse {
  const page = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:36rem;margin:2rem auto;padding:0 1rem;line-height:1.5;color:#18140f">
<h1 style="font-size:1.25rem">${title}</h1>
${body}
<p style="margin-top:2rem;font-size:0.875rem;color:#4f493e"><a href="https://uniprep2go.study/">Return to UniPrep2Go</a></p>
</body></html>`;
  return new NextResponse(page, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawToken = url.searchParams.get("t")?.trim() ?? "";
  const email = verifyPostmockOfferUnsubscribeToken(rawToken);
  if (!email) {
    return htmlPage(
      "Link not valid",
      "<p>This unsubscribe link is invalid or has expired. If you still get offer emails, contact support from uniprep2go.study.</p>",
    );
  }

  await suppressPostmockOfferEmailsForAddress(email);

  return htmlPage(
    "Offer emails stopped",
    "<p>You will not receive further post-mock Exam Pass offer emails at this address.</p>",
  );
}
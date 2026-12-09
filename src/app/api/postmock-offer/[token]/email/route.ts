import { emailPostmockOffer, parsePostmockOfferBody } from "@/lib/postmock-offer/server-handlers";

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const body = parsePostmockOfferBody(await request.json().catch(() => ({})));
  if (!body.email) {
    return Response.json({ ok: false, message: "Email is required." }, { status: 400 });
  }
  const result = await emailPostmockOffer({
    request,
    token,
    email: body.email,
    visitorId: body.visitorId,
    attemptSeed: body.attemptSeed,
    accessMode: body.accessMode,
  });
  if (!result.ok) {
    return Response.json({ ok: false, message: result.message }, { status: result.status });
  }
  return Response.json({ ok: true });
}
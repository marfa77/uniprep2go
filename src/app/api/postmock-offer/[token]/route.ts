import { postmockOfferToClientPayload } from "@/lib/postmock-offer/create-after-grade";
import { isPostmockOfferConfigured } from "@/lib/postmock-offer/config";
import { loadValidPostmockOffer } from "@/lib/postmock-offer/server-handlers";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  if (!isPostmockOfferConfigured()) {
    return Response.json({ ok: false, message: "Offer not available." }, { status: 404 });
  }
  const offer = await loadValidPostmockOffer(token);
  if (!offer) {
    return Response.json({ ok: false, message: "This offer expired or was already used." }, { status: 404 });
  }
  return Response.json({
    ok: true,
    offer: {
      ...postmockOfferToClientPayload(offer),
      examSlug: offer.examSlug,
      deckSlug: offer.deckSlug,
      emailSent: Boolean(offer.emailSentAt),
    },
  });
}
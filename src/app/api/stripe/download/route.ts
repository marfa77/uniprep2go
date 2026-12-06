import { getCatalogDeckBySlug } from "@/lib/decks";
import {
  catalogKeyDownloadExtension,
  isCatalogKeyFileSku,
} from "@/lib/catalog-key";
import {
  catalogSkuContentType,
  catalogSkuDownloadName,
  readCatalogSkuBytes,
} from "@/lib/catalog-key-file";
import { readStripeDownloadGrant } from "@/lib/stripe/download-token";
import { readStripePurchase } from "@/lib/stripe/fulfillment-store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token")?.trim() ?? "";
  if (!token) {
    return Response.json({ ok: false, message: "Missing download token." }, { status: 400 });
  }

  const grant = await readStripeDownloadGrant(token);
  if (!grant) {
    return Response.json({ ok: false, message: "Download link expired or invalid." }, { status: 401 });
  }

  const purchase = await readStripePurchase(grant.sessionId);
  if (!purchase || (purchase.kind !== "deck" && purchase.kind !== "exam_pass")) {
    return Response.json({ ok: false, message: "Purchase not found." }, { status: 404 });
  }

  const slug = grant.deckSlug;
  const deck = getCatalogDeckBySlug(slug);
  if (!deck || !isCatalogKeyFileSku(deck)) {
    return Response.json({ ok: false, message: "Product not found." }, { status: 404 });
  }

  const extension = catalogKeyDownloadExtension(deck.slug, deck.format);
  if (!extension) {
    return Response.json({ ok: false, message: "This product has no downloadable file." }, { status: 404 });
  }

  const bytes = await readCatalogSkuBytes(slug, extension);
  if (!bytes) {
    return Response.json({ ok: false, message: "File is not in storage yet." }, { status: 404 });
  }

  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": catalogSkuContentType(extension),
      "Content-Disposition": `attachment; filename="${catalogSkuDownloadName(slug, extension)}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
import { getCatalogDeckBySlug } from "@/lib/decks";
import { examPassPdfSlug } from "@/lib/exam-pass-materials";
import { zipSync } from "fflate";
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
  if (!purchase || purchase.deckSlug !== grant.deckSlug ||
      (purchase.kind !== "deck" && purchase.kind !== "exam_pass")) {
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

  // Bundle at download time so account re-downloads and the original order
  // always use the same current files. Legacy deck-only purchases stay intact.
  const pdf = purchase.kind === "exam_pass" ? examPassPdfSlug(slug) : null;
  const [bytes, companion] = await Promise.all([
    readCatalogSkuBytes(slug, extension),
    pdf ? readCatalogSkuBytes(pdf, "pdf") : null,
  ]);
  if (!bytes) {
    return Response.json({ ok: false, message: "File is not in storage yet." }, { status: 404 });
  }
  if (pdf && !companion) {
    console.error("[stripe/download] missing Exam Pass PDF", pdf);
    return Response.json(
      { ok: false, message: "The complete download is temporarily unavailable. Retry from your account." },
      { status: 503 },
    );
  }

  const file = pdf && companion
    ? zipSync({
        [catalogSkuDownloadName(slug, extension)]: bytes,
        [catalogSkuDownloadName(pdf, "pdf")]: companion,
      }, { level: 0 })
    : bytes;
  const output = pdf ? "zip" : extension;
  return new Response(Buffer.from(file), {
    headers: {
      "Content-Type": catalogSkuContentType(output),
      "Content-Disposition": `attachment; filename="${catalogSkuDownloadName(slug, output)}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
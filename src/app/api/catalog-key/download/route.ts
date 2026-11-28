import { cookies } from "next/headers";
import { getCatalogDeckBySlug } from "@/lib/decks";
import {
  CATALOG_KEY_COOKIE,
  CATALOG_KEY_COOKIE_MAX_AGE,
  catalogKeyDownloadExtension,
  isCatalogKeyEnabled,
  isCatalogKeyFileSku,
} from "@/lib/catalog-key";
import {
  catalogSkuContentType,
  catalogSkuDownloadName,
  readCatalogSkuBytes,
} from "@/lib/catalog-key-file";
import { verifyCatalogKeyLicense } from "@/lib/catalog-key-license";
import { allowCatalogKeyAttempt } from "@/lib/catalog-key-rate";
import {
  catalogKeyNeedsReverify,
  readCatalogKeySession,
  signCatalogKeySession,
} from "@/lib/catalog-key-token";

export const dynamic = "force-dynamic";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return forwarded.split(",")[0]?.trim() || "local";
}

export async function GET(request: Request) {
  if (!isCatalogKeyEnabled()) {
    return Response.json({ ok: false, message: "Catalog download is not on." }, { status: 404 });
  }
  if (!allowCatalogKeyAttempt(clientIp(request), Date.now())) {
    return Response.json({ ok: false, message: "Too many tries. Wait a few minutes." }, { status: 429 });
  }

  const slug = new URL(request.url).searchParams.get("slug")?.trim() ?? "";
  const deck = slug ? getCatalogDeckBySlug(slug) : undefined;
  if (!deck || !isCatalogKeyFileSku(deck)) {
    return Response.json({ ok: false, message: "That product is not in the catalog key." }, { status: 404 });
  }
  const extension = catalogKeyDownloadExtension(deck.slug, deck.format);
  if (!extension) {
    return Response.json(
      { ok: false, message: "This page is a pack. Open the deck or PDF page and download that file with the same key." },
      { status: 404 },
    );
  }

  const jar = await cookies();
  const session = readCatalogKeySession(jar.get(CATALOG_KEY_COOKIE)?.value);
  if (!session) {
    return Response.json({ ok: false, message: "Paste the catalog key on the product page first." }, { status: 401 });
  }

  if (catalogKeyNeedsReverify(session, Math.floor(Date.now() / 1000))) {
    const verified = await verifyCatalogKeyLicense(session.licenseKey);
    if (!verified.ok) {
      jar.delete(CATALOG_KEY_COOKIE);
      return Response.json({ ok: false, message: verified.message }, { status: 400 });
    }
    const refreshed = signCatalogKeySession(session.licenseKey);
    if (refreshed) {
      jar.set(CATALOG_KEY_COOKIE, refreshed, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: CATALOG_KEY_COOKIE_MAX_AGE,
      });
    }
  }

  const bytes = await readCatalogSkuBytes(slug, extension);
  if (!bytes) {
    return Response.json(
      { ok: false, message: "That file is not in the download bucket yet." },
      { status: 404 },
    );
  }

  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": catalogSkuContentType(extension),
      "Content-Disposition": `attachment; filename="${catalogSkuDownloadName(slug, extension)}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

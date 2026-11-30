import { cookies } from "next/headers";
import { CATALOG_KEY_COOKIE, CATALOG_KEY_COOKIE_MAX_AGE, isCatalogKeyEnabled } from "@/lib/catalog-key";
import { recordCatalogKeyRedemption } from "@/lib/catalog-key-redeem-store";
import { verifyCatalogKeyLicense } from "@/lib/catalog-key-license";
import { allowCatalogKeyAttempt } from "@/lib/catalog-key-rate";
import { isCatalogKeyUnlockReady, signCatalogKeySession } from "@/lib/catalog-key-token";

export const dynamic = "force-dynamic";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return forwarded.split(",")[0]?.trim() || "local";
}

export async function POST(request: Request) {
  if (!isCatalogKeyEnabled()) {
    return Response.json({ ok: false, message: "Catalog download is not on." }, { status: 404 });
  }
  if (!allowCatalogKeyAttempt(clientIp(request), Date.now())) {
    return Response.json({ ok: false, message: "Too many tries. Wait a few minutes." }, { status: 429 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as { licenseKey?: unknown };
    const licenseKey = typeof body.licenseKey === "string" ? body.licenseKey.trim() : "";
    if (!licenseKey) {
      return Response.json({ ok: false, message: "Paste the license key from your Gumroad receipt." }, { status: 400 });
    }

    const verified = await verifyCatalogKeyLicense(licenseKey);
    if (!verified.ok) {
      return Response.json({ ok: false, message: verified.message }, { status: 400 });
    }

    await recordCatalogKeyRedemption(licenseKey, { saleId: verified.saleId });

    const token = signCatalogKeySession(licenseKey);
    if (!token || !isCatalogKeyUnlockReady()) {
      console.error("[catalog-key/redeem] session secret is not configured");
      return Response.json(
        { ok: false, message: "Download is temporarily unavailable. Your key is safe — try again shortly." },
        { status: 500 },
      );
    }

    const jar = await cookies();
    jar.set(CATALOG_KEY_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: CATALOG_KEY_COOKIE_MAX_AGE,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[catalog-key/redeem] failed:", error instanceof Error ? error.message : "error");
    return Response.json({ ok: false, message: "Unlock failed. Try again in a minute." }, { status: 500 });
  }
}

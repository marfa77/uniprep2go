import { catalogKeyProductId } from "./catalog-key";
import { isValidStripeActivationKey } from "./stripe/activation-key";
import { isStripeCatalogLicenseKey, readStripePurchase } from "./stripe/fulfillment-store";

export type CatalogKeyVerifyResult =
  | { ok: true; saleId: string | null; test: boolean }
  | { ok: false; message: string };

type GumroadVerifyJson = {
  success?: boolean;
  purchase?: {
    sale_id?: string;
    test?: boolean;
    refunded?: boolean;
    chargebacked?: boolean;
    disputed?: boolean;
    dispute_won?: boolean;
  };
};

export async function verifyCatalogKeyLicense(
  licenseKey: string,
  fetchImpl: typeof fetch = fetch,
): Promise<CatalogKeyVerifyResult> {
  const trimmed = licenseKey.trim();
  if (!trimmed || trimmed.length > 200) {
    return { ok: false, message: "Enter the license key from your Gumroad receipt email." };
  }

  if (isStripeCatalogLicenseKey(trimmed)) {
    const sessionId = trimmed.slice("stripe:".length);
    const purchase = await readStripePurchase(sessionId);
    if (!purchase || purchase.kind !== "catalog_key") {
      return { ok: false, message: "This Stripe purchase is not an active catalog license." };
    }
    return { ok: true, saleId: sessionId, test: false };
  }

  if (/^uniprep-cat-/i.test(trimmed)) {
    const stripeOk = await isValidStripeActivationKey(trimmed, "catalog_key");
    if (stripeOk) {
      return { ok: true, saleId: "stripe", test: false };
    }
    return {
      ok: false,
      message: "That Stripe catalog key is not valid. Use the key shown on your order page after checkout.",
    };
  }

  const productId = catalogKeyProductId();
  if (!productId || productId.startsWith("pending")) {
    return { ok: false, message: "Catalog download is not configured yet." };
  }

  const body = new URLSearchParams({
    product_id: productId,
    license_key: trimmed,
    increment_uses_count: "false",
  });

  let data: GumroadVerifyJson | null = null;
  try {
    const res = await fetchImpl("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    data = (await res.json().catch(() => ({}))) as GumroadVerifyJson;
  } catch (error) {
    console.error("[catalog-key] gumroad verify failed:", error instanceof Error ? error.message : "error");
    return { ok: false, message: "Could not reach Gumroad. Try again in a minute." };
  }

  if (!data?.success) {
    return {
      ok: false,
      message: "That key does not unlock the catalog. Copy it from the $23 receipt, not the Mock Pass email.",
    };
  }

  const purchase = data.purchase ?? {};
  if (purchase.refunded || purchase.chargebacked || (purchase.disputed && !purchase.dispute_won)) {
    return { ok: false, message: "This purchase was refunded or disputed, so the key no longer downloads files." };
  }
  if (purchase.test && process.env.NODE_ENV === "production" && process.env.CATALOG_KEY_ALLOW_TEST !== "on") {
    return { ok: false, message: "Test keys do not download files on the live site." };
  }

  return {
    ok: true,
    saleId: purchase.sale_id ? String(purchase.sale_id) : null,
    test: Boolean(purchase.test),
  };
}

import { bankPassProductId } from "@/lib/mock-exams/bank-pass";
import { hashBankPassKey, unlimitedBankPassHashes } from "@/lib/bank-pass-store";
import { isValidStripeActivationKey } from "@/lib/stripe/activation-key";

export type BankPassVerifyResult =
  | { ok: true; email: string | null; saleId: string | null; test: boolean }
  | { ok: false; message: string };

type GumroadVerifyJson = {
  success?: boolean;
  message?: string;
  purchase?: {
    email?: string;
    sale_id?: string;
    test?: boolean;
    refunded?: boolean;
    chargebacked?: boolean;
    disputed?: boolean;
    dispute_won?: boolean;
  };
};

async function postLicenseVerify(licenseKey: string, productId: string): Promise<GumroadVerifyJson | null> {
  const body = new URLSearchParams({
    product_id: productId,
    license_key: licenseKey,
    increment_uses_count: "false",
  });
  try {
    const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    return (await res.json().catch(() => ({}))) as GumroadVerifyJson;
  } catch (error) {
    console.error("[bank-pass] gumroad verify failed:", error);
    return null;
  }
}

/** Verify a Gumroad license against the Bank Pass product only. */
export async function verifyBankPassLicense(licenseKey: string): Promise<BankPassVerifyResult> {
  const trimmed = licenseKey.trim();
  if (!trimmed || trimmed.length > 200) {
    return { ok: false, message: "Enter the license key from your Gumroad receipt email." };
  }

  if (unlimitedBankPassHashes().has(hashBankPassKey(trimmed))) {
    return { ok: true, email: null, saleId: "internal", test: true };
  }

  if (/^uniprep-bank-/i.test(trimmed)) {
    const stripeOk = await isValidStripeActivationKey(trimmed, "bank_pass");
    if (stripeOk) {
      return { ok: true, email: null, saleId: "stripe", test: false };
    }
    return {
      ok: false,
      message: "That Stripe activation key is not valid. Use the key shown on your order page after checkout.",
    };
  }

  const productId = bankPassProductId();
  if (!productId) {
    return { ok: false, message: "Unlock is temporarily unavailable. Your key is safe — try again shortly." };
  }

  const data = await postLicenseVerify(trimmed, productId);
  if (!data) {
    return { ok: false, message: "Could not reach Gumroad. Try again in a minute." };
  }
  if (!data.success) {
    return {
      ok: false,
      message: "That key is not a Bank Pass license. Copy it exactly from your Gumroad receipt email.",
    };
  }

  const purchase = data.purchase ?? {};
  if (purchase.refunded || purchase.chargebacked || (purchase.disputed && !purchase.dispute_won)) {
    return { ok: false, message: "This Bank Pass purchase was refunded or disputed, so the key is no longer active." };
  }

  return {
    ok: true,
    email: purchase.email ? String(purchase.email) : null,
    saleId: purchase.sale_id ? String(purchase.sale_id) : null,
    test: Boolean(purchase.test),
  };
}

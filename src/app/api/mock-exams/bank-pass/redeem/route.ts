import { cookies } from "next/headers";
import { hashBankPassKey, rememberBankPass } from "@/lib/bank-pass-store";
import { BANK_PASS_COOKIE, BANK_PASS_COOKIE_MAX_AGE, signBankPassSession } from "@/lib/bank-pass-token";
import { verifyBankPassLicense } from "@/lib/gumroad-bank-pass-license";
import { isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isBankPaywallEnabled()) {
    return Response.json({ ok: false, message: "The question bank is open — no key needed." }, { status: 404 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as { licenseKey?: unknown };
    const licenseKey = typeof body.licenseKey === "string" ? body.licenseKey.trim() : "";
    if (!licenseKey) {
      return Response.json({ ok: false, message: "Paste the license key from your Gumroad receipt." }, { status: 400 });
    }

    const verified = await verifyBankPassLicense(licenseKey);
    if (!verified.ok) {
      return Response.json({ ok: false, message: verified.message }, { status: 400 });
    }

    const licenseHash = hashBankPassKey(licenseKey);
    const redeemed = await rememberBankPass({
      licenseHash,
      email: verified.email,
      saleId: verified.saleId,
    });
    const token = signBankPassSession(licenseHash);
    if (!token) {
      console.error("[bank-pass/redeem] MOCK_PASS_SECRET is not configured");
      return Response.json(
        { ok: false, message: "Unlock is temporarily unavailable. Your key is safe — try again shortly." },
        { status: 500 },
      );
    }

    const jar = await cookies();
    jar.set(BANK_PASS_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: BANK_PASS_COOKIE_MAX_AGE,
    });

    return Response.json({ ok: true, alreadyRedeemed: redeemed.alreadyRedeemed });
  } catch (error) {
    console.error("[bank-pass/redeem] failed", error);
    return Response.json({ ok: false, message: "Unlock failed. Try again in a minute." }, { status: 500 });
  }
}

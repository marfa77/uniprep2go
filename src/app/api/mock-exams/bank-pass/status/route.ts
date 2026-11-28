import { cookies } from "next/headers";
import { bankPassIsActive } from "@/lib/bank-pass-store";
import { BANK_PASS_COOKIE, isBankPassUnlockReady, verifyBankPassSession } from "@/lib/bank-pass-token";
import { isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass";

export const dynamic = "force-dynamic";

export async function GET() {
  const paywallEnabled = isBankPaywallEnabled();
  if (!paywallEnabled) {
    return Response.json({ ok: true, unlocked: true, paywallEnabled, unlockReady: isBankPassUnlockReady() });
  }
  const jar = await cookies();
  const session = verifyBankPassSession(jar.get(BANK_PASS_COOKIE)?.value);
  if (!session) {
    return Response.json({ ok: true, unlocked: false, paywallEnabled, unlockReady: isBankPassUnlockReady() });
  }
  const unlocked = await bankPassIsActive(session.licenseHash);
  return Response.json({ ok: true, unlocked, paywallEnabled, unlockReady: isBankPassUnlockReady() });
}

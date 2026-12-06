import { cookies } from "next/headers";
import { bankPassIsActive } from "@/lib/bank-pass-store";
import { BANK_PASS_COOKIE, isBankPassUnlockReady, verifyBankPassSession } from "@/lib/bank-pass-token";
import { isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass";
import { EXAM_PASS_COOKIE, verifyExamPassSession } from "@/lib/exam-pass-token";
import { examPassIsActive } from "@/lib/exam-pass-store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const paywallEnabled = isBankPaywallEnabled();
  const examSlug = new URL(request.url).searchParams.get("examSlug")?.trim() ?? "";
  if (!paywallEnabled) {
    return Response.json({ ok: true, unlocked: true, paywallEnabled, unlockReady: isBankPassUnlockReady(), examPassUnlocked: false });
  }
  const jar = await cookies();

  if (examSlug) {
    const examSession = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value);
    const hash = examSession?.entries[examSlug];
    if (hash && (await examPassIsActive(hash, examSlug))) {
      return Response.json({
        ok: true,
        unlocked: true,
        paywallEnabled,
        unlockReady: isBankPassUnlockReady(),
        examPassUnlocked: true,
      });
    }
  }

  const session = verifyBankPassSession(jar.get(BANK_PASS_COOKIE)?.value);
  if (!session) {
    return Response.json({ ok: true, unlocked: false, paywallEnabled, unlockReady: isBankPassUnlockReady(), examPassUnlocked: false });
  }
  const unlocked = await bankPassIsActive(session.licenseHash);
  return Response.json({ ok: true, unlocked, paywallEnabled, unlockReady: isBankPassUnlockReady(), examPassUnlocked: false });
}

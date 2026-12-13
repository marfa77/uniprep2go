import { cookies } from "next/headers";
import { isBankPassUnlockReady } from "@/lib/bank-pass-token";
import { isMockBankCarouselUnlocked } from "@/lib/mock-exams/bank-carousel-access";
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

  let examPassUnlocked = false;
  if (examSlug) {
    const examSession = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value);
    const hash = examSession?.entries[examSlug];
    if (hash && (await examPassIsActive(hash, examSlug))) {
      examPassUnlocked = true;
    }
    const unlocked = await isMockBankCarouselUnlocked(jar, examSlug);
    return Response.json({
      ok: true,
      unlocked,
      paywallEnabled,
      unlockReady: isBankPassUnlockReady(),
      examPassUnlocked,
    });
  }

  const unlocked = await isMockBankCarouselUnlocked(jar, "");
  return Response.json({ ok: true, unlocked, paywallEnabled, unlockReady: isBankPassUnlockReady(), examPassUnlocked: false });
}
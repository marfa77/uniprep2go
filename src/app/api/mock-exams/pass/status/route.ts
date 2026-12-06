import { cookies } from "next/headers";
import { MOCK_PASS_COOKIE, isMockPassUnlockReady, verifyMockPassSession } from "@/lib/mock-pass-token";
import { getMockPassState } from "@/lib/mock-pass-store";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import { UNLIMITED_MOCK_PASS_ATTEMPTS } from "@/lib/mock-exams/mock-pass-buyer";
import { EXAM_PASS_COOKIE, verifyExamPassSession } from "@/lib/exam-pass-token";
import { examPassIsActive } from "@/lib/exam-pass-store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const paywallEnabled = isMockPaywallEnabled();
  const unlockReady = isMockPassUnlockReady();
  const examSlug = new URL(request.url).searchParams.get("examSlug")?.trim() ?? "";
  const jar = await cookies();

  if (examSlug) {
    const examSession = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value);
    const hash = examSession?.entries[examSlug];
    if (hash && (await examPassIsActive(hash, examSlug))) {
      return Response.json({
        paywallEnabled,
        unlockReady,
        hasPass: true,
        remaining: UNLIMITED_MOCK_PASS_ATTEMPTS,
        granted: UNLIMITED_MOCK_PASS_ATTEMPTS,
        examPassUnlocked: true,
      });
    }
  }

  const session = verifyMockPassSession(jar.get(MOCK_PASS_COOKIE)?.value);
  if (!session) {
    return Response.json({ paywallEnabled, unlockReady, hasPass: false, remaining: 0, granted: 0, examPassUnlocked: false });
  }

  try {
    const state = await getMockPassState(session.licenseHash);
    return Response.json({
      paywallEnabled,
      unlockReady,
      hasPass: state.exists,
      remaining: state.remaining,
      granted: state.granted,
      examPassUnlocked: false,
    });
  } catch (error) {
    console.error("[mock-pass/status] failed", error);
    return Response.json({ paywallEnabled, hasPass: true, remaining: 0, granted: 0, error: "store", examPassUnlocked: false }, { status: 503 });
  }
}

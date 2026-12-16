import { cookies } from "next/headers";
import {
  MOCK_ATTEMPT_GRANT_COOKIE,
  MOCK_ATTEMPT_GRANT_MAX_AGE,
  signMockAttemptGrant,
} from "@/lib/mock-attempt-grant";
import { MOCK_PASS_COOKIE, verifyMockPassSession } from "@/lib/mock-pass-token";
import { consumeMockPassAttempt } from "@/lib/mock-pass-store";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { mockSlug?: unknown };
    const mockSlug = typeof body.mockSlug === "string" ? body.mockSlug.trim() : "";
    if (!mockSlug || !getMockExamConfig(mockSlug)) {
      return Response.json({ ok: false, message: "Unknown mock exam." }, { status: 400 });
    }

    const jar = await cookies();

    function issuePaidGrant() {
      const token = signMockAttemptGrant(mockSlug, false);
      if (token) {
        jar.set(MOCK_ATTEMPT_GRANT_COOKIE, token, {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: MOCK_ATTEMPT_GRANT_MAX_AGE,
        });
      }
    }

    if (!isMockPaywallEnabled()) {
      issuePaidGrant();
      return Response.json({ ok: true, remaining: 0, open: true, mockSlug });
    }

    const examAccess = await snapshotExamSkuAccess(mockSlug);
    if (examAccess.examPassActive) {
      issuePaidGrant();
      return Response.json({ ok: true, remaining: 0, examPass: true, mockSlug });
    }
    const session = verifyMockPassSession(jar.get(MOCK_PASS_COOKIE)?.value);
    if (!session) {
      return Response.json(
        {
          ok: false,
          code: "no_pass",
          message: "Full-length mocks require Exam Pass for this exam. The first 25 questions stay free with unlimited retakes.",
          remaining: 0,
        },
        { status: 402 },
      );
    }

    const consumed = await consumeMockPassAttempt(session.licenseHash);
    if (!consumed.ok) {
      if (consumed.reason === "store") {
        return Response.json(
          { ok: false, code: "store", message: "Could not check your attempts right now. Try again in a minute." },
          { status: 503 },
        );
      }
      return Response.json(
        { ok: false, code: "no_attempts", message: "This key has no attempts left. Paste it again to turn on unlimited access.", remaining: 0 },
        { status: 402 },
      );
    }

    issuePaidGrant();
    return Response.json({ ok: true, remaining: consumed.remaining, mockSlug });
  } catch (error) {
    console.error("[mock-pass/start] failed", error);
    return Response.json({ ok: false, code: "error", message: "Could not start the mock. Try again." }, { status: 500 });
  }
}

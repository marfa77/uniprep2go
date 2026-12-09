import { cookies } from "next/headers";
import {
  MOCK_ATTEMPT_GRANT_COOKIE,
  MOCK_ATTEMPT_GRANT_MAX_AGE,
  signMockAttemptGrant,
} from "@/lib/mock-attempt-grant";
import { mockBankUnavailableJson } from "@/lib/mock-exams/mock-bank-api";
import {
  buildSessionQuestionSet,
  canLoadFreeMockSession,
  canLoadPaidMockSession,
  loadMockSessionBank,
  toPublicSessionQuestions,
} from "@/lib/mock-exams/mock-session-server";

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const body = (await request.json().catch(() => ({}))) as {
    attemptSeed?: unknown;
    free?: unknown;
  };
  const attemptSeed = typeof body.attemptSeed === "string" ? body.attemptSeed.trim() : "";
  const free = body.free === true;
  if (!attemptSeed) {
    return Response.json({ ok: false, message: "Missing attempt seed." }, { status: 400 });
  }

  const jar = await cookies();
  const grant = jar.get(MOCK_ATTEMPT_GRANT_COOKIE)?.value;
  const allowed = free ? await canLoadFreeMockSession(slug, grant) : await canLoadPaidMockSession(slug, grant);
  if (!allowed) {
    return Response.json({ ok: false, code: "forbidden", message: "Start the mock from the landing page first." }, { status: 403 });
  }

  const source = await loadMockSessionBank(slug);
  if (!source) {
    return mockBankUnavailableJson();
  }

  const graded = buildSessionQuestionSet(source.questions, source.config, attemptSeed, free);
  const questions = toPublicSessionQuestions(graded);

  const refresh = signMockAttemptGrant(slug, free);
  if (refresh) {
    jar.set(MOCK_ATTEMPT_GRANT_COOKIE, refresh, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: MOCK_ATTEMPT_GRANT_MAX_AGE,
    });
  }

  return Response.json({
    ok: true,
    free,
    attemptSeed,
    questions,
    questionCount: questions.length,
  });
}
import { cookies } from "next/headers";
import { MOCK_ATTEMPT_GRANT_COOKIE } from "@/lib/mock-attempt-grant";
import { mockBankUnavailableJson } from "@/lib/mock-exams/mock-bank-api";
import {
  buildSessionQuestionSet,
  canLoadFreeMockSession,
  canLoadPaidMockSession,
  loadMockSessionBank,
  revealMockAnswer,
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
    questionId?: unknown;
    optionId?: unknown;
  };
  const attemptSeed = typeof body.attemptSeed === "string" ? body.attemptSeed.trim() : "";
  const free = body.free === true;
  const questionId = typeof body.questionId === "string" ? body.questionId.trim() : "";
  const optionId = typeof body.optionId === "string" ? body.optionId.trim() : "";
  if (!attemptSeed || !questionId || !optionId) {
    return Response.json({ ok: false, message: "Missing session fields." }, { status: 400 });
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

  const sessionQuestions = buildSessionQuestionSet(
    source.questions,
    source.config,
    attemptSeed,
    free,
  );
  const revealed = revealMockAnswer(sessionQuestions, questionId, optionId);
  if (!revealed) {
    return Response.json({ ok: false, message: "Question not in this session." }, { status: 404 });
  }

  return Response.json({ ok: true, ...revealed });
}
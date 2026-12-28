import { cookies } from "next/headers";
import { MOCK_ATTEMPT_GRANT_COOKIE } from "@/lib/mock-attempt-grant";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import {
  canLoadFreeMockSession,
  canLoadPaidMockSession,
  gradeMockSession,
} from "@/lib/mock-exams/mock-session-server";
import { createPostmockOfferAfterGrade } from "@/lib/postmock-offer/create-after-grade";
import { issueCertificateAfterGrade } from "@/lib/certificates/issue-after-grade";
import { EXAM_PASS_COOKIE, verifyExamPassSession } from "@/lib/exam-pass-token";
import { recordGroupResult } from "@/lib/groups/group-store";
import { getBuyerSession } from "@/lib/buyer/get-buyer-session";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import {
  gateMockReportQuestionReview,
  gateMockReportReadiness,
  hasFullMockReportAccess,
  hasFullQuestionReviewAccess,
} from "@/lib/mock-exams/question-review-gate";

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const body = (await request.json().catch(() => ({}))) as {
    attemptSeed?: unknown;
    free?: unknown;
    answers?: unknown;
    elapsedSeconds?: unknown;
    startedAt?: unknown;
    completedAt?: unknown;
    visitorId?: unknown;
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
    return Response.json({ ok: false, code: "forbidden", message: "Session expired — start again from the landing page." }, { status: 403 });
  }

  const answers =
    body.answers && typeof body.answers === "object" && !Array.isArray(body.answers)
      ? (body.answers as Record<string, string>)
      : {};
  const elapsedSeconds = typeof body.elapsedSeconds === "number" ? body.elapsedSeconds : 0;
  const startedAt = typeof body.startedAt === "string" ? body.startedAt : new Date().toISOString();
  const completedAt = typeof body.completedAt === "string" ? body.completedAt : new Date().toISOString();

  const result = await gradeMockSession({
    slug,
    attemptSeed,
    free,
    attempt: { attemptSeed, answers, elapsedSeconds, startedAt, completedAt },
  });

  if (!result.ok) {
    return Response.json({ ok: false, message: result.message }, { status: result.status });
  }

  jar.delete(MOCK_ATTEMPT_GRANT_COOKIE);

  const visitorId = typeof body.visitorId === "string" ? body.visitorId.trim() : "";
  let postmockOffer = null;
  try {
    postmockOffer = await createPostmockOfferAfterGrade({
      examSlug: slug,
      attemptSeed,
      visitorId,
      report: result.report,
    });
  } catch (error) {
    console.error("[mock/grade] postmock offer failed", error);
  }

  let certificate = null;
  if (!free) {
    try {
      certificate = await issueCertificateAfterGrade({ examSlug: slug, attemptSeed, report: result.report });
    } catch (error) {
      console.error("[mock/grade] certificate failed", error);
    }
    try {
      const passes = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value)?.entries;
      await recordGroupResult(passes?.[slug], {
        examSlug: slug,
        score: result.report.scorePercent,
        passed: result.report.scorePercent >= result.report.passThresholdPercent,
        certificateId: certificate?.id ?? null,
      });
    } catch (error) {
      console.error("[mock/grade] group result failed", error);
    }
  }

  const buyerSession = await getBuyerSession();
  const access = await snapshotExamSkuAccess(slug);
  const fullReportAccess = hasFullMockReportAccess({
    paywallEnabled: isMockPaywallEnabled(),
    examPassUnlocked: access.examPassActive,
    sessionWasFree: free,
  });
  const fullQuestionReview = hasFullQuestionReviewAccess({
    paywallEnabled: isMockPaywallEnabled(),
    examPassUnlocked: access.examPassActive,
    sessionWasFree: free,
  });
  let report = gateMockReportReadiness(result.report, fullReportAccess);
  report = gateMockReportQuestionReview(report, fullQuestionReview);

  return Response.json({
    ok: true,
    report,
    postmockOffer,
    certificate,
    buyerEmail: buyerSession?.email ?? null,
  });
}
import { cookies } from "next/headers";
import { bankPassIsActive, claimFrozenPreview, readFrozenPreview, refreshFrozenPreview } from "@/lib/bank-pass-store";
import {
  BANK_PREVIEW_COOKIE,
  BANK_PASS_COOKIE,
  BANK_PASS_COOKIE_MAX_AGE,
  signBankPreview,
  verifyBankPassSession,
  verifyBankPreview,
} from "@/lib/bank-pass-token";
import {
  carouselWindow,
  freeIdsNeedPersist,
  issueFreeIds,
  usableQuestions,
  type CarouselQuestion,
} from "@/lib/mock-exams/bank-carousel";
import { CARD_PAGE_SIZE, isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { trustedClientIp } from "@/lib/mock-exams/free-attempt-ip";
import { mockBankUnavailableJson } from "@/lib/mock-exams/mock-bank-api";
import { getLiveQuestionBank } from "@/lib/mock-exams/question-bank-ops";
import type { MockQuestion } from "@/lib/mock-exams/types";

export const dynamic = "force-dynamic";

function asCarousel(question: MockQuestion): CarouselQuestion {
  return {
    id: question.id,
    topicId: question.topicId,
    prompt: question.prompt,
    formula: question.formula,
    options: question.options,
    correctOptionId: question.correctOptionId,
    explanation: question.explanation,
    distractorExplanations: question.distractorExplanations,
  };
}

export async function loadCarouselSource(slug: string) {
  const config = getMockExamConfig(slug);
  if (!config || config.status === "coming_soon") return null;
  const raw = await getLiveQuestionBank(slug);
  const questions = usableQuestions(raw.map(asCarousel));
  if (questions.length === 0) return null;
  return {
    config,
    questions,
    topics: config.topics.map((topic) => ({
      id: topic.id,
      label: topic.label,
      weightPercent: topic.weightPercent,
    })),
  };
}

function stringList(value: unknown, cap: number) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0).slice(0, cap);
}

async function access(jar: Awaited<ReturnType<typeof cookies>>) {
  if (!isBankPaywallEnabled()) return true;
  const session = verifyBankPassSession(jar.get(BANK_PASS_COOKIE)?.value);
  if (!session) return false;
  return bankPassIsActive(session.licenseHash);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const source = await loadCarouselSource(slug);
  if (!source) return mockBankUnavailableJson();

  const body = (await request.json().catch(() => ({}))) as {
    topicIds?: unknown;
    excludeIds?: unknown;
    seenIds?: unknown;
    offset?: unknown;
    limit?: unknown;
    focusTopicId?: unknown;
  };
  const jar = await cookies();
  const unlocked = await access(jar);
  const ip = trustedClientIp(request.headers) ?? "missing-client-ip";
  const frozen = verifyBankPreview(jar.get(BANK_PREVIEW_COOKIE)?.value, slug) ?? (await readFrozenPreview(ip, slug));
  let freeIds = issueFreeIds(frozen, {
    questions: source.questions,
    topics: source.topics,
    topicIds: stringList(body.topicIds, 3),
    excludeIds: stringList(body.excludeIds, 25),
  });
  const previewCookieOptions = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: BANK_PASS_COOKIE_MAX_AGE,
  };

  if (!frozen) {
    freeIds = await claimFrozenPreview(ip, slug, freeIds);
    const token = signBankPreview(slug, freeIds);
    if (token) jar.set(BANK_PREVIEW_COOKIE, token, previewCookieOptions);
  } else if (freeIdsNeedPersist(frozen, freeIds, source.questions)) {
    await refreshFrozenPreview(ip, slug, freeIds);
    const token = signBankPreview(slug, freeIds);
    if (token) jar.set(BANK_PREVIEW_COOKIE, token, previewCookieOptions);
  }

  const window = carouselWindow({
    questions: source.questions,
    topics: source.topics,
    freeIds,
    unlocked,
    paywallEnabled: isBankPaywallEnabled(),
    offset: typeof body.offset === "number" ? body.offset : 0,
    limit: typeof body.limit === "number" ? body.limit : CARD_PAGE_SIZE,
    topicIds: stringList(body.topicIds, 3),
    seenIds: stringList(body.seenIds, 200),
    focusTopicId: typeof body.focusTopicId === "string" ? body.focusTopicId : null,
  });

  return Response.json({ ok: true, ...window });
}

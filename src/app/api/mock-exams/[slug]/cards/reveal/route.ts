import { cookies } from "next/headers";
import { bankPassIsActive, readFrozenPreview } from "@/lib/bank-pass-store";
import { BANK_PASS_COOKIE, BANK_PREVIEW_COOKIE, verifyBankPassSession, verifyBankPreview } from "@/lib/bank-pass-token";
import { revealAccess, usableQuestions } from "@/lib/mock-exams/bank-carousel";
import { isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass";
import { trustedClientIp } from "@/lib/mock-exams/free-attempt-ip";
import { mockBankUnavailableJson } from "@/lib/mock-exams/mock-bank-api";
import { loadCarouselSource } from "../route";

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const source = await loadCarouselSource(slug);
  if (!source) return mockBankUnavailableJson();

  const body = (await request.json().catch(() => ({}))) as { id?: unknown };
  const id = typeof body.id === "string" ? body.id.trim() : "";
  const question = source.questions.find((item) => item.id === id) ?? null;
  const jar = await cookies();
  const paywallEnabled = isBankPaywallEnabled();
  const session = verifyBankPassSession(jar.get(BANK_PASS_COOKIE)?.value);
  const unlocked = !paywallEnabled || (session ? await bankPassIsActive(session.licenseHash) : false);
  const ip = trustedClientIp(request.headers) ?? "missing-client-ip";
  const freeIds =
    verifyBankPreview(jar.get(BANK_PREVIEW_COOKIE)?.value, slug) ??
    (await readFrozenPreview(ip, slug)) ??
    [];

  const decision = revealAccess({
    question,
    freeIds,
    unlocked,
    paywallEnabled,
    bankSize: usableQuestions(source.questions).length,
  });
  if (decision === "missing") {
    return Response.json({ ok: false, message: "That card is not in this bank." }, { status: 404 });
  }
  if (decision === "paywall") {
    return Response.json({ ok: false, code: "paywall" }, { status: 402 });
  }

  return Response.json({
    ok: true,
    correctOptionId: question!.correctOptionId,
    explanation: question!.explanation,
    distractorExplanations: question!.distractorExplanations,
    formula: question!.formula?.trim() || null,
  });
}

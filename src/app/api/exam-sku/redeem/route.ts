import { cookies } from "next/headers";
import { hashExamPassKey, rememberExamPass } from "@/lib/exam-pass-store";
import {
  EXAM_PASS_COOKIE,
  EXAM_PASS_COOKIE_MAX_AGE,
  mergeExamPassSession,
} from "@/lib/exam-pass-token";
import { verifyExamPassLicense } from "@/lib/exam-sku-access";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { licenseKey?: unknown; examSlug?: unknown };
    const licenseKey = typeof body.licenseKey === "string" ? body.licenseKey.trim() : "";
    const examSlugHint = typeof body.examSlug === "string" ? body.examSlug.trim() : "";

    if (!licenseKey) {
      return Response.json({ ok: false, message: "Paste your Exam Pass activation key." }, { status: 400 });
    }

    const verified = await verifyExamPassLicense(licenseKey);
    if (!verified.ok) {
      return Response.json({ ok: false, message: verified.message }, { status: 400 });
    }
    if (examSlugHint && examSlugHint !== verified.examSlug) {
      return Response.json({
        ok: false,
        message: "This Exam Pass key is for a different exam. Open the matching practice test or deck page.",
      }, { status: 400 });
    }

    const licenseHash = hashExamPassKey(licenseKey);
    const redeemed = await rememberExamPass({
      licenseHash,
      examSlug: verified.examSlug,
      deckSlug: verified.deckSlug,
      email: verified.email,
      saleId: verified.saleId,
    });

    const jar = await cookies();
    const token = mergeExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value, verified.examSlug, licenseHash);
    if (!token) {
      return Response.json(
        { ok: false, message: "Unlock is temporarily unavailable. Your key is safe — try again shortly." },
        { status: 500 },
      );
    }

    jar.set(EXAM_PASS_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: EXAM_PASS_COOKIE_MAX_AGE,
    });

    return Response.json({
      ok: true,
      examSlug: verified.examSlug,
      alreadyRedeemed: redeemed.alreadyRedeemed,
    });
  } catch (error) {
    console.error("[exam-sku/redeem] failed", error);
    return Response.json({ ok: false, message: "Unlock failed. Try again in a minute." }, { status: 500 });
  }
}
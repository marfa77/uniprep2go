import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import {
  clearQuestionBankOpsCache,
  OPS_LIVE_BANK_TAG,
  opsLiveBankSlugTag,
} from "@/lib/mock-exams/question-bank-ops";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  return request.headers.get("authorization") === `Bearer ${secret}`;
}

/** Bust Next.js + in-memory mock bank cache after an ops bank rewrite. */
export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const slug = new URL(request.url).searchParams.get("slug")?.trim();
  if (!slug) {
    return NextResponse.json({ ok: false, error: "Missing slug query parameter." }, { status: 400 });
  }

  revalidateTag(opsLiveBankSlugTag(slug), "max");
  revalidateTag(OPS_LIVE_BANK_TAG, "max");
  clearQuestionBankOpsCache();

  return NextResponse.json({ ok: true, slug, tags: [OPS_LIVE_BANK_TAG, opsLiveBankSlugTag(slug)] });
}
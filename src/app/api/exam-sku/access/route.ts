import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const examSlug = new URL(request.url).searchParams.get("examSlug")?.trim() ?? "";
  if (!examSlug) {
    return Response.json({ ok: false, message: "Missing examSlug." }, { status: 400 });
  }
  const access = await snapshotExamSkuAccess(examSlug);
  return Response.json({ ok: true, ...access });
}
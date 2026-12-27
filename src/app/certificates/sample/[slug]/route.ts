import { certificateExamTitle } from "@/lib/certificates/certificate-exam";
import { renderCertificatePng } from "@/lib/certificates/certificate-image";
import { getMockExamConfig } from "@/lib/mock-exams/configs";

export const dynamic = "force-dynamic";

/** The sample shown on the practice test page of each exam. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const config = getMockExamConfig(slug);
  if (!config) return new Response("Not found", { status: 404 });
  const score = Math.max(88, config.passRule.passPercent);
  const total = config.questionCount;
  const correct = Math.round((total * score) / 100);
  const png = await renderCertificatePng({
    id: "SAMPLE",
    name: "Your Name",
    examSlug: slug,
    examTitle: certificateExamTitle(config),
    score: Math.round((correct / total) * 100),
    correct,
    total,
    issuedAt: new Date().toISOString(),
  });
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400, s-maxage=2592000", "X-Robots-Tag": "noindex" },
  });
}

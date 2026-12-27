import { renderCertificatePdf } from "@/lib/certificates/certificate-image";
import { certificateFileResponse } from "@/lib/certificates/certificate-response";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return certificateFileResponse(id, renderCertificatePdf, "application/pdf", "pdf");
}

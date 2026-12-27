import "server-only";
import { parseCertificateId, type Certificate } from "./certificate";
import { readCertificate } from "./certificate-store";

/** One day on the CDN: long enough to be cheap, short enough for a deletion request to take effect. */
const CACHE = "public, max-age=3600, s-maxage=86400";

export async function certificateFileResponse(
  rawId: string,
  render: (certificate: Certificate) => Promise<Buffer>,
  contentType: string,
  extension?: string,
): Promise<Response> {
  const id = parseCertificateId(rawId);
  const certificate = id ? await readCertificate(id) : null;
  if (!certificate?.name) return new Response("Certificate not found", { status: 404 });
  return new Response(new Uint8Array(await render(certificate)), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": CACHE,
      "X-Robots-Tag": "noindex",
      ...(extension ? { "Content-Disposition": `attachment; filename="UniPrep2Go-${certificate.id}.${extension}"` } : {}),
    },
  });
}

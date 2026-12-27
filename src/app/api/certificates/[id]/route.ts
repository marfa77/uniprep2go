import { normalizeCertificateName, parseCertificateId } from "@/lib/certificates/certificate";
import { nameCertificate } from "@/lib/certificates/certificate-store";

export const dynamic = "force-dynamic";

/** Puts the holder's name on a certificate, or corrects it. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = parseCertificateId((await params).id);
  const body = (await request.json().catch(() => null)) as { key?: unknown; name?: unknown } | null;
  const name = normalizeCertificateName(body?.name);
  if (!name) return Response.json({ ok: false, code: "name" }, { status: 400 });
  const certificate = id && typeof body?.key === "string" ? await nameCertificate(id, body.key, name) : null;
  if (!certificate) return Response.json({ ok: false, code: "not_found" }, { status: 404 });
  return Response.json({ ok: true, certificate });
}

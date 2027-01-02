import "server-only";
import { deflateSync } from "node:zlib";
import { ImageResponse } from "next/og";
import { pngToRgb } from "./png-pixels";
import { siteConfig } from "@/lib/site";
import type { Certificate } from "./certificate";
import { CERTIFICATE_SIZE, CertificateArt } from "./certificate-art";
import { loadCertificateFonts } from "./certificate-fonts";

const { width, height } = CERTIFICATE_SIZE;
const host = new URL(siteConfig.url).host;

export async function renderCertificatePng(certificate: Certificate): Promise<Buffer> {
  const fonts = await loadCertificateFonts(certificate.examSlug);
  const image = new ImageResponse(<CertificateArt certificate={certificate} host={host} />, {
    width, height, ...(fonts.length > 0 ? { fonts } : {}),
  });
  return Buffer.from(await image.arrayBuffer());
}

/** 1200 × 630 link preview for LinkedIn and chats: the whole certificate on navy. */
export async function renderCertificatePreview(certificate: Certificate): Promise<Buffer> {
  const png = await renderCertificatePng(certificate);
  const image = new ImageResponse(
    (
      <div style={{ display: "flex", width: 1200, height: 630, alignItems: "center", justifyContent: "center", backgroundColor: "#e9dfc9" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into a PNG */}
        <img height={594} src={`data:image/png;base64,${png.toString("base64")}`} width={840} />
      </div>
    ),
    { width: 1200, height: 630 },
  );
  return Buffer.from(await image.arrayBuffer());
}

/** One A4 landscape page holding the certificate image. */
export async function renderCertificatePdf(certificate: Certificate): Promise<Buffer> {
  const pixels = deflateSync(pngToRgb(await renderCertificatePng(certificate)));
  const page = "841.89 595.28";
  const content = "q 841.89 0 0 595.28 0 0 cm /C Do Q";
  const title = Buffer.from(`\uFEFF${certificate.examTitle} certificate ${certificate.id}`, "utf16le").swap16().toString("hex");
  const objects: Array<string | [string, Buffer]> = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${page}] /Resources << /XObject << /C 5 0 R >> >> /Contents 4 0 R >>`,
    [`<< /Length ${content.length} >>`, Buffer.from(content)],
    [
      `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /Length ${pixels.length} >>`,
      pixels,
    ],
    `<< /Title <${title}> /Producer (UniPrep2Go) >>`,
  ];
  const parts: Buffer[] = [Buffer.from("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n", "latin1")];
  let position = parts[0]!.length;
  const offsets: number[] = [];
  const push = (part: Buffer) => {
    parts.push(part);
    position += part.length;
  };
  objects.forEach((object, index) => {
    offsets.push(position);
    push(Buffer.from(`${index + 1} 0 obj\n`));
    if (typeof object === "string") push(Buffer.from(object));
    else {
      push(Buffer.from(`${object[0]}\nstream\n`));
      push(object[1]);
      push(Buffer.from("\nendstream"));
    }
    push(Buffer.from("\nendobj\n"));
  });
  const start = position;
  const rows = offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  push(Buffer.from(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${rows}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${start}\n%%EOF\n`));
  return Buffer.concat(parts);
}

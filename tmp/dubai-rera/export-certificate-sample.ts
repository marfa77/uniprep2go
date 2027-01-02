import fs from "node:fs";
import { renderCertificatePng } from "../../src/lib/certificates/certificate-image";
import { certificateExamTitle } from "../../src/lib/certificates/certificate-exam";
import { getMockExamConfig } from "../../src/lib/mock-exams/configs";

async function main() {
const slug = "dubai-rera-broker-readiness-check";
const config = getMockExamConfig(slug)!;
const title = certificateExamTitle(config);
const png = await renderCertificatePng({
  id: "UP-DXB-SAMPLE",
  name: "Aisha Al Mansoori",
  examSlug: slug,
  examTitle: title,
  score: 82,
  correct: 49,
  total: 60,
  issuedAt: "2026-01-02T12:00:00.000Z",
});
const out = "/opt/cursor/artifacts/dubai-rera-certificate-sample.png";
fs.mkdirSync("/opt/cursor/artifacts", { recursive: true });
fs.writeFileSync(out, Buffer.from(png));
console.log(out, png.byteLength);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
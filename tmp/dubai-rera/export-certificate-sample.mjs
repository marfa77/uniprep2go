#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });

// Dynamic import compiled path via tsx
const { execSync } = await import("node:child_process");
const ts = `
import { renderCertificatePng } from "./src/lib/certificates/certificate-image.ts";
import { certificateExamTitle } from "./src/lib/certificates/certificate-exam.ts";
import { getMockExamConfig } from "./src/lib/mock-exams/configs.ts";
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
process.stdout.write(Buffer.from(png));
`;
const buf = execSync(`cd /agent/repos/uniprep2go && npx tsx -e ${JSON.stringify(ts)}`, {
  encoding: "buffer",
  maxBuffer: 20 * 1024 * 1024,
});
const out = path.join(outDir, "dubai-rera-certificate-sample.png");
fs.writeFileSync(out, buf);
console.log("Wrote", out, buf.length, "bytes");
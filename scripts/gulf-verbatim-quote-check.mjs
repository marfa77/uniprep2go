#!/usr/bin/env node
/**
 * Fetch each Gulf bank sourceUrl and verify sourceQuote appears verbatim (normalized whitespace).
 * Writes /opt/cursor/artifacts/gulf-source-table.md
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SLUGS = [
  "dha-registered-nurse-readiness-check",
  "scfhs-snle-readiness-check",
  "uae-cisi-financial-rules-readiness-check",
];

function decodeEntities(html) {
  return String(html ?? "")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&rdquo;/g, '"')
    .replace(/&ldquo;/g, '"');
}

function stripHtml(html) {
  let s = decodeEntities(html ?? "");
  // Keep visible meta copy (NICE/SCA/NHS often only expose facts here).
  s = s.replace(/<meta[^>]*\bcontent=["']([^"']+)["'][^>]*>/gi, " $1 ");
  s = s.replace(/<script[^>]*type=["']application\/ld\+json["'][\s\S]*?<\/script>/gi, (block) =>
    block.replace(/<[^>]+>/g, " "),
  );
  s = s.replace(/<script[\s\S]*?<\/script>/gi, " ");
  s = s.replace(/<style[\s\S]*?<\/style>/gi, " ");
  s = s.replace(/<[^>]+>/g, " ");
  return s;
}

function norm(s) {
  return String(s ?? "")
    .replace(/\u00a0/g, " ")
    .replace(/[''`´\u2018\u2019]/g, "'")
    .replace(/[""„]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/\u00ad/g, "")
    .replace(/\u2011/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

async function fetchPdfText(url) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 45000);
  try {
    const res = await fetch(url, {
      signal: ac.signal,
      headers: { "User-Agent": "UniPrep2Go-Gulf-Source-Audit/1.0 (+https://uniprep2go.study)" },
    });
    const buf = Buffer.from(await res.arrayBuffer());
    const { execFileSync } = await import("node:child_process");
    const { mkdtempSync, writeFileSync, rmSync } = await import("node:fs");
    const { join } = await import("node:path");
    const { tmpdir } = await import("node:os");
    const dir = mkdtempSync(join(tmpdir(), "gulf-pdf-"));
    const pdfPath = join(dir, "doc.pdf");
    writeFileSync(pdfPath, buf);
    const text = execFileSync(
      "python3",
      [
        "-c",
        "from pypdf import PdfReader; import sys; r=PdfReader(sys.argv[1]); print(''.join((p.extract_text() or '') for p in r.pages))",
        pdfPath,
      ],
      { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 },
    );
    rmSync(dir, { recursive: true, force: true });
    return { status: res.status, body: text, contentType: "application/pdf" };
  } finally {
    clearTimeout(t);
  }
}

async function fetchText(url) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 25000);
  try {
    const res = await fetch(url, {
      signal: ac.signal,
      headers: {
        "User-Agent": "UniPrep2Go-Gulf-Source-Audit/1.0 (+https://uniprep2go.study)",
        Accept: "text/html,application/xhtml+xml,application/pdf,text/plain,*/*",
      },
      redirect: "follow",
    });
    const ct = res.headers.get("content-type") ?? "";
    const lower = url.toLowerCase();
    if (ct.includes("pdf") || lower.endsWith(".pdf")) {
      clearTimeout(t);
      return fetchPdfText(url);
    }
    const body = await res.text();
    return { status: res.status, body, contentType: ct };
  } finally {
    clearTimeout(t);
  }
}

const ROOT = join(process.cwd(), "src/data/mock-exams");
const rows = [];
let fail = 0;

for (let si = 0; si < SLUGS.length; si++) {
  const slug = SLUGS[si];
  const bank = JSON.parse(readFileSync(join(ROOT, `${slug}.json`), "utf8"));
  for (let i = 0; i < bank.length; i++) {
    const q = bank[i];
    const qNum = i + 1;
    const sku = slug.includes("dha") ? "DHA" : slug.includes("snle") ? "SNLE" : "CISI";
    const url = q.sourceUrl ?? "";
    const quote = q.sourceQuote ?? "";
    let status = 0;
    let found = false;
  if (url) {
      try {
        const { status: st, body, contentType } = await fetchText(url);
        status = st;
        if (st >= 200 && st < 400) {
          const ct = contentType ?? "";
          const plain =
            ct.includes("html") || /<\s*!doctype/i.test(body) || /<\s*html/i.test(body)
              ? stripHtml(body)
              : body;
          const nb = norm(plain);
          const nq = norm(stripHtml(quote));
          found = nq.length > 0 && nb.includes(nq);
        }
      } catch (e) {
        status = 0;
      }
    }
    if (!found) fail++;
    rows.push({ sku, qNum, url, status, quote, found });
    process.stderr.write(`${sku} ${qNum} ${status} ${found ? "OK" : "FAIL"}\n`);
  }
}

mkdirSync("/opt/cursor/artifacts", { recursive: true });
const lines = [
  "# Gulf demand-test source verification",
  "",
  `Generated: ${new Date().toISOString()}`,
  "",
  `Failures: ${fail} / ${rows.length}`,
  "",
  "| Q | SKU | HTTP | Quote found | Source URL | Exact quote |",
  "|---|-----|------|-------------|------------|-------------|",
  ...rows.map((r) => {
    const eq = r.quote.replace(/\|/g, "\\|").slice(0, 120);
    return `| ${r.qNum} | ${r.sku} | ${r.status} | ${r.found ? "yes" : "**no**"} | ${r.url} | ${eq}${r.quote.length > 120 ? "…" : ""} |`;
  }),
  "",
];
writeFileSync("/opt/cursor/artifacts/gulf-source-table.md", lines.join("\n"));
console.log("wrote /opt/cursor/artifacts/gulf-source-table.md", "failures", fail);
process.exit(fail > 0 ? 1 : 0);
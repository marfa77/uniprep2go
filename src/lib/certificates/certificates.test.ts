import { beforeEach, describe, expect, it } from "vitest";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";
import { MOCK_RUNNER_UI_LOCALES } from "@/lib/mock-exams/runner-ui-locale-types";
import { linkedInAddUrl, normalizeCertificateName, parseCertificateId } from "./certificate";
import { getCertificateCopy } from "./certificate-copy";
import { certificateExamTitle } from "./certificate-exam";
import { claimAttempt, nameCertificate, readCertificate } from "./certificate-store";
import { issueCertificateAfterGrade } from "./issue-after-grade";
import { pngToRgb } from "./png-pixels";

const SLUG = "aapc-cpc-readiness-check";
const config = getMockExamConfig(SLUG)!;
const passed = { scorePercent: 85, passThresholdPercent: 70, correctCount: 51, totalCount: config.questionCount };
const issue = (attemptSeed: string, report = passed) => issueCertificateAfterGrade({ examSlug: SLUG, attemptSeed, report });

beforeEach(() => {
  (globalThis as { __uniprep2goCertificates?: unknown }).__uniprep2goCertificates = undefined;
});

describe("issuing", () => {
  it("issues one certificate per passed attempt", async () => {
    const claim = await issue("seed-1");
    expect(parseCertificateId(claim!.id)).toBe(claim!.id);
    expect(await readCertificate(claim!.id)).toMatchObject({ name: "", score: 85, examTitle: "AAPC CPC Practice Test" });
    expect(await issue("seed-1")).toBeNull();
  });

  it("refuses failed, short and already checked attempts", async () => {
    expect(await issue("low", { ...passed, scorePercent: 69 })).toBeNull();
    // The answers were shown with that failed grade, so the same attempt cannot be sent again.
    expect(await issue("low")).toBeNull();
    expect(await issue("short", { ...passed, totalCount: 25 })).toBeNull();
    await claimAttempt(SLUG, "learn");
    expect(await issue("learn")).toBeNull();
  });

  it("lets only the holder set the name and never exposes the key", async () => {
    const claim = (await issue("seed-2"))!;
    expect(await nameCertificate(claim.id, "wrong", "Eve Adams")).toBeNull();
    expect(await nameCertificate(claim.id, claim.key, "Maria Gonzalez")).toMatchObject({ name: "Maria Gonzalez" });
    const stored = await readCertificate(claim.id);
    expect(stored).not.toHaveProperty("keyHash");
    expect(stored?.name).toBe("Maria Gonzalez");
  });
});

describe("certificate details", () => {
  it("accepts names the certificate font can print", () => {
    expect(normalizeCertificateName("  Anna   O'Neil-Wiśniewska ")).toBe("Anna O'Neil-Wiśniewska");
    expect(normalizeCertificateName("Мария Петрова")).toBe("Мария Петрова");
    for (const bad of ["", "A", "..", "李小龙", "<b>Al</b>", "http://x.co", "a".repeat(61), 5]) {
      expect(normalizeCertificateName(bad), String(bad)).toBeNull();
    }
  });

  it("always names a practice test", () => {
    for (const mock of getAllMockExams()) {
      if (mock.slug === "dubai-rera-broker-readiness-check") {
        expect(certificateExamTitle(mock)).toContain("Practice Programme");
        continue;
      }
      expect(certificateExamTitle(mock), mock.slug).toMatch(/^\S.* Practice Test$/);
    }
  });

  it("fills in the LinkedIn form", () => {
    const url = new URL(linkedInAddUrl({
      id: "UP-7K3M-9QXA", name: "A B", examSlug: SLUG, examTitle: "AAPC CPC Practice Test",
      score: 85, correct: 51, total: 60, issuedAt: "2026-12-31T23:30:00Z",
    }));
    expect(Object.fromEntries(url.searchParams)).toMatchObject({
      organizationName: "UniPrep2Go", issueYear: "2026", issueMonth: "12", certId: "UP-7K3M-9QXA",
      certUrl: "https://uniprep2go.study/certificates/UP-7K3M-9QXA",
    });
  });

  it("has the pass mark in every language", () => {
    for (const locale of MOCK_RUNNER_UI_LOCALES) {
      expect(getCertificateCopy(locale).body(73), locale).toContain("73");
      expect(getCertificateCopy(locale).notYet(73), locale).toContain("73");
    }
  });
});

it("reads PNG pixels with every row filter", async () => {
  const sharp = (await import("sharp")).default;
  const width = 64, height = 48;
  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i += 1) rgba.set([(i * 7) % 256, (i * i) % 251, (i >> 3) % 256, 255], i * 4);
  const png = await sharp(rgba, { raw: { width, height, channels: 4 } }).png({ adaptiveFiltering: true }).toBuffer();
  const expected = await sharp(rgba, { raw: { width, height, channels: 4 } }).removeAlpha().raw().toBuffer();
  expect(pngToRgb(png).equals(expected)).toBe(true);
});

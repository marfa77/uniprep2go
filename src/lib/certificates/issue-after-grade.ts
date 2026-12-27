import "server-only";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import type { MockReport } from "@/lib/mock-exams/types";
import type { CertificateClaim } from "./certificate";
import { certificateExamTitle } from "./certificate-exam";
import { claimAttempt, createCertificate } from "./certificate-store";

/** Issues a certificate for a passed full test. The caller has already checked paid access. */
export async function issueCertificateAfterGrade(input: {
  examSlug: string;
  attemptSeed: string;
  report: Pick<MockReport, "scorePercent" | "passThresholdPercent" | "correctCount" | "totalCount">;
}): Promise<CertificateClaim | null> {
  const { examSlug, attemptSeed, report } = input;
  const config = getMockExamConfig(examSlug);
  if (!config) return null;
  // Claim failed attempts too: grading has just shown the answers.
  const firstGrade = await claimAttempt(examSlug, attemptSeed);
  if (!firstGrade || report.totalCount < config.questionCount || report.scorePercent < report.passThresholdPercent) {
    return null;
  }
  return createCertificate({
    examSlug,
    examTitle: certificateExamTitle(config),
    score: report.scorePercent,
    correct: report.correctCount,
    total: report.totalCount,
    issuedAt: new Date().toISOString(),
  });
}

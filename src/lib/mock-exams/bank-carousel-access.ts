import { bankPassIsActive } from "@/lib/bank-pass-store";
import { BANK_PASS_COOKIE, verifyBankPassSession } from "@/lib/bank-pass-token";
import { EXAM_PASS_COOKIE, verifyExamPassSession } from "@/lib/exam-pass-token";
import { examPassIsActive } from "@/lib/exam-pass-store";
import { isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass";

type CookieJar = {
  get: (name: string) => { value: string } | undefined;
};

/** True when this exam's on-site question bank carousel is fully unlocked (Bank Pass or Exam Pass). */
export async function isMockBankCarouselUnlocked(
  jar: CookieJar,
  examSlug: string,
): Promise<boolean> {
  if (!isBankPaywallEnabled()) return true;

  const examSession = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value);
  const examHash = examSession?.entries[examSlug];
  if (examHash && (await examPassIsActive(examHash, examSlug))) return true;

  const bankSession = verifyBankPassSession(jar.get(BANK_PASS_COOKIE)?.value);
  if (!bankSession) return false;
  return bankPassIsActive(bankSession.licenseHash);
}
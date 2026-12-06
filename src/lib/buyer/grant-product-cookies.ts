import type { cookies } from "next/headers";
import { hashExamPassKey } from "@/lib/exam-pass-store";
import {
  EXAM_PASS_COOKIE,
  EXAM_PASS_COOKIE_MAX_AGE,
  signExamPassSession,
  verifyExamPassSession,
} from "@/lib/exam-pass-token";
import { hashBankPassKey } from "@/lib/bank-pass-store";
import { BANK_PASS_COOKIE, BANK_PASS_COOKIE_MAX_AGE, signBankPassSession } from "@/lib/bank-pass-token";
import { hashMockPassKey } from "@/lib/gumroad-mock-pass-license";
import { MOCK_PASS_COOKIE, MOCK_PASS_COOKIE_MAX_AGE, signMockPassSession } from "@/lib/mock-pass-token";
import { CATALOG_KEY_COOKIE, CATALOG_KEY_COOKIE_MAX_AGE } from "@/lib/catalog-key";
import { signCatalogKeySession } from "@/lib/catalog-key-token";
import type { StripePurchaseRecord } from "@/lib/stripe/fulfillment-store";

const cookieBase = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

type CookieJar = Awaited<ReturnType<typeof cookies>>;

export function applyPurchaseEntitlementsToCookies(
  jar: CookieJar,
  purchases: StripePurchaseRecord[],
): void {
  const examEntries = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value)?.entries ?? {};

  for (const purchase of purchases) {
    if (purchase.kind === "exam_pass" && purchase.examSlug && purchase.activationKey) {
      const licenseHash = hashExamPassKey(purchase.activationKey);
      examEntries[purchase.examSlug] = licenseHash;
    }
  }

  if (Object.keys(examEntries).length > 0) {
    const signedExamPass = signExamPassSession(examEntries);
    if (signedExamPass) {
      jar.set(EXAM_PASS_COOKIE, signedExamPass, {
        ...cookieBase,
        maxAge: EXAM_PASS_COOKIE_MAX_AGE,
      });
    }
  }

  const mockPass = purchases.find((p) => p.kind === "mock_pass" && p.activationKey);
  if (mockPass?.activationKey) {
    const token = signMockPassSession(hashMockPassKey(mockPass.activationKey));
    if (token) {
      jar.set(MOCK_PASS_COOKIE, token, { ...cookieBase, maxAge: MOCK_PASS_COOKIE_MAX_AGE });
    }
  }

  const bankPass = purchases.find((p) => p.kind === "bank_pass" && p.activationKey);
  if (bankPass?.activationKey) {
    const token = signBankPassSession(hashBankPassKey(bankPass.activationKey));
    if (token) {
      jar.set(BANK_PASS_COOKIE, token, { ...cookieBase, maxAge: BANK_PASS_COOKIE_MAX_AGE });
    }
  }

  const catalog = purchases.find((p) => p.kind === "catalog_key" && p.activationKey);
  if (catalog?.activationKey) {
    const token = signCatalogKeySession(catalog.activationKey);
    if (token) {
      jar.set(CATALOG_KEY_COOKIE, token, { ...cookieBase, maxAge: CATALOG_KEY_COOKIE_MAX_AGE });
    }
  }

}
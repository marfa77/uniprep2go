import { cookies } from "next/headers";
import { CATALOG_KEY_COOKIE } from "@/lib/catalog-key";
import { readCatalogKeySession } from "@/lib/catalog-key-token";
import { isCatalogKeyFileSku } from "@/lib/catalog-key-pricing";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { bankPassIsActive } from "@/lib/bank-pass-store";
import { BANK_PASS_COOKIE, verifyBankPassSession } from "@/lib/bank-pass-token";
import { examPassIsActive } from "@/lib/exam-pass-store";
import { EXAM_PASS_COOKIE, verifyExamPassSession } from "@/lib/exam-pass-token";
import { getMockPassState } from "@/lib/mock-pass-store";
import { MOCK_PASS_COOKIE, verifyMockPassSession } from "@/lib/mock-pass-token";
import { isUnlimitedMockPassBalance } from "@/lib/mock-exams/mock-pass-buyer";
import { isBankPaywallEnabled } from "@/lib/mock-exams/bank-pass-buyer";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass-buyer";
import { readStripePurchase } from "@/lib/stripe/fulfillment-store";
import { resolveStripeActivationKey } from "@/lib/stripe/activation-key";
import { resolveExamSkuFromExamSlug, type ExamSku } from "@/lib/exam-sku";

export type ExamSkuAccessSnapshot = {
  examSlug: string;
  examPassActive: boolean;
  mockUnlocked: boolean;
  bankUnlocked: boolean;
  deckPurchased: boolean;
  /** True when this browser has Exam Pass for this exam slug (buy CTA hidden). */
  skuFullyOwned: boolean;
  showExamPassCheckout: boolean;
  partialLegacyNote: null;
};

async function globalMockUnlocked(licenseHash: string): Promise<boolean> {
  const state = await getMockPassState(licenseHash);
  return state.remaining > 0 || isUnlimitedMockPassBalance(state.granted);
}

async function examPassHashForSlug(
  examSlug: string,
  sessionEntries: Record<string, string>,
): Promise<string | null> {
  const hash = sessionEntries[examSlug];
  if (!hash) return null;
  return (await examPassIsActive(hash, examSlug)) ? hash : null;
}

export async function snapshotExamSkuAccess(examSlug: string): Promise<ExamSkuAccessSnapshot> {
  const sku = resolveExamSkuFromExamSlug(examSlug);
  const jar = await cookies();
  const mockPaywall = isMockPaywallEnabled();
  const bankPaywall = isBankPaywallEnabled();

  const examSession = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value);
  const examPassHash = await examPassHashForSlug(examSlug, examSession?.entries ?? {});

  const mockSession = verifyMockPassSession(jar.get(MOCK_PASS_COOKIE)?.value);
  const globalMock =
    mockSession && mockPaywall ? await globalMockUnlocked(mockSession.licenseHash) : !mockPaywall;

  const bankSession = verifyBankPassSession(jar.get(BANK_PASS_COOKIE)?.value);
  const globalBank =
    bankSession && bankPaywall ? await bankPassIsActive(bankSession.licenseHash) : !bankPaywall;

  const examPassActive = Boolean(examPassHash);
  const mockUnlocked = !mockPaywall || globalMock || examPassActive;
  const bankUnlocked = !bankPaywall || globalBank || examPassActive;

  const catalogSession = readCatalogKeySession(jar.get(CATALOG_KEY_COOKIE)?.value);
  const catalogDeckOk =
    sku?.deckSlug &&
    (() => {
      const deck = getCatalogDeckBySlug(sku.deckSlug!);
      return deck && isCatalogKeyFileSku(deck);
    })();
  const catalogGrantsDeck = Boolean(catalogSession && catalogDeckOk);

  const deckPurchased =
    !sku?.hasDeck || examPassActive || catalogGrantsDeck;

  const skuFullyOwned = examPassActive;
  const showExamPassCheckout = !examPassActive;

  return {
    examSlug,
    examPassActive,
    mockUnlocked,
    bankUnlocked,
    deckPurchased,
    skuFullyOwned,
    showExamPassCheckout,
    partialLegacyNote: null,
  };
}

export async function verifyExamPassLicense(licenseKey: string): Promise<
  | {
      ok: true;
      examSlug: string;
      deckSlug: string | null;
      email: string | null;
      saleId: string | null;
    }
  | { ok: false; message: string }
> {
  const trimmed = licenseKey.trim();
  if (!trimmed || trimmed.length > 200) {
    return { ok: false, message: "Paste your Exam Pass activation key." };
  }

  if (!/^uniprep-exam-/i.test(trimmed)) {
    return {
      ok: false,
      message: "That key is not an Exam Pass activation key. Copy it from your order confirmation email.",
    };
  }

  const resolved = await resolveStripeActivationKey(trimmed);
  if (!resolved || resolved.kind !== "exam_pass") {
    return {
      ok: false,
      message: "That Stripe activation key is not valid. Use the key shown on your order page after checkout.",
    };
  }

  const purchase = await readStripePurchase(resolved.sessionId);
  if (!purchase || purchase.kind !== "exam_pass" || !purchase.examSlug) {
    return { ok: false, message: "Could not verify this Exam Pass purchase." };
  }

  return {
    ok: true,
    examSlug: purchase.examSlug,
    deckSlug: purchase.deckSlug,
    email: purchase.email,
    saleId: resolved.sessionId,
  };
}

export function examSkuIncludesDeckLine(sku: ExamSku): string {
  if (!sku.hasDeck) {
    return "Mocks and on-site question flips only — this exam has no downloadable Anki deck.";
  }
  return "Includes unlimited mocks, on-site flips, and the Anki deck download.";
}
import { isUnlimitedMockPassBalance } from "./mock-pass";

export type ClientProductAccess = {
  loaded: boolean;
  paywallEnabled: boolean;
  mockPassRemaining: number;
  mockPassGranted: number;
  mockPassHasSession: boolean;
  bankPassUnlocked: boolean;
  examPassUnlocked: boolean;
  skuFullyOwned: boolean;
  showExamPassCheckout: boolean;
  partialLegacyNote: string | null;
};

export function mockPassIsActive(
  access: Pick<ClientProductAccess, "mockPassRemaining" | "mockPassGranted" | "mockPassHasSession" | "examPassUnlocked">,
): boolean {
  if (access.examPassUnlocked) return true;
  if (access.mockPassRemaining > 0) return true;
  if (access.mockPassHasSession && isUnlimitedMockPassBalance(access.mockPassGranted)) return true;
  return false;
}

export const PRODUCT_ACCESS_REFRESH_EVENT = "uniprep:product-access-refresh";

export function notifyProductAccessRefresh(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PRODUCT_ACCESS_REFRESH_EVENT));
}

export function mockPassBadgeLabel(
  access: Pick<
    ClientProductAccess,
    "mockPassRemaining" | "mockPassGranted" | "mockPassHasSession" | "examPassUnlocked"
  >,
): string | null {
  if (access.examPassUnlocked) return "Exam Pass · active";
  if (!mockPassIsActive(access)) return null;
  const unlimited =
    isUnlimitedMockPassBalance(access.mockPassRemaining) ||
    (access.mockPassHasSession && isUnlimitedMockPassBalance(access.mockPassGranted));
  return unlimited ? "Mock Pass · unlimited · active" : "Mock Pass · active";
}

export function bankPassBadgeLabel(
  access: Pick<ClientProductAccess, "bankPassUnlocked" | "examPassUnlocked">,
): string | null {
  if (access.examPassUnlocked) return "Exam Pass · active";
  return access.bankPassUnlocked ? "Bank Pass · active" : null;
}

export async function fetchClientProductAccess(
  paywallEnabled: boolean,
  examSlug?: string,
): Promise<ClientProductAccess> {
  const examQuery = examSlug ? `?examSlug=${encodeURIComponent(examSlug)}` : "";
  const [passResult, bankResult, examAccess] = await Promise.all([
    paywallEnabled
      ? fetch(`/api/mock-exams/pass/status${examQuery}`, { cache: "no-store" })
          .then(
            async (res) =>
              (await res.json().catch(() => ({}))) as {
                hasPass?: boolean;
                remaining?: number;
                granted?: number;
                paywallEnabled?: boolean;
                examPassUnlocked?: boolean;
              },
          )
          .catch(() => null)
      : Promise.resolve(null),
    fetch(`/api/mock-exams/bank-pass/status${examQuery}`, { cache: "no-store" })
      .then(
        async (res) =>
          (await res.json().catch(() => ({}))) as {
            unlocked?: boolean;
            examPassUnlocked?: boolean;
          },
      )
      .catch(() => null),
    examSlug
      ? fetch(`/api/exam-sku/access?examSlug=${encodeURIComponent(examSlug)}`, { cache: "no-store" })
          .then(
            async (res) =>
              (await res.json().catch(() => ({}))) as {
                skuFullyOwned?: boolean;
                examPassActive?: boolean;
                showExamPassCheckout?: boolean;
                partialLegacyNote?: string | null;
                mockUnlocked?: boolean;
                bankUnlocked?: boolean;
                deckPurchased?: boolean;
              },
          )
          .catch(() => null)
      : Promise.resolve(null),
  ]);

  const remaining = typeof passResult?.remaining === "number" ? passResult.remaining : 0;
  const granted = typeof passResult?.granted === "number" ? passResult.granted : 0;
  const examPassUnlocked = Boolean(
    examAccess?.examPassActive ?? passResult?.examPassUnlocked ?? bankResult?.examPassUnlocked,
  );

  const skuFullyOwned = examPassUnlocked;
  const showExamPassCheckout = !examPassUnlocked;

  return {
    loaded: true,
    paywallEnabled: paywallEnabled && Boolean(passResult?.paywallEnabled ?? paywallEnabled),
    mockPassRemaining: remaining,
    mockPassGranted: granted,
    mockPassHasSession: Boolean(passResult?.hasPass),
    bankPassUnlocked: Boolean(bankResult?.unlocked) || examPassUnlocked,
    examPassUnlocked,
    skuFullyOwned,
    showExamPassCheckout,
    partialLegacyNote: null,
  };
}
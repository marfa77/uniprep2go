import { isUnlimitedMockPassBalance } from "./mock-pass";

export type ClientProductAccess = {
  loaded: boolean;
  paywallEnabled: boolean;
  mockPassRemaining: number;
  mockPassGranted: number;
  mockPassHasSession: boolean;
  bankPassUnlocked: boolean;
};

export function mockPassIsActive(access: Pick<ClientProductAccess, "mockPassRemaining" | "mockPassGranted" | "mockPassHasSession">): boolean {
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
  access: Pick<ClientProductAccess, "mockPassRemaining" | "mockPassGranted" | "mockPassHasSession">,
): string | null {
  if (!mockPassIsActive(access)) return null;
  const unlimited =
    isUnlimitedMockPassBalance(access.mockPassRemaining) ||
    (access.mockPassHasSession && isUnlimitedMockPassBalance(access.mockPassGranted));
  return unlimited ? "Mock Pass · unlimited · active" : "Mock Pass · active";
}

export function bankPassBadgeLabel(access: Pick<ClientProductAccess, "bankPassUnlocked">): string | null {
  return access.bankPassUnlocked ? "Bank Pass · active" : null;
}

export async function fetchClientProductAccess(paywallEnabled: boolean): Promise<ClientProductAccess> {
  const [passResult, bankResult] = await Promise.all([
    paywallEnabled
      ? fetch("/api/mock-exams/pass/status", { cache: "no-store" })
          .then(
            async (res) =>
              (await res.json().catch(() => ({}))) as {
                hasPass?: boolean;
                remaining?: number;
                granted?: number;
                paywallEnabled?: boolean;
              },
          )
          .catch(() => null)
      : Promise.resolve(null),
    fetch("/api/mock-exams/bank-pass/status", { cache: "no-store" })
      .then(async (res) => (await res.json().catch(() => ({}))) as { unlocked?: boolean })
      .catch(() => null),
  ]);

  const remaining = typeof passResult?.remaining === "number" ? passResult.remaining : 0;
  const granted = typeof passResult?.granted === "number" ? passResult.granted : 0;

  return {
    loaded: true,
    paywallEnabled: paywallEnabled && Boolean(passResult?.paywallEnabled ?? paywallEnabled),
    mockPassRemaining: remaining,
    mockPassGranted: granted,
    mockPassHasSession: Boolean(passResult?.hasPass),
    bankPassUnlocked: Boolean(bankResult?.unlocked),
  };
}
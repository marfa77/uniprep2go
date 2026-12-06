import { getSessionStorage } from "./safe-storage";

export const GOOGLE_ADS_PURCHASE_DEDUPE_PREFIX = "uniprep2go:google-ads-purchase:";

/** Returns true the first time per browser session for this Stripe session id. */
export function claimGoogleAdsPurchaseConversion(
  sessionId: string,
  storage?: Pick<Storage, "getItem" | "setItem">,
): boolean {
  const id = sessionId.trim();
  if (!id) {
    return false;
  }

  const key = `${GOOGLE_ADS_PURCHASE_DEDUPE_PREFIX}${id}`;

  try {
    const store = storage ?? getSessionStorage() ?? undefined;
    if (!store) {
      return true;
    }
    if (store.getItem(key)) {
      return false;
    }
    store.setItem(key, "1");
    return true;
  } catch {
    return true;
  }
}
import { getLocalStorage } from "@/lib/safe-storage";

const ACK_PREFIX = "uniprep2go:full-bank-buy-ack:";

/** Shown after demand-test buy click — records interest only; does not unlock access. */
export const FULL_BANK_BUY_ACK_MESSAGE = "Thanks, the full bank is being prepared.";

export function fullBankBuyAckStorageKey(mockSlug: string): string {
  return `${ACK_PREFIX}${mockSlug}`;
}

export function readFullBankBuyAcknowledged(mockSlug: string): boolean {
  return getLocalStorage()?.getItem(fullBankBuyAckStorageKey(mockSlug)) === "1";
}

export function setFullBankBuyAcknowledged(mockSlug: string): void {
  getLocalStorage()?.setItem(fullBankBuyAckStorageKey(mockSlug), "1");
}

export const FULL_BANK_BUY_ACK_EVENT = "uniprep2go:full-bank-buy-ack";
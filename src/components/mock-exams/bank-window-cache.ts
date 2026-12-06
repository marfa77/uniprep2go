import type { PublicCarouselCard } from "@/lib/mock-exams/bank-carousel";
import { safeParseJson, safeSessionGet, safeSessionSet } from "@/lib/safe-storage";

const keyFor = (slug: string) => `uniprep2go:bank-window:${slug}`;

export type CachedBankWindow = {
  unlocked: boolean;
  bankSize: number;
  orderSize: number;
  cards: PublicCarouselCard[];
};

export function readBankWindow(slug: string): CachedBankWindow | null {
  const parsed = safeParseJson<Partial<CachedBankWindow>>(safeSessionGet(keyFor(slug)));
  if (!parsed || !Array.isArray(parsed.cards) || parsed.cards.length === 0) return null;
  return {
    unlocked: Boolean(parsed.unlocked),
    bankSize: typeof parsed.bankSize === "number" ? parsed.bankSize : 0,
    orderSize: typeof parsed.orderSize === "number" ? parsed.orderSize : 0,
    cards: parsed.cards,
  };
}

export function writeBankWindow(slug: string, window: CachedBankWindow) {
  if (window.cards.length === 0) return;
  safeSessionSet(keyFor(slug), JSON.stringify(window));
}
import type { PublicCarouselCard } from "@/lib/mock-exams/bank-carousel";

const keyFor = (slug: string) => `uniprep2go:bank-window:${slug}`;

export type CachedBankWindow = {
  unlocked: boolean;
  bankSize: number;
  orderSize: number;
  cards: PublicCarouselCard[];
};

export function readBankWindow(slug: string): CachedBankWindow | null {
  if (typeof sessionStorage === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(keyFor(slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedBankWindow>;
    if (!Array.isArray(parsed.cards) || parsed.cards.length === 0) return null;
    return {
      unlocked: Boolean(parsed.unlocked),
      bankSize: typeof parsed.bankSize === "number" ? parsed.bankSize : 0,
      orderSize: typeof parsed.orderSize === "number" ? parsed.orderSize : 0,
      cards: parsed.cards,
    };
  } catch {
    return null;
  }
}

export function writeBankWindow(slug: string, window: CachedBankWindow) {
  if (typeof sessionStorage === "undefined" || window.cards.length === 0) return;
  try {
    sessionStorage.setItem(keyFor(slug), JSON.stringify(window));
  } catch {
    // The carousel still loads from the network.
  }
}

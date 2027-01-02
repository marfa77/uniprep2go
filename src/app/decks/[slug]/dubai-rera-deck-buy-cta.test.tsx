import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import DeckPage from "@/app/decks/[slug]/page";

const SLUG = "dubai-rera-broker-anki-deck";
const BUY_MARKERS = ["Get Exam Pass", "Exam Pass — $25", "Exam Pass — $25 · lifetime"];

vi.mock("next/image", () => ({
  default: ({ alt, src }: { alt?: string; src?: string }) => <img alt={alt ?? ""} src={src ?? ""} />,
}));
vi.mock("@/components/site-header", () => ({ SiteHeader: () => null }));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
  usePathname: () => "/",
  useRouter: () => ({ push: () => undefined }),
  useSearchParams: () => new URLSearchParams(),
}));

const snapshotExamSkuAccess = vi.fn();
vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: (...args: unknown[]) => snapshotExamSkuAccess(...args),
}));

/** Mirrors server rule on the deck page — buy chrome hidden when Exam Pass is active. */
function hideDeckBuyCta(snap: { examPassActive: boolean } | null) {
  return Boolean(snap?.examPassActive);
}

async function dubaiDeckHtml(examPassActive: boolean) {
  snapshotExamSkuAccess.mockResolvedValue({
    examPassActive,
    mockUnlocked: examPassActive,
  });
  return renderToStaticMarkup(await DeckPage({ params: Promise.resolve({ slug: SLUG }) }));
}

function heroSlice(markup: string) {
  const start = markup.indexOf('id="deck-hero-cta"');
  const end = markup.indexOf('id="sample-cards"');
  return markup.slice(start, end > start ? end : start + 4000);
}

describe("Dubai RERA deck buy CTAs (SSR + hideDeckBuyCta)", () => {
  beforeEach(() => {
    snapshotExamSkuAccess.mockReset();
  });

  it("guest snapshot: hero shows Exam Pass purchase headline", async () => {
    const snap = { examPassActive: false };
    expect(hideDeckBuyCta(snap)).toBe(false);
    const markup = await dubaiDeckHtml(false);
    const hero = heroSlice(markup);
    expect(BUY_MARKERS.some((m) => hero.includes(m))).toBe(true);
    expect(markup).toContain('data-hero-price=""');
  });

  it("paid snapshot: hideDeckBuyCta and no buy strings in hero or final CTA", async () => {
    const snap = { examPassActive: true };
    expect(hideDeckBuyCta(snap)).toBe(true);
    const markup = await dubaiDeckHtml(true);
    const hero = heroSlice(markup);
    for (const marker of BUY_MARKERS) {
      expect(hero, marker).not.toContain(marker);
    }
    expect(markup).not.toContain('id="final-cta"');
    expect(markup).not.toContain("Get Exam Pass — $25 · lifetime");
  });
});
import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import DeckPage from "@/app/decks/[slug]/page";

const SLUG = "dubai-rera-broker-anki-deck";
const MOCK_SLUG = "dubai-rera-broker-readiness-check";
const BUY_MARKERS = ["Get Exam Pass", "Exam Pass — $25", "Exam Pass — $25 · lifetime"];
const PAID_MARKERS = ["One-time payment", "Purchase Exam Pass"];

vi.mock("next/image", () => ({
  default: ({ alt, src }: { alt?: string; src?: string }) => <img alt={alt ?? ""} src={src ?? ""} />,
}));
vi.mock("@/components/dubai-rera/dubai-rera-site-header", () => ({
  DubaiReraSiteHeader: ({
    cta,
    hidePurchaseCta,
    initialExamPassActive,
    initialBadgeLabels,
  }: {
    cta: { href: string; label: string };
    hidePurchaseCta?: boolean;
    initialExamPassActive?: boolean;
    initialBadgeLabels?: string[];
  }) => (
    <header data-dubai-header="">
      {hidePurchaseCta || initialExamPassActive ? (
        <span>{initialBadgeLabels?.join(" ") ?? "Exam Pass active"}</span>
      ) : (
        <a href={cta.href}>{cta.label}</a>
      )}
    </header>
  ),
}));
vi.mock("next/headers", () => ({
  cookies: () => ({
    get: () => undefined,
  }),
}));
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
  return markup.slice(start, end > start ? end : start + 5000);
}

function headerSlice(markup: string) {
  const start = markup.indexOf("<header");
  const end = markup.indexOf("</header>") + "</header>".length;
  return start >= 0 && end > start ? markup.slice(start, end) : markup.slice(0, 1500);
}

describe("Dubai RERA deck buy CTAs (SSR + hideDeckBuyCta)", () => {
  beforeEach(() => {
    snapshotExamSkuAccess.mockReset();
  });

  it("guest snapshot: hero and header show Exam Pass purchase", async () => {
    const snap = { examPassActive: false };
    expect(hideDeckBuyCta(snap)).toBe(false);
    const markup = await dubaiDeckHtml(false);
    const hero = heroSlice(markup);
    const header = headerSlice(markup);
    expect(BUY_MARKERS.some((m) => hero.includes(m))).toBe(true);
    expect(header).toContain("Exam Pass — $25");
    expect(markup).toContain('data-hero-price=""');
  });

  it("paid snapshot: no buy strings in hero, header, or final CTA", async () => {
    const snap = { examPassActive: true };
    expect(hideDeckBuyCta(snap)).toBe(true);
    const markup = await dubaiDeckHtml(true);
    const hero = heroSlice(markup);
    const header = headerSlice(markup);
    for (const marker of BUY_MARKERS) {
      expect(hero, marker).not.toContain(marker);
      expect(header, marker).not.toContain(marker);
    }
    for (const marker of PAID_MARKERS) {
      expect(markup, marker).not.toContain(marker);
    }
    expect(markup).not.toContain('id="final-cta"');
    expect(snapshotExamSkuAccess).toHaveBeenCalledWith(MOCK_SLUG);
  });
});
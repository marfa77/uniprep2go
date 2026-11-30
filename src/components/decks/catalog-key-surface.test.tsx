import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import DeckPage, { generateMetadata } from "@/app/decks/[slug]/page";
import { getCatalogDeckBySlug } from "@/lib/decks";

vi.mock("next/image", () => ({
  default: ({ alt, src }: { alt?: string; src?: string }) => <img alt={alt ?? ""} src={src ?? ""} />,
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
  usePathname: () => "/",
  useRouter: () => ({ push: () => undefined }),
  useSearchParams: () => new URLSearchParams(),
}));

afterEach(() => {
  delete process.env.CATALOG_KEY;
});

async function page(slug: string) {
  const element = await DeckPage({ params: Promise.resolve({ slug }) });
  return renderToStaticMarkup(element);
}

function documentTitle(title: unknown): string {
  if (typeof title === "string") return title;
  if (title && typeof title === "object" && "absolute" in title && typeof title.absolute === "string") {
    return title.absolute;
  }
  return "";
}

describe("deck page with the catalog key and sample cards", () => {
  it("shows the sample cards and the old checkout while the flag is off", async () => {
    const deck = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    if (deck?.status !== "available") throw new Error("cfa deck missing");
    const html = await page("cfa-level-1-anki-deck");
    expect(html).toContain('id="sample-cards"');
    expect(deck.sampleCards.length).toBeGreaterThanOrEqual(3);
    for (const card of deck.sampleCards) {
      expect(html).toContain(card.imageUrl);
      expect(html).toContain(card.question);
    }
    expect(html).toContain("instant download via Gumroad");
    expect(html).not.toContain("Catalog key from the Gumroad receipt");
    expect(html).not.toContain("/l/uniprep-deck");
    expect(html).toContain("$19");
    const meta = await generateMetadata({ params: Promise.resolve({ slug: "cfa-level-1-anki-deck" }) });
    expect(documentTitle(meta.title)).toContain("$19");
    expect(documentTitle(meta.title)).not.toContain("$23");
  });

  it("keeps those sample cards and adds the key form when the flag is on", async () => {
    const deck = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    if (deck?.status !== "available") throw new Error("cfa deck missing");
    const images = deck.sampleCards.map((card) => card.imageUrl);
    process.env.CATALOG_KEY = "on";
    const html = await page("cfa-level-1-anki-deck");
    expect(html).toContain('id="sample-cards"');
    for (const imageUrl of images) expect(html).toContain(imageUrl);
    expect(html).toContain("https://pixidstudio.gumroad.com/l/uniprep-deck?wanted=true");
    expect(html).toContain("one $23 key downloads every Anki deck and PDF on this site");
    expect(html).toContain('id="catalog-key-cfa-level-1-anki-deck"');
    expect(html).toContain("Download with key");
    expect(html).toContain("$23");
    const meta = await generateMetadata({ params: Promise.resolve({ slug: "cfa-level-1-anki-deck" }) });
    const title = documentTitle(meta.title);
    expect(title).toContain("348 Cards, $23");
    expect(title).not.toContain("$19");
    expect(meta.description).toContain("$23 one-time");
    expect(meta.description).not.toContain("$19");
  });

  it("puts the key on the formula PDF page without dropping its previews", async () => {
    process.env.CATALOG_KEY = "on";
    const deck = getCatalogDeckBySlug("cfa-level-1-formula-reference-2026");
    if (deck?.status !== "available") throw new Error("formula deck missing");
    const html = await page("cfa-level-1-formula-reference-2026");
    expect(html).toContain('id="sample-cards"');
    expect(html).toContain('id="catalog-key-cfa-level-1-formula-reference-2026"');
    for (const card of deck.sampleCards) expect(html).toContain(card.imageUrl);
    expect(html).toContain("/l/uniprep-deck?wanted=true");
  });
});

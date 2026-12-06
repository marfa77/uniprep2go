import { afterEach, describe, expect, it } from "vitest";
import { generateMetadata } from "@/app/decks/[slug]/page";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { offerCatalogKey } from "@/lib/catalog-key";

afterEach(() => {
  delete process.env.CATALOG_KEY;
});

function documentTitle(title: unknown): string {
  if (typeof title === "string") return title;
  if (title && typeof title === "object" && "absolute" in title && typeof title.absolute === "string") {
    return title.absolute;
  }
  return "";
}

describe("deck storefront checkout surfaces", () => {
  it("does not offer catalog-key checkout when the env flag is off", () => {
    const deck = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    if (deck?.status !== "available") throw new Error("cfa deck missing");
    expect(offerCatalogKey(deck)).toBeNull();
  });

  it("still does not merchandise catalog-key checkout when the env flag is on", () => {
    process.env.CATALOG_KEY = "on";
    const deck = getCatalogDeckBySlug("cfa-level-1-anki-deck");
    if (deck?.status !== "available") throw new Error("cfa deck missing");
    expect(offerCatalogKey(deck)).toBeNull();
    const meta = generateMetadata({ params: Promise.resolve({ slug: "cfa-level-1-anki-deck" }) });
    return meta.then((resolved) => {
      expect(documentTitle(resolved.title)).toMatch(/\$25/);
      expect(documentTitle(resolved.title)).not.toContain("$23");
    });
  });

  it("marks legacy formula PDF decks noindex in metadata", async () => {
    process.env.CATALOG_KEY = "on";
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "cfa-level-1-formula-reference-2026" }),
    });
    expect(meta.robots).toMatchObject({ index: false });
    const deck = getCatalogDeckBySlug("cfa-level-1-formula-reference-2026");
    if (deck?.status !== "available") throw new Error("formula deck missing");
    expect(offerCatalogKey(deck)).toBeNull();
  });
});
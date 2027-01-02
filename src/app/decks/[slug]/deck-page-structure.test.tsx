import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import DeckPage, { generateStaticParams } from "@/app/decks/[slug]/page";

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
vi.mock("next/headers", () => ({
  cookies: () => ({
    get: () => undefined,
  }),
}));
vi.mock("@/components/site-header", () => ({ SiteHeader: () => null }));
vi.mock("@/components/dubai-rera/dubai-rera-site-header", () => ({
  DubaiReraSiteHeader: () => null,
}));
vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: async () => ({ examPassActive: false }),
}));

async function html(slug: string) {
  return renderToStaticMarkup(await DeckPage({ params: Promise.resolve({ slug }) }));
}

function order(markup: string, ids: string[]) {
  const positions = ids.map((id) => markup.indexOf(`id="${id}"`));
  return positions;
}

describe("deck page structure", () => {
  it("puts the buy block and samples first, then facts, how it works, FAQ, final CTA, also available", async () => {
    const markup = await html("cfa-level-1-anki-deck");
    const ids = ["deck-hero-cta", "sample-cards", "topic-matrix", "facts", "how-it-works", "exam-facts", "faq", "final-cta", "also-available"];
    const positions = order(markup, ids);
    positions.forEach((position, index) => expect(position, ids[index]).toBeGreaterThan(-1));
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("frames Flanders MO body copy as browser flashcards plus optional apkg (SEO title/H1 unchanged)", async () => {
    const markup = await html("belgium-flanders-mo-anki-deck");
    expect(markup).toContain("Belgium Flanders MO — 300 Dutch Civics Flashcards");
    const heroStart = markup.indexOf('id="deck-hero-cta"');
    const heroEnd = markup.indexOf("</section>", heroStart);
    const hero = markup.slice(heroStart, heroEnd);
    expect(hero).toMatch(/phone browser/i);
    expect(hero).toMatch(/\.apkg/i);
    expect(hero).not.toMatch(/delivered as an Anki/i);
    expect(markup).toContain("no paid AnkiMobile");
  });

  it("lists the Exam Pass contents and one free diagnostic link in the hero", async () => {
    const markup = await html("cfa-level-1-anki-deck");
    const hero = markup.slice(markup.indexOf('id="deck-hero-cta"'), markup.indexOf('id="sample-cards"'));
    expect(hero).toContain("Exam Pass — $25 · lifetime");
    expect(hero).toContain("What&#x27;s inside");
    expect(hero).toContain("Full timed mocks");
    expect(hero).toContain("question flips");
    expect(hero).toContain("Anki .apkg deck");
    expect(hero).toContain("Telegram study in @uniprep2go_bot");
    expect(hero).toMatch(/Not ready\? Take the free \d+-question diagnostic/);
  });

  it("drops the old pre-pitch intro, practice-mock block and Card inspection title", async () => {
    const markup = await html("cfa-level-1-anki-deck");
    expect(markup).not.toContain("Card inspection");
    expect(markup).not.toContain('id="practice-mock"');
    expect(markup).not.toContain("before you buy the deck");
    expect(markup).toContain("Sample cards");
  });

  it("does not repeat exam-facts questions in the FAQ list", async () => {
    const markup = await html("cfa-level-1-anki-deck");
    const faqStart = markup.indexOf('id="faq"');
    if (faqStart === -1) return;
    const faq = markup.slice(faqStart, markup.indexOf('id="final-cta"'));
    const facts = markup.slice(markup.indexOf('id="exam-facts"'), faqStart);
    const faqQuestions = [...faq.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map((m) => m[1]);
    for (const question of faqQuestions) {
      expect(facts).not.toContain(`>${question}</h4>`);
    }
  });

  it("renders every deck page without throwing and with a hero anchor", async () => {
    for (const { slug } of generateStaticParams()) {
      const markup = await html(slug);
      expect(markup, slug).toContain('id="deck-hero-cta"');
    }
  }, 120_000);
});

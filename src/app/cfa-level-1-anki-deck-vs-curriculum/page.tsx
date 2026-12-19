import type { Metadata } from "next";
import Link from "next/link";
import { TrackedCheckoutLink } from "@/components/funnel-tracked-checkout-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDeckPriceLabel, getPricedDeckBySlug } from "@/lib/checkout-pricing";
import { primaryDeck } from "@/lib/decks";
import { withAiMetadata } from "@/lib/llm-meta";
import { leafPageTitle } from "@/lib/seo";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

const metaDescription =
  "CFA Level 1 Anki deck vs official curriculum: when to use 348 flashcards for recall vs CFA Institute readings. Pair both with a free practice test.";

const directAnswer =
  "The CFA Level 1 Anki deck and the official CFA curriculum serve different roles. The deck is a 348-card spaced-repetition tool for fast recall of formulas, definitions, and concepts. The official curriculum is the authoritative source for full learning and exam-standard practice. Use the deck alongside the curriculum, not as a replacement for it.";

const keyTakeaways = [
  {
    topic: "Best for recall",
    deck: "Daily spaced repetition on formulas, definitions, and ethics standards.",
    curriculum: "First-pass learning, worked examples, and Learning Ecosystem practice.",
  },
  {
    topic: "Time per session",
    deck: "10–20 minutes of Anki reviews between study blocks.",
    curriculum: "Longer readings and end-of-reading practice in the official path.",
  },
  {
    topic: "2027 Level I weights",
    deck: "Cards track the published 2027 topic outline (verify on cfainstitute.org).",
    curriculum: "Authoritative weights and LOS — always your source of truth.",
  },
  {
    topic: "Before exam day",
    deck: "Close memory gaps the curriculum already taught once.",
    curriculum: "Full-length mocks and item practice in the Learning Ecosystem.",
  },
] as const;

export const metadata: Metadata = withAiMetadata(
  {
    title: leafPageTitle("CFA L1 Anki Deck vs Curriculum | 2027 Guide"),
    description: metaDescription,
    alternates: {
      canonical: "/cfa-level-1-anki-deck-vs-curriculum",
    },
  },
  {
    aiDescription: directAnswer,
    aiCategory: "exam-prep;cfa-level-1;comparison",
    path: "/cfa-level-1-anki-deck-vs-curriculum",
  },
);

export default async function ComparisonPage() {
  const deck = await getPricedDeckBySlug(primaryDeck.slug);

  if (!deck) {
    return null;
  }

  const rows = deck.comparison ?? [];
  const priceLabel = formatDeckPriceLabel(deck);

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]">
      <SiteHeader />

      <article id="main-content" tabIndex={-1} className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1f3a5f]">Comparison</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          CFA Level 1 Anki deck vs the official curriculum
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f493e]">{directAnswer}</p>
        <p className="mt-4 max-w-3xl text-base leading-7 text-[#4f493e]">
          Run the{" "}
          <Link className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline" href="/mock-exams/cfa-level-1-readiness-check">
            CFA Level 1 practice test
          </Link>{" "}
          after curriculum blocks to see which 2027 topic weights still score below your readiness target.
        </p>

        <h2 className="mt-10 text-2xl font-semibold tracking-tight">Key takeaways</h2>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#18140f]/15 font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
                <th className="px-5 py-3 font-medium">Topic</th>
                <th className="px-5 py-3 font-medium">UniPrep2Go Anki deck</th>
                <th className="px-5 py-3 font-medium">Official CFA curriculum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18140f]/10">
              {keyTakeaways.map((row) => (
                <tr key={row.topic}>
                  <td className="px-5 py-3 font-medium">{row.topic}</td>
                  <td className="px-5 py-3 text-[#4f493e]">{row.deck}</td>
                  <td className="px-5 py-3 text-[#4f493e]">{row.curriculum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 text-2xl font-semibold tracking-tight">Side-by-side comparison</h2>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#18140f]/15 font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
                <th className="px-5 py-4 font-medium">Dimension</th>
                <th className="px-5 py-4 font-medium">UniPrep2Go Anki deck</th>
                <th className="px-5 py-4 font-medium">Official CFA curriculum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18140f]/10">
              {rows.map((row) => (
                <tr key={row.dimension}>
                  <td className="px-5 py-4 font-medium">{row.dimension}</td>
                  <td className="px-5 py-4 text-[#4f493e]">{row.deck}</td>
                  <td className="px-5 py-4 text-[#4f493e]">{row.curriculum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <TrackedCheckoutLink
            className={btnPrimary}
            deckSlug={deck.slug}
            href={deck.checkoutUrl}
            source="comparison_page_cta"
          >
            Buy the deck — {priceLabel}
          </TrackedCheckoutLink>
          <Link
            className={btnSecondary}
            href={`/decks/${deck.slug}`}
          >
            View deck details
          </Link>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}

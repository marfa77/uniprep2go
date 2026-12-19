import { catalogAvailableDecks } from "@/lib/decks";
import { getPricedDeckBySlug } from "@/lib/checkout-pricing";
import { listLiveExamSkus } from "@/lib/exam-sku";
import { storefrontDeckSlug } from "@/lib/exam-pass-materials";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { buildDeckFacts, buildMockExamSkuFacts } from "@/lib/llm-docs";

export const revalidate = 3600;

export function generateStaticParams() {
  const deckSlugs = new Set(catalogAvailableDecks.map((deck) => deck.slug));
  const mockParams = listLiveExamSkus()
    .map((sku) => sku.examSlug)
    .filter((slug): slug is string => Boolean(slug) && !deckSlugs.has(slug))
    .map((slug) => ({ slug }));

  return [
    ...catalogAvailableDecks.map((deck) => ({ slug: deck.slug })),
    ...mockParams,
  ];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const deck = await getPricedDeckBySlug(storefrontDeckSlug(slug));

  if (deck) {
    return Response.json(buildDeckFacts(deck), {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  }

  const mock = getMockExamConfig(slug);
  if (mock?.status === "live") {
    return Response.json(buildMockExamSkuFacts(mock), {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  }

  return Response.json({ error: "Product facts not found" }, { status: 404 });
}
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { renderToReadableStream } from "react-dom/server.edge";
import { describe, expect, it, vi } from "vitest";
import { BlogPostView } from "@/components/blog/blog-post-view";
import { IntentPageView } from "@/components/intent-page";
import { MockExamBreadcrumb } from "@/components/mock-exams/mock-page-enrichment";
import { getListedBlogPosts } from "./blog";
import { resolveDeckPriceForRender } from "./checkout-pricing";
import { availableDecks, getCatalogDeckBySlug } from "./decks";
import { buildFrExamenCiviqueDeckPageJsonLd } from "./fr-examen-civique-jsonld";
import { isFrExamenCiviqueDeckSlug } from "./fr-examen-civique-purchase-path";
import { intentPages } from "./intent-pages";
import { getAllMockExams } from "./mock-exams/configs";
import { buildMockExamPageJsonLd } from "./mock-exams/llm";
import { examPassChargesInEuro } from "./exam-pass-checkout-pricing";
import { getMockSlugForDeckSlug } from "./exam-sku";
import { buildDeckPageJsonLd } from "./product-jsonld";

// The header reads the sign-in cookie, which exists only inside a request.
vi.mock("@/components/site-header", () => ({ SiteHeader: () => null }));

/**
 * Google's rules for structured data, checked on every deck, test and guide:
 * required fields are present, addresses are crawlable, and the text is what the page shows.
 */
type Node = Record<string, unknown>;

function nodes(value: unknown): Node[] {
  if (Array.isArray(value)) return value.flatMap(nodes);
  if (!value || typeof value !== "object") return [];
  return [value as Node, ...Object.values(value).flatMap(nodes)];
}

/** Waits for async parts of the page, such as the header. */
async function renderPage(page: ReactNode) {
  const stream = await renderToReadableStream(page);
  await stream.allReady;
  return new Response(stream).text();
}

const letters = (text: string) =>
  text
    .replace(/&#x27;|&quot;|&amp;|&lt;|&gt;/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, "")
    .toLowerCase();

function visibleText(html: string) {
  return letters(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " "));
}

function checkRules(graph: unknown, where: string) {
  for (const node of nodes(graph)) {
    const type = node["@type"];
    if (type === "BreadcrumbList") {
      const items = node.itemListElement as Node[];
      expect(items.length, where).toBeGreaterThanOrEqual(2);
      items.forEach((item, index) => {
        expect(item.position, where).toBe(index + 1);
        expect(item.name, where).toBeTruthy();
        expect(item.item, where).toMatch(/^https:\/\//);
      });
    }
    if (type === "Quiz") {
      const parts = node.hasPart as Node[] | undefined;
      expect(parts?.length, `${where}: a Quiz needs its questions`).toBeGreaterThan(0);
      for (const part of parts ?? []) {
        expect(part.eduQuestionType, where).toBe("Flashcard");
        expect(part.text, where).toBeTruthy();
        expect((part.acceptedAnswer as Node).text, where).toBeTruthy();
      }
    }
    if (type === "Offer") {
      expect(node.price, where).toBeTypeOf("number");
      const examSlug = getMockSlugForDeckSlug(where) ?? where;
      const expectedCurrency = examPassChargesInEuro({ examSlug }) ? "EUR" : "USD";
      expect(node.priceCurrency, where).toBe(expectedCurrency);
      expect(String(node.url), `${where}: robots.txt blocks /api/stripe`).not.toContain("/api/");
    }
    if (type === "Product") {
      for (const field of ["name", "description", "image", "brand", "sku", "offers"]) {
        expect(node[field], `${where}: ${field}`).toBeTruthy();
      }
      expect(node.sku, where).not.toMatch(/\s/);
    }
    if (type === "Answer") {
      expect(String(node.text), `${where}: raw markdown`).not.toMatch(/\]\(|\*\*/);
    }
  }
}

function checkVisible(html: string, where: string) {
  const text = visibleText(html);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const graph = JSON.parse(json);
    checkRules(graph, where);
    for (const node of nodes(graph)) {
      const shown =
        node["@type"] === "Question" || node["@type"] === "ListItem"
          ? node.name
          : node["@type"] === "Answer"
            ? node.text
            : undefined;
      if (typeof shown === "string") expect(text, `${where}: "${shown}"`).toContain(letters(shown));
    }
  }
}

describe("structured data follows Google's documentation", () => {
  it("holds on every test page, and the breadcrumb matches the visible one", () => {
    for (const config of getAllMockExams()) {
      const graph = buildMockExamPageJsonLd(config)["@graph"];
      checkRules(graph, config.slug);
      const trail = visibleText(renderToStaticMarkup(<MockExamBreadcrumb config={config} />));
      const crumbs = graph.find((node) => node["@type"] === "BreadcrumbList") as { itemListElement: { name: string }[] };
      expect(trail, config.slug).toBe(letters(crumbs.itemListElement.map((crumb) => crumb.name).join("")));
    }
  });

  it("holds on every deck page", () => {
    for (const { slug } of availableDecks) {
      const catalogDeck = getCatalogDeckBySlug(slug);
      if (!catalogDeck) continue;
      const deck = resolveDeckPriceForRender(catalogDeck);
      checkRules(isFrExamenCiviqueDeckSlug(slug) ? buildFrExamenCiviqueDeckPageJsonLd(deck) : buildDeckPageJsonLd(deck), slug);
    }
  });

  it("marks up only visible text in guides, with a time zone in the dates", async () => {
    for (const post of getListedBlogPosts()) {
      const html = await renderPage(await BlogPostView({ post }));
      checkVisible(html, post.slug);
      expect(html, post.slug).toMatch(/"@type":"BlogPosting"/);
      expect(html, post.slug).toMatch(/"datePublished":"\d{4}-\d{2}-\d{2}T[\d:]+\+00:00"/);
    }
  });

  it("marks up only visible text on the topic pages", async () => {
    for (const page of intentPages) {
      const view = await IntentPageView({ page });
      if (view) checkVisible(await renderPage(view), page.slug);
    }
  });
});

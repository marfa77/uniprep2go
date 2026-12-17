import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { buildMockExamPageJsonLd } from "@/lib/mock-exams/llm";
import { biggestGapLabels } from "@/lib/mock-exams/result-upsell";
import { getCivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { civicMockPageUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { civicHeroLine } from "@/lib/mock-exams/civic-mock-landing-surface";
import {
  MockExamBreadcrumb,
  MockExamSnapshot,
} from "@/components/mock-exams/mock-page-enrichment";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";

const LANDING_ENGLISH_CHROME = [
  "Free mocks",
  "Citizenship & naturalization",
  "Have a key?",
  "What this session is",
  "Topic outline",
  "More FAQ",
  "quick answers",
  "25 free · 60 full",
  "Unofficial practice",
  "These sample items mirror",
  "Related exams in this path",
  "About the ",
  "This is an independent readiness diagnostic",
] as const;

describe("civic mock page enrichment", () => {
  it("localizes CCSE gap topic labels in results copy", () => {
    const labels = biggestGapLabels(
      [
        {
          topicId: "constitution",
          topicLabel: "Government & constitution",
          scorePercent: 40,
          targetPercent: 70,
        },
      ],
      {
        mockSlug: "ccse-espana-readiness-check",
        isFreeDiagnostic: false,
        topicResults: [],
      },
    );
    expect(labels[0]).toBe("Gobierno y constitución");
    expect(labels.join(" ")).not.toContain("Government & constitution");
  });

  it("fixes Danish hero line værdidel spelling", () => {
    const line = civicHeroLine("denmark-indfoedsretsproeven-readiness-check");
    expect(line).toContain("værdidel");
    expect(line).not.toContain("værdidelen");
  });

  it.each([
    "ccse-espana-readiness-check",
    "leben-in-deutschland-readiness-check",
    "belgium-flanders-mo-readiness-check",
  ])("JSON-LD offers are localized for %s without changing WebPage title", (slug) => {
    const config = getMockExamConfig(slug)!;
    const graph = buildMockExamPageJsonLd(config)["@graph"];
    const webpage = graph.find((node) => node["@type"] === "WebPage") as {
      name: string;
    };
    const quiz = graph.find((node) => node["@type"] === "Quiz") as {
      offers?: Array<{ name: string; price: number }>;
    };
    expect(webpage.name).toBe(config.title);
    const offers = quiz.offers ?? [];
    expect(offers.length).toBeGreaterThan(0);
    expect(offers[0]?.name).not.toMatch(/^Free \d+-question diagnostic$/);
    expect(offers.some((o) => o.name.includes("Get Exam Pass"))).toBe(false);
    const paid = offers.find((o) => o.price > 0);
    expect(paid?.name).toMatch(/Exam Pass/i);
  });

  it("renders localized breadcrumb and snapshot for Spanish CCSE", () => {
    const config = deepScrubBuyerPayload(getMockExamConfig("ccse-espana-readiness-check")!);
    const locale = civicMockPageUiLocale(config.slug)!;
    const enrichment = getCivicPageEnrichmentCopy(locale);
    const html = renderToStaticMarkup(
      <div>
        <MockExamBreadcrumb config={config} enrichment={enrichment} />
        <MockExamSnapshot config={config} enrichment={enrichment} />
      </div>,
    );
    for (const needle of LANDING_ENGLISH_CHROME) {
      expect(html, `English landing chrome "${needle}"`).not.toContain(needle);
    }
    expect(html).toContain(enrichment.breadcrumbHub);
    expect(enrichment.haveActivationKey).toBe("¿Tiene una clave?");
    expect(html).toContain(enrichment.questionsShortFree(25, 60));
    expect(enrichment.questionsShortFree(25, 60)).not.toContain("free ·");
  });
});
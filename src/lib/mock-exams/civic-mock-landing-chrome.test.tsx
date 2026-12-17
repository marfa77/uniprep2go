import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { OfficialSourceTrustStrip } from "@/components/official-source-trust";
import { SiteFooter } from "@/components/site-footer";
import { MockRelatedExamsSection } from "@/components/mock-exams/mock-page-enrichment";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { buildCivicMockOfficialTrustStrip } from "@/lib/mock-exams/civic-mock-trust-strip";
import { getCivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { getLocalizedCitizenshipExplainer } from "@/lib/mock-exams/citizenship-explainer-locale-data";
import { getMockOfficialResources } from "@/lib/mock-exams/official-resources";
import { getMockSeoProfile } from "@/lib/mock-exams/seo";
import {
  CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG,
  civicMockPageUiLocale,
} from "@/lib/mock-exams/civic-mock-ui-slugs";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { buildCivicMockExamFaqs } from "@/lib/mock-exams/civic-mock-faq";

const LANDING_ENGLISH_LEAKS = [
  "Unofficial practice",
  "This is an independent readiness diagnostic",
  "These sample items mirror",
  "25 free · 60 full",
  "Related exams in this path",
  "About the ",
  "Citizenship & naturalization",
  "Practice tests",
  "Who certifies this exam",
  "What it is, who it is for, how to prepare, official facts and sources",
  "All Citizenship",
  "Browse all",
] as const;

function renderCivicLandingChromeHtml(slug: string): string {
  const config = getMockExamConfig(slug);
  if (!config) throw new Error(`missing ${slug}`);
  const locale = civicMockPageUiLocale(slug)!;
  const enrichment = getCivicPageEnrichmentCopy(locale);
  const explainer = getLocalizedCitizenshipExplainer(slug, locale);
  const official = getMockOfficialResources(config);
  const clientConfig = deepScrubBuyerPayload(config);
  const trustBody = buildCivicMockOfficialTrustStrip(clientConfig, locale, {
    officialFormat: getMockSeoProfile(clientConfig).officialFormat,
    certifier: official.certifier,
  });
  const practiceLabel = explainer?.practiceTestLabel ?? config.shortTitle;
  const examName = config.shortTitle;

  return renderToStaticMarkup(
    <div>
      <OfficialSourceTrustStrip
        compact
        compactBody={trustBody}
        certifier={official.certifier}
        verifyAtUrl="https://example.gov"
        verifyLinkLabel={enrichment.verifyOfficialSiteLabel}
      />
      {explainer?.disclaimer ? <p data-testid="disclaimer">{explainer.disclaimer}</p> : null}
      <p data-testid="sample-lead">{enrichment.sampleSectionLead(practiceLabel)}</p>
      <p data-testid="about-summary">{enrichment.aboutExamSummary(examName)}</p>
      <p data-testid="about-hint">{enrichment.aboutExamHint}</p>
      <MockRelatedExamsSection config={clientConfig} enrichment={enrichment} />
      <SiteFooter chromeLocale={locale} />
    </div>,
  );
}

describe("civic mock landing chrome (non-English)", () => {
  it.each(Object.keys(CIVIC_MOCK_RUNNER_UI_LOCALE_BY_SLUG))(
    "%s renders landing chrome without English leak strings",
    (slug) => {
      const html = renderCivicLandingChromeHtml(slug);
      for (const needle of LANDING_ENGLISH_LEAKS) {
        expect(html, `English leak "${needle}" on ${slug}`).not.toContain(needle);
      }
    },
  );

  it("Wallonie keeps one free-test FAQ after dedupe", () => {
    const config = getMockExamConfig("belgium-wallonie-citoyennete-readiness-check")!;
    const faqs = buildCivicMockExamFaqs(config, "fr");
    const keys = new Set<string>();
    for (const faq of faqs) {
      const key = faq.question
        .trim()
        .toLowerCase()
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .replace(/[^a-z0-9]+/g, " ")
        .split(/\s+/)
        .filter(Boolean)
        .sort()
        .join(" ");
      expect(keys.has(key), `duplicate FAQ key: ${faq.question}`).toBe(false);
      keys.add(key);
    }
    expect(faqs.length).toBeGreaterThanOrEqual(16);
  });
});
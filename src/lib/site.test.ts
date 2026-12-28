import { describe, expect, it } from "vitest";
import { customDeckMailtoUrl, legalLinks, siteConfig } from "./site";

describe("site config", () => {
  it("exposes legal contact and policy links", () => {
    expect(siteConfig.contactEmail).toContain("@");
    expect(siteConfig.googleAnalyticsId).toBe("G-NDF8PVD7N3");
    expect(siteConfig.googleAdsConversionId).toBe("AW-18617395577");
    expect(siteConfig.googleAdsPurchaseLabel).toBe("1b5aCNT4psYdEPnSu61F");
    expect(siteConfig.googleAdsBeginCheckoutLabel).toBe("ehD5CNf4psYdEPnSu61F");
    expect(siteConfig.ahrefsAnalyticsKey).toBe("X11yI8gl/4QXmr55ol2GlA");
    expect(legalLinks.map((link) => link.href)).toEqual([
      "/about",
      "/privacy",
      "/terms",
      "/cookies",
      "/contact",
      "/press",
    ]);
  });

  it("builds a custom deck inquiry mailto link", () => {
    expect(customDeckMailtoUrl()).toBe(
      "mailto:support@uniprep2go.study?subject=Custom%20deck%20inquiry",
    );
  });

  it("uses a site-wide footer disclaimer", () => {
    expect(siteConfig.footerDisclaimer.independence).toContain("independent exam preparation center");
    expect(siteConfig.footerDisclaimer.independence).not.toMatch(/^UniPrep2Go is an independent publisher of supplementary/i);
    expect(siteConfig.footerDisclaimer.trademarks).toContain("CFA Institute");
    expect(siteConfig.footerDisclaimer.trademarks).toContain("FINRA");
  });
});

import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist_Mono, Literata, Source_Sans_3 } from "next/font/google";
import { AttributionBootstrap } from "@/components/attribution-bootstrap";
import { ConsentRegionProvider } from "@/components/consent-region-provider";
import { CookieConsentBanner } from "@/components/cookie-consent-banner";
import { ClarityScripts } from "@/components/clarity-scripts";
import { GtagScripts } from "@/components/gtag-scripts";
import { GoogleAnalytics } from "@/components/google-analytics";
import { PrivacySignalsBootstrap } from "@/components/privacy-signals-bootstrap";
import { SiteOrganizationSchema } from "@/components/site-organization-schema";
import { SkipToContent } from "@/components/skip-to-content";
import { getServerConsentRegion } from "@/lib/consent-region-server";
import { defaultMetadata } from "@/lib/seo";
import "./globals.css";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: "variable",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = defaultMetadata;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const htmlLangHeader = headerList.get("x-html-lang");
  const lang =
    htmlLangHeader === "fr" ? "fr" : htmlLangHeader === "nl" ? "nl-BE" : "en";
  const consentRegion = await getServerConsentRegion();

  return (
    <html
      lang={lang}
      data-consent-region={consentRegion}
      // The Telegram Mini App (/tg) and its SDK set attributes on <html> before hydration.
      suppressHydrationWarning
      className={`${literata.variable} ${sourceSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <GtagScripts />
        <ClarityScripts />
        <ConsentRegionProvider region={consentRegion}>
          <SkipToContent />
          <SiteOrganizationSchema />
          {children}
          <AttributionBootstrap />
          <PrivacySignalsBootstrap />
          <GoogleAnalytics />
          <CookieConsentBanner />
        </ConsentRegionProvider>
      </body>
    </html>
  );
}
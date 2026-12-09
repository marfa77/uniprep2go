import Script from "next/script";
import {
  GOOGLE_CONSENT_DEFAULT,
  GOOGLE_CONSENT_GRANTED,
} from "@/lib/gtag";
import { getServerConsentRegion } from "@/lib/consent-region-server";
import { siteConfig } from "@/lib/site";

/** Loads gtag once site-wide with Consent Mode defaults (updates happen client-side). */
export async function GtagScripts() {
  const region = await getServerConsentRegion();
  const consentDefault = region === "non-eu" ? GOOGLE_CONSENT_GRANTED : GOOGLE_CONSENT_DEFAULT;
  const consentJson = JSON.stringify(consentDefault);
  const adsId = siteConfig.googleAdsConversionId;

  return (
    <>
      <Script id="gtag-bootstrap" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', Object.assign(${consentJson}, { wait_for_update: 500 }));
        `}
      </Script>
      <Script
        id="gtag-js-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-ads-config" strategy="afterInteractive">
        {`
          gtag('js', new Date());
          gtag('config', '${adsId}');
        `}
      </Script>
    </>
  );
}
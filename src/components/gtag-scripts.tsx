import Script from "next/script";
import { siteConfig } from "@/lib/site";

/** Loads gtag once site-wide with Consent Mode defaults (updates happen client-side). */
export function GtagScripts() {
  const adsId = siteConfig.googleAdsConversionId;

  return (
    <>
      <Script id="gtag-bootstrap" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'denied',
            wait_for_update: 500
          });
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
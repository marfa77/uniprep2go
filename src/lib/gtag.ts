import { siteConfig } from "@/lib/site";

export const GOOGLE_CONSENT_DEFAULT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
} as const;

export const GOOGLE_CONSENT_GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
} as const;

export const GOOGLE_CONSENT_DENIED = GOOGLE_CONSENT_DEFAULT;

function safeGtag(...args: unknown[]) {
  try {
    if (typeof window === "undefined") {
      return;
    }
    if (typeof window.gtag !== "function") {
      return;
    }
    window.gtag(...args);
  } catch {
    /* ignore — tracking must not break UX */
  }
}

export function applyGoogleConsentUpdate(granted: boolean) {
  safeGtag("consent", "update", granted ? GOOGLE_CONSENT_GRANTED : GOOGLE_CONSENT_DENIED);
}

export function configureGoogleAnalyticsProperty() {
  safeGtag("config", siteConfig.googleAnalyticsId);
}

export function googleAdsBeginCheckoutSendTo() {
  return `${siteConfig.googleAdsConversionId}/${siteConfig.googleAdsBeginCheckoutLabel}`;
}

export function googleAdsPurchaseSendTo() {
  return `${siteConfig.googleAdsConversionId}/${siteConfig.googleAdsPurchaseLabel}`;
}

const BEGIN_CHECKOUT_MAX_WAIT_MS = 300;

export function waitForBeginCheckoutConversion(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve();
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const timer = window.setTimeout(finish, BEGIN_CHECKOUT_MAX_WAIT_MS);

    try {
      if (typeof window.gtag !== "function") {
        window.clearTimeout(timer);
        finish();
        return;
      }

      window.gtag("event", "conversion", {
        send_to: googleAdsBeginCheckoutSendTo(),
        event_callback: () => {
          window.clearTimeout(timer);
          finish();
        },
      });
    } catch {
      window.clearTimeout(timer);
      finish();
    }
  });
}

export function fireFreeTestStartGtag(examSlug: string) {
  safeGtag("event", "free_test_start", { exam_slug: examSlug });
}

export function fireGoogleAdsPurchaseConversion(input: {
  sessionId: string;
  value: number;
  currency: string;
}) {
  const currency = input.currency.trim().toUpperCase() || "USD";
  safeGtag("event", "conversion", {
    send_to: googleAdsPurchaseSendTo(),
    value: input.value,
    currency,
    transaction_id: input.sessionId,
  });
}
import { parseFunnelEvent } from "@/lib/analytics";
import { getPricedDeckBySlug } from "@/lib/checkout-pricing";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { shouldRecordFunnelEvent } from "@/lib/funnel-filter";
import { recordFunnelEvent } from "@/lib/funnel-store";
import { isPhantomCheckout } from "@/lib/phantom-checkout";
import { isSpoofedBrowserFingerprint } from "@/lib/traffic-bot";
import { rememberFirstPageView } from "@/lib/visitor-first-view";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { isAgentUserAgent } from "@/lib/mock-exams/miss-cohort";
import {
  recordCheckoutClickObservation,
  type CheckoutClickObservation,
} from "@/lib/checkout-click-count-store";
import {
  recordMockStartObservation,
  recordUniqueMockStart,
  type MockStartObservation,
} from "@/lib/mock-exams/mock-start-count-store";
import { parseMockSlugFromSource } from "@/lib/mock-exams/session-mode";
import {
  notifyBankPassCheckoutClick,
  notifyBankPassPaywallView,
  notifyBankPassRedeem,
  notifyCheckoutClick,
  notifyMockPassCheckoutClick,
  notifyMockPassPaywallView,
  notifyMockPassRedeem,
  notifyMockStarted,
} from "@/lib/telegram-notify";

function firstForwardedIp(value: string | null) {
  return value?.split(",")[0]?.trim() || undefined;
}

async function parseEventPayload(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return request.json();
  }

  const text = await request.text();

  if (!text) {
    throw new Error("Funnel event payload is empty");
  }

  return JSON.parse(text) as unknown;
}

export async function POST(request: Request) {
  try {
    const payload = await parseEventPayload(request);
    const event = parseFunnelEvent({
      ...payload,
      acceptLanguage: request.headers.get("accept-language") ?? undefined,
      country: request.headers.get("x-vercel-ip-country") ?? undefined,
      region: request.headers.get("x-vercel-ip-country-region") ?? undefined,
      city: request.headers.get("x-vercel-ip-city") ?? undefined,
      clientIp:
        firstForwardedIp(request.headers.get("x-forwarded-for")) ??
        request.headers.get("x-real-ip") ??
        undefined,
      userAgent: request.headers.get("user-agent") ?? undefined,
    });

    if (isSpoofedBrowserFingerprint(event)) {
      return new Response(null, { status: 204 });
    }

    if (await isPhantomCheckout(event)) {
      return new Response(null, { status: 204 });
    }

    if (
      event.name === "mock_paywall_view" ||
      event.name === "mock_pass_checkout_click" ||
      event.name === "mock_pass_redeem_success" ||
      event.name === "bank_paywall_view" ||
      event.name === "bank_pass_checkout_click" ||
      event.name === "bank_pass_redeem_success"
    ) {
      const mockSlug = event.source?.match(/^mock(?:_result)?:([^:]+)/)?.[1];
      const mock = mockSlug ? getMockExamConfig(mockSlug) : undefined;

      try {
        const sent =
          event.name === "mock_paywall_view"
            ? await notifyMockPassPaywallView(event, mock)
            : event.name === "mock_pass_checkout_click"
              ? await notifyMockPassCheckoutClick(event, mock)
              : event.name === "bank_paywall_view"
                ? await notifyBankPassPaywallView(event, mock)
                : event.name === "bank_pass_checkout_click"
                  ? await notifyBankPassCheckoutClick(event, mock)
                  : event.name === "bank_pass_redeem_success"
                    ? await notifyBankPassRedeem(event, mock)
                    : await notifyMockPassRedeem(event, mock);
        if (!sent) {
          console.warn("[telegram_notify] mock pass alert not sent", {
            name: event.name,
            source: event.source,
          });
        }
      } catch (error) {
        console.error("[telegram_notify] mock pass alert failed", error);
      }
    }

    let mockStartObservation: MockStartObservation | null = null;
    let checkoutClickObservation: CheckoutClickObservation | null = null;

    if (shouldRecordFunnelEvent(event, request)) {
      await rememberFirstPageView(event);
      console.info("[funnel_event]", JSON.stringify(event));
      await recordFunnelEvent(event);
      if (event.name === "checkout_click" && event.deckSlug) {
        try {
          checkoutClickObservation = await recordCheckoutClickObservation(event.deckSlug);
        } catch (error) {
          console.error("[checkout_click_obs] record failed", error);
        }
      }
      if (event.name === "mock_started" && !isAgentUserAgent(event.userAgent)) {
        const startSlug = parseMockSlugFromSource(event.source);
        if (startSlug) {
          try {
            mockStartObservation = await recordMockStartObservation(startSlug);
          } catch (error) {
            console.error("[mock_start_obs] record failed", error);
          }
          if (event.visitorId) {
            try {
              await recordUniqueMockStart({ slug: startSlug, visitorId: event.visitorId });
            } catch (error) {
              console.error("[mock_start_count] record failed", error);
            }
          }
        }
      }
    }

    // After the observation count so Telegram can show “Nth click / Nth start since …”
    if (event.name === "checkout_click") {
      const deck =
        (await getPricedDeckBySlug(event.deckSlug)) ?? getCatalogDeckBySlug(event.deckSlug);

      try {
        const sent = await notifyCheckoutClick(event, deck, checkoutClickObservation);

        if (!sent) {
          console.warn("[telegram_notify] checkout alert not sent", {
            deckSlug: event.deckSlug,
            source: event.source,
          });
        }
      } catch (error) {
        console.error("[telegram_notify] checkout alert failed", error);
      }
    }

    if (event.name === "mock_started") {
      const mockSlug = parseMockSlugFromSource(event.source);
      const mock = mockSlug ? getMockExamConfig(mockSlug) : undefined;

      try {
        const sent = await notifyMockStarted(event, mock, mockStartObservation);

        if (!sent) {
          console.warn("[telegram_notify] mock started alert not sent", {
            deckSlug: event.deckSlug,
            source: event.source,
          });
        }
      } catch (error) {
        console.error("[telegram_notify] mock started alert failed", error);
      }
    }

    return new Response(null, { status: 204 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid funnel event";

    return Response.json({ error: message }, { status: 400 });
  }
}

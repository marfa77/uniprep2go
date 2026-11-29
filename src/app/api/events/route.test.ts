import { describe, expect, it, vi, beforeEach } from "vitest";
import { createFunnelEvent } from "@/lib/analytics";
import { FUNNEL_EXCLUDE_COOKIE } from "@/lib/funnel-exclude";
import { shouldRecordFunnelEvent } from "@/lib/funnel-filter";
import { rememberFirstPageView, resetFirstPageViewsForTests } from "@/lib/visitor-first-view";

const notifyBankPassCheckoutClick = vi.fn(async () => true);
const notifyBankPassPaywallView = vi.fn(async () => true);
const notifyBankPassRedeem = vi.fn(async () => true);
const notifyCheckoutClick = vi.fn(async () => true);
const notifyMockStarted = vi.fn(async () => true);
const notifyMockPassCheckoutClick = vi.fn(async () => true);
const notifyMockPassPaywallView = vi.fn(async () => true);
const notifyMockPassRedeem = vi.fn(async () => true);
const recordFunnelEvent = vi.fn(async () => undefined);
const pricedDeck = {
  slug: "cfa-level-1-anki-deck",
  title: "CFA Level 1 Anki Deck",
  checkoutProvider: "Gumroad",
  checkoutUrl: "https://pixidstudio.gumroad.com/l/ivjmuu?wanted=true",
  price: { amount: 11, currency: "USD" },
};

vi.mock("@/lib/telegram-notify", () => ({
  notifyBankPassCheckoutClick,
  notifyBankPassPaywallView,
  notifyBankPassRedeem,
  notifyCheckoutClick,
  notifyMockStarted,
  notifyMockPassCheckoutClick,
  notifyMockPassPaywallView,
  notifyMockPassRedeem,
}));
vi.mock("@/lib/funnel-store", () => ({ recordFunnelEvent }));
vi.mock("@/lib/mock-exams/mock-start-count-store", () => ({
  recordUniqueMockStart: vi.fn(async () => ({ recorded: true })),
}));
vi.mock("@/lib/checkout-pricing", () => ({
  getPricedDeckBySlug: vi.fn(async () => pricedDeck),
  formatDeckPriceLabel: vi.fn(() => "$11 USD"),
}));
vi.mock("@/lib/decks", () => ({
  getCatalogDeckBySlug: vi.fn(() => pricedDeck),
}));

describe("POST /api/events", () => {
  beforeEach(() => {
    notifyBankPassCheckoutClick.mockClear();
    notifyBankPassPaywallView.mockClear();
    notifyBankPassRedeem.mockClear();
    notifyCheckoutClick.mockClear();
    notifyMockStarted.mockClear();
    notifyMockPassCheckoutClick.mockClear();
    notifyMockPassPaywallView.mockClear();
    notifyMockPassRedeem.mockClear();
    recordFunnelEvent.mockClear();
    resetFirstPageViewsForTests();
  });

  it("drops the SG data-center Chrome fingerprint before stats and Telegram alerts", async () => {
    const { POST } = await import("@/app/api/events/route");
    const body = {
      name: "mock_started",
      deckSlug: "nclex-rn-anki-deck",
      source: "mock:nclex-rn-readiness-check",
      timezone: "Asia/Shanghai",
      screen: "1366x1366",
    };
    const headers = {
      "Content-Type": "application/json",
      "x-vercel-ip-country": "SG",
      "x-forwarded-for": "47.82.10.20",
      "user-agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36",
    };

    const bot = await POST(
      new Request("https://uniprep2go.study/api/events", { method: "POST", headers, body: JSON.stringify(body) }),
    );
    expect(bot.status).toBe(204);
    expect(recordFunnelEvent).not.toHaveBeenCalled();
    expect(notifyMockStarted).not.toHaveBeenCalled();

    const human = await POST(
      new Request("https://uniprep2go.study/api/events", {
        method: "POST",
        headers: { ...headers, "x-vercel-ip-country": "US", "x-forwarded-for": "151.200.1.2" },
        body: JSON.stringify({ ...body, timezone: "America/New_York", screen: "1440x900" }),
      }),
    );
    expect(human.status).toBe(204);
    expect(recordFunnelEvent).toHaveBeenCalledTimes(1);
    expect(notifyMockStarted).toHaveBeenCalledTimes(1);
  });

  it("sends a Telegram DM when Start opens the Mock Pass modal", async () => {
    const { POST } = await import("@/app/api/events/route");
    const response = await POST(
      new Request("https://uniprep2go.study/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-vercel-ip-country": "US" },
        body: JSON.stringify({
          name: "mock_paywall_view",
          deckSlug: "series-63-anki-deck",
          source: "mock:series-63-readiness-check:paywall:landing:free_used",
        }),
      }),
    );

    expect(response.status).toBe(204);
    expect(notifyMockPassPaywallView).toHaveBeenCalledTimes(1);
    expect(notifyMockPassCheckoutClick).not.toHaveBeenCalled();
  });

  it("sends a Telegram DM when the question bank hits the free wall", async () => {
    const { POST } = await import("@/app/api/events/route");
    const response = await POST(
      new Request("https://uniprep2go.study/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-vercel-ip-country": "PT" },
        body: JSON.stringify({
          name: "bank_paywall_view",
          deckSlug: "series-7-anki-deck",
          source: "mock:series-7-readiness-check:bank-paywall",
        }),
      }),
    );

    expect(response.status).toBe(204);
    expect(notifyBankPassPaywallView).toHaveBeenCalledTimes(1);
    expect(notifyMockPassPaywallView).not.toHaveBeenCalled();
    expect(notifyBankPassCheckoutClick).not.toHaveBeenCalled();
  });

  it("sends a Telegram DM when a visitor clicks Mock Pass checkout", async () => {
    const { POST } = await import("@/app/api/events/route");
    const response = await POST(
      new Request("https://uniprep2go.study/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-vercel-ip-country": "US" },
        body: JSON.stringify({
          name: "mock_pass_checkout_click",
          deckSlug: "series-63-anki-deck",
          source: "mock:series-63-readiness-check:pass:checkout:landing",
          destinationUrl: "https://pixidstudio.gumroad.com/l/uniprep-mock-pass?wanted=true",
        }),
      }),
    );

    expect(response.status).toBe(204);
    expect(notifyMockPassCheckoutClick).toHaveBeenCalledTimes(1);
    const [event, mock] = notifyMockPassCheckoutClick.mock.calls[0] as unknown as [
      { name: string },
      { slug: string } | undefined,
    ];
    expect(event.name).toBe("mock_pass_checkout_click");
    expect(mock?.slug).toBe("series-63-readiness-check");
    expect(notifyCheckoutClick).not.toHaveBeenCalled();
  });

  it("sends Telegram checkout alerts even when funnel stats are excluded", async () => {
    process.env.FUNNEL_EXCLUDE_IPS = "5.194.82.128";

    const { POST } = await import("@/app/api/events/route");
    const request = new Request("https://uniprep2go.study/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "5.194.82.128",
        "x-vercel-ip-country": "PT",
        "accept-language": "pt-PT,pt;q=0.9,en;q=0.8",
        cookie: `${FUNNEL_EXCLUDE_COOKIE}=1`,
      },
      body: JSON.stringify({
        name: "checkout_click",
        deckSlug: "cfa-level-1-anki-deck",
        source: "deck_page_cta",
        path: "/decks/cfa-level-1-anki-deck",
        destinationUrl: "https://pixidstudio.gumroad.com/l/ivjmuu?wanted=true",
        browserLanguage: "pt-PT",
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(204);
    expect(notifyCheckoutClick).toHaveBeenCalledTimes(1);
    expect(notifyCheckoutClick.mock.calls[0]?.[2]).toBeNull();
    expect(notifyCheckoutClick.mock.calls[0]?.[0]).toMatchObject({
      country: "PT",
      acceptLanguage: "pt-PT,pt;q=0.9,en;q=0.8",
      clientIp: "5.194.82.128",
      destinationUrl: "https://pixidstudio.gumroad.com/l/ivjmuu?wanted=true",
    });
    expect(recordFunnelEvent).not.toHaveBeenCalled();
    expect(
      shouldRecordFunnelEvent(
        createFunnelEvent({
          name: "checkout_click",
          deckSlug: "cfa-level-1-anki-deck",
        }),
        request,
      ),
    ).toBe(false);

    delete process.env.FUNNEL_EXCLUDE_IPS;
  });

  it("counts a recorded deck checkout click before the Telegram alert", async () => {
    const { POST } = await import("@/app/api/events/route");
    const response = await POST(
      new Request("https://uniprep2go.study/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "203.0.113.50",
          "x-vercel-ip-country": "GB",
        },
        body: JSON.stringify({
          name: "checkout_click",
          deckSlug: "ptcb-pharmacy-technician-anki-deck",
          source: "mock:ptcb-pharmacy-technician-mock:hero:deck",
          path: "/mock-exams/ptcb-pharmacy-technician-mock",
          destinationUrl: "https://pixidstudio.gumroad.com/l/yvifxh?wanted=true",
        }),
      }),
    );

    expect(response.status).toBe(204);
    expect(recordFunnelEvent).toHaveBeenCalledTimes(1);
    expect(notifyCheckoutClick).toHaveBeenCalledTimes(1);
    expect(notifyCheckoutClick.mock.calls[0]?.[2]).toMatchObject({ n: 1 });
  });

  it("sends Telegram alerts for recorded mock starts", async () => {
    const { POST } = await import("@/app/api/events/route");
    const request = new Request("https://uniprep2go.study/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.42",
        "x-vercel-ip-country": "US",
        "accept-language": "en-US,en;q=0.9",
      },
      body: JSON.stringify({
        name: "mock_started",
        deckSlug: "series-7-anki-deck",
        source: "mock:series-7-readiness-check:start",
        path: "/mock-exams/series-7-readiness-check",
        browserLanguage: "en-US",
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(204);
    expect(recordFunnelEvent).toHaveBeenCalledTimes(1);
    expect(notifyMockStarted).toHaveBeenCalledTimes(1);
    expect(notifyMockStarted.mock.calls[0]?.[0]).toMatchObject({
      name: "mock_started",
      deckSlug: "series-7-anki-deck",
      country: "US",
      clientIp: "203.0.113.42",
    });
    expect(notifyMockStarted.mock.calls[0]?.[1]).toMatchObject({
      slug: "series-7-readiness-check",
    });
  });

  it("sends Telegram mock start alerts even when funnel stats are excluded", async () => {
    process.env.FUNNEL_EXCLUDE_IPS = "203.0.113.42";

    const { POST } = await import("@/app/api/events/route");
    const request = new Request("https://uniprep2go.study/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.42",
        "x-vercel-ip-country": "US",
        cookie: `${FUNNEL_EXCLUDE_COOKIE}=1`,
      },
      body: JSON.stringify({
        name: "mock_started",
        deckSlug: "series-7-anki-deck",
        source: "mock:series-7-readiness-check:start",
        path: "/mock-exams/series-7-readiness-check",
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(204);
    expect(notifyMockStarted).toHaveBeenCalledTimes(1);
    expect(recordFunnelEvent).not.toHaveBeenCalled();

    delete process.env.FUNNEL_EXCLUDE_IPS;
  });

  it("does not record funnel stats for bot user agents", async () => {
    const { POST } = await import("@/app/api/events/route");
    const request = new Request("https://uniprep2go.study/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
        "x-vercel-ip-country": "US",
      },
      body: JSON.stringify({
        name: "page_view",
        deckSlug: "sie-exam-anki-deck",
        source: "landing_page",
        path: "/decks/sie-exam-anki-deck",
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(204);
    expect(recordFunnelEvent).not.toHaveBeenCalled();
  });

  it("drops headless, Hetzner, and instant checkout clicks before stats and Telegram", async () => {
    const { POST } = await import("@/app/api/events/route");
    const postCheckout = (body: Record<string, unknown>, ip: string) =>
      POST(
        new Request("https://uniprep2go.study/api/events", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": ip,
            "x-vercel-ip-country": "DE",
            "user-agent":
              "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          },
          body: JSON.stringify(body),
        }),
      );

    await rememberFirstPageView({
      name: "page_view",
      visitorId: "vis_webdriver",
      occurredAt: new Date(Date.now() - 60_000).toISOString(),
    });
    const webdriver = await postCheckout(
      {
        name: "checkout_click",
        deckSlug: "cfa-level-1-anki-deck",
        visitorId: "vis_webdriver",
        webdriver: true,
      },
      "151.200.1.2",
    );
    expect(webdriver.status).toBe(204);

    await rememberFirstPageView({
      name: "page_view",
      visitorId: "vis_hetzner",
      occurredAt: new Date(Date.now() - 60_000).toISOString(),
    });
    const hetzner = await postCheckout(
      {
        name: "checkout_intent",
        deckSlug: "cfa-level-1-anki-deck",
        visitorId: "vis_hetzner",
      },
      "95.217.10.10",
    );
    expect(hetzner.status).toBe(204);

    await rememberFirstPageView({
      name: "page_view",
      visitorId: "vis_fast",
      occurredAt: new Date(Date.now() - 1000).toISOString(),
    });
    const fast = await postCheckout(
      {
        name: "checkout_click",
        deckSlug: "cfa-level-1-anki-deck",
        visitorId: "vis_fast",
      },
      "151.200.1.2",
    );
    expect(fast.status).toBe(204);

    expect(recordFunnelEvent).not.toHaveBeenCalled();
    expect(notifyCheckoutClick).not.toHaveBeenCalled();
  });

  it("records a checkout after the visitor has been on the page", async () => {
    const { POST } = await import("@/app/api/events/route");
    await rememberFirstPageView({
      name: "page_view",
      visitorId: "vis_human",
      occurredAt: new Date(Date.now() - 20_000).toISOString(),
    });

    const response = await POST(
      new Request("https://uniprep2go.study/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "151.200.1.2",
          "x-vercel-ip-country": "US",
        },
        body: JSON.stringify({
          name: "checkout_click",
          deckSlug: "cfa-level-1-anki-deck",
          visitorId: "vis_human",
          source: "deck_page_cta",
        }),
      }),
    );

    expect(response.status).toBe(204);
    expect(recordFunnelEvent).toHaveBeenCalledTimes(1);
    expect(notifyCheckoutClick).toHaveBeenCalledTimes(1);
  });

  it("still records a Hetzner page view", async () => {
    const { POST } = await import("@/app/api/events/route");
    const response = await POST(
      new Request("https://uniprep2go.study/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "95.217.10.10",
          "x-vercel-ip-country": "DE",
        },
        body: JSON.stringify({
          name: "page_view",
          deckSlug: "cfa-level-1-anki-deck",
          visitorId: "vis_hetzner_view",
        }),
      }),
    );

    expect(response.status).toBe(204);
    expect(recordFunnelEvent).toHaveBeenCalledTimes(1);
    expect(notifyCheckoutClick).not.toHaveBeenCalled();
  });
});

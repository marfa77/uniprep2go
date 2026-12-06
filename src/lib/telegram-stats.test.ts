import { describe, expect, it } from "vitest";
import { emptyAggregate } from "./funnel-aggregates";
import { emptyVisitorMetrics } from "./visitor-metrics";
import {
  shouldResetAllStats,
  shouldResetStats,
  shouldReturnStats,
  shouldSyncPrices,
  splitTelegramMessages,
  toTelegramStatsMessage,
  toTelegramStatsMessages,
  toTelegramResetAllMessage,
  toTelegramSyncMessage,
  computeGrowthSignal,
  formatSearchAndLlmTopPages,
  formatSevenDayDynamics,
  formatTodayTopPages,
  formatThreadsSection,
  formatYesterdaySection,
  rankWeeklyMockAndAnkiVisits,
} from "./telegram-stats";
import type { FunnelStats } from "./funnel-store";
import type { FunnelEvent } from "./analytics";

const sampleStats: FunnelStats = {
  ...emptyAggregate(),
  totalEvents: 7,
  byEvent: {
    page_view: 3,
    exam_facts_view: 0,
    product_facts_view: 1,
    topic_matrix_view: 1,
    sample_cards_view: 0,
    positioning_view: 0,
    catalog_view: 0,
    faq_view: 0,
    checkout_intent: 1,
    checkout_click: 1,
    mock_landing_view: 1,
    mock_started: 1,
    mock_question_answered: 0,
    mock_completed: 0,
    mock_result_view: 0,
    mock_pass_verdict: 0,
    mock_no_pass_verdict: 0,
    mock_unlock_interest: 1,
    deck_waitlist_interest: 0,
    mock_deck_cta_click: 0,
    mock_checkout_placeholder_click: 0,
    mock_paywall_view: 0,
    mock_pass_checkout_click: 0,
    mock_pass_redeem_success: 0,
    mock_pass_attempt_used: 0,
    bank_carousel_view: 0,
    bank_card_reveal: 0,
    bank_paywall_view: 0,
    bank_pass_checkout_click: 0,
    bank_pass_redeem_success: 0,
  },
  byDeck: { "cfa-level-1-anki-deck": 7, "frm-part-1-anki-deck": 2 },
  bySource: {
    hero_cta: 1,
    deck_page: 2,
    "mock:cfa-level-1-readiness-check:landing": 1,
    "mock:cfa-level-1-readiness-check:start:exam": 2,
    "mock:cfa-level-1-readiness-check:start:learn": 1,
    "mock:cfa-level-1-readiness-check:unlock_interest": 1,
  },
  byCountry: { US: 5, PT: 2 },
  byLanguage: { "en-US": 4, "pt-PT": 2 },
  byReferrer: { "google.com": 4, "chatgpt.com": 2 },
  recentEvents: [],
  startedAt: "2026-05-31T15:00:00.000Z",
  updatedAt: "2026-06-10T15:10:00.000Z",
  lifetime: emptyAggregate(),
  visitors: {
    ...emptyVisitorMetrics(),
    lifetimeUnique: 128,
    periodUnique: 23,
    periodNew: 18,
    periodReturning: 5,
    periodByChannel: {
      google: 12,
      bing: 0,
      chatgpt: 4,
      llm: 3,
      direct: 5,
      other: 2,
    },
    dailyUnique: {
      "2026-06-04": 0,
      "2026-06-05": 10,
      "2026-06-06": 19,
      "2026-06-07": 9,
      "2026-06-08": 22,
      "2026-06-09": 23,
      "2026-06-10": 0,
    },
    dailyPageViews: {
      "2026-06-04": 0,
      "2026-06-05": 114,
      "2026-06-06": 169,
      "2026-06-07": 156,
      "2026-06-08": 210,
      "2026-06-09": 88,
      "2026-06-10": 0,
    },
    products: {
      "cfa-level-1-anki-deck": { visitors: 14, intents: 2, completions: 0, conversions: 1 },
      "mock:cfa-level-1-readiness-check": { visitors: 8, intents: 3, completions: 1, conversions: 0 },
    },
    paths: {
      "/decks/cfa-level-1-anki-deck": 14,
      "/mock-exams/cfa-level-1-readiness-check": 8,
      "/": 9,
    },
    pathsByChannel: {
      google: {},
      bing: {},
      chatgpt: {},
      llm: {},
      direct: {},
      other: {},
    },
    periodByCountry: { US: 12, PT: 4, DE: 2 },
    dailySnapshots: {
      "2026-06-09": {
        unique: 23,
        pageViews: 88,
        paths: {
          "/decks/cfa-level-1-anki-deck": { unique: 8, views: 12 },
          "/mock-exams/cfa-level-1-readiness-check": { unique: 5, views: 9 },
          "/": { unique: 5, views: 7 },
        },
        byChannel: {
          google: 4,
          bing: 0,
          chatgpt: 2,
          llm: 1,
          direct: 12,
          other: 4,
        },
        byCountry: { US: 10, DE: 3 },
      },
      "2026-06-08": {
        unique: 22,
        pageViews: 210,
        paths: { "/": { unique: 9, views: 15 } },
        byChannel: { google: 3, bing: 0, chatgpt: 1, llm: 0, direct: 14, other: 4 },
        byCountry: { US: 8 },
      },
    },
  },
  storage: "redis",
};

describe("telegram stats", () => {
  it("recognizes stats commands", () => {
    expect(shouldReturnStats("stats")).toBe(true);
    expect(shouldReturnStats("/stats")).toBe(true);
    expect(shouldReturnStats("/stats@mariccol_bot")).toBe(true);
    expect(shouldReturnStats("/stats@uniprep2go_bot")).toBe(true);
    expect(shouldReturnStats("hello")).toBe(false);
  });

  it("recognizes sync commands", () => {
    expect(shouldSyncPrices("sync")).toBe(true);
    expect(shouldSyncPrices("/sync")).toBe(true);
    expect(shouldSyncPrices("/sync@mariccol_bot")).toBe(true);
    expect(shouldSyncPrices("/sync@uniprep2go_bot")).toBe(true);
    expect(shouldSyncPrices("/stats")).toBe(false);
  });

  it("recognizes period stats reset commands", () => {
    expect(shouldResetStats("/reset-stats@mariccol_bot")).toBe(true);
    expect(shouldResetStats("/reset-stats@uniprep2go_bot")).toBe(true);
  });

  it("recognizes full stats reset commands", () => {
    expect(shouldResetAllStats("reset-all-stats")).toBe(true);
    expect(shouldResetAllStats("/reset-all-stats")).toBe(true);
    expect(shouldResetAllStats("/reset-all-stats@mariccol_bot")).toBe(true);
    expect(shouldResetAllStats("/reset-all-stats@uniprep2go_bot")).toBe(true);
    expect(shouldResetAllStats("/stats")).toBe(false);
    expect(toTelegramResetAllMessage()).toContain("all stats reset");
  });

  it("formats price sync results for Telegram", () => {
    const message = toTelegramSyncMessage({
      synced: 35,
      gumroad: 13,
      lemon: 0,
      failed: 22,
      errors: [],
    });

    expect(message).toContain("UniPrep2Go price sync complete");
    expect(message).toContain("Synced: 35");
    expect(message).toContain("Gumroad: 13");
    expect(message).toContain("Failed: 22");
    expect(message).toContain("Errors: none");
  });

  it("formats a growth card that reads as a full story", () => {
    const now = new Date("2026-06-10T12:00:00.000Z");
    const messages = toTelegramStatsMessages(sampleStats, now);
    const message = toTelegramStatsMessage(sampleStats, now);

    expect(messages).toHaveLength(1);
    expect(message).toContain("UniPrep2Go · growth card · UTC · 10.06");
    expect(message).toContain("▸ Now");
    expect(message).toContain("Lifetime 128u · period 23u");
    expect(message).toContain("Money path so far:");
    expect(message).toContain("▸ Today · 10.06 UTC");
    expect(message).toContain("▸ Yesterday · 09.06 UTC");
    expect(message).toContain("23u · 88v");
    expect(message).toContain("/decks/cfa-level-1-anki-deck — 12v (8u)");
    expect(message).toContain("▸ Period money");
    expect(message).toContain("Top mocks (7d visits):");
    expect(message).toContain("Top Anki (7d visits):");
    expect(message).toContain("/mock-exams/cfa-level-1-readiness-check — 9v (5u)");
    expect(message).toContain("/decks/cfa-level-1-anki-deck — 12v (8u)");
    expect(message).not.toContain("14 view → 2 intent");
    expect(message).toContain("▸ Acquisition");
    expect(message).toContain("▸ Threads · @uniprep2go");
    expect(message).toContain("No tagged Threads clicks yet.");
    expect(message).toContain("▸ Week · unique / views per UTC day");
    expect(message).toContain("← yesterday");
    expect(message).toContain("redis · lifetime 128u");
    expect(message).not.toContain("Top pages (period):");
    expect(message).not.toContain("Динамика 7 дней");
  });

  it("cuts bot-burst yesterday out of the story card", () => {
    const paths: Record<string, { unique: number; views: number }> = {};
    for (let index = 0; index < 120; index += 1) {
      paths[`/path-${index}`] = { unique: 1, views: 2 };
    }

    const block = formatYesterdaySection(
      {
        ...sampleStats,
        visitors: {
          ...sampleStats.visitors,
          dailyUnique: {
            ...sampleStats.visitors.dailyUnique,
            "2026-06-09": 477,
            "2026-06-08": 13,
          },
          dailyPageViews: {
            ...sampleStats.visitors.dailyPageViews,
            "2026-06-09": 898,
            "2026-06-08": 26,
          },
          dailySnapshots: {
            "2026-06-09": {
              unique: 477,
              pageViews: 898,
              paths,
              byChannel: { google: 0, bing: 0, chatgpt: 0, llm: 0, direct: 475, other: 2 },
              byCountry: { SG: 458, CN: 9, US: 6 },
            },
            "2026-06-08": {
              unique: 13,
              pageViews: 26,
              paths: { "/": { unique: 5, views: 8 } },
              byChannel: { google: 2, bing: 0, chatgpt: 0, llm: 1, direct: 8, other: 2 },
              byCountry: { US: 7, DE: 3 },
            },
          },
        },
      },
      new Date("2026-06-10T12:00:00.000Z"),
    );

    expect(block).toContain("Cut bot burst");
    expect(block).toContain("Raw scraped 477u / 898v");
    expect(block).toContain("Human baseline: 08.06 · 13u / 26v");
    expect(block).not.toContain("Top paths:");
    expect(block).not.toContain("Sources: Google 0");
  });

  it("formats Google and LLM top pages from recent events", () => {
    const recentEvents: FunnelEvent[] = [
      {
        eventId: "g1",
        name: "page_view",
        deckSlug: "us-citizenship-anki-deck",
        occurredAt: "2026-06-10T10:00:00.000Z",
        visitorId: "g-v1",
        path: "/blog/us-naturalization-civics-test-100-questions-only-10",
        referrer: "https://www.google.com/",
      },
      {
        eventId: "g2",
        name: "page_view",
        deckSlug: "us-citizenship-anki-deck",
        occurredAt: "2026-06-10T10:05:00.000Z",
        visitorId: "g-v2",
        path: "/blog/us-naturalization-civics-test-100-questions-only-10",
        referrer: "https://www.google.com/search?q=us+citizenship",
      },
      {
        eventId: "g3",
        name: "mock_landing_view",
        deckSlug: "citizenship-naturalization-anki-bundle",
        occurredAt: "2026-06-10T10:10:00.000Z",
        visitorId: "g-v3",
        path: "/mock-exams/us-citizenship-readiness-check",
        referrer: "https://google.com/",
      },
      {
        eventId: "b1",
        name: "mock_landing_view",
        deckSlug: "ascp-mls-anki-deck",
        occurredAt: "2026-06-10T10:20:00.000Z",
        visitorId: "b-v1",
        path: "/mock-exams/ascp-mls-readiness-check",
        referrer: "https://www.bing.com/",
      },
      {
        eventId: "c1",
        name: "page_view",
        deckSlug: "czech-a2-cce-anki-deck",
        occurredAt: "2026-06-10T11:00:00.000Z",
        visitorId: "c-v1",
        path: "/blog/czech-cce-language-vs-realie-civics-two-exams",
        referrer: "https://chatgpt.com/",
      },
      {
        eventId: "l1",
        name: "page_view",
        deckSlug: "czech-a2-cce-anki-deck",
        occurredAt: "2026-06-10T11:05:00.000Z",
        visitorId: "l-v1",
        path: "/blog/czech-citizenship-exam-zkouska-z-realii-complete-guide",
        referrer: "https://www.perplexity.ai/",
      },
      {
        eventId: "d1",
        name: "page_view",
        deckSlug: "cfa-level-1-anki-deck",
        occurredAt: "2026-06-10T12:00:00.000Z",
        visitorId: "d-v1",
        path: "/decks/cfa-level-1-anki-deck",
      },
    ];

    const block = formatSearchAndLlmTopPages({
      ...sampleStats,
      recentEvents,
    });

    expect(block).toContain("Top pages (Google · recent):");
    expect(block).toContain(
      "/blog/us-naturalization-civics-test-100-questions-only-10 — 2 (2u)",
    );
    expect(block).toContain("/mock-exams/us-citizenship-readiness-check — 1 (1u)");
    expect(block).toContain("Top pages (Bing · recent):");
    expect(block).toContain("/mock-exams/ascp-mls-readiness-check — 1 (1u)");
    expect(block).toContain("Top pages (LLM · ChatGPT+LLM · recent):");
    expect(block).toContain("/blog/czech-cce-language-vs-realie-civics-two-exams — 1 (1u)");
    expect(block).toContain(
      "/blog/czech-citizenship-exam-zkouska-z-realii-complete-guide — 1 (1u)",
    );
    expect(block).not.toContain("/decks/cfa-level-1-anki-deck");
  });

  it("prefers period path∩channel ranks over all-time when period has data", () => {
    const block = formatSearchAndLlmTopPages({
      ...sampleStats,
      recentEvents: [],
      visitors: {
        ...sampleStats.visitors,
        lifetimeByChannel: {
          google: 20,
          bing: 0,
          chatgpt: 6,
          llm: 4,
          direct: 5,
          other: 2,
        },
        lifetimePathsByChannel: {
          google: {
            "/decks/california-real-estate-exam-anki-deck": 8,
            "/decks/cfa-level-1-anki-deck": 5,
          },
          bing: {},
          chatgpt: {
            "/decks/frm-part-1-anki-deck": 3,
          },
          llm: {
            "/decks/bench-energy-metal-trader-anki-deck": 2,
          },
          direct: {},
          other: {},
        },
        pathsByChannel: {
          google: {
            "/blog/us-naturalization-civics-test-100-questions-only-10": 5,
          },
          bing: {},
          chatgpt: {
            "/blog/czech-cce-language-vs-realie-civics-two-exams": 2,
          },
          llm: {},
          direct: {},
          other: {},
        },
      },
    });

    expect(block).toContain("Top pages (Google · period):");
    expect(block).toContain("/blog/us-naturalization-civics-test-100-questions-only-10 — 5u");
    expect(block).toContain("Top pages (LLM · ChatGPT+LLM · period):");
    expect(block).toContain("/blog/czech-cce-language-vs-realie-civics-two-exams — 2u");
    // All-time still shown as secondary when leader differs
    expect(block).toContain("Top pages (Google · all-time):");
    expect(block).toContain("/decks/california-real-estate-exam-anki-deck — 8u");
  });

  it("falls back to all-time when period is empty, and still shows recent when present", () => {
    const recentEvents: FunnelEvent[] = [
      {
        eventId: "g1",
        name: "page_view",
        deckSlug: "sie-exam-anki-deck",
        occurredAt: "2026-08-14T10:00:00.000Z",
        visitorId: "g-new",
        path: "/mock-exams/sie-full-mock",
        referrer: "https://www.google.com/",
      },
    ];

    const block = formatSearchAndLlmTopPages({
      ...sampleStats,
      recentEvents,
      visitors: {
        ...sampleStats.visitors,
        pathsByChannel: {
          google: {},
          bing: {},
          chatgpt: {},
          llm: {},
          direct: {},
          other: {},
        },
        lifetimePathsByChannel: {
          google: {
            "/decks/california-real-estate-exam-anki-deck": 2,
          },
          bing: {},
          chatgpt: {
            "/decks/frm-part-1-anki-deck": 1,
          },
          llm: {},
          direct: {},
          other: {},
        },
      },
    });

    expect(block).toContain("Top pages (Google · all-time):");
    expect(block).toContain("/decks/california-real-estate-exam-anki-deck — 2u");
    expect(block).toContain("Top pages (Google · recent):");
    expect(block).toContain("/mock-exams/sie-full-mock");
  });

  it("falls back to period path∩channel ranks when all-time is empty", () => {
    const block = formatSearchAndLlmTopPages({
      ...sampleStats,
      recentEvents: [],
      visitors: {
        ...sampleStats.visitors,
        pathsByChannel: {
          google: {
            "/blog/us-naturalization-civics-test-100-questions-only-10": 5,
            "/mock-exams/us-citizenship-readiness-check": 3,
          },
          bing: {},
          chatgpt: {
            "/blog/czech-cce-language-vs-realie-civics-two-exams": 2,
          },
          llm: {
            "/blog/czech-citizenship-exam-zkouska-z-realii-complete-guide": 1,
          },
          direct: {},
          other: {},
        },
      },
    });

    expect(block).toContain("Top pages (Google · period):");
    expect(block).toContain(
      "/blog/us-naturalization-civics-test-100-questions-only-10 — 5u",
    );
    expect(block).toContain("Top pages (LLM · ChatGPT+LLM · period):");
    expect(block).toContain("/blog/czech-cce-language-vs-realie-civics-two-exams — 2u");
  });

  it("keeps Google channel sticky across wiped later page views in the recent window", () => {
    const recentEvents: FunnelEvent[] = [
      {
        eventId: "g1",
        name: "page_view",
        deckSlug: "us-citizenship-anki-deck",
        occurredAt: "2026-06-10T10:00:00.000Z",
        visitorId: "g-v1",
        path: "/blog/us-naturalization-civics-test-100-questions-only-10",
        referrer: "https://www.google.com/",
      },
      {
        eventId: "g1b",
        name: "page_view",
        deckSlug: "citizenship-naturalization-anki-bundle",
        occurredAt: "2026-06-10T10:02:00.000Z",
        visitorId: "g-v1",
        path: "/mock-exams/us-citizenship-readiness-check",
        referrer: "https://uniprep2go.study/blog/us-naturalization-civics-test-100-questions-only-10",
      },
    ];

    const block = formatSearchAndLlmTopPages({
      ...sampleStats,
      recentEvents,
    });

    expect(block).toContain("/mock-exams/us-citizenship-readiness-check — 1 (1u)");
  });

  it("formats today's top pages from recent events", () => {
    const now = new Date("2026-06-10T18:00:00.000Z");
    const recentEvents: FunnelEvent[] = [
      {
        eventId: "1",
        name: "page_view",
        deckSlug: "cfa-level-1-anki-deck",
        occurredAt: "2026-06-10T10:00:00.000Z",
        visitorId: "v1",
        path: "/decks/cfa-level-1-anki-deck",
      },
      {
        eventId: "2",
        name: "page_view",
        deckSlug: "cfa-level-1-anki-deck",
        occurredAt: "2026-06-10T11:00:00.000Z",
        visitorId: "v1",
        path: "/decks/cfa-level-1-anki-deck",
      },
      {
        eventId: "3",
        name: "mock_landing_view",
        deckSlug: "cfa-level-1-anki-deck",
        occurredAt: "2026-06-10T12:00:00.000Z",
        visitorId: "v2",
        path: "/mock-exams/cfa-level-1-readiness-check",
      },
      {
        eventId: "4",
        name: "page_view",
        deckSlug: "sie-exam-anki-deck",
        occurredAt: "2026-06-09T23:00:00.000Z",
        visitorId: "v3",
        path: "/",
      },
    ];

    const block = formatTodayTopPages(
      {
        ...sampleStats,
        recentEvents,
        visitors: {
          ...sampleStats.visitors,
          dailyUnique: { ...sampleStats.visitors.dailyUnique, "2026-06-10": 2 },
          dailyPageViews: { ...sampleStats.visitors.dailyPageViews, "2026-06-10": 3 },
        },
      },
      6,
      now,
    );

    expect(block).toContain("Top pages (today · 10.06 · 2 unique / 3 views):");
    expect(block).toContain("/decks/cfa-level-1-anki-deck — 2 (1u)");
    expect(block).toContain("/mock-exams/cfa-level-1-readiness-check — 1 (1u)");
    expect(block).not.toContain("\n- / —");
  });

  it("falls back to visit counts when unique country data is missing", () => {
    const message = toTelegramStatsMessage({
      ...sampleStats,
      byCountry: { US: 45, PT: 12 },
      visitors: {
        ...sampleStats.visitors,
        periodByCountry: {},
      },
    });

    expect(message).toContain("US 45 · PT 12 (visits)");
  });

  it("formats the 7-day dynamics block with daily totals", () => {
    const block = formatSevenDayDynamics(
      sampleStats.visitors.dailyUnique,
      sampleStats.visitors.dailyPageViews,
      7,
      new Date("2026-06-10T12:00:00.000Z"),
      sampleStats.visitors.dailySnapshots,
    );

    expect(block).toContain("▸ Week · unique / views per UTC day");
    expect(block).toContain("04.06:  0u /   0v ·");
    expect(block).toContain("05.06: 10u / 114v ▪▪▪▪▪▪▪▪▪▪");
    expect(block).toContain("09.06: 23u /  88v");
    expect(block).toContain("← yesterday");
    expect(block).toContain("Σ7d:");
    expect(block).toContain("vs prior 7d:");
    expect(block).not.toContain("(bot bursts excluded)");
    expect(block).not.toContain("(bot bursts excluded from Σ)");
  });

  it("excludes bot-burst days from 7d growth totals", () => {
    const now = new Date("2026-09-18T12:00:00.000Z");
    const paths: Record<string, { unique: number; views: number }> = {};

    for (let index = 0; index < 120; index += 1) {
      paths[`/decks/path-${index}`] = { unique: 1, views: 2 };
    }

    const dailyUnique: Record<string, number> = {
      "2026-09-12": 6,
      "2026-09-13": 13,
      "2026-09-14": 15,
      "2026-09-15": 9,
      "2026-09-16": 13,
      "2026-09-17": 477,
      "2026-09-18": 5,
    };
    const dailyPageViews: Record<string, number> = {
      "2026-09-12": 13,
      "2026-09-13": 19,
      "2026-09-14": 29,
      "2026-09-15": 17,
      "2026-09-16": 26,
      "2026-09-17": 898,
      "2026-09-18": 9,
    };
    const dailySnapshots = {
      "2026-09-17": {
        unique: 477,
        pageViews: 898,
        paths,
        byChannel: { google: 0, bing: 0, chatgpt: 0, llm: 0, direct: 475, other: 2 },
        byCountry: { SG: 458, CN: 9, US: 6 },
      },
    };

    const block = formatSevenDayDynamics(dailyUnique, dailyPageViews, 7, now, dailySnapshots);

    expect(block).toContain("17.09:  — bot (477u/898v raw) ← yesterday · bot cut");
    expect(block).toContain("Σ7d: 61u");
    expect(block).toContain("(bot bursts excluded from Σ)");
    expect(block).toContain("Filtered bot burst: 17.09 raw 477u/898v");
    expect(block).not.toContain("Σ7d: 538 unique");
  });

  it("computes growth vs prior week", () => {
    const signal = computeGrowthSignal(
      {
        "2026-06-04": 0,
        "2026-06-05": 10,
        "2026-06-06": 19,
        "2026-06-07": 9,
        "2026-06-08": 22,
        "2026-06-09": 23,
        "2026-06-10": 0,
        "2026-06-03": 2,
        "2026-06-02": 2,
        "2026-06-01": 2,
        "2026-05-31": 2,
        "2026-05-30": 2,
        "2026-05-29": 2,
        "2026-05-28": 2,
      },
      new Date("2026-06-10T12:00:00.000Z"),
    );

    expect(signal.label).toContain("↑ growing");
  });

  it("ranks top 10 mocks and top 10 Anki by last-7-day visits, not period totals", () => {
    const now = new Date("2026-06-10T12:00:00.000Z");
    const paths: Record<string, { unique: number; views: number }> = {};
    for (let index = 1; index <= 12; index += 1) {
      paths[`/mock-exams/mock-${index}`] = { unique: 3, views: 120 - index };
      paths[`/decks/deck-${index}`] = { unique: 3, views: 80 - index };
    }
    paths["/mock-exams/one-off"] = { unique: 2, views: 400 };
    paths["/decks/one-off"] = { unique: 1, views: 300 };
    const message = toTelegramStatsMessage(
      {
        ...sampleStats,
        visitors: {
          ...sampleStats.visitors,
          products: {
            "stale-lifetime-anki": { visitors: 999, intents: 0, completions: 0, conversions: 0 },
            "mock:stale-lifetime-mock": { visitors: 888, intents: 0, completions: 0, conversions: 0 },
          },
          dailySnapshots: {
            "2026-06-09": {
              unique: 20,
              pageViews: 400,
              paths,
              byChannel: { google: 2, bing: 0, chatgpt: 0, llm: 0, direct: 18, other: 0 },
              byCountry: { US: 20 },
            },
          },
        },
      },
      now,
    );

    expect(message).toContain("Top mocks (7d visits):");
    expect(message).toContain("Top Anki (7d visits):");
    expect(message).toContain("/mock-exams/mock-1 — 119v (3u)");
    expect(message).toContain("/mock-exams/mock-10 — 110v (3u)");
    expect(message).not.toContain("/mock-exams/mock-11");
    const mocksBlock = message.slice(message.indexOf("Top mocks (7d visits):"), message.indexOf("Top Anki (7d visits):"));
    const ankiBlock = message.slice(message.indexOf("Top Anki (7d visits):"), message.indexOf("▸ Acquisition"));
    expect(mocksBlock).not.toContain("/mock-exams/one-off");
    expect(ankiBlock).not.toContain("/decks/one-off");
    expect(message).toContain("/decks/deck-1 — 79v (3u)");
    expect(message).toContain("/decks/deck-10 — 70v (3u)");
    expect(message).not.toContain("/decks/deck-11");
    expect(ankiBlock).not.toContain("/decks/one-off");
    expect(message).not.toContain("stale-lifetime");
    expect(message).toContain("- …and 2 more mocks");
    expect(message).toContain("- …and 2 more Anki");
  });

  it("sums mock and Anki visits across the last 7 UTC days", () => {
    const now = new Date("2026-06-10T12:00:00.000Z");
    const ranked = rankWeeklyMockAndAnkiVisits(
      {
        ...sampleStats,
        visitors: {
          ...sampleStats.visitors,
          dailySnapshots: {
            "2026-06-09": {
              unique: 10,
              pageViews: 20,
              paths: {
                "/mock-exams/aha-bls-provider-readiness-check": { unique: 3, views: 5 },
                "/decks/series-63-anki-deck": { unique: 2, views: 4 },
              },
              byChannel: { google: 1, bing: 0, chatgpt: 0, llm: 0, direct: 9, other: 0 },
              byCountry: { US: 10 },
            },
            "2026-06-04": {
              unique: 8,
              pageViews: 16,
              paths: {
                "/mock-exams/aha-bls-provider-readiness-check": { unique: 2, views: 3 },
                "/decks/series-63-anki-deck": { unique: 4, views: 6 },
              },
              byChannel: { google: 1, bing: 0, chatgpt: 0, llm: 0, direct: 7, other: 0 },
              byCountry: { US: 8 },
            },
            "2026-05-20": {
              unique: 50,
              pageViews: 90,
              paths: {
                "/mock-exams/aha-bls-provider-readiness-check": { unique: 40, views: 80 },
                "/decks/series-63-anki-deck": { unique: 40, views: 80 },
              },
              byChannel: { google: 2, bing: 0, chatgpt: 0, llm: 0, direct: 48, other: 0 },
              byCountry: { US: 50 },
            },
          },
        },
      },
      now,
    );

    expect(ranked.mocks[0]).toMatchObject({
      path: "/mock-exams/aha-bls-provider-readiness-check",
      views: 8,
      unique: 5,
    });
    expect(ranked.anki[0]).toMatchObject({
      path: "/decks/series-63-anki-deck",
      views: 10,
      unique: 6,
    });
  });

  it("omits mock and Anki pages with fewer than 3 weekly uniques", () => {
    const ranked = rankWeeklyMockAndAnkiVisits(
      {
        ...sampleStats,
        visitors: {
          ...sampleStats.visitors,
          dailySnapshots: {
            "2026-06-09": {
              unique: 4,
              pageViews: 50,
              paths: {
                "/mock-exams/keep": { unique: 3, views: 4 },
                "/mock-exams/drop": { unique: 2, views: 40 },
                "/decks/keep": { unique: 3, views: 5 },
                "/decks/drop": { unique: 1, views: 30 },
              },
              byChannel: { google: 1, bing: 0, chatgpt: 0, llm: 0, direct: 3, other: 0 },
              byCountry: { US: 4 },
            },
          },
        },
      },
      new Date("2026-06-10T12:00:00.000Z"),
    );

    expect(ranked.mocks.map((row) => row.path)).toEqual(["/mock-exams/keep"]);
    expect(ranked.anki.map((row) => row.path)).toEqual(["/decks/keep"]);
  });

  it("splits only when the message is too long", () => {
    const messages = splitTelegramMessages("a".repeat(5000), 3900);

    expect(messages.length).toBeGreaterThan(1);
    expect(messages[0]).toContain("[1/");
    expect(toTelegramStatsMessages(sampleStats).every((message) => message.length <= 4096)).toBe(true);
  });

  it("reports a storage failure instead of a zero growth card", () => {
    const messages = toTelegramStatsMessages({
      ...sampleStats,
      storage: "memory",
      storageError:
        "Command failed: ERR max requests limit exceeded. Limit: 500000, Usage: 500000.",
    });

    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("request quota is exhausted");
    expect(messages[0]).toContain("not zero traffic");
    expect(messages[0]).not.toContain("▸ Week");
  });

  it("formats the Threads block from tagged clicks", () => {
    const now = new Date("2026-09-01T16:00:00.000Z");
    const block = formatThreadsSection(
      {
        ...sampleStats,
        recentEvents: [
          {
            eventId: "t1",
            name: "page_view",
            deckSlug: "sie-exam-anki-deck",
            occurredAt: "2026-09-01T12:00:00.000Z",
            visitorId: "th1",
            path: "/mock-exams/sie-full-mock",
            utmSource: "threads",
            utmMedium: "social",
          },
        ],
        visitors: {
          ...sampleStats.visitors,
          threads: {
            lifetimeUnique: 2,
            periodUnique: 1,
            dailyUnique: { "2026-09-01": 1 },
            dailyViews: { "2026-09-01": 2 },
            dailyMockStarts: { "2026-09-01": 1 },
          },
        },
      },
      now,
    );

    expect(block).toContain("▸ Threads · @uniprep2go");
    expect(block).toContain("7d 1u / 2v · 1 mock starts");
    expect(block).toContain("/mock-exams/sie-full-mock");
    expect(block).not.toContain("No tagged Threads clicks yet.");
  });
});

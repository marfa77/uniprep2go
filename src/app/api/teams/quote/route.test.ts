import { describe, expect, it, vi, beforeEach } from "vitest";

const recordFunnelEvent = vi.fn(async () => undefined);
const notifyTeamQuote = vi.fn(async () => true);
const appendTeamQuoteLead = vi.fn(async () => undefined);

vi.mock("@/lib/funnel-store", () => ({ recordFunnelEvent }));
vi.mock("@/lib/telegram-notify", () => ({ notifyTeamQuote }));
vi.mock("@/lib/teams/team-quote-store", () => ({ appendTeamQuoteLead }));
vi.mock("@/lib/teams/industries", () => ({
  teamQuoteExamOptions: () => [
    { examSlug: "sie-full-mock", label: "SIE", mockHref: "/mock-exams/sie-full-mock", deckHref: null },
    {
      examSlug: "series-63-readiness-check",
      label: "Series 63",
      mockHref: "/mock-exams/series-63-readiness-check",
      deckHref: "/decks/series-63-anki-deck",
    },
  ],
  resolveTeamQuoteExamSlug: (slug: string | null | undefined) =>
    slug === "series-63-readiness-check" ? "series-63-readiness-check" : null,
}));

describe("POST /api/teams/quote", () => {
  beforeEach(() => {
    recordFunnelEvent.mockClear();
    notifyTeamQuote.mockClear();
    appendTeamQuoteLead.mockClear();
  });

  it("persists a lead and notifies Telegram", async () => {
    const { POST } = await import("./route");
    const request = new Request("https://uniprep2go.study/api/teams/quote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-vercel-ip-country": "US",
        "user-agent": "Mozilla/5.0 (compatible; UniPrepTest/1.0)",
      },
      body: JSON.stringify({
        company: "Example Broker LLC",
        email: "ld@example-broker.com",
        examSlugs: ["sie-full-mock", "series-63-readiness-check"],
        seats: 25,
        country: "United States",
        message: "Q1 cohort",
      }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(appendTeamQuoteLead).toHaveBeenCalledWith(
      expect.objectContaining({
        company: "Example Broker LLC",
        email: "ld@example-broker.com",
        examSlugs: ["sie-full-mock", "series-63-readiness-check"],
        seats: 25,
      }),
    );
    expect(notifyTeamQuote).toHaveBeenCalledTimes(1);
    expect(recordFunnelEvent).toHaveBeenCalledWith(
      expect.objectContaining({ name: "team_quote_request", deckSlug: "sie-full-mock" }),
    );
  });

  it("rejects honeypot submissions silently", async () => {
    const { POST } = await import("./route");
    const request = new Request("https://uniprep2go.study/api/teams/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyWebsite: "https://spam.example",
        company: "Spam Co",
        email: "a@b.com",
        examSlugs: ["sie-full-mock"],
        seats: 1,
        country: "US",
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(204);
    expect(appendTeamQuoteLead).not.toHaveBeenCalled();
  });

  it("rejects incomplete payloads", async () => {
    const { POST } = await import("./route");
    const request = new Request("https://uniprep2go.study/api/teams/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company: "Only name" }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(notifyTeamQuote).not.toHaveBeenCalled();
  });
});
import { describe, expect, it, vi, beforeEach } from "vitest";

const recordFunnelEvent = vi.fn(async () => undefined);
const notifyTeamQuote = vi.fn(async () => true);
const appendTeamQuoteLead = vi.fn(async () => undefined);

const mockCatalog = [
  {
    slug: "sie-full-mock",
    label: "SIE Practice Exam",
    kind: "mock" as const,
    productLabel: "Practice test",
  },
  {
    slug: "series-63-readiness-check",
    label: "Series 63",
    kind: "mock" as const,
    productLabel: "Practice test",
  },
];

vi.mock("@/lib/funnel-store", () => ({ recordFunnelEvent }));
vi.mock("@/lib/telegram-notify", () => ({ notifyTeamQuote }));
vi.mock("@/lib/teams/team-quote-store", () => ({ appendTeamQuoteLead }));
vi.mock("@/lib/teams/catalog-autocomplete", () => ({
  buildTeamQuoteCatalogSuggestions: () => mockCatalog,
  firstCatalogSlugInExamsText: (
    text: string,
    slugs: string[],
    catalog: typeof mockCatalog,
  ) => {
    if (slugs[0]) return slugs[0];
    const lower = text.toLowerCase();
    return catalog.find((row) => lower.includes(row.label.toLowerCase()))?.slug ?? null;
  },
}));
vi.mock("@/lib/teams/industries", () => ({
  resolveTeamQuoteExamSlug: () => null,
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
        exams: "SIE Practice Exam, custom intake exam",
        examSlugs: ["sie-full-mock"],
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
        exams: "SIE Practice Exam, custom intake exam",
        examSlugs: ["sie-full-mock"],
        seats: 25,
      }),
    );
    expect(notifyTeamQuote).toHaveBeenCalledTimes(1);
    expect(recordFunnelEvent).toHaveBeenCalledWith(
      expect.objectContaining({ name: "team_quote_request", deckSlug: "sie-full-mock" }),
    );
  });

  it("allows empty exams and optional country", async () => {
    const { POST } = await import("./route");
    const request = new Request("https://uniprep2go.study/api/teams/quote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "user-agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        company: "Small Co",
        email: "hr@small.co",
        seats: 3,
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(appendTeamQuoteLead).toHaveBeenCalledWith(
      expect.objectContaining({ exams: "", country: "" }),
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
        seats: 1,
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
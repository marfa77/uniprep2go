import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { createFunnelEvent } from "@/lib/analytics";
import { appendFunnelEventLog } from "@/lib/funnel-event-log";

describe("GET /api/admin/events-export", () => {
  const originalPassword = process.env.ADMIN_DASHBOARD_PASSWORD;
  const originalToken = process.env.EVENTS_EXPORT_TOKEN;

  beforeEach(async () => {
    vi.resetModules();
    process.env.ADMIN_DASHBOARD_PASSWORD = "test-admin-pw";
    delete process.env.EVENTS_EXPORT_TOKEN;
    await appendFunnelEventLog(
      createFunnelEvent({
        name: "mock_started",
        deckSlug: "belgium-flanders-mo-anki-deck",
        utmCampaign: "be_fl_mo",
      }),
    );
  });

  afterEach(() => {
    if (originalPassword) process.env.ADMIN_DASHBOARD_PASSWORD = originalPassword;
    else delete process.env.ADMIN_DASHBOARD_PASSWORD;
    if (originalToken) process.env.EVENTS_EXPORT_TOKEN = originalToken;
    else delete process.env.EVENTS_EXPORT_TOKEN;
    vi.unstubAllGlobals();
  });

  it("rejects unauthenticated requests", async () => {
    const { GET } = await import("./route");
    const response = await GET(new Request("https://uniprep2go.study/api/admin/events-export"));
    expect(response.status).toBe(401);
  });

  it("rejects wrong bearer when EVENTS_EXPORT_TOKEN is set", async () => {
    process.env.EVENTS_EXPORT_TOKEN = "export-token-secret";
    const { GET } = await import("./route");
    const response = await GET(
      new Request("https://uniprep2go.study/api/admin/events-export", {
        headers: { Authorization: "Bearer wrong-token" },
      }),
    );
    expect(response.status).toBe(401);
  });

  it("rejects bearer when EVENTS_EXPORT_TOKEN is unset (fail closed)", async () => {
    delete process.env.EVENTS_EXPORT_TOKEN;
    const { GET } = await import("./route");
    const response = await GET(
      new Request("https://uniprep2go.study/api/admin/events-export", {
        headers: { Authorization: "Bearer any-token" },
      }),
    );
    expect(response.status).toBe(401);
  });

  it("returns JSON when bearer token matches", async () => {
    process.env.EVENTS_EXPORT_TOKEN = "export-token-secret";
    const { GET } = await import("./route");
    const day = new Date().toISOString().slice(0, 10);
    const response = await GET(
      new Request(
        `https://uniprep2go.study/api/admin/events-export?from=${day}&to=${day}&utm_campaign=be_fl_mo&funnel=1`,
        { headers: { Authorization: "Bearer export-token-secret" } },
      ),
    );
    expect(response.status).toBe(200);
    const json = (await response.json()) as {
      count: number;
      campaignFunnel: Array<{ utmCampaign: string; mockStarted: number }>;
    };
    expect(json.count).toBeGreaterThanOrEqual(1);
    expect(json.campaignFunnel[0]?.utmCampaign).toBe("be_fl_mo");
  });
});
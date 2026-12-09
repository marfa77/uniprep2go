import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";

vi.mock("@/lib/postmock-offer/config", () => ({
  isPostmockOfferConfigured: () => true,
}));

vi.mock("@/lib/postmock-offer/process-reminders", () => ({
  processPostmockOfferReminders: vi.fn(async () => ({
    scanned: 2,
    sent: 1,
    skipped: 1,
    errors: 0,
  })),
}));

describe("POST /api/cron/postmock-offer-reminders", () => {
  const prevSecret = process.env.CRON_SECRET;

  afterEach(() => {
    if (prevSecret === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = prevSecret;
  });

  it("returns 401 without bearer token when CRON_SECRET is set", async () => {
    process.env.CRON_SECRET = "cron-test-secret";
    const res = await GET(new Request("https://uniprep2go.study/api/cron/postmock-offer-reminders"));
    expect(res.status).toBe(401);
  });

  it("runs when authorized", async () => {
    process.env.CRON_SECRET = "cron-test-secret";
    const res = await GET(
      new Request("https://uniprep2go.study/api/cron/postmock-offer-reminders", {
        headers: { authorization: "Bearer cron-test-secret" },
      }),
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.sent).toBe(1);
  });
});
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTag = vi.hoisted(() => vi.fn());

vi.mock("next/cache", () => ({
  revalidateTag,
}));

describe("POST /api/admin/revalidate-bank", () => {
  const prev = process.env.CRON_SECRET;

  beforeEach(() => {
    vi.resetModules();
    revalidateTag.mockClear();
    process.env.CRON_SECRET = "cron-test-secret";
  });

  afterEach(() => {
    if (prev === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = prev;
  });

  it("returns 401 without bearer when CRON_SECRET is set", async () => {
    const { POST } = await import("./route");
    const res = await POST(new Request("https://uniprep2go.study/api/admin/revalidate-bank?slug=foo"));
    expect(res.status).toBe(401);
  });

  it("returns 400 without slug", async () => {
    const { POST } = await import("./route");
    const res = await POST(
      new Request("https://uniprep2go.study/api/admin/revalidate-bank", {
        method: "POST",
        headers: { Authorization: "Bearer cron-test-secret" },
      }),
    );
    expect(res.status).toBe(400);
  });

  it("revalidates bank tags for slug", async () => {
    const { POST } = await import("./route");
    const res = await POST(
      new Request("https://uniprep2go.study/api/admin/revalidate-bank?slug=cfa-level-1-readiness-check", {
        method: "POST",
        headers: { Authorization: "Bearer cron-test-secret" },
      }),
    );
    expect(res.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith("ops-live-bank:cfa-level-1-readiness-check", "max");
    expect(revalidateTag).toHaveBeenCalledWith("ops-live-bank", "max");
  });
});
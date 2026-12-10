import { beforeEach, describe, expect, it, vi } from "vitest";

const begin = vi.hoisted(() => vi.fn());
const jar = vi.hoisted(() => new Map<string, string>());

vi.mock("@/lib/mock-exams/free-attempt-ip-store", () => ({
  beginOrResumeFreeAttemptIp: (ip: string, mockSlug?: string) => begin(ip, mockSlug),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => {
      const value = jar.get(name);
      return value ? { value } : undefined;
    },
    set: (name: string, value: string) => {
      jar.set(name, value);
    },
    delete: (name: string) => {
      jar.delete(name);
    },
  }),
}));

import { POST } from "./route";

describe("POST /api/mock-exams/free-start", () => {
  beforeEach(() => {
    begin.mockReset();
    jar.clear();
    delete process.env.MOCK_PAYWALL;
    delete process.env.VERCEL_ENV;
  });

  it("returns free_used when this address already completed the diagnostic", async () => {
    begin.mockResolvedValue("used");
    const res = await POST(
      new Request("https://uniprep2go.study/api/mock-exams/free-start", {
        method: "POST",
        headers: { "x-real-ip": "203.0.113.10", "content-type": "application/json" },
        body: "{}",
      }),
    );
    expect(res.status).toBe(402);
    expect(await res.json()).toMatchObject({ ok: false, code: "free_used" });
    expect(begin).toHaveBeenCalledWith("203.0.113.10", undefined);
  });

  it("lets the first address start", async () => {
    begin.mockResolvedValue("claimed");
    const res = await POST(
      new Request("https://uniprep2go.study/api/mock-exams/free-start", {
        method: "POST",
        headers: { "x-vercel-forwarded-for": "203.0.113.11, 198.51.100.1" },
      }),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, resume: false });
    expect(begin).toHaveBeenCalledWith("203.0.113.11", undefined);
  });

  it("returns resume for an in-progress diagnostic on the same address", async () => {
    begin.mockResolvedValue("resume");
    const res = await POST(
      new Request("https://uniprep2go.study/api/mock-exams/free-start", {
        method: "POST",
        headers: { "x-real-ip": "203.0.113.12", "content-type": "application/json" },
        body: JSON.stringify({ mockSlug: "belgium-flanders-mo-readiness-check" }),
      }),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, resume: true });
    expect(begin).toHaveBeenCalledWith("203.0.113.12", "belgium-flanders-mo-readiness-check");
  });

  it("skips IP claim on preview when QA header is set", async () => {
    process.env.MOCK_PAYWALL = "on";
    process.env.VERCEL_ENV = "preview";
    const res = await POST(
      new Request("https://preview.vercel.app/api/mock-exams/free-start", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-uniprep-preview-qa-free": "1",
        },
        body: JSON.stringify({ mockSlug: "cfa-level-1-readiness-check" }),
      }),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, previewQa: true });
    expect(begin).not.toHaveBeenCalled();
    delete process.env.VERCEL_ENV;
  });

  it("does not claim when the paywall is off", async () => {
    process.env.MOCK_PAYWALL = "off";
    const res = await POST(
      new Request("https://uniprep2go.study/api/mock-exams/free-start", {
        method: "POST",
        headers: { "x-real-ip": "203.0.113.10" },
      }),
    );
    expect(res.status).toBe(200);
    expect(begin).not.toHaveBeenCalled();
  });
});
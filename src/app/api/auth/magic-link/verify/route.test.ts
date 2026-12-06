import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  consumeBuyerMagicLinkToken,
  issueBuyerMagicLinkToken,
  resetBuyerMagicLinkMemoryForTests,
} from "@/lib/buyer/magic-link-token";
import { GET, POST } from "./route";

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: () => undefined,
    set: vi.fn(),
  })),
}));

vi.mock("@/lib/buyer/complete-magic-link-sign-in", () => ({
  completeBuyerMagicLinkSignIn: vi.fn(async () => "ok" as const),
}));

vi.mock("@/lib/buyer/stripe-email-backfill", () => ({
  backfillStripePurchasesForEmail: vi.fn(),
}));

vi.mock("@/lib/buyer/purchases-by-email", () => ({
  listStripePurchasesByEmail: vi.fn(async () => []),
}));

describe("magic link verify route", () => {
  beforeEach(() => {
    resetBuyerMagicLinkMemoryForTests();
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("MOCK_PASS_SECRET", "unit-test-magic-secret");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("GET does not consume the token", async () => {
    const token = await issueBuyerMagicLinkToken("scanner@test.com");
    expect(token).toBeTruthy();

    const res = await GET(new Request(`https://uniprep2go.study/api/auth/magic-link/verify?token=${encodeURIComponent(token!)}`));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toContain("/login/confirm?token=");

    const grant = await consumeBuyerMagicLinkToken(token!);
    expect(grant?.email).toBe("scanner@test.com");
  });

  it("POST consumes the token and redirects to account", async () => {
    const token = await issueBuyerMagicLinkToken("buyer@test.com");
    expect(token).toBeTruthy();

    const body = new URLSearchParams({ token: token! });
    const res = await POST(
      new Request("https://uniprep2go.study/api/auth/magic-link/verify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      }),
    );
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toContain("/account");

    const again = await consumeBuyerMagicLinkToken(token!);
    expect(again).toBeNull();
  });
});
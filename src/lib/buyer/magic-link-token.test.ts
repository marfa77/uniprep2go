import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  BUYER_MAGIC_LINK_TTL_SEC,
  buyerMagicLinkUrl,
  consumeBuyerMagicLinkToken,
  issueBuyerMagicLinkToken,
  resetBuyerMagicLinkMemoryForTests,
  verifyBuyerMagicLinkTokenShape,
} from "./magic-link-token";

const redis = vi.hoisted(() => ({
  client: null as null | { set: ReturnType<typeof vi.fn>; get: ReturnType<typeof vi.fn>; del: ReturnType<typeof vi.fn> },
}));

vi.mock("@/lib/redis", () => ({
  getRedisClient: () => redis.client,
}));

describe("buyer magic link token", () => {
  beforeEach(() => {
    resetBuyerMagicLinkMemoryForTests();
    redis.client = null;
    vi.useFakeTimers();
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("MOCK_PASS_SECRET", "unit-test-magic-secret");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("issues a signed token and consumes it once", async () => {
    const token = await issueBuyerMagicLinkToken("Buyer@Example.com");
    expect(token).toBeTruthy();
    expect(verifyBuyerMagicLinkTokenShape(token!)).toBe(true);

    const first = await consumeBuyerMagicLinkToken(token!);
    expect(first?.email).toBe("buyer@example.com");

    const second = await consumeBuyerMagicLinkToken(token!);
    expect(second).toBeNull();
  });

  it("rejects expired grants", async () => {
    const token = await issueBuyerMagicLinkToken("a@b.co");
    vi.advanceTimersByTime((BUYER_MAGIC_LINK_TTL_SEC + 1) * 1000);
    const grant = await consumeBuyerMagicLinkToken(token!);
    expect(grant).toBeNull();
  });

  it("rejects tampered signatures", async () => {
    const token = await issueBuyerMagicLinkToken("a@b.co");
    const tampered = `${token}x`;
    expect(verifyBuyerMagicLinkTokenShape(tampered)).toBe(false);
  });

  it("emailed links target the confirm page, not verify API", () => {
    const url = buyerMagicLinkUrl("abc.def", "https://uniprep2go.study");
    expect(url).toBe("https://uniprep2go.study/login/confirm?token=abc.def");
    expect(url).not.toContain("/api/");
  });

  it("fails closed in production when Redis is unavailable", async () => {
    vi.stubEnv("NODE_ENV", "production");
    redis.client = null;
    const token = await issueBuyerMagicLinkToken("user@example.com");
    expect(token).toBeNull();
  });

  it("fails closed in production when Redis set throws", async () => {
    vi.stubEnv("NODE_ENV", "production");
    redis.client = {
      set: vi.fn().mockRejectedValue(new Error("down")),
      get: vi.fn(),
      del: vi.fn(),
    };
    const token = await issueBuyerMagicLinkToken("user@example.com");
    expect(token).toBeNull();
  });
});
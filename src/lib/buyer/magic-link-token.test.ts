import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  BUYER_MAGIC_LINK_TTL_SEC,
  consumeBuyerMagicLinkToken,
  issueBuyerMagicLinkToken,
  resetBuyerMagicLinkMemoryForTests,
  verifyBuyerMagicLinkTokenShape,
} from "./magic-link-token";

describe("buyer magic link token", () => {
  beforeEach(() => {
    resetBuyerMagicLinkMemoryForTests();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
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
});
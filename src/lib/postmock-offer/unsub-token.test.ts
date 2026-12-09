import { describe, expect, it } from "vitest";
import {
  createPostmockOfferUnsubscribeToken,
  verifyPostmockOfferUnsubscribeToken,
} from "./unsub-token";

describe("postmock offer unsubscribe token", () => {
  it("round-trips a normalized email", () => {
    const token = createPostmockOfferUnsubscribeToken("Buyer@Example.com");
    expect(token).toBeTruthy();
    expect(verifyPostmockOfferUnsubscribeToken(token!)).toBe("buyer@example.com");
  });

  it("rejects tampered tokens", () => {
    const token = createPostmockOfferUnsubscribeToken("buyer@example.com")!;
    const tampered = `${token}x`;
    expect(verifyPostmockOfferUnsubscribeToken(tampered)).toBeNull();
  });
});
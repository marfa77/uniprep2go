import { describe, expect, it } from "vitest";
import { stripeCheckoutIdempotencyKey, newCheckoutAttemptNonce } from "./idempotency";

describe("stripeCheckoutIdempotencyKey", () => {
  it("changes when attempt nonce changes", () => {
    const base = {
      kind: "mock_pass" as const,
      returnPath: "/mock-exams",
      attemptNonce: "aaa",
    };
    const a = stripeCheckoutIdempotencyKey(base);
    const b = stripeCheckoutIdempotencyKey({ ...base, attemptNonce: "bbb" });
    expect(a).not.toBe(b);
  });

  it("generates fresh nonces", () => {
    expect(newCheckoutAttemptNonce()).not.toBe(newCheckoutAttemptNonce());
  });
});
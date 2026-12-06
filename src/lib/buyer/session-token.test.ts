import { describe, expect, it } from "vitest";
import { signBuyerSession, verifyBuyerSession } from "./session-token";

describe("buyer session token", () => {
  it("round-trips normalized email", () => {
    const token = signBuyerSession(" Person@Site.COM ");
    expect(token).toBeTruthy();
    const session = verifyBuyerSession(token);
    expect(session?.email).toBe("person@site.com");
  });

  it("rejects garbage", () => {
    expect(verifyBuyerSession("not-a-token")).toBeNull();
  });
});
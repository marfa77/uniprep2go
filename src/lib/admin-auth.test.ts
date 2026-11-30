import { describe, expect, it } from "vitest";
import { createAdminToken, verifyAdminPassword, verifyAdminToken } from "./admin-auth";

describe("admin auth", () => {
  it("rejects wrong passwords and accepts the right one", () => {
    expect(verifyAdminPassword("nope", "secret-pw")).toBe(false);
    expect(verifyAdminPassword("", "secret-pw")).toBe(false);
    expect(verifyAdminPassword("secret-pw", "secret-pw")).toBe(true);
  });

  it("verifies HMAC tokens and invalidates on password change", () => {
    const token = createAdminToken("secret-pw");
    expect(verifyAdminToken(token, "secret-pw")).toBe(true);
    expect(verifyAdminToken(token, "other-pw")).toBe(false);
    expect(verifyAdminToken("garbage", "secret-pw")).toBe(false);
    expect(verifyAdminToken(undefined, "secret-pw")).toBe(false);
  });
});

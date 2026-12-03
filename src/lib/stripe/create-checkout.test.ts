import { describe, expect, it } from "vitest";
import { normalizeCheckoutReturnPath } from "./create-checkout";

describe("normalizeCheckoutReturnPath", () => {
  it("uses single slash for default return", () => {
    expect(normalizeCheckoutReturnPath()).toBe("/");
    expect(normalizeCheckoutReturnPath("/")).toBe("/");
    expect(normalizeCheckoutReturnPath("  ")).toBe("/");
  });

  it("keeps explicit paths", () => {
    expect(normalizeCheckoutReturnPath("/mock-exams/foo")).toBe("/mock-exams/foo");
    expect(normalizeCheckoutReturnPath("mock-exams/foo")).toBe("/mock-exams/foo");
  });
});
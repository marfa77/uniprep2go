import { describe, expect, it } from "vitest";
import { parseCheckoutKind } from "./checkout-kind";

describe("parseCheckoutKind", () => {
  it("accepts known kinds", () => {
    expect(parseCheckoutKind("exam_pass")).toBe("exam_pass");
    expect(parseCheckoutKind("catalog_key")).toBe("catalog_key");
  });

  it("rejects unknown values", () => {
    expect(parseCheckoutKind("unknown")).toBeNull();
    expect(parseCheckoutKind("")).toBeNull();
  });
});
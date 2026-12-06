import { describe, expect, it } from "vitest";
import {
  claimGoogleAdsPurchaseConversion,
  GOOGLE_ADS_PURCHASE_DEDUPE_PREFIX,
} from "./google-ads-purchase-dedupe";

describe("claimGoogleAdsPurchaseConversion", () => {
  it("fires once per session id in storage", () => {
    const map = new Map<string, string>();
    const storage = {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => {
        map.set(key, value);
      },
    };

    expect(claimGoogleAdsPurchaseConversion("cs_test_123", storage)).toBe(true);
    expect(map.get(`${GOOGLE_ADS_PURCHASE_DEDUPE_PREFIX}cs_test_123`)).toBe("1");
    expect(claimGoogleAdsPurchaseConversion("cs_test_123", storage)).toBe(false);
    expect(claimGoogleAdsPurchaseConversion("cs_test_456", storage)).toBe(true);
  });

  it("returns false for empty session id", () => {
    expect(claimGoogleAdsPurchaseConversion("  ", {} as Storage)).toBe(false);
  });
});
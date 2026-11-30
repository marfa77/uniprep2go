import { beforeEach, describe, expect, it } from "vitest";
import {
  catalogKeyMetaKey,
  catalogKeyRedeemMemory,
  hashCatalogKey,
  recordCatalogKeyRedemption,
  resetCatalogKeyRedeemMemoryForTests,
} from "./catalog-key-redeem-store";

describe("catalog key redeem store", () => {
  beforeEach(() => resetCatalogKeyRedeemMemoryForTests());

  it("hashes trimmed, lowercased keys the same way", () => {
    expect(hashCatalogKey("  ABC-123 ")).toBe(hashCatalogKey("abc-123"));
    expect(hashCatalogKey("abc-123")).toMatch(/^[0-9a-f]{64}$/);
    expect(catalogKeyMetaKey("x")).toBe("catalogkey:meta:x");
  });

  it("records once per key in memory and never stores the raw key", async () => {
    await recordCatalogKeyRedemption("KEY-1", { saleId: "s1" });
    await recordCatalogKeyRedemption("key-1", { saleId: "s2" });
    const store = catalogKeyRedeemMemory();
    expect(store.size).toBe(1);
    const [hash, meta] = [...store.entries()][0];
    expect(hash).not.toContain("key");
    expect(meta.saleId).toBe("s1");
    expect(meta.email).toBeNull();
  });
});

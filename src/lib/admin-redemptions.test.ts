import { describe, expect, it } from "vitest";
import { collectRedemptions, scanAllKeys, type ScanClient } from "./admin-redemptions";

function fakeClient(data: Record<string, unknown>, pageSize = 2): ScanClient {
  const keys = Object.keys(data);
  return {
    async scan(cursor, { match }) {
      const start = Number(cursor);
      const page = keys.slice(start, start + pageSize);
      const next = start + pageSize >= keys.length ? 0 : start + pageSize;
      const prefix = match.replace("*", "");
      return [next, page.filter((k) => k.startsWith(prefix))];
    },
    async mget<T>(...ks: string[]) {
      return ks.map((k) => data[k]) as T[];
    },
  };
}

describe("admin redemptions", () => {
  it("follows the SCAN cursor across pages", async () => {
    const data: Record<string, unknown> = {};
    for (let i = 0; i < 5; i += 1) data[`mockpass:meta:h${i}`] = { redeemedAt: "2026-11-01T00:00:00Z" };
    expect(await scanAllKeys(fakeClient(data), "mockpass:meta:*")).toHaveLength(5);
  });

  it("excludes unlimited hashes and masks emails", async () => {
    const client = fakeClient({
      "mockpass:meta:owner": { redeemedAt: "2026-11-01T00:00:00Z", email: "owner@x.com" },
      "mockpass:meta:h1": { redeemedAt: "2026-11-02T00:00:00Z", email: "bob@x.com" },
      "bankpass:meta:b1": { redeemedAt: "2026-11-03T00:00:00Z" },
      "bankpass:meta:bown": { redeemedAt: "2026-11-03T00:00:00Z" },
      "catalogkey:meta:c1": { redeemedAt: "2026-11-04T00:00:00Z", saleId: "s" },
      "mockpass:meta:broken": { granted: 1 },
    });
    const out = await collectRedemptions(client, {
      mock: (h) => h === "owner",
      bank: (h) => h === "bown",
    });
    expect(out.map((r) => r.product).sort()).toEqual(["bank_pass", "catalog_key", "mock_pass"]);
    expect(out.find((r) => r.product === "mock_pass")?.email).toBe("b***@x.com");
    expect(JSON.stringify(out)).not.toContain("h1");
  });
});

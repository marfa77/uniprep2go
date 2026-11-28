import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CATALOG_KEY_COOKIE } from "@/lib/catalog-key";
import { resetCatalogKeyRateLimit } from "@/lib/catalog-key-rate";
import { readCatalogKeySession } from "@/lib/catalog-key-token";

const cookie = vi.hoisted(() => ({
  value: undefined as string | undefined,
  options: undefined as { httpOnly?: boolean; sameSite?: string; path?: string; maxAge?: number } | undefined,
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      name === "uniprep_catalog_key" && cookie.value ? { value: cookie.value } : undefined,
    set: (name: string, value: string, options: typeof cookie.options) => {
      if (name !== "uniprep_catalog_key") return;
      cookie.value = value;
      cookie.options = options;
    },
    delete: () => {
      cookie.value = undefined;
    },
  }),
}));

import { POST } from "./route";

beforeEach(() => {
  process.env.CATALOG_KEY = "on";
  process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID = "prod_catalog";
  cookie.value = undefined;
  cookie.options = undefined;
  resetCatalogKeyRateLimit();
});

afterEach(() => {
  delete process.env.CATALOG_KEY;
  delete process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID;
  vi.unstubAllGlobals();
  resetCatalogKeyRateLimit();
});

function post(body: unknown, ip = "203.0.113.20") {
  return POST(
    new Request("https://uniprep2go.study/api/catalog-key/redeem", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify(body),
    }),
  );
}

describe("POST /api/catalog-key/redeem", () => {
  it("stays hidden while the flag is off", async () => {
    delete process.env.CATALOG_KEY;
    const res = await post({ licenseKey: "GOOD-KEY" });
    expect(res.status).toBe(404);
  });

  it("asks for a key and does not set a cookie", async () => {
    vi.stubGlobal("fetch", vi.fn());
    const res = await post({});
    expect(res.status).toBe(400);
    expect(cookie.value).toBeUndefined();
    expect(vi.mocked(fetch)).not.toHaveBeenCalled();
  });

  it("stores the key in an httpOnly cookie and does not echo it", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ success: true, purchase: { sale_id: "s1" } })),
    );
    const res = await post({ licenseKey: "  CATALOG-KEY-XYZ  " });
    expect(res.status).toBe(200);
    const payload = await res.json();
    expect(payload).toEqual({ ok: true });
    expect(JSON.stringify(payload)).not.toContain("CATALOG-KEY-XYZ");
    expect(cookie.options).toMatchObject({ httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
    expect(readCatalogKeySession(cookie.value)?.licenseKey).toBe("CATALOG-KEY-XYZ");
    expect(res.headers.get("set-cookie")).toBeNull();
  });

  it("rejects a refunded key", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ success: true, purchase: { refunded: true } })),
    );
    const res = await post({ licenseKey: "REFUNDED" }, "203.0.113.21");
    expect(res.status).toBe(400);
    expect((await res.json()).message).toMatch(/refunded or disputed/);
    expect(cookie.value).toBeUndefined();
  });
});

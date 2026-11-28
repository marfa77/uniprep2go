import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetCatalogKeyRateLimit } from "@/lib/catalog-key-rate";
import { signCatalogKeySession } from "@/lib/catalog-key-token";

const cookie = vi.hoisted(() => ({
  value: undefined as string | undefined,
  deleted: false,
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => (cookie.value ? { value: cookie.value } : undefined),
    set: (_name: string, value: string) => {
      cookie.value = value;
      cookie.deleted = false;
    },
    delete: () => {
      cookie.value = undefined;
      cookie.deleted = true;
    },
  }),
}));

const getBlob = vi.hoisted(() => vi.fn());

vi.mock("@vercel/blob", () => ({
  get: (...args: unknown[]) => getBlob(...args),
}));

import { GET } from "./route";

beforeEach(() => {
  process.env.CATALOG_KEY = "on";
  process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID = "prod_catalog";
  process.env.BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_test";
  cookie.value = signCatalogKeySession("CATALOG-KEY-XYZ", Math.floor(Date.now() / 1000)) ?? undefined;
  cookie.deleted = false;
  getBlob.mockReset();
  resetCatalogKeyRateLimit();
});

afterEach(() => {
  delete process.env.CATALOG_KEY;
  delete process.env.GUMROAD_CATALOG_KEY_PRODUCT_ID;
  delete process.env.BLOB_READ_WRITE_TOKEN;
  vi.unstubAllGlobals();
  resetCatalogKeyRateLimit();
});

function download(slug: string, ip = "203.0.113.40") {
  return GET(
    new Request(`https://uniprep2go.study/api/catalog-key/download?slug=${encodeURIComponent(slug)}`, {
      headers: { "x-forwarded-for": ip },
    }),
  );
}

function blobOf(text: string) {
  return { statusCode: 200, stream: new Blob([text]).stream() };
}

describe("GET /api/catalog-key/download", () => {
  it("stays hidden while the flag is off", async () => {
    delete process.env.CATALOG_KEY;
    expect((await download("cfa-level-1-anki-deck")).status).toBe(404);
    expect(getBlob).not.toHaveBeenCalled();
  });

  it("asks for the key before reading the bucket", async () => {
    cookie.value = undefined;
    const res = await download("cfa-level-1-anki-deck");
    expect(res.status).toBe(401);
    expect(getBlob).not.toHaveBeenCalled();
  });

  it("downloads a deck, a PDF, and a multi-file zip with the same key", async () => {
    getBlob.mockImplementation(async (pathname: string) => blobOf(`file:${pathname}`));
    const deck = await download("cfa-level-1-anki-deck", "203.0.113.41");
    const pdf = await download("cfa-level-1-formula-reference-2026", "203.0.113.41");
    const zip = await download("delf-prim-printable-french-flashcards", "203.0.113.41");

    expect(deck.status).toBe(200);
    expect(deck.headers.get("Content-Type")).toBe("application/octet-stream");
    expect(deck.headers.get("Content-Disposition")).toBe(
      'attachment; filename="cfa-level-1-anki-deck.apkg"',
    );
    expect(deck.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await deck.text()).toBe("file:skus/cfa-level-1-anki-deck.apkg");

    expect(pdf.headers.get("Content-Type")).toBe("application/pdf");
    expect(await pdf.text()).toBe("file:skus/cfa-level-1-formula-reference-2026.pdf");

    expect(zip.headers.get("Content-Type")).toBe("application/zip");
    expect(zip.headers.get("Content-Disposition")).toContain("delf-prim-printable-french-flashcards.zip");
    expect(await zip.text()).toBe("file:skus/delf-prim-printable-french-flashcards.zip");
    expect(JSON.stringify(getBlob.mock.calls)).not.toContain("http");
  });

  it("does not serve a pack or a missing object", async () => {
    const pack = await download("cfa-level-1-pass-pack", "203.0.113.42");
    expect(pack.status).toBe(404);
    expect((await pack.json()).message).toMatch(/pack/);

    getBlob.mockResolvedValueOnce(null);
    const missing = await download("nebosh-anki-deck", "203.0.113.43");
    expect(missing.status).toBe(404);
    expect((await missing.json()).message).toMatch(/not in the download bucket/);
  });

  it("drops the cookie when Gumroad says the purchase was refunded", async () => {
    cookie.value = signCatalogKeySession("CATALOG-KEY-XYZ", 1) ?? undefined;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ success: true, purchase: { refunded: true } })),
    );
    const res = await download("cfa-level-1-anki-deck", "203.0.113.44");
    expect(res.status).toBe(400);
    expect(cookie.deleted).toBe(true);
    expect(getBlob).not.toHaveBeenCalled();
  });
});

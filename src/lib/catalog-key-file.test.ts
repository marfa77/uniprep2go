import { afterEach, describe, expect, it, vi } from "vitest";
import { catalogSkuContentType, catalogSkuDownloadName, readCatalogSkuBytes } from "./catalog-key-file";

const getBlob = vi.hoisted(() => vi.fn());

vi.mock("@vercel/blob", () => ({
  get: (...args: unknown[]) => getBlob(...args),
}));

afterEach(() => {
  delete process.env.BLOB_READ_WRITE_TOKEN;
  getBlob.mockReset();
});

describe("catalog file bytes", () => {
  it("names the private object and its content type", () => {
    expect(catalogSkuDownloadName("cfa-level-1-anki-deck", "apkg")).toBe("cfa-level-1-anki-deck.apkg");
    expect(catalogSkuDownloadName("delf-prim-printable-french-flashcards", "zip")).toBe(
      "delf-prim-printable-french-flashcards.zip",
    );
    expect(catalogSkuContentType("apkg")).toBe("application/octet-stream");
    expect(catalogSkuContentType("pdf")).toBe("application/pdf");
    expect(catalogSkuContentType("zip")).toBe("application/zip");
  });

  it("does not call the bucket when the token is missing", async () => {
    expect(await readCatalogSkuBytes("cfa-level-1-anki-deck", "apkg")).toBeNull();
    expect(getBlob).not.toHaveBeenCalled();
  });

  it("reads a private object and returns null when the object is missing or the read throws", async () => {
    process.env.BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_test";
    getBlob.mockResolvedValueOnce({
      statusCode: 200,
      stream: new Blob(["PK-deck"]).stream(),
    });
    const bytes = await readCatalogSkuBytes("cfa-level-1-anki-deck", "apkg");
    expect(Buffer.from(bytes ?? []).toString()).toBe("PK-deck");
    expect(getBlob).toHaveBeenCalledWith("skus/cfa-level-1-anki-deck.apkg", {
      access: "private",
      token: "vercel_blob_rw_test",
    });

    getBlob.mockResolvedValueOnce({ statusCode: 404, stream: null });
    expect(await readCatalogSkuBytes("missing", "pdf")).toBeNull();

    getBlob.mockRejectedValueOnce(new Error("blob down"));
    expect(await readCatalogSkuBytes("cfa-level-1-formula-reference-2026", "pdf")).toBeNull();
  });
});

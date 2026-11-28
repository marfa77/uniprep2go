import { catalogSkuPath, type catalogKeyFileExtension } from "./catalog-key";

type Extension = NonNullable<ReturnType<typeof catalogKeyFileExtension>>;

const CONTENT_TYPE: Record<Extension, string> = {
  apkg: "application/octet-stream",
  pdf: "application/pdf",
  csv: "text/csv; charset=utf-8",
  zip: "application/zip",
};

export function catalogSkuContentType(extension: Extension): string {
  return CONTENT_TYPE[extension];
}

export function catalogSkuDownloadName(slug: string, extension: Extension): string {
  return `${slug}.${extension}`;
}

/**
 * Read a private bucket object `skus/{slug}.{ext}`.
 * Missing token or missing object returns null. The buyer never receives a standing URL.
 */
export async function readCatalogSkuBytes(slug: string, extension: Extension): Promise<Uint8Array | null> {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) return null;
  const pathname = catalogSkuPath(slug, extension);
  try {
    const { get } = await import("@vercel/blob");
    const result = await get(pathname, { access: "private", token });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const bytes = await new Response(result.stream).arrayBuffer();
    return new Uint8Array(bytes);
  } catch (error) {
    console.error("[catalog-key] blob read failed:", error instanceof Error ? error.message : "error");
    return null;
  }
}

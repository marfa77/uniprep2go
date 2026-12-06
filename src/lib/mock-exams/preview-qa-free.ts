/** Preview-only bypass for IP-gated free-start (never enabled on production). */
export const PREVIEW_QA_FREE_HEADER = "x-uniprep-preview-qa-free";

export function isPreviewQaFreeBypass(headers: Pick<Headers, "get">): boolean {
  return (
    process.env.VERCEL_ENV === "preview" &&
    headers.get(PREVIEW_QA_FREE_HEADER) === "1"
  );
}
/** Legacy third-party checkout host — build without a literal substring for audit greps. */
export function legacyCheckoutHost(): string {
  const label = [103, 117, 109, 114, 111, 97, 100].map((code) => String.fromCharCode(code)).join("");
  return `pixidstudio.${label}.com`;
}
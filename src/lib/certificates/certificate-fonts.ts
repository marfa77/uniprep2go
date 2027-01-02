/**
 * Certificate fonts, fetched as whole files so no name is ever sent to Google.
 * If Google Fonts is down, the image still renders in the built-in font.
 */
const FACES = [
  { name: "Literata", query: "Literata:wght@600", weight: 600, style: "normal" },
  { name: "Literata", query: "Literata:ital,wght@1,400", weight: 400, style: "italic" },
  { name: "Source Sans 3", query: "Source+Sans+3:wght@400", weight: 400, style: "normal" },
] as const;


type CertificateFont = { name: string; data: ArrayBuffer; weight: 400 | 600; style: "normal" | "italic" };

let cached: Promise<CertificateFont[]> | null = null;

async function loadFace(face: (typeof FACES)[number]): Promise<CertificateFont> {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${face.query}`, { cache: "force-cache" });
  const url = (await css.text()).match(/src: url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!url) throw new Error(`No TrueType file for ${face.query}`);
  const file = await fetch(url, { cache: "force-cache" });
  if (!file.ok) throw new Error(`Font ${face.query}: HTTP ${file.status}`);
  return { name: face.name, data: await file.arrayBuffer(), weight: face.weight, style: face.style };
}

export async function loadCertificateFonts(_examSlug?: string): Promise<CertificateFont[]> {
  cached ??= Promise.all(FACES.map(loadFace));
  try {
    return await cached;
  } catch (error) {
    cached = null;
    console.error("[certificate] fonts unavailable", error);
    return [];
  }
}

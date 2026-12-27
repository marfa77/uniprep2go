import { siteConfig } from "@/lib/site";

/** Safe for client components: no store, no keys. */
export type Certificate = {
  id: string;
  /** Empty until the holder types it. */
  name: string;
  examSlug: string;
  examTitle: string;
  score: number;
  correct: number;
  total: number;
  issuedAt: string;
};

/** What the holder's browser gets after a pass. The key lets it set the name. */
export type CertificateClaim = { id: string; key: string };

export const CERTIFICATE_NAME_MAX = 60;

// No 0/O, 1/I/L or U, so a number read from paper can be typed back.
const ID_ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const ID_PATTERN = new RegExp(`^UP-[${ID_ALPHABET}]{4}-[${ID_ALPHABET}]{4}$`);

export function formatCertificateId(bytes: Uint8Array): string {
  const chars = Array.from(bytes.slice(0, 8), (byte) => ID_ALPHABET[byte % ID_ALPHABET.length]);
  return `UP-${chars.slice(0, 4).join("")}-${chars.slice(4).join("")}`;
}

export function parseCertificateId(value: string): string | null {
  const id = value.trim().toUpperCase();
  return ID_PATTERN.test(id) ? id : null;
}

/** The certificate font covers Latin, Cyrillic and Greek; other scripts would print as boxes. */
export function normalizeCertificateName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.normalize("NFC").replace(/\s+/g, " ").trim();
  if (name.length < 2 || name.length > CERTIFICATE_NAME_MAX) return null;
  if (!/^[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}'’.,\- ]+$/u.test(name)) return null;
  return (name.match(/\p{L}/gu)?.length ?? 0) >= 2 ? name : null;
}

export const certificatePath = (id: string) => `/certificates/${id}`;
export const certificateUrl = (id: string) => `${siteConfig.url}${certificatePath(id)}`;

/** Changes with the name, so a corrected certificate is never served from an old cache. */
export function certificateImagePath(certificate: Pick<Certificate, "id" | "name">, kind: "image" | "og" | "pdf" = "image") {
  let hash = 0;
  for (const char of certificate.name) hash = (Math.imul(31, hash) + char.codePointAt(0)!) >>> 0;
  return `${certificatePath(certificate.id)}/${kind}?v=${hash.toString(36)}`;
}

/** Opens LinkedIn's "Add license or certification" form with every field filled in. */
export function linkedInAddUrl(certificate: Certificate): string {
  const issued = new Date(certificate.issuedAt);
  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: `${certificate.examTitle} (independent)`,
    organizationName: siteConfig.name,
    issueYear: String(issued.getUTCFullYear()),
    issueMonth: String(issued.getUTCMonth() + 1),
    certUrl: certificateUrl(certificate.id),
    certId: certificate.id,
  });
  return `https://www.linkedin.com/profile/add?${params}`;
}

export function linkedInShareUrl(id: string): string {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(certificateUrl(id))}`;
}

export function formatCertificateDate(issuedAt: string): string {
  return new Date(issuedAt).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}

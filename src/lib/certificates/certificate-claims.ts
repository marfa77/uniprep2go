import type { CertificateClaim } from "./certificate";

/** Certificates earned in this browser, so the holder can come back to them without an account. */
const CLAIMS_KEY = "uniprep_certificates";
const NAME_KEY = "uniprep_certificate_name";

type SavedClaim = CertificateClaim & { examSlug: string };

export function readCertificateClaims(): SavedClaim[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(CLAIMS_KEY) ?? "[]");
    return Array.isArray(parsed) ? (parsed as SavedClaim[]) : [];
  } catch {
    return [];
  }
}

export function saveCertificateClaim(claim: SavedClaim): void {
  try {
    const others = readCertificateClaims().filter((saved) => saved.id !== claim.id);
    localStorage.setItem(CLAIMS_KEY, JSON.stringify([claim, ...others].slice(0, 100)));
  } catch {
    // Storage is blocked: the certificate still works from the results screen.
  }
}

export function readCertificateName(): string {
  try {
    return localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveCertificateName(name: string): void {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch {
    // Only a convenience for the next certificate.
  }
}

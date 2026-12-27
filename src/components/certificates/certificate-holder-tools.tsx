"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { linkedInAddUrl, linkedInShareUrl, type Certificate, type CertificateClaim } from "@/lib/certificates/certificate";
import { readCertificateClaims } from "@/lib/certificates/certificate-claims";
import { getCertificateCopy } from "@/lib/certificates/certificate-copy";
import { CertificateNameForm } from "./certificate-name-form";

const LINKEDIN_BUTTON =
  "inline-flex min-h-12 items-center justify-center rounded-[6px] px-5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

/** Shown only in the browser that earned the certificate. */
export function CertificateHolderTools({ certificate }: { certificate: Certificate }) {
  const router = useRouter();
  const [claim, setClaim] = useState<CertificateClaim | null>(null);

  useEffect(() => {
    // Browser storage is not available while the page renders on the server.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setClaim(readCertificateClaims().find((saved) => saved.id === certificate.id) ?? null);
  }, [certificate.id]);

  if (!claim) return null;
  const copy = getCertificateCopy("en");

  if (!certificate.name) {
    return <CertificateNameForm claim={claim} copy={copy} onNamed={() => router.refresh()} />;
  }
  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <a className={`${LINKEDIN_BUTTON} bg-[#0a66c2] text-white hover:bg-[#004182]`} href={linkedInAddUrl(certificate)} rel="noopener noreferrer" target="_blank">
          Add to LinkedIn profile
        </a>
        <a className={`${LINKEDIN_BUTTON} border border-[#0a66c2] text-[#0a66c2] hover:bg-white`} href={linkedInShareUrl(certificate.id)} rel="noopener noreferrer" target="_blank">
          Share as a post
        </a>
      </div>
      <details className="mt-4 text-sm text-muted">
        <summary className="cursor-pointer font-medium text-navy">Correct the name</summary>
        <CertificateNameForm
          claim={claim}
          copy={copy}
          initialName={certificate.name}
          onNamed={() => router.refresh()}
          submitLabel="Save name"
        />
      </details>
    </div>
  );
}

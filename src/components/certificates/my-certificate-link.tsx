"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { certificatePath } from "@/lib/certificates/certificate";
import { readCertificateClaims } from "@/lib/certificates/certificate-claims";

/** Brings a holder back to the certificate already earned on this exam. */
export function MyCertificateLink({ examSlug, label }: { examSlug: string; label: string }) {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    // Browser storage is not available while the page renders on the server.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setId(readCertificateClaims().find((claim) => claim.examSlug === examSlug)?.id ?? null);
  }, [examSlug]);

  if (!id) return null;
  return (
    <Link className="mt-4 inline-block font-semibold text-navy underline underline-offset-4" href={certificatePath(id)}>
      {id}: {label}
    </Link>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  certificateImagePath, certificatePath, type Certificate, type CertificateClaim,
} from "@/lib/certificates/certificate";
import { saveCertificateClaim } from "@/lib/certificates/certificate-claims";
import { getCertificateCopy } from "@/lib/certificates/certificate-copy";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { CertificateNameForm } from "./certificate-name-form";

/** Results screen: the certificate of a passed full test. */
export function CertificateEarnedCard({ claim, examSlug, locale }: {
  claim: CertificateClaim;
  examSlug: string;
  locale: MockRunnerUiLocale;
}) {
  const copy = getCertificateCopy(locale);
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    saveCertificateClaim({ ...claim, examSlug });
  }, [claim, examSlug]);

  return (
    <section aria-labelledby="certificate-earned" className="rounded-[6px] border border-[#d9c08d] bg-[#fdfaf2] p-5 sm:p-6">
      <h2 className="font-serif text-xl font-bold tracking-tight text-ink" id="certificate-earned">{copy.earned}</h2>
      {certificate ? (
        <Link className="mt-4 block text-[15px] font-semibold text-navy underline underline-offset-4" href={certificatePath(certificate.id)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn on request, already sized */}
          <img
            alt={`${certificate.examTitle}, ${certificate.name}, ${certificate.score}%`}
            className="mb-3 aspect-[2000/1414] w-full bg-line"
            height={1414}
            src={certificateImagePath(certificate)}
            width={2000}
          />
          {copy.open}
        </Link>
      ) : (
        <CertificateNameForm claim={claim} copy={copy} onNamed={setCertificate} />
      )}
    </section>
  );
}

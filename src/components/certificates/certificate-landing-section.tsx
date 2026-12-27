import Image from "next/image";
import { certificateExamTitle } from "@/lib/certificates/certificate-exam";
import { getCertificateCopy } from "@/lib/certificates/certificate-copy";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { MyCertificateLink } from "./my-certificate-link";

/** Practice test and deck pages: what the certificate looks like and how to earn it. */
export function CertificateLandingSection({ config, locale }: { config: MockExamConfig; locale?: MockRunnerUiLocale | null }) {
  const copy = getCertificateCopy(locale);
  return (
    <section aria-labelledby="certificate-heading" className="mt-12" id="certificate">
      <h2 className="text-2xl font-semibold tracking-tight" id="certificate-heading">{copy.heading}</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[#4f493e]">{copy.body(config.passRule.passPercent)}</p>
      <Image
        alt={`Sample certificate: ${certificateExamTitle(config)}`}
        className="mt-5 h-auto w-full max-w-2xl shadow-[0_10px_30px_-12px_rgba(21,34,56,0.45)]"
        height={1414}
        sizes="(min-width: 720px) 672px, 100vw"
        src={`/certificates/sample/${config.slug}`}
        width={2000}
      />
      <MyCertificateLink examSlug={config.slug} label={copy.open} />
    </section>
  );
}

"use client";

import { useId, useState, type FormEvent } from "react";
import {
  CERTIFICATE_NAME_MAX, normalizeCertificateName, type Certificate, type CertificateClaim,
} from "@/lib/certificates/certificate";
import { readCertificateName, saveCertificateName } from "@/lib/certificates/certificate-claims";
import type { getCertificateCopy } from "@/lib/certificates/certificate-copy";

type CertificateNameFormProps = {
  claim: CertificateClaim;
  copy: ReturnType<typeof getCertificateCopy>;
  initialName?: string;
  submitLabel?: string;
  onNamed: (certificate: Certificate) => void;
};

/** Rendered only in the browser, after a claim is known. */
export function CertificateNameForm({ claim, copy, initialName, submitLabel, onNamed }: CertificateNameFormProps) {
  const inputId = useId();
  const [name, setName] = useState(() => initialName || readCertificateName());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const clean = normalizeCertificateName(name);
    if (!clean) {
      setError(copy.badName);
      return;
    }
    setBusy(true);
    setError(null);
    const response = await fetch(`/api/certificates/${claim.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: claim.key, name: clean }),
    }).catch(() => null);
    const data = (await response?.json().catch(() => null)) as { certificate?: Certificate } | null | undefined;
    setBusy(false);
    if (!response?.ok || !data?.certificate) {
      setError(copy.failed);
      return;
    }
    saveCertificateName(clean);
    onNamed(data.certificate);
  }

  return (
    <form className="mt-4" noValidate onSubmit={submit}>
      <label className="block text-sm font-medium text-ink" htmlFor={inputId}>{copy.nameLabel}</label>
      <div className="mt-1.5 flex flex-col gap-2.5 sm:flex-row">
        <input
          aria-describedby={`${inputId}-note`}
          aria-invalid={Boolean(error)}
          autoComplete="name"
          className="h-12 w-full min-w-0 rounded-[6px] border border-line bg-white px-3.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          data-clarity-mask="true"
          id={inputId}
          maxLength={CERTIFICATE_NAME_MAX}
          onChange={(event) => setName(event.target.value)}
          type="text"
          value={name}
        />
        <button
          className="h-12 shrink-0 rounded-[6px] bg-navy px-5 text-[15px] font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-60"
          disabled={busy}
          type="submit"
        >
          {submitLabel ?? copy.create}
        </button>
      </div>
      <p className="mt-2 text-[13px] leading-snug text-muted" id={`${inputId}-note`}>{copy.publicNote}</p>
      {error ? <p className="mt-2 text-sm text-[#7a2e2e]" role="alert">{error}</p> : null}
    </form>
  );
}

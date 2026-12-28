"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CERTIFICATE_NAME_MAX } from "@/lib/certificates/certificate";
import { saveCertificateName } from "@/lib/certificates/certificate-claims";
import { btnPrimary } from "@/lib/ui-button-classes";

export function JoinGroupForm({ code }: { code: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const response = await fetch("/api/groups/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, name }),
    }).catch(() => null);
    const data = (await response?.json().catch(() => null)) as { ok?: boolean; message?: string } | null | undefined;
    setBusy(false);
    if (!data?.ok) {
      setError(data?.message ?? "That did not work. Please try again.");
      return;
    }
    // The same name is offered when a certificate is earned.
    saveCertificateName(name.trim());
    router.refresh();
  }

  return (
    <form className="mt-8 border border-line bg-white p-5 sm:p-6" onSubmit={submit}>
      <label className="block font-medium" htmlFor="learner-name">Your full name</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          autoComplete="name"
          className="h-12 w-full min-w-0 rounded-[6px] border border-line bg-white px-3.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          data-clarity-mask="true"
          id="learner-name"
          maxLength={CERTIFICATE_NAME_MAX}
          onChange={(event) => setName(event.target.value)}
          required
          type="text"
          value={name}
        />
        <button className={`${btnPrimary} shrink-0`} disabled={busy} type="submit">Join the group</button>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        Your organizer will see this name, your complete test results and your certificates.
      </p>
      {error ? <p className="mt-3 text-[#7a2e2e]" role="alert">{error}</p> : null}
    </form>
  );
}

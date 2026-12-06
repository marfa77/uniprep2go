"use client";

import { useState } from "react";
import { btnPrimary } from "@/lib/ui-button-classes";

export function MagicLinkConfirmForm({ token }: { token: string }) {
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      action="/api/auth/magic-link/verify"
      className="mx-auto max-w-md space-y-4"
      method="post"
      onSubmit={() => setSubmitting(true)}
    >
      <input name="token" type="hidden" value={token} />
      <p className="text-sm leading-6 text-muted">
        Email scanners open links without clicking. Confirm below to finish signing in — this uses your one-time link.
      </p>
      <button className={btnPrimary} disabled={submitting} type="submit">
        {submitting ? "Signing in…" : "Sign in to UniPrep2Go"}
      </button>
    </form>
  );
}
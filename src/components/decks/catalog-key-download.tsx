"use client";

import { useState } from "react";
import { btnSecondary } from "@/lib/ui-button-classes";

export function CatalogKeyDownload({ slug }: { slug: string }) {
  const [licenseKey, setLicenseKey] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/catalog-key/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) {
        setMessage(data.message ?? "That key did not unlock the catalog.");
        setBusy(false);
        return;
      }
      window.location.assign(`/api/catalog-key/download?slug=${encodeURIComponent(slug)}`);
    } catch {
      setMessage("Could not reach the site. Try again in a minute.");
      setBusy(false);
    }
  }

  return (
    <form className="mt-4 flex max-w-xl flex-col gap-2" onSubmit={onSubmit}>
      <label className="text-sm font-medium text-[#18140f]" htmlFor={`catalog-key-${slug}`}>
        Catalog key from the Gumroad receipt
      </label>
      <input
        autoComplete="off"
        className="min-h-12 rounded-md border border-[#18140f]/20 bg-white px-3 text-base text-[#18140f]"
        id={`catalog-key-${slug}`}
        name="licenseKey"
        onChange={(event) => setLicenseKey(event.target.value)}
        spellCheck={false}
        value={licenseKey}
      />
      <button className={btnSecondary} disabled={busy || licenseKey.trim().length === 0} type="submit">
        {busy ? "Checking key…" : "Download with key"}
      </button>
      {message ? (
        <p className="text-sm leading-6 text-[#5f5749]" role="alert">
          {message}
        </p>
      ) : (
        <p className="text-sm leading-6 text-[#5f5749]">
          Gumroad opens in a new tab. This page stays here. Paste the key from the receipt and the file downloads on this page. The same key works for every Anki deck and PDF on the site.
        </p>
      )}
    </form>
  );
}

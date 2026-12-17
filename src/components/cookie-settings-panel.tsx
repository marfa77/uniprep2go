"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COOKIE_SETTINGS_OPEN_EVENT } from "@/lib/analytics-consent";
import { useAnalyticsConsentState } from "@/lib/use-analytics-consent-state";
import { writeCookieConsent } from "@/lib/cookie-consent";
import { btnPrimarySm, btnSecondarySm } from "@/lib/ui-button-classes";

export function CookieSettingsFooterLink({ label }: { label?: string } = {}) {
  const [open, setOpen] = useState(false);
  const { storedConsent, analyticsGranted } = useAnalyticsConsentState();

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(COOKIE_SETTINGS_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(COOKIE_SETTINGS_OPEN_EVENT, onOpen);
  }, []);

  const statusLabel =
    storedConsent === "accepted"
      ? "Analytics on"
      : storedConsent === "rejected" || !analyticsGranted
        ? "Analytics off"
        : "Default for your region";

  return (
    <>
      <button
        type="button"
        className="text-left hover:text-ink focus:outline-none focus:ring-2 focus:ring-[#1f3a5f]"
        onClick={() => setOpen(true)}
      >
        {label ?? "Do not track / Cookie settings"}
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-[#18140f]/25 p-4 sm:items-center"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-labelledby="cookie-settings-title"
            aria-modal="true"
            className="w-full max-w-md rounded-lg border border-[#18140f]/15 bg-[#fffaf0] p-5 shadow-lg"
            onClick={(event: React.MouseEvent) => event.stopPropagation()}
          >
            <h2 id="cookie-settings-title" className="text-base font-semibold text-[#18140f]">
              Cookie settings
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#4f493e]">
              Current status: <span className="font-medium text-[#18140f]">{statusLabel}</span>.
              Optional analytics include Google Analytics, Ahrefs Analytics, and Microsoft Clarity
              session recording. First-party /api/events metrics always run without third-party cookies.
            </p>
            <p className="mt-2 text-xs leading-5 text-[#6d6252]">
              See our{" "}
              <Link className="underline" href="/cookies">
                Cookie Policy
              </Link>{" "}
              and{" "}
              <Link className="underline" href="/privacy">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                className={btnSecondarySm}
                onClick={() => {
                  writeCookieConsent("rejected");
                  setOpen(false);
                }}
              >
                Turn off analytics
              </button>
              <button
                type="button"
                className={btnPrimarySm}
                onClick={() => {
                  writeCookieConsent("accepted");
                  setOpen(false);
                }}
              >
                Allow analytics
              </button>
              <button type="button" className={btnSecondarySm} onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
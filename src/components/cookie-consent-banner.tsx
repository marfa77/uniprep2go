"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { useAnalyticsConsentState } from "@/lib/use-analytics-consent-state";
import { writeCookieConsent } from "@/lib/cookie-consent";
import { btnPrimarySm, btnSecondarySm } from "@/lib/ui-button-classes";
import { civicMockPageUiLocaleForPathname } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getCivicCookieConsentCopy } from "@/lib/mock-exams/civic-cookie-consent-copy";

const COOKIE_OFFSET_VAR = "--cookie-banner-offset";

export function CookieConsentBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { bannerOpen } = useAnalyticsConsentState();
  const pathname = usePathname() ?? "/";
  const civicLocale = civicMockPageUiLocaleForPathname(pathname);
  const copy = civicLocale ? getCivicCookieConsentCopy(civicLocale) : null;

  useLayoutEffect(() => {
    if (!bannerOpen) {
      document.documentElement.style.removeProperty(COOKIE_OFFSET_VAR);
      return;
    }

    const node = bannerRef.current;
    if (!node) {
      return;
    }

    const updateOffset = () => {
      document.documentElement.style.setProperty(
        COOKIE_OFFSET_VAR,
        `${node.getBoundingClientRect().height}px`,
      );
    };

    updateOffset();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateOffset) : null;
    observer?.observe(node);
    window.addEventListener("resize", updateOffset);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateOffset);
      document.documentElement.style.removeProperty(COOKIE_OFFSET_VAR);
    };
  }, [bannerOpen]);

  if (!bannerOpen) {
    return null;
  }

  const ariaLabel = copy?.bannerAriaLabel ?? "Cookie consent";
  const title = copy?.bannerTitle ?? "Cookies and analytics";
  const mobileLead = copy?.bannerMobileLead ?? "Optional analytics cookies.";
  const detailsLink = copy?.bannerDetailsLink ?? "Details";
  const body = copy?.bannerBody ??
    "We use strictly necessary local storage for your cookie choice. Optional Google Analytics, Ahrefs Analytics, and Microsoft Clarity session recording load only when you accept. Basic first-party page metrics run without cookies. See our";
  const cookiePolicy = copy?.cookiePolicy ?? "Cookie Policy";
  const privacyPolicy = copy?.privacyPolicy ?? "Privacy Policy";
  const rejectLabel = copy?.rejectAnalytics ?? "Reject analytics";
  const acceptLabel = copy?.acceptAnalytics ?? "Accept analytics";

  return (
    <div
      ref={bannerRef}
      className="fixed inset-x-0 bottom-0 z-50 max-w-[100vw] overflow-x-hidden border-t border-[#18140f]/15 bg-[#fffaf0]/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:p-5 [html[data-mock-session]_&]:px-3 [html[data-mock-session]_&]:py-2"
      role="dialog"
      aria-label={ariaLabel}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 max-sm:gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4 [html[data-mock-session]_&]:flex-col [html[data-mock-session]_&]:gap-2 sm:[html[data-mock-session]_&]:flex-row sm:[html[data-mock-session]_&]:items-center">
        <div className="max-w-3xl space-y-0 text-sm leading-6 sm:space-y-2 text-[#4f493e]">
          <p className="hidden font-semibold text-[#18140f] sm:block [html[data-mock-session]_&]:hidden">{title}</p>
          <p className="text-xs leading-5 sm:hidden [html[data-mock-session]_&]:block">
            {mobileLead}{" "}
            <Link className="underline decoration-[#18140f]/30 underline-offset-4" href="/cookies">
              {detailsLink}
            </Link>
          </p>
          <p className="hidden sm:block [html[data-mock-session]_&]:hidden">
            {body}{" "}
            <Link className="underline decoration-[#18140f]/30 underline-offset-4" href="/cookies">
              {cookiePolicy}
            </Link>{" "}
            {copy?.policyAnd ?? "and"}{" "}
            <Link className="underline decoration-[#18140f]/30 underline-offset-4" href="/privacy">
              {privacyPolicy}
            </Link>
            .
          </p>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-2 max-sm:flex-col sm:w-auto sm:flex-row sm:shrink-0 [html[data-mock-session]_&]:flex-col sm:[html[data-mock-session]_&]:flex-row">
          <button
            className={`${btnSecondarySm} w-full min-w-0 whitespace-normal text-center max-sm:px-3 max-sm:py-2 sm:w-auto sm:whitespace-nowrap`}
            type="button"
            onClick={() => writeCookieConsent("rejected")}
          >
            {rejectLabel}
          </button>
          <button
            className={`${btnPrimarySm} w-full min-w-0 whitespace-normal text-center max-sm:px-3 max-sm:py-2 sm:w-auto sm:whitespace-nowrap`}
            type="button"
            onClick={() => writeCookieConsent("accepted")}
          >
            {acceptLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
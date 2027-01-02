"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { HeaderMockSearch } from "@/components/header-mock-search";
import { SiteAccessBadges } from "@/components/site-access-badges";
import type { SiteHeaderCta } from "@/lib/site-header-access";
import { btnPrimarySm, btnSecondarySm } from "@/lib/ui-button-classes";
import { dubaiPremium } from "@/lib/dubai-rera-broker-premium";
import { useExamPassAccessUi } from "@/lib/use-exam-pass-access-ui";
import { btnFocus, cx } from "@/lib/ui-button-classes";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { getCivicSiteNavCopy } from "@/lib/mock-exams/civic-mock-site-nav-copy";

const navLinksEn = [
  { href: "/mock-exams", label: "Practice tests" },
  { href: "/decks", label: "Decks" },
  { href: "/certificates", label: "Certificates" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "Questions" },
  { href: "/finance-anki-decks", label: "Finance" },
  { href: "/mock-exams/v/licensing", label: "Securities" },
  { href: "/mock-exams/v/real-estate", label: "State licenses" },
  { href: "/schools-and-employers", label: "Schools and employers" },
  { href: "/contact", label: "Contact" },
] as const;

export function MobileSiteNav({
  authHref = "/login",
  authLabel = "Sign in",
  menuLabel = "Menu",
  chromeLocale,
  compact = false,
  defaultOpen = false,
  cta,
  examSlug,
  initialBadgeLabels,
  premiumDark = false,
  hidePurchaseCta = false,
  initialExamPassActive = false,
}: {
  authHref?: string;
  authLabel?: string;
  menuLabel?: string;
  compact?: boolean;
  chromeLocale?: MockRunnerUiLocale | null;
  cta?: SiteHeaderCta;
  examSlug?: string | null;
  initialBadgeLabels?: string[];
  /** Test / Storybook: render the panel open on first paint. */
  defaultOpen?: boolean;
  premiumDark?: boolean;
  hidePurchaseCta?: boolean;
  initialExamPassActive?: boolean;
}) {
  const access = useExamPassAccessUi(examSlug ?? undefined, {
    examPassActive: initialExamPassActive,
  });
  const paidHeaderCta = hidePurchaseCta || Boolean(access.examPassActive);
  const nav =
    chromeLocale && chromeLocale !== "en" ? getCivicSiteNavCopy(chromeLocale) : null;
  const navLinks = nav
    ? [
        { href: "/mock-exams", label: nav.practiceTests },
        { href: "/decks", label: nav.decks },
        { href: "/blog", label: nav.blog },
        { href: "/faq", label: nav.questions },
        { href: "/finance-anki-decks", label: nav.finance },
        { href: "/mock-exams/v/licensing", label: nav.securities },
        { href: "/mock-exams/v/real-estate", label: nav.stateLicenses },
        { href: "/sell-anki-deck", label: nav.sellADeck },
        { href: "/contact", label: nav.contact },
      ]
    : navLinksEn;
  const [open, setOpen] = useState(defaultOpen);
  const menuId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !focusable || focusable.length === 0) {
        return;
      }

      const items = Array.from(focusable);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  return (
    <div
      className={cx(
        compact ? "relative" : "relative flex shrink-0 items-center gap-2",
        compact ? "relative" : "relative lg:hidden",
      )}
    >
      {cta && !compact && premiumDark && !paidHeaderCta ? (
        <Link
          className={cx(
            premiumDark
              ? cta.tone === "purchase"
                ? `${dubaiPremium.siteHeaderCtaPurchase} px-2.5 text-xs max-w-[7.5rem] whitespace-normal text-center leading-tight sm:max-w-none sm:whitespace-nowrap sm:px-3`
                : cta.tone === "status"
                  ? `${dubaiPremium.siteHeaderCtaStatus} whitespace-nowrap px-3 text-xs`
                  : `${dubaiPremium.siteHeaderNavLink} whitespace-nowrap px-3 text-xs`
              : cta.tone === "purchase"
                ? `${btnPrimarySm} whitespace-nowrap px-3 text-xs`
                : `${btnSecondarySm} whitespace-nowrap px-3 text-xs`,
          )}
          href={cta.href}
        >
          {cta.label}
        </Link>
      ) : null}
      <button
        ref={buttonRef}
        aria-controls={menuId}
        aria-expanded={open}
        aria-label={
          open
            ? (nav?.closeMenuAriaLabel ?? "Close menu")
            : (nav?.openMenuAriaLabel ?? "Open menu")
        }
        className={cx(
          compact
            ? premiumDark
              ? "-my-2 flex min-h-11 min-w-11 items-center justify-end text-sm font-medium text-[#e0d6c8] hover:text-[#f5edd8]"
              : "-my-2 flex min-h-11 min-w-11 items-center justify-end text-sm font-medium text-muted hover:text-navy"
            : premiumDark
              ? "inline-flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-[#c9a962]/30 px-3 text-sm font-semibold text-[#f5edd8] transition hover:border-[#d4bc7a]/50"
              : "inline-flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-[#18140f]/15 px-3 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f]/30",
          btnFocus,
        )}
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {menuLabel}
      </button>
      {open ? (
        <>
          <button
            aria-label={nav?.closeMenuAriaLabel ?? "Close menu"}
            className="fixed inset-0 z-40 bg-[#18140f]/25"
            onClick={() => setOpen(false)}
            type="button"
          />
          <nav
            ref={panelRef}
            aria-label="Mobile"
            className="absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-[16rem] rounded-md border border-line bg-white p-2"
            id={menuId}
          >
            <div className="px-2 pb-2 pt-1">
              <SiteAccessBadges
                className="mb-2 px-1"
                examSlug={examSlug}
                initialLabels={initialBadgeLabels}
                layout="stack"
                premiumDark={premiumDark}
              />
              <HeaderMockSearch
                compact
                onSubmitted={() => setOpen(false)}
                placeholder={nav?.searchExamsPlaceholder ?? "Search exams…"}
              />
            </div>
            <Link
              className={cx(
                "block rounded-xl px-4 py-3 text-sm font-medium text-[#18140f] transition hover:bg-[#f7f3ea]",
                btnFocus,
              )}
              href={authHref}
              onClick={() => setOpen(false)}
            >
              {authLabel}
            </Link>
            {navLinks.map((link) => (
              <Link
                className={cx(
                  "block rounded-xl px-4 py-3 text-sm font-medium text-[#18140f] transition hover:bg-[#f7f3ea]",
                  btnFocus,
                )}
                href={link.href}
                key={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </>
      ) : null}
    </div>
  );
}

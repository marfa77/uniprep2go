"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { HeaderMockSearch } from "@/components/header-mock-search";
import { SiteAccessBadges } from "@/components/site-access-badges";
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
  highContrastMenu = false,
  defaultOpen = false,
}: {
  authHref?: string;
  authLabel?: string;
  menuLabel?: string;
  compact?: boolean;
  /** Practice header on light paper — Menu label ≥4.5:1 (non-Dubai). */
  highContrastMenu?: boolean;
  chromeLocale?: MockRunnerUiLocale | null;
  /** Test / Storybook: render the panel open on first paint. */
  defaultOpen?: boolean;
}) {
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
    <div className={compact ? "relative" : "relative lg:hidden"}>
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
            ? highContrastMenu
              ? "-my-2 flex min-h-11 min-w-11 items-center justify-end text-sm font-semibold text-[#4f493e] hover:text-navy"
              : "-my-2 flex min-h-11 min-w-11 items-center justify-end text-sm font-medium text-muted hover:text-navy"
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
              <SiteAccessBadges className="mb-2 px-1" layout="stack" />
              <HeaderMockSearch
                compact
                highContrastPlaceholder={highContrastMenu}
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

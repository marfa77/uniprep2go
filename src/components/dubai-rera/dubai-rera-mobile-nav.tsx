"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { HeaderMockSearch } from "@/components/header-mock-search";
import { DubaiReraAccessBadges } from "@/components/dubai-rera/dubai-rera-access-badges";
import type { DubaiSiteHeaderCta } from "@/lib/dubai-rera/site-header-access";
import { dubaiPremium } from "@/lib/dubai-rera-broker-premium";
import { useExamPassAccessUi } from "@/lib/dubai-rera/use-exam-pass-access-ui";
import { btnFocus, cx } from "@/lib/ui-button-classes";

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

const menuLinkClass =
  "block rounded-xl px-4 py-3 text-sm font-medium text-[#f5edd8] transition hover:bg-[#1f2835] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a962]";

export function DubaiReraMobileNav({
  authHref = "/login",
  authLabel = "Sign in",
  menuLabel = "Menu",
  cta,
  examSlug,
  initialBadgeLabels,
  hidePurchaseCta = false,
  initialExamPassActive = false,
  compact = false,
  defaultOpen = false,
}: {
  authHref?: string;
  authLabel?: string;
  menuLabel?: string;
  compact?: boolean;
  cta?: DubaiSiteHeaderCta;
  examSlug?: string | null;
  initialBadgeLabels?: string[];
  hidePurchaseCta?: boolean;
  initialExamPassActive?: boolean;
  defaultOpen?: boolean;
}) {
  const access = useExamPassAccessUi(examSlug ?? undefined, {
    examPassActive: initialExamPassActive,
  });
  const paidHeaderCta = hidePurchaseCta || Boolean(access.examPassActive);
  const [open, setOpen] = useState(defaultOpen);
  const menuId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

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

      if (event.key !== "Tab" || !focusable || focusable.length === 0) return;

      const items = Array.from(focusable);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;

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
        compact ? "relative" : "relative flex shrink-0 items-center gap-2 lg:hidden",
      )}
    >
      {cta && !compact && !paidHeaderCta ? (
        <Link
          className={cx(
            cta.tone === "purchase"
              ? `${dubaiPremium.siteHeaderCtaPurchase} px-2.5 text-xs max-w-[7.5rem] whitespace-normal text-center leading-tight sm:max-w-none sm:whitespace-nowrap sm:px-3`
              : cta.tone === "status"
                ? `${dubaiPremium.siteHeaderCtaStatus} whitespace-nowrap px-3 text-xs`
                : `${dubaiPremium.siteHeaderNavLink} whitespace-nowrap px-3 text-xs`,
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
        aria-label={open ? "Close menu" : "Open menu"}
        className={cx(
          compact
            ? "-my-2 flex min-h-11 min-w-11 items-center justify-end text-sm font-medium text-[#e0d6c8] hover:text-[#f5edd8]"
            : "inline-flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-[#c9a962]/30 px-3 text-sm font-semibold text-[#f5edd8] transition hover:border-[#d4bc7a]/50",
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
            aria-label="Close menu"
            className="fixed inset-0 z-40 bg-[#18140f]/55"
            onClick={() => setOpen(false)}
            type="button"
          />
          <nav
            ref={panelRef}
            aria-label="Mobile"
            className="absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-[16rem] max-w-[min(20rem,calc(100vw-2rem))] rounded-md border border-[#c9a962]/35 bg-[#141a22] p-2 shadow-lg"
            data-dubai-mobile-menu=""
            id={menuId}
          >
            <div className="px-2 pb-2 pt-1">
              <DubaiReraAccessBadges
                className="mb-2 px-1"
                examSlug={examSlug}
                initialLabels={initialBadgeLabels}
                layout="stack"
              />
              <HeaderMockSearch
                compact
                onSubmitted={() => setOpen(false)}
                placeholder="Search exams…"
              />
            </div>
            <Link className={menuLinkClass} href={authHref} onClick={() => setOpen(false)}>
              {authLabel}
            </Link>
            {navLinksEn.map((link) => (
              <Link
                className={menuLinkClass}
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
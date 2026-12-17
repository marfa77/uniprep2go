import Link from "next/link";
import { cookies } from "next/headers";
import { MobileSiteNav } from "@/components/mobile-site-nav";
import { BUYER_SESSION_COOKIE, verifyBuyerSession } from "@/lib/buyer/session-token";
import { SiteAccessBadges } from "@/components/site-access-badges";
import { btnFocus, btnLinkNav, btnPrimarySm, cx } from "@/lib/ui-button-classes";
import { siteConfig } from "@/lib/site";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { getCivicChromeCopy } from "@/lib/mock-exams/civic-mock-chrome-copy";

const headerLinks = [
  { href: "/mock-exams", label: "Practice tests" },
  { href: "/decks", label: "Decks" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "Questions" },
] as const;

export type SiteHeaderCta = {
  href: string;
  label: string;
};

function defaultHeaderCta(): SiteHeaderCta {
  return {
    href: "/mock-exams",
    label: "Free practice tests",
  };
}

export async function SiteHeader({
  cta,
  chromeLocale,
}: {
  cta?: SiteHeaderCta;
  /** Localized mobile nav chrome (civic mock pages). */
  chromeLocale?: MockRunnerUiLocale | null;
}) {
  const resolved = cta ?? defaultHeaderCta();
  const jar = await cookies();
  const buyer = verifyBuyerSession(jar.get(BUYER_SESSION_COOKIE)?.value);
  const authHref = buyer ? "/account" : "/login";
  const authLabel = buyer ? "Account" : "Sign in";
  return (
    <header className="border-b border-line bg-paper">
      <div className="h-1 bg-navy" />
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 text-sm">
        <Link
          className={cx("font-serif text-2xl font-normal tracking-tight text-ink", btnFocus)}
          href="/"
          aria-label={`${siteConfig.name} home`}
        >
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-4 sm:flex sm:gap-6">
          {headerLinks.map((link) => (
            <Link className={btnLinkNav} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <SiteAccessBadges className="shrink-0" />
          <Link className={btnLinkNav} href={authHref}>
            {authLabel}
          </Link>
          <Link className={btnPrimarySm} href={resolved.href}>
            {resolved.label}
          </Link>
        </div>
        <MobileSiteNav
          authHref={authHref}
          authLabel={authLabel}
          menuLabel={
            chromeLocale && chromeLocale !== "en"
              ? getCivicChromeCopy(chromeLocale).menu
              : undefined
          }
        />
      </nav>
    </header>
  );
}

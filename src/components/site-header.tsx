import Link from "next/link";
import { cookies } from "next/headers";
import { MobileSiteNav } from "@/components/mobile-site-nav";
import { PracticeHeaderStartLink } from "@/components/mock-exams/practice-header-start-link";
import { BUYER_SESSION_COOKIE, verifyBuyerSession } from "@/lib/buyer/session-token";
import { SiteAccessBadges } from "@/components/site-access-badges";
import { btnFocus, btnLinkNav, btnPrimarySm, cx } from "@/lib/ui-button-classes";
import { siteConfig } from "@/lib/site";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { getCivicChromeCopy } from "@/lib/mock-exams/civic-mock-chrome-copy";
import { getCivicSiteNavCopy } from "@/lib/mock-exams/civic-mock-site-nav-copy";

const headerLinksEn = [
  { href: "/mock-exams", label: "Practice tests" },
  { href: "/decks", label: "Decks" },
  { href: "/certificates", label: "Certificates" },
  { href: "/schools-and-employers", label: "Schools and employers" },
  { href: "/blog", label: "Blog" },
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
  practice = false,
  practiceHeaderLegacy = false,
  practiceMockSlug,
  initialExamPassActive = false,
}: {
  cta?: SiteHeaderCta;
  practice?: boolean;
  /** Dubai practice: keep main header CTA copy (#228 owns redesign). */
  practiceHeaderLegacy?: boolean;
  practiceMockSlug?: string;
  initialExamPassActive?: boolean;
  /** Localized mobile nav chrome (civic mock pages). */
  chromeLocale?: MockRunnerUiLocale | null;
}) {
  const resolved = cta ?? defaultHeaderCta();
  const jar = await cookies();
  const buyer = verifyBuyerSession(jar.get(BUYER_SESSION_COOKIE)?.value);
  const authHref = buyer ? "/account" : "/login";
  const nav =
    chromeLocale && chromeLocale !== "en" ? getCivicSiteNavCopy(chromeLocale) : null;
  const headerLinks = nav
    ? [
        { href: "/mock-exams", label: nav.practiceTests },
        { href: "/decks", label: nav.decks },
        { href: "/blog", label: nav.blog },
        { href: "/faq", label: nav.questions },
      ]
    : headerLinksEn;
  const authLabel = buyer ? (nav?.account ?? "Account") : (nav?.signIn ?? "Sign in");
  if (practice) {
    const startHref = resolved.href === "#start-mock" ? resolved.href : null;
    return (
      <header className="border-t-4 border-b border-t-navy border-b-line">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-5 py-3">
          <Link className={cx("font-serif text-xl font-bold tracking-tight", btnFocus)} href="/">
            {siteConfig.name}
          </Link>
          <div className="flex shrink-0 items-center gap-2">
            {startHref ? (
              practiceHeaderLegacy ? (
                <a className={cx(btnPrimarySm, "max-[360px]:hidden")} href={startHref}>
                  {resolved.label}
                </a>
              ) : practiceMockSlug ? (
                <PracticeHeaderStartLink
                  initialExamPassActive={initialExamPassActive}
                  mockSlug={practiceMockSlug}
                />
              ) : (
                <a className={cx(btnPrimarySm, "max-[360px]:hidden")} href={startHref}>
                  {resolved.label}
                </a>
              )
            ) : null}
            <MobileSiteNav
              compact
              authHref={authHref}
              authLabel={authLabel}
              highContrastMenu={!practiceHeaderLegacy}
            />
          </div>
        </div>
      </header>
    );
  }
  return (
    <header className="border-b border-line bg-paper">
      <div className="h-1 bg-navy" />
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 text-sm">
        <Link
          className={cx("font-serif text-2xl font-normal tracking-tight text-ink", btnFocus)}
          href="/"
          aria-label={nav?.homeAriaLabel ?? `${siteConfig.name} home`}
        >
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-4 lg:flex lg:gap-6">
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
          chromeLocale={chromeLocale}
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

import Link from "next/link";
import { cookies } from "next/headers";
import { MobileSiteNav } from "@/components/mobile-site-nav";
import { BUYER_SESSION_COOKIE, verifyBuyerSession } from "@/lib/buyer/session-token";
import { SiteAccessBadges } from "@/components/site-access-badges";
import { btnFocus, btnLinkNav, btnPrimarySm, btnSecondarySm, cx } from "@/lib/ui-button-classes";
import { siteConfig } from "@/lib/site";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { getCivicChromeCopy } from "@/lib/mock-exams/civic-mock-chrome-copy";
import { getCivicSiteNavCopy } from "@/lib/mock-exams/civic-mock-site-nav-copy";
import type { SiteHeaderCta } from "@/lib/site-header-access";
import { dubaiPremium } from "@/lib/dubai-rera-broker-premium";

export type { SiteHeaderCta };

const headerLinksEn = [
  { href: "/mock-exams", label: "Practice tests" },
  { href: "/decks", label: "Decks" },
  { href: "/certificates", label: "Certificates" },
  { href: "/schools-and-employers", label: "Schools and employers" },
  { href: "/blog", label: "Blog" },
] as const;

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
  examSlug,
  initialBadgeLabels,
  premiumDark = false,
  hidePurchaseCta = false,
}: {
  cta?: SiteHeaderCta;
  practice?: boolean;
  /** When set, badges reflect this exam only (no legacy Mock Pass chip). */
  examSlug?: string | null;
  initialBadgeLabels?: string[];
  /** Gulf premium chrome (Dubai RERA mock + deck). */
  premiumDark?: boolean;
  /** Dubai paid state: badge only, no header buy chip. */
  hidePurchaseCta?: boolean;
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
    return (
      <header className={premiumDark ? dubaiPremium.practiceHeader : "border-t-4 border-b border-t-navy border-b-line"}>
        <div className="mx-auto flex max-w-2xl items-center justify-between px-5 py-3">
          <Link
            className={cx(
              premiumDark
                ? "font-serif text-xl font-semibold tracking-tight text-[#f5edd8]"
                : "font-serif text-xl font-bold tracking-tight",
              btnFocus,
            )}
            href="/"
          >
            {siteConfig.name}
          </Link>
          <MobileSiteNav compact authHref={authHref} authLabel={authLabel} premiumDark={premiumDark} />
        </div>
      </header>
    );
  }
  return (
    <header className={premiumDark ? dubaiPremium.siteHeader : "border-b border-line bg-paper"}>
      <div className={premiumDark ? "h-0.5 bg-gradient-to-r from-transparent via-[#c9a962]/55 to-transparent" : "h-1 bg-navy"} />
      <nav
        className={
          premiumDark
            ? "mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 text-sm xl:gap-4 xl:px-6 xl:py-5"
            : "mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-6 py-5 text-sm"
        }
      >
        <Link
          className={cx(premiumDark ? dubaiPremium.siteHeaderLogo : "shrink-0 font-serif text-xl font-normal tracking-tight text-ink xl:text-2xl", btnFocus)}
          href="/"
          aria-label={nav?.homeAriaLabel ?? `${siteConfig.name} home`}
        >
          {siteConfig.name}
        </Link>
        <div
          className={cx(
            "hidden items-center justify-end",
            premiumDark ? "min-w-0 flex-1 gap-2 lg:flex lg:gap-2 xl:gap-3" : "gap-4 lg:flex lg:gap-6",
          )}
        >
          {headerLinks.map((link) => (
            <Link
              className={cx(premiumDark ? dubaiPremium.siteHeaderNavLink : btnLinkNav)}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <SiteAccessBadges
            className="shrink-0"
            examSlug={examSlug}
            initialLabels={initialBadgeLabels}
            premiumDark={premiumDark}
          />
          <Link
            className={cx(premiumDark ? dubaiPremium.siteHeaderNavLink : btnLinkNav, "whitespace-nowrap px-1")}
            href={authHref}
          >
            {authLabel}
          </Link>
          {hidePurchaseCta ? null : (
            <Link
              className={cx(
                premiumDark
                  ? resolved.tone === "purchase"
                    ? dubaiPremium.siteHeaderCtaPurchase
                    : resolved.tone === "status"
                      ? dubaiPremium.siteHeaderCtaStatus
                      : dubaiPremium.siteHeaderNavLink
                  : resolved.tone === "status"
                    ? btnSecondarySm
                    : btnPrimarySm,
                premiumDark &&
                  resolved.tone === "purchase" &&
                  "max-w-[11rem] whitespace-normal text-center leading-tight lg:max-w-none lg:whitespace-nowrap",
              )}
              href={resolved.href}
            >
              {resolved.label}
            </Link>
          )}
        </div>
        <MobileSiteNav
          authHref={authHref}
          authLabel={authLabel}
          chromeLocale={chromeLocale}
          cta={hidePurchaseCta ? undefined : resolved}
          examSlug={examSlug}
          initialBadgeLabels={initialBadgeLabels}
          premiumDark={premiumDark}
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

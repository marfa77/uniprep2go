import Link from "next/link";
import { cookies } from "next/headers";
import { DubaiReraMobileNav } from "@/components/dubai-rera/dubai-rera-mobile-nav";
import { DubaiReraAccessBadges } from "@/components/dubai-rera/dubai-rera-access-badges";
import { DubaiReraHeaderPurchaseCta } from "@/components/dubai-rera/dubai-rera-header-purchase-cta";
import { BUYER_SESSION_COOKIE, verifyBuyerSession } from "@/lib/buyer/session-token";
import { btnFocus, cx } from "@/lib/ui-button-classes";
import { siteConfig } from "@/lib/site";
import type { DubaiSiteHeaderCta } from "@/lib/dubai-rera/site-header-access";
import { dubaiPremium } from "@/lib/dubai-rera-broker-premium";

const headerLinksEn = [
  { href: "/mock-exams", label: "Practice tests" },
  { href: "/decks", label: "Decks" },
  { href: "/certificates", label: "Certificates" },
  { href: "/schools-and-employers", label: "Schools and employers" },
  { href: "/blog", label: "Blog" },
] as const;

export async function DubaiReraSiteHeader({
  cta,
  practice = false,
  examSlug,
  initialBadgeLabels,
  hidePurchaseCta = false,
  initialExamPassActive = false,
}: {
  cta: DubaiSiteHeaderCta;
  practice?: boolean;
  examSlug: string;
  initialBadgeLabels?: string[];
  hidePurchaseCta?: boolean;
  initialExamPassActive?: boolean;
}) {
  const jar = await cookies();
  const buyer = verifyBuyerSession(jar.get(BUYER_SESSION_COOKIE)?.value);
  const authHref = buyer ? "/account" : "/login";
  const authLabel = buyer ? "Account" : "Sign in";

  if (practice) {
    return (
      <header className={dubaiPremium.practiceHeader}>
        <div className="mx-auto flex max-w-2xl items-center justify-between px-5 py-3">
          <Link
            className={cx(
              "font-serif text-xl font-semibold tracking-tight text-[#f5edd8]",
              btnFocus,
            )}
            href="/"
          >
            {siteConfig.name}
          </Link>
          <DubaiReraMobileNav
            compact
            authHref={authHref}
            authLabel={authLabel}
            examSlug={examSlug}
            hidePurchaseCta={hidePurchaseCta}
            initialExamPassActive={initialExamPassActive}
            initialBadgeLabels={initialBadgeLabels}
          />
        </div>
      </header>
    );
  }

  const paidInitial =
    initialExamPassActive || Boolean(initialBadgeLabels?.length) || hidePurchaseCta;

  return (
    <header className={dubaiPremium.siteHeader}>
      <div className="h-0.5 bg-gradient-to-r from-transparent via-[#c9a962]/55 to-transparent" />
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 text-sm xl:gap-4 xl:px-6 xl:py-5">
        <Link className={cx(dubaiPremium.siteHeaderLogo, btnFocus)} href="/">
          {siteConfig.name}
        </Link>
        <div className="hidden min-w-0 flex-1 items-center justify-end gap-2 lg:flex lg:gap-2 xl:gap-3">
          {headerLinksEn.map((link) => (
            <Link className={dubaiPremium.siteHeaderNavLink} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <DubaiReraAccessBadges
            className="shrink-0"
            examSlug={examSlug}
            initialLabels={initialBadgeLabels}
          />
          <Link
            className={cx(dubaiPremium.siteHeaderNavLink, "whitespace-nowrap px-1")}
            href={authHref}
          >
            {authLabel}
          </Link>
          <DubaiReraHeaderPurchaseCta
            cta={cta}
            examSlug={examSlug}
            hidePurchaseCta={hidePurchaseCta}
            initialExamPassActive={paidInitial}
          />
        </div>
        <DubaiReraMobileNav
          authHref={authHref}
          authLabel={authLabel}
          cta={cta}
          examSlug={examSlug}
          hidePurchaseCta={hidePurchaseCta}
          initialExamPassActive={paidInitial}
          initialBadgeLabels={initialBadgeLabels}
        />
      </nav>
    </header>
  );
}
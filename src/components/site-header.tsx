import Link from "next/link";
import { MobileSiteNav } from "@/components/mobile-site-nav";
import { SiteAccessBadges } from "@/components/site-access-badges";
import { CATALOG_KEY_PRICE_USD, isCatalogKeyEnabled } from "@/lib/catalog-key";
import { btnFocus, btnLinkNav, btnPrimarySm, cx } from "@/lib/ui-button-classes";
import { headerDeckCtaLabel } from "@/lib/mock-exams/checkout-cta-labels";
import { siteConfig } from "@/lib/site";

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
  const amount = isCatalogKeyEnabled() ? CATALOG_KEY_PRICE_USD : 19;
  return {
    href: "/decks/cfa-level-1-anki-deck",
    label: headerDeckCtaLabel(`$${amount}`),
  };
}

export function SiteHeader({ cta }: { cta?: SiteHeaderCta }) {
  const resolved = cta ?? defaultHeaderCta();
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
          <Link className={btnPrimarySm} href={resolved.href}>
            {resolved.label}
          </Link>
        </div>
        <MobileSiteNav />
      </nav>
    </header>
  );
}

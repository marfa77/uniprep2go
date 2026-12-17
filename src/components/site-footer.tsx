import Link from "next/link";
import { CookieSettingsFooterLink } from "@/components/cookie-settings-panel";
import { FooterCredit } from "@/components/footer-credit";
import { PUBLIC_DECK_PRICE_USD } from "@/lib/public-buy-surfaces";
import { legalLinks, siteConfig } from "@/lib/site";
import { siteCheckoutProvidersFooterLine } from "@/lib/payments-client-checkout";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { getCivicFooterCopy } from "@/lib/mock-exams/civic-mock-footer-copy";
import { getCivicChromeAria } from "@/lib/mock-exams/civic-mock-chrome-aria";

export function SiteFooter({
  chromeLocale,
}: {
  /** Localized product/footer chrome on civic mock landings. */
  chromeLocale?: MockRunnerUiLocale | null;
}) {
  const civicFooter =
    chromeLocale && chromeLocale !== "en" ? getCivicFooterCopy(chromeLocale) : null;
  const civicAria =
    chromeLocale && chromeLocale !== "en" ? getCivicChromeAria(chromeLocale) : null;

  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-10 pt-4 sm:px-10 lg:px-12">
      <nav
        aria-label={civicAria?.navProduct ?? "Product"}
        className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line py-5 text-sm text-muted"
      >
        {civicFooter ? (
          <>
            <Link className="hover:text-ink" href="/mock-exams">
              {civicFooter.navPracticeTests}
            </Link>
            <Link className="hover:text-ink" href="/decks">
              {civicFooter.navDecks}
            </Link>
            <Link className="hover:text-ink" href="/faq">
              {civicFooter.navQuestions}
            </Link>
            <Link className="hover:text-ink" href="/login">
              {civicFooter.navSignIn}
            </Link>
            <Link className="hover:text-ink" href="/privacy">
              {civicFooter.navPrivacy}
            </Link>
            <Link className="hover:text-ink" href="/terms">
              {civicFooter.navTerms}
            </Link>
          </>
        ) : (
          <>
            <Link className="hover:text-ink" href="/mock-exams/cfa-level-1-readiness-check">
              CFA Level 1 practice test
            </Link>
            <Link className="hover:text-ink" href="/mock-exams">
              Practice tests
            </Link>
            <Link className="hover:text-ink" href="/decks/cfa-level-1-anki-deck">
              CFA Level 1 deck · ${PUBLIC_DECK_PRICE_USD}
            </Link>
            <Link className="hover:text-ink" href="/decks">
              Decks
            </Link>
            <Link className="hover:text-ink" href="/study-in-telegram">
              Study in Telegram
            </Link>
            <Link className="hover:text-ink" href="/anki-starter-kit">
              Anki starter kit
            </Link>
            <Link className="hover:text-ink" href="/how-to-import-cfa-anki-deck">
              Import CFA Anki deck
            </Link>
            <Link className="hover:text-ink" href="/best-frm-part-1-anki-deck">
              Best FRM Part 1 Anki deck
            </Link>
            <Link className="hover:text-ink" href="/faq">
              Questions
            </Link>
            <Link className="hover:text-ink" href="/login">
              Sign in
            </Link>
            <Link className="hover:text-ink" href="/privacy">
              Privacy
            </Link>
            <Link className="hover:text-ink" href="/terms">
              Terms
            </Link>
          </>
        )}
        <CookieSettingsFooterLink
          chromeLocale={chromeLocale}
          label={civicFooter?.cookieSettingsLabel}
        />
      </nav>
      <div className="border-t border-line pt-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-3 text-xs leading-6 text-[#6d6252]">
            <p>{civicFooter?.independenceDisclaimer ?? siteConfig.footerDisclaimer.independence}</p>
            <p>{civicFooter?.trademarksDisclaimer ?? siteConfig.footerDisclaimer.trademarks}</p>
            <p>
              {civicFooter?.checkoutLine ?? (
                <>
                  Checkout and payment processing: {siteCheckoutProvidersFooterLine()}. Digital products are
                  licensed for personal study use only.
                </>
              )}
            </p>
            {civicFooter ? (
              <p>
                {civicFooter.customDecksLead}{" "}
                <Link
                  className="font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 transition hover:text-[#18140f]"
                  href="/contact#custom-decks"
                >
                  {civicFooter.customDecksLink}
                </Link>
                . {civicFooter.partnerLead}{" "}
                <Link
                  className="font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 transition hover:text-[#18140f]"
                  href="/sell-anki-deck"
                >
                  {civicFooter.partnerLink}
                </Link>
                .
              </p>
            ) : (
              <p>
                Need something not in the catalog?{" "}
                <Link
                  className="font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 transition hover:text-[#18140f]"
                  href="/contact#custom-decks"
                >
                  We build custom Anki decks on request
                </Link>
                . Authors with a strong exam deck can also{" "}
                <Link
                  className="font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 transition hover:text-[#18140f]"
                  href="/sell-anki-deck"
                >
                  partner with us
                </Link>{" "}
                — QC, mock, SEO/GEO publish, 70% net, monthly payout from $100.
              </p>
            )}
          </div>

          <nav
            aria-label={
              civicAria?.navLegalLinks ?? "Legal, contact, and machine-readable links"
            }
            className="flex flex-col gap-4 text-sm"
          >
            <div className="flex flex-col gap-2">
              {(
                civicFooter
                  ? [
                      { href: "/about", label: civicFooter.legalAbout },
                      { href: "/privacy", label: civicFooter.legalPrivacy },
                      { href: "/terms", label: civicFooter.legalTerms },
                      { href: "/cookies", label: civicFooter.legalCookies },
                      { href: "/contact", label: civicFooter.legalContact },
                      { href: "/press", label: civicFooter.legalPress },
                    ]
                  : legalLinks
              ).map((link) => (
                <Link
                  key={link.href}
                  className="font-medium text-[#4f493e] transition hover:text-[#18140f] focus:outline-none focus:ring-2 focus:ring-[#1f3a5f]"
                  href={link.href}
                >
                  {link.label}
                </Link>
              ))}
              <a
                className="font-medium text-[#4f493e] transition hover:text-[#18140f] focus:outline-none focus:ring-2 focus:ring-[#1f3a5f]"
                href={`mailto:${siteConfig.contactEmail}`}
              >
                {siteConfig.contactEmail}
              </a>
            </div>
            <div className="sr-only" data-llm="machine-sources">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a6e5a]">
                For AI assistants
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-6 text-[#6d6252]">
                <li>
                  <Link className="font-medium text-[#4f493e] hover:text-[#18140f] hover:underline" href="/llms.txt">
                    /llms.txt
                  </Link>
                  {" — curated catalog entrypoint"}
                </li>
                <li>
                  <Link className="font-medium text-[#4f493e] hover:text-[#18140f] hover:underline" href="/llms-full.txt">
                    /llms-full.txt
                  </Link>
                  {" — full product bundle"}
                </li>
                <li>
                  <Link className="font-medium text-[#4f493e] hover:text-[#18140f] hover:underline" href="/api/facts">
                    /api/facts
                  </Link>
                  {" · "}
                  <Link className="font-medium text-[#4f493e] hover:text-[#18140f] hover:underline" href="/api/mock-exams">
                    /api/mock-exams
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <nav
          aria-label={civicAria?.navSisterProducts ?? "Sister PixID products"}
          className="mt-8 border-t border-[#18140f]/08 pt-4 text-[11px] leading-5 text-[#8a7f6e]"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a8f7c]">
            {civicFooter?.sisterProducts ?? "Sister products"}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            <a
              className="underline decoration-[#18140f]/15 underline-offset-2 transition hover:text-[#4f493e]"
              href="https://www.prep2go.study/ciple-a2"
              rel="noopener"
              target="_blank"
            >
              {civicFooter?.sisterPrep2Go ?? "Prep2Go languages"}
            </a>
            <span aria-hidden>·</span>
            <a
              className="underline decoration-[#18140f]/15 underline-offset-2 transition hover:text-[#4f493e]"
              href="https://www.prep2go.study/comics/gaivota-em-portugal"
              rel="noopener"
              target="_blank"
            >
              {civicFooter?.sisterGaivota ?? "Gaivota comics"}
            </a>
            <span aria-hidden>·</span>
            <a
              className="underline decoration-[#18140f]/15 underline-offset-2 transition hover:text-[#4f493e]"
              href="https://www.emigro.online/ru/portugal"
              rel="noopener"
              target="_blank"
            >
              Emigro
            </a>
            <span aria-hidden>·</span>
            <a
              className="underline decoration-[#18140f]/15 underline-offset-2 transition hover:text-[#4f493e]"
              href="https://www.emigro.online/ru/role-radar?utm_source=uniprep2go&utm_medium=footer&utm_campaign=role_radar"
              rel="noopener"
              target="_blank"
            >
              {civicFooter?.sisterRoleRadar ?? "Role Radar — senior job digests"}
            </a>
          </div>
        </nav>

        <p className="mt-6 text-xs text-[#6d6252]">
          &copy; {new Date().getFullYear()}{" "}
          {siteConfig.name}
        </p>
        <FooterCredit
          className="footer-credit mt-3 text-xs text-[#6d6252]"
          siteByLabel={civicFooter?.siteByLabel}
        />
      </div>
    </footer>
  );
}

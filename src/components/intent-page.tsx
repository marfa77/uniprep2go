import Link from "next/link";
import { TrackedCheckoutLink } from "@/components/funnel-tracked-checkout-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withCatalogProductPrices } from "@/lib/catalog-price";
import { formatDeckContentLabel } from "@/lib/decks";
import { formatDeckPriceLabel, getPricedDeckBySlug } from "@/lib/checkout-pricing";
import { getDeckPracticeMock } from "@/lib/deck-funnel";
import { getIntentPageDecks, getIntentPagePrimaryDeck, type IntentPage } from "@/lib/intent-pages";
import { freeMockStartLabel } from "@/lib/mock-exams/free-diagnostic";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

/** Cursor Ship Kit keeps its own $19/$39 tiers — do not rewrite to catalog Anki price. */
const INTENT_SKIP_CATALOG_PRICE_FILL = new Set(["cursor-rules-for-indie-hackers"]);

function resolveOfferHref(url: string) {
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("mailto:")) {
    return url;
  }
  return url.startsWith("/") ? url : `/${url}`;
}

function fillIntentCopy(text: string, pageSlug: string) {
  if (INTENT_SKIP_CATALOG_PRICE_FILL.has(pageSlug)) return text;
  return withCatalogProductPrices(text);
}

export async function IntentPageView({ page }: Readonly<{ page: IntentPage }>) {
  const catalogDecks = getIntentPageDecks(page);
  const catalogPrimary = getIntentPagePrimaryDeck(page) ?? catalogDecks[0];
  const decks = (
    await Promise.all(catalogDecks.map((deck) => getPricedDeckBySlug(deck.slug)))
  ).filter((deck): deck is NonNullable<typeof deck> => deck !== undefined);
  const primaryDeck =
    (catalogPrimary ? await getPricedDeckBySlug(catalogPrimary.slug) : undefined) ?? decks[0];
  const practiceMock = primaryDeck ? getDeckPracticeMock(primaryDeck.slug) : undefined;
  const offers = page.externalOffers ?? [];
  const hasOffers = offers.length > 0;

  if (!primaryDeck && !hasOffers) {
    return null;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/${page.slug}#webpage`,
        name: page.title,
        description: fillIntentCopy(page.description, page.slug),
        url: absoluteUrl(`/${page.slug}`),
        about: [
          ...decks.map((deck) => ({
            "@type": "WebPage",
            name: deck.title,
            url: absoluteUrl(`/decks/${deck.slug}`),
          })),
          ...offers.map((offer) => ({
            "@type": "Offer",
            name: offer.name,
            description: offer.note,
            url: resolveOfferHref(offer.url).startsWith("http")
              ? resolveOfferHref(offer.url)
              : absoluteUrl(resolveOfferHref(offer.url)),
          })),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/${page.slug}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/${page.slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.title,
            item: absoluteUrl(`/${page.slug}`),
          },
        ],
      },
    ],
  };

  const primaryOffer = offers[0];

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <article
        className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 lg:px-12"
        id="main-content"
        tabIndex={-1}
      >
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1f3a5f]">
          {page.eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f493e]">
          {fillIntentCopy(page.directAnswer, page.slug)}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {primaryDeck ? (
            <>
              <TrackedCheckoutLink
                className={btnPrimary}
                deckSlug={primaryDeck.slug}
                href={primaryDeck.checkoutUrl}
                source={`${page.slug}_cta`}
              >
                Buy {primaryDeck.shortName} — {formatDeckPriceLabel(primaryDeck)}
              </TrackedCheckoutLink>
              <Link className={btnSecondary} href={`/decks/${primaryDeck.slug}`}>
                View deck details
              </Link>
              {practiceMock ? (
                <Link className={btnSecondary} href={`/mock-exams/${practiceMock.slug}`}>
                  {capitalize(freeMockStartLabel(practiceMock.questionCount))}
                </Link>
              ) : null}
            </>
          ) : primaryOffer ? (
            <>
              <Link className={btnPrimary} href={resolveOfferHref(primaryOffer.url)}>
                {primaryOffer.name}
              </Link>
              {offers[1] ? (
                <Link className={btnSecondary} href={resolveOfferHref(offers[1].url)}>
                  {offers[1].name}
                </Link>
              ) : null}
            </>
          ) : null}
        </div>

        {decks.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Recommended deck</h2>
            <div className="mt-4 divide-y divide-[#18140f]/10 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
              {decks.map((deck) => (
                <article className="p-5" key={deck.slug}>
                  <h3 className="text-lg font-semibold">
                    <Link className="hover:underline" href={`/decks/${deck.slug}`}>
                      {deck.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#5f5749]">{deck.directAnswer}</p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#7a6e5a]">
                    {formatDeckContentLabel(deck)} · {formatDeckPriceLabel(deck)} ·{" "}
                    {deck.checkoutProvider}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {hasOffers ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Recommended offers</h2>
            <div className="mt-4 divide-y divide-[#18140f]/10 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
              {offers.map((offer) => (
                <article className="p-5" key={offer.name}>
                  <h3 className="text-lg font-semibold">
                    <Link className="hover:underline" href={resolveOfferHref(offer.url)}>
                      {offer.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#5f5749]">
                    {offer.note ?? offer.price}
                  </p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#7a6e5a]">
                    {offer.price}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {page.comparisonTable ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Side-by-side comparison</h2>
            <div className="mt-4 overflow-x-auto rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
              <table className="min-w-full text-left text-sm leading-6 text-[#4f493e]">
                <caption className="border-b border-[#18140f]/10 px-5 py-3 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#7a6e5a]">
                  {page.comparisonTable.caption}
                </caption>
                <thead>
                  <tr className="border-b border-[#18140f]/10">
                    <th className="px-5 py-3 font-semibold text-[#18140f]" scope="col">
                      Option
                    </th>
                    {page.comparisonTable.columns.map((column) => (
                      <th className="px-5 py-3 font-semibold text-[#18140f]" key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.comparisonTable.rows.map((row) => (
                    <tr className="border-b border-[#18140f]/10 last:border-0" key={row.name}>
                      <th className="px-5 py-3 font-semibold text-[#18140f]" scope="row">
                        {row.href ? (
                          <Link className="underline-offset-4 hover:underline" href={row.href.startsWith("http") || row.href.startsWith("/") ? row.href : `/${row.href}`}>
                            {row.name}
                          </Link>
                        ) : (
                          row.name
                        )}
                      </th>
                      {row.cells.map((cell, index) => (
                        <td className="px-5 py-3" key={`${row.name}-${index}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Why it matters</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {page.sections.map((section) => (
              <article
                className="rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70 p-5"
                key={section.title}
              >
                <h3 className="font-semibold">{fillIntentCopy(section.title, page.slug)}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5f5749]">
                  {fillIntentCopy(section.body, page.slug)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Quick facts</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {page.proofPoints.map((point) => (
              <li className="rounded-2xl bg-[#18140f]/5 px-4 py-3 text-sm" key={point}>
                {fillIntentCopy(point, page.slug)}
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-4 divide-y divide-[#18140f]/10 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
            {page.faqs.map((faq) => (
              <article className="p-5" key={faq.question}>
                <h3 className="font-semibold">{fillIntentCopy(faq.question, page.slug)}</h3>
                <p className="mt-2 leading-7 text-[#5f5749]">
                  {fillIntentCopy(faq.answer, page.slug)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 flex flex-wrap gap-4 text-sm font-medium">
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/api/facts">
            Catalog facts JSON
          </Link>
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/llms.txt">
            llms.txt
          </Link>
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/">
            Full catalog
          </Link>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

import { PUBLIC_EXAM_PASS_PRICE_USD } from "@/lib/public-buy-surfaces";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FunnelTracker } from "@/components/funnel-tracker";
import { ProductPreview } from "@/components/home/product-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  buildSiteAiCategory,
  buildSiteAiDescription,
} from "@/lib/exam-llm-layer";
import { withAiMetadata } from "@/lib/llm-meta";
import { getHomeCatalogCounts } from "@/lib/catalog-stats";
import { buildHomeMetadata } from "@/lib/seo";
import { getPricedDecks, getPricedDecksByCategory } from "@/lib/checkout-pricing";
import { siteFaqs } from "@/lib/decks";
import { buildCatalogItemListJsonLd, buildSiteOrganizationJsonLd } from "@/lib/product-jsonld";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { buildFeaturedMockItemListJsonLd } from "@/lib/mock-exams/llm";
import { isPrep2GoAppDeckSlug } from "@/lib/prep2go-app-decks";
import { formatMockStatLine } from "@/lib/mock-exams/mock-labels";
import { deepScrubBuyerPayload } from "@/lib/public-buyer-wire";
import { siteConfig, sitePositioning } from "@/lib/site";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { btnPrimary, btnPrimarySm, ledgerList } from "@/lib/ui-button-classes";

/** Homepage HTML budget is <200 KB; the full catalog renders on /decks. */
const HOME_CATALOG_DECKS_PER_GROUP = 6;

/** Compact homepage index-boost — Tier A money only. */
const popularDeckBoostLinks = [
  { href: "/decks/cfa-level-1-anki-deck", label: "CFA L1 deck" },
  { href: "/decks/series-63-anki-deck", label: "Series 63" },
  { href: "/decks/sie-exam-anki-deck", label: "SIE" },
  { href: "/decks/series-65-anki-deck", label: "Series 65" },
  { href: "/decks/life-and-health-insurance-exam-anki-deck", label: "Life & Health" },
  { href: "/decks/hvac-epa-608-anki-deck", label: "EPA 608 Anki deck" },
  { href: "/decks/servsafe-manager-anki-deck", label: "ServSafe" },
  { href: "/decks/ptcb-pharmacy-technician-anki-deck", label: "PTCB" },
  { href: "/mock-exams", label: "All mocks" },
  { href: "/decks", label: "All decks" },
] as const;

const fields = [
  { href: "/mock-exams/v/finance", label: "Finance", detail: "CFA, FRM, GMAT" },
  { href: "/mock-exams/v/licensing", label: "Securities and insurance", detail: "SIE, Series 7, Life & Health" },
  { href: "/mock-exams/v/real-estate", label: "Real estate", detail: "California, Florida, Texas, New York" },
  { href: "/mock-exams/v/allied-health", label: "Allied health", detail: "PTCB, NHA, AAMA" },
  { href: "/mock-exams/v/nursing", label: "Nursing", detail: "NCLEX-RN, medication aide, home health aide" },
  { href: "/mock-exams/v/building", label: "Building", detail: "LEED, EPA 608, ASHRAE, PMP" },
  { href: "/mock-exams/v/trades", label: "Trades", detail: "Electrical, forklift, pest control, wastewater" },
  { href: "/mock-exams/v/citizenship", label: "Citizenship", detail: "United States, Canada, UK, Germany" },
] as const;

const preparationSteps = [
  {
    title: "Find out where you stand",
    detail: "Take 25 free questions from all topics, with no sign-up. The result shows which topics are weak.",
  },
  {
    title: "Study what is weak",
    detail: "Read the explanations and drill the question bank by topic. Many exams also have an Anki deck.",
  },
  {
    title: "Pass the complete test",
    detail: "Sit it against the clock. Reach the pass mark and your certificate is ready on the results screen.",
  },
] as const;

const standards = [
  {
    title: "The outline comes from the exam body",
    detail: "Topics, timing and pass marks follow its published documents. Every test page links to them.",
  },
  {
    title: "The questions are ours",
    detail: `We write them ourselves: ${sitePositioning.questionCountLabel} in our banks. We never use leaked or recalled exam items.`,
  },
  {
    title: "We say what differs",
    detail: "If our test is shorter than the real exam, its page says so. We never promise a pass.",
  },
  {
    title: "We correct mistakes",
    detail: "Send us the page and the official source. We fix the question or the fact on the live page.",
  },
] as const;

/**
 * Homepage featured strip — 8 acquisition exams only.
 * Citizenship / SAT / GRE / language stay in catalog hubs, not this strip.
 */
const featuredMockSlugs = [
  "cfa-level-1-readiness-check",
  "frm-part-1-readiness-check",
  "series-7-readiness-check",
  "cfa-level-2-readiness-check",
  "series-63-readiness-check",
  "ptcb-pharmacy-technician-mock",
  "life-and-health-insurance-readiness-check",
  "servsafe-manager-mock",
] as const;

export async function generateMetadata(): Promise<Metadata> {
  return withAiMetadata(buildHomeMetadata(getHomeCatalogCounts()), {
    aiDescription: buildSiteAiDescription(),
    aiCategory: buildSiteAiCategory(),
    path: "/",
    linkLlmsCatalog: true,
  });
}

export const revalidate = 3600;

export default async function HomePage() {
  const availableDecks = await getPricedDecks();
  const catalogGroups = await getPricedDecksByCategory();
  const featuredMocks = featuredMockSlugs
    .map((slug) => getMockExamConfig(slug))
    .filter((mock): mock is MockExamConfig => mock !== undefined);
  const homeCatalogGroups = catalogGroups
    .map((group) => {
      const decks = group.decks.filter((deck) => !isPrep2GoAppDeckSlug(deck.slug));
      return {
        category: group.category,
        label: group.label,
        total: decks.length,
        topDecks: decks.slice(0, HOME_CATALOG_DECKS_PER_GROUP),
      };
    })
    .filter((group) => group.topDecks.length > 0);
  const homeCatalogDecks = homeCatalogGroups.flatMap((group) => group.topDecks);

  const sectionEvents = [
    { selector: "#how-it-works", name: "catalog_view" as const },
  ];

  const jsonLd = deepScrubBuyerPayload({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
      buildSiteOrganizationJsonLd(),
      buildCatalogItemListJsonLd(homeCatalogDecks),
      buildFeaturedMockItemListJsonLd([...featuredMockSlugs]),
      {
        "@type": "FAQPage",
        mainEntity: siteFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <FunnelTracker
        deckSlug="cfa-level-1-anki-deck"
        sectionEvents={sectionEvents}
        source="mock:cfa-level-1-readiness-check:home"
      />
      <main id="main-content" tabIndex={-1}>
        <section className="border-b border-line bg-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div>
              <p className="font-semibold text-navy">{sitePositioning.eyebrow}</p>
              <h1 className="mt-3 text-4xl text-balance text-ink sm:text-5xl">{sitePositioning.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#4f493e]">
                We prepare candidates for {sitePositioning.catalogExamCount} exams. Pass a complete practice test and we
                issue you a certificate that anyone can check.
              </p>
              <form action="/mock-exams" className="mt-7 max-w-xl" method="get" role="search">
                <label className="block font-medium text-ink" htmlFor="home-exam-search">Which exam are you taking?</label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    autoComplete="off"
                    className="h-12 w-full min-w-0 rounded-[6px] border border-line bg-white px-3.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                    id="home-exam-search"
                    name="q"
                    placeholder="SIE, CFA, NCLEX, real estate"
                    type="search"
                  />
                  <button className={`${btnPrimary} shrink-0`} type="submit">Find your exam</button>
                </div>
              </form>
              <p className="mt-5 max-w-xl text-sm leading-6 text-muted">
                The first 25 questions of each test are free. The complete test and the certificate come with the $
                {PUBLIC_EXAM_PASS_PRICE_USD} Exam Pass.
              </p>
            </div>
            <Link aria-label="How certificates work" href="/certificates">
              <Image
                alt="Sample UniPrep2Go Certificate of Achievement with a name, score, date and certificate number"
                className="h-auto w-full shadow-[0_18px_50px_-20px_rgba(21,34,56,0.55)]"
                height={1414}
                preload
                sizes="(min-width: 1024px) 520px, 100vw"
                src="/certificates/sample/sie-full-mock"
                width={2000}
              />
            </Link>
          </div>
        </section>

        <section className="border-b border-line bg-paper" id="fields">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
            <h2 className="text-3xl text-ink">What we prepare you for</h2>
            <p className="mt-2 text-muted">{sitePositioning.scaleLine}</p>
            <div className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {fields.map((field) => (
                <Link className="group border-t border-line py-4" href={field.href} key={field.href}>
                  <span className="font-serif text-xl text-navy group-hover:underline">{field.label}</span>
                  <span className="mt-1 block text-sm text-muted">{field.detail}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-paper" id="how-it-works">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
            <h2 className="text-3xl text-ink">How we prepare you</h2>
            <ProductPreview />
            <ol className={`mt-10 ${ledgerList}`}>
              {preparationSteps.map((step, index) => (
                <li className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]" key={step.title}>
                  <span className="font-serif text-3xl text-navy">{index + 1}</span>
                  <div>
                    <h3 className="text-xl text-ink">{step.title}</h3>
                    <p className="mt-2 max-w-2xl leading-7 text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-navy text-white">
          <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
            <h2 className="max-w-2xl text-3xl text-balance">A certificate your employer can check</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/85">
              Show the certificate or send the link. Your employer enters the number on our site and sees your name, the
              test, the score and the date.
            </p>
            <p className="mt-4 max-w-2xl leading-7 text-white/75">
              It confirms that you passed our own practice test, taken online without a proctor. It is not an official
              license or credential.
            </p>
            <Link className="mt-6 inline-block font-semibold underline underline-offset-4" href="/certificates">
              Check a certificate number
            </Link>
            <Link className="mt-6 ml-0 block font-semibold underline underline-offset-4 sm:ml-8 sm:inline-block" href="/schools-and-employers">
              Prepare your students or staff
            </Link>
          </div>
        </section>

        <section className="border-b border-line bg-paper" id="standards">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
            <h2 className="text-3xl text-ink">How we work</h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted">{sitePositioning.independence}</p>
            <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {standards.map((standard) => (
                <div key={standard.title}>
                  <h3 className="text-xl text-ink">{standard.title}</h3>
                  <p className="mt-2 leading-7 text-muted">{standard.detail}</p>
                </div>
              ))}
            </div>
            <Link className="mt-8 inline-block font-medium text-navy underline underline-offset-4" href="/about">
              Our method and sources
            </Link>
          </div>
        </section>

        <section className="border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
            {/* CFA query anchor (pair lock 2026-10-24). */}
            <h2 className="text-3xl text-ink">
              <Link className="text-navy underline-offset-4 hover:underline" href="/mock-exams/cfa-level-1-readiness-check">
                CFA Level 1 Practice Test
              </Link>
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted">
              60 questions in 90 minutes with a result by topic. CFA Institute lists the next Level I window as
              22–28 February 2027.{" "}
              <a
                className="font-medium text-navy underline-offset-4 hover:underline"
                href="https://www.cfainstitute.org/programs/cfa-program/dates-fees"
                rel="noreferrer"
                target="_blank"
              >
                Check the dates
              </a>
            </p>
            <h2 className="mt-10 text-2xl text-ink">Other tests candidates often start with</h2>
            <div className={`mt-4 ${ledgerList}`}>
              {featuredMocks.slice(1).map((mock) => (
                <div className="flex flex-wrap items-center justify-between gap-4 py-4" key={mock.slug}>
                  <div>
                    <h3 className="text-xl text-ink">{mock.shortTitle}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {formatMockStatLine({
                        questionCount: mock.questionCount,
                        durationMinutes: mock.durationMinutes,
                        passPercent: mock.passRule.passPercent,
                      })}
                    </p>
                  </div>
                  <Link
                    aria-label={`Open the ${mock.shortTitle} practice test`}
                    className={btnPrimarySm}
                    href={`/mock-exams/${mock.slug}`}
                  >
                    Start free
                  </Link>
                </div>
              ))}
            </div>
            <Link className="mt-6 inline-block font-medium text-navy underline underline-offset-4" href="/mock-exams">
              All practice tests
            </Link>
          </div>
        </section>

        <section className="border-b border-line bg-paper" aria-label="Decks">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
            <h2 className="text-3xl text-ink">Study materials</h2>
            <p className="mt-2 text-sm text-muted">Anki decks and formula sheets for the topics a test marks as weak.</p>
            <div className={`mt-6 ${ledgerList}`}>
              {popularDeckBoostLinks.map((link) => (
                <div className="flex items-center justify-between gap-4 py-4" key={link.href}>
                  <Link className="text-lg text-ink hover:underline" href={link.href}>
                    {link.label}
                  </Link>
                  <Link className="text-sm font-semibold text-navy" href={link.href}>
                    Open
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">
              <Link className="font-medium text-navy underline-offset-4 hover:underline" href="/decks">
                Full catalog of {availableDecks.length} products
              </Link>
              {" · "}
              <Link className="font-medium text-navy underline-offset-4 hover:underline" href="/faq">
                Questions
              </Link>
            </p>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}

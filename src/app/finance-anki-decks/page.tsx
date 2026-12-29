import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  formatDeckPriceLabel,
  getPricedDeckBySlug,
  getPricedDecksByCategory,
} from "@/lib/checkout-pricing";
import { formatDeckContentLabel } from "@/lib/decks";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { withAiMetadata } from "@/lib/llm-meta";
import { fitMetaDescription, finalize, leafPageTitle, shouldIndexMockExam } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { HubAboutIntro } from "@/components/hubs/hub-about-section";
import { mergeHubFaqs } from "@/components/hubs/hub-about-section";
import { BreadcrumbTrail } from "@/components/breadcrumb-trail";
import { buildHubBreadcrumbJsonLd } from "@/lib/hub-breadcrumb-jsonld";
import { getHubIntro } from "@/lib/hub-intros";
import { buildCatalogItemListJsonLd } from "@/lib/product-jsonld";
import { btnPrimary, btnSecondary, ledgerList } from "@/lib/ui-button-classes";

const financeMockSlugs = [
  "sie-full-mock",
  "sie-quick-diagnostic",
  "series-7-readiness-check",
  "series-63-readiness-check",
  "series-65-readiness-check",
  "series-6-readiness-check",
  "series-66-readiness-check",
  "mortgage-loan-originator-readiness-check",
  "cfp-certification-readiness-check",
  "enrolled-agent-readiness-check",
  "cfa-level-1-readiness-check",
  "cfa-level-2-readiness-check",
  "frm-part-1-readiness-check",
  "gmat-focus-readiness-check",
  "gre-readiness-check",
  "sat-readiness-check",
] as const;

/** Money-wave securities decks live as `professional` in catalog — pin them on this hub. */
const securitiesMoneyDeckSlugs = [
  "series-65-anki-deck",
  "series-6-anki-deck",
  "series-66-anki-deck",
  "series-79-anki-deck",
  "series-99-anki-deck",
  "mortgage-loan-originator-anki-deck",
  "cfp-certification-anki-deck",
  "enrolled-agent-anki-deck",
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const title = leafPageTitle("Finance Anki Decks 2027 | CFA, FRM, SIE, Series 7");
  const description = fitMetaDescription(
    "Finance Anki decks for SIE, Series 7, CFA, FRM, CFP, and GMAT — each paired with a free timed mock (25 questions to start) and topic scoring before you buy flashcards.",
  );

  return withAiMetadata(
    finalize({
      title,
      description,
      alternates: { canonical: "/finance-anki-decks" },
      openGraph: {
        title: "Finance Anki Decks | FINRA, Series 65, CFA | UniPrep2Go",
        description:
          "Independent Anki flashcard decks for FINRA licensing, Series 65, CFA, FRM, and MBA admissions exams with linked timed mocks (first one free).",
        url: "/finance-anki-decks",
      },
    }),
    {
      aiDescription:
        "UniPrep2Go finance Anki decks cover FINRA SIE, Series 7, Series 63, Series 65/6/66, CFA Level 1 and 2, FRM Part 1, CFP, SAFE MLO, Enrolled Agent, and GMAT Focus — each with a linked free practice test or readiness check.",
      aiCategory: "Finance exam prep hub",
      path: "/finance-anki-decks",
      linkLlmsCatalog: true,
    },
  );
}

export default async function FinanceAnkiDecksPage() {
  const groups = await getPricedDecksByCategory();
  const financeCategoryDecks = groups.find((group) => group.category === "finance")?.decks ?? [];
  const moneyDecks = (
    await Promise.all(securitiesMoneyDeckSlugs.map((slug) => getPricedDeckBySlug(slug)))
  ).filter((deck): deck is NonNullable<typeof deck> => deck !== undefined);
  const seen = new Set(moneyDecks.map((deck) => deck.slug));
  const financeDecks = [
    ...moneyDecks,
    ...financeCategoryDecks.filter((deck) => !seen.has(deck.slug)),
  ];
  const financeMocks = financeMockSlugs
    .map((slug) => getMockExamConfig(slug))
    .filter((mock) => mock !== undefined);

  const hubIntro = getHubIntro("/finance-anki-decks");
  const legacyFaqs = [
    {
      question: "Should I buy the deck or take the mock first?",
      answer:
        "Take the free mock first. Use the topic report to decide whether Anki (or a formula PDF) is worth buying for your weak domains.",
    },
    {
      question: "Are these official CFA / FINRA / GARP materials?",
      answer:
        "No. UniPrep2Go products are independent study aids aligned to published outlines — not endorsed by CFA Institute, FINRA, GARP, or ETS.",
    },
    {
      question: "Which exam should I start with?",
      answer:
        "Brokerage entrants usually start with the free SIE mock. CFA / FRM candidates start with the matching readiness check, then the Level/Part Anki deck. MBA admissions candidates use GMAT Focus or GRE readiness checks before flashcards.",
    },
  ];
  const hubFaqs = mergeHubFaqs(legacyFaqs, hubIntro.faqs);

  const sampleDeckSlugs = [
    "cfa-level-1-anki-deck",
    "series-7-anki-deck",
    "frm-part-1-anki-deck",
  ] as const;
  const samplePreviews = (
    await Promise.all(sampleDeckSlugs.map((slug) => getPricedDeckBySlug(slug)))
  ).filter((deck): deck is NonNullable<typeof deck> => deck !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/finance-anki-decks")}#webpage`,
        name: "Finance Anki Decks",
        url: absoluteUrl("/finance-anki-decks"),
        isPartOf: { "@id": `${siteConfig.url}/#website` },
      },
      buildCatalogItemListJsonLd(financeDecks),
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/finance-anki-decks")}#faq`,
        mainEntity: hubFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      buildHubBreadcrumbJsonLd("/finance-anki-decks"),
    ],
  };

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
        <BreadcrumbTrail className="mb-6 text-sm text-[#5f5749]" list={buildHubBreadcrumbJsonLd("/finance-anki-decks")} pageUrl={absoluteUrl("/finance-anki-decks")} />
        <h1 className="text-5xl tracking-tight text-ink">Finance</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
          CFA, FRM, and FINRA securities prep — each exam has a timed mock and a deck. The first mock attempt is
          25 questions free. CFA Level 1 leads. Independent prep — not CFA Institute, GARP, FINRA,
          CFP Board, NMLS, IRS, or ETS material.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className={btnPrimary} href="/mock-exams/cfa-level-1-readiness-check">
            Start the CFA Level 1 practice test
          </Link>
          <Link className={btnSecondary} href="/mock-exams">
            Browse all mocks
          </Link>
        </div>

        <HubAboutIntro introMarkdown={hubIntro.intro} />

        <section className="mt-10 max-w-3xl" id="how-it-works">
          <h2 className="text-2xl font-semibold tracking-tight">How finance prep works here</h2>
          <p className="mt-4 text-base leading-8 text-[#4f493e]">
            Start with the free timed mock linked to your exam. The report shows which outline
            domains need work. The matching Anki deck helps you study them a little every day. It does not
            replace the official curriculum. Where we list a formula PDF, it is a printable reference,
            not a course.
          </p>
        </section>

        {samplePreviews.length > 0 ? (
          <section className="mt-10" id="sample-flashcards">
            <h2 className="text-2xl font-semibold tracking-tight">Sample finance flashcards</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#5f5749]">
              Real cards, exactly as they appear in the deck you download.
            </p>
            <div className="mt-6 space-y-6">
              {samplePreviews.flatMap((deck) =>
                (deck.sampleCards ?? []).slice(0, 1).map((card) => (
                  <article
                    className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0]/70 p-5"
                    key={`${deck.slug}-${card.question.slice(0, 24)}`}
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">
                      {deck.shortName}
                    </p>
                    <p className="mt-3 text-base font-medium text-[#18140f]">{card.question}</p>
                    <p className="mt-2 text-sm leading-7 text-[#4f493e]">
                      <span className="font-medium text-[#18140f]">Answer: </span>
                      {card.answer}
                    </p>
                  </article>
                )),
              )}
            </div>
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Free finance mocks</h2>
          <div className={`mt-4 ${ledgerList}`}>
            {financeMocks.map((mock) => (
              <div className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center" key={mock.slug}>
                <div>
                  <h3 className="text-lg text-ink">{mock.shortTitle}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {mock.questionCount} questions · {mock.durationMinutes} minutes
                    {shouldIndexMockExam(mock.slug) ? "" : " · preview"}
                  </p>
                </div>
                <Link className="text-sm font-semibold text-navy" href={`/mock-exams/${mock.slug}`}>
                  Open the practice test
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Finance Anki decks</h2>
          <div className={`mt-4 ${ledgerList}`}>
            {financeDecks.map((deck) => (
              <div className="grid gap-2 py-4 sm:grid-cols-[1fr_auto_auto] sm:items-center" key={deck.slug}>
                <Link className="text-lg text-ink hover:underline" href={`/decks/${deck.slug}`}>
                  {deck.shortName}
                </Link>
                <span className="text-sm text-muted">
                  {formatDeckContentLabel(deck)} · {formatDeckPriceLabel(deck)}
                </span>
                <Link className="text-sm font-semibold text-navy" href={`/decks/${deck.slug}`}>
                  Open
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight">Formula sheets and guides</h2>
          <p className="mt-3 text-base leading-8 text-[#4f493e]">
            Key formulas by topic for{" "}
            <Link className="font-medium text-navy underline underline-offset-4" href="/cfa-level-1-formula-sheet">
              CFA Level 1
            </Link>{" "}
            and{" "}
            <Link className="font-medium text-navy underline underline-offset-4" href="/cfa-level-2-formula-sheet">
              CFA Level 2
            </Link>
            .
          </p>
          <p className="mt-3 text-base leading-8 text-[#4f493e]">
            Preparing for FRM? Read{" "}
            <Link className="font-medium text-navy underline underline-offset-4" href="/best-frm-part-1-anki-deck">
              how to choose an FRM Part 1 deck
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 max-w-3xl" id="faq">
          <h2 className="text-2xl font-semibold tracking-tight">Finance deck FAQ</h2>
          <dl className="mt-6 space-y-5">
            {hubFaqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-semibold tracking-tight">{faq.question}</dt>
                <dd className="mt-2 text-base leading-8 text-[#4f493e]">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="mt-12 max-w-3xl border-t border-[#18140f]/10 pt-8 text-sm leading-7 text-[#4f493e]">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a8f7c]">
            Sister product
          </p>
          <p className="mt-2">
            Looking past the exam?{" "}
            <a
              href="https://www.emigro.online/ru/role-radar?utm_source=uniprep2go&utm_medium=finance_anki&utm_campaign=role_radar"
              className="font-semibold underline decoration-[#18140f]/20 underline-offset-2 transition hover:text-[#18140f]"
              rel="noopener"
              target="_blank"
            >
              Role Radar
            </a>{" "}
            sends senior job digests matched to your CV — in Telegram.
          </p>
        </aside>
      </article>
      <SiteFooter />
    </main>
  );
}

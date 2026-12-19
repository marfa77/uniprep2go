import Link from "next/link";
import type { Metadata } from "next";
import { LlmFactsStrip } from "@/components/llm/llm-facts-strip";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  formatDeckPriceLabel,
  getPricedDeckBySlug,
  getPricedDecksByCategory,
} from "@/lib/checkout-pricing";
import { formatDeckContentLabel, getDeckBySlug } from "@/lib/decks";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { withAiMetadata } from "@/lib/llm-meta";
import { finalize, leafPageTitle, shouldIndexMockExam } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { HubAboutIntro } from "@/components/hubs/hub-about-section";
import { mergeHubFaqs } from "@/components/hubs/hub-about-section";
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
const financePathwayRows = [
  {
    exam: "CFA Level 1",
    mockHref: "/mock-exams/cfa-level-1-readiness-check",
    deckHref: "/decks/cfa-level-1-anki-deck",
    note: "25Q free → 60Q timed mock; 348-card deck on 2027 weights",
  },
  {
    exam: "CFA Level 2",
    mockHref: "/mock-exams/cfa-level-2-readiness-check",
    deckHref: "/decks/cfa-level-2-anki-deck",
    note: "Vignette practice exam + item-set Anki repair",
  },
  {
    exam: "FRM Part 1",
    mockHref: "/mock-exams/frm-part-1-readiness-check",
    deckHref: "/decks/frm-part-1-anki-deck",
    note: "50Q timed mock; GARP four-topic deck",
  },
  {
    exam: "FINRA SIE",
    mockHref: "/mock-exams/sie-full-mock",
    deckHref: "/decks/sie-exam-anki-deck",
    note: "SIE ladder entry before Series 7",
  },
  {
    exam: "Series 7 Top-Off",
    mockHref: "/mock-exams/series-7-readiness-check",
    deckHref: "/decks/series-7-anki-deck",
    note: "300-card flashcards + 60Q suitability mock",
  },
  {
    exam: "Series 63",
    mockHref: "/mock-exams/series-63-readiness-check",
    deckHref: "/decks/series-63-anki-deck",
    note: "NASAA state-law mock after SIE / 7 prep",
  },
] as const;

const financeSampleDeckSlugs = [
  "cfa-level-1-anki-deck",
  "frm-part-1-anki-deck",
  "sie-exam-anki-deck",
] as const;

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

  return withAiMetadata(
    finalize({
      title,
      description:
        "Finance Anki decks for SIE, Series 7 & 63, CFA, FRM, and MBA tests — each linked to a free 25-question timed mock with topic scores. Independent prep.",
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
        <LlmFactsStrip
          hubName="finance exam prep hub"
          hubPath="/finance-anki-decks"
          pathwayCount={financeDecks.length + financeMocks.length}
          variant="hub"
        />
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

        <section className="mt-10 max-w-3xl" id="finance-2027">
          <h2 className="text-2xl font-semibold tracking-tight">2027 finance exam snapshot</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-8 text-[#4f493e]">
            <li>
              <strong>CFA Level I & II:</strong> 2027 topic outlines and windows are on cfainstitute.org — start
              with the matching{" "}
              <Link className="text-navy underline-offset-4 hover:underline" href="/mock-exams/cfa-level-1-readiness-check">
                Level 1
              </Link>{" "}
              or{" "}
              <Link className="text-navy underline-offset-4 hover:underline" href="/mock-exams/cfa-level-2-readiness-check">
                Level 2
              </Link>{" "}
              practice test before buying a deck.
            </li>
            <li>
              <strong>FRM Part 1:</strong> GARP lists 100 MCQs in 4 hours per cycle — use the{" "}
              <Link className="text-navy underline-offset-4 hover:underline" href="/mock-exams/frm-part-1-readiness-check">
                FRM Part 1 practice test
              </Link>{" "}
              for a 50-question timed baseline.
            </li>
            <li>
              <strong>FINRA securities:</strong> FINRA publishes shorter Series 7 retake waiting periods from
              19 January 2027 — confirm qualification fees and forms on finra.org before you schedule.
            </li>
            <li>
              <strong>GMAT:</strong> SuperScore on Official Score Reports has been live since 12 August 2026; our{" "}
              <Link className="text-navy underline-offset-4 hover:underline" href="/mock-exams/gmat-focus-readiness-check">
                GMAT practice test
              </Link>{" "}
              matches the current three-section exam (not Sentence Correction).
            </li>
          </ul>
        </section>

        <section className="mt-10" id="core-pathways">
          <h2 className="text-2xl font-semibold tracking-tight">Core mock ↔ deck pathways</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#18140f]/15 font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
                  <th className="px-3 py-3 font-medium">Exam</th>
                  <th className="px-3 py-3 font-medium">Free practice test</th>
                  <th className="px-3 py-3 font-medium">Anki deck</th>
                  <th className="px-3 py-3 font-medium">What you get</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#18140f]/10">
                {financePathwayRows.map((row) => (
                  <tr key={row.exam}>
                    <td className="px-3 py-3 font-medium">{row.exam}</td>
                    <td className="px-3 py-3">
                      <Link className="text-navy font-semibold" href={row.mockHref}>
                        Start mock
                      </Link>
                    </td>
                    <td className="px-3 py-3">
                      <Link className="text-navy font-semibold" href={row.deckHref}>
                        View deck
                      </Link>
                    </td>
                    <td className="px-3 py-3 text-[#4f493e]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 max-w-3xl" id="sample-flashcards">
          <h2 className="text-2xl font-semibold tracking-tight">Sample flashcard previews</h2>
          <p className="mt-3 text-base leading-8 text-[#4f493e]">
            Three real card fronts from live finance decks — full backs ship in the downloadable .apkg.
          </p>
          <ol className="mt-6 space-y-6">
            {financeSampleDeckSlugs.map((slug) => {
              const deck = getDeckBySlug(slug);
              const sample = deck?.sampleCards[0];
              if (!deck || !sample) return null;
              return (
                <li key={slug} className="border-t border-[#18140f]/10 pt-6 first:border-t-0 first:pt-0">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f3a5f]">
                    {deck.shortName}{" "}
                    <Link className="normal-case tracking-normal underline-offset-4 hover:underline" href={`/decks/${slug}`}>
                      (deck)
                    </Link>
                  </p>
                  <p className="mt-2 text-base font-medium leading-7">{sample.question}</p>
                  <p className="mt-2 text-sm leading-7 text-[#4f493e]">
                    <span className="font-semibold text-[#18140f]">Answer snapshot:</span>{" "}
                    {sample.answer.slice(0, 220)}
                    {sample.answer.length > 220 ? "…" : ""}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="mt-10 max-w-3xl" id="how-it-works">
          <h2 className="text-2xl font-semibold tracking-tight">How finance prep works here</h2>
          <p className="mt-4 text-base leading-8 text-[#4f493e]">
            Start with the free timed mock linked to your exam. The report shows which outline
            domains failed. Buy the matching Anki deck only when you want daily repair on those gaps —
            not as a substitute for official curriculum readings or vendor question banks. Formula
            reference PDFs (where listed) are printable recall layers beside Anki, not full courses.
          </p>
        </section>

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

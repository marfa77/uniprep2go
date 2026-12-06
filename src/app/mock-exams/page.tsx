import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { LlmFactsStrip } from "@/components/llm/llm-facts-strip";
import { HubAboutIntro } from "@/components/hubs/hub-about-section";
import { mergeHubFaqs } from "@/components/hubs/hub-about-section";
import { MockExamsFamilyIndex } from "@/components/mock-exams/mock-exams-family-index";
import { MockExamsHubCatalog } from "@/components/mock-exams/mock-exams-hub-catalog";
import { buildHubBreadcrumbJsonLd } from "@/lib/hub-breadcrumb-jsonld";
import { getHubIntro } from "@/lib/hub-intros";
import { OfficialSourceTrustStrip } from "@/components/official-source-trust";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  buildMockIndexAiCategory,
  buildMockIndexAiDescription,
} from "@/lib/exam-llm-layer";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";
import { featuredMockHubSlugs, getVerticalSummaries } from "@/lib/mock-exams/hub-clusters";
import { buildMockExamItemListJsonLd } from "@/lib/mock-exams/llm";
import { buildMockSearchIndex } from "@/lib/mock-exams/search-index";
import { buildMockExamHubFaqs, buildMockSeoTitle } from "@/lib/mock-exams/seo";
import { mockFreeAccessNotice } from "@/lib/mock-exams/pricing";
import { withAiMetadata } from "@/lib/llm-meta";
import { finalize, leafPageTitle, shouldIndexMockExam } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { getCatalogDeckBySlug, getDeckBySlug } from "@/lib/decks";

function mockCtaLabel(status: string) {
  return status === "live" ? "Start free mock" : "Start readiness check";
}

function buildFeaturedCards() {
  return featuredMockHubSlugs.flatMap((slug) => {
    const mock = getMockExamConfig(slug);
    if (!mock) return [];
    const linkedDeck =
      getCatalogDeckBySlug(mock.linkedDeckSlug) ?? getDeckBySlug(mock.linkedDeckSlug);
    return [
      {
        slug: mock.slug,
        title: buildMockSeoTitle(mock),
        shortTitle:
          mock.slug === "cfa-level-1-readiness-check"
            ? "CFA Level 1 practice test"
            : mock.slug === "cfa-level-2-readiness-check"
              ? "CFA Level 2 practice exam"
              : mock.shortTitle,
        status: mock.status,
        questionCount: mock.questionCount,
        durationMinutes: mock.durationMinutes,
        passPercent: mock.passRule.passPercent,
        examBody: mock.examBody,
        deckHref: linkedDeck ? `/decks/${linkedDeck.slug}` : undefined,
        deckLabel: linkedDeck
          ? linkedDeck.status === "planned"
            ? `${linkedDeck.shortName} deck (waitlist)`
            : `${linkedDeck.shortName} Anki deck`
          : undefined,
        ctaLabel: mockCtaLabel(mock.status),
      },
    ];
  });
}

export async function generateMetadata(): Promise<Metadata> {
  const mockCount = getAllMockExams().length;

  return withAiMetadata(
    finalize({
      title: leafPageTitle("Free Mock Exams 2027 | SIE, CFA, FRM, ServSafe & More"),
      description:
        "Timed mock exams for SIE, CFA, FRM, ServSafe, PTCB, insurance, and real estate — free 25-question diagnostic, then $25 Exam Pass per exam for unlimited full-length attempts. Topic scoring, answer review, no signup.",
      keywords: [
        "free practice test",
        "free sie practice test",
        "cfa level 1 mock exam",
        "cfa level 2 mock exam",
        "servsafe manager practice test",
        "frm part 1 practice test",
        "insurance license practice exam",
      ],
      alternates: {
        canonical: "/mock-exams",
      },
      openGraph: {
        title: "Timed Mock Exams — First One Free | UniPrep2Go",
        description:
          "Online timed practice tests for US licensing and finance with topic scoring and answer review. Free 25-question diagnostic; then $25 Exam Pass per exam for unlimited attempts.",
        url: "/mock-exams",
        type: "website",
        images: [
          {
            url: "/home/hero.webp",
            width: 1200,
            height: 630,
            alt: "UniPrep2Go free practice tests",
          },
        ],
      },
    }),
    {
      aiDescription: buildMockIndexAiDescription(mockCount),
      aiCategory: buildMockIndexAiCategory(),
      path: "/mock-exams",
      linkLlmsCatalog: true,
    },
  );
}

export const revalidate = 3600;

export default function MockExamsIndexPage() {
  const mocks = getAllMockExams();
  const indexedCount = mocks.filter((mock) => shouldIndexMockExam(mock.slug)).length;
  const hubIntro = getHubIntro("/mock-exams");
  const baseHubFaqs = buildMockExamHubFaqs(indexedCount, mocks.length);
  const hubFaqs = mergeHubFaqs(baseHubFaqs, hubIntro.faqs);
  const pageUrl = absoluteUrl("/mock-exams");
  const featured = buildFeaturedCards();
  const verticals = getVerticalSummaries();
  const searchIndex = buildMockSearchIndex();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: "Timed Mock Exams for US Licensing & Finance — First One Free",
        description:
          "Timed practice tests for SIE, ServSafe, CFA, FRM, insurance, and California real estate. Free 25-question diagnostic (any exam, either mode); then $25 Exam Pass per exam for unlimited attempts.",
        url: pageUrl,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
      },
      buildMockExamItemListJsonLd({ indexedOnly: true }),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: hubFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      buildHubBreadcrumbJsonLd("/mock-exams"),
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
        <h1 className="text-5xl tracking-tight text-ink">Practice tests</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
          The first attempt is a free 25-question diagnostic. Full mocks and retakes for an exam are one $25 Exam Pass, lifetime.
          The first nine question-bank cards are free; Exam Pass unlocks the rest of that exam&apos;s bank on-site and the Anki deck when the SKU includes one.
          Start with the{" "}
          <Link className="font-medium text-navy underline-offset-4 hover:underline" href="/mock-exams/cfa-level-1-readiness-check">
            CFA Level 1 practice test
          </Link>{" "}
          or the{" "}
          <Link className="font-medium text-navy underline-offset-4 hover:underline" href="/mock-exams/cfa-level-2-readiness-check">
            CFA Level 2 practice exam
          </Link>
          . {indexedCount} indexed mocks
          {mocks.length - indexedCount > 0
            ? `, plus ${mocks.length - indexedCount} preview checks`
            : ""}
          . {mockFreeAccessNotice}
        </p>
        <OfficialSourceTrustStrip className="mt-6 max-w-3xl" />
        <LlmFactsStrip mockCount={mocks.length} variant="mock-index" />
        <HubAboutIntro introMarkdown={hubIntro.intro} />

        <Suspense
          fallback={
            <div className="mt-8 h-14 animate-pulse rounded-2xl border border-[#18140f]/10 bg-[#fffaf0]" />
          }
        >
          <MockExamsHubCatalog
            featured={featured}
            searchIndex={searchIndex}
            verticals={verticals}
          />
        </Suspense>

        <MockExamsFamilyIndex />

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Pass Packs</h2>
          <p className="mt-2 text-sm text-[#5f5749]">
            Bundle the matching Anki deck with a formula sheet or study guide after your mock report.
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium text-[#1f3a5f]">
            <Link className="underline-offset-4 hover:underline" href="/decks/cfa-level-1-pass-pack">
              CFA Level 1 Pass Pack
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/decks/ptcb-2026-pass-pack">
              PTCB 2026 Pass Pack
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/decks">
              Full deck catalog
            </Link>
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-[#18140f]/10 bg-[#18140f]/5 p-5">
          <h2 className="text-lg font-semibold">Browse all Anki decks</h2>
          <p className="mt-2 text-sm text-[#5f5749]">
            After your mock report, drill weak topics with the linked flashcard deck.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-[#1f3a5f]">
            <Link className="underline-offset-4 hover:underline" href="/finance-anki-decks">
              Finance decks
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/building-certification-anki-decks">
              Building certs
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/well-ap-readiness-check">
              WELL AP practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/cem-readiness-check">
              CEM practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/ashrae-certifications-readiness-check">
              ASHRAE certifications practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/cdcp-readiness-check">
              CDCP data centre practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/nebosh-readiness-check">
              NEBOSH IGC practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/leed-green-associate-readiness-check">
              LEED GA practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/pmp-readiness-check">
              PMP practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/mrics-quantity-surveying-readiness-check">
              MRICS QS practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/mrics-readiness-check">
              MRICS APC practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/parapro-readiness-check">
              ParaPro practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/czech-citizenship-readiness-check">
              Czech citizenship / reálie practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/acsm-cpt-readiness-check">
              ACSM CPT practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/mock-exams/cscs-nsca-readiness-check">
              NSCA CSCS practice test
            </Link>
            <Link className="underline-offset-4 hover:underline" href="/#catalog">
              Full catalog
            </Link>
          </div>
        </section>

        <section className="mt-12" id="faq">
          <h2 className="text-2xl font-semibold tracking-tight">Practice test FAQ</h2>
          <dl className="mt-6 space-y-6">
            {hubFaqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-lg font-semibold text-[#18140f]">{faq.question}</dt>
                <dd className="mt-2 text-sm leading-7 text-[#5f5749]">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}

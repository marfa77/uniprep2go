import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TeamQuoteForm } from "@/components/teams/team-quote-form";
import {
  buildTeamQuoteCatalogSuggestions,
  findTeamCatalogSuggestion,
  prefillExamsFieldFromSlug,
} from "@/lib/teams/catalog-autocomplete";
import { buildTeamIndustries } from "@/lib/teams/industries";
import { withAiMetadata } from "@/lib/llm-meta";
import { absoluteUrl, siteConfig, sitePositioning } from "@/lib/site";
import { ledgerList } from "@/lib/ui-button-classes";

const title = "Team exam preparation and volume Exam Pass pricing";
const description =
  "Prepare staff for licensing and certification exams already in the UniPrep2Go catalog. Exam Pass seats include timed mocks, readiness scores, and linked Anki decks where available. Volume pricing on request.";

export const metadata: Metadata = withAiMetadata(
  {
    title,
    description,
    alternates: { canonical: "/teams" },
    openGraph: { title, description, url: "/teams" },
  },
  {
    aiDescription: description,
    aiCategory: "b2b;teams;employers",
    path: "/teams",
  },
);

const employeeGets = [
  "Exam Pass (lifetime, per exam): unlimited full-length timed practice for that exam.",
  "Topic-level readiness after each attempt, plus the free diagnostic start where offered.",
  "Downloadable Anki deck and on-site question flips when this exam SKU includes them.",
  "UniPrep2Go Certificate of Achievement when they pass a complete practice test — verifiable at /certificates.",
] as const;

const managerGets = [
  "We set up prepaid Exam Pass seats or a learner group for the exams you choose.",
  "A private group report link lists who joined, attempt counts, best scores, and certificate numbers (URL-key access — not a logged-in admin dashboard).",
  "Learners can share their own results; your report is only for organizers you share the link with.",
] as const;

const howItWorks = [
  {
    title: "Tell us the exams and seat count",
    detail: "Use the form below. We reply by email with volume pricing — no list prices on this page.",
  },
  {
    title: "We provision Exam Pass access",
    detail: "Each employee gets lifetime Exam Pass entitlements for their exam: mocks, flips, and the deck when the SKU includes one.",
  },
  {
    title: "Track readiness",
    detail: "Use your private group report link to see progress, or ask learners to share scores before they sit the official exam.",
  },
] as const;

const faqs = [
  {
    question: "What is included in an Exam Pass seat?",
    answer:
      "One lifetime Exam Pass per exam SKU: unlimited full-length timed practice on UniPrep2Go, readiness scoring by topic, on-site question flips, and the linked Anki .apkg when that exam includes a deck. Pricing is quoted per seat — volume discounts on request.",
  },
  {
    question: "Do you offer a manager dashboard?",
    answer:
      "There is no SaaS dashboard login. Organizers who buy a learner group get a private /groups report URL that shows names, attempts, best scores, and certificates. Treat that link like a password.",
  },
  {
    question: "Are these official exams?",
    answer: `${siteConfig.name} is an independent preparation center. Our materials are original practice aligned to published outlines where we cite them. They do not replace official registration, training hours, or the licensing exam itself.`,
  },
  {
    question: "Which exams can we buy as a team?",
    answer: `Any live Exam Pass SKU in our catalog — ${sitePositioning.catalogExamCount} exams across finance, licensing, healthcare, trades, and more. The industry examples on this page link to exams we ship today.`,
  },
] as const;

type PageProps = {
  searchParams: Promise<{ exam?: string | string[] }>;
};

export default async function TeamsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const rawExam = Array.isArray(params.exam) ? params.exam[0] : params.exam;
  const rawSlug = typeof rawExam === "string" ? rawExam.trim().slice(0, 120) : "";
  const preselectedExam = rawSlug && findTeamCatalogSuggestion(rawSlug) ? rawSlug : null;
  const industries = buildTeamIndustries();
  const catalogSuggestions = buildTeamQuoteCatalogSuggestions();
  const initialExams = prefillExamsFieldFromSlug(preselectedExam);
  const initialExamSlugs = preselectedExam ? [preselectedExam] : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/teams#webpage`,
        name: title,
        description,
        url: absoluteUrl("/teams"),
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/teams#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 sm:py-14" id="main-content" tabIndex={-1}>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-navy">Teams and employers</p>
        <h1 className="mt-4 text-4xl text-balance sm:text-5xl">Prepare your team for licensing exams</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
          {siteConfig.name} is an independent exam preparation center. Give new hires and cohorts Exam
          Pass access for any exam in our catalog — timed diagnostics, readiness by topic, and Anki where
          the SKU includes it — so they sit mandatory exams prepared.
        </p>

        <h2 className="mt-14 text-3xl">How it works</h2>
        <ol className={`mt-4 ${ledgerList}`}>
          {howItWorks.map((step, index) => (
            <li className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]" key={step.title}>
              <span className="font-serif text-3xl text-navy">{index + 1}</span>
              <div>
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 leading-7 text-muted">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-3xl">What each employee gets</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-muted">
          {employeeGets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <h2 className="mt-12 text-3xl">What organizers get</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-muted">
          {managerGets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <h2 className="mt-12 text-3xl">Industries we already support</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Examples below link to live exams in our catalog today. Ask if you need a different SKU from{" "}
          <Link className="underline underline-offset-4" href="/mock-exams">
            practice tests
          </Link>{" "}
          or{" "}
          <Link className="underline underline-offset-4" href="/decks">
            decks
          </Link>
          .
        </p>
        <div className="mt-6 space-y-8">
          {industries.map((block) => (
            <section key={block.id}>
              <h3 className="text-xl font-semibold">{block.title}</h3>
              <p className="mt-1 text-sm text-muted">{block.audience}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {block.exams.map((exam) => (
                  <li className="text-sm leading-6" key={exam.examSlug}>
                    <span className="font-medium text-ink">{exam.label}</span>
                    <span className="text-muted">
                      {" "}
                      —{" "}
                      {exam.mockHref ? (
                        <Link className="underline underline-offset-4" href={exam.mockHref}>
                          Practice test
                        </Link>
                      ) : null}
                      {exam.mockHref && exam.deckHref ? " · " : null}
                      {exam.deckHref ? (
                        <Link className="underline underline-offset-4" href={exam.deckHref}>
                          Anki deck
                        </Link>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-14 rounded-3xl border border-navy/20 bg-[#fffaf0] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Request a team quote</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            Volume pricing on request. We will email {siteConfig.contactEmail} replies to your work address.
          </p>
          <TeamQuoteForm
            catalogSuggestions={catalogSuggestions}
            initialExamSlugs={initialExamSlugs}
            initialExams={initialExams}
            preselectedExam={preselectedExam}
          />
        </section>

        <h2 className="mt-14 text-3xl">FAQ</h2>
        <div className="mt-4 divide-y divide-line rounded-3xl border border-line bg-[#fffaf0]/70">
          {faqs.map((faq) => (
            <article className="p-5" key={faq.question}>
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{faq.answer}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-sm leading-7 text-muted">
          Also see{" "}
          <Link className="underline underline-offset-4" href="/schools-and-employers">
            schools and employers
          </Link>{" "}
          for prepaid learner groups with join links.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
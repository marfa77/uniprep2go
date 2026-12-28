import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withAiMetadata } from "@/lib/llm-meta";
import { buildSiteOrganizationJsonLd } from "@/lib/product-jsonld";
import { fitMetaDescription, templatePageTitle } from "@/lib/seo";
import { siteConfig, sitePositioning } from "@/lib/site";
import { btnSecondary } from "@/lib/ui-button-classes";

const aboutDescription =
  "How UniPrep2Go, an independent exam preparation center, writes its practice tests, chooses its sources, corrects mistakes and issues certificates.";

export const metadata: Metadata = withAiMetadata(
  {
    title: templatePageTitle("About UniPrep2Go"),
    description: fitMetaDescription(aboutDescription),
    alternates: { canonical: "/about" },
  },
  {
    aiDescription: aboutDescription,
    aiCategory: "exam-preparation-center;methodology;exam-prep",
    path: "/about",
  },
);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildSiteOrganizationJsonLd(),
    {
      "@type": "AboutPage",
      "@id": `${siteConfig.url}/about#webpage`,
      url: `${siteConfig.url}/about`,
      name: "About UniPrep2Go",
      description: aboutDescription,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: { "@id": `${siteConfig.url}/#organization` },
    },
  ],
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <article
        className="mx-auto w-full max-w-3xl px-6 py-10 sm:px-10 lg:px-12"
        id="main-content"
        tabIndex={-1}
      >
        <h1 className="text-4xl font-semibold tracking-tight">About UniPrep2Go</h1>
        <p className="mt-4 text-lg leading-8 text-[#4f493e]">
          UniPrep2Go is an independent exam preparation center. We prepare candidates for{" "}
          {sitePositioning.catalogExamCount} exams in finance, licensing, healthcare, building, trades and citizenship.
        </p>
        <p className="mt-3 text-base leading-7 text-[#4f493e]">
          {sitePositioning.independence} UniPrep2Go is operated by PixID Studio.
        </p>

        <h2 id="methodology" className="mt-10 text-2xl font-semibold tracking-tight">
          How we build a practice test
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-7 text-[#4f493e]">
          <li>We start with the current outline from the exam body: topics, weights, timing and pass mark.</li>
          <li>We write our own questions. Wrong answers are the mistakes candidates really make on that rule.</li>
          <li>We spread the questions across topics by the published weights.</li>
          <li>
            We check each bank for duplicates, weak explanations and patterns that give the answer away, and then review
            the content.
          </li>
          <li>We compare our test with the real exam on its page. If ours is shorter, the page says so.</li>
        </ol>

        <h2 id="certificates" className="mt-10 text-2xl font-semibold tracking-tight">
          Our certificates
        </h2>
        <p className="mt-4 text-base leading-7 text-[#4f493e]">
          A candidate who passes a complete practice test receives a UniPrep2Go Certificate of Achievement. It has a
          number, and an employer or school can{" "}
          <Link className="underline underline-offset-4" href="/certificates">check it on our site</Link>. It confirms
          the result of our own test. It is not an official license or credential.
        </p>

        <h2 id="sources" className="mt-10 text-2xl font-semibold tracking-tight">
          Source policy
        </h2>
        <p className="mt-4 text-base leading-7 text-[#4f493e]">
          Exam facts (timing, item counts, pass scores, domain weights) come from the exam body’s
          public pages and PDFs, linked on each mock and product page. We do not sell or redistribute
          official exam questions. 
        </p>

        <h2 id="corrections" className="mt-10 text-2xl font-semibold tracking-tight">
          Corrections
        </h2>
        <p className="mt-4 text-base leading-7 text-[#4f493e]">
          If a fact, card count, or explanation is wrong, email{" "}
          <a className="underline underline-offset-4" href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>{" "}
          with the URL and the official source. We correct the question or the page itself.
        </p>

        <h2 id="not" className="mt-10 text-2xl font-semibold tracking-tight">
          What we are not
        </h2>
        <p className="mt-4 text-base leading-7 text-[#4f493e]">
          {siteConfig.footerDisclaimer.independence} {siteConfig.footerDisclaimer.trademarks}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link className={btnSecondary} href="/mock-exams">
            Find your exam
          </Link>
          <Link className={btnSecondary} href="/contact">
            Contact
          </Link>
          <Link className={btnSecondary} href="/press">
            Press kit
          </Link>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}

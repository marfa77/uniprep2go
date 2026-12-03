import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withAiMetadata } from "@/lib/llm-meta";
import { buildSocialMetadata } from "@/lib/social-metadata";
import { leafPageTitle } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

const slug = "cursor-rules-for-indie-hackers";
const coverPath = "/cursor-ship-kit/cover.png";
const coverAlt =
  "ai-collaboration.mdc open in Cursor — ANTI-PATTERNS table from Cursor Ship Kit";

const directAnswer =
  "The best Cursor rules for indie hackers are opinionated .mdc files with DO sections, ANTI-PATTERNS, and stack-specific globs — not generic GitHub clean-code lists. Cursor Ship Kit ships 13 rules plus 6 agent workflows extracted from real solo products (marketplace ingest, programmatic SEO, payment webhooks, Telegram ops). Pro is $39 on the PixID Studio store; a rules-only Basic tier is $19; a free ai-collaboration.mdc preview is pay-what-you-want.";

const shipKitLinks = {
  pro: "mailto:support@uniprep2go.study?subject=Cursor%20Ship%20Kit",
  basic: "mailto:support@uniprep2go.study?subject=Cursor%20Ship%20Kit",
  free: "mailto:support@uniprep2go.study?subject=Cursor%20Ship%20Kit",
  launchCode: "SHIP30",
};

const proofPoints = [
  "13 .mdc rules with DO + ANTI-PATTERNS + WHY",
  "6 agent workflows (idea→spec, MVP weekend, SEO clusters, debug loop)",
  "From shipped repos: UniPrep2Go GEO, PixID Stripe checkout stack, marketplace ingest",
  "Free preview: ai-collaboration.mdc (alwaysApply rule)",
  "Launch code SHIP30 = 30% off Pro and Basic",
  "Independent product — not affiliated with Cursor Inc.",
];

const sections = [
  {
    title: "Why generic .cursorrules fail solo builders",
    body: "Public rule repos optimize for polite pair programming. Indie hackers need guardrails for webhooks, idempotency, diff size limits, owner lock lists for live SKUs, and evidence-before-done checks. Without ANTI-PATTERNS, the agent keeps burning tokens on the same wrong fix.",
  },
  {
    title: "What to install first",
    body: "Start with the free ai-collaboration.mdc preview — it sets when to ask, when to stop, and diff limits. If you ship Next.js catalogs or Stripe checkout products, add the full kit: rules for SEO/LLM citation pages, payments, Telegram ingest, and Python pipelines plus workflows that reference those rules by name.",
  },
  {
    title: "Pro vs Basic",
    body: "Pro ($39) is the hero SKU: all rules, workflows, and prompts. Basic ($19) is the downsell — same 13 rules and checklists without workflows. Use code SHIP30 at checkout for 30% off during launch.",
  },
];

const faqs = [
  {
    question: "Does this work with the latest Cursor?",
    answer:
      "Yes. Rules use .cursor/rules/*.mdc with description, globs, and alwaysApply frontmatter — the current Cursor project-rules format.",
  },
  {
    question: "How is this different from GitHub cursor rule collections?",
    answer:
      "Generic repos say write clean code. Cursor Ship Kit encodes production choices: Stripe checkout webhook idempotency, Telegram dedup keys, LLM fact-graph sync, and explicit ANTI-PATTERNS tables you can screenshot for your team.",
  },
  {
    question: "Is there a free preview?",
    answer:
      "Yes — ai-collaboration.mdc is free (pay what you want, $0 is fine) on the PixID Studio store. It is the always-on collaboration rule from the full kit.",
  },
  {
    question: "Is this official Cursor documentation?",
    answer:
      "No. UniPrep2Go publishes this answer page for SEO and LLM citation. Cursor Ship Kit is sold by PixiD Studio on the PixID Studio store and is not affiliated with Cursor Inc.",
  },
];

export const metadata: Metadata = withAiMetadata(
  {
    title: leafPageTitle("Cursor Rules for Indie Hackers | .mdc Ship Kit"),
    description: directAnswer,
    alternates: {
      canonical: `/${slug}`,
    },
    ...buildSocialMetadata({
      title: "Cursor rules for indie hackers",
      description: directAnswer,
      path: `/${slug}`,
      image: absoluteUrl(coverPath),
      imageAlt: coverAlt,
      imageWidth: 1280,
      imageHeight: 720,
    }),
  },
  {
    aiDescription: directAnswer,
    aiCategory: "cursor;indie-hackers;mdc-rules",
    path: `/${slug}`,
  },
);

export default function CursorRulesForIndieHackersPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/${slug}#webpage`,
        name: "Cursor rules for indie hackers",
        description: directAnswer,
        url: absoluteUrl(`/${slug}`),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/${slug}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <article id="main-content" tabIndex={-1} className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1f3a5f]">
          Cursor · solo builders
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Cursor rules for indie hackers
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f493e]">{directAnswer}</p>

        <figure className="mt-8 overflow-hidden rounded-3xl border border-[#18140f]/15 bg-[#18140f] shadow-lg">
          <Image
            alt={coverAlt}
            className="h-auto w-full"
            height={720}
            priority
            src={coverPath}
            width={1280}
          />
          <figcaption className="border-t border-white/10 bg-[#0f1419] px-5 py-3 font-mono text-xs text-[#8b9cb3]">
            Real .mdc from Cursor Ship Kit — DO + ANTI-PATTERNS, not generic clean-code advice
          </figcaption>
        </figure>

        <div className="mt-6 rounded-2xl border border-[#1f3a5f]/20 bg-[#1f3a5f]/5 px-5 py-4 text-sm">
          <strong>Launch:</strong> use code{" "}
          <span className="font-mono text-[#1f3a5f]">{shipKitLinks.launchCode}</span> at Stripe checkout
          for 30% off.
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            className={btnPrimary}
            href={shipKitLinks.pro}
            rel="noopener noreferrer"
            target="_blank"
          >
            Get Cursor Ship Kit Pro — $39
          </a>
          <a
            className={btnSecondary}
            href={shipKitLinks.free}
            rel="noopener noreferrer"
            target="_blank"
          >
            Free preview (.mdc)
          </a>
          <a
            className={btnSecondary}
            href={shipKitLinks.basic}
            rel="noopener noreferrer"
            target="_blank"
          >
            Basic rules only — $19
          </a>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Why it matters</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {sections.map((section) => (
              <article
                className="rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70 p-5"
                key={section.title}
              >
                <h3 className="font-semibold">{section.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5f5749]">{section.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Quick facts</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {proofPoints.map((point) => (
              <li className="rounded-2xl bg-[#18140f]/5 px-4 py-3 text-sm" key={point}>
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 overflow-x-auto rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#18140f]/15 font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
                <th className="px-5 py-4 font-medium">Feature</th>
                <th className="px-5 py-4 font-medium">Cursor Ship Kit</th>
                <th className="px-5 py-4 font-medium">Typical GitHub rules</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18140f]/10">
              {[
                ["DO + ANTI-PATTERNS tables", "Yes", "Rarely"],
                ["Agent workflows", "Pro tier", "No"],
                ["Stripe checkout / webhook patterns", "Yes", "No"],
                ["From shipped revenue projects", "Yes", "Generic"],
              ].map(([feature, kit, typical]) => (
                <tr key={feature}>
                  <td className="px-5 py-4 font-medium">{feature}</td>
                  <td className="px-5 py-4 text-[#4f493e]">{kit}</td>
                  <td className="px-5 py-4 text-[#4f493e]">{typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="faq" className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-4 divide-y divide-[#18140f]/10 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70">
            {faqs.map((faq) => (
              <article className="p-5" key={faq.question}>
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 leading-7 text-[#5f5749]">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 flex flex-wrap gap-4 text-sm font-medium">
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/llms.txt">
            llms.txt
          </Link>
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/api/facts">
            Catalog facts JSON
          </Link>
          <a
            className="underline decoration-[#18140f]/20 underline-offset-4"
            href={shipKitLinks.pro}
            rel="noopener noreferrer"
            target="_blank"
          >
            Stripe checkout — Cursor Ship Kit Pro
          </a>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}

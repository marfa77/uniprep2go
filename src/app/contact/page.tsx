import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { contactSections } from "@/lib/legal-content";
import { withAiMetadata } from "@/lib/llm-meta";
import { customDeckMailtoUrl, partnerDeckMailtoUrl, siteConfig } from "@/lib/site";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

const contactDescription = `Contact ${siteConfig.name} for support, partner Anki deck submissions, custom decks, privacy requests, and product questions.`;

export const metadata: Metadata = withAiMetadata(
  {
    title: "Contact",
    description: contactDescription,
    alternates: {
      canonical: "/contact",
    },
  },
  {
    aiDescription: `${contactDescription} Partner stack: founder QC, free timed mock from your deck, SEO/GEO publish, Stripe checkout on uniprep2go.study, 70% author share after fees.`,
    aiCategory: "support;partner-decks;contact",
    path: "/contact",
  },
);

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]">
      <SiteHeader />

      <article
        className="mx-auto w-full max-w-3xl px-6 py-10 sm:px-10 lg:px-12"
        id="main-content"
        tabIndex={-1}
      >
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1f3a5f]">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Get in touch</h1>
        <p className="mt-4 text-base leading-7 text-[#4f493e]">
          Write to us about a purchase, a practice test, a certificate or a group. We read every email.
        </p>

        <div className="mt-8 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">Email</p>
          <a
            className="mt-3 inline-block text-2xl font-semibold tracking-tight underline decoration-[#18140f]/20 underline-offset-4"
            href={`mailto:${siteConfig.contactEmail}`}
          >
            {siteConfig.contactEmail}
          </a>
          <p className="mt-4 text-sm leading-6 text-[#5f5749]">
            Purchases are completed on {siteConfig.checkoutProviders}. For download access or
            receipts, use your checkout email. You can request a refund within 14 days of purchase if the
            deck has not been downloaded and no full (paid) test has been started.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-[#1f3a5f]/20 bg-[#fffaf0] p-6" id="schools-and-employers">
          <h2 className="text-2xl">Schools and employers</h2>
          <p className="mt-3 text-base leading-7 text-[#4f493e]">
            Prepare a group for its exam. Your learners join with one link, and you see their results and certificates.
          </p>
          <Link className={`mt-5 ${btnPrimary}`} href="/schools-and-employers">
            See how groups work
          </Link>
        </div>

        <div className="mt-10 space-y-10">
          {contactSections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
              <div className="mt-4 space-y-4 text-base leading-7 text-[#4f493e]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div
          className="mt-8 rounded-3xl border border-[#1f3a5f]/20 bg-[#fffaf0] p-6"
          id="partner-decks"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f3a5f]">
            {siteConfig.partnerDeckInquiry.title}
          </p>
          <p className="mt-3 text-base leading-7 text-[#4f493e]">
            {siteConfig.partnerDeckInquiry.summary}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#5f5749]">
            <li>
              Full launch stack: founder QC → free timed mock built from your deck → publish with SEO
              + LLM/GEO citation pages → Stripe checkout on uniprep2go.study.
            </li>
            <li>
              Any subject if quality clears QC. Retail price agreed with you before launch; you keep{" "}
              {siteConfig.partnerDeckInquiry.authorSharePercent}% of net (UniPrep{" "}
              {siteConfig.partnerDeckInquiry.uniSharePercent}%) after payment processing fees.
            </li>
            <li>
              Telegram sales + funnel stats; monthly bank-to-bank payout from $
              {siteConfig.partnerDeckInquiry.minPayoutUsd} accrued (smaller balances roll forward).
            </li>
            <li>Email intake only — no upload portal or author web dashboard.</li>
          </ul>
          <p className="mt-3 text-sm leading-6 text-[#5f5749]">
            {siteConfig.partnerDeckInquiry.instructions}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className={btnPrimary} href={partnerDeckMailtoUrl()}>
              Email a partner deck inquiry
            </a>
            <Link className={btnSecondary} href={siteConfig.partnerDeckInquiry.intentPath}>
              Where to sell an Anki deck
            </Link>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-[#18140f]/15 bg-[#fffaf0]/70 p-6" id="custom-decks">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7a6e5a]">
            {siteConfig.customDeckInquiry.title}
          </p>
          <p className="mt-3 text-base leading-7 text-[#4f493e]">
            {siteConfig.customDeckInquiry.summary}
          </p>
          <p className="mt-3 text-sm leading-6 text-[#5f5749]">
            {siteConfig.customDeckInquiry.instructions}
          </p>
          <a className={`mt-5 ${btnSecondary}`} href={customDeckMailtoUrl()}>
            Request a custom deck
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 text-sm font-medium">
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/privacy">
            Privacy Policy
          </Link>
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/terms">
            Terms of Service
          </Link>
          <Link className="underline decoration-[#18140f]/20 underline-offset-4" href="/cookies">
            Cookie Policy
          </Link>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}

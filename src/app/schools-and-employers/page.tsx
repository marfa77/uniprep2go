import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig, sitePositioning } from "@/lib/site";
import { btnPrimary, btnSecondary, ledgerList } from "@/lib/ui-button-classes";

const title = "Exam Preparation for Schools and Employers";
const description =
  "Prepare students or staff for licensing and certification exams: complete practice tests, results for every learner and certificates you can check.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/schools-and-employers" },
  openGraph: { title, description, url: "/schools-and-employers" },
};

const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent("Group preparation")}&body=${encodeURIComponent(
  "Organization:\nExams:\nNumber of learners:\nWhen they sit the exam:\n",
)}`;

const steps = [
  { title: "Tell us the exams and the number of learners", detail: "We reply by email with a price and set up your group." },
  { title: "Send your learners one link", detail: "They enter their name and start. They pay nothing and need no account." },
  { title: "Follow the results", detail: "Your private report shows who joined, attempts, best scores and certificates." },
] as const;

export default function SchoolsAndEmployersPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 sm:py-14" id="main-content" tabIndex={-1}>
        <h1 className="text-4xl text-balance sm:text-5xl">Prepare your students or staff</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
          UniPrep2Go is an independent exam preparation center. Give your group complete practice tests for any of our{" "}
          {sitePositioning.catalogExamCount} exams, and see who is ready.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className={btnPrimary} href={mailto}>Ask for a group</a>
          <Link className={btnSecondary} href="/mock-exams">See the exams</Link>
        </div>

        <h2 className="mt-14 text-3xl">How it works</h2>
        <ol className={`mt-4 ${ledgerList}`}>
          {steps.map((step, index) => (
            <li className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]" key={step.title}>
              <span className="font-serif text-3xl text-navy">{index + 1}</span>
              <div>
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 leading-7 text-muted">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-3xl">What each learner gets</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-[#4f493e]">
          <li>Unlimited complete timed tests for the exams you choose.</li>
          <li>The question bank with an explanation for every answer.</li>
          <li>A result by topic after each test, so they know what to study.</li>
          <li>
            A UniPrep2Go Certificate of Achievement for passing. Anyone can{" "}
            <Link className="underline underline-offset-4" href="/certificates">check it by number</Link>.
          </li>
        </ul>

        <h2 className="mt-12 text-3xl">Good to know</h2>
        <p className="mt-4 max-w-2xl leading-7 text-[#4f493e]">
          Our tests are practice. They do not replace the official exam or any training hours the law requires, and our
          certificate is not a license. Learners are told that you can see their name and results.
        </p>
        <p className="mt-6">
          Write to us at <a className="font-medium text-navy underline underline-offset-4" href={mailto}>{siteConfig.contactEmail}</a>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}

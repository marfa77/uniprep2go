import katex from "katex";
import "katex/dist/katex.min.css";
import Link from "next/link";
import { BreadcrumbTrail } from "@/components/breadcrumb-trail";
import { buildBreadcrumbList } from "@/lib/breadcrumbs";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cfaFormulaSheets, type FormulaSheet } from "@/lib/cfa-formula-sheets";
import { absoluteUrl } from "@/lib/site";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

function Formula({ latex }: { latex: string }) {
  const html = katex.renderToString(latex, { displayMode: true, throwOnError: false, output: "htmlAndMathml" });
  return <div className="overflow-x-auto py-1 text-navy" dangerouslySetInnerHTML={{ __html: html }} />;
}

const GREEK: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", Delta: "Δ", epsilon: "ε", lambda: "λ", mu: "μ", pi: "π", rho: "ρ", sigma: "σ", theta: "θ",
};

/** The notes use plain TeX-like marks: P_0, D_{n+1}, (1+r)^T, sigma_B. Draws them as people write them. */
export function MathNote({ text }: { text: string }) {
  const plain = text
    .replace(/\b(alpha|beta|gamma|delta|Delta|epsilon|lambda|mu|pi|rho|sigma|theta)(?=[_^])/g, (word) => GREEK[word])
    .replace(/(?<=[\dA-Za-z)]) x (?=[\dA-Za-z(])/g, " × ");
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of plain.matchAll(/([_^])(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9]+(?:_[A-Za-z0-9]+)?|[+\-*$]))/g)) {
    parts.push(plain.slice(last, match.index));
    // An index can carry its own: e^r_s.
    const value = <MathNote text={match[2] ?? match[3] ?? match[4]} />;
    parts.push(match[1] === "_" ? <sub key={match.index}>{value}</sub> : <sup key={match.index}>{value}</sup>);
    last = match.index + match[0].length;
  }
  parts.push(plain.slice(last));
  return <>{parts}</>;
}

export function CfaFormulaSheetPage({ sheet }: { sheet: FormulaSheet }) {
  const other = cfaFormulaSheets[sheet.level === 1 ? 2 : 1];
  const breadcrumb = buildBreadcrumbList(sheet.path, [
    { name: "Home", path: "/" },
    { name: "Finance", path: "/finance-anki-decks" },
    { name: sheet.heading, path: sheet.path },
  ]);
  const jsonLd = { "@context": "https://schema.org", ...breadcrumb };
  return (
    <div className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 sm:py-14" id="main-content" tabIndex={-1}>
        <BreadcrumbTrail className="mb-6 text-sm text-muted" list={breadcrumb} pageUrl={absoluteUrl(sheet.path)} />
        <h1 className="text-4xl text-balance sm:text-5xl">{sheet.heading}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{sheet.intro}</p>
        <p className="mt-3 max-w-2xl leading-7 text-muted">
          Based on the 2026 curriculum. If you sit a later exam, check what changed on the{" "}
          <a className="font-medium text-navy underline underline-offset-4" href={sheet.officialUrl} rel="noopener noreferrer" target="_blank">
            CFA Institute exam page
          </a>
          .
        </p>
        <nav aria-label="Topics" className="mt-8">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {sheet.topics.map((topic) => (
              <li key={topic.key}>
                <a className="inline-block py-2 font-medium text-navy underline underline-offset-4" href={`#${topic.key.toLowerCase()}`}>
                  {topic.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {sheet.topics.map((topic) => (
          <section className="mt-12 scroll-mt-6" id={topic.key.toLowerCase()} key={topic.key}>
            <h2 className="text-3xl">{topic.label}</h2>
            <p className="mt-1 text-muted">{topic.weight} of the exam</p>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {topic.formulas.map((formula) => (
                <article className="py-6" key={formula.id}>
                  <h3 className="text-xl">{formula.name}</h3>
                  <Formula latex={formula.latex} />
                  {formula.vars ? <p className="text-sm leading-6 text-muted"><MathNote text={formula.vars} /></p> : null}
                  <p className="mt-3 leading-7"><MathNote text={formula.use} /></p>
                  {formula.trap ? (
                    <p className="mt-2 leading-7">
                      <strong>Common mistake:</strong> <MathNote text={formula.trap} />
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-14">
          <h2 className="text-3xl">Do you get a formula sheet in the exam?</h2>
          <p className="mt-3 max-w-2xl leading-8 text-muted">
            CFA Institute does not list one among the exam materials, so plan to know the formulas by heart and to enter them
            quickly on your calculator.
          </p>
        </section>

        <section className="mt-12 border-t border-line pt-10">
          <h2 className="text-3xl">Check whether you can use them</h2>
          <p className="mt-3 max-w-2xl leading-8 text-muted">
            Take 25 free Level {sheet.level} questions and see your score by topic. The $25 Exam Pass adds the full timed tests,
            the Anki deck and the complete PDF with {sheet.pdfFormulaCount} formulas.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className={btnPrimary} href={`/mock-exams/${sheet.mockSlug}`}>Start the free practice test</Link>
            <Link className={btnSecondary} href={`/decks/${sheet.deckSlug}`}>See the Exam Pass</Link>
          </div>
          <p className="mt-6">
            <Link className="font-medium text-navy underline underline-offset-4" href={other.path}>{other.heading}</Link>
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-muted">
            CFA® and Chartered Financial Analyst® are registered trademarks owned by CFA Institute. CFA Institute does not
            endorse, promote or warrant the accuracy or quality of UniPrep2Go.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

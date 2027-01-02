import Link from "next/link";
import { btnSecondary } from "@/lib/ui-button-classes";

type TeamPricingSkuBlockProps = {
  examSlug: string;
  examLabel: string;
};

export function TeamPricingSkuBlock({ examSlug, examLabel }: TeamPricingSkuBlockProps) {
  const href = `/teams?exam=${encodeURIComponent(examSlug)}#team-quote`;

  return (
    <section
      aria-label="Team training"
      className="mt-8 rounded-2xl border border-navy/20 bg-[#fffaf0] px-5 py-5 sm:px-6"
    >
      <h2 className="text-lg font-semibold tracking-tight text-ink">Training a team?</h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
        Get volume Exam Pass seats for {examLabel}: timed practice tests, linked Anki where this exam
        includes one, and readiness scores per learner. Volume pricing on request.
      </p>
      <Link className={`mt-4 ${btnSecondary}`} href={href}>
        Get team pricing
      </Link>
    </section>
  );
}
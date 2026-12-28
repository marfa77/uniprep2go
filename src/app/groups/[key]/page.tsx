import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { certificatePath, formatCertificateDate } from "@/lib/certificates/certificate";
import { readGroupReport, type GroupLearner } from "@/lib/groups/group-store";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { absoluteUrl } from "@/lib/site";

type Row = {
  learner: GroupLearner;
  exam: { slug: string; attempts: number; best: number; passed: boolean; certificateId: string | null } | null;
};

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Group report",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function GroupReportPage({ params }: { params: Promise<{ key: string }> }) {
  const report = await readGroupReport((await params).key);
  if (!report) notFound();
  const { group, learners, results } = report;
  const rows = learners.flatMap((learner): Row[] => {
    const own = results.filter((result) => result.learnerId === learner.id);
    const exams = [...new Set(own.map((result) => result.examSlug))];
    if (exams.length === 0) return [{ learner, exam: null }];
    return exams.map((slug) => {
      const attempts = own.filter((result) => result.examSlug === slug);
      return {
        learner,
        exam: {
          slug,
          attempts: attempts.length,
          best: Math.max(...attempts.map((attempt) => attempt.score)),
          passed: attempts.some((attempt) => attempt.passed),
          certificateId: attempts.findLast((attempt) => attempt.certificateId)?.certificateId ?? null,
        },
      };
    });
  });
  const cell = "py-3 pr-5 align-top";

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-6 py-10 sm:px-10" id="main-content" tabIndex={-1}>
        <h1 className="text-4xl text-balance">{group.name}</h1>
        <p className="mt-3 text-lg text-muted">
          {learners.length} of {group.seats} seats taken. {group.open ? "New learners can join." : "Closed to new learners."}
        </p>
        <p className="mt-6">
          Send learners this link:{" "}
          <strong className="break-all">{absoluteUrl(`/join/${group.code}`)}</strong>
        </p>
        <p className="mt-2 text-sm text-muted">
          Keep the address of this page private. Anyone who has it can see the names and results below.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] border-y border-line text-left" data-clarity-mask="true">
            <caption className="sr-only">Results of complete tests</caption>
            <thead className="border-b border-line text-sm text-muted">
              <tr>
                {["Learner", "Joined", "Test", "Attempts", "Best score", "Certificate"].map((head) => (
                  <th className="py-3 pr-5 font-medium" key={head} scope="col">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map(({ learner, exam }) => (
                <tr key={`${learner.id}-${exam?.slug ?? ""}`}>
                  <td className={cell}>{learner.name}</td>
                  <td className={cell}>{formatCertificateDate(learner.joinedAt)}</td>
                  <td className={cell}>{exam ? getMockExamConfig(exam.slug)?.shortTitle ?? exam.slug : "No complete test yet"}</td>
                  <td className={cell}>{exam?.attempts ?? 0}</td>
                  <td className={cell}>{exam ? `${exam.best}%, ${exam.passed ? "passed" : "not passed"}` : null}</td>
                  <td className={cell}>
                    {exam?.certificateId ? (
                      <Link className="text-navy underline underline-offset-4" href={certificatePath(exam.certificateId)}>
                        {exam.certificateId}
                      </Link>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {learners.length === 0 ? <p className="mt-6 text-muted">Nobody has joined yet. Results appear here after each complete test.</p> : null}
      </main>
      <SiteFooter />
    </div>
  );
}

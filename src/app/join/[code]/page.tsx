import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JoinGroupForm } from "@/components/groups/join-group-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EXAM_PASS_COOKIE, verifyExamPassSession } from "@/lib/exam-pass-token";
import { findGroupByCode, findSeat, normalizeJoinCode } from "@/lib/groups/group-store";
import { getMockExamConfig } from "@/lib/mock-exams/configs";

export const metadata: Metadata = { title: "Join your group", robots: { index: false, follow: false } };

export default async function JoinGroupPage({ params }: { params: Promise<{ code: string }> }) {
  const code = normalizeJoinCode(decodeURIComponent((await params).code));
  const group = code ? await findGroupByCode(code) : null;
  if (!code || !group) notFound();
  const passes = verifyExamPassSession((await cookies()).get(EXAM_PASS_COOKIE)?.value)?.entries;
  const joined = (await findSeat(passes?.[group.examSlugs[0]!]))?.groupId === group.id;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl px-6 py-10 sm:py-14" id="main-content" tabIndex={-1}>
        <h1 className="text-4xl text-balance">{joined ? `You are in: ${group.name}` : `Join ${group.name}`}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          {joined
            ? "Your complete tests are open in this browser. Use the same browser each time."
            : "Your organizer has paid for your seat. You get the complete practice tests, all explanations and a certificate when you pass."}
        </p>
        {joined ? null : <JoinGroupForm code={code} />}
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {group.examSlugs.map((slug) => {
            const exam = getMockExamConfig(slug);
            return exam ? (
              <li className="flex items-center justify-between gap-4 py-4" key={slug}>
                <span className="font-serif text-xl">{exam.shortTitle}</span>
                {joined ? (
                  <Link className="shrink-0 font-semibold text-navy underline underline-offset-4" href={`/mock-exams/${slug}`}>
                    Open the test
                  </Link>
                ) : null}
              </li>
            ) : null;
          })}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}

import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE_NAME, getAdminPassword, verifyAdminToken } from "@/lib/admin-auth";
import { listGroups } from "@/lib/groups/group-store";
import { getAllMockExams, getMockExamConfig } from "@/lib/mock-exams/configs";
import { absoluteUrl } from "@/lib/site";
import { btnPrimarySm, btnSecondary } from "@/lib/ui-button-classes";
import { createGroupAction, updateGroupAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin groups", robots: { index: false, follow: false } };

export default async function AdminGroupsPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const password = getAdminPassword();
  if (!password || !verifyAdminToken((await cookies()).get(ADMIN_COOKIE_NAME)?.value, password)) redirect("/admin/stats");
  const [{ error }, groups] = await Promise.all([searchParams, listGroups()]);
  const exams = getAllMockExams()
    .filter((exam) => exam.status === "live")
    .sort((a, b) => a.shortTitle.localeCompare(b.shortTitle));
  const field = "mt-1 block w-full border border-line bg-white px-3 py-2";

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Partner groups</h1>
      <p className="mt-2 text-sm"><Link className="underline" href="/admin/stats">Stats</Link></p>

      <form action={createGroupAction} className="mt-8 border border-line bg-white p-5">
        <h2 className="text-lg font-semibold">New group</h2>
        {error ? <p className="mt-2 text-red-700" role="alert">Enter a name, 1 to 5000 seats and 1 to 10 exams.</p> : null}
        <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_8rem]">
          <label>School or employer<input className={field} maxLength={80} name="name" required /></label>
          <label>Seats<input className={field} defaultValue={10} max={5000} min={1} name="seats" required type="number" /></label>
        </div>
        <fieldset className="mt-4">
          <legend>Exams (up to 10)</legend>
          <div className="mt-2 grid max-h-64 gap-1 overflow-y-auto border border-line p-3 sm:grid-cols-2">
            {exams.map((exam) => (
              <label className="flex gap-2" key={exam.slug}><input name="exam" type="checkbox" value={exam.slug} />{exam.shortTitle}</label>
            ))}
          </div>
        </fieldset>
        <button className={`${btnPrimarySm} mt-4`} type="submit">Create group</button>
      </form>

      <ul className="mt-8 space-y-5">
        {groups.map(({ group, learnerCount }) => (
          <li className="border border-line bg-white p-5" key={group.id}>
            <h2 className="text-lg font-semibold">{group.name}</h2>
            <p className="mt-1 text-sm text-muted">
              {learnerCount} of {group.seats} seats taken. {group.examSlugs.map((slug) => getMockExamConfig(slug)?.shortTitle ?? slug).join(", ")}
            </p>
            <p className="mt-3 break-all">For learners: {absoluteUrl(`/join/${group.code}`)}</p>
            <p className="break-all">
              For the organizer: <Link className="underline" href={`/groups/${group.reportKey}`}>{absoluteUrl(`/groups/${group.reportKey}`)}</Link>
            </p>
            <form action={updateGroupAction} className="mt-4 flex flex-wrap items-center gap-4">
              <input name="id" type="hidden" value={group.id} />
              <label className="flex items-center gap-2">Seats<input className="w-24 border border-line px-2 py-1" defaultValue={group.seats} min={1} name="seats" type="number" /></label>
              <label className="flex items-center gap-2"><input defaultChecked={group.open} name="open" type="checkbox" />New learners can join</label>
              <button className={btnSecondary} type="submit">Save</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}

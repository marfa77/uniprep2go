import "@/test-utils/vitest-mock-live-bank-from-git";
import { beforeEach, expect, it, vi } from "vitest";
import { POST as postJoin } from "@/app/api/groups/join/route";
import { POST as postGrade } from "@/app/api/mock-exams/[slug]/session/grade/route";
import { EXAM_PASS_COOKIE, verifyExamPassSession } from "@/lib/exam-pass-token";
import { snapshotExamSkuAccess } from "@/lib/exam-sku-access";
import { MOCK_ATTEMPT_GRANT_COOKIE, signMockAttemptGrant } from "@/lib/mock-attempt-grant";
import { buildSessionQuestionSet, loadMockSessionBank } from "@/lib/mock-exams/mock-session-server";
import { createGroup, readGroupReport, updateGroup } from "./group-store";

const SLUG = "cfa-level-1-readiness-check";
const jar = vi.hoisted(() => new Map<string, string>());
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (jar.has(name) ? { value: jar.get(name)! } : undefined),
    set: (name: string, value: string) => jar.set(name, value),
    delete: (name: string) => jar.delete(name),
  }),
}));

const post = (body: unknown) => new Request("https://uniprep2go.study/api", { method: "POST", body: JSON.stringify(body) });
const join = (code: string, name: string) => postJoin(post({ code, name }));

beforeEach(() => jar.clear());

it("opens the group's exams and reports a passed test to the organizer", async () => {
  const group = await createGroup({ name: "Test School", examSlugs: [SLUG], seats: 2 });
  expect((await join(group.code.toLowerCase().replace("-", " "), "Maria Gonzalez")).status).toBe(200);
  expect((await snapshotExamSkuAccess(SLUG)).examPassActive).toBe(true);
  expect((await snapshotExamSkuAccess("frm-part-1-readiness-check")).examPassActive).toBe(false);

  const source = (await loadMockSessionBank(SLUG))!;
  const questions = buildSessionQuestionSet(source.questions, source.config, "group-seed", false);
  jar.set(MOCK_ATTEMPT_GRANT_COOKIE, signMockAttemptGrant(SLUG, false)!);
  const graded = await postGrade(
    post({ attemptSeed: "group-seed", free: false, answers: Object.fromEntries(questions.map((q) => [q.id, q.correctOptionId])) }),
    { params: Promise.resolve({ slug: SLUG }) },
  );
  const { certificate } = (await graded.json()) as { certificate: { id: string } };

  const report = (await readGroupReport(group.reportKey))!;
  expect(report.learners).toMatchObject([{ name: "Maria Gonzalez" }]);
  expect(report.results).toMatchObject([
    { learnerId: report.learners[0]!.id, examSlug: SLUG, score: 100, passed: true, certificateId: certificate.id },
  ]);
  expect(await readGroupReport(group.code)).toBeNull();
});

it("keeps to the number of seats and uses one per browser", async () => {
  const group = await createGroup({ name: "Small", examSlugs: [SLUG], seats: 1 });
  expect((await join(group.code, "A")).status).toBe(400);
  expect((await join("ZZZZ-ZZZZ", "Ann Lee")).status).toBe(404);
  expect((await join(group.code, "Ann Lee")).status).toBe(200);
  expect((await join(group.code, "Ann Lee")).status).toBe(200);
  jar.clear();
  expect((await join(group.code, "Bob Ray")).status).toBe(409);
  await updateGroup(group.id, { seats: 2 });
  expect((await join(group.code, "Bob Ray")).status).toBe(200);
  expect((await readGroupReport(group.reportKey))!.learners).toHaveLength(2);
});

it("takes nobody into a closed group and keeps passes the browser already had", async () => {
  const first = await createGroup({ name: "First", examSlugs: [SLUG], seats: 5 });
  const second = await createGroup({ name: "Second", examSlugs: ["frm-part-1-readiness-check"], seats: 5 });
  await join(first.code, "Ann Lee");
  await updateGroup(second.id, { open: false });
  expect((await join(second.code, "Ann Lee")).status).toBe(409);
  await updateGroup(second.id, { open: true });
  await join(second.code, "Ann Lee");
  expect(Object.keys(verifyExamPassSession(jar.get(EXAM_PASS_COOKIE))!.entries)).toHaveLength(2);
});

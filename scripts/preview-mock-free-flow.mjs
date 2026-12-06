#!/usr/bin/env node
/**
 * End-to-end free mock session against a Vercel preview deployment.
 * Usage:
 *   node scripts/preview-mock-free-flow.mjs <preview-origin> <mock-slug>
 *
 * Sends x-uniprep-preview-qa-free: 1 (honored only when VERCEL_ENV=preview).
 */
const origin = process.argv[2]?.replace(/\/$/, "");
const slug = process.argv[3] ?? "belgium-flanders-mo-readiness-check";
if (!origin) {
  console.error("Usage: node scripts/preview-mock-free-flow.mjs <preview-origin> [mock-slug]");
  process.exit(1);
}

const attemptSeed = `preview_qa_${Date.now()}`;
let cookieHeader = "";

function absorbSetCookie(res) {
  const raw = res.headers.get("set-cookie");
  if (!raw) return;
  const pairs = raw.split(/,(?=\s*[^;]+=)/);
  const crumbs = pairs.map((part) => part.split(";")[0]?.trim()).filter(Boolean);
  if (crumbs.length) {
    const merged = new Map(
      cookieHeader
        .split(";")
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => p.split("="))
        .map(([k, ...v]) => [k, v.join("=")]),
    );
    for (const c of crumbs) {
      const eq = c.indexOf("=");
      if (eq > 0) merged.set(c.slice(0, eq), c.slice(eq + 1));
    }
    cookieHeader = [...merged.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
  }
}

function summarize(label, res, body) {
  const shape = { ok: body?.ok, code: body?.code };
  if (Array.isArray(body?.questions)) {
    shape.questionCount = body.questions.length;
    shape.firstQuestionId = body.questions[0]?.id;
    shape.hasCorrectOptionId = JSON.stringify(body.questions).includes("correctOptionId");
  }
  if (body?.report) {
    shape.verdict = body.report.verdict;
    shape.reviewCount = body.report.questionReview?.length;
  }
  if (body?.correctOptionId) {
    shape.revealed = { isCorrect: body.isCorrect, hasExplanation: Boolean(body.explanation) };
  }
  console.log(`\n=== ${label} ===`);
  console.log(`status: ${res.status}`);
  console.log(JSON.stringify(shape, null, 2));
}

async function post(path, payload) {
  const res = await fetch(`${origin}${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-uniprep-preview-qa-free": "1",
      ...(cookieHeader ? { cookie: cookieHeader } : {}),
    },
    body: JSON.stringify(payload),
    redirect: "manual",
  });
  absorbSetCookie(res);
  const body = await res.json().catch(() => ({}));
  return { res, body };
}

(async () => {
  const start = await post("/api/mock-exams/free-start", { mockSlug: slug });
  summarize("POST /api/mock-exams/free-start", start.res, start.body);
  if (!start.res.ok || !start.body.ok) process.exit(1);

  const questions = await post(`/api/mock-exams/${slug}/session/questions`, {
    attemptSeed,
    free: true,
  });
  summarize(`POST /api/mock-exams/${slug}/session/questions`, questions.res, questions.body);
  if (!questions.res.ok || !questions.body.questions?.length) process.exit(1);

  const first = questions.body.questions[0];
  const reveal = await post(`/api/mock-exams/${slug}/session/reveal`, {
    attemptSeed,
    free: true,
    questionId: first.id,
    optionId: first.options[0]?.id,
  });
  summarize(`POST /api/mock-exams/${slug}/session/reveal`, reveal.res, reveal.body);

  const grade = await post(`/api/mock-exams/${slug}/session/grade`, {
    attemptSeed,
    free: true,
    answers: { [first.id]: first.options[0]?.id },
    elapsedSeconds: 42,
    startedAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  });
  summarize(`POST /api/mock-exams/${slug}/session/grade`, grade.res, grade.body);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
"use client";

import { type FormEvent, useMemo, useState } from "react";
import type { TeamIndustryExam } from "@/lib/teams/industries";
import { btnPrimary, cx } from "@/lib/ui-button-classes";

type TeamQuoteFormProps = {
  examOptions: TeamIndustryExam[];
  preselectedExam?: string | null;
};

function statusMessage(status: "idle" | "loading" | "done" | "error" | "invalid"): string {
  if (status === "done") return "Thanks — we received your request and will reply by email.";
  if (status === "invalid") return "Check the required fields and your work email.";
  if (status === "error") return "Something went wrong. Please try again.";
  if (status === "loading") return "Sending…";
  return "";
}

export function TeamQuoteForm({ examOptions, preselectedExam }: TeamQuoteFormProps) {
  const initialExams = useMemo(() => {
    if (preselectedExam && examOptions.some((row) => row.examSlug === preselectedExam)) {
      return [preselectedExam];
    }
    return [];
  }, [examOptions, preselectedExam]);

  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [seats, setSeats] = useState("");
  const [message, setMessage] = useState("");
  const [selectedExams, setSelectedExams] = useState<string[]>(initialExams);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error" | "invalid">("idle");
  const liveMessage = statusMessage(status);

  function toggleExam(slug: string) {
    setSelectedExams((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
    if (status === "invalid" || status === "error") setStatus("idle");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const seatsN = Number.parseInt(seats, 10);
    if (
      !company.trim() ||
      !email.trim().includes("@") ||
      !country.trim() ||
      !Number.isFinite(seatsN) ||
      seatsN < 1 ||
      selectedExams.length === 0
    ) {
      setStatus("invalid");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/teams/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: company.trim(),
          email: email.trim(),
          country: country.trim(),
          seats: seatsN,
          examSlugs: selectedExams,
          message: message.trim(),
          preselectedExam: preselectedExam ?? undefined,
          referrerPath: "/teams",
          referrer: typeof document !== "undefined" ? document.referrer : undefined,
        }),
      });

      if (!response.ok) {
        setStatus(response.status === 400 ? "invalid" : "error");
        return;
      }

      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="mt-6 space-y-5" id="team-quote" onSubmit={onSubmit}>
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label>
          Company website
          <input autoComplete="off" name="companyWebsite" tabIndex={-1} type="text" />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-ink">Company name</span>
        <input
          autoComplete="organization"
          className="min-h-12 rounded-lg border border-line bg-[#fffaf0] px-4 text-base focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          disabled={status === "loading" || status === "done"}
          name="company"
          onChange={(e) => setCompany(e.target.value)}
          required
          value={company}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-ink">Work email</span>
        <input
          autoComplete="email"
          className="min-h-12 rounded-lg border border-line bg-[#fffaf0] px-4 text-base focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          data-clarity-mask="true"
          disabled={status === "loading" || status === "done"}
          inputMode="email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          required
          type="email"
          value={email}
        />
      </label>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-ink">Exam(s) your team needs</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {examOptions.map((exam) => (
            <label
              className="flex cursor-pointer items-start gap-2 rounded-xl border border-line bg-[#fffaf0]/80 px-3 py-2.5 text-sm leading-snug"
              key={exam.examSlug}
            >
              <input
                checked={selectedExams.includes(exam.examSlug)}
                className="mt-0.5"
                disabled={status === "loading" || status === "done"}
                onChange={() => toggleExam(exam.examSlug)}
                type="checkbox"
              />
              <span>{exam.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink">Number of seats</span>
          <input
            className="min-h-12 rounded-lg border border-line bg-[#fffaf0] px-4 text-base focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            disabled={status === "loading" || status === "done"}
            inputMode="numeric"
            min={1}
            name="seats"
            onChange={(e) => setSeats(e.target.value)}
            required
            type="number"
            value={seats}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink">Country</span>
          <input
            autoComplete="country-name"
            className="min-h-12 rounded-lg border border-line bg-[#fffaf0] px-4 text-base focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            disabled={status === "loading" || status === "done"}
            name="country"
            onChange={(e) => setCountry(e.target.value)}
            placeholder="United States"
            required
            value={country}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-ink">Message (optional)</span>
        <textarea
          className="min-h-[120px] rounded-lg border border-line bg-[#fffaf0] px-4 py-3 text-base focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          disabled={status === "loading" || status === "done"}
          name="message"
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hiring cohort, target exam dates, or mix of exams per role…"
          value={message}
        />
      </label>

      <p className="text-sm text-muted">Volume pricing on request. We reply by email — no instant checkout for team seats.</p>

      <button className={btnPrimary} disabled={status === "loading" || status === "done"} type="submit">
        {status === "done" ? "Request sent" : status === "loading" ? "Sending…" : "Request a team quote"}
      </button>

      <p
        aria-live="polite"
        className={cx(
          "text-sm",
          status === "error" || status === "invalid" ? "text-[#7a2e2e]" : "text-[#2f5d3a]",
          status === "idle" ? "sr-only" : "",
        )}
        role="status"
      >
        {liveMessage || "\u00a0"}
      </p>
    </form>
  );
}
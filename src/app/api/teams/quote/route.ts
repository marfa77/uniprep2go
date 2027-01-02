import { NextResponse } from "next/server";
import { createFunnelEvent } from "@/lib/analytics";
import { shouldRecordFunnelEvent } from "@/lib/funnel-filter";
import { recordFunnelEvent } from "@/lib/funnel-store";
import {
  buildTeamQuoteCatalogSuggestions,
  firstCatalogSlugInExamsText,
} from "@/lib/teams/catalog-autocomplete";
import { resolveTeamQuoteExamSlug } from "@/lib/teams/industries";
import { appendTeamQuoteLead } from "@/lib/teams/team-quote-store";
import { notifyTeamQuote } from "@/lib/telegram-notify";
import { isBotUserAgent } from "@/lib/traffic-bot";
import { normalizeWaitlistEmail } from "@/lib/waitlist-email";

function trimField(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function parseSeats(value: unknown): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number.parseInt(value, 10) : NaN;
  if (!Number.isFinite(n) || n < 1 || n > 50_000) return null;
  return Math.floor(n);
}

function firstForwardedIp(value: string | null) {
  return value?.split(",")[0]?.trim() || undefined;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Record<string, unknown>;

    const honeypot = trimField(payload.companyWebsite, 200);
    if (honeypot.length > 0) {
      return new Response(null, { status: 204 });
    }

    const userAgent = request.headers.get("user-agent");
    if (payload.webdriver === true || isBotUserAgent(userAgent)) {
      return new Response(null, { status: 204 });
    }

    const company = trimField(payload.company, 160);
    const email = normalizeWaitlistEmail(payload.email);
    const country = trimField(payload.country, 80);
    const message = trimField(payload.message, 4_000);
    const exams = trimField(payload.exams, 2_000);
    const seats = parseSeats(payload.seats);
    const preselected = resolveTeamQuoteExamSlug(trimField(payload.preselectedExam, 120));

    if (!company || !email || !seats) {
      return NextResponse.json({ error: "Complete all required fields." }, { status: 400 });
    }

    const catalog = buildTeamQuoteCatalogSuggestions();
    const attributedSlug =
      preselected ?? firstCatalogSlugInExamsText(exams, catalog) ?? "teams";

    const submittedAt = new Date().toISOString();
    const id = `tql_${crypto.randomUUID()}`;
    const lead = {
      id,
      submittedAt,
      company,
      email,
      exams,
      seats,
      country,
      message,
      preselectedExam: preselected ?? undefined,
      referrerPath: trimField(payload.referrerPath, 200) || "/teams",
      geoCountry: request.headers.get("x-vercel-ip-country") ?? undefined,
    };

    await appendTeamQuoteLead(lead);

    try {
      const sent = await notifyTeamQuote(lead);
      if (!sent) {
        console.warn("[telegram_notify] team quote alert not sent", { id });
      }
    } catch (error) {
      console.error("[telegram_notify] team quote alert failed", error);
    }

    const event = createFunnelEvent({
      name: "team_quote_request",
      deckSlug: attributedSlug,
      source: exams ? `teams:quote:${exams.slice(0, 120)}` : "teams:quote",
      path: lead.referrerPath,
      acceptLanguage: request.headers.get("accept-language") ?? undefined,
      country: lead.geoCountry,
      region: request.headers.get("x-vercel-ip-country-region") ?? undefined,
      city: request.headers.get("x-vercel-ip-city") ?? undefined,
      clientIp:
        firstForwardedIp(request.headers.get("x-forwarded-for")) ??
        request.headers.get("x-real-ip") ??
        undefined,
      userAgent: request.headers.get("user-agent") ?? undefined,
      referrer: typeof payload.referrer === "string" ? payload.referrer.slice(0, 500) : undefined,
    });

    if (shouldRecordFunnelEvent(event, request)) {
      await recordFunnelEvent(event);
    }

    return NextResponse.json({ ok: true, leadId: id });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 },
    );
  }
}
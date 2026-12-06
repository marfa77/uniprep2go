import { authorizeEventsExport } from "@/lib/admin-events-export-auth";
import { aggregateCampaignFunnels, queryFunnelEventLog } from "@/lib/funnel-event-log";

export const dynamic = "force-dynamic";

function csvEscape(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

function eventsToCsv(events: Awaited<ReturnType<typeof queryFunnelEventLog>>) {
  const headers = [
    "eventId",
    "occurredAt",
    "name",
    "deckSlug",
    "visitorId",
    "utmSource",
    "utmMedium",
    "utmCampaign",
    "utmTerm",
    "utmContent",
    "gclid",
    "source",
    "path",
    "stripeSessionId",
    "purchaseAmountCents",
    "purchaseCurrency",
    "productKind",
  ];
  const lines = [headers.join(",")];
  for (const event of events) {
    lines.push(
      headers
        .map((key) => csvEscape(String((event as Record<string, unknown>)[key] ?? "")))
        .join(","),
    );
  }
  return `${lines.join("\n")}\n`;
}

export async function GET(request: Request) {
  if (!(await authorizeEventsExport(request))) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const from = url.searchParams.get("from") ?? undefined;
  const to = url.searchParams.get("to") ?? undefined;
  const event = url.searchParams.get("event") ?? undefined;
  const utmCampaign = url.searchParams.get("utm_campaign") ?? undefined;
  const utmSource = url.searchParams.get("utm_source") ?? undefined;
  const deckSlug = url.searchParams.get("deckSlug") ?? undefined;
  const format = url.searchParams.get("format") ?? "json";
  const includeFunnel = url.searchParams.get("funnel") === "1";

  const events = await queryFunnelEventLog({
    from,
    to,
    event,
    utmCampaign,
    utmSource,
    deckSlug,
  });

  if (format === "csv") {
    return new Response(eventsToCsv(events), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  const payload = includeFunnel
    ? {
        events,
        campaignFunnel: aggregateCampaignFunnels(events),
        count: events.length,
      }
    : { events, count: events.length };

  return Response.json(payload, {
    headers: { "Cache-Control": "no-store" },
  });
}
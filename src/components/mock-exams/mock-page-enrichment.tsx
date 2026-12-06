import {
  resolveFreeQuestionCount,
  freeAccessClause,
  freeDiagnosticMinutes,
  hasShortFreeDiagnostic,
} from "@/lib/mock-exams/free-diagnostic";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  getExamFamilyForMock,
  getFamilyHubLinkForMock,
  getRelatedForMock,
} from "@/lib/exam-families";
import { getMocksByVertical } from "@/lib/mock-exams/hub-clusters";
import { shouldIndexMockExam } from "@/lib/seo";
import { getMockOfficialResources, type MockOfficialResources } from "@/lib/mock-exams/official-resources";
import { getVerticalDefinition } from "@/lib/mock-exams/taxonomy";
import type { MockExamConfig } from "@/lib/mock-exams/types";

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={`font-medium text-[#1f3a5f] underline-offset-4 hover:underline ${className}`.trim()}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

/** Breadcrumb + path context for internal linking / crawl depth. */
export function MockExamBreadcrumb({
  config,
  verticalLabelOverride,
}: {
  config: MockExamConfig;
  verticalLabelOverride?: string;
}) {
  const vertical = getVerticalDefinition(config.verticalId);
  const verticalLabel = verticalLabelOverride ?? vertical?.label;
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#5f5749]">
      <Link className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline" href="/mock-exams">
        Free mocks
      </Link>
      <span aria-hidden className="mx-2">
        /
      </span>
      {verticalLabel ? (
        <>
          <Link
            className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
            href={`/mock-exams/v/${config.verticalId}`}
          >
            {verticalLabel}
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
        </>
      ) : null}
      <span className="text-[#18140f]">{config.shortTitle}</span>
    </nav>
  );
}

/** Compact fact strip — unique numbers per exam, not a shared marketing blurb. */
export function MockExamSnapshot({ config }: { config: MockExamConfig }) {
  const waitlist = config.status === "coming_soon";
  const shortFree = !waitlist && hasShortFreeDiagnostic(config);
  const items = [
    {
      label: waitlist ? "Planned questions" : "Questions",
      value: shortFree
        ? `${resolveFreeQuestionCount(config)} free · ${config.questionCount} full`
        : String(config.questionCount),
    },
    {
      label: "Time",
      value: shortFree
        ? `${freeDiagnosticMinutes(config)} min free · ${config.durationMinutes} min full`
        : `${config.durationMinutes} min`,
    },
    { label: "UniPrep2Go readiness target", value: `${config.passRule.passPercent}%` },
    { label: "Domains", value: String(config.topics.length) },
    { label: "Exam body", value: config.examBody },
    {
      label: "Status",
      value: waitlist ? "Coming soon" : config.status === "live" ? `Live · ${freeAccessClause(config)}` : "Preview",
    },
  ];

  return (
    <section className="mt-8" aria-label="What this session is">
      <h2 className="text-xl text-ink">What this session is</h2>
      <dl className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-3">
        {items.map((item) => (
          <div className="bg-white px-4 py-4" key={item.label}>
            <dt className="text-xs uppercase tracking-[0.14em] text-muted">{item.label}</dt>
            <dd className="mt-2 text-base text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Certifier + official outbound links — primary anti-thin-content signal. */
export function MockOfficialResourcesPanel({
  config,
  resources,
}: {
  config: MockExamConfig;
  resources?: MockOfficialResources;
}) {
  const resolved = resources ?? getMockOfficialResources(config);

  return (
    <aside
      aria-label="Official certification resources"
      className="mt-6 border-l-2 border-[#1f3a5f] bg-[#fffaf0]/90 py-4 pl-5 pr-4"
      id="official-resources"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1f3a5f]">
        Who certifies this exam
      </p>
      <p className="mt-2 text-base font-semibold text-[#18140f]">{resolved.certifier}</p>
      <p className="mt-2 text-sm leading-6 text-[#4f493e]">{resolved.trustLine}</p>
      {resolved.sources.length > 0 ? (
        <ul className="mt-3 space-y-1.5 text-sm">
          {resolved.sources.map((source) => (
            <li key={source.url}>
              <ExternalLink href={source.url}>
                {source.label}
                <span className="ml-1 text-[#7a6e5a]" aria-hidden>
                  ↗
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 text-xs leading-5 text-[#7a6e5a]">
        UniPrep2Go is independent prep — not affiliated with or endorsed by {resolved.certifier}.
      </p>
    </aside>
  );
}

export function MockRelatedExamsSection({ config }: { config: MockExamConfig }) {
  const family = getExamFamilyForMock(config.slug);
  const familyLinks = getRelatedForMock(config.slug);
  const verticalFallback =
    familyLinks.length < 4
      ? getMocksByVertical(config.verticalId)
          .filter((mock) => mock.slug !== config.slug && shouldIndexMockExam(mock.slug))
          .slice(0, 6)
          .map((mock) => ({
            href: `/mock-exams/${mock.slug}`,
            anchor: mock.shortTitle,
          }))
      : [];

  const seen = new Set(familyLinks.map((link) => link.href));
  for (const link of verticalFallback) {
    if (familyLinks.length >= 6) {
      break;
    }
    if (!seen.has(link.href)) {
      seen.add(link.href);
      familyLinks.push(link);
    }
  }

  if (familyLinks.length < 3) {
    return null;
  }

  const hubLink = getFamilyHubLinkForMock(config.slug);
  const vertical = getVerticalDefinition(config.verticalId);

  return (
    <section className="mt-12" id="related-exams">
      <h2 className="text-2xl font-semibold tracking-tight">
        Related exams in this path
        {family ? (
          <span className="mt-1 block text-base font-normal text-[#5f5749]">{family.label}</span>
        ) : vertical ? (
          <span className="mt-1 block text-base font-normal text-[#5f5749]">{vertical.label}</span>
        ) : null}
      </h2>
      <ul className="mt-5 divide-y divide-[#18140f]/10 border-y border-[#18140f]/10">
        {familyLinks.map((link) => (
          <li key={link.href}>
            <Link
              className="block py-3 transition hover:bg-[#fffaf0]/60"
              href={link.href}
            >
              <span className="font-medium text-[#18140f]">{link.anchor}</span>
              {link.relation ? (
                <span className="mt-1 block text-sm text-[#5f5749]">{link.relation}</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
      {hubLink ? (
        <p className="mt-4 text-sm">
          <Link
            className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
            href={hubLink.href}
          >
            {hubLink.anchor}
          </Link>
        </p>
      ) : vertical ? (
        <p className="mt-4 text-sm">
          <Link
            className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
            href={`/mock-exams/v/${config.verticalId}`}
          >
            Browse all {vertical.label} mocks →
          </Link>
        </p>
      ) : null}
    </section>
  );
}

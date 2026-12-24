import { isDroppedDeckSlug } from "@/lib/dropped-decks";
import Link from "next/link";
import { getCatalogDeckBySlug, getDeckBySlug } from "@/lib/decks";
import { mockReadinessTargetLabel } from "@/lib/mock-exams/mock-labels";
import { getMockOfficialResources } from "@/lib/mock-exams/official-resources";
import { resolveCivicOfficialResources } from "@/lib/mock-exams/civic-official-resources-locale";
import { buildMockExamFaqs, buildMockSeoPageCopy } from "@/lib/mock-exams/seo";
import {
  civicDisplayExamBody,
  civicDisplayTopicLabel,
} from "@/lib/mock-exams/civic-mock-display-labels";
import type { CivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { buildCivicMockExamFaqs } from "@/lib/mock-exams/civic-mock-faq";
import { getLocalizedCitizenshipExplainer } from "@/lib/mock-exams/citizenship-explainer-locale-data";
import { civicMockPageUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { civicVerifyContactCertifier } from "@/lib/mock-exams/civic-mock-chrome-aria";
import { mockFunnelNoticeForLinkedDeck } from "@/lib/mock-exams/pricing";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import type { CivicAboutBlockLabels } from "@/lib/mock-exams/civic-mock-about-block-labels";
import type { CivicAboutSeoOverrides } from "@/lib/mock-exams/civic-mock-about-copy-overrides";
import { civicLocalizedDeckTitle } from "@/lib/mock-exams/civic-related-link-labels";
import { civicMockAccessRuleOneAttempt } from "@/lib/mock-exams/civic-mock-access-faq-locale";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { SimpleMarkdownBlock, renderInlineMarkdown } from "@/lib/simple-markdown";

type MockSeoSectionsProps = {
  config: MockExamConfig;
  /** @deprecated Use MockExamAboutSection + MockExamFaqSection */
  variant?: "full";
};

/** Always-visible exam context for SEO / AEO — not buried in a collapsible. */
export function MockExamWhatIsSection({
  config,
  aboutLabels,
  seoOverrides,
}: {
  config: MockExamConfig;
  aboutLabels?: CivicAboutBlockLabels;
  seoOverrides?: CivicAboutSeoOverrides;
}) {
  const copy = buildMockSeoPageCopy(config);
  const civicLocale = civicMockPageUiLocale(config.slug);
  const official = civicLocale
    ? resolveCivicOfficialResources(config, civicLocale)
    : getMockOfficialResources(config);
  const whatIsHeading = seoOverrides?.whatIsHeading ?? copy.whatIsHeading;
  const whatIsExam = civicLocale
    ? seoOverrides?.whatIsExam
    : seoOverrides?.whatIsExam ?? copy.whatIsExam;
  const officialFormat = civicLocale
    ? seoOverrides?.officialFormat
    : seoOverrides?.officialFormat ?? copy.officialFormat;
  const administeredBy = civicLocale
    ? seoOverrides?.administeredBy
    : seoOverrides?.administeredBy ?? copy.administeredBy;

  return (
    <section className="mt-10" id="what-is-exam">
      <h2 className="text-2xl font-semibold tracking-tight">{whatIsHeading}</h2>
      <div className="mt-4 space-y-4 text-base leading-8 text-[#4f493e]">
        <p>{whatIsExam}</p>
        {administeredBy ? (
          <p>
            <span className="font-medium text-[#18140f]">
              {aboutLabels?.labelAdministeredBy ?? "Administered by:"}
            </span>{" "}
            {administeredBy}
            {official.verifyAtUrl ? (
              <>
                {" "}
                (
                <a
                  className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                  href={official.verifyAtUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {aboutLabels?.labelOfficialSite ?? "official site ↗"}
                </a>
                )
              </>
            ) : null}
          </p>
        ) : null}
        {officialFormat ? (
          <p>
            <span className="font-medium text-[#18140f]">
              {aboutLabels?.labelOfficialFormat ?? "Official format:"}
            </span>{" "}
            {officialFormat}
          </p>
        ) : null}
        {official.sources.length > 1 ? (
          <p>
            <span className="font-medium text-[#18140f]">
              {aboutLabels?.labelOfficialResources ?? "Official resources:"}
            </span>{" "}
            {official.sources.map((source, index) => (
              <span key={source.url}>
                {index > 0 ? " · " : null}
                <a
                  className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                  href={source.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {source.label}
                </a>
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function MockExamWhoForSection({
  config,
  aboutLabels,
  seoOverrides,
}: {
  config: MockExamConfig;
  aboutLabels?: CivicAboutBlockLabels;
  seoOverrides?: CivicAboutSeoOverrides;
}) {
  const copy = buildMockSeoPageCopy(config);
  const whoFor = seoOverrides?.whoFor ?? copy.whoFor;
  return (
    <section className="mt-10" id="who-for">
      <h2 className="text-2xl font-semibold tracking-tight">
        {aboutLabels?.headingWhoFor ?? "Who this exam is for"}
      </h2>
      <p className="mt-4 text-base leading-8 text-[#4f493e]">{whoFor}</p>
    </section>
  );
}

export function MockExamHowToPrepareSection({
  config,
  aboutLabels,
  seoOverrides,
}: {
  config: MockExamConfig;
  aboutLabels?: CivicAboutBlockLabels;
  seoOverrides?: CivicAboutSeoOverrides;
}) {
  const copy = buildMockSeoPageCopy(config);
  const civicLocale = civicMockPageUiLocale(config.slug);
  const official = civicLocale
    ? resolveCivicOfficialResources(config, civicLocale)
    : getMockOfficialResources(config);
  const howToPrepareRaw = civicLocale
    ? seoOverrides?.howToPrepare
    : seoOverrides?.howToPrepare ?? copy.howToPrepare;
  const howToPrepare = howToPrepareRaw?.trim() ?? "";
  if (civicLocale && !howToPrepare) {
    return null;
  }
  if (!howToPrepare) {
    return null;
  }
  const verifyCertifierRaw = seoOverrides?.verifyCertifier ?? official.certifier;
  const verifyCertifier = civicLocale
    ? civicVerifyContactCertifier(civicLocale, verifyCertifierRaw)
    : civicDisplayExamBody(config.slug, verifyCertifierRaw);
  return (
    <section className="mt-10" id="how-to-prepare">
      <h2 className="text-2xl font-semibold tracking-tight">
        {aboutLabels?.headingHowToPrepare ?? "How to prepare"}
      </h2>
      <p className="mt-4 text-base leading-8 text-[#4f493e]">{renderInlineMarkdown(howToPrepare)}</p>
      {official.verifyAtUrl ? (
        <p className="mt-3 text-sm leading-7 text-[#5f5749]">
          {aboutLabels?.howToPrepareVerifyLead(verifyCertifier) ??
            `Confirm current fees, eligibility, and scheduling with ${verifyCertifier} before you book the real exam.`}
        </p>
      ) : null}
    </section>
  );
}

export function MockExamTopicOutlineSection({
  config,
  enrichment,
}: {
  config: MockExamConfig;
  enrichment?: CivicPageEnrichmentCopy;
}) {
  const copy = buildMockSeoPageCopy(config);
  const civicLocale = civicMockPageUiLocale(config.slug);
  const localizedBlurbs =
    civicLocale != null
      ? getLocalizedCitizenshipExplainer(config.slug, civicLocale)?.topicBlurbs
      : undefined;
  const blurbs: Array<{ id: string; label: string; blurb: string }> = copy.topicBlurbs ?? [];
  const topicSummary =
    enrichment != null
      ? config.topics
          .map((topic) => civicDisplayTopicLabel(config.slug, topic.id, topic.label))
          .join(" · ")
      : copy.topicSummary;

  return (
    <section className="mt-10" id="topic-outline">
      <h2 className="text-2xl font-semibold tracking-tight">
        {enrichment?.topicOutlineHeading ?? "Topic outline"}
      </h2>
      <p className="mt-4 text-base leading-8 text-[#4f493e]">
        {enrichment?.topicOutlineLead(config.shortTitle, topicSummary) ??
          `Core domains candidates usually study for ${config.shortTitle}: ${topicSummary}.`}
      </p>
      <ul className="mt-5 space-y-4">
        {config.topics.map((topic) => {
          const label = civicDisplayTopicLabel(config.slug, topic.id, topic.label);
          const blurb =
            localizedBlurbs?.find((item) => item.id === topic.id)?.blurb ??
            blurbs.find((item) => item.id === topic.id)?.blurb ??
            (localizedBlurbs == null ? enrichment?.topicBlurbTemplate(label) : undefined);
          return (
            <li key={topic.id} className="border-l-2 border-[#1f3a5f]/25 pl-4">
              <p className="font-semibold text-[#18140f]">{label}</p>
              {blurb ? <p className="mt-1 text-sm leading-7 text-[#4f493e]">{blurb}</p> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function MockExamAboutSection({
  config,
  aboutLabels,
  chromeLocale,
  seoOverrides,
}: {
  config: MockExamConfig;
  aboutLabels?: CivicAboutBlockLabels;
  chromeLocale?: MockRunnerUiLocale;
  seoOverrides?: CivicAboutSeoOverrides;
}) {
  const copy = buildMockSeoPageCopy(config);
  const availableDeck = getCatalogDeckBySlug(config.linkedDeckSlug);
  const linkedDeck = availableDeck ?? getDeckBySlug(config.linkedDeckSlug);
  const waitlist = copy.isWaitlist;
  const deckBuyable = linkedDeck?.status === "available" && Boolean(linkedDeck.checkoutUrl);
  const deckShort = linkedDeck?.shortName ?? "linked";
  const deckDisplayName =
    aboutLabels && chromeLocale && chromeLocale !== "en"
      ? civicLocalizedDeckTitle(chromeLocale, config.linkedDeckSlug, deckShort)
      : deckShort;
  const audience = seoOverrides?.audience ?? copy.audience;
  const passPercent = config.passRule.passPercent;

  const introText =
    chromeLocale && chromeLocale !== "en"
      ? seoOverrides?.mockAboutIntro
      : seoOverrides?.mockAboutIntro ?? copy.intro;

  return (
    <div className="space-y-4 text-sm leading-7 text-[#4f493e]">
      {introText ? (
        <SimpleMarkdownBlock className="text-sm leading-7 text-[#4f493e]" text={introText} />
      ) : null}
      <p>
        <span className="font-medium text-[#18140f]">{aboutLabels?.labelBuiltFor ?? "Built for:"}</span>{" "}
        {audience}
      </p>
      <p>
        <span className="font-medium text-[#18140f]">
          {waitlist
            ? (aboutLabels?.labelPlannedTopicsOnTest ?? "Planned topics on this practice test:")
            : (aboutLabels?.labelTopicsOnTest ?? "Topics on this practice test:")}
        </span>{" "}
        {aboutLabels
          ? config.topics
              .map((topic) => civicDisplayTopicLabel(config.slug, topic.id, topic.label))
              .join(", ")
          : copy.topicSummary}
        .
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        <li className="rounded-2xl bg-[#18140f]/5 px-4 py-3">
          {waitlist ? "Planned: " : ""}
          {aboutLabels
            ? aboutLabels.statTimedMcq(config.questionCount)
            : `${config.questionCount} timed multiple-choice questions`}
        </li>
        <li className="rounded-2xl bg-[#18140f]/5 px-4 py-3">
          {aboutLabels
            ? aboutLabels.statPacingMinutes(config.durationMinutes)
            : `${config.durationMinutes}-minute pacing target`}
        </li>
        <li className="rounded-2xl bg-[#18140f]/5 px-4 py-3">
          {aboutLabels
            ? aboutLabels.statReadinessTarget(passPercent)
            : `${mockReadinessTargetLabel(passPercent)} with topic breakdown`}
        </li>
        <li className="rounded-2xl bg-[#18140f]/5 px-4 py-3">
          {waitlist
            ? (aboutLabels?.statNotifyWhenLaunch ?? "Notify when the bank launches")
            : (aboutLabels?.statFullAnswerReview ?? "Full answer review after you submit")}
        </li>
      </ul>
      {!waitlist ? (
        <p className="text-[#5f5749]">
          {aboutLabels && chromeLocale && chromeLocale !== "en"
            ? `${civicMockAccessRuleOneAttempt(config, chromeLocale)} ${
                linkedDeck?.status === "available" && linkedDeck.checkoutUrl
                  ? aboutLabels.deckDownloadNote
                  : ""
              }`.trim()
            : mockFunnelNoticeForLinkedDeck(linkedDeck, config)}
        </p>
      ) : null}
      {isDroppedDeckSlug(config.linkedDeckSlug) ? null : (
        <Link
          className="inline-flex font-semibold text-[#1f3a5f] underline-offset-4 hover:underline"
          href={`/decks/${config.linkedDeckSlug}`}
        >
          {waitlist || !deckBuyable
            ? (aboutLabels?.deckWaitlistLink(deckDisplayName) ??
              `Join the ${deckDisplayName} Anki waitlist`)
            : (aboutLabels?.deckIncludedLink(deckDisplayName) ??
              `Exam Pass includes the ${deckDisplayName} Anki deck — see product page`)}
        </Link>
      )}
    </div>
  );
}

/** Visible about block with H2 (not a details/summary). */
export function MockExamAboutVisibleSection({
  config,
  aboutLabels,
  chromeLocale,
  seoOverrides,
}: {
  config: MockExamConfig;
  aboutLabels?: CivicAboutBlockLabels;
  chromeLocale?: MockRunnerUiLocale;
  seoOverrides?: CivicAboutSeoOverrides;
}) {
  const copy = buildMockSeoPageCopy(config);
  const practiceLabel = seoOverrides?.practiceTestLabel ?? copy.practiceTestLabel;

  return (
    <section className="mt-10" id="mock-about">
      <h2 className="text-2xl font-semibold tracking-tight">
        {copy.isWaitlist
          ? (aboutLabels?.headingAboutPlannedPractice(practiceLabel) ??
            `About the planned free ${practiceLabel}`)
          : (aboutLabels?.headingAboutFreePractice(practiceLabel) ??
            `About this free ${practiceLabel}`)}
      </h2>
      <div className="mt-4">
        <MockExamAboutSection
          aboutLabels={aboutLabels}
          chromeLocale={chromeLocale}
          config={config}
          seoOverrides={seoOverrides}
        />
      </div>
    </section>
  );
}

export function MockExamFaqSection({
  config,
  skip = 0,
}: {
  config: MockExamConfig;
  skip?: number;
}) {
  const civicLocale = civicMockPageUiLocale(config.slug);
  const faqs = (
    civicLocale ? buildCivicMockExamFaqs(config, civicLocale) : buildMockExamFaqs(config)
  ).slice(skip);

  return (
    <dl className="space-y-5">
      {faqs.map((faq) => (
        <div key={faq.question}>
          <dt className="font-semibold text-[#18140f]">{faq.question}</dt>
          <dd className="mt-2 text-sm leading-7 text-[#4f493e]">{renderInlineMarkdown(faq.answer)}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Top FAQs as visible headings for AEO snippet readiness — remainder stay in collapsible FAQ. */
export function MockExamFeaturedFaqSection({
  config,
  limit = 4,
  featuredFaqHeading,
}: {
  config: MockExamConfig;
  limit?: number;
  featuredFaqHeading?: string;
}) {
  const copy = buildMockSeoPageCopy(config);
  const civicLocale = civicMockPageUiLocale(config.slug);
  const faqs = (
    civicLocale ? buildCivicMockExamFaqs(config, civicLocale) : buildMockExamFaqs(config)
  ).slice(0, limit);

  return (
    <section className="mt-10" id="mock-faq-featured">
      <h2 className="text-2xl font-semibold tracking-tight">
        {featuredFaqHeading ?? `${copy.practiceTestLabel} — quick answers`}
      </h2>
      <div className="mt-6 space-y-6">
        {faqs.map((faq) => (
          <article key={faq.question}>
            <h3 className="text-lg font-semibold text-[#18140f]">{faq.question}</h3>
            <p className="mt-2 text-sm leading-7 text-[#4f493e]">{renderInlineMarkdown(faq.answer)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** @deprecated Prefer MockExamAboutSection + MockExamFaqSection in collapsible blocks. */
export function MockSeoSections({ config }: MockSeoSectionsProps) {
  const copy = buildMockSeoPageCopy(config);

  return (
    <>
      <section className="mt-8 rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight">{copy.headline}</h2>
        <MockExamAboutSection config={config} />
      </section>
      <section id="mock-faq" className="mt-10 rounded-3xl border border-[#18140f]/10 bg-[#fffaf0]/70 p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight">{copy.practiceTestLabel} FAQ</h2>
        <div className="mt-6">
          <MockExamFaqSection config={config} />
        </div>
      </section>
    </>
  );
}

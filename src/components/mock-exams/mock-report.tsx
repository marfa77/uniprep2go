import type { MockExamConfig, MockReport } from "@/lib/mock-exams/types";
import type { MockSessionMode } from "@/lib/mock-exams/session-mode";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import { MockReportHandoff, type LinkedDeckCheckout } from "./mock-report-handoff";
import { MockQuestionReviewSection } from "./mock-question-review-section";
import { MockCompanionDecksPanel, type MockCompanionCheckout } from "./mock-companion-decks-panel";
import { diagnosticSampleNote, diagnosticTopicLabel } from "@/lib/mock-exams/result-upsell";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";

function verdictStyles(verdict: MockReport["verdict"]) {
  switch (verdict) {
    case "PASS":
    case "READINESS PASS":
      return "border-[#1f3a5f]/25 bg-[#1f3a5f]/5 text-[#1f3a5f]";
    case "BORDERLINE RISK":
      return "border-[#8a6a1f]/25 bg-[#fff4d6] text-[#6b5418]";
    default:
      return "border-[#7a2e2e]/20 bg-[#fff0f0] text-[#7a2e2e]";
  }
}

function topicStatusLabel(
  status: MockReport["topicResults"][number]["status"],
  copy: ReturnType<typeof getMockResultCopy>,
) {
  switch (status) {
    case "strong":
      return copy.topicStatusStrong;
    case "on_track":
      return copy.topicStatusOnTrack;
    case "weak":
      return copy.topicStatusWeak;
    case "critical":
      return copy.topicStatusCritical;
  }
}

type MockReportPanelProps = {
  config: MockExamConfig;
  /** Free 25-question run: soft verdict and per-topic labels that respect tiny samples. */
  isFreeDiagnostic?: boolean;
  /** Full Mock Pass session length (config is the 25-question session on a free run). */
  fullQuestionCount?: number;
  /** Price shown on the "Fix …" checkout; fullPriceLabel is struck through when an offer applies. */
  checkoutPrice?: { priceLabel: string; fullPriceLabel?: string };
  linkedCheckout: LinkedDeckCheckout | null;
  linkedDeckShortName?: string;
  companionCheckouts?: MockCompanionCheckout[];
  report: MockReport;
  sessionMode?: MockSessionMode;
  onRetake?: () => void;
  uiLocale?: MockRunnerUiLocale;
  paywallEnabled?: boolean;
  examPassUnlocked?: boolean;
  sessionWasFree?: boolean;
  activePostmockOffer?: ActivePostmockOffer | null;
  attemptSeed?: string;
  mockPassCheckoutUrl?: string | null;
};

export function MockReportPanel({
  config,
  isFreeDiagnostic = false,
  fullQuestionCount = config.questionCount,
  checkoutPrice,
  linkedCheckout,
  linkedDeckShortName,
  companionCheckouts = [],
  report,
  sessionMode = "exam",
  onRetake,
  uiLocale = "en",
  paywallEnabled = false,
  examPassUnlocked = false,
  sessionWasFree = false,
  activePostmockOffer = null,
  attemptSeed,
  mockPassCheckoutUrl = null,
}: MockReportPanelProps) {
  const copy = getMockResultCopy(uiLocale);
  const deckShortName =
    linkedDeckShortName ?? config.linkedDeckSlug.replace(/-anki-deck$/, "").replace(/-/g, " ");
  const shouldRecommendDeck =
    report.verdict === "NO PASS" || report.verdict === "BORDERLINE RISK";
  const showExamPacing = sessionMode === "exam";
  const weakTopicLabels = report.repairPlan.map((item) => item.topicLabel);
  const repairPlanSection = (
    <section
      className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-6 sm:p-8"
      id="repair"
    >
      <h3 className="text-2xl font-semibold tracking-tight">{copy.repairPlanHeading}</h3>
      <ol className="mt-5 space-y-4">
        {report.repairPlan.map((item, index) => (
          <li key={item.topicId} className="rounded-2xl border border-[#18140f]/10 bg-[#f7f3ea] p-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f3a5f]">
              {copy.repairPriority(index + 1)}
            </p>
            <p className="mt-2 font-semibold text-[#18140f]">{item.topicLabel}</p>
            <p className="mt-2 text-sm leading-7 text-[#4f493e]">
              {copy.repairScoreLine(item.scorePercent, item.targetPercent, item.action)}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm leading-7 text-[#4f493e]">
        {copy.repairPlanFooterBefore}
        <a className="font-medium underline decoration-[#18140f]/20 underline-offset-4" href={report.linkedDeckUrl}>
          {deckShortName}
        </a>
        {copy.repairPlanFooterAfter}
      </p>
    </section>
  );
  const pacingSection = showExamPacing ? (
    <section className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-6 sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight">{copy.pacingHeading}</h3>
      <p className="mt-4 text-sm leading-7 text-[#4f493e]">
        Average {report.pacing.averageSecondsPerQuestion}s per question vs recommended{" "}
        {report.pacing.recommendedSecondsPerQuestion}s · status: {report.pacing.pacingStatus.replace("_", " ")}
      </p>
      <p className="mt-3 text-sm leading-7 text-[#4f493e]">{report.pacing.pacingNote}</p>
    </section>
  ) : (
    <section className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-6 sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight">{copy.sessionModeHeading}</h3>
      <p className="mt-4 text-sm leading-7 text-[#4f493e]">
        Learn mode was untimed with instant feedback after each answer. Exam pacing is not scored for this
        attempt — use Exam mode when you want a timed diagnostic.
      </p>
    </section>
  );

  const isPass = report.verdict === "PASS" || report.verdict === "READINESS PASS";
  const verdictLabel = isFreeDiagnostic
    ? isPass
      ? copy.verdictAtOrAbove(report.passThresholdPercent)
      : copy.verdictBelow(report.passThresholdPercent)
    : report.verdict;
  const verdictClass = isFreeDiagnostic
    ? isPass
      ? verdictStyles("PASS")
      : verdictStyles("BORDERLINE RISK")
    : verdictStyles(report.verdict);

  return (
    <div className="space-y-8">
      <section className={`rounded-2xl border p-4 sm:rounded-3xl sm:p-8 ${verdictClass}`}>
        <p className="font-mono text-xs uppercase tracking-[0.28em]">
          {isFreeDiagnostic
            ? copy.freeDiagnosticEyebrow
            : copy.examReportEyebrow(sessionMode === "learn" ? "learn" : "exam")}
        </p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight">{verdictLabel}</h2>
        <p className="mt-4 text-lg font-semibold">
          {copy.scoreSummary(
            report.correctCount,
            report.totalCount,
            report.scorePercent,
            report.passThresholdPercent,
          )}
        </p>
        {isFreeDiagnostic ? (
          <p className="mt-2 max-w-3xl text-sm leading-6">
            {diagnosticSampleNote(
              report.topicResults,
              report.totalCount,
              fullQuestionCount,
              uiLocale,
            )}
          </p>
        ) : null}
        <p className="mt-4 max-w-3xl text-sm leading-7">{report.verdictExplanation}</p>
      </section>

      <section className="border border-line bg-white">
        <h3 className="border-b border-line px-5 py-4 text-xl">{copy.topicScoresHeading}</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-[0.14em] text-muted">
                <th className="px-5 py-3 font-medium">{copy.topicTableTopic}</th>
                <th className="px-5 py-3 font-medium">{copy.topicTableQuestions}</th>
                <th className="px-5 py-3 font-medium">{copy.topicTableAccuracy}</th>
                <th className="px-5 py-3 font-medium">{copy.topicTableStatus}</th>
              </tr>
            </thead>
            <tbody>
              {report.topicResults.map((topic) => {
                const diagnosticLabel = isFreeDiagnostic ? diagnosticTopicLabel(topic) : null;
                const statusText = diagnosticLabel
                  ? copy.diagnosticTopicLabels[diagnosticLabel]
                  : topicStatusLabel(topic.status, copy);
                return (
                  <tr className="border-b border-line last:border-b-0" key={topic.topicId}>
                    <td className="px-5 py-3 text-ink">{topic.label}</td>
                    <td className="px-5 py-3 text-muted">
                      {topic.correct} / {topic.total}
                    </td>
                    <td className="px-5 py-3 text-ink">{topic.scorePercent}%</td>
                    <td className="px-5 py-3 text-muted">{statusText}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {shouldRecommendDeck ? repairPlanSection : pacingSection}
      {shouldRecommendDeck ? pacingSection : repairPlanSection}

      <MockQuestionReviewSection
        activePostmockOffer={activePostmockOffer}
        attemptSeed={attemptSeed}
        deckSlug={config.linkedDeckSlug}
        examPassUnlocked={examPassUnlocked}
        locale={uiLocale}
        mockPassCheckoutUrl={mockPassCheckoutUrl}
        mockSlug={config.slug}
        paywallEnabled={paywallEnabled}
        questionReview={report.questionReview}
        sessionWasFree={sessionWasFree}
      />

      {linkedCheckout ? (
        <section className="rounded-3xl border border-[#1f3a5f]/20 bg-[#fffaf0] p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1f3a5f]">
            {copy.fullStudySystemEyebrow}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            {shouldRecommendDeck
              ? copy.handoffCloseGaps(deckShortName)
              : copy.handoffKeepMomentum(deckShortName)}
          </h3>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#4f493e]">
            {shouldRecommendDeck ? copy.handoffGapsBody : copy.handoffMomentumBody}
          </p>
          <MockReportHandoff
            deckPageUrl={report.linkedDeckUrl}
            deckShortName={deckShortName}
            deckSlug={config.linkedDeckSlug}
            linkedCheckout={linkedCheckout}
            mockSlug={config.slug}
            checkoutPrice={checkoutPrice}
            recommendDeck={shouldRecommendDeck}
            onRetake={onRetake}
            retakeHref={`/mock-exams/${config.slug}`}
            uiLocale={uiLocale}
            weakTopicLabels={weakTopicLabels}
          />
        </section>
      ) : null}

      <MockCompanionDecksPanel companions={companionCheckouts} config={config} />

      <p className="text-sm leading-7 text-[#7a6e5a]">{report.disclaimer}</p>
    </div>
  );
}

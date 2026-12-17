import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const EN: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Too few questions to judge",
    needs_work: "Needs work",
    borderline: "Borderline",
    on_track: "On track",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic = min === max ? `${min} per topic` : `${min}–${max} per topic`;
    return `Based on ${totalCount} questions (${perTopic}) — a quick read, not a verdict. Run the full ${fullQuestionCount}-question mock for a reliable topic score.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `No topic fell below target on this sample — confirm it holds on the full ${fullQuestionCount}-question mock.`,
  gapLineSome: (gaps) => `Your biggest gap${gaps.length === 1 ? "" : "s"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `You scored ${score}% — at or above the ${threshold}% target on the ${totalCount}-question diagnostic.`,
  headlinePassFull: (score) => `You scored ${score}% — PASS on this mock.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `You scored ${score}% — borderline on ${isFree ? `the ${totalCount}-question diagnostic` : "this mock"}, not yet safe.`,
  headlineFail: (score, threshold) =>
    `You scored ${score}% — below the ${threshold}% readiness target.`,
  realityPassFree: (totalCount, official) =>
    `But ${totalCount} questions are a sample, not your exam. ${official}`,
  realityPassFull: (official) => `But a practice pass is not the exam. ${official}`,
  realityFail: (official) => `${official} Close these gaps before you book or sit it.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Official ${examName} pass mark: ${passingScore}${questionCount ? ` on ${questionCount} questions` : ""}.`,
  officialFallback: (examBody) =>
    `The real cut score is set by ${examBody.replace(/\.+$/, "")}, not by this practice target.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Two clean next steps: confirm on the full ${fullQuestionCount}-question mock, and lock the topics with the ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Two clean next steps: drill the gaps with the ${packName}${packPrice}${packSavings}, then confirm on the full ${fullQuestionCount}-question mock.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Next step: ${EXAM_PASS_OFFER} covers the full mock, on-site flips, and the Anki deck — confirm on the full ${fullQuestionCount}-question mock.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Next step: ${EXAM_PASS_OFFER} — drill gaps with on-site flips and the deck, then confirm on the full ${fullQuestionCount}-question mock.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Next step: keep these topics fresh with ${cards}${price} so the score holds on exam day — and confirm on the full ${fullQuestionCount}-question mock.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Next step: drill these exact topics with ${cards}${price}, then confirm on the full ${fullQuestionCount}-question mock.`,
  closeNoDeck: (fullQuestionCount) =>
    `Next step: rerun the full ${fullQuestionCount}-question mock after a focused review of these topics.`,
  deckCtaPass: (cards, price) => `Lock it in: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Drill weak topics: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff}% off is applied automatically at checkout — one-time payment, no subscription.`,
  mockCtaRetake: (fullQuestionCount) => `Retake the ${fullQuestionCount}-question mock`,
  mockCtaRetakeFreeSample: (totalCount) => `Retake the free ${totalCount}-question sample`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} the full ${fullQuestionCount}-question mock`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} the full ${fullQuestionCount}-question mock · ${remaining} attempt${remaining === 1 ? "" : "s"} left`,
  mockPathConfirm: "Confirm the score",
  mockPathFull: "Full timed mock",
  studyPathPack: "Anki + PDF pack",
  studyPathFix: "Fix weak topics",
  studyPathNext: "Study next",
  samplePhraseFree: (totalCount) => `the ${totalCount}-question diagnostic`,
  samplePhraseFull: "this mock",
  resultEyebrowFree: "Free diagnostic result",
  resultEyebrowFull: "Mock result",
  resultSectionAria: "Your result and next step",
  scoringAttempt: "Scoring your attempt…",
  bankCarouselLead:
    "Flip weak topics in the question bank, then unlock unlimited mocks and the deck with Exam Pass.",
  continueBank: "Continue the question bank",
  previewBank: "Study as flashcards (free preview)",
  seeDeckDetails: "See what's in the deck",
  startingMock: "Starting…",
  verdictAtOrAbove: (threshold) => `At or above ${threshold}% target`,
  verdictBelow: (threshold) => `Below ${threshold}% target`,
  freeDiagnosticEyebrow: "Free diagnostic · quick read",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Learn report" : "Exam report"} · readiness verdict`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} correct · ${score}% · threshold ${threshold}%`,
  topicScoresHeading: "Topic scores",
  topicTableTopic: "Topic",
  topicTableQuestions: "Questions",
  topicTableAccuracy: "Accuracy",
  topicTableStatus: "Status",
  repairPlanHeading: "Repair plan",
  repairPriority: (n) => `Priority ${n}`,
  repairScoreLine: (score, target, action) => `${score}% vs ${target}% target · ${action}`,
  repairPlanFooterBefore:
    "Biggest gap first: close the weak topics above with targeted review in the linked ",
  repairPlanFooterAfter: " prep, then retake this mock in 3–7 days.",
  pacingHeading: "Pacing",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const statusLabel = status.replace(/_/g, " ");
    return `Average ${averageSeconds}s per question vs recommended ${recommendedSeconds}s · status: ${statusLabel}`;
  },
  pacingDetailNote: (_status, serverNote) => serverNote,
  sessionModeHeading: "Session mode",
  sessionModeLearnBody:
    "Learn mode was untimed with instant feedback after each answer. Exam pacing is not scored for this attempt — use Exam mode when you want a timed diagnostic.",
  resultsFooterDisclaimer:
    "This is an independent readiness diagnostic from UniPrep2Go. It is not official exam-board material and does not award certification or guarantee a passing score.",
  strikethroughWasLabel: "Was ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) => `Fix ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) => `Fix your weak topics before retake${priceSuffix}`,
  questionReviewHeading: "Question review",
  handoffCloseGaps: (deckShortName) => `Close your gaps on ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Keep momentum on ${deckShortName}`,
  handoffGapsBody:
    "Your mock score shows gaps this report cannot fix alone. Targeted daily review on the same topic map — then retake this mock in 3–7 days.",
  handoffMomentumBody:
    "A practice pass fades in days without review. Keep daily spaced recall on the topics you missed so the score holds on exam day.",
  handoffFixWeakDeck: "Fix your weak topics before retake",
  handoffOpenDeck: "Open linked exam prep deck",
  handoffViewWeakTopics: "View weak topics on deck",
  handoffViewDeck: "View deck details",
  handoffRetake: "Retake this mock",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Recommended next step: fix ${weakLabel ?? "your weakest topics"} with ${deckShortName}, then retake in 3–7 days.`,
  fullStudySystemEyebrow: "Full study system",
  freeDoneShort: (fullQuestionCount) =>
    `Your free diagnostic is done. Full ${fullQuestionCount}-question mocks and retakes: ${EXAM_PASS_OFFER}.`,
  freeDoneFull: `Your free mock is done. Retakes for this exam: ${EXAM_PASS_OFFER}.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Finished the free ${freeCount}-question sample. Exam Pass unlocks the full ${fullQuestionCount}-question mock, readiness score, and every error explanation: ${examPassOffer}. You can retake the free sample anytime.`,
  freeFinishedFull: (examPassOffer) =>
    `Finished the free questions. Exam Pass unlocks readiness score and full explanations: ${examPassOffer}.`,
  topicStatusStrong: "Strong",
  topicStatusOnTrack: "On track",
  topicStatusWeak: "Weak",
  topicStatusCritical: "Critical",
  reviewCorrectTag: "Correct",
  reviewIncorrectTag: "Incorrect",
  reviewNoAnswer: "No answer selected",
  reviewCorrectAnswerLabel: "Correct answer:",
  reviewYourAnswerLabel: "Your answer:",
};

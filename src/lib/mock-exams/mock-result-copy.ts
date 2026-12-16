import type { MockRunnerUiLocale } from "./runner-ui-locale";
import type { DiagnosticTopicLabel } from "./result-upsell";
import { EXAM_PASS_OFFER } from "./exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import { mockPassCheckoutButtonLabel } from "./checkout-cta-labels";
import type { MockPacingAnalysis } from "./types";

export type MockResultCopy = {
  diagnosticTopicLabels: Record<DiagnosticTopicLabel, string>;
  diagnosticSampleNote: (
    topics: Array<{ total: number }>,
    totalCount: number,
    fullQuestionCount: number,
  ) => string;
  gapLineNone: (fullQuestionCount: number) => string;
  gapLineSome: (gaps: string[]) => string;
  headlinePassFree: (score: number, threshold: number, totalCount: number) => string;
  headlinePassFull: (score: number) => string;
  headlineBorderline: (score: number, totalCount: number, isFree: boolean) => string;
  headlineFail: (score: number, threshold: number) => string;
  realityPassFree: (totalCount: number, official: string) => string;
  realityPassFull: (official: string) => string;
  realityFail: (official: string) => string;
  officialPassLine: (examName: string, passingScore: string, questionCount?: number) => string;
  officialFallback: (examBody: string) => string;
  closePackPass: (fullQuestionCount: number, packName: string, packPrice: string, packSavings: string) => string;
  closePackFail: (fullQuestionCount: number, packName: string, packPrice: string, packSavings: string) => string;
  closeExamPassPass: (fullQuestionCount: number) => string;
  closeExamPassFail: (fullQuestionCount: number) => string;
  closeDeckPass: (
    fullQuestionCount: number,
    cards: string,
    price: string,
  ) => string;
  closeDeckFail: (fullQuestionCount: number, cards: string, price: string) => string;
  closeNoDeck: (fullQuestionCount: number) => string;
  deckCtaPass: (cards: string, price: string) => string;
  deckCtaFail: (cards: string, price: string) => string;
  deckOfferNote: (percentOff: number) => string;
  mockCtaRetake: (fullQuestionCount: number) => string;
  mockCtaRetakeFreeSample: (totalCount: number) => string;
  mockCtaUnlimited: (verb: string, fullQuestionCount: number) => string;
  mockCtaAttempts: (verb: string, fullQuestionCount: number, remaining: number) => string;
  mockPathConfirm: string;
  mockPathFull: string;
  studyPathPack: string;
  studyPathFix: string;
  studyPathNext: string;
  samplePhraseFree: (totalCount: number) => string;
  samplePhraseFull: string;
  resultEyebrowFree: string;
  resultEyebrowFull: string;
  bankCarouselLead: string;
  continueBank: string;
  previewBank: string;
  seeDeckDetails: string;
  startingMock: string;
  verdictAtOrAbove: (threshold: number) => string;
  verdictBelow: (threshold: number) => string;
  freeDiagnosticEyebrow: string;
  examReportEyebrow: (mode: "exam" | "learn") => string;
  scoreSummary: (correct: number, total: number, score: number, threshold: number) => string;
  topicScoresHeading: string;
  topicTableTopic: string;
  topicTableQuestions: string;
  topicTableAccuracy: string;
  topicTableStatus: string;
  repairPlanHeading: string;
  repairPriority: (n: number) => string;
  repairScoreLine: (score: number, target: number, action: string) => string;
  repairPlanFooterBefore: string;
  repairPlanFooterAfter: string;
  pacingHeading: string;
  pacingSummaryLine: (
    averageSeconds: number,
    recommendedSeconds: number,
    status: MockPacingAnalysis["pacingStatus"],
  ) => string;
  pacingDetailNote: (status: MockPacingAnalysis["pacingStatus"], serverNote: string) => string;
  sessionModeHeading: string;
  sessionModeLearnBody: string;
  resultsFooterDisclaimer: string;
  strikethroughWasLabel: string;
  repairCheckoutWithTopics: (topicsShort: string, priceSuffix: string) => string;
  repairCheckoutBeforeRetake: (priceSuffix: string) => string;
  questionReviewHeading: string;
  handoffCloseGaps: (deckShortName: string) => string;
  handoffKeepMomentum: (deckShortName: string) => string;
  handoffGapsBody: string;
  handoffMomentumBody: string;
  handoffFixWeakDeck: string;
  handoffOpenDeck: string;
  handoffViewWeakTopics: string;
  handoffViewDeck: string;
  handoffRetake: string;
  handoffRecommend: (weakLabel: string | null, deckShortName: string) => string;
  fullStudySystemEyebrow: string;
  freeDoneShort: (fullQuestionCount: number) => string;
  freeDoneFull: string;
  freeFinishedShort: (freeCount: number, fullQuestionCount: number, examPassOffer: string) => string;
  freeFinishedFull: (examPassOffer: string) => string;
  topicStatusStrong: string;
  topicStatusOnTrack: string;
  topicStatusWeak: string;
  topicStatusCritical: string;
  reviewCorrectTag: string;
  reviewIncorrectTag: string;
  reviewNoAnswer: string;
  reviewCorrectAnswerLabel: string;
  reviewYourAnswerLabel: string;
};

const EN: MockResultCopy = {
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

const FR: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Pas assez de questions pour juger",
    needs_work: "À renforcer",
    borderline: "Limite",
    on_track: "Dans la cible",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} par thème` : `${min}–${max} par thème`;
    return `Sur ${totalCount} questions (${perTopic}) — lecture rapide, pas un verdict. Passez le simulateur complet de ${fullQuestionCount} questions pour un score par thème fiable.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Aucun thème n’est sous la cible sur cet échantillon — vérifiez sur le simulateur complet de ${fullQuestionCount} questions.`,
  gapLineSome: (gaps) =>
    `Écart${gaps.length === 1 ? "" : "s"} principal${gaps.length === 1 ? "" : "aux"} : ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Vous avez ${score} % — à ou au-dessus de la cible ${threshold} % sur le diagnostic ${totalCount} questions.`,
  headlinePassFull: (score) => `Vous avez ${score} % — réussite sur ce simulateur.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Vous avez ${score} % — zone limite sur ${isFree ? `le diagnostic ${totalCount} questions` : "ce simulateur"}, pas encore sécurisé.`,
  headlineFail: (score, threshold) =>
    `Vous avez ${score} % — sous la cible de préparation ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Mais ${totalCount} questions ne font pas l’examen. ${official}`,
  realityPassFull: (official) => `Mais une réussite à l’entraînement n’est pas l’examen. ${official}`,
  realityFail: (official) => `${official} Comblez ces lacunes avant de réserver ou de passer l’examen.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Seuil officiel ${examName} : ${passingScore}${questionCount ? ` sur ${questionCount} questions` : ""}.`,
  officialFallback: (examBody) =>
    `Le seuil réel est fixé par ${examBody.replace(/\.+$/, "")}, pas par cette cible d’entraînement.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Deux étapes claires : confirmer sur le simulateur ${fullQuestionCount} questions, et verrouiller les thèmes avec ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Deux étapes claires : travailler les lacunes avec ${packName}${packPrice}${packSavings}, puis confirmer sur le simulateur ${fullQuestionCount} questions.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Étape suivante : l’Exam Pass couvre le simulateur complet, les cartes sur le site et le deck Anki — confirmez sur le simulateur ${fullQuestionCount} questions.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Étape suivante : l’Exam Pass — travaillez les lacunes avec les cartes sur le site et le deck, puis confirmez sur le simulateur ${fullQuestionCount} questions.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Étape suivante : gardez ces thèmes frais avec ${cards}${price} pour le jour J — et confirmez sur le simulateur ${fullQuestionCount} questions.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Étape suivante : travaillez ces thèmes précis avec ${cards}${price}, puis confirmez sur le simulateur ${fullQuestionCount} questions.`,
  closeNoDeck: (fullQuestionCount) =>
    `Étape suivante : repassez le simulateur ${fullQuestionCount} questions après une révision ciblée de ces thèmes.`,
  deckCtaPass: (cards, price) => `Consolider : ${cards}${price}`,
  deckCtaFail: (cards, price) => `Travailler les thèmes faibles : ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % de réduction appliqués automatiquement au paiement — achat unique, sans abonnement.`,
  mockCtaRetake: (fullQuestionCount) => `Refaire le simulateur ${fullQuestionCount} questions`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Refaire l’échantillon gratuit de ${totalCount} questions`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} le simulateur ${fullQuestionCount} questions`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} le simulateur ${fullQuestionCount} questions · ${remaining} tentative${remaining === 1 ? "" : "s"} restante${remaining === 1 ? "" : "s"}`,
  mockPathConfirm: "Confirmer le score",
  mockPathFull: "Simulateur chronométré",
  studyPathPack: "Pack Anki + PDF",
  studyPathFix: "Travailler les thèmes faibles",
  studyPathNext: "Étudier ensuite",
  samplePhraseFree: (totalCount) => `le diagnostic ${totalCount} questions`,
  samplePhraseFull: "ce simulateur",
  resultEyebrowFree: "Résultat du diagnostic gratuit",
  resultEyebrowFull: "Résultat du simulateur",
  bankCarouselLead:
    "Révisez les thèmes faibles en banque de questions, puis débloquez les simulateurs illimités et le deck avec l’Exam Pass.",
  continueBank: "Continuer la banque de questions",
  previewBank: "Réviser en flashcards (aperçu gratuit)",
  seeDeckDetails: "Voir le contenu du deck",
  startingMock: "Démarrage…",
  verdictAtOrAbove: (threshold) => `À ou au-dessus de la cible ${threshold} %`,
  verdictBelow: (threshold) => `Sous la cible ${threshold} %`,
  freeDiagnosticEyebrow: "Diagnostic gratuit · lecture rapide",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Rapport apprentissage" : "Rapport examen"} · verdict de préparation`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} bonnes réponses · ${score} % · cible ${threshold} %`,
  topicScoresHeading: "Scores par thème",
  topicTableTopic: "Thème",
  topicTableQuestions: "Questions",
  topicTableAccuracy: "Précision",
  topicTableStatus: "Statut",
  repairPlanHeading: "Plan de révision",
  repairPriority: (n) => `Priorité ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs cible ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Commencez par le plus gros écart : révisez les thèmes faibles ci-dessus avec la révision liée ",
  repairPlanFooterAfter: ", puis refaites ce simulateur dans 3–7 jours.",
  pacingHeading: "Rythme",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "en avance",
      on_pace: "dans le rythme",
      behind: "en retard",
      very_slow: "trop lent",
    };
    return `Moyenne ${averageSeconds} s par question, recommandé ${recommendedSeconds} s · statut : ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Vous avez avancé plus vite que le rythme conseillé. Utile le jour J, à condition de ne pas bâcler les questions délicates.",
      on_pace: "Votre rythme est proche de celui recommandé pour l’examen.",
      behind:
        "Vous étiez un peu plus lent que le rythme conseillé. Entraînez-vous en chrono pour garder du temps de relecture.",
      very_slow:
        "Votre rythme était nettement en dessous du temps officiel. Même avec de bonnes connaissances, des questions non traitées plafonnent le score.",
    };
    return notes[status];
  },
  sessionModeHeading: "Mode de session",
  sessionModeLearnBody:
    "Le mode Apprentissage n’était pas chronométré et donnait un retour immédiat après chaque réponse. Le rythme d’examen n’est pas noté sur cette tentative — utilisez le mode Examen pour un diagnostic chronométré.",
  resultsFooterDisclaimer:
    "Ceci est un diagnostic de préparation indépendant de UniPrep2Go. Ce n’est pas un document officiel et ne délivre aucune certification ni ne garantit une réussite à l’examen.",
  strikethroughWasLabel: "Ancien prix ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Travailler ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Travailler vos thèmes faibles avant de refaire${priceSuffix}`,
  questionReviewHeading: "Revue des questions",
  handoffCloseGaps: (deckShortName) => `Comblez vos lacunes sur ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Gardez l’élan sur ${deckShortName}`,
  handoffGapsBody:
    "Votre score montre des lacunes que ce rapport ne peut pas corriger seul. Révision quotidienne ciblée sur les mêmes thèmes — puis refaites ce simulateur dans 3–7 jours.",
  handoffMomentumBody:
    "Sans révision, une bonne note s’efface en quelques jours. Entretenez la mémoire sur les thèmes manqués pour tenir le jour J.",
  handoffFixWeakDeck: "Travailler les thèmes faibles avant de refaire",
  handoffOpenDeck: "Ouvrir le deck de révision lié",
  handoffViewWeakTopics: "Voir les thèmes faibles sur le deck",
  handoffViewDeck: "Détails du deck",
  handoffRetake: "Refaire ce simulateur",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Étape recommandée : travaillez ${weakLabel ?? "vos thèmes les plus faibles"} avec ${deckShortName}, puis refaites dans 3–7 jours.`,
  fullStudySystemEyebrow: "Système de révision complet",
  freeDoneShort: (fullQuestionCount) =>
    `Diagnostic gratuit terminé. Simulateur ${fullQuestionCount} questions et tentatives illimitées : Exam Pass ${EXAM_PASS_PRICE_USD} $ à vie.`,
  freeDoneFull: `Simulateur gratuit terminé. Tentatives illimitées pour cet examen : Exam Pass ${EXAM_PASS_PRICE_USD} $ à vie.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Échantillon gratuit de ${freeCount} questions terminé. L’Exam Pass débloque le simulateur ${fullQuestionCount} questions, le score de préparation et toutes les explications d’erreurs : ${examPassOffer}. Vous pouvez refaire l’échantillon gratuit à tout moment.`,
  freeFinishedFull: (examPassOffer) =>
    `Questions gratuites terminées. L’Exam Pass débloque le score de préparation et toutes les explications : ${examPassOffer}.`,
  topicStatusStrong: "Solide",
  topicStatusOnTrack: "Dans la cible",
  topicStatusWeak: "Faible",
  topicStatusCritical: "Critique",
  reviewCorrectTag: "Correcte",
  reviewIncorrectTag: "Incorrecte",
  reviewNoAnswer: "Aucune réponse",
  reviewCorrectAnswerLabel: "Bonne réponse :",
  reviewYourAnswerLabel: "Votre réponse :",
};

export function getMockResultCopy(locale: MockRunnerUiLocale): MockResultCopy {
  return locale === "fr" ? FR : EN;
}

/** Checkout CTA when paywall blocks full mock — French runner mocks keep Exam Pass name and price. */
export function examPassCheckoutLabelForLocale(locale: MockRunnerUiLocale): string {
  return locale === "fr"
    ? `Exam Pass — ${EXAM_PASS_PRICE_USD} $ à vie`
    : mockPassCheckoutButtonLabel;
}
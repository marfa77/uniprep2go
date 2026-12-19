import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const FR: MockResultCopy = {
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
    `Seuil officiel ${examName} : ${passingScore}${
      questionCount && !/\bsur\b/i.test(passingScore) ? ` sur ${questionCount} questions` : ""
    }.`,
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
  resultSectionAria: "Votre résultat et prochaine étape",
  scoringAttempt: "Calcul de votre tentative…",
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

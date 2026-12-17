import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const DE: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Zu wenige Fragen für eine Einschätzung",
    needs_work: "Nacharbeit nötig",
    borderline: "Grenzbereich",
    on_track: "Im Zielbereich",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} pro Thema` : `${min}–${max} pro Thema`;
    return `Basierend auf ${totalCount} Fragen (${perTopic}) — kurzer Überblick, kein Urteil. Machen Sie den vollständigen ${fullQuestionCount}-Fragen-Simulator für verlässliche Themenergebnisse.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Kein Thema lag in dieser Stichprobe unter dem Ziel — prüfen Sie es im vollständigen ${fullQuestionCount}-Fragen-Simulator.`,
  gapLineSome: (gaps) =>
    `Ihre größte Lücke${gaps.length === 1 ? "" : "n"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Sie haben ${score} % — auf oder über dem Ziel ${threshold} % im ${totalCount}-Fragen-Diagnose-Test.`,
  headlinePassFull: (score) => `Sie haben ${score} % — BESTANDEN in diesem Simulator.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Sie haben ${score} % — Grenzbereich bei ${isFree ? `dem ${totalCount}-Fragen-Diagnose-Test` : "diesem Simulator"}, noch nicht sicher.`,
  headlineFail: (score, threshold) =>
    `Sie haben ${score} % — unter dem Vorbereitungsziel ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Aber ${totalCount} Fragen sind eine Stichprobe, nicht die Prüfung. ${official}`,
  realityPassFull: (official) => `Aber Bestehen im Übungstest ist nicht die Prüfung. ${official}`,
  realityFail: (official) => `${official} Schließen Sie diese Lücken, bevor Sie anmelden oder antreten.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Offizielle Bestehensgrenze ${examName}: ${passingScore}${questionCount ? ` bei ${questionCount} Fragen` : ""}.`,
  officialFallback: (examBody) =>
    `Die echte Grenze legt ${examBody.replace(/\.+$/, "")} fest, nicht dieses Übungsziel.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Zwei klare Schritte: im ${fullQuestionCount}-Fragen-Simulator bestätigen und Themen mit ${packName}${packPrice}${packSavings} festigen.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Zwei klare Schritte: Lücken mit ${packName}${packPrice}${packSavings} üben, dann im ${fullQuestionCount}-Fragen-Simulator bestätigen.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Nächster Schritt: Exam Pass umfasst den vollständigen Simulator, Karten auf der Website und das Anki-Deck — bestätigen Sie im ${fullQuestionCount}-Fragen-Simulator.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Nächster Schritt: Exam Pass — Lücken mit Website-Karten und Deck üben, dann im ${fullQuestionCount}-Fragen-Simulator bestätigen.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Nächster Schritt: halten Sie diese Themen mit ${cards}${price} frisch für den Prüfungstag — und bestätigen Sie im ${fullQuestionCount}-Fragen-Simulator.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Nächster Schritt: üben Sie genau diese Themen mit ${cards}${price}, dann bestätigen Sie im ${fullQuestionCount}-Fragen-Simulator.`,
  closeNoDeck: (fullQuestionCount) =>
    `Nächster Schritt: wiederholen Sie den ${fullQuestionCount}-Fragen-Simulator nach gezielter Wiederholung dieser Themen.`,
  deckCtaPass: (cards, price) => `Festigen: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Schwache Themen üben: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % Rabatt werden automatisch beim Bezahlen angewendet — Einmalzahlung, kein Abo.`,
  mockCtaRetake: (fullQuestionCount) => `Den ${fullQuestionCount}-Fragen-Simulator wiederholen`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Die kostenlose ${totalCount}-Fragen-Stichprobe wiederholen`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} den ${fullQuestionCount}-Fragen-Simulator`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} den ${fullQuestionCount}-Fragen-Simulator · ${remaining} Versuch${remaining === 1 ? "" : "e"} übrig`,
  mockPathConfirm: "Ergebnis bestätigen",
  mockPathFull: "Zeitgesteuerter Simulator",
  studyPathPack: "Anki- + PDF-Paket",
  studyPathFix: "Schwache Themen üben",
  studyPathNext: "Weiter lernen",
  samplePhraseFree: (totalCount) => `dem ${totalCount}-Fragen-Diagnose-Test`,
  samplePhraseFull: "diesem Simulator",
  resultEyebrowFree: "Ergebnis der kostenlosen Diagnose",
  resultEyebrowFull: "Simulator-Ergebnis",
  resultSectionAria: "Ihr Ergebnis und nächster Schritt",
  scoringAttempt: "Ihre Antworten werden ausgewertet…",
  bankCarouselLead:
    "Üben Sie schwache Themen in der Fragenbank und schalten Sie unbegrenzte Simulatoren und das Deck mit Exam Pass frei.",
  continueBank: "Fragenbank fortsetzen",
  previewBank: "Als Karteikarten lernen (kostenlose Vorschau)",
  seeDeckDetails: "Deck-Inhalt ansehen",
  startingMock: "Start…",
  verdictAtOrAbove: (threshold) => `Auf oder über Ziel ${threshold} %`,
  verdictBelow: (threshold) => `Unter Ziel ${threshold} %`,
  freeDiagnosticEyebrow: "Kostenlose Diagnose · Kurzüberblick",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Lernbericht" : "Prüfungsbericht"} · Vorbereitungsurteil`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} richtig · ${score} % · Ziel ${threshold} %`,
  topicScoresHeading: "Themen-Ergebnisse",
  topicTableTopic: "Thema",
  topicTableQuestions: "Fragen",
  topicTableAccuracy: "Genauigkeit",
  topicTableStatus: "Status",
  repairPlanHeading: "Nachholplan",
  repairPriority: (n) => `Priorität ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs Ziel ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Zuerst die größte Lücke: schwache Themen oben mit der verknüpften Vorbereitung ",
  repairPlanFooterAfter: " wiederholen, dann diesen Simulator in 3–7 Tagen erneut machen.",
  pacingHeading: "Tempo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "voraus",
      on_pace: "im Tempo",
      behind: "zurück",
      very_slow: "zu langsam",
    };
    return `Durchschnitt ${averageSeconds} s pro Frage, empfohlen ${recommendedSeconds} s · Status: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Sie waren schneller als das empfohlene Tempo. Hilfreich am Prüfungstag, wenn schwierige Fragen nicht zu kurz kommen.",
      on_pace: "Ihr Tempo liegt nahe am empfohlenen Prüfungstempo.",
      behind:
        "Sie waren etwas langsamer als empfohlen. Üben Sie mit Zeitlimit, um Prüfungsreserve zu haben.",
      very_slow:
        "Ihr Tempo lag deutlich unter der offiziellen Zeit. Offene Fragen begrenzen die Punktzahl auch bei gutem Wissen.",
    };
    return notes[status];
  },
  sessionModeHeading: "Sitzungsmodus",
  sessionModeLearnBody:
    "Der Lernmodus war ohne Zeitlimit mit sofortigem Feedback nach jeder Antwort. Prüfungstempo wird für diesen Versuch nicht bewertet — nutzen Sie den Prüfungsmodus für eine zeitgesteuerte Diagnose.",
  resultsFooterDisclaimer:
    "Dies ist eine unabhängige Vorbereitungsdiagnose von UniPrep2Go. Kein offizielles Prüfungsmaterial — keine Zertifizierung und keine Garantie für Bestehen.",
  strikethroughWasLabel: "Vorher ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `${topicsShort} üben${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Schwache Themen vor dem Wiederholen üben${priceSuffix}`,
  questionReviewHeading: "Fragenüberprüfung",
  handoffCloseGaps: (deckShortName) => `Schließen Sie Lücken mit ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Momentum halten mit ${deckShortName}`,
  handoffGapsBody:
    "Ihr Ergebnis zeigt Lücken, die dieser Bericht allein nicht schließt. Tägliches gezieltes Üben zu denselben Themen — dann diesen Simulator in 3–7 Tagen wiederholen.",
  handoffMomentumBody:
    "Ohne Wiederholung verblasst ein gutes Ergebnis in wenigen Tagen. Tägliche Abstands-Wiederholung zu verpassten Themen hält die Punktzahl am Prüfungstag.",
  handoffFixWeakDeck: "Schwache Themen vor dem Wiederholen üben",
  handoffOpenDeck: "Verknüpftes Vorbereitungs-Deck öffnen",
  handoffViewWeakTopics: "Schwache Themen im Deck ansehen",
  handoffViewDeck: "Deck-Details",
  handoffRetake: "Diesen Simulator wiederholen",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Empfohlener nächster Schritt: ${weakLabel ?? "Ihre schwächsten Themen"} mit ${deckShortName} üben, dann in 3–7 Tagen wiederholen.`,
  fullStudySystemEyebrow: "Volles Lernsystem",
  freeDoneShort: (fullQuestionCount) =>
    `Kostenlose Diagnose abgeschlossen. ${fullQuestionCount}-Fragen-Simulator und unbegrenzte Wiederholungen: Exam Pass ${EXAM_PASS_PRICE_USD} $ lebenslang.`,
  freeDoneFull: `Kostenloser Simulator abgeschlossen. Unbegrenzte Wiederholungen für diese Prüfung: Exam Pass ${EXAM_PASS_PRICE_USD} $ lebenslang.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Kostenlose ${freeCount}-Fragen-Stichprobe abgeschlossen. Exam Pass schaltet den ${fullQuestionCount}-Fragen-Simulator, Vorbereitungsscore und alle Fehlererklärungen frei: ${examPassOffer}. Die kostenlose Stichprobe können Sie jederzeit wiederholen.`,
  freeFinishedFull: (examPassOffer) =>
    `Kostenlose Fragen abgeschlossen. Exam Pass schaltet Vorbereitungsscore und alle Erklärungen frei: ${examPassOffer}.`,
  topicStatusStrong: "Stark",
  topicStatusOnTrack: "Im Zielbereich",
  topicStatusWeak: "Schwach",
  topicStatusCritical: "Kritisch",
  reviewCorrectTag: "Richtig",
  reviewIncorrectTag: "Falsch",
  reviewNoAnswer: "Keine Antwort",
  reviewCorrectAnswerLabel: "Richtige Antwort:",
  reviewYourAnswerLabel: "Ihre Antwort:",
};
import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const NL: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Te weinig vragen om te beoordelen",
    needs_work: "Moet beter",
    borderline: "Op de grens",
    on_track: "Op koers",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} per onderwerp` : `${min}–${max} per onderwerp`;
    return `Op basis van ${totalCount} vragen (${perTopic}) — snelle scan, geen oordeel. Doe de volledige ${fullQuestionCount}-vragen-simulator voor betrouwbare scores per onderwerp.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Geen onderwerp zat onder het doel in deze steekproef — bevestig in de volledige ${fullQuestionCount}-vragen-simulator.`,
  gapLineSome: (gaps) =>
    `Uw grootste gap${gaps.length === 1 ? "" : "s"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `U scoorde ${score} % — op of boven het doel ${threshold} % in de ${totalCount}-vragen-diagnostiek.`,
  headlinePassFull: (score) => `U scoorde ${score} % — GESLAAGD in deze simulator.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `U scoorde ${score} % — op de grens bij ${isFree ? `de ${totalCount}-vragen-diagnostiek` : "deze simulator"}, nog niet veilig.`,
  headlineFail: (score, threshold) =>
    `U scoorde ${score} % — onder het voorbereidingsdoel ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Maar ${totalCount} vragen zijn een steekproef, niet het examen. ${official}`,
  realityPassFull: (official) => `Maar slagen in oefening is niet het examen. ${official}`,
  realityFail: (official) => `${official} Sluit deze gaten voordat u zich inschrijft of het examen doet.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Officiële slaagdrempel ${examName}: ${passingScore}${questionCount ? ` bij ${questionCount} vragen` : ""}.`,
  officialFallback: (examBody) =>
    `De echte drempel wordt vastgesteld door ${examBody.replace(/\.+$/, "")}, niet door dit oefendoel.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Twee duidelijke stappen: bevestig in de ${fullQuestionCount}-vragen-simulator en veranker onderwerpen met ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Twee duidelijke stappen: oefen gaten met ${packName}${packPrice}${packSavings}, bevestig daarna in de ${fullQuestionCount}-vragen-simulator.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Volgende stap: Exam Pass omvat de volledige simulator, kaarten op de site en het Anki-deck — bevestig in de ${fullQuestionCount}-vragen-simulator.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Volgende stap: Exam Pass — oefen gaten met site-kaarten en deck, bevestig daarna in de ${fullQuestionCount}-vragen-simulator.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Volgende stap: houd deze onderwerpen scherp met ${cards}${price} voor de examendag — en bevestig in de ${fullQuestionCount}-vragen-simulator.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Volgende stap: oefen deze onderwerpen met ${cards}${price}, bevestig daarna in de ${fullQuestionCount}-vragen-simulator.`,
  closeNoDeck: (fullQuestionCount) =>
    `Volgende stap: herhaal de ${fullQuestionCount}-vragen-simulator na gerichte herhaling van deze onderwerpen.`,
  deckCtaPass: (cards, price) => `Verankeren: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Zwakke onderwerpen oefenen: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % korting automatisch toegepast bij betaling — eenmalige betaling, geen abonnement.`,
  mockCtaRetake: (fullQuestionCount) => `De ${fullQuestionCount}-vragen-simulator herhalen`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `De gratis ${totalCount}-vragen-steekproef herhalen`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} de ${fullQuestionCount}-vragen-simulator`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} de ${fullQuestionCount}-vragen-simulator · ${remaining} poging${remaining === 1 ? "" : "en"} over`,
  mockPathConfirm: "Score bevestigen",
  mockPathFull: "Getimede simulator",
  studyPathPack: "Anki- + PDF-pakket",
  studyPathFix: "Zwakke onderwerpen oefenen",
  studyPathNext: "Verder studeren",
  samplePhraseFree: (totalCount) => `de ${totalCount}-vragen-diagnostiek`,
  samplePhraseFull: "deze simulator",
  resultEyebrowFree: "Resultaat gratis diagnostiek",
  resultEyebrowFull: "Simulatorresultaat",
  resultSectionAria: "Uw resultaat en volgende stap",
  scoringAttempt: "Uw poging wordt nagekeken…",
  bankCarouselLead:
    "Oefen zwakke onderwerpen in de vragenbank en ontgrendel onbeperkte simulatoren en het deck met Exam Pass.",
  continueBank: "Vragenbank voortzetten",
  previewBank: "Als flashcards studeren (gratis voorbeeld)",
  seeDeckDetails: "Deck-inhoud bekijken",
  startingMock: "Starten…",
  verdictAtOrAbove: (threshold) => `Op of boven doel ${threshold} %`,
  verdictBelow: (threshold) => `Onder doel ${threshold} %`,
  freeDiagnosticEyebrow: "Gratis diagnostiek · snelle scan",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Leer rapport" : "Examenrapport"} · gereedheidsuitspraak`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} goed · ${score} % · doel ${threshold} %`,
  topicScoresHeading: "Scores per onderwerp",
  topicTableTopic: "Onderwerp",
  topicTableQuestions: "Vragen",
  topicTableAccuracy: "Nauwkeurigheid",
  topicTableStatus: "Status",
  repairPlanHeading: "Herstelplan",
  repairPriority: (n) => `Prioriteit ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs doel ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Begin met de grootste gap: herhaal zwakke onderwerpen hierboven met de gekoppelde voorbereiding ",
  repairPlanFooterAfter: ", herhaal daarna deze simulator over 3–7 dagen.",
  pacingHeading: "Tempo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "voor op schema",
      on_pace: "op schema",
      behind: "achter",
      very_slow: "te traag",
    };
    return `Gemiddeld ${averageSeconds} s per vraag, aanbevolen ${recommendedSeconds} s · status: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "U ging sneller dan het aanbevolen tempo. Handig op examendag als u moeilijke vragen niet overslaat.",
      on_pace: "Uw tempo ligt dicht bij het aanbevolen examentempo.",
      behind: "U was iets trager dan aanbevolen. Oefen met tijdslimiet voor controle aan het einde.",
      very_slow:
        "Uw tempo lag ruim onder de officiële tijd. Onbeantwoorde vragen beperken de score, ook bij goede kennis.",
    };
    return notes[status];
  },
  sessionModeHeading: "Sessiemodus",
  sessionModeLearnBody:
    "Leermodus had geen tijdslimiet en directe feedback na elk antwoord. Examentempo wordt voor deze poging niet gescoord — gebruik examenmodus voor getimede diagnostiek.",
  resultsFooterDisclaimer:
    "Dit is een onafhankelijke gereedheidsdiagnostiek van UniPrep2Go. Geen officieel examenmateriaal — geen certificering of garantie om te slagen.",
  strikethroughWasLabel: "Was ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `${topicsShort} verbeteren${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Zwakke onderwerpen vóór herkansing verbeteren${priceSuffix}`,
  questionReviewHeading: "Vraagreview",
  handoffCloseGaps: (deckShortName) => `Sluit gaten met ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Houd momentum met ${deckShortName}`,
  handoffGapsBody:
    "Uw score toont gaten die dit rapport alleen niet dicht. Dagelijkse gerichte herhaling op dezelfde onderwerpen — herhaal daarna deze simulator over 3–7 dagen.",
  handoffMomentumBody:
    "Zonder herhaling vervaagt een goede score in dagen. Houd dagelijks gespreid herhalen bij gemiste onderwerpen voor de examendag.",
  handoffFixWeakDeck: "Zwakke onderwerpen vóór herhansing oefenen",
  handoffOpenDeck: "Gekoppeld voorbereidingsdeck openen",
  handoffViewWeakTopics: "Zwakke onderwerpen op deck bekijken",
  handoffViewDeck: "Deck-details",
  handoffRetake: "Deze simulator herhalen",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Aanbevolen volgende stap: werk ${weakLabel ?? "uw zwakste onderwerpen"} met ${deckShortName}, herhaal over 3–7 dagen.`,
  fullStudySystemEyebrow: "Volledig studiesysteem",
  freeDoneShort: (fullQuestionCount) =>
    `Gratis diagnostiek voltooid. ${fullQuestionCount}-vragen-simulator en onbeperkte herkansingen: Exam Pass ${EXAM_PASS_PRICE_USD} $ levenslang.`,
  freeDoneFull: `Gratis simulator voltooid. Onbeperkte herkansingen voor dit examen: Exam Pass ${EXAM_PASS_PRICE_USD} $ levenslang.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Gratis ${freeCount}-vragen-steekproef voltooid. Exam Pass ontgrendelt de ${fullQuestionCount}-vragen-simulator, gereedheidsscore en alle foutuitleg: ${examPassOffer}. U kunt de gratis steekproef altijd opnieuw doen.`,
  freeFinishedFull: (examPassOffer) =>
    `Gratis vragen voltooid. Exam Pass ontgrendelt gereedheidsscore en alle uitleg: ${examPassOffer}.`,
  topicStatusStrong: "Sterk",
  topicStatusOnTrack: "Op koers",
  topicStatusWeak: "Zwak",
  topicStatusCritical: "Kritiek",
  reviewCorrectTag: "Juist",
  reviewIncorrectTag: "Fout",
  reviewNoAnswer: "Geen antwoord",
  reviewCorrectAnswerLabel: "Juiste antwoord:",
  reviewYourAnswerLabel: "Uw antwoord:",
};
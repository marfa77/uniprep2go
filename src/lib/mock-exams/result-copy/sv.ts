import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const SV: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "För få frågor för att bedöma",
    needs_work: "Behöver förstärkas",
    borderline: "På gränsen",
    on_track: "I mål",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} per ämne` : `${min}–${max} per ämne`;
    return `Baserat på ${totalCount} frågor (${perTopic}) — snabb översikt, inget definitivt omdöme. Gör hela ${fullQuestionCount}-frågors simulatorn för tillförlitliga ämnesresultat.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Inget ämne låg under målet i det här urvalet — bekräfta i hela ${fullQuestionCount}-frågors simulatorn.`,
  gapLineSome: (gaps) =>
    `Din största lucka${gaps.length === 1 ? "" : "or"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Du fick ${score} % — på eller över målet ${threshold} % i ${totalCount}-frågors diagnostiken.`,
  headlinePassFull: (score) => `Du fick ${score} % — GODKÄNT i den här simulatorn.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Du fick ${score} % — på gränsen i ${isFree ? `${totalCount}-frågors diagnostiken` : "den här simulatorn"}, ännu inte säkert.`,
  headlineFail: (score, threshold) =>
    `Du fick ${score} % — under förberedelsemålet ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Men ${totalCount} frågor är ett urval, inte provet. ${official}`,
  realityPassFull: (official) => `Men att klara övningen är inte samma sak som provet. ${official}`,
  realityFail: (official) => `${official} Stäng dessa luckor innan du anmäler dig eller skriver provet.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Officiell godkändgräns ${examName}: ${passingScore}${questionCount ? ` vid ${questionCount} frågor` : ""}.`,
  officialFallback: (examBody) =>
    `Den verkliga gränsen sätts av ${examBody.replace(/\.+$/, "")}, inte detta övningsmål.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Två tydliga steg: bekräfta i ${fullQuestionCount}-frågors simulatorn och fäst ämnena med ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Två tydliga steg: öva luckor med ${packName}${packPrice}${packSavings}, bekräfta sedan i ${fullQuestionCount}-frågors simulatorn.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Nästa steg: Exam Pass omfattar hela simulatorn, kort på webbplatsen och Anki-kortleken — bekräfta i ${fullQuestionCount}-frågors simulatorn.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Nästa steg: Exam Pass — öva luckor med kort på webbplatsen och kortleken, bekräfta sedan i ${fullQuestionCount}-frågors simulatorn.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Nästa steg: håll dessa ämnen skarpa med ${cards}${price} till provdagen — och bekräfta i ${fullQuestionCount}-frågors simulatorn.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Nästa steg: öva just dessa ämnen med ${cards}${price}, bekräfta sedan i ${fullQuestionCount}-frågors simulatorn.`,
  closeNoDeck: (fullQuestionCount) =>
    `Nästa steg: upprepa ${fullQuestionCount}-frågors simulatorn efter riktad repetition av dessa ämnen.`,
  deckCtaPass: (cards, price) => `Fäst: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Öva svaga ämnen: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % rabatt tillämpas automatiskt vid betalning — engångsbetalning, ingen prenumeration.`,
  mockCtaRetake: (fullQuestionCount) => `Gör om ${fullQuestionCount}-frågors simulatorn`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Gör om det gratis ${totalCount}-frågors urvalet`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} ${fullQuestionCount}-frågors simulatorn`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} ${fullQuestionCount}-frågors simulatorn · ${remaining} försök kvar`,
  mockPathConfirm: "Bekräfta resultat",
  mockPathFull: "Tidsbegränsad simulator",
  studyPathPack: "Anki- + PDF-paket",
  studyPathFix: "Öva svaga ämnen",
  studyPathNext: "Fortsätt studera",
  samplePhraseFree: (totalCount) => `${totalCount}-frågors diagnostiken`,
  samplePhraseFull: "den här simulatorn",
  resultEyebrowFree: "Resultat av gratis diagnostik",
  resultEyebrowFull: "Simulatorresultat",
  resultSectionAria: "Ditt resultat och nästa steg",
  scoringAttempt: "Rättar ditt försök…",
  bankCarouselLead:
    "Öva svaga ämnen i frågebanken och lås upp obegränsade simulatorer och kortleken med Exam Pass.",
  continueBank: "Fortsätt i frågebanken",
  previewBank: "Studera som flashcards (gratis förhandsvisning)",
  seeDeckDetails: "Visa kortlekens innehåll",
  startingMock: "Startar…",
  verdictAtOrAbove: (threshold) => `På eller över mål ${threshold} %`,
  verdictBelow: (threshold) => `Under mål ${threshold} %`,
  freeDiagnosticEyebrow: "Gratis diagnostik · snabb översikt",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Inlärningsrapport" : "Provrapport"} · beredskapsdom`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} rätt · ${score} % · mål ${threshold} %`,
  topicScoresHeading: "Resultat per ämne",
  topicTableTopic: "Ämne",
  topicTableQuestions: "Frågor",
  topicTableAccuracy: "Träffsäkerhet",
  topicTableStatus: "Status",
  repairPlanHeading: "Åtgärdsplan",
  repairPriority: (n) => `Prioritet ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs mål ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Börja med den största luckan: repetera svaga ämnen ovan med den kopplade förberedelsen ",
  repairPlanFooterAfter: ", gör sedan om den här simulatorn om 3–7 dagar.",
  pacingHeading: "Tempo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "före",
      on_pace: "i tempo",
      behind: "efter",
      very_slow: "för långsamt",
    };
    return `Genomsnitt ${averageSeconds} s per fråga, rekommenderat ${recommendedSeconds} s · status: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Du var snabbare än rekommenderat tempo. Bra på provdagen om du inte skippar svåra frågor.",
      on_pace: "Ditt tempo ligger nära det rekommenderade provtempot.",
      behind:
        "Du var lite långsammare än rekommenderat. Öva med tidsgräns för att ha tid att kontrollera i slutet.",
      very_slow:
        "Ditt tempo låg tydligt under den officiella tiden. Obesvarade frågor begränsar resultatet även med god kunskap.",
    };
    return notes[status];
  },
  sessionModeHeading: "Sessionsläge",
  sessionModeLearnBody:
    "Inlärningsläget hade ingen tidsgräns och gav omedelbar feedback efter varje svar. Provtempo bedöms inte i det här försöket — använd provläge för tidsbegränsad diagnostik.",
  resultsFooterDisclaimer:
    "Detta är en oberoende beredskapsdiagnostik från UniPrep2Go. Inte officiellt provmaterial — ingen certifiering eller garanti att bli godkänd.",
  strikethroughWasLabel: "Tidigare ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Öva ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Öva svaga ämnen innan du gör om${priceSuffix}`,
  questionReviewHeading: "Genomgång av frågor",
  handoffCloseGaps: (deckShortName) => `Stäng luckor med ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Håll tempot uppe med ${deckShortName}`,
  handoffGapsBody:
    "Ditt resultat visar luckor som den här rapporten inte stänger ensam. Daglig riktad repetition av samma ämnen — gör sedan om den här simulatorn om 3–7 dagar.",
  handoffMomentumBody:
    "Utan repetition bleknar ett bra resultat på några dagar. Håll daglig intervallrepetering på missade ämnen fram till provdagen.",
  handoffFixWeakDeck: "Öva svaga ämnen innan du gör om",
  handoffOpenDeck: "Öppna kopplad förberedelsekortlek",
  handoffViewWeakTopics: "Visa svaga ämnen i kortleken",
  handoffViewDeck: "Kortleksdetaljer",
  handoffRetake: "Gör om den här simulatorn",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Rekommenderat nästa steg: jobba med ${weakLabel ?? "dina svagaste ämnen"} via ${deckShortName}, gör om om 3–7 dagar.`,
  fullStudySystemEyebrow: "Helt studiesystem",
  freeDoneShort: (fullQuestionCount) =>
    `Gratis diagnostik klar. ${fullQuestionCount}-frågors simulator och obegränsade omkörningar: Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
  freeDoneFull: `Gratis simulator klar. Obegränsade omkörningar för det här provet: Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Gratis ${freeCount}-frågors urval klart. Exam Pass låser upp ${fullQuestionCount}-frågors simulatorn, beredskapsresultat och alla felförklaringar: ${examPassOffer}. Du kan alltid göra om det gratis urvalet.`,
  freeFinishedFull: (examPassOffer) =>
    `Gratis frågor klara. Exam Pass låser upp beredskapsresultat och alla förklaringar: ${examPassOffer}.`,
  topicStatusStrong: "Stark",
  topicStatusOnTrack: "I mål",
  topicStatusWeak: "Svag",
  topicStatusCritical: "Kritisk",
  reviewCorrectTag: "Rätt",
  reviewIncorrectTag: "Fel",
  reviewNoAnswer: "Inget svar",
  reviewCorrectAnswerLabel: "Rätt svar:",
  reviewYourAnswerLabel: "Ditt svar:",
};
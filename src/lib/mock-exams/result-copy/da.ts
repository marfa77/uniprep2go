import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const DA: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "For få spørgsmål til at vurdere",
    needs_work: "Skal forbedres",
    borderline: "På grænsen",
    on_track: "På sporet",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} per emne` : `${min}–${max} per emne`;
    return `Baseret på ${totalCount} spørgsmål (${perTopic}) — hurtigt overblik, ikke en dom. Tag den fulde ${fullQuestionCount}-spørgsmåls-simulator for pålidelige emnescorer.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Intet emne lå under målet i denne stikprøve — bekræft i den fulde ${fullQuestionCount}-spørgsmåls-simulator.`,
  gapLineSome: (gaps) =>
    `Dit største hul${gaps.length === 1 ? "" : "er"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Du scorede ${score} % — på eller over målet ${threshold} % i ${totalCount}-spørgsmåls-diagnosen.`,
  headlinePassFull: (score) => `Du scorede ${score} % — BESTÅET i denne simulator.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Du scorede ${score} % — på grænsen i ${isFree ? `${totalCount}-spørgsmåls-diagnosen` : "denne simulator"}, endnu ikke sikkert.`,
  headlineFail: (score, threshold) =>
    `Du scorede ${score} % — under forberedelsesmålet ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Men ${totalCount} spørgsmål er en stikprøve, ikke eksamen. ${official}`,
  realityPassFull: (official) => `Men at bestå i øvelse er ikke eksamen. ${official}`,
  realityFail: (official) => `${official} Luk disse huller, før du tilmelder dig eller går til eksamen.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Officiel beståelsesgrænse ${examName}: ${passingScore}${questionCount ? ` ved ${questionCount} spørgsmål` : ""}.`,
  officialFallback: (examBody) =>
    `Den reelle grænse fastsættes af ${examBody.replace(/\.+$/, "")}, ikke dette øvelsesmål.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `To tydelige trin: bekræft i ${fullQuestionCount}-spørgsmåls-simulatoren og fastgør emner med ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `To tydelige trin: øv huller med ${packName}${packPrice}${packSavings}, bekræft derefter i ${fullQuestionCount}-spørgsmåls-simulatoren.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Næste trin: Exam Pass omfatter den fulde simulator, kort på sitet og Anki-decket — bekræft i ${fullQuestionCount}-spørgsmåls-simulatoren.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Næste trin: Exam Pass — øv huller med kort på sitet og deck, bekræft derefter i ${fullQuestionCount}-spørgsmåls-simulatoren.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Næste trin: hold disse emner skarpe med ${cards}${price} til eksamensdagen — og bekræft i ${fullQuestionCount}-spørgsmåls-simulatoren.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Næste trin: øv netop disse emner med ${cards}${price}, bekræft derefter i ${fullQuestionCount}-spørgsmåls-simulatoren.`,
  closeNoDeck: (fullQuestionCount) =>
    `Næste trin: gentag ${fullQuestionCount}-spørgsmåls-simulatoren efter målrettet repetition af disse emner.`,
  deckCtaPass: (cards, price) => `Fastgør: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Øv svage emner: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % rabat anvendes automatisk ved betaling — engangsbetaling, intet abonnement.`,
  mockCtaRetake: (fullQuestionCount) => `Gentag ${fullQuestionCount}-spørgsmåls-simulatoren`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Gentag den gratis ${totalCount}-spørgsmåls-stikprøve`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} ${fullQuestionCount}-spørgsmåls-simulatoren`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} ${fullQuestionCount}-spørgsmåls-simulatoren · ${remaining} forsøg tilbage`,
  mockPathConfirm: "Bekræft score",
  mockPathFull: "Tidsbegrænset simulator",
  studyPathPack: "Anki- + PDF-pakke",
  studyPathFix: "Øv svage emner",
  studyPathNext: "Fortsæt studiet",
  samplePhraseFree: (totalCount) => `${totalCount}-spørgsmåls-diagnosen`,
  samplePhraseFull: "denne simulator",
  resultEyebrowFree: "Resultat af gratis diagnose",
  resultEyebrowFull: "Simulatorresultat",
  resultSectionAria: "Dit resultat og næste skridt",
  scoringAttempt: "Bedømmer dit forsøg…",
  bankCarouselLead:
    "Øv svage emner i spørgsmålsbanken, og lås op for ubegrænsede simulatorer og deck med Exam Pass.",
  continueBank: "Fortsæt spørgsmålsbank",
  previewBank: "Studer som flashcards (gratis forhåndsvisning)",
  seeDeckDetails: "Se deck-indhold",
  startingMock: "Starter…",
  verdictAtOrAbove: (threshold) => `På eller over mål ${threshold} %`,
  verdictBelow: (threshold) => `Under mål ${threshold} %`,
  freeDiagnosticEyebrow: "Gratis diagnose · hurtigt overblik",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Lærerapport" : "Eksamensrapport"} · beredskabsdom`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} rigtige · ${score} % · mål ${threshold} %`,
  topicScoresHeading: "Emnescorer",
  topicTableTopic: "Emne",
  topicTableQuestions: "Spørgsmål",
  topicTableAccuracy: "Præcision",
  topicTableStatus: "Status",
  repairPlanHeading: "Genopretningsplan",
  repairPriority: (n) => `Prioritet ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs mål ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Start med det største hul: gentag svage emner ovenfor med den tilknyttede forberedelse ",
  repairPlanFooterAfter: ", gentag derefter denne simulator om 3–7 dage.",
  pacingHeading: "Tempo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "foran",
      on_pace: "i tempo",
      behind: "bagud",
      very_slow: "for langsomt",
    };
    return `Gennemsnit ${averageSeconds} s pr. spørgsmål, anbefalet ${recommendedSeconds} s · status: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Du var hurtigere end det anbefalede tempo. Nyttigt på eksamensdagen, hvis svære spørgsmål ikke skæres væk.",
      on_pace: "Dit tempo er tæt på det anbefalede eksamenstempo.",
      behind:
        "Du var lidt langsommere end anbefalet. Øv med tidsgrænse for at have tid til at tjekke til sidst.",
      very_slow:
        "Dit tempo var markant under den officielle tid. Ubesvarede spørgsmål begrænser scoren, selv med god viden.",
    };
    return notes[status];
  },
  sessionModeHeading: "Sessionsmodus",
  sessionModeLearnBody:
    "Læringsmodus var uden tidsgrænse med øjeblikkelig feedback efter hvert svar. Eksamenstempo scoredes ikke i dette forsøg — brug eksamensmodus til tidsbegrænset diagnose.",
  resultsFooterDisclaimer:
    "Dette er en uafhængig beredskabsdiagnose fra UniPrep2Go. Ikke officielt eksamensmateriale — ingen certificering eller garanti for at bestå.",
  strikethroughWasLabel: "Før ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Øv ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Øv svage emner før gentagelse${priceSuffix}`,
  questionReviewHeading: "Gennemgang af spørgsmål",
  handoffCloseGaps: (deckShortName) => `Luk huller med ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Hold momentum med ${deckShortName}`,
  handoffGapsBody:
    "Din score viser huller, som denne rapport ikke lukker alene. Daglig målrettet repetition af de samme emner — gentag derefter denne simulator om 3–7 dage.",
  handoffMomentumBody:
    "Uden repetition falmer en god score på få dage. Hold daglig spredt genkaldelse på missede emner frem til eksamensdagen.",
  handoffFixWeakDeck: "Øv svage emner før gentagelse",
  handoffOpenDeck: "Åbn tilknyttet forberedelsesdeck",
  handoffViewWeakTopics: "Se svage emner i deck",
  handoffViewDeck: "Deck-detaljer",
  handoffRetake: "Gentag denne simulator",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Anbefalet næste trin: arbejd med ${weakLabel ?? "dine svageste emner"} via ${deckShortName}, gentag om 3–7 dage.`,
  fullStudySystemEyebrow: "Fuld studiesystem",
  freeDoneShort: (fullQuestionCount) =>
    `Gratis diagnose fuldført. ${fullQuestionCount}-spørgsmåls-simulator og ubegrænsede gentagelser: Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
  freeDoneFull: `Gratis simulator fuldført. Ubegrænsede gentagelser for denne eksamen: Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Gratis ${freeCount}-spørgsmåls-stikprøve fuldført. Exam Pass låser op for ${fullQuestionCount}-spørgsmåls-simulatoren, beredskabsscore og alle fejl-forklaringer: ${examPassOffer}. Du kan altid gentage den gratis stikprøve.`,
  freeFinishedFull: (examPassOffer) =>
    `Gratis spørgsmål fuldført. Exam Pass låser op for beredskabsscore og alle forklaringer: ${examPassOffer}.`,
  topicStatusStrong: "Stærk",
  topicStatusOnTrack: "På sporet",
  topicStatusWeak: "Svag",
  topicStatusCritical: "Kritisk",
  reviewCorrectTag: "Korrekt",
  reviewIncorrectTag: "Forkert",
  reviewNoAnswer: "Intet svar",
  reviewCorrectAnswerLabel: "Korrekt svar:",
  reviewYourAnswerLabel: "Dit svar:",
};
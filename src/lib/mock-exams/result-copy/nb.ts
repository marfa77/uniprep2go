import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const NB: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "For få spørsmål til å vurdere",
    needs_work: "Trenger forbedring",
    borderline: "På grensen",
    on_track: "På sporet",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} per tema` : `${min}–${max} per tema`;
    return `Basert på ${totalCount} spørsmål (${perTopic}) — rask gjennomgang, ikke en dom. Ta den fulle ${fullQuestionCount}-spørsmåls-simulatoren for pålitelige temaresultater.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Ingen tema lå under målet i dette utvalget — bekreft i den fulle ${fullQuestionCount}-spørsmåls-simulatoren.`,
  gapLineSome: (gaps) =>
    `Ditt største hull${gaps.length === 1 ? "" : "ene"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Du scoret ${score} % — på eller over målet ${threshold} % i ${totalCount}-spørsmåls-diagnosen.`,
  headlinePassFull: (score) => `Du scoret ${score} % — BESTÅTT i denne simulatoren.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Du scoret ${score} % — på grensen i ${isFree ? `${totalCount}-spørsmåls-diagnosen` : "denne simulatoren"}, ennå ikke trygt.`,
  headlineFail: (score, threshold) =>
    `Du scoret ${score} % — under forberedelsesmålet ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Men ${totalCount} spørsmål er et utvalg, ikke eksamen. ${official}`,
  realityPassFull: (official) => `Men å bestå i øvelse er ikke eksamen. ${official}`,
  realityFail: (official) => `${official} Lukk disse hullene før du melder deg på eller går til eksamen.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Offisiell beståelsesgrense ${examName}: ${passingScore}${questionCount ? ` ved ${questionCount} spørsmål` : ""}.`,
  officialFallback: (examBody) =>
    `Den reelle grensen settes av ${examBody.replace(/\.+$/, "")}, ikke dette øvelsesmålet.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `To tydelige steg: bekreft i ${fullQuestionCount}-spørsmåls-simulatoren og fest temaene med ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `To tydelige steg: øv hull med ${packName}${packPrice}${packSavings}, bekreft deretter i ${fullQuestionCount}-spørsmåls-simulatoren.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Neste steg: Exam Pass inkluderer full simulator, kort på nettstedet og Anki-decket — bekreft i ${fullQuestionCount}-spørsmåls-simulatoren.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Neste steg: Exam Pass — øv hull med kort på nettstedet og deck, bekreft deretter i ${fullQuestionCount}-spørsmåls-simulatoren.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Neste steg: hold disse temaene skarpe med ${cards}${price} til eksamensdagen — og bekreft i ${fullQuestionCount}-spørsmåls-simulatoren.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Neste steg: øv akkurat disse temaene med ${cards}${price}, bekreft deretter i ${fullQuestionCount}-spørsmåls-simulatoren.`,
  closeNoDeck: (fullQuestionCount) =>
    `Neste steg: gjenta ${fullQuestionCount}-spørsmåls-simulatoren etter målrettet repetisjon av disse temaene.`,
  deckCtaPass: (cards, price) => `Fest: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Øv svake tema: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % rabatt brukes automatisk ved betaling — engangsbetaling, intet abonnement.`,
  mockCtaRetake: (fullQuestionCount) => `Gjenta ${fullQuestionCount}-spørsmåls-simulatoren`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Gjenta det gratis ${totalCount}-spørsmåls-utvalget`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} ${fullQuestionCount}-spørsmåls-simulatoren`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} ${fullQuestionCount}-spørsmåls-simulatoren · ${remaining} forsøk igjen`,
  mockPathConfirm: "Bekreft score",
  mockPathFull: "Tidsbegrenset simulator",
  studyPathPack: "Anki- + PDF-pakke",
  studyPathFix: "Øv svake tema",
  studyPathNext: "Fortsett å studere",
  samplePhraseFree: (totalCount) => `${totalCount}-spørsmåls-diagnosen`,
  samplePhraseFull: "denne simulatoren",
  resultEyebrowFree: "Resultat av gratis diagnose",
  resultEyebrowFull: "Simulatorresultat",
  resultSectionAria: "Resultatet ditt og neste steg",
  scoringAttempt: "Vurderer forsøket ditt…",
  bankCarouselLead:
    "Øv svake tema i spørsmålsbanken, og lås opp ubegrensede simulatorer og deck med Exam Pass.",
  continueBank: "Fortsett spørsmålsbank",
  previewBank: "Studer som flashcards (gratis forhåndsvisning)",
  seeDeckDetails: "Se deck-innhold",
  startingMock: "Starter…",
  verdictAtOrAbove: (threshold) => `På eller over mål ${threshold} %`,
  verdictBelow: (threshold) => `Under mål ${threshold} %`,
  freeDiagnosticEyebrow: "Gratis diagnose · rask gjennomgang",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Lærerapport" : "Eksamensrapport"} · beredskapsdom`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} riktige · ${score} % · mål ${threshold} %`,
  topicScoresHeading: "Temaresultater",
  topicTableTopic: "Tema",
  topicTableQuestions: "Spørsmål",
  topicTableAccuracy: "Presisjon",
  topicTableStatus: "Status",
  repairPlanHeading: "Utbedringsplan",
  repairPriority: (n) => `Prioritet ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs mål ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Start med det største hullet: repeter svake tema over med den tilknyttede forberedelsen ",
  repairPlanFooterAfter: ", gjenta deretter denne simulatoren om 3–7 dager.",
  pacingHeading: "Tempo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "foran",
      on_pace: "i tempo",
      behind: "bak",
      very_slow: "for sakte",
    };
    return `Gjennomsnitt ${averageSeconds} s per spørsmål, anbefalt ${recommendedSeconds} s · status: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Du var raskere enn anbefalt tempo. Nyttig på eksamensdagen hvis du ikke hopper over vanskelige spørsmål.",
      on_pace: "Tempoet ditt er nær det anbefalte eksamenstempoet.",
      behind:
        "Du var litt saktere enn anbefalt. Øv med tidsbegrensning for å ha tid til å sjekke på slutten.",
      very_slow:
        "Tempoet ditt var tydelig under den offisielle tiden. Ubesvarte spørsmål begrenser scoren selv med god kunnskap.",
    };
    return notes[status];
  },
  sessionModeHeading: "Øktmodus",
  sessionModeLearnBody:
    "Læringsmodus hadde ingen tidsbegrensning og ga umiddelbar tilbakemelding etter hvert svar. Eksamenstempo scores ikke i dette forsøket — bruk eksamensmodus for tidsbegrenset diagnose.",
  resultsFooterDisclaimer:
    "Dette er en uavhengig beredskapsdiagnose fra UniPrep2Go. Ikke offisielt eksamensmateriale — ingen sertifisering eller garanti for å bestå.",
  strikethroughWasLabel: "Før ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Øv ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Øv svake tema før du tar igjen${priceSuffix}`,
  questionReviewHeading: "Gjennomgang av spørsmål",
  handoffCloseGaps: (deckShortName) => `Lukk hull med ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Hold momentum med ${deckShortName}`,
  handoffGapsBody:
    "Scoren din viser hull som denne rapporten ikke lukker alene. Daglig målrettet repetisjon av de samme temaene — gjenta deretter denne simulatoren om 3–7 dager.",
  handoffMomentumBody:
    "Uten repetisjon svekkes en god score på få dager. Hold daglig fordelt repetisjon på tapte tema frem til eksamensdagen.",
  handoffFixWeakDeck: "Øv svake tema før du tar igjen",
  handoffOpenDeck: "Åpne tilknyttet forberedelsesdeck",
  handoffViewWeakTopics: "Se svake tema i deck",
  handoffViewDeck: "Deck-detaljer",
  handoffRetake: "Gjenta denne simulatoren",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Anbefalt neste steg: jobb med ${weakLabel ?? "dine svakeste tema"} via ${deckShortName}, gjenta om 3–7 dager.`,
  fullStudySystemEyebrow: "Fullt studiesystem",
  freeDoneShort: (fullQuestionCount) =>
    `Gratis diagnose fullført. ${fullQuestionCount}-spørsmåls-simulator og ubegrensede gjentakelser: Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
  freeDoneFull: `Gratis simulator fullført. Ubegrensede gjentakelser for denne eksamen: Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Gratis ${freeCount}-spørsmåls-utvalg fullført. Exam Pass låser opp ${fullQuestionCount}-spørsmåls-simulatoren, beredskapsscore og alle feilforklaringer: ${examPassOffer}. Du kan alltid gjenta det gratis utvalget.`,
  freeFinishedFull: (examPassOffer) =>
    `Gratis spørsmål fullført. Exam Pass låser opp beredskapsscore og alle forklaringer: ${examPassOffer}.`,
  topicStatusStrong: "Sterk",
  topicStatusOnTrack: "På sporet",
  topicStatusWeak: "Svak",
  topicStatusCritical: "Kritisk",
  reviewCorrectTag: "Riktig",
  reviewIncorrectTag: "Feil",
  reviewNoAnswer: "Ikke besvart",
  reviewCorrectAnswerLabel: "Riktig svar:",
  reviewYourAnswerLabel: "Ditt svar:",
};
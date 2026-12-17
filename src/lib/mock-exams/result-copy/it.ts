import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const IT: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Troppe poche domande per giudicare",
    needs_work: "Da migliorare",
    borderline: "Al limite",
    on_track: "In obiettivo",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} per argomento` : `${min}–${max} per argomento`;
    return `Su ${totalCount} domande (${perTopic}) — lettura rapida, non un verdetto. Completa il simulatore da ${fullQuestionCount} domande per un punteggio affidabile per argomento.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Nessun argomento era sotto l'obiettivo in questo campione — verifica nel simulatore completo da ${fullQuestionCount} domande.`,
  gapLineSome: (gaps) =>
    `La tua lacuna principale${gaps.length === 1 ? "" : "i"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Hai ottenuto ${score} % — all'obiettivo ${threshold} % o sopra nel diagnostico da ${totalCount} domande.`,
  headlinePassFull: (score) => `Hai ottenuto ${score} % — SUPERATO in questo simulatore.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Hai ottenuto ${score} % — zona limite su ${isFree ? `diagnostico da ${totalCount} domande` : "questo simulatore"}, non ancora sicuro.`,
  headlineFail: (score, threshold) =>
    `Hai ottenuto ${score} % — sotto l'obiettivo di preparazione ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Ma ${totalCount} domande sono un campione, non l'esame. ${official}`,
  realityPassFull: (official) => `Ma superare in simulazione non è l'esame. ${official}`,
  realityFail: (official) => `${official} Colma queste lacune prima di prenotare o sostenere l'esame.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Soglia ufficiale ${examName}: ${passingScore}${questionCount ? ` su ${questionCount} domande` : ""}.`,
  officialFallback: (examBody) =>
    `La soglia reale è fissata da ${examBody.replace(/\.+$/, "")}, non da questo obiettivo di esercizio.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Due passi chiari: conferma nel simulatore da ${fullQuestionCount} domande e fissa gli argomenti con ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Due passi chiari: lavora le lacune con ${packName}${packPrice}${packSavings}, poi conferma nel simulatore da ${fullQuestionCount} domande.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Passo successivo: Exam Pass include il simulatore completo, le carte sul sito e il mazzo Anki — conferma nel simulatore da ${fullQuestionCount} domande.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Passo successivo: Exam Pass — lavora le lacune con carte sul sito e mazzo, poi conferma nel simulatore da ${fullQuestionCount} domande.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Passo successivo: mantieni freschi questi argomenti con ${cards}${price} per il giorno dell'esame — e conferma nel simulatore da ${fullQuestionCount} domande.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Passo successivo: lavora questi argomenti con ${cards}${price}, poi conferma nel simulatore da ${fullQuestionCount} domande.`,
  closeNoDeck: (fullQuestionCount) =>
    `Passo successivo: ripeti il simulatore da ${fullQuestionCount} domande dopo un ripasso mirato di questi argomenti.`,
  deckCtaPass: (cards, price) => `Consolidare: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Esercitare argomenti deboli: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % di sconto applicato automaticamente al pagamento — pagamento unico, nessun abbonamento.`,
  mockCtaRetake: (fullQuestionCount) => `Ripeti il simulatore da ${fullQuestionCount} domande`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Ripeti il campione gratuito da ${totalCount} domande`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} il simulatore da ${fullQuestionCount} domande`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} il simulatore da ${fullQuestionCount} domande · ${remaining} tentativ${remaining === 1 ? "o" : "i"} rimast${remaining === 1 ? "o" : "i"}`,
  mockPathConfirm: "Conferma il punteggio",
  mockPathFull: "Simulatore a tempo",
  studyPathPack: "Pacchetto Anki + PDF",
  studyPathFix: "Esercitare argomenti deboli",
  studyPathNext: "Studia ancora",
  samplePhraseFree: (totalCount) => `il diagnostico da ${totalCount} domande`,
  samplePhraseFull: "questo simulatore",
  resultEyebrowFree: "Risultato diagnostico gratuito",
  resultEyebrowFull: "Risultato simulatore",
  resultSectionAria: "Il tuo risultato e il passo successivo",
  scoringAttempt: "Valutazione del tuo tentativo…",
  bankCarouselLead:
    "Ripassa argomenti deboli nella banca domande, poi sblocca simulatori illimitati e il mazzo con Exam Pass.",
  continueBank: "Continua la banca domande",
  previewBank: "Studia come flashcard (anteprima gratuita)",
  seeDeckDetails: "Vedi contenuto del mazzo",
  startingMock: "Avvio…",
  verdictAtOrAbove: (threshold) => `All'obiettivo ${threshold} % o sopra`,
  verdictBelow: (threshold) => `Sotto l'obiettivo ${threshold} %`,
  freeDiagnosticEyebrow: "Diagnostico gratuito · lettura rapida",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Report apprendimento" : "Report esame"} · verdetto di preparazione`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} corrette · ${score} % · obiettivo ${threshold} %`,
  topicScoresHeading: "Punteggi per argomento",
  topicTableTopic: "Argomento",
  topicTableQuestions: "Domande",
  topicTableAccuracy: "Precisione",
  topicTableStatus: "Stato",
  repairPlanHeading: "Piano di ripasso",
  repairPriority: (n) => `Priorità ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs obiettivo ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Prima la lacuna maggiore: ripassa gli argomenti deboli sopra con la preparazione collegata ",
  repairPlanFooterAfter: ", poi ripeti questo simulatore in 3–7 giorni.",
  pacingHeading: "Ritmo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "in anticipo",
      on_pace: "nel ritmo",
      behind: "in ritardo",
      very_slow: "troppo lento",
    };
    return `Media ${averageSeconds} s per domanda, consigliato ${recommendedSeconds} s · stato: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Sei stato più veloce del ritmo consigliato. Utile il giorno dell'esame se non salti le domande difficili.",
      on_pace: "Il tuo ritmo è vicino a quello consigliato per l'esame.",
      behind:
        "Sei stato un po' più lento del ritmo consigliato. Allenati a tempo per lasciare margine di revisione.",
      very_slow:
        "Il ritmo era molto sotto il tempo ufficiale. Le domande non risposte limitano il punteggio anche con buone conoscenze.",
    };
    return notes[status];
  },
  sessionModeHeading: "Modalità sessione",
  sessionModeLearnBody:
    "La modalità Apprendimento non era a tempo e dava feedback immediato dopo ogni risposta. Il ritmo d'esame non viene valutato in questo tentativo — usa la modalità Esame per un diagnostico a tempo.",
  resultsFooterDisclaimer:
    "Questo è un diagnostico di preparazione indipendente di UniPrep2Go. Non è materiale ufficiale né garantisce la certificazione o il superamento dell'esame.",
  strikethroughWasLabel: "Prima ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Lavora ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Lavora gli argomenti deboli prima di ripetere${priceSuffix}`,
  questionReviewHeading: "Revisione domande",
  handoffCloseGaps: (deckShortName) => `Colma le lacune con ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Mantieni il ritmo con ${deckShortName}`,
  handoffGapsBody:
    "Il tuo punteggio mostra lacune che questo report non corregge da solo. Ripasso quotidiano mirato sugli stessi argomenti — poi ripeti questo simulatore in 3–7 giorni.",
  handoffMomentumBody:
    "Senza ripasso, un buon risultato svanisce in pochi giorni. Mantieni il richiamo quotidiano sugli argomenti sbagliati per il giorno dell'esame.",
  handoffFixWeakDeck: "Lavora gli argomenti deboli prima di ripetere",
  handoffOpenDeck: "Apri il mazzo di preparazione collegato",
  handoffViewWeakTopics: "Vedi argomenti deboli nel mazzo",
  handoffViewDeck: "Dettagli mazzo",
  handoffRetake: "Ripeti questo simulatore",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Passo consigliato: lavora ${weakLabel ?? "i tuoi argomenti più deboli"} con ${deckShortName}, poi ripeti in 3–7 giorni.`,
  fullStudySystemEyebrow: "Sistema di studio completo",
  freeDoneShort: (fullQuestionCount) =>
    `Diagnostico gratuito completato. Simulatore da ${fullQuestionCount} domande e tentativi illimitati: Exam Pass ${EXAM_PASS_PRICE_USD} $ a vita.`,
  freeDoneFull: `Simulatore gratuito completato. Tentativi illimitati per questo esame: Exam Pass ${EXAM_PASS_PRICE_USD} $ a vita.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Campione gratuito da ${freeCount} domande completato. Exam Pass sblocca il simulatore da ${fullQuestionCount} domande, il punteggio di preparazione e tutte le spiegazioni degli errori: ${examPassOffer}. Puoi ripetere il campione gratuito quando vuoi.`,
  freeFinishedFull: (examPassOffer) =>
    `Domande gratuite completate. Exam Pass sblocca punteggio di preparazione e tutte le spiegazioni: ${examPassOffer}.`,
  topicStatusStrong: "Solido",
  topicStatusOnTrack: "In obiettivo",
  topicStatusWeak: "Debole",
  topicStatusCritical: "Critico",
  reviewCorrectTag: "Corretta",
  reviewIncorrectTag: "Errata",
  reviewNoAnswer: "Nessuna risposta",
  reviewCorrectAnswerLabel: "Risposta corretta:",
  reviewYourAnswerLabel: "La tua risposta:",
};
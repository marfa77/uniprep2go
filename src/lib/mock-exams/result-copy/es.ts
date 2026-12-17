import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const ES: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Demasiadas pocas preguntas para juzgar",
    needs_work: "Necesita trabajo",
    borderline: "En el límite",
    on_track: "En objetivo",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} por tema` : `${min}–${max} por tema`;
    return `Basado en ${totalCount} preguntas (${perTopic}) — lectura rápida, no un veredicto. Haz el simulacro completo de ${fullQuestionCount} preguntas para una puntuación fiable por tema.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Ningún tema quedó por debajo del objetivo en esta muestra — confírmalo en el simulacro completo de ${fullQuestionCount} preguntas.`,
  gapLineSome: (gaps) =>
    `Tu mayor brecha${gaps.length === 1 ? "" : "s"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Has sacado ${score} % — en o por encima del objetivo ${threshold} % en el diagnóstico de ${totalCount} preguntas.`,
  headlinePassFull: (score) => `Has sacado ${score} % — APROBADO en este simulacro.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Has sacado ${score} % — en el límite en ${isFree ? `el diagnóstico de ${totalCount} preguntas` : "este simulacro"}, aún no es seguro.`,
  headlineFail: (score, threshold) =>
    `Has sacado ${score} % — por debajo del objetivo de preparación ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Pero ${totalCount} preguntas son una muestra, no el examen. ${official}`,
  realityPassFull: (official) => `Pero aprobar en práctica no es el examen. ${official}`,
  realityFail: (official) => `${official} Cierra estas brechas antes de reservar o presentarte.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Nota oficial de ${examName}: ${passingScore}${questionCount ? ` en ${questionCount} preguntas` : ""}.`,
  officialFallback: (examBody) =>
    `La nota real la fija ${examBody.replace(/\.+$/, "")}, no este objetivo de práctica.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dos pasos claros: confirma en el simulacro de ${fullQuestionCount} preguntas y fija los temas con ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dos pasos claros: trabaja las brechas con ${packName}${packPrice}${packSavings} y confirma en el simulacro de ${fullQuestionCount} preguntas.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Siguiente paso: Exam Pass incluye el simulacro completo, tarjetas en el sitio y el mazo Anki — confirma en el simulacro de ${fullQuestionCount} preguntas.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Siguiente paso: Exam Pass — trabaja brechas con tarjetas en el sitio y el mazo, luego confirma en el simulacro de ${fullQuestionCount} preguntas.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Siguiente paso: mantén frescos estos temas con ${cards}${price} para el día del examen — y confirma en el simulacro de ${fullQuestionCount} preguntas.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Siguiente paso: trabaja estos temas con ${cards}${price} y confirma en el simulacro de ${fullQuestionCount} preguntas.`,
  closeNoDeck: (fullQuestionCount) =>
    `Siguiente paso: repite el simulacro de ${fullQuestionCount} preguntas tras repasar estos temas.`,
  deckCtaPass: (cards, price) => `Consolidar: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Trabajar temas débiles: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % de descuento aplicado automáticamente al pagar — pago único, sin suscripción.`,
  mockCtaRetake: (fullQuestionCount) => `Repetir el simulacro de ${fullQuestionCount} preguntas`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Repetir la muestra gratuita de ${totalCount} preguntas`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} el simulacro de ${fullQuestionCount} preguntas`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} el simulacro de ${fullQuestionCount} preguntas · ${remaining} intento${remaining === 1 ? "" : "s"} restante${remaining === 1 ? "" : "s"}`,
  mockPathConfirm: "Confirmar la puntuación",
  mockPathFull: "Simulacro cronometrado",
  studyPathPack: "Pack Anki + PDF",
  studyPathFix: "Trabajar temas débiles",
  studyPathNext: "Seguir estudiando",
  samplePhraseFree: (totalCount) => `el diagnóstico de ${totalCount} preguntas`,
  samplePhraseFull: "este simulacro",
  resultEyebrowFree: "Resultado del diagnóstico gratuito",
  resultEyebrowFull: "Resultado del simulacro",
  resultSectionAria: "Tu resultado y siguiente paso",
  scoringAttempt: "Corrigiendo tu intento…",
  bankCarouselLead:
    "Repasa temas débiles en el banco de preguntas y desbloquea simulacros ilimitados y el mazo con Exam Pass.",
  continueBank: "Continuar el banco de preguntas",
  previewBank: "Estudiar en flashcards (vista previa gratuita)",
  seeDeckDetails: "Ver contenido del mazo",
  startingMock: "Iniciando…",
  verdictAtOrAbove: (threshold) => `En o por encima del objetivo ${threshold} %`,
  verdictBelow: (threshold) => `Por debajo del objetivo ${threshold} %`,
  freeDiagnosticEyebrow: "Diagnóstico gratuito · lectura rápida",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Informe de aprendizaje" : "Informe de examen"} · veredicto de preparación`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} correctas · ${score} % · objetivo ${threshold} %`,
  topicScoresHeading: "Puntuación por tema",
  topicTableTopic: "Tema",
  topicTableQuestions: "Preguntas",
  topicTableAccuracy: "Precisión",
  topicTableStatus: "Estado",
  repairPlanHeading: "Plan de repaso",
  repairPriority: (n) => `Prioridad ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs objetivo ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Empieza por la mayor brecha: repasa los temas débiles arriba con la preparación vinculada ",
  repairPlanFooterAfter: ", luego repite este simulacro en 3–7 días.",
  pacingHeading: "Ritmo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "por delante",
      on_pace: "al ritmo",
      behind: "retrasado",
      very_slow: "demasiado lento",
    };
    return `Media ${averageSeconds} s por pregunta, recomendado ${recommendedSeconds} s · estado: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Fuiste más rápido que el ritmo recomendado. Útil el día del examen si no sacrificas precisión en preguntas difíciles.",
      on_pace: "Tu ritmo se acerca al recomendado para el examen.",
      behind:
        "Fuiste algo más lento que el ritmo recomendado. Practica con cronómetro para dejar margen de revisión.",
      very_slow:
        "Tu ritmo estuvo muy por debajo del tiempo oficial. Las preguntas sin responder limitan la nota aunque domines el contenido.",
    };
    return notes[status];
  },
  sessionModeHeading: "Modo de sesión",
  sessionModeLearnBody:
    "El modo Aprendizaje no tenía cronómetro y daba feedback al instante tras cada respuesta. El ritmo de examen no se puntúa en este intento — usa el modo Examen para un diagnóstico cronometrado.",
  resultsFooterDisclaimer:
    "Este es un diagnóstico de preparación independiente de UniPrep2Go. No es material oficial ni otorga certificación ni garantiza aprobar el examen.",
  strikethroughWasLabel: "Antes ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Trabajar ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Trabajar temas débiles antes de repetir${priceSuffix}`,
  questionReviewHeading: "Revisión de preguntas",
  handoffCloseGaps: (deckShortName) => `Cierra tus brechas con ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Mantén el impulso con ${deckShortName}`,
  handoffGapsBody:
    "Tu puntuación muestra brechas que este informe no corrige solo. Repaso diario dirigido en los mismos temas — luego repite este simulacro en 3–7 días.",
  handoffMomentumBody:
    "Sin repaso, una buena nota se pierde en días. Mantén la memoria en los temas fallados para sostenerla el día del examen.",
  handoffFixWeakDeck: "Trabajar temas débiles antes de repetir",
  handoffOpenDeck: "Abrir mazo de preparación vinculado",
  handoffViewWeakTopics: "Ver temas débiles en el mazo",
  handoffViewDeck: "Detalles del mazo",
  handoffRetake: "Repetir este simulacro",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Siguiente paso recomendado: trabaja ${weakLabel ?? "tus temas más débiles"} con ${deckShortName} y repite en 3–7 días.`,
  fullStudySystemEyebrow: "Sistema de estudio completo",
  freeDoneShort: (fullQuestionCount) =>
    `Diagnóstico gratuito terminado. Simulacro de ${fullQuestionCount} preguntas e intentos ilimitados: Exam Pass ${EXAM_PASS_PRICE_USD} $ de por vida.`,
  freeDoneFull: `Simulacro gratuito terminado. Intentos ilimitados para este examen: Exam Pass ${EXAM_PASS_PRICE_USD} $ de por vida.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Muestra gratuita de ${freeCount} preguntas terminada. Exam Pass desbloquea el simulacro de ${fullQuestionCount} preguntas, la puntuación de preparación y todas las explicaciones de errores: ${examPassOffer}. Puedes repetir la muestra gratuita cuando quieras.`,
  freeFinishedFull: (examPassOffer) =>
    `Preguntas gratuitas terminadas. Exam Pass desbloquea la puntuación de preparación y todas las explicaciones: ${examPassOffer}.`,
  topicStatusStrong: "Sólido",
  topicStatusOnTrack: "En objetivo",
  topicStatusWeak: "Débil",
  topicStatusCritical: "Crítico",
  reviewCorrectTag: "Correcta",
  reviewIncorrectTag: "Incorrecta",
  reviewNoAnswer: "Sin respuesta",
  reviewCorrectAnswerLabel: "Respuesta correcta:",
  reviewYourAnswerLabel: "Tu respuesta:",
};
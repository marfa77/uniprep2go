import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const PT: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Poucas perguntas para avaliar",
    needs_work: "Precisa de trabalho",
    borderline: "No limite",
    on_track: "No objetivo",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} por tema` : `${min}–${max} por tema`;
    return `Com base em ${totalCount} perguntas (${perTopic}) — leitura rápida, não um veredicto. Faça o simulador completo de ${fullQuestionCount} perguntas para uma pontuação fiável por tema.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Nenhum tema ficou abaixo do objetivo nesta amostra — confirme no simulador completo de ${fullQuestionCount} perguntas.`,
  gapLineSome: (gaps) =>
    `A sua maior lacuna${gaps.length === 1 ? "" : "s"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Obteve ${score} % — no objetivo ${threshold} % ou acima no diagnóstico de ${totalCount} perguntas.`,
  headlinePassFull: (score) => `Obteve ${score} % — APROVADO neste simulador.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Obteve ${score} % — no limite em ${isFree ? `diagnóstico de ${totalCount} perguntas` : "este simulador"}, ainda não seguro.`,
  headlineFail: (score, threshold) =>
    `Obteve ${score} % — abaixo do objetivo de preparação ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Mas ${totalCount} perguntas são uma amostra, não o exame. ${official}`,
  realityPassFull: (official) => `Mas passar na prática não é o exame. ${official}`,
  realityFail: (official) => `${official} Feche estas lacunas antes de marcar ou fazer o exame.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Nota oficial ${examName}: ${passingScore}${questionCount ? ` em ${questionCount} perguntas` : ""}.`,
  officialFallback: (examBody) =>
    `A nota real é definida por ${examBody.replace(/\.+$/, "")}, não por este objetivo de prática.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dois passos claros: confirme no simulador de ${fullQuestionCount} perguntas e fixe os temas com ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dois passos claros: trabalhe lacunas com ${packName}${packPrice}${packSavings}, depois confirme no simulador de ${fullQuestionCount} perguntas.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Próximo passo: Exam Pass inclui o simulador completo, cartões no site e o baralho Anki — confirme no simulador de ${fullQuestionCount} perguntas.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Próximo passo: Exam Pass — trabalhe lacunas com cartões no site e baralho, depois confirme no simulador de ${fullQuestionCount} perguntas.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Próximo passo: mantenha estes temas frescos com ${cards}${price} para o dia do exame — e confirme no simulador de ${fullQuestionCount} perguntas.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Próximo passo: trabalhe estes temas com ${cards}${price}, depois confirme no simulador de ${fullQuestionCount} perguntas.`,
  closeNoDeck: (fullQuestionCount) =>
    `Próximo passo: repita o simulador de ${fullQuestionCount} perguntas após rever estes temas.`,
  deckCtaPass: (cards, price) => `Consolidar: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Trabalhar temas fracos: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % de desconto aplicado automaticamente no pagamento — pagamento único, sem subscrição.`,
  mockCtaRetake: (fullQuestionCount) => `Repetir o simulador de ${fullQuestionCount} perguntas`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Repetir a amostra gratuita de ${totalCount} perguntas`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} o simulador de ${fullQuestionCount} perguntas`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} o simulador de ${fullQuestionCount} perguntas · ${remaining} tentativa${remaining === 1 ? "" : "s"} restante${remaining === 1 ? "" : "s"}`,
  mockPathConfirm: "Confirmar a pontuação",
  mockPathFull: "Simulador cronometrado",
  studyPathPack: "Pack Anki + PDF",
  studyPathFix: "Trabalhar temas fracos",
  studyPathNext: "Continuar a estudar",
  samplePhraseFree: (totalCount) => `o diagnóstico de ${totalCount} perguntas`,
  samplePhraseFull: "este simulador",
  resultEyebrowFree: "Resultado do diagnóstico gratuito",
  resultEyebrowFull: "Resultado do simulador",
  resultSectionAria: "O seu resultado e próximo passo",
  scoringAttempt: "A corrigir a sua tentativa…",
  bankCarouselLead:
    "Reveja temas fracos no banco de perguntas e desbloqueie simuladores ilimitados e o baralho com Exam Pass.",
  continueBank: "Continuar o banco de perguntas",
  previewBank: "Estudar em flashcards (pré-visualização gratuita)",
  seeDeckDetails: "Ver conteúdo do baralho",
  startingMock: "A iniciar…",
  verdictAtOrAbove: (threshold) => `No objetivo ${threshold} % ou acima`,
  verdictBelow: (threshold) => `Abaixo do objetivo ${threshold} %`,
  freeDiagnosticEyebrow: "Diagnóstico gratuito · leitura rápida",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Relatório de aprendizagem" : "Relatório de exame"} · veredicto de preparação`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} corretas · ${score} % · objetivo ${threshold} %`,
  topicScoresHeading: "Pontuação por tema",
  topicTableTopic: "Tema",
  topicTableQuestions: "Perguntas",
  topicTableAccuracy: "Precisão",
  topicTableStatus: "Estado",
  repairPlanHeading: "Plano de revisão",
  repairPriority: (n) => `Prioridade ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs objetivo ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Comece pela maior lacuna: reveja os temas fracos acima com a preparação ligada ",
  repairPlanFooterAfter: ", depois repita este simulador em 3–7 dias.",
  pacingHeading: "Ritmo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "adiantado",
      on_pace: "no ritmo",
      behind: "atrasado",
      very_slow: "demasiado lento",
    };
    return `Média ${averageSeconds} s por pergunta, recomendado ${recommendedSeconds} s · estado: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Foi mais rápido do que o ritmo recomendado. Útil no dia do exame se não descuidar perguntas difíceis.",
      on_pace: "O seu ritmo está próximo do recomendado para o exame.",
      behind:
        "Foi um pouco mais lento do que o recomendado. Treine com cronómetro para ter tempo de revisão.",
      very_slow:
        "O ritmo ficou muito abaixo do tempo oficial. Perguntas por responder limitam a nota mesmo com bom conhecimento.",
    };
    return notes[status];
  },
  sessionModeHeading: "Modo de sessão",
  sessionModeLearnBody:
    "O modo Aprendizagem não era cronometrado e dava feedback imediato após cada resposta. O ritmo de exame não é avaliado nesta tentativa — use o modo Exame para um diagnóstico cronometrado.",
  resultsFooterDisclaimer:
    "Este é um diagnóstico de preparação independente da UniPrep2Go. Não é material oficial nem garante certificação ou aprovação no exame.",
  strikethroughWasLabel: "Antes ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Trabalhar ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Trabalhar temas fracos antes de repetir${priceSuffix}`,
  questionReviewHeading: "Revisão de perguntas",
  handoffCloseGaps: (deckShortName) => `Feche lacunas com ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Mantenha o ritmo com ${deckShortName}`,
  handoffGapsBody:
    "A sua pontuação mostra lacunas que este relatório não corrige sozinho. Revisão diária dirigida nos mesmos temas — depois repita este simulador em 3–7 dias.",
  handoffMomentumBody:
    "Sem revisão, uma boa nota perde-se em dias. Mantenha a memória nos temas falhados para o dia do exame.",
  handoffFixWeakDeck: "Trabalhar temas fracos antes de repetir",
  handoffOpenDeck: "Abrir baralho de preparação ligado",
  handoffViewWeakTopics: "Ver temas fracos no baralho",
  handoffViewDeck: "Detalhes do baralho",
  handoffRetake: "Repetir este simulador",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Passo recomendado: trabalhe ${weakLabel ?? "os seus temas mais fracos"} com ${deckShortName}, depois repita em 3–7 dias.`,
  fullStudySystemEyebrow: "Sistema de estudo completo",
  freeDoneShort: (fullQuestionCount) =>
    `Diagnóstico gratuito concluído. Simulador de ${fullQuestionCount} perguntas e tentativas ilimitadas: Exam Pass ${EXAM_PASS_PRICE_USD} $ vitalício.`,
  freeDoneFull: `Simulador gratuito concluído. Tentativas ilimitadas para este exame: Exam Pass ${EXAM_PASS_PRICE_USD} $ vitalício.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Amostra gratuita de ${freeCount} perguntas concluída. Exam Pass desbloqueia o simulador de ${fullQuestionCount} perguntas, a pontuação de preparação e todas as explicações de erros: ${examPassOffer}. Pode repetir a amostra gratuita quando quiser.`,
  freeFinishedFull: (examPassOffer) =>
    `Perguntas gratuitas concluídas. Exam Pass desbloqueia pontuação de preparação e todas as explicações: ${examPassOffer}.`,
  topicStatusStrong: "Sólido",
  topicStatusOnTrack: "No objetivo",
  topicStatusWeak: "Fraco",
  topicStatusCritical: "Crítico",
  reviewCorrectTag: "Correta",
  reviewIncorrectTag: "Incorreta",
  reviewNoAnswer: "Sem resposta",
  reviewCorrectAnswerLabel: "Resposta correta:",
  reviewYourAnswerLabel: "A sua resposta:",
};
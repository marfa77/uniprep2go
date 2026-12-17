import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const CS: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Příliš málo otázek pro hodnocení",
    needs_work: "Je potřeba procvičit",
    borderline: "Na hraně",
    on_track: "V cíli",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} na téma` : `${min}–${max} na téma`;
    return `Na základě ${totalCount} otázek (${perTopic}) — rychlý přehled, ne verdikt. Absolvujte celý simulátor ${fullQuestionCount} otázek pro spolehlivé skóre podle témat.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `V tomto výběru žádné téma nebylo pod cílem — ověřte to v celém simulátoru ${fullQuestionCount} otázek.`,
  gapLineSome: (gaps) =>
    `Vaše největší mez${gaps.length === 1 ? "era" : "ery"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Máte ${score} % — na cíli ${threshold} % nebo nad ním v diagnostice ${totalCount} otázek.`,
  headlinePassFull: (score) => `Máte ${score} % — PROŠLI jste tímto simulátorem.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Máte ${score} % — na hraně u ${isFree ? `diagnostiky ${totalCount} otázek` : "tohoto simulátoru"}, ještě to není jisté.`,
  headlineFail: (score, threshold) =>
    `Máte ${score} % — pod přípravným cílem ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Ale ${totalCount} otázek je výběr, ne zkouška. ${official}`,
  realityPassFull: (official) => `Ale úspěch v cvičení není zkouška. ${official}`,
  realityFail: (official) => `${official} Před přihlášením nebo složením zkoušky tyto mezery uzavřete.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Oficiální hranice úspěchu ${examName}: ${passingScore}${questionCount ? ` při ${questionCount} otázkách` : ""}.`,
  officialFallback: (examBody) =>
    `Skutečnou hranici stanovuje ${examBody.replace(/\.+$/, "")}, ne tento cvičný cíl.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dva jasné kroky: ověřte v simulátoru ${fullQuestionCount} otázek a utužte témata balíčkem ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dva jasné kroky: procvičte mezery balíčkem ${packName}${packPrice}${packSavings}, pak ověřte v simulátoru ${fullQuestionCount} otázek.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Další krok: Exam Pass zahrnuje celý simulátor, kartičky na webu a Anki deck — ověřte v simulátoru ${fullQuestionCount} otázek.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Další krok: Exam Pass — procvičte mezery kartičkami na webu a deckem, pak ověřte v simulátoru ${fullQuestionCount} otázek.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Další krok: udržujte tato témata čerstvá s ${cards}${price} do dne zkoušky — a ověřte v simulátoru ${fullQuestionCount} otázek.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Další krok: procvičte právě tato témata s ${cards}${price}, pak ověřte v simulátoru ${fullQuestionCount} otázek.`,
  closeNoDeck: (fullQuestionCount) =>
    `Další krok: po cílené opakování těchto témat znovu absolvujte simulátor ${fullQuestionCount} otázek.`,
  deckCtaPass: (cards, price) => `Upevnit: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Procvičit slabá témata: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % sleva se uplatní automaticky při platbě — jednorázová platba, bez předplatného.`,
  mockCtaRetake: (fullQuestionCount) => `Zopakovat simulátor ${fullQuestionCount} otázek`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Zopakovat bezplatný výběr ${totalCount} otázek`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} simulátor ${fullQuestionCount} otázek`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} simulátor ${fullQuestionCount} otázek · zbývá ${remaining} ${remaining === 1 ? "pokus" : remaining < 5 ? "pokusy" : "pokusů"}`,
  mockPathConfirm: "Potvrdit skóre",
  mockPathFull: "Časovaný simulátor",
  studyPathPack: "Balíček Anki + PDF",
  studyPathFix: "Procvičit slabá témata",
  studyPathNext: "Pokračovat ve studiu",
  samplePhraseFree: (totalCount) => `diagnostice ${totalCount} otázek`,
  samplePhraseFull: "tomto simulátoru",
  resultEyebrowFree: "Výsledek bezplatné diagnostiky",
  resultEyebrowFull: "Výsledek simulátoru",
  resultSectionAria: "Váš výsledek a další krok",
  scoringAttempt: "Vyhodnocování pokusu…",
  bankCarouselLead:
    "Procvičujte slabá témata v banku otázek a odemkněte neomezené simulátory i deck s Exam Pass.",
  continueBank: "Pokračovat v bance otázek",
  previewBank: "Studovat jako kartičky (bezplatná ukázka)",
  seeDeckDetails: "Zobrazit obsah decku",
  startingMock: "Spouštění…",
  verdictAtOrAbove: (threshold) => `Na cíli ${threshold} % nebo nad ním`,
  verdictBelow: (threshold) => `Pod cílem ${threshold} %`,
  freeDiagnosticEyebrow: "Bezplatná diagnostika · rychlý přehled",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Zpráva z učení" : "Zpráva ze zkoušky"} · verdikt připravenosti`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} správně · ${score} % · cíl ${threshold} %`,
  topicScoresHeading: "Skóre podle témat",
  topicTableTopic: "Téma",
  topicTableQuestions: "Otázky",
  topicTableAccuracy: "Přesnost",
  topicTableStatus: "Stav",
  repairPlanHeading: "Plán nápravy",
  repairPriority: (n) => `Priorita ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs cíl ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Začněte největší mezerou: zopakujte slabá témata výše s propojenou přípravou ",
  repairPlanFooterAfter: ", pak tento simulátor znovu za 3–7 dní.",
  pacingHeading: "Tempo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "před plánem",
      on_pace: "v tempu",
      behind: "pozadu",
      very_slow: "příliš pomalé",
    };
    return `Průměr ${averageSeconds} s na otázku, doporučeno ${recommendedSeconds} s · stav: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Byli jste rychlejší než doporučené tempo. Užitečné v den zkoušky, pokud nevynecháte obtížné otázky.",
      on_pace: "Vaše tempo je blízko doporučenému tempu zkoušky.",
      behind:
        "Byli jste o něco pomalejší než doporučeno. Cvičte na čas, abyste měli rezervu na kontrolu.",
      very_slow:
        "Vaše tempo bylo výrazně pod oficiálním časem. Nevyplněné otázky omezují skóre i při dobrých znalostech.",
    };
    return notes[status];
  },
  sessionModeHeading: "Režim relace",
  sessionModeLearnBody:
    "Režim učení nebyl časovaný a po každé odpovědi dával okamžitou zpětnou vazbu. Tempo zkoušky se u tohoto pokusu nehodnotí — pro časovanou diagnostiku použijte režim zkoušky.",
  resultsFooterDisclaimer:
    "Toto je nezávislá diagnostika připravenosti od UniPrep2Go. Není to oficiální materiál — neposkytuje certifikaci ani záruku úspěchu u zkoušky.",
  strikethroughWasLabel: "Dříve ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Procvičit ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Procvičit slabá témata před opakováním${priceSuffix}`,
  questionReviewHeading: "Přehled otázek",
  handoffCloseGaps: (deckShortName) => `Uzavřete mezery s ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Udržte tempo s ${deckShortName}`,
  handoffGapsBody:
    "Vaše skóre ukazuje mezery, které tento report sám neuzavře. Každodenní cílená opakování stejných témat — pak tento simulátor znovu za 3–7 dní.",
  handoffMomentumBody:
    "Bez opakování dobré skóre během pár dní vyprchá. Udržujte denní opakování s rozestupy u vynechaných témat do dne zkoušky.",
  handoffFixWeakDeck: "Procvičit slabá témata před opakováním",
  handoffOpenDeck: "Otevřít propojený přípravný deck",
  handoffViewWeakTopics: "Zobrazit slabá témata v decku",
  handoffViewDeck: "Podrobnosti decku",
  handoffRetake: "Zopakovat tento simulátor",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Doporučený další krok: procvičte ${weakLabel ?? "svá nejslabší témata"} s ${deckShortName}, pak zopakujte za 3–7 dní.`,
  fullStudySystemEyebrow: "Celý studijní systém",
  freeDoneShort: (fullQuestionCount) =>
    `Bezplatná diagnostika dokončena. Simulátor ${fullQuestionCount} otázek a neomezená opakování: Exam Pass ${EXAM_PASS_PRICE_USD} $ navždy.`,
  freeDoneFull: `Bezplatný simulátor dokončen. Neomezená opakování pro tuto zkoušku: Exam Pass ${EXAM_PASS_PRICE_USD} $ navždy.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Bezplatný výběr ${freeCount} otázek dokončen. Exam Pass odemkne simulátor ${fullQuestionCount} otázek, skóre připravenosti a všechna vysvětlení chyb: ${examPassOffer}. Bezplatný výběr můžete kdykoli zopakovat.`,
  freeFinishedFull: (examPassOffer) =>
    `Bezplatné otázky dokončeny. Exam Pass odemkne skóre připravenosti a všechna vysvětlení: ${examPassOffer}.`,
  topicStatusStrong: "Silné",
  topicStatusOnTrack: "V cíli",
  topicStatusWeak: "Slabé",
  topicStatusCritical: "Kritické",
  reviewCorrectTag: "Správně",
  reviewIncorrectTag: "Špatně",
  reviewNoAnswer: "Bez odpovědi",
  reviewCorrectAnswerLabel: "Správná odpověď:",
  reviewYourAnswerLabel: "Vaše odpověď:",
};
import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const PL: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Za mało pytań, by ocenić",
    needs_work: "Do poprawy",
    borderline: "Na granicy",
    on_track: "W normie",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} na temat` : `${min}–${max} na temat`;
    return `Na podstawie ${totalCount} pytań (${perTopic}) — szybki przegląd, nie werdykt. Zrób pełny symulator ${fullQuestionCount} pytań, żeby uzyskać wiarygodne wyniki według tematów.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `W tej próbce żaden temat nie był poniżej celu — sprawdź w pełnym symulatorze ${fullQuestionCount} pytań.`,
  gapLineSome: (gaps) =>
    `Twoja największa luka${gaps.length === 1 ? "" : "i"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Masz ${score} % — na poziomie celu ${threshold} % lub powyżej w diagnostyce ${totalCount} pytań.`,
  headlinePassFull: (score) => `Masz ${score} % — ZALICZONE w tym symulatorze.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Masz ${score} % — strefa graniczna w ${isFree ? `diagnostyce ${totalCount} pytań` : "tym symulatorze"}, jeszcze nie na pewno.`,
  headlineFail: (score, threshold) =>
    `Masz ${score} % — poniżej celu przygotowawczego ${threshold} %.`,
  realityPassFree: (totalCount, official) =>
    `Ale ${totalCount} pytań to próbka, nie egzamin. ${official}`,
  realityPassFull: (official) => `Ale zdanie na ćwiczeniach to nie jest egzamin. ${official}`,
  realityFail: (official) => `${official} Uzupełnij te luki, zanim się zapiszesz lub podejdziesz do egzaminu.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Oficjalny próg zdania ${examName}: ${passingScore}${questionCount ? ` przy ${questionCount} pytaniach` : ""}.`,
  officialFallback: (examBody) =>
    `Rzeczywisty próg ustala ${examBody.replace(/\.+$/, "")}, a nie ten cel ćwiczeniowy.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dwa jasne kroki: potwierdź w symulatorze ${fullQuestionCount} pytań i utrwal tematy pakietem ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Dwa jasne kroki: ćwicz luki pakietem ${packName}${packPrice}${packSavings}, potem potwierdź w symulatorze ${fullQuestionCount} pytań.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Następny krok: Exam Pass obejmuje pełny symulator, fiszki na stronie i talię Anki — potwierdź w symulatorze ${fullQuestionCount} pytań.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Następny krok: Exam Pass — ćwicz luki fiszkami na stronie i talią, potem potwierdź w symulatorze ${fullQuestionCount} pytań.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Następny krok: utrzymuj te tematy świeże dzięki ${cards}${price} do dnia egzaminu — i potwierdź w symulatorze ${fullQuestionCount} pytań.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Następny krok: przećwicz dokładnie te tematy z ${cards}${price}, potem potwierdź w symulatorze ${fullQuestionCount} pytań.`,
  closeNoDeck: (fullQuestionCount) =>
    `Następny krok: powtórz symulator ${fullQuestionCount} pytań po ukierunkowanej powtórce tych tematów.`,
  deckCtaPass: (cards, price) => `Utrwalić: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Ćwicz słabe tematy: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % zniżki naliczane automatycznie przy płatności — jednorazowa opłata, bez subskrypcji.`,
  mockCtaRetake: (fullQuestionCount) => `Powtórz symulator ${fullQuestionCount} pytań`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Powtórz darmową próbkę ${totalCount} pytań`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} symulator ${fullQuestionCount} pytań`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} symulator ${fullQuestionCount} pytań · zostało ${remaining} ${remaining === 1 ? "próba" : remaining < 5 ? "próby" : "prób"}`,
  mockPathConfirm: "Potwierdź wynik",
  mockPathFull: "Symulator na czas",
  studyPathPack: "Pakiet Anki + PDF",
  studyPathFix: "Ćwicz słabe tematy",
  studyPathNext: "Kontynuuj naukę",
  samplePhraseFree: (totalCount) => `diagnostyce ${totalCount} pytań`,
  samplePhraseFull: "tym symulatorze",
  resultEyebrowFree: "Wynik darmowej diagnostyki",
  resultEyebrowFull: "Wynik symulatora",
  resultSectionAria: "Twój wynik i następny krok",
  scoringAttempt: "Ocenianie próby…",
  bankCarouselLead:
    "Ćwicz słabe tematy w banku pytań, a potem odblokuj nieograniczone symulatory i talię dzięki Exam Pass.",
  continueBank: "Kontynuuj bank pytań",
  previewBank: "Ucz się na fiszkach (darmowy podgląd)",
  seeDeckDetails: "Zobacz zawartość talii",
  startingMock: "Uruchamianie…",
  verdictAtOrAbove: (threshold) => `Na poziomie celu ${threshold} % lub powyżej`,
  verdictBelow: (threshold) => `Poniżej celu ${threshold} %`,
  freeDiagnosticEyebrow: "Darmowa diagnostyka · szybki przegląd",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Raport nauki" : "Raport egzaminu"} · werdykt gotowości`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} poprawnych · ${score} % · cel ${threshold} %`,
  topicScoresHeading: "Wyniki według tematów",
  topicTableTopic: "Temat",
  topicTableQuestions: "Pytania",
  topicTableAccuracy: "Trafność",
  topicTableStatus: "Status",
  repairPlanHeading: "Plan naprawczy",
  repairPriority: (n) => `Priorytet ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs cel ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Zacznij od największej luki: powtórz słabe tematy powyżej z powiązaną nauką ",
  repairPlanFooterAfter: ", potem powtórz ten symulator za 3–7 dni.",
  pacingHeading: "Tempo",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "przed planem",
      on_pace: "w tempie",
      behind: "w tyle",
      very_slow: "za wolno",
    };
    return `Średnio ${averageSeconds} s na pytanie, zalecane ${recommendedSeconds} s · status: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Byłeś szybszy niż zalecane tempo. Przydatne w dniu egzaminu, o ile nie pomijasz trudnych pytań.",
      on_pace: "Twoje tempo jest blisko zalecanego tempa egzaminu.",
      behind:
        "Byłeś trochę wolniejszy niż zalecane. Ćwicz na czas, żeby mieć zapas na sprawdzenie odpowiedzi.",
      very_slow:
        "Twoje tempo było wyraźnie poniżej oficjalnego czasu. Nierozwiązane pytania ograniczają wynik nawet przy dobrej wiedzy.",
    };
    return notes[status];
  },
  sessionModeHeading: "Tryb sesji",
  sessionModeLearnBody:
    "Tryb nauki nie był limitowany czasem i dawał natychmiastową informację zwrotną po każdej odpowiedzi. Tempo egzaminu nie jest oceniane w tej próbie — użyj trybu egzaminu do diagnostyki na czas.",
  resultsFooterDisclaimer:
    "To niezależna diagnostyka gotowości od UniPrep2Go. To nie jest oficjalny materiał — nie daje certyfikacji ani gwarancji zdania egzaminu.",
  strikethroughWasLabel: "Wcześniej ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Ćwicz ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Ćwicz słabe tematy przed powtórką${priceSuffix}`,
  questionReviewHeading: "Przegląd pytań",
  handoffCloseGaps: (deckShortName) => `Uzupełnij luki z ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Utrzymaj tempo z ${deckShortName}`,
  handoffGapsBody:
    "Twój wynik pokazuje luki, których ten raport sam nie zamknie. Codzienna, ukierunkowana powtórka tych samych tematów — potem powtórz ten symulator za 3–7 dni.",
  handoffMomentumBody:
    "Bez powtórki dobry wynik znika w kilka dni. Prowadź codzienne powtórki rozłożone w czasie przy pominiętych tematach aż do dnia egzaminu.",
  handoffFixWeakDeck: "Ćwicz słabe tematy przed powtórką",
  handoffOpenDeck: "Otwórz powiązaną talię do nauki",
  handoffViewWeakTopics: "Zobacz słabe tematy w talii",
  handoffViewDeck: "Szczegóły talii",
  handoffRetake: "Powtórz ten symulator",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Zalecany następny krok: przećwicz ${weakLabel ?? "swoje najsłabsze tematy"} z ${deckShortName}, potem powtórz za 3–7 dni.`,
  fullStudySystemEyebrow: "Pełny system nauki",
  freeDoneShort: (fullQuestionCount) =>
    `Darmowa diagnostyka ukończona. Symulator ${fullQuestionCount} pytań i nieograniczone powtórki: Exam Pass ${EXAM_PASS_PRICE_USD} $ na zawsze.`,
  freeDoneFull: `Darmowy symulator ukończony. Nieograniczone powtórki dla tego egzaminu: Exam Pass ${EXAM_PASS_PRICE_USD} $ na zawsze.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Darmowa próbka ${freeCount} pytań ukończona. Exam Pass odblokowuje symulator ${fullQuestionCount} pytań, wynik gotowości i wszystkie wyjaśnienia błędów: ${examPassOffer}. Darmową próbkę możesz powtórzyć w każdej chwili.`,
  freeFinishedFull: (examPassOffer) =>
    `Darmowe pytania ukończone. Exam Pass odblokowuje wynik gotowości i wszystkie wyjaśnienia: ${examPassOffer}.`,
  topicStatusStrong: "Silny",
  topicStatusOnTrack: "W normie",
  topicStatusWeak: "Słaby",
  topicStatusCritical: "Krytyczny",
  reviewCorrectTag: "Poprawnie",
  reviewIncorrectTag: "Błędnie",
  reviewNoAnswer: "Brak odpowiedzi",
  reviewCorrectAnswerLabel: "Poprawna odpowiedź:",
  reviewYourAnswerLabel: "Twoja odpowiedź:",
};
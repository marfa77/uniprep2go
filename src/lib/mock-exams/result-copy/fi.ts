import type { MockResultCopy } from "../mock-result-copy-types";
import { EXAM_PASS_OFFER } from "../exam-pass-buyer";
import { EXAM_PASS_PRICE_USD } from "../exam-pass-buyer";
import type { MockPacingAnalysis } from "../types";

export const FI: MockResultCopy = {
  diagnosticTopicLabels: {
    too_few: "Liian vähän kysymyksiä arviointiin",
    needs_work: "Tarvitsee harjoittelua",
    borderline: "Rajalla",
    on_track: "Tavoitteessa",
  },
  diagnosticSampleNote: (topics, totalCount, fullQuestionCount) => {
    const sizes = topics.map((topic) => topic.total).filter((total) => total > 0);
    const min = sizes.length > 0 ? Math.min(...sizes) : 0;
    const max = sizes.length > 0 ? Math.max(...sizes) : 0;
    const perTopic =
      min === max ? `${min} / aihe` : `${min}–${max} / aihe`;
    return `${totalCount} kysymyksen perusteella (${perTopic}) — nopea silmäys, ei tuomiota. Tee täysi ${fullQuestionCount} kysymyksen simulaattori luotettavia aihekohtaisia tuloksia varten.`;
  },
  gapLineNone: (fullQuestionCount) =>
    `Yksikään aihe ei jäänyt tavoitteen alle tässä otoksessa — varmista täydessä ${fullQuestionCount} kysymyksen simulaattorissa.`,
  gapLineSome: (gaps) =>
    `${gaps.length === 1 ? "Suurin puute" : "Suurimmat puutteet"}: ${gaps.join(", ")}.`,
  headlinePassFree: (score, threshold, totalCount) =>
    `Sait ${score} % — tavoitteessa ${threshold} % tai sen yläpuolella ${totalCount} kysymyksen diagnostiikassa.`,
  headlinePassFull: (score) => `Sait ${score} % — LÄPÄISY tässä simulaattorissa.`,
  headlineBorderline: (score, totalCount, isFree) =>
    `Sait ${score} % — rajalla ${isFree ? `${totalCount} kysymyksen diagnostiikassa` : "tässä simulaattorissa"}, ei vielä varmasti.`,
  headlineFail: (score, threshold) =>
    `Sait ${score} % — valmistautumistavoitteen ${threshold} % alapuolella.`,
  realityPassFree: (totalCount, official) =>
    `Mutta ${totalCount} kysymystä on otos, ei koe. ${official}`,
  realityPassFull: (official) => `Mutta läpäisy harjoituksessa ei ole koe. ${official}`,
  realityFail: (official) => `${official} Sulje nämä aukot ennen ilmoittautumista tai koetta.`,
  officialPassLine: (examName, passingScore, questionCount) =>
    `Virallinen läpäisyraja ${examName}: ${passingScore}${questionCount ? ` ${questionCount} kysymyksellä` : ""}.`,
  officialFallback: (examBody) =>
    `Todellisen rajan määrittää ${examBody.replace(/\.+$/, "")}, ei tämä harjoitustavoite.`,
  closePackPass: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Kaksi selkeää askelta: varmista ${fullQuestionCount} kysymyksen simulaattorissa ja vahvista aiheet paketilla ${packName}${packPrice}${packSavings}.`,
  closePackFail: (fullQuestionCount, packName, packPrice, packSavings) =>
    `Kaksi selkeää askelta: harjoittele aukot paketilla ${packName}${packPrice}${packSavings}, varmista sitten ${fullQuestionCount} kysymyksen simulaattorissa.`,
  closeExamPassPass: (fullQuestionCount) =>
    `Seuraava askel: Exam Pass sisältää täyden simulaattorin, kortit sivustolla ja Anki-pakan — varmista ${fullQuestionCount} kysymyksen simulaattorissa.`,
  closeExamPassFail: (fullQuestionCount) =>
    `Seuraava askel: Exam Pass — harjoittele aukot sivuston korteilla ja pakalla, varmista sitten ${fullQuestionCount} kysymyksen simulaattorissa.`,
  closeDeckPass: (fullQuestionCount, cards, price) =>
    `Seuraava askel: pidä nämä aiheet tuoreina pakalla ${cards}${price} koepäivään asti — ja varmista ${fullQuestionCount} kysymyksen simulaattorissa.`,
  closeDeckFail: (fullQuestionCount, cards, price) =>
    `Seuraava askel: harjoittele nämä aiheet pakalla ${cards}${price}, varmista sitten ${fullQuestionCount} kysymyksen simulaattorissa.`,
  closeNoDeck: (fullQuestionCount) =>
    `Seuraava askel: toista ${fullQuestionCount} kysymyksen simulaattori kohdennetun kertauksen jälkeen näistä aiheista.`,
  deckCtaPass: (cards, price) => `Vahvista: ${cards}${price}`,
  deckCtaFail: (cards, price) => `Harjoittele heikkoja aiheita: ${cards}${price}`,
  deckOfferNote: (percentOff) =>
    `${percentOff} % alennus käytössä automaattisesti maksussa — kertamaksu, ei tilausta.`,
  mockCtaRetake: (fullQuestionCount) => `Toista ${fullQuestionCount} kysymyksen simulaattori`,
  mockCtaRetakeFreeSample: (totalCount) =>
    `Toista ilmainen ${totalCount} kysymyksen otos`,
  mockCtaUnlimited: (verb, fullQuestionCount) => `${verb} ${fullQuestionCount} kysymyksen simulaattori`,
  mockCtaAttempts: (verb, fullQuestionCount, remaining) =>
    `${verb} ${fullQuestionCount} kysymyksen simulaattori · ${remaining} yritystä jäljellä`,
  mockPathConfirm: "Vahvista tulos",
  mockPathFull: "Ajastettu simulaattori",
  studyPathPack: "Anki- + PDF-paketti",
  studyPathFix: "Harjoittele heikkoja aiheita",
  studyPathNext: "Jatka opiskelua",
  samplePhraseFree: (totalCount) => `${totalCount} kysymyksen diagnostiikassa`,
  samplePhraseFull: "tässä simulaattorissa",
  resultEyebrowFree: "Ilmaisen diagnostiikan tulos",
  resultEyebrowFull: "Simulaattorin tulos",
  resultSectionAria: "Tuloksesi ja seuraava askel",
  scoringAttempt: "Arvioidaan yritystäsi…",
  bankCarouselLead:
    "Harjoittele heikkoja aiheita kysymyspankissa ja avaa rajattomat simulaattorit ja pakka Exam Passilla.",
  continueBank: "Jatka kysymyspankkia",
  previewBank: "Opiskele flashcardeina (ilmainen esikatselu)",
  seeDeckDetails: "Näytä pakka",
  startingMock: "Käynnistetään…",
  verdictAtOrAbove: (threshold) => `Tavoitteessa ${threshold} % tai yläpuolella`,
  verdictBelow: (threshold) => `Tavoitteen ${threshold} % alapuolella`,
  freeDiagnosticEyebrow: "Ilmainen diagnostiikka · nopea silmäys",
  examReportEyebrow: (mode) =>
    `${mode === "learn" ? "Oppimisraportti" : "Koeraportti"} · valmiustuomio`,
  scoreSummary: (correct, total, score, threshold) =>
    `${correct}/${total} oikein · ${score} % · tavoite ${threshold} %`,
  topicScoresHeading: "Tulokset aiheittain",
  topicTableTopic: "Aihe",
  topicTableQuestions: "Kysymykset",
  topicTableAccuracy: "Tarkkuus",
  topicTableStatus: "Tila",
  repairPlanHeading: "Korjaussuunnitelma",
  repairPriority: (n) => `Prioriteetti ${n}`,
  repairScoreLine: (score, target, action) => `${score} % vs tavoite ${target} % · ${action}`,
  repairPlanFooterBefore:
    "Aloita suurimmasta aukosta: kertaa heikot aiheet yllä linkitetyn valmistautumisen kanssa ",
  repairPlanFooterAfter: ", toista sitten tämä simulaattori 3–7 päivän kuluttua.",
  pacingHeading: "Tahti",
  pacingSummaryLine: (averageSeconds, recommendedSeconds, status) => {
    const labels: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead: "edellä",
      on_pace: "tahdissa",
      behind: "jäljessä",
      very_slow: "liian hidas",
    };
    return `Keskimäärin ${averageSeconds} s / kysymys, suositus ${recommendedSeconds} s · tila: ${labels[status]}`;
  },
  pacingDetailNote: (status) => {
    const notes: Record<MockPacingAnalysis["pacingStatus"], string> = {
      ahead:
        "Olit nopeampi kuin suositeltu tahti. Hyödyllistä koepäivänä, jos et ohita vaikeita kysymyksiä.",
      on_pace: "Tahtisi on lähellä suositeltua koetahtia.",
      behind:
        "Olit hieman hitaampi kuin suositus. Harjoittele aikarajalla, jotta jää aikaa tarkistukseen.",
      very_slow:
        "Tahtisi oli selvästi virallista aikaa alhaisempi. Vastaamattomat kysymykset rajoittavat tulosta hyvästä tiedosta huolimatta.",
    };
    return notes[status];
  },
  sessionModeHeading: "Istuntotila",
  sessionModeLearnBody:
    "Oppimistilassa ei ollut aikarajaa ja palaute tuli heti jokaisen vastauksen jälkeen. Koetahtia ei arvioida tässä yrityksessä — käytä koetilaa ajastettuun diagnostiikkaan.",
  resultsFooterDisclaimer:
    "Tämä on UniPrep2Gon riippumaton valmiusdiagnostiikka. Ei virallista koemateriaalia — ei sertifiointia eikä takuuta kokeen läpäisystä.",
  strikethroughWasLabel: "Ennen ",
  repairCheckoutWithTopics: (topicsShort, priceSuffix) =>
    `Harjoittele ${topicsShort}${priceSuffix}`,
  repairCheckoutBeforeRetake: (priceSuffix) =>
    `Harjoittele heikot aiheet ennen uusintaa${priceSuffix}`,
  questionReviewHeading: "Kysymysten läpikäynti",
  handoffCloseGaps: (deckShortName) => `Sulje aukot pakalla ${deckShortName}`,
  handoffKeepMomentum: (deckShortName) => `Pidä vauhti pakalla ${deckShortName}`,
  handoffGapsBody:
    "Tuloksesi näyttää aukkoja, joita tämä raportti ei yksin sulje. Päivittäinen kohdennettu kertaus samoista aiheista — toista sitten tämä simulaattori 3–7 päivän kuluttua.",
  handoffMomentumBody:
    "Ilman kertausta hyvä tulos haalistuu muutamassa päivässä. Ylläpidä päivittäistä ajoitettua kertausta menneistä aiheista koepäivään asti.",
  handoffFixWeakDeck: "Harjoittele heikot aiheet ennen uusintaa",
  handoffOpenDeck: "Avaa linkitetty valmistautumispakka",
  handoffViewWeakTopics: "Näytä heikot aiheet pakassa",
  handoffViewDeck: "Pakka",
  handoffRetake: "Toista tämä simulaattori",
  handoffRecommend: (weakLabel, deckShortName) =>
    `Suositeltu seuraava askel: harjoittele ${weakLabel ?? "heikoimpia aiheitasi"} pakalla ${deckShortName}, toista 3–7 päivän kuluttua.`,
  fullStudySystemEyebrow: "Koko opiskelujärjestelmä",
  freeDoneShort: (fullQuestionCount) =>
    `Ilmainen diagnostiikka valmis. ${fullQuestionCount} kysymyksen simulaattori ja rajattomat uusinnat: Exam Pass ${EXAM_PASS_PRICE_USD} $ ikuisesti.`,
  freeDoneFull: `Ilmainen simulaattori valmis. Rajattomat uusinnat tähän kokeeseen: Exam Pass ${EXAM_PASS_PRICE_USD} $ ikuisesti.`,
  freeFinishedShort: (freeCount, fullQuestionCount, examPassOffer) =>
    `Ilmainen ${freeCount} kysymyksen otos valmis. Exam Pass avaa ${fullQuestionCount} kysymyksen simulaattorin, valmiuspisteen ja kaikki virheiden selitykset: ${examPassOffer}. Voit aina toistaa ilmaisen otoksen.`,
  freeFinishedFull: (examPassOffer) =>
    `Ilmaiset kysymykset valmiit. Exam Pass avaa valmiuspisteen ja kaikki selitykset: ${examPassOffer}.`,
  topicStatusStrong: "Vahva",
  topicStatusOnTrack: "Tavoitteessa",
  topicStatusWeak: "Heikko",
  topicStatusCritical: "Kriittinen",
  reviewCorrectTag: "Oikein",
  reviewIncorrectTag: "Väärin",
  reviewNoAnswer: "Ei vastausta",
  reviewCorrectAnswerLabel: "Oikea vastaus:",
  reviewYourAnswerLabel: "Vastauksesi:",
};
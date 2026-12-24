import { absoluteUrl, siteConfig } from "@/lib/site";
import type { LocalizedCitizenshipExplainer } from "./citizenship-explainer-locale-data";
import {
  civicMockAccessRuleOneAttempt,
  withCivicMockAccessDisclosure,
} from "./civic-mock-access-faq-locale";
import { EXAM_PASS_PRICE_USD, EXAM_PASS_PRODUCT_NAME } from "./exam-pass-buyer";
import { formatExamPassListPriceDisplay } from "@/lib/exam-pass-checkout-pricing";
import {
  freeDiagnosticFirstQuestionsFaqSnippet,
  freeDiagnosticWhyFaqAnswer,
} from "./free-diagnostic-faq-copy";
import {
  freeDiagnosticMinutes,
  hasShortFreeDiagnostic,
  resolveFreeQuestionCount,
} from "./free-diagnostic";
import { getDeckBySlug } from "../decks";
import { isMockPaywallEnabled } from "./mock-pass";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import type { MockExamConfig } from "./types";
import { civicQuestionCountSupplement } from "./civic-mock-question-count-supplements";

type Faq = { question: string; answer: string };

function examPassPriceLabel(config: MockExamConfig): string {
  return formatExamPassListPriceDisplay({ examSlug: config.slug });
}

/** Native product name on localized civic pages (avoids English `shortTitle` in FAQ copy). */
function civicLocalizedProductName(config: MockExamConfig, locale: MockRunnerUiLocale): string {
  const bySlug: Partial<Record<string, Partial<Record<MockRunnerUiLocale, string>>>> = {
    "czech-citizenship-readiness-check": { cs: "české občanství" },
    "polish-citizenship-readiness-check": { pl: "polskie obywatelstwo" },
    "leben-in-deutschland-readiness-check": { de: "Leben in Deutschland" },
    "swiss-citizenship-readiness-check": { de: "Einbürgerung Schweiz" },
  };
  return bySlug[config.slug]?.[locale] ?? config.shortTitle;
}

/** Genitive (or «dla …» form) — only where grammar requires it; host-lines keep nominative. */
function civicLocalizedProductNameGenitive(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
): string {
  const bySlug: Partial<Record<string, Partial<Record<MockRunnerUiLocale, string>>>> = {
    "polish-citizenship-readiness-check": { pl: "polskiego obywatelstwa" },
  };
  return bySlug[config.slug]?.[locale] ?? civicLocalizedProductName(config, locale);
}

function localizedFreePracticeYes(config: MockExamConfig, locale: MockRunnerUiLocale, label: string): string {
  const freeCount = resolveFreeQuestionCount(config);
  const freeMin = freeDiagnosticMinutes(config);
  const pageUrl = absoluteUrl(`/mock-exams/${config.slug}`);

  const byLocale: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: `Oui — sur ${pageUrl} : ${freeCount} questions gratuites (environ ${freeMin} min) avec rapport par thème et aperçu des réponses. Sans compte, mode Examen ou Apprentissage. L'Exam Pass ${examPassPriceLabel(config)} ajoute le simulateur complet de ${config.questionCount} questions, le score de préparation et les explications complètes des erreurs.`,
    es: `Sí — en ${pageUrl}: ${freeCount} preguntas gratis (unos ${freeMin} min) con informe por tema y vista previa de respuestas. Sin registro, modo Examen o Aprendizaje. Exam Pass ${examPassPriceLabel(config)} añade el simulacro completo de ${config.questionCount} preguntas, la puntuación de preparación y las explicaciones completas.`,
    de: `Ja — unter ${pageUrl}: ${freeCount} Fragen kostenlos (ca. ${freeMin} Min.) mit Themenbericht und Antwortvorschau. Ohne Anmeldung, Prüfungs- oder Lernmodus. Exam Pass ${examPassPriceLabel(config)} schaltet die volle ${config.questionCount}-Fragen-Simulation, die Bereitschaftsbewertung und vollständige Erklärungen frei.`,
    nl: `Ja — op ${pageUrl}: ${freeCount} gratis vragen (±${freeMin} min) met themarapport en antwoordvoorbeeld. Geen account, Examen- of Leermodus. Exam Pass ${examPassPriceLabel(config)} ontgrendelt de volledige simulatie van ${config.questionCount} vragen, gereedheidsscore en volledige uitleg.`,
    it: `Sì — su ${pageUrl}: ${freeCount} domande gratis (~${freeMin} min) con rapporto per tema e anteprima risposte. Senza account, modalità Esame o Apprendimento. Exam Pass ${examPassPriceLabel(config)} aggiunge la simulazione completa da ${config.questionCount} domande, punteggio e spiegazioni complete.`,
    pt: `Sim — em ${pageUrl}: ${freeCount} perguntas grátis (~${freeMin} min) com relatório por tema e pré-visualização de respostas. Sem registo, modo Exame ou Aprendizagem. Exam Pass ${examPassPriceLabel(config)} adiciona a simulação completa de ${config.questionCount} perguntas, pontuação e explicações completas.`,
    cs: `Ano — na ${pageUrl}: ${freeCount} otázek zdarma (~${freeMin} min) s přehledem témat a náhledem odpovědí. Bez registrace, režim zkoušky nebo učení. Exam Pass ${examPassPriceLabel(config)} přidá plný simulátor ${config.questionCount} otázek, skóre připravenosti a úplná vysvětlení.`,
    pl: `Tak — na ${pageUrl}: ${freeCount} pytań gratis (~${freeMin} min) z raportem tematów i podglądem odpowiedzi. Bez rejestracji, tryb egzaminu lub nauki. Exam Pass ${examPassPriceLabel(config)} dodaje pełną symulację ${config.questionCount} pytań, wynik gotowości i pełne wyjaśnienia.`,
    da: `Ja — på ${pageUrl}: ${freeCount} gratis spørgsmål (~${freeMin} min) med emnerapport og svarforhåndsvisning. Uden konto, eksamens- eller læretilstand. Exam Pass ${examPassPriceLabel(config)} tilføjer den fulde ${config.questionCount}-spørgsmåls simulation, klarhedsscore og fulde forklaringer.`,
    fi: `Kyllä — ${pageUrl}: ${freeCount} ilmaista kysymystä (~${freeMin} min) aiheraportilla ja vastausesikatselulla. Ei tiliä, tentti- tai opiskelutila. Exam Pass ${examPassPriceLabel(config)} lisää täyden ${config.questionCount} kysymyksen simulaation, valmiuspisteet ja täydet selitykset.`,
    nb: `Ja — på ${pageUrl}: ${freeCount} gratis spørsmål (~${freeMin} min) med emnerapport og svarforhåndsvisning. Uten konto, eksamens- eller læremodus. Exam Pass ${examPassPriceLabel(config)} gir full ${config.questionCount}-spørsmåls simulering, klarhetsscore og full forklaring.`,
    sv: `Ja — på ${pageUrl}: ${freeCount} gratis frågor (~${freeMin} min) med ämnesrapport och svarsförhandsvisning. Inget konto, tentamen- eller inlärningsläge. Exam Pass ${examPassPriceLabel(config)} lägger till hela ${config.questionCount}-frågors simulering, beredskapspoäng och fullständiga förklaringar.`,
  };

  return byLocale[locale] ?? `Yes — ${label} on ${pageUrl}.`;
}

function examPassWhatYouGetLocalized(config: MockExamConfig, locale: MockRunnerUiLocale): string {
  const product = civicLocalizedProductNameGenitive(config, locale);
  const byLocale: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: `Exam Pass pour cet examen : paiement unique ${examPassPriceLabel(config)} sur uniprep2go.study (paiement sécurisé, accès à vie pour ${product}). Simulateurs chronométrés illimités de ${config.questionCount} questions, mode cartes sur le site et deck Anki téléchargeable quand il est inclus. Chaque tentative inclut le rapport thématique complet et la revue des réponses — pas d'abonnement.`,
    es: `Exam Pass para este examen: pago único ${examPassPriceLabel(config)} en uniprep2go.study (pago seguro, acceso de por vida para ${product}). Simulacros cronometrados ilimitados de ${config.questionCount} preguntas, modo tarjetas en el sitio y mazo Anki descargable cuando está incluido. Cada intento incluye informe temático completo y revisión de respuestas — sin suscripción.`,
    de: `Exam Pass für diese Prüfung: einmalig ${examPassPriceLabel(config)} auf uniprep2go.study (sichere Kartenzahlung, lebenslang für ${product}). Unbegrenzte getaktete Simulationen mit ${config.questionCount} Fragen, Kartenmodus auf der Website und Anki-Deck zum Download, wenn enthalten. Jeder Durchlauf enthält vollständigen Themenbericht und Antwortauswertung — kein Abo.`,
    nl: `Exam Pass voor dit examen: eenmalig ${examPassPriceLabel(config)} op uniprep2go.study (veilige betaling, levenslang voor ${product}). Onbeperkte getimede simulaties van ${config.questionCount} vragen, kaartenmodus op de site en Anki-deck wanneer inbegrepen. Elke poging bevat volledig themarapport en antwoordoverzicht — geen abonnement.`,
    it: `Exam Pass per questo esame: pagamento unico ${examPassPriceLabel(config)} su uniprep2go.study (pagamento sicuro, a vita per ${product}). Simulazioni cronometrate illimitate da ${config.questionCount} domande, modalità carte sul sito e mazzo Anki scaricabile se incluso. Ogni tentativo include rapporto tematico completo e revisione risposte — nessun abbonamento.`,
    pt: `Exam Pass para este exame: pagamento único ${examPassPriceLabel(config)} em uniprep2go.study (pagamento seguro, vitalício para ${product}). Simulações cronometradas ilimitadas de ${config.questionCount} perguntas, modo cartões no site e baralho Anki quando incluído. Cada tentativa inclui relatório temático completo e revisão de respostas — sem subscrição.`,
    cs: `Exam Pass pro tuto zkoušku: jednorázově ${examPassPriceLabel(config)} na uniprep2go.study (bezpečná platba, navždy pro ${product}). Neomezené časované simulace ${config.questionCount} otázek, režim karet na webu a Anki balíček ke stažení, pokud je součástí. Každý pokus zahrnuje úplný tematický přehled a kontrolu odpovědí — bez předplatného.`,
    pl: `Exam Pass na ten egzamin: jednorazowo ${examPassPriceLabel(config)} na uniprep2go.study (bezpieczna płatność, na zawsze dla ${product}). Nieograniczone symulacje na czas z ${config.questionCount} pytaniami, tryb fiszek na stronie i talia Anki do pobrania, gdy w zestawie. Każda próba zawiera pełny raport tematyczny i przegląd odpowiedzi — bez subskrypcji.`,
    da: `Exam Pass til denne prøve: engangsbetaling ${examPassPriceLabel(config)} på uniprep2go.study (sikker betaling, livstid for ${product}). Ubegrænsede tidsafgrænsede simulationer med ${config.questionCount} spørgsmål, korttilstand på sitet og Anki-kort ved download når inkluderet. Hvert forsøg inkluderer fuld emnerapport og gennemgang — intet abonnement.`,
    fi: `Exam Pass tälle kokeelle: kertamaksu ${examPassPriceLabel(config)} osoitteessa uniprep2go.study (turvallinen maksu, eliniäksi: ${product}). Rajattomat ajastetut ${config.questionCount} kysymyksen simulaatiot, korttitila sivustolla ja Anki-pakka ladattavana kun mukana. Jokainen yritys sisältää täyden aiheraportin ja vastausten läpikäynnin — ei tilausta.`,
    nb: `Exam Pass for denne prøven: engangskjøp ${examPassPriceLabel(config)} på uniprep2go.study (sikker betaling, livstid for ${product}). Ubegrensede tidsbegrensede simuleringer med ${config.questionCount} spørsmål, kortmodus på nettstedet og Anki-kort når inkludert. Hvert forsøk inkluderer full emnerapport og gjennomgang — ikke abonnement.`,
    sv: `Exam Pass för detta prov: engångsköp ${examPassPriceLabel(config)} på uniprep2go.study (säker betalning, livstid för ${product}). Obegränsade tidsatta simuleringar med ${config.questionCount} frågor, kortläge på webbplatsen och Anki-kortlek vid nedladdning när den ingår. Varje försök inkluderar full ämnesrapport och svarsgranskning — ingen prenumeration.`,
  };
  return (
    byLocale[locale] ??
    `${EXAM_PASS_PRODUCT_NAME} for this exam: one-time $${EXAM_PASS_PRICE_USD} on uniprep2go.study.`
  );
}

function freeCountSnippetLocalized(config: MockExamConfig, locale: MockRunnerUiLocale): string {
  if (locale === "en") return freeDiagnosticFirstQuestionsFaqSnippet(config);
  const freeCount = resolveFreeQuestionCount(config);
  const freeMin = freeDiagnosticMinutes(config);
  const byLocale: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: ` Les ${freeCount} premières questions sont gratuites (${freeMin} min, répétitions illimitées) ; le simulateur complet passe par l'Exam Pass ${examPassPriceLabel(config)}.`,
    es: ` Las primeras ${freeCount} preguntas del banco son diagnóstico gratuito (${freeMin} min, repeticiones ilimitadas); la sesión completa requiere Exam Pass ${examPassPriceLabel(config)}.`,
    de: ` Die ersten ${freeCount} Fragen der Bank sind kostenlose Diagnose (${freeMin} Min., unbegrenzte Wiederholungen); die volle Sitzung erfordert Exam Pass ${examPassPriceLabel(config)}.`,
    nl: ` De eerste ${freeCount} vragen zijn gratis (${freeMin} min, onbeperkte herkansingen); de volledige simulatie vereist Exam Pass ${examPassPriceLabel(config)}.`,
    it: ` Le prime ${freeCount} domande sono gratuite (${freeMin} min, ripetizioni illimitate); la simulazione completa richiede Exam Pass ${examPassPriceLabel(config)}.`,
    pt: ` As primeiras ${freeCount} perguntas são grátis (${freeMin} min, repetições ilimitadas); a simulação completa requer Exam Pass ${examPassPriceLabel(config)}.`,
    cs: ` Prvních ${freeCount} otázek z banky je bezplatná diagnostika (${freeMin} min, neomezená opakování); plná relace vyžaduje Exam Pass ${examPassPriceLabel(config)}.`,
    pl: ` Pierwsze ${freeCount} pytań w banku to bezpłatna diagnoza (${freeMin} min, nieograniczone powtórki); pełna symulacja wymaga Exam Pass ${examPassPriceLabel(config)}.`,
    da: ` De første ${freeCount} spørgsmål er gratis (${freeMin} min, ubegrænsede genforsøg); den fulde simulation kræver Exam Pass ${examPassPriceLabel(config)}.`,
    fi: ` Ensimmäiset ${freeCount} kysymystä ovat ilmaisia (${freeMin} min, rajattomat uusinnat); täysi simulaatio vaatii Exam Passin ${examPassPriceLabel(config)}.`,
    nb: ` De første ${freeCount} spørsmålene er gratis (${freeMin} min, ubegrensede forsøk); full simulering krever Exam Pass ${examPassPriceLabel(config)}.`,
    sv: ` De första ${freeCount} frågorna är gratis (${freeMin} min, obegränsade omtag); hela simuleringen kräver Exam Pass ${examPassPriceLabel(config)}.`,
  };
  return byLocale[locale] ?? freeDiagnosticFirstQuestionsFaqSnippet(config);
}

function questionCountFaqAnswer(config: MockExamConfig, locale: MockRunnerUiLocale): string {
  const q = config.questionCount;
  const m = config.durationMinutes;
  const snippet = hasShortFreeDiagnostic(config) ? freeCountSnippetLocalized(config, locale) : "";
  const byLocale: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: `Cet entraînement UniPrep2Go compte ${q} questions QCM, objectif ${m} minutes.${snippet}`,
    es: `Esta prueba UniPrep2Go tiene ${q} preguntas tipo test, objetivo ${m} minutos.${snippet}`,
    de: `Diese UniPrep2Go-Prüfungssimulation hat ${q} Mehrfachauswahlfragen, Ziel ${m} Minuten.${snippet}`,
    nl: `Deze UniPrep2Go-simulatie heeft ${q} meerkeuzevragen, doel ${m} minuten.${snippet}`,
    it: `Questa simulazione UniPrep2Go ha ${q} domande a scelta multipla, obiettivo ${m} minuti.${snippet}`,
    pt: `Esta simulação UniPrep2Go tem ${q} perguntas de escolha múltipla, meta ${m} minutos.${snippet}`,
    cs: `Tato simulace UniPrep2Go má ${q} otázek s výběrem odpovědi, cíl ${m} min.${snippet}`,
    pl: `Ta symulacja UniPrep2Go ma ${q} pytań wielokrotnego wyboru, cel ${m} min.${snippet}`,
    da: `Denne UniPrep2Go-simulation har ${q} flervalsspørgsmål, mål ${m} min.${snippet}`,
    fi: `Tässä UniPrep2Go-simulaatiossa on ${q} monivalintakysymystä, tavoite ${m} min.${snippet}`,
    nb: `Denne UniPrep2Go-simuleringen har ${q} flervalgsspørsmål, mål ${m} min.${snippet}`,
    sv: `Denna UniPrep2Go-simulering har ${q} flervalsfrågor, mål ${m} min.${snippet}`,
  };
  const base =
    byLocale[locale] ??
    `This UniPrep2Go check has ${q} multiple-choice questions, ${m}-minute target.${snippet}`;
  return `${base}${civicQuestionCountSupplement(config.slug)}`;
}

export function buildCivicMockSearchFaqs(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
  explainer: LocalizedCitizenshipExplainer,
): Faq[] {
  const waitlist = config.status === "coming_soon";
  const indefinite = explainer.practiceTestLabel;
  const definite = explainer.practiceTestLabelDefinite ?? indefinite;
  const label = definite;
  const deMasculineUebungstest =
    locale === "de" &&
    (config.slug === "leben-in-deutschland-readiness-check" ||
      config.slug === "swiss-citizenship-readiness-check");
  const itMasculineTest =
    locale === "it" && config.slug === "naturalizzazione-svizzera-readiness-check";

  const qHowManyFreeAttempts: Faq = {
    question:
      locale === "es"
        ? `¿Cuántos intentos gratuitos hay en esta ${label}?`
        : locale === "de"
          ? deMasculineUebungstest
            ? `Wie viele kostenlose Versuche gibt es bei diesem ${label}?`
            : `Wie viele kostenlose Versuche gibt es bei dieser ${label}?`
          : locale === "fr"
            ? `Combien de tentatives gratuites sur ce ${label} ?`
            : locale === "nl"
              ? `Hoeveel gratis pogingen bij deze ${label}?`
              : locale === "it"
                ? itMasculineTest
                  ? `Quanti tentativi gratuiti su questo ${label}?`
                  : `Quanti tentativi gratuiti su questa ${label}?`
                : locale === "pt"
                  ? `Quantas tentativas gratuitas neste ${label}?`
                  : locale === "cs"
                    ? `Kolik bezplatných pokusů u této zkoušky z reálií?`
                    : locale === "pl"
                      ? `Ile bezpłatnych prób w tej ${label}?`
                      : locale === "da"
                        ? `Hvor mange gratis forsøg på denne ${label}?`
                          : locale === "fi"
                            ? `Montako ilmaista yritystä tässä kansalaisuuskokeen harjoitustestissä?`
                          : locale === "nb"
                            ? `Hvor mange gratis forsøk på denne ${label}?`
                            : locale === "sv"
                              ? `Hur många gratis försök på denna ${label}?`
                              : `How many free attempts on this ${label}?`,
    answer: `${civicMockAccessRuleOneAttempt(config, locale)} Every attempt ends with the full topic report and answer review — the report itself is never paywalled.`
      .replace("Every attempt ends with the full topic report and answer review — the report itself is never paywalled.", locale === "es"
        ? "Cada intento termina con informe temático completo y revisión de respuestas — el informe nunca está bloqueado."
        : locale === "de"
          ? "Jeder Durchlauf endet mit vollem Themenbericht und Antwortauswertung — der Bericht ist nie hinter einer Bezahlschranke."
          : locale === "fr"
            ? "Chaque tentative se termine par un rapport thématique complet et une revue des réponses — le rapport n'est jamais payant."
            : locale === "nl"
              ? "Elke poging eindigt met volledig themarapport en antwoordoverzicht — het rapport zelf is nooit afgeschermd."
              : locale === "it"
                ? "Ogni tentativo termina con rapporto tematico completo e revisione risposte — il rapporto non è mai a pagamento."
                : locale === "pt"
                  ? "Cada tentativa termina com relatório temático completo e revisão de respostas — o relatório nunca é pago."
                  : locale === "cs"
                    ? "Každý pokus končí úplným tematickým přehledem a kontrolou odpovědí — přehled není nikdy za platební branou."
                    : locale === "pl"
                      ? "Każda próba kończy się pełnym raportem tematów i przeglądem odpowiedzi — raportu nigdy nie blokujemy."
                      : locale === "da"
                        ? "Hvert forsøg slutter med fuld emnerapport og gennemgang — rapporten er aldrig bag betalingsmur."
                        : locale === "fi"
                          ? "Jokainen yritys päättyy täyteen aiheraporttiin ja vastausten läpikäyntiin — raportti ei ole koskaan maksumuurin takana."
                          : locale === "nb"
                            ? "Hvert forsøk avsluttes med full emnerapport og gjennomgang — rapporten er aldri bak betalingsmur."
                            : locale === "sv"
                              ? "Varje försök avslutas med full ämnesrapport och svarsgranskning — rapporten är aldrig betalspärrad."
                              : "Every attempt ends with the full topic report and answer review — the report itself is never paywalled."),
  };

  const faqs: Faq[] = [
    {
      question:
        locale === "es"
          ? `¿Hay una ${label} gratuita?`
          : locale === "de"
            ? deMasculineUebungstest
              ? `Gibt es einen kostenlosen ${indefinite}?`
              : `Gibt es eine kostenlose ${indefinite}?`
            : locale === "fr"
              ? `Y a-t-il un ${label} gratuit ?`
              : locale === "nl"
                ? `Is er een gratis ${label}?`
                : locale === "it"
                  ? itMasculineTest
                    ? `C'è un ${indefinite} gratuito?`
                    : `C'è una ${indefinite} gratuita?`
                  : locale === "pt"
                    ? `Há um ${label} gratuito?`
                    : locale === "cs"
                      ? `Je k dispozici bezplatná ${label}?`
                      : locale === "pl"
                        ? `Czy jest bezpłatna ${label}?`
                        : locale === "da"
                          ? `Findes der en gratis ${label}?`
                          : locale === "fi"
                            ? `Onko ilmainen kansalaisuuskokeen harjoitustesti?`
                            : locale === "nb"
                              ? `Finnes det en gratis ${indefinite}?`
                              : locale === "sv"
                                ? `Finns det en gratis ${indefinite}?`
                                : `Is there a free ${label}?`,
      answer: waitlist
        ? `Coming soon`
        : hasShortFreeDiagnostic(config)
          ? localizedFreePracticeYes(config, locale, label)
          : localizedFreePracticeYes(config, locale, label),
    },
  ];

  if (!waitlist) {
    faqs.push(qHowManyFreeAttempts);
  }

  faqs.push({
    question:
      locale === "es"
        ? `¿Cuántas preguntas tiene esta ${label} gratuita?`
        : locale === "de"
          ? deMasculineUebungstest
            ? `Wie viele Fragen hat dieser kostenlose ${label}?`
            : `Wie viele Fragen hat diese kostenlose ${label}?`
          : locale === "fr"
            ? `Combien de questions compte ce ${label} gratuit ?`
            : locale === "nl"
              ? `Hoeveel vragen heeft deze gratis ${label}?`
              : locale === "it"
                ? itMasculineTest
                  ? `Quante domande ha questo ${label} gratuito?`
                  : `Quante domande ha questa ${label} gratuita?`
                : locale === "pt"
                  ? `Quantas perguntas tem este ${label} gratuito?`
                  : locale === "cs"
                    ? `Kolik otázek má tato bezplatná ${label}?`
                    : locale === "pl"
                      ? `Ile pytań ma ta bezpłatna ${label}?`
                      : locale === "da"
                        ? `Hvor mange spørgsmål har denne gratis ${label}?`
                        : locale === "fi"
                          ? `Montako kysymystä tässä ilmaisessa kansalaisuuskokeen harjoitustestissä?`
                          : locale === "nb"
                            ? `Hvor mange spørsmål har denne gratis ${label}?`
                            : locale === "sv"
                              ? `Hur många frågor har denna gratis ${label}?`
                              : `How many questions on this free ${label}?`,
    answer: waitlist
      ? `Planned ${config.questionCount}`
      : questionCountFaqAnswer(config, locale),
  });

  if (!waitlist && hasShortFreeDiagnostic(config)) {
    faqs.push({
      question:
        locale === "es"
          ? `¿Por qué la ${label} gratuita tiene ${resolveFreeQuestionCount(config)} preguntas?`
          : locale === "de"
            ? deMasculineUebungstest
              ? `Warum hat der kostenlose ${label} ${resolveFreeQuestionCount(config)} Fragen?`
              : `Warum hat die kostenlose ${label} ${resolveFreeQuestionCount(config)} Fragen?`
            : locale === "fr"
              ? `Pourquoi le ${label} gratuit compte ${resolveFreeQuestionCount(config)} questions ?`
              : locale === "nl"
                ? `Waarom heeft de gratis ${label} ${resolveFreeQuestionCount(config)} vragen?`
                : locale === "it"
                  ? itMasculineTest
                    ? `Perché il ${label} gratuito ha ${resolveFreeQuestionCount(config)} domande?`
                    : `Perché la ${label} gratuita ha ${resolveFreeQuestionCount(config)} domande?`
                  : locale === "pt"
                    ? `Porque é que o ${label} gratuito tem ${resolveFreeQuestionCount(config)} perguntas?`
                    : locale === "cs"
                      ? `Proč má bezplatná ${label} ${resolveFreeQuestionCount(config)} otázek?`
                      : locale === "pl"
                        ? `Dlaczego bezpłatna ${label} ma ${resolveFreeQuestionCount(config)} pytań?`
                        : locale === "da"
                          ? `Hvorfor har den gratis ${label} ${resolveFreeQuestionCount(config)} spørgsmål?`
                          : locale === "fi"
                            ? `Miksi ilmainen ${label} sisältää ${resolveFreeQuestionCount(config)} kysymystä?`
                            : locale === "nb"
                              ? `Hvorfor har den gratis ${label} ${resolveFreeQuestionCount(config)} spørsmål?`
                              : locale === "sv"
                                ? `Varför har den gratis ${label} ${resolveFreeQuestionCount(config)} frågor?`
                                : `Why is the free ${label} ${resolveFreeQuestionCount(config)} questions?`,
      answer: freeDiagnosticWhyFaqAnswer(config, locale),
    });
    if (isMockPaywallEnabled()) {
      faqs.push({
        question:
          locale === "es"
            ? `¿Qué obtengo por ${examPassPriceLabel(config)}?`
            : locale === "de"
              ? `Was bekomme ich für ${examPassPriceLabel(config)}?`
              : locale === "fr"
                ? `Que comprend l'achat à ${examPassPriceLabel(config)} ?`
                : locale === "nl"
                  ? `Wat krijg ik voor ${examPassPriceLabel(config)}?`
                  : locale === "it"
                    ? `Cosa ottengo per ${examPassPriceLabel(config)}?`
                    : locale === "pt"
                      ? `O que recebo por ${examPassPriceLabel(config)}?`
                      : locale === "cs"
                        ? `Co získám za ${examPassPriceLabel(config)}?`
                        : locale === "pl"
                          ? `Co dostaję za ${examPassPriceLabel(config)}?`
                          : locale === "da"
                            ? `Hvad får jeg for ${examPassPriceLabel(config)}?`
                            : locale === "fi"
                              ? `Mitä saan ${examPassPriceLabel(config)}:lla?`
                              : locale === "nb"
                                ? `Hva får jeg for ${examPassPriceLabel(config)}?`
                                : locale === "sv"
                                  ? `Vad får jag för ${examPassPriceLabel(config)}?`
                                  : `What do I get for $${EXAM_PASS_PRICE_USD}?`,
        answer: examPassWhatYouGetLocalized(config, locale),
      });
    }
  }

  faqs.push({
    question:
      locale === "es"
        ? `¿Qué puntuación necesitas en esta ${label}?`
        : locale === "de"
          ? deMasculineUebungstest
            ? `Welche Punktzahl brauchen Sie bei diesem ${label}?`
            : `Welche Punktzahl brauchen Sie bei dieser ${label}?`
          : locale === "fr"
            ? `Quel score viser sur ce ${label} ?`
            : locale === "nl"
              ? `Welke score heb je nodig op deze ${label}?`
              : locale === "it"
                ? itMasculineTest
                  ? `Che punteggio serve su questo ${label}?`
                  : `Che punteggio serve su questa ${label}?`
                : locale === "pt"
                  ? `Que pontuação precisa neste ${label}?`
                  : locale === "cs"
                    ? `Jaké skóre potřebujete v této zkoušce z reálií?`
                    : locale === "pl"
                      ? `Jaki wynik jest potrzebny w tej ${label}?`
                      : locale === "da"
                        ? `Hvilken score skal du bruge på denne ${label}?`
                        : locale === "fi"
                          ? `Minkä tuloksen tarvitset tässä kansalaisuuskokeen harjoitustestissä?`
                          : locale === "nb"
                            ? `Hvilken score trenger du på denne ${label}?`
                            : locale === "sv"
                              ? `Vilket resultat behöver du på denna ${label}?`
                              : `What score do you need on this ${label}?`,
    answer:
      locale === "es"
        ? `El objetivo de aprobado en esta prueba es ${config.passRule.passPercent} %. El informe desglosa el rendimiento por tema para ver áreas débiles antes del examen real.`
        : locale === "de"
          ? `Das Bestehensziel dieser Übung liegt bei ${config.passRule.passPercent} %. Der Bericht zeigt die Leistung nach Themen, um Schwächen vor der echten Prüfung zu sehen.`
          : locale === "fr"
            ? `L'objectif de réussite sur cet entraînement est ${config.passRule.passPercent} %. Le rapport détaille les scores par thème pour repérer les faiblesses avant l'examen réel.`
            : locale === "nl"
              ? `Het doel om te slagen op deze oefening is ${config.passRule.passPercent} %. Uw rapport toont scores per thema zodat u zwakke punten ziet vóór het echte examen.`
              : locale === "it"
                ? `L'obiettivo per superare questo allenamento è ${config.passRule.passPercent} %. Il rapporto mostra i punteggi per tema per individuare le aree deboli prima dell'esame reale.`
                : locale === "pt"
                  ? `O objetivo de aprovação neste treino é ${config.passRule.passPercent} %. O relatório mostra desempenho por tema para ver pontos fracos antes do exame real.`
                  : locale === "cs"
                    ? `Cíl úspěchu v tomto tréninku je ${config.passRule.passPercent} %. Zpráva rozdělí výkon podle témat, abyste viděli slabá místa před skutečnou zkouškou.`
                    : locale === "pl"
                      ? `Próg zaliczenia w tym treningu to ${config.passRule.passPercent} %. Raport pokazuje wyniki wg tematów, żeby zobaczyć słabe obszary przed prawdziwym egzaminem.`
                      : locale === "da"
                        ? `Beståelsesmålet på denne øvelse er ${config.passRule.passPercent} %. Rapporten viser resultater pr. emne, så du ser svage områder før den rigtige prøve.`
                        : locale === "fi"
                          ? `Läpäisyraja tässä harjoituksessa on ${config.passRule.passPercent} %. Raportti näyttää tulokset aiheittain ennen varsinaista koetta.`
                          : locale === "nb"
                            ? `Beståelsesmålet på denne øvingen er ${config.passRule.passPercent} %. Rapporten viser resultater per tema før den egentlige prøven.`
                            : locale === "sv"
                              ? `Godkännandemålet på denna övning är ${config.passRule.passPercent} %. Rapporten visar resultat per ämne innan det riktiga provet.`
                              : `The pass target on this practice test is ${config.passRule.passPercent}%. Your report also breaks down performance by topic so you can see weak areas before the real exam.`,
  });

  faqs.push({
    question:
      locale === "es"
        ? `¿Quién debería hacer esta ${label}?`
        : locale === "de"
          ? deMasculineUebungstest
            ? `Für wen ist dieser ${label} gedacht?`
            : `Für wen ist diese ${label} gedacht?`
          : locale === "fr"
            ? `Pour qui est ce ${label} ?`
            : locale === "nl"
              ? `Voor wie is deze ${label}?`
              : locale === "it"
                ? itMasculineTest
                  ? `Per chi è questo ${label}?`
                  : `Per chi è questa ${label}?`
                : locale === "pt"
                  ? `Para quem é este ${label}?`
                  : locale === "cs"
                    ? `Pro koho je tato ${label}?`
                    : locale === "pl"
                      ? `Dla kogo jest ta ${label}?`
                      : locale === "da"
                        ? `Hvem bør tage denne ${label}?`
                        : locale === "fi"
                          ? `Kenelle tämä ${label} on tarkoitettu?`
                          : locale === "nb"
                            ? `Hvem bør ta denne ${label}?`
                            : locale === "sv"
                              ? `Vem ska göra denna ${label}?`
                              : `Who should take this ${label}?`,
    answer: explainer.audience,
  });

  return withCivicMockAccessDisclosure(faqs, locale, config);
}

function reportAfterFaqAnswer(locale: MockRunnerUiLocale, deckIsBuyable: boolean): string {
  const paidByLocale: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: "Verdict, scores par thème, rythme, revue complète avec explications et plan vers le deck Anki payant sur uniprep2go.study pour les thèmes faibles.",
    es: "Veredicto, diagnóstico por tema, ritmo, revisión completa con explicaciones y plan hacia el mazo Anki de pago en uniprep2go.study para los temas débiles.",
    de: "Urteil, Themenanalyse, Tempo, vollständige Antwortauswertung mit Erklärungen und Reparaturplan zum kostenpflichtigen Anki-Deck auf uniprep2go.study für schwache Themen.",
    nl: "Uitslag, themadiagnose, tempo, volledige antwoordoverzicht met uitleg en herstelplan naar het betaalde Anki-deck op uniprep2go.study voor zwakke thema's.",
    it: "Verdetto, diagnosi per tema, ritmo, revisione completa con spiegazioni e piano verso il mazzo Anki a pagamento su uniprep2go.study per i temi deboli.",
    pt: "Veredito, diagnóstico por tema, ritmo, revisão completa com explicações e plano para o baralho Anki pago em uniprep2go.study nos temas fracos.",
    cs: "Verdikt, diagnostika podle témat, tempo, plná kontrola odpovědí s vysvětlením a plán k placenému Anki balíčku na uniprep2go.study pro slabá témata.",
    pl: "Werdykt, diagnoza tematów, tempo, pełny przegląd odpowiedzi z wyjaśnieniami i plan do płatnej talii Anki na uniprep2go.study dla słabych tematów.",
    da: "Dom, emnediagnose, tempo, fuld gennemgang med forklaringer og plan mod det betalte Anki-kort på uniprep2go.study for svage emner.",
    fi: "Tulos, aihediagnoosi, tempo, täysi vastausten läpikäynti selityksineen ja suunnitelma maksulliseen Anki-pakkaan uniprep2go.study -sivustolla heikoille aiheille.",
    nb: "Dom, emnediagnose, tempo, full gjennomgang med forklaringer og plan mot betalt Anki-kort på uniprep2go.study for svake temaer.",
    sv: "Dom, ämnesdiagnos, tempo, full granskning med förklaringar och plan mot betald Anki-kortlek på uniprep2go.study för svaga ämnen.",
  };
  const waitByLocale: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: "Verdict, scores par thème, rythme, revue complète avec explications et plan vers la liste d'attente du deck Anki pour la répétition espacée.",
    es: "Veredicto, diagnóstico por tema, ritmo, revisión completa con explicaciones y plan hacia la lista de espera del mazo Anki para repetición espaciada.",
    de: "Urteil, Themenanalyse, Tempo, vollständige Antwortauswertung mit Erklärungen und Plan zur Warteliste des Anki-Decks für verteiltes Lernen.",
    nl: "Uitslag, themadiagnose, tempo, volledige review met uitleg en plan naar de Anki-deck-wachtlijst voor gespreide herhaling.",
    it: "Verdetto, diagnosi per tema, ritmo, revisione completa con spiegazioni e piano verso la lista d'attesa del mazzo Anki.",
    pt: "Veredito, diagnóstico por tema, ritmo, revisão completa com explicações e plano para a lista de espera do baralho Anki.",
    cs: "Verdikt, diagnostika podle témat, tempo, plná kontrola s vysvětlením a plán k čekací listině Anki balíčku.",
    pl: "Werdykt, diagnoza tematów, tempo, pełny przegląd z wyjaśnieniami i plan do listy oczekujących talii Anki.",
    da: "Dom, emnediagnose, tempo, fuld gennemgang og plan mod venteliste for Anki-kort.",
    fi: "Tulos, aihediagnoosi, tempo, täysi läpikäynti ja suunnitelma Anki-pakan jonotuslistalle.",
    nb: "Dom, emnediagnose, tempo, full gjennomgang og plan mot venteliste for Anki-kort.",
    sv: "Dom, ämnesdiagnos, tempo, full granskning och plan mot väntelista för Anki-kortlek.",
  };
  if (deckIsBuyable) {
    return (
      paidByLocale[locale] ??
      "Your report shows a pass/no-pass verdict with explanation, topic diagnosis, pacing notes, full question review with explanations, and a repair plan that links to the paid Anki deck on uniprep2go.study for weak-topic drilling."
    );
  }
  return (
    waitByLocale[locale] ??
    "Your report shows verdict, topic diagnosis, pacing notes, full review, and repair plan toward the Anki deck waitlist."
  );
}

export function buildCivicMockFaqTail(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
  explainer: LocalizedCitizenshipExplainer,
  deckIsBuyable: boolean,
): Faq[] {
  const pageUrl = absoluteUrl(`/mock-exams/${config.slug}`);
  const profileHeadline = civicLocalizedProductName(config, locale);
  const indefinite = explainer.practiceTestLabel;
  const label = explainer.practiceTestLabelDefinite ?? indefinite;

  const onlineQ: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: `Où passer un ${label} en ligne ?`,
    es: `¿Dónde puedo hacer una ${label} en línea?`,
    de: (() => {
      const slug = config.slug;
      const masculine =
        slug === "leben-in-deutschland-readiness-check" ||
        slug === "swiss-citizenship-readiness-check";
      return masculine
        ? `Wo kann ich einen ${label} online machen?`
        : `Wo kann ich eine ${label} online machen?`;
    })(),
    nl: `Waar kan ik online een ${label} doen?`,
    it:
      config.slug === "naturalizzazione-svizzera-readiness-check"
        ? `Dove posso fare un ${label} online?`
        : `Dove posso fare una ${label} online?`,
    pt: `Onde posso fazer um ${label} online?`,
    cs: `Kde mohu absolvovat zkoušku z reálií online?`,
    pl: `Gdzie mogę zrobić ${label} online?`,
    da: `Hvor kan jeg tage en ${label} online?`,
    fi: `Missä voin tehdä kansalaisuuskokeen harjoitustestin verkossa?`,
    nb: `Hvor kan jeg ta en ${indefinite} på nett?`,
    sv: `Var kan jag göra en ${indefinite} online?`,
  };
  const onlineA: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: `${siteConfig.name} héberge ${profileHeadline} sur ${pageUrl} avec chronomètre et rapport de préparation complet.`,
    es: `${siteConfig.name} aloja ${profileHeadline} en ${pageUrl} con cronómetro e informe de preparación completo.`,
    de: `${siteConfig.name} hostet ${profileHeadline} unter ${pageUrl} mit Zeitvorgabe und vollem Vorbereitungsbericht.`,
    nl: `${siteConfig.name} host ${profileHeadline} op ${pageUrl} met timer en volledig voorbereidingsrapport.`,
    it: `${siteConfig.name} ospita ${profileHeadline} su ${pageUrl} con timer e rapporto di preparazione completo.`,
    pt: `${siteConfig.name} aloja ${profileHeadline} em ${pageUrl} com cronómetro e relatório de preparação completo.`,
    cs: `${siteConfig.name} hostuje ${profileHeadline} na ${pageUrl} s časovačem a úplnou zprávou o připravenosti.`,
    pl: `${siteConfig.name} hostuje ${profileHeadline} pod adresem ${pageUrl} z licznikiem czasu i pełnym raportem gotowości.`,
    da: `${siteConfig.name} hoster ${profileHeadline} på ${pageUrl} med timer og fuld klarhedsrapport.`,
    fi: `${siteConfig.name} isännöi ${profileHeadline} osoitteessa ${pageUrl} ajastimella ja täydellä valmiusraportilla.`,
    nb: `${siteConfig.name} tilbyr ${profileHeadline} på ${pageUrl} med tidtaker og full klarhetsrapport.`,
    sv: `${siteConfig.name} hostar ${profileHeadline} på ${pageUrl} med timer och fullständig beredskapsrapport.`,
  };
  const officialQ: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: "S'agit-il de l'examen officiel ?",
    es: "¿Es material oficial del examen?",
    de: "Ist das offizielles Prüfungsmaterial?",
    nl: "Is dit officieel examenmateriaal?",
    it: "È materiale ufficiale d'esame?",
    pt: "Isto é material oficial do exame?",
    cs: "Je to oficiální zkouškový materiál?",
    pl: "Czy to oficjalny materiał egzaminacyjny?",
    da: "Er det officielt eksamensmateriale?",
    fi: "Onko tämä virallista koemateriaalia?",
    nb: "Er dette offisielt eksamensmateriale?",
    sv: "Är detta officiellt examensmaterial?",
  };
  const officialNeg: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: "Non.",
    es: "No.",
    de: "Nein.",
    nl: "Nee.",
    it: "No.",
    pt: "Não.",
    cs: "Ne.",
    pl: "Nie.",
    da: "Nej.",
    fi: "Ei.",
    nb: "Nei.",
    sv: "Nej.",
  };
  const reportQ: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: "Que montre le rapport après l'entraînement ?",
    es: "¿Qué muestra el informe después del simulacro?",
    de: "Was zeigt der Bericht nach der Simulation?",
    nl: "Wat toont het rapport na de simulatie?",
    it: "Cosa mostra il rapporto dopo la simulazione?",
    pt: "O que mostra o relatório após a simulação?",
    cs: "Co ukazuje zpráva po simulaci?",
    pl: "Co pokazuje raport po symulacji?",
    da: "Hvad viser rapporten efter simulationen?",
    fi: "Mitä raportti näyttää simulaation jälkeen?",
    nb: "Hva viser rapporten etter simuleringen?",
    sv: "Vad visar rapporten efter simuleringen?",
  };
  const sourceQ: Partial<Record<MockRunnerUiLocale, string>> = {
    fr: "D'où viennent les questions ?",
    es: "¿De dónde salen las preguntas?",
    de: "Woher stammen die Fragen?",
    nl: "Waar komen de vragen vandaan?",
    it: "Da dove vengono le domande?",
    pt: "De onde vêm as perguntas?",
    cs: "Odkud jsou otázky?",
    pl: "Skąd pochodzą pytania?",
    da: "Hvor kommer spørgsmålene fra?",
    fi: "Mistä kysymykset tulevat?",
    nb: "Hvor kommer spørsmålene fra?",
    sv: "Var kommer frågorna ifrån?",
  };

  return [
    {
      question: onlineQ[locale] ?? `Where can I take a ${label} online?`,
      answer: onlineA[locale] ?? `${siteConfig.name} hosts ${profileHeadline} at ${pageUrl}.`,
    },
    {
      question: officialQ[locale] ?? "Is this official exam material?",
      answer: `${officialNeg[locale] ?? "No."} ${explainer.disclaimer}`,
    },
    {
      question: reportQ[locale] ?? "What does the report show after the practice run?",
      answer: reportAfterFaqAnswer(locale, deckIsBuyable),
    },
    {
      question: sourceQ[locale] ?? "Where do the questions come from?",
      answer: explainer.questionSourceNote,
    },
  ];
}

export function deckIsBuyableForConfig(config: MockExamConfig): boolean {
  const linkedDeck = getDeckBySlug(config.linkedDeckSlug);
  return linkedDeck?.status === "available" && Boolean(linkedDeck.checkoutUrl);
}
import { absoluteUrl } from "@/lib/site";
import { siteConfig } from "@/lib/site";
import { getNicheExamExplainer } from "./niche-exam-explainers";
import { EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import { freeDiagnosticMinutes, resolveFreeQuestionCount } from "./free-diagnostic";
import { scrubExamPassBuyerSurface } from "@/lib/public-buy-surfaces";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import type { MockExamConfig } from "./types";
type Faq = { question: string; answer: string };

function nicheFaqs(config: MockExamConfig, locale: MockRunnerUiLocale): Faq[] {
  if (locale !== "en") return [];
  const niche = getNicheExamExplainer(config.slug);
  return niche?.examFaqs ?? [];
}

export function buildCivicMockExamFaqs(config: MockExamConfig, locale: MockRunnerUiLocale): Faq[] {
  const pageUrl = absoluteUrl(`/mock-exams/${config.slug}`);
  const freeCount = resolveFreeQuestionCount(config);
  const freeMin = freeDiagnosticMinutes(config);
  const disclaimer = config.disclaimer;

  const byLocale: Partial<Record<MockRunnerUiLocale, Faq[]>> = {
    fr: [
      {
        question: "Ce test est-il l'examen officiel ?",
        answer:
          "Non. Questions originales d'entraînement UniPrep2Go — pas de fuite d'items officiels. Inscription et passage officiels restent auprès de l'organisme compétent.",
      },
      {
        question: "Que montre le rapport après le mock ?",
        answer:
          "Verdict, scores par thème, rythme, revue des réponses avec explications et plan de révision vers le deck Anki lié.",
      },
      {
        question: "D'où viennent les questions ?",
        answer:
          config.questionSourceNote ??
          "Questions originales alignées sur les programmes publiés — pas d'items officiels divulgués.",
      },
      {
        question: "Y a-t-il un test gratuit ?",
        answer: `Oui. Sur ${pageUrl} : ${freeCount} questions gratuites (environ ${freeMin} min), rapport par thème, puis simulateur complet ${config.questionCount} questions sur Exam Pass ${EXAM_PASS_PRICE_USD} $ à vie.`,
      },
      {
        question: "Qu'est-ce que l'Exam Pass ?",
        answer: `Achat unique ${EXAM_PASS_PRICE_USD} $ à vie pour cet examen : simulateurs illimités, mode cartes sur le site, deck Anki (.apkg) quand le SKU l'inclut.`,
      },
      {
        question: "Avertissement",
        answer: disclaimer,
      },
    ],
    es: [
      {
        question: "¿Es material oficial del examen?",
        answer: `No. ${disclaimer}`,
      },
      {
        question: "¿Qué muestra el informe después del simulacro?",
        answer:
          "Veredicto, diagnóstico por tema, ritmo, revisión completa con explicaciones y plan hacia el mazo Anki enlazado.",
      },
      {
        question: "¿De dónde salen las preguntas?",
        answer:
          config.questionSourceNote ??
          "Ítems originales de práctica alineados con los temarios publicados — no preguntas filtradas del examen oficial.",
      },
      {
        question: "¿Hay prueba CCSE gratuita?",
        answer: `Sí — en ${pageUrl}: ${freeCount} preguntas gratis (~${freeMin} min) con informe por tema; el simulacro completo de ${config.questionCount} preguntas requiere Exam Pass ${EXAM_PASS_PRICE_USD} $ de por vida.`,
      },
      {
        question: "¿Qué es Exam Pass?",
        answer: `Pago único ${EXAM_PASS_PRICE_USD} $ de por vida en este examen: simulacros ilimitados, tarjetas en el sitio y mazo Anki cuando el SKU lo incluye.`,
      },
    ],
    de: [
      {
        question: "Ist das offizielles Prüfungsmaterial?",
        answer: `Nein. ${disclaimer}`,
      },
      {
        question: "Was zeigt der Bericht nach dem Mock?",
        answer:
          "Urteil, Themenanalyse, Tempo, vollständige Antwortreview mit Erklärungen und Reparaturplan zum verknüpften Anki-Deck.",
      },
      {
        question: "Woher stammen die Fragen?",
        answer:
          config.questionSourceNote ??
          "Originale Übungsfragen nach veröffentlichten Themenplänen — keine geleakten offiziellen Items.",
      },
      {
        question: "Gibt es einen kostenlosen Test?",
        answer: `Ja — unter ${pageUrl}: ${freeCount} Fragen kostenlos (~${freeMin} Min.) mit Themenbericht; voller ${config.questionCount}-Fragen-Simulator mit Exam Pass ${EXAM_PASS_PRICE_USD} $ lebenslang.`,
      },
      {
        question: "Was ist Exam Pass?",
        answer: `Einmal ${EXAM_PASS_PRICE_USD} $ lebenslang für diese Prüfung: unbegrenzte Simulatoren, Kartenmodus auf der Website, Anki-Deck wenn enthalten.`,
      },
    ],
    nl: [
      {
        question: "Is dit officieel examenmateriaal?",
        answer: `Nee. ${disclaimer}`,
      },
      {
        question: "Wat toont het rapport na de mock?",
        answer:
          "Uitslag, themadiagnose, tempo, volledige antwoordreview met uitleg en herstelplan naar het gekoppelde Anki-deck.",
      },
      {
        question: "Waar komen de vragen vandaan?",
        answer:
          config.questionSourceNote ??
          "Originele oefenvragen volgens gepubliceerde thema's — geen gelekte officiële items.",
      },
      {
        question: "Is er een gratis test?",
        answer: `Ja — op ${pageUrl}: ${freeCount} gratis vragen (~${freeMin} min) met themarapport; volledige simulator ${config.questionCount} vragen via Exam Pass ${EXAM_PASS_PRICE_USD} $ levenslang.`,
      },
      {
        question: "Wat is Exam Pass?",
        answer: `Eenmalig ${EXAM_PASS_PRICE_USD} $ levenslang voor dit examen: onbeperkte simulatoren, kaarten op de site, Anki-deck indien inbegrepen.`,
      },
    ],
    it: [
      {
        question: "È materiale ufficiale d'esame?",
        answer: `No. ${disclaimer}`,
      },
      {
        question: "Cosa mostra il rapporto dopo il mock?",
        answer:
          "Verdetto, diagnosi per tema, ritmo, revisione completa con spiegazioni e piano verso il mazzo Anki collegato.",
      },
      {
        question: "Da dove vengono le domande?",
        answer:
          config.questionSourceNote ??
          "Domande originali allineate ai programmi pubblicati — non item ufficiali trapelati.",
      },
      {
        question: "C'è un test gratuito?",
        answer: `Sì — su ${pageUrl}: ${freeCount} domande gratis (~${freeMin} min) con rapporto per tema; simulazione completa ${config.questionCount} domande con Exam Pass ${EXAM_PASS_PRICE_USD} $ a vita.`,
      },
      {
        question: "Cos'è Exam Pass?",
        answer: `Pagamento unico ${EXAM_PASS_PRICE_USD} $ a vita per questo esame: simulazioni illimitate, card sul sito, mazzo Anki se incluso.`,
      },
    ],
    pt: [
      {
        question: "Isto é material oficial do exame?",
        answer: `Não. ${disclaimer}`,
      },
      {
        question: "O que mostra o relatório após o simulacro?",
        answer:
          "Veredito, diagnóstico por tema, ritmo, revisão completa com explicações e plano para o baralho Anki ligado.",
      },
      {
        question: "De onde vêm as perguntas?",
        answer:
          config.questionSourceNote ??
          "Perguntas originais alinhadas aos temas publicados — não itens oficiais vazados.",
      },
      {
        question: "Há teste gratuito?",
        answer: `Sim — em ${pageUrl}: ${freeCount} perguntas grátis (~${freeMin} min) com relatório por tema; simulacro completo ${config.questionCount} perguntas com Exam Pass ${EXAM_PASS_PRICE_USD} $ vitalício.`,
      },
      {
        question: "O que é Exam Pass?",
        answer: `Pagamento único ${EXAM_PASS_PRICE_USD} $ vitalício neste exame: simulacros ilimitados, cartões no site, baralho Anki quando incluído.`,
      },
    ],
    cs: [
      {
        question: "Je to oficiální maturitní materiál?",
        answer: `Ne. ${disclaimer}`,
      },
      {
        question: "Co ukazuje zpráva po testu?",
        answer:
          "Verdikt, diagnostika podle témat, tempo, plná kontrola odpovědí s vysvětlením a plán k Anki balíčku.",
      },
      {
        question: "Odkud jsou otázky?",
        answer:
          config.questionSourceNote ??
          "Originální cvičné otázky podle zveřejněných osnov — ne uniklé oficiální položky.",
      },
      {
        question: "Je test zdarma?",
        answer: `Ano — na ${pageUrl}: ${freeCount} otázek zdarma (~${freeMin} min) s přehledem témat; plný simulátor ${config.questionCount} otázek přes Exam Pass ${EXAM_PASS_PRICE_USD} $ navždy.`,
      },
      {
        question: "Co je Exam Pass?",
        answer: `Jednorázově ${EXAM_PASS_PRICE_USD} $ navždy pro tento zkouškový SKU: neomezené simulátory, kartičky na webu, Anki balíček pokud je součástí.`,
      },
    ],
    pl: [
      {
        question: "Czy to oficjalny materiał egzaminacyjny?",
        answer: `Nie. ${disclaimer}`,
      },
      {
        question: "Co pokazuje raport po teście?",
        answer:
          "Werdykt, diagnoza tematów, tempo, pełny przegląd odpowiedzi z wyjaśnieniami i plan do talii Anki.",
      },
      {
        question: "Skąd pochodzą pytania?",
        answer:
          config.questionSourceNote ??
          "Oryginalne pytania treningowe wg opublikowanych zagadnień — nie wyciekłe oficjalne itemy.",
      },
      {
        question: "Czy jest bezpłatny test?",
        answer: `Tak — na ${pageUrl}: ${freeCount} pytań gratis (~${freeMin} min) z raportem tematów; pełny symulator ${config.questionCount} pytań przez Exam Pass ${EXAM_PASS_PRICE_USD} $ na zawsze.`,
      },
      {
        question: "Czym jest Exam Pass?",
        answer: `Jednorazowo ${EXAM_PASS_PRICE_USD} $ na zawsze dla tego egzaminu: nieograniczone symulatory, fiszki na stronie, talia Anki gdy w SKU.`,
      },
    ],
    da: [
      {
        question: "Er det officielt eksamensmateriale?",
        answer: `Nej. ${disclaimer}`,
      },
      {
        question: "Hvad viser rapporten efter mock?",
        answer:
          "Dom, emnediagnose, tempo, fuld gennemgang med forklaringer og plan mod det tilknyttede Anki-kort.",
      },
      {
        question: "Hvor kommer spørgsmålene fra?",
        answer:
          config.questionSourceNote ??
          "Originale øvelsesspørgsmål efter offentliggjorte emner — ikke lækkede officielle items.",
      },
      {
        question: "Findes der en gratis test?",
        answer: `Ja — på ${pageUrl}: ${freeCount} gratis spørgsmål (~${freeMin} min) med emnerapport; fuld ${config.questionCount}-spørgsmåls mock med Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
      },
      {
        question: "Hvad er Exam Pass?",
        answer: `Engangsbetaling ${EXAM_PASS_PRICE_USD} $ livstid for denne prøve: ubegrænsede mocks, kort på sitet, Anki-kort når inkluderet.`,
      },
    ],
    fi: [
      {
        question: "Onko tämä virallista koemateriaalia?",
        answer: `Ei. ${disclaimer}`,
      },
      {
        question: "Mitä raportti näyttää mockin jälkeen?",
        answer:
          "Tulos, aihediagnoosi, tempo, täysi vastausten läpikäynti selityksineen ja suunnitelma linkitettyyn Anki-pakkaan.",
      },
      {
        question: "Mistä kysymykset tulevat?",
        answer:
          config.questionSourceNote ??
          "Alkuperäisiä harjoituskysymyksiä julkaistujen aiheiden mukaan — ei vuotaneita virallisia kohteita.",
      },
      {
        question: "Onko ilmainen testi?",
        answer: `Kyllä — ${pageUrl}: ${freeCount} ilmaista kysymystä (~${freeMin} min) aiheraportilla; täysi ${config.questionCount} kysymyksen simulaattori Exam Passilla ${EXAM_PASS_PRICE_USD} $ eliniäksi.`,
      },
      {
        question: "Mikä on Exam Pass?",
        answer: `Kertamaksu ${EXAM_PASS_PRICE_USD} $ eliniäksi tälle kokeelle: rajattomat simulaattorit, kortit sivustolla, Anki-pakka kun kuuluu SKU:hun.`,
      },
    ],
    nb: [
      {
        question: "Er dette offisielt eksamensmateriale?",
        answer: `Nei. ${disclaimer}`,
      },
      {
        question: "Hva viser rapporten etter mock?",
        answer:
          "Dom, emnediagnose, tempo, full gjennomgang med forklaringer og plan mot tilknyttet Anki-kort.",
      },
      {
        question: "Hvor kommer spørsmålene fra?",
        answer:
          config.questionSourceNote ??
          "Originale øvingsspørsmål etter publiserte temaer — ikke lekkede offisielle items.",
      },
      {
        question: "Finnes det gratis test?",
        answer: `Ja — på ${pageUrl}: ${freeCount} gratis spørsmål (~${freeMin} min) med emnerapport; full ${config.questionCount}-spørsmåls mock med Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
      },
      {
        question: "Hva er Exam Pass?",
        answer: `Engangskjøp ${EXAM_PASS_PRICE_USD} $ livstid for denne prøven: ubegrensede mocks, kort på nettstedet, Anki-kort når inkludert.`,
      },
    ],
    sv: [
      {
        question: "Är detta officiellt examensmaterial?",
        answer: `Nej. ${disclaimer}`,
      },
      {
        question: "Vad visar rapporten efter mock?",
        answer:
          "Dom, ämnesdiagnos, tempo, full granskning med förklaringar och plan mot länkat Anki-kort.",
      },
      {
        question: "Var kommer frågorna ifrån?",
        answer:
          config.questionSourceNote ??
          "Originella övningsfrågor enligt publicerade ämnen — inte läckta officiella poster.",
      },
      {
        question: "Finns det gratis test?",
        answer: `Ja — på ${pageUrl}: ${freeCount} gratis frågor (~${freeMin} min) med ämnesrapport; full ${config.questionCount}-frågors mock med Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid.`,
      },
      {
        question: "Vad är Exam Pass?",
        answer: `Engångsköp ${EXAM_PASS_PRICE_USD} $ livstid för detta prov: obegränsade mocks, kort på webbplatsen, Anki-kort när det ingår.`,
      },
    ],
  };

  const base = byLocale[locale] ?? [];
  return base
    .concat(nicheFaqs(config, locale))
    .map((faq) => ({
      question: scrubExamPassBuyerSurface(faq.question),
      answer: scrubExamPassBuyerSurface(faq.answer.replaceAll(siteConfig.url, "uniprep2go.study")),
    }));
}

/** User-visible JSON-LD Offer copy for Exam Pass on non–FR-civique civic mocks. */
export function civicJsonLdExamPassOfferDescription(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
): string {
  const faqs = buildCivicMockExamFaqs(config, locale);
  const examPassFaq = faqs.find((faq) => /Exam Pass/i.test(faq.question));
  if (examPassFaq?.answer) return examPassFaq.answer;
  return scrubExamPassBuyerSurface(
    `One-time $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime for this exam).`,
  );
}
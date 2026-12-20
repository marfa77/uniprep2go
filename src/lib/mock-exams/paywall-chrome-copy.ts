import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";
import { EXAM_PASS_OFFER, EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import { examPassChargesInEuro } from "@/lib/exam-pass-checkout-pricing";
import { FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON } from "@/lib/fr-examen-civique-purchase-path";
import { civicExamPassListPriceLabel } from "./civic-exam-pass-price-label";
import { examPassCheckoutLabelForLocale } from "./mock-result-copy-types";

export type MockPaywallChromeCopy = {
  nextStepEyebrow: string;
  titlePassExhausted: string;
  titleUnlockFull: (questionCount: number) => string;
  bodyPassExhausted: string;
  bodyActiveLabel: (activeLabel: string, questionCount: number) => string;
  bodyCheckoutOffer: (
    questionCount: number,
    freeQuestionCount: number,
    freeAttemptSuffix: string,
    checkoutButton: string,
  ) => string;
  closePaywallAria: string;
  alreadyBoughtLead: string;
  signInLink: string;
  studyFlashcardsPreview: string;
  checkoutButtonLabel: string;
};

const EN: MockPaywallChromeCopy = {
  nextStepEyebrow: "Next step",
  titlePassExhausted: "All attempts on your pass are used",
  titleUnlockFull: (qCount) => `Unlock the full ${qCount}-question mock`,
  bodyPassExhausted: `Paste your activation key again to switch it to unlimited access, or get ${EXAM_PASS_OFFER} for this exam.`,
  bodyActiveLabel: (activeLabel, qCount) =>
    `${activeLabel} — start the full ${qCount}-question mock or flip the question bank.`,
  bodyCheckoutOffer: (qCount, freeQ, freeSuffix, _checkout) =>
    `Get ${EXAM_PASS_OFFER} for the full ${qCount}-question mock, readiness score, complete error explanations, unlimited retakes, on-site flips, and the linked deck when included${freeSuffix}. The first ${freeQ} questions stay free with unlimited retakes.`,
  closePaywallAria: "Close paywall",
  alreadyBoughtLead: "Already bought?",
  signInLink: "Sign in with email",
  studyFlashcardsPreview: "Study as flashcards (free preview)",
  checkoutButtonLabel: EXAM_PASS_OFFER,
};

const FR: MockPaywallChromeCopy = {
  nextStepEyebrow: "Étape suivante",
  titlePassExhausted: "Toutes les tentatives de votre pass sont utilisées",
  titleUnlockFull: (qCount) => `Débloquez le simulateur complet ${qCount} questions`,
  bodyPassExhausted: `Collez à nouveau votre clé d’activation pour passer en accès illimité, ou prenez l’Exam Pass ${EXAM_PASS_PRICE_USD} $ à vie pour cet examen.`,
  bodyActiveLabel: (activeLabel, qCount) =>
    `${activeLabel} — lancez le simulateur ${qCount} questions ou le mode cartes.`,
  bodyCheckoutOffer: (qCount, _freeQ, freeSuffix, checkoutButton) =>
    `${checkoutButton} : simulateur ${qCount} questions, tentatives illimitées, cartes sur le site et deck Anki inclus${freeSuffix}.`,
  closePaywallAria: "Fermer l'écran d'achat",
  alreadyBoughtLead: "Déjà acheté ?",
  signInLink: "Se connecter par e-mail",
  studyFlashcardsPreview: "Réviser en flashcards (aperçu gratuit)",
  checkoutButtonLabel: FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON,
};

const ES: MockPaywallChromeCopy = {
  ...EN,
  nextStepEyebrow: "Siguiente paso",
  titlePassExhausted: "Has usado todos los intentos de tu pase",
  titleUnlockFull: (qCount) => `Desbloquea el simulacro completo de ${qCount} preguntas`,
  bodyPassExhausted: `Vuelve a pegar tu clave de activación para acceso ilimitado, o consigue Exam Pass ${EXAM_PASS_PRICE_USD} $ de por vida para este examen.`,
  bodyActiveLabel: (activeLabel, qCount) =>
    `${activeLabel} — inicia el simulacro de ${qCount} preguntas o el modo tarjetas.`,
  bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
    `Exam Pass ${EXAM_PASS_PRICE_USD} $ de por vida: simulacro de ${qCount} preguntas, intentos ilimitados, tarjetas en el sitio y mazo Anki incluidos${freeSuffix}. Las primeras ${freeQ} preguntas siguen siendo gratis con repeticiones ilimitadas.`,
  closePaywallAria: "Cerrar pantalla de pago",
  alreadyBoughtLead: "¿Ya compraste?",
  signInLink: "Iniciar sesión con correo",
  studyFlashcardsPreview: "Estudiar en flashcards (vista previa gratuita)",
  checkoutButtonLabel: `Exam Pass — ${EXAM_PASS_PRICE_USD} $ de por vida`,
};

const DE: MockPaywallChromeCopy = {
  ...EN,
  nextStepEyebrow: "Nächster Schritt",
  titlePassExhausted: "Alle Versuche Ihres Passes sind aufgebraucht",
  titleUnlockFull: (qCount) => `Vollständigen ${qCount}-Fragen-Simulator freischalten`,
  bodyPassExhausted: `Fügen Sie Ihren Aktivierungsschlüssel erneut ein für unbegrenzten Zugang, oder holen Sie Exam Pass ${EXAM_PASS_PRICE_USD} $ lebenslang für diese Prüfung.`,
  bodyActiveLabel: (activeLabel, qCount) =>
    `${activeLabel} — starten Sie den ${qCount}-Fragen-Simulator oder den Kartenmodus.`,
  bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
    `Exam Pass ${EXAM_PASS_PRICE_USD} $ lebenslang: ${qCount}-Fragen-Simulator, unbegrenzte Versuche, Website-Karten und Anki-Deck inklusive${freeSuffix}. Die ersten ${freeQ} Fragen bleiben kostenlos mit unbegrenzten Wiederholungen.`,
  closePaywallAria: "Zahlungsfenster schließen",
  alreadyBoughtLead: "Schon gekauft?",
  signInLink: "Mit E-Mail anmelden",
  studyFlashcardsPreview: "Als Karteikarten lernen (kostenlose Vorschau)",
  checkoutButtonLabel: `Exam Pass — ${EXAM_PASS_PRICE_USD} $ lebenslang`,
};

function withCheckout(
  locale: MockRunnerUiLocale,
  copy: MockPaywallChromeCopy,
  mockSlug?: string,
): MockPaywallChromeCopy {
  return applyMockPaywallPricing(locale, copy, mockSlug);
}

function applyMockPaywallPricing(
  locale: MockRunnerUiLocale,
  copy: MockPaywallChromeCopy,
  mockSlug?: string,
): MockPaywallChromeCopy {
  const checkoutButtonLabel = examPassCheckoutLabelForLocale(locale, mockSlug);
  if (!mockSlug || !examPassChargesInEuro({ examSlug: mockSlug })) {
    return { ...copy, checkoutButtonLabel };
  }
  const price = civicExamPassListPriceLabel(mockSlug, locale);
  const usdPair = `$${EXAM_PASS_PRICE_USD} $`;
  const replaceUsd = (text: string) => text.split(usdPair).join(price).split(`$${EXAM_PASS_PRICE_USD}`).join(price);
  return {
    ...copy,
    checkoutButtonLabel,
    bodyPassExhausted: replaceUsd(copy.bodyPassExhausted),
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix, checkoutButton) =>
      replaceUsd(copy.bodyCheckoutOffer(qCount, freeQ, freeSuffix, checkoutButton)),
  };
}

const TABLE: Partial<Record<MockRunnerUiLocale, MockPaywallChromeCopy>> = {
  fr: FR,
  es: withCheckout("es", ES),
  de: withCheckout("de", DE),
  nl: withCheckout("nl", {
    ...EN,
    nextStepEyebrow: "Volgende stap",
    titlePassExhausted: "Alle pogingen op uw pass zijn gebruikt",
    titleUnlockFull: (qCount) => `Ontgrendel de volledige ${qCount}-vragen-simulator`,
    bodyPassExhausted: `Plak uw activatiesleutel opnieuw voor onbeperkte toegang, of neem Exam Pass ${EXAM_PASS_PRICE_USD} $ levenslang voor dit examen.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — start de ${qCount}-vragen-simulator of de kaartenmodus.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ levenslang: ${qCount}-vragen-simulator, onbeperkte herkansen, kaarten op de site en Anki-deck inbegrepen${freeSuffix}. De eerste ${freeQ} vragen blijven gratis met onbeperkte herhalingen.`,
    closePaywallAria: "Betaalscherm sluiten",
    alreadyBoughtLead: "Al gekocht?",
    signInLink: "Inloggen met e-mail",
    studyFlashcardsPreview: "Als flashcards studeren (gratis voorbeeld)",
  }),
  it: withCheckout("it", {
    ...EN,
    nextStepEyebrow: "Passo successivo",
    titlePassExhausted: "Hai usato tutti i tentativi del pass",
    titleUnlockFull: (qCount) => `Sblocca il simulatore completo da ${qCount} domande`,
    bodyPassExhausted: `Incolla di nuovo la chiave di attivazione per accesso illimitato, o prendi Exam Pass ${EXAM_PASS_PRICE_USD} $ a vita per questo esame.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — avvia il simulatore da ${qCount} domande o la modalità carte.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ a vita: simulatore da ${qCount} domande, tentativi illimitati, carte sul sito e mazzo Anki inclusi${freeSuffix}. Le prime ${freeQ} domande restano gratuite con ripetizioni illimitate.`,
    closePaywallAria: "Chiudi schermata di pagamento",
    alreadyBoughtLead: "Già acquistato?",
    signInLink: "Accedi con email",
    studyFlashcardsPreview: "Studia come flashcard (anteprima gratuita)",
  }),
  pt: withCheckout("pt", {
    ...EN,
    nextStepEyebrow: "Próximo passo",
    titlePassExhausted: "Esgotou todas as tentativas do seu passe",
    titleUnlockFull: (qCount) => `Desbloqueie o simulador completo de ${qCount} perguntas`,
    bodyPassExhausted: `Cole novamente a chave de ativação para acesso ilimitado, ou obtenha Exam Pass ${EXAM_PASS_PRICE_USD} $ vitalício para este exame.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — inicie o simulador de ${qCount} perguntas ou o modo cartões.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ vitalício: simulador de ${qCount} perguntas, tentativas ilimitadas, cartões no site e baralho Anki incluídos${freeSuffix}. As primeiras ${freeQ} perguntas continuam grátis com repetições ilimitadas.`,
    closePaywallAria: "Fechar ecrã de pagamento",
    alreadyBoughtLead: "Já comprou?",
    signInLink: "Iniciar sessão com e-mail",
    studyFlashcardsPreview: "Estudar em flashcards (pré-visualização gratuita)",
  }),
  cs: withCheckout("cs", {
    ...EN,
    nextStepEyebrow: "Další krok",
    titlePassExhausted: "Vyčerpali jste všechny pokusy na passu",
    titleUnlockFull: (qCount) => `Odemkněte plný simulátor ${qCount} otázek`,
    bodyPassExhausted: `Znovu vložte aktivační klíč pro neomezený přístup, nebo pořiďte Exam Pass ${EXAM_PASS_PRICE_USD} $ navždy pro tuto zkoušku.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — spusťte simulátor ${qCount} otázek nebo režim kartiček.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ navždy: simulátor ${qCount} otázek, neomezené opakování, kartičky na webu a balíček Anki v ceně${freeSuffix}. Prvních ${freeQ} otázek zůstává zdarma s neomezenými opakováními.`,
    closePaywallAria: "Zavřít platební panel",
    alreadyBoughtLead: "Už zakoupeno?",
    signInLink: "Přihlásit se e-mailem",
    studyFlashcardsPreview: "Studovat jako kartičky (bezplatná ukázka)",
  }),
  pl: withCheckout("pl", {
    ...EN,
    nextStepEyebrow: "Następny krok",
    titlePassExhausted: "Wykorzystałeś wszystkie próby na passie",
    titleUnlockFull: (qCount) => `Odblokuj pełny symulator ${qCount} pytań`,
    bodyPassExhausted: `Wklej ponownie klucz aktywacyjny, aby uzyskać nieograniczony dostęp, lub kup Exam Pass ${EXAM_PASS_PRICE_USD} $ na zawsze dla tego egzaminu.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — uruchom symulator ${qCount} pytań lub tryb fiszek.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ na zawsze: symulator ${qCount} pytań, nieograniczone powtórki, fiszki na stronie i talia Anki w cenie${freeSuffix}. Pierwsze ${freeQ} pytań pozostaje za darmo z nieograniczonymi powtórkami.`,
    closePaywallAria: "Zamknij ekran płatności",
    alreadyBoughtLead: "Już kupione?",
    signInLink: "Zaloguj się e-mailem",
    studyFlashcardsPreview: "Ucz się na fiszkach (darmowy podgląd)",
  }),
  da: withCheckout("da", {
    ...EN,
    nextStepEyebrow: "Næste trin",
    titlePassExhausted: "Alle forsøg på dit pass er brugt",
    titleUnlockFull: (qCount) => `Lås op for den fulde ${qCount}-spørgsmåls-simulator`,
    bodyPassExhausted: `Indsæt din aktiveringsnøgle igen for ubegrænset adgang, eller få Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid for denne prøve.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — start simulatoren med ${qCount} spørgsmål eller korttilstanden.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid: ${qCount}-spørgsmåls-simulator, ubegrænsede forsøg, kort på sitet og Anki-bunke inkluderet${freeSuffix}. De første ${freeQ} spørgsmål forbliver gratis med ubegrænsede genforsøg.`,
    closePaywallAria: "Luk betalingsvindue",
    alreadyBoughtLead: "Allerede købt?",
    signInLink: "Log ind med e-mail",
    studyFlashcardsPreview: "Studer som flashcards (gratis forhåndsvisning)",
  }),
  fi: withCheckout("fi", {
    ...EN,
    nextStepEyebrow: "Seuraava askel",
    titlePassExhausted: "Passin kaikki yritykset on käytetty",
    titleUnlockFull: (qCount) => `Avaa täysi ${qCount} kysymyksen simulaattori`,
    bodyPassExhausted: `Liitä aktivointiavain uudelleen rajattomaan käyttöön tai hanki Exam Pass ${EXAM_PASS_PRICE_USD} $ elinikäisesti tähän kokeeseen.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — käynnistä ${qCount} kysymyksen simulaattori tai korttitila.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ elinikäinen: ${qCount} kysymyksen simulaattori, rajattomat uusinnat, sivuston kortit ja Anki-paketti mukana${freeSuffix}. Ensimmäiset ${freeQ} kysymystä pysyvät ilmaisina rajattomilla uusinneilla.`,
    closePaywallAria: "Sulje maksuruutu",
    alreadyBoughtLead: "Ostitko jo?",
    signInLink: "Kirjaudu sähköpostilla",
    studyFlashcardsPreview: "Opiskele flashcardeina (ilmainen esikatselu)",
  }),
  nb: withCheckout("nb", {
    ...EN,
    nextStepEyebrow: "Neste steg",
    titlePassExhausted: "Alle forsøk på passet er brukt",
    titleUnlockFull: (qCount) => `Lås opp den fulle ${qCount}-spørsmåls-simulatoren`,
    bodyPassExhausted: `Lim inn aktiveringsnøkkelen på nytt for ubegrenset tilgang, eller skaff Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid for denne prøven.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — start simulatoren med ${qCount} spørsmål eller kortmodus.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid: ${qCount}-spørsmåls-simulator, ubegrensede forsøk, kort på nettstedet og Anki-kortstokk inkludert${freeSuffix}. De første ${freeQ} spørsmålene forblir gratis med ubegrenset antall forsøk.`,
    closePaywallAria: "Lukk betalingsvindu",
    alreadyBoughtLead: "Allerede kjøpt?",
    signInLink: "Logg inn med e-post",
    studyFlashcardsPreview: "Studer som flashcards (gratis forhåndsvisning)",
  }),
  sv: withCheckout("sv", {
    ...EN,
    nextStepEyebrow: "Nästa steg",
    titlePassExhausted: "Alla försök på ditt pass är förbrukade",
    titleUnlockFull: (qCount) => `Lås upp hela ${qCount}-frågors simulatorn`,
    bodyPassExhausted: `Klistra in aktiveringsnyckeln igen för obegränsad åtkomst, eller skaffa Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid för detta prov.`,
    bodyActiveLabel: (activeLabel, qCount) =>
      `${activeLabel} — starta ${qCount}-frågors simulatorn eller kortläget.`,
    bodyCheckoutOffer: (qCount, freeQ, freeSuffix) =>
      `Exam Pass ${EXAM_PASS_PRICE_USD} $ livstid: ${qCount}-frågors simulator, obegränsade försök, kort på webbplatsen och Anki-kortlek ingår${freeSuffix}. De första ${freeQ} frågorna förblir gratis med obegränsade omtag.`,
    closePaywallAria: "Stäng betalningsrutan",
    alreadyBoughtLead: "Redan köpt?",
    signInLink: "Logga in med e-post",
    studyFlashcardsPreview: "Studera som flashcards (gratis förhandsvisning)",
  }),
};

export function getMockPaywallChromeCopy(
  locale: MockRunnerUiLocale,
  mockSlug?: string,
): MockPaywallChromeCopy {
  const base = localeCopyOrEn(locale, TABLE, EN);
  return applyMockPaywallPricing(locale, base, mockSlug);
}
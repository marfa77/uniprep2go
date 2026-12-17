import type { MockReport } from "@/lib/mock-exams/types";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { localeCopyOrEn } from "@/lib/mock-exams/locale-copy-fallback";

export type PostmockOfferCopy = {
  heading: string;
  body: string;
  passed: boolean;
};

function isPassVerdict(verdict: MockReport["verdict"]): boolean {
  return verdict === "PASS" || verdict === "READINESS PASS";
}

function gapToPassPercent(report: Pick<MockReport, "scorePercent" | "passThresholdPercent">): number | null {
  const gap = report.passThresholdPercent - report.scorePercent;
  if (!Number.isFinite(gap) || gap <= 0) return null;
  const rounded = Math.round(gap * 10) / 10;
  return rounded > 0 ? rounded : null;
}

function formatGapPercent(gap: number): string {
  return Number.isInteger(gap) ? String(gap) : gap.toFixed(1);
}

function examPassIncludesLine(hasDeck: boolean): { pass: string; fail: string } {
  if (hasDeck) {
    return {
      pass: "all mocks and flashcard decks for this exam, lifetime access",
      fail: "every mock and flashcard deck for this exam, lifetime",
    };
  }
  return {
    pass: "unlimited full mocks for this exam, lifetime access",
    fail: "every mock for this exam, lifetime",
  };
}

export type PostmockOfferStaticCopy = {
  passedHeading: string;
  notPassedHeadingGap: (gapPercent: string) => string;
  notPassedHeadingFallback: string;
  earnedDiscount: string;
  exclusiveBadge: string;
  exclusivityNote: string;
  countdownPrefix: string;
  emailLinkLabel: string;
  emailSubject: string;
  reminderEmailSubject: string;
  openingCheckout: string;
  checkoutError: string;
  emailSent: string;
  sendOffer: string;
  sending: string;
  ariaOffer: string;
};

/** Owner-approved English strings (site default locale). */
export const POSTMOCK_OFFER_COPY: PostmockOfferStaticCopy = {
  passedHeading: "Nice work — you passed this mock.",
  notPassedHeadingGap: (gapPercent: string) =>
    `You finished the mock — you are ${gapPercent}% away from a pass.`,
  notPassedHeadingFallback: "Not a pass yet",
  earnedDiscount:
    "You've earned a personal 25% discount for finishing this mock — valid for the next 24 hours.",
  exclusiveBadge: "Exclusive offer",
  exclusivityNote:
    "Exclusive to mock takers — this price isn't available anywhere else on the site.",
  countdownPrefix: "Offer ends in",
  emailLinkLabel: "Email me this offer",
  emailSubject: "Your exclusive 25% Exam Pass offer (24 hours)",
  reminderEmailSubject: "Reminder: your exclusive 25% Exam Pass offer ends in ~4 hours",
  openingCheckout: "Opening checkout…",
  checkoutError: "Checkout could not start — try again in a moment.",
  emailSent: "Check your inbox — one email per offer.",
  sendOffer: "Send offer",
  sending: "Sending…",
  ariaOffer: "24-hour Exam Pass offer",
};

export const POSTMOCK_OFFER_COPY_FR: PostmockOfferStaticCopy = {
  passedHeading: "Bon travail — vous avez réussi ce simulateur.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulateur terminé — il vous manque ${gapPercent} % pour la réussite.`,
  notPassedHeadingFallback: "Pas encore la réussite",
  earnedDiscount:
    "Vous avez mérité une réduction personnelle de 25 % pour avoir terminé ce simulateur — valable 24 heures.",
  exclusiveBadge: "Offre exclusive",
  exclusivityNote:
    "Réservée aux candidats ayant fait le simulateur — ce prix n’existe nulle part ailleurs sur le site.",
  countdownPrefix: "L’offre se termine dans",
  emailLinkLabel: "M’envoyer cette offre par e-mail",
  emailSubject: "Votre offre exclusive Exam Pass −25 % (24 heures)",
  reminderEmailSubject: "Rappel : votre offre exclusive Exam Pass −25 % se termine dans ~4 h",
  openingCheckout: "Ouverture du paiement…",
  checkoutError: "Le paiement n’a pas pu démarrer — réessayez dans un instant.",
  emailSent: "Consultez votre boîte mail — un seul e-mail par offre.",
  sendOffer: "Envoyer l’offre",
  sending: "Envoi…",
  ariaOffer: "Offre Exam Pass 24 heures",
};

const POSTMOCK_OFFER_COPY_ES: PostmockOfferStaticCopy = {
  passedHeading: "Buen trabajo — has aprobado este simulacro.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulacro terminado — te faltan ${gapPercent} % para aprobar.`,
  notPassedHeadingFallback: "Aún no has aprobado",
  earnedDiscount:
    "Has ganado un 25 % de descuento personal por terminar este simulacro — válido 24 horas.",
  exclusiveBadge: "Oferta exclusiva",
  exclusivityNote:
    "Solo para quienes hicieron el simulacro — este precio no está en ningún otro lugar del sitio.",
  countdownPrefix: "La oferta termina en",
  emailLinkLabel: "Enviarme esta oferta por correo",
  emailSubject: "Tu oferta exclusiva Exam Pass −25 % (24 horas)",
  reminderEmailSubject: "Recordatorio: tu oferta exclusiva Exam Pass −25 % termina en ~4 h",
  openingCheckout: "Abriendo el pago…",
  checkoutError: "No se pudo iniciar el pago — inténtalo de nuevo en un momento.",
  emailSent: "Revisa tu bandeja — un correo por oferta.",
  sendOffer: "Enviar oferta",
  sending: "Enviando…",
  ariaOffer: "Oferta Exam Pass 24 horas",
};

const POSTMOCK_OFFER_COPY_DE: PostmockOfferStaticCopy = {
  passedHeading: "Gut gemacht — Sie haben diesen Simulator bestanden.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulator beendet — Ihnen fehlen ${gapPercent} % zum Bestehen.`,
  notPassedHeadingFallback: "Noch nicht bestanden",
  earnedDiscount:
    "Sie haben 25 % persönlichen Rabatt für diesen Simulator verdient — gültig 24 Stunden.",
  exclusiveBadge: "Exklusives Angebot",
  exclusivityNote:
    "Nur für Simulator-Teilnehmer — dieser Preis gibt es sonst nirgends auf der Website.",
  countdownPrefix: "Angebot endet in",
  emailLinkLabel: "Angebot per E-Mail senden",
  emailSubject: "Ihr exklusives Exam Pass −25 %-Angebot (24 Stunden)",
  reminderEmailSubject: "Erinnerung: Ihr exklusives Exam Pass −25 %-Angebot endet in ~4 h",
  openingCheckout: "Zahlung wird geöffnet…",
  checkoutError: "Zahlung konnte nicht starten — bitte gleich erneut versuchen.",
  emailSent: "Posteingang prüfen — eine E-Mail pro Angebot.",
  sendOffer: "Angebot senden",
  sending: "Wird gesendet…",
  ariaOffer: "24-Stunden-Exam-Pass-Angebot",
};

const POSTMOCK_OFFER_COPY_NL: PostmockOfferStaticCopy = {
  passedHeading: "Goed gedaan — u bent geslaagd voor deze simulator.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulator afgerond — u mist nog ${gapPercent} % om te slagen.`,
  notPassedHeadingFallback: "Nog niet geslaagd",
  earnedDiscount:
    "U verdient 25 % persoonlijke korting voor het afronden van deze simulator — 24 uur geldig.",
  exclusiveBadge: "Exclusieve aanbieding",
  exclusivityNote:
    "Alleen voor simulator-kandidaten — deze prijs staat nergens anders op de site.",
  countdownPrefix: "Aanbieding eindigt over",
  emailLinkLabel: "Stuur mij deze aanbieding per e-mail",
  emailSubject: "Uw exclusieve Exam Pass −25 %-aanbieding (24 uur)",
  reminderEmailSubject: "Herinnering: uw exclusieve Exam Pass −25 %-aanbieding eindigt over ~4 u",
  openingCheckout: "Betaling openen…",
  checkoutError: "Betaling kon niet starten — probeer het zo opnieuw.",
  emailSent: "Controleer uw inbox — één e-mail per aanbieding.",
  sendOffer: "Aanbieding versturen",
  sending: "Verzenden…",
  ariaOffer: "24-uurs Exam Pass-aanbieding",
};

const POSTMOCK_OFFER_COPY_IT: PostmockOfferStaticCopy = {
  passedHeading: "Ottimo lavoro — hai superato questo simulatore.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulatore completato — ti manca ${gapPercent} % per il superamento.`,
  notPassedHeadingFallback: "Non ancora superato",
  earnedDiscount:
    "Hai guadagnato uno sconto personale del 25 % per aver completato questo simulatore — valido 24 ore.",
  exclusiveBadge: "Offerta esclusiva",
  exclusivityNote:
    "Riservata a chi ha fatto il simulatore — questo prezzo non è altrove sul sito.",
  countdownPrefix: "L'offerta scade tra",
  emailLinkLabel: "Inviami questa offerta via email",
  emailSubject: "La tua offerta esclusiva Exam Pass −25 % (24 ore)",
  reminderEmailSubject: "Promemoria: la tua offerta esclusiva Exam Pass −25 % scade tra ~4 h",
  openingCheckout: "Apertura pagamento…",
  checkoutError: "Impossibile avviare il pagamento — riprova tra un momento.",
  emailSent: "Controlla la posta — un'email per offerta.",
  sendOffer: "Invia offerta",
  sending: "Invio…",
  ariaOffer: "Offerta Exam Pass 24 ore",
};

const POSTMOCK_OFFER_COPY_PT: PostmockOfferStaticCopy = {
  passedHeading: "Bom trabalho — passou neste simulador.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulador concluído — faltam-lhe ${gapPercent} % para passar.`,
  notPassedHeadingFallback: "Ainda não passou",
  earnedDiscount:
    "Ganhou 25 % de desconto pessoal por concluir este simulador — válido 24 horas.",
  exclusiveBadge: "Oferta exclusiva",
  exclusivityNote:
    "Só para quem fez o simulador — este preço não existe noutro sítio no site.",
  countdownPrefix: "A oferta termina em",
  emailLinkLabel: "Enviar-me esta oferta por e-mail",
  emailSubject: "A sua oferta exclusiva Exam Pass −25 % (24 horas)",
  reminderEmailSubject: "Lembrete: a sua oferta exclusiva Exam Pass −25 % termina em ~4 h",
  openingCheckout: "A abrir pagamento…",
  checkoutError: "Não foi possível iniciar o pagamento — tente novamente dentro de momentos.",
  emailSent: "Verifique o e-mail — um e-mail por oferta.",
  sendOffer: "Enviar oferta",
  sending: "A enviar…",
  ariaOffer: "Oferta Exam Pass 24 horas",
};

const POSTMOCK_OFFER_COPY_CS: PostmockOfferStaticCopy = {
  passedHeading: "Výborně — tento simulátor jste splnili.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulátor dokončen — ke splnění vám chybí ${gapPercent} %.`,
  notPassedHeadingFallback: "Zatím nesplněno",
  earnedDiscount:
    "Získáváte 25% osobní slevu za dokončení simulátoru — platí 24 hodin.",
  exclusiveBadge: "Exkluzivní nabídka",
  exclusivityNote:
    "Pouze pro absolvující simulátor — tuto cenu jinde na webu nenajdete.",
  countdownPrefix: "Nabídka končí za",
  emailLinkLabel: "Poslat nabídku e-mailem",
  emailSubject: "Vaše exkluzivní nabídka Exam Pass −25 % (24 hodin)",
  reminderEmailSubject: "Připomínka: vaše nabídka Exam Pass −25 % končí za ~4 h",
  openingCheckout: "Otevírám platbu…",
  checkoutError: "Platbu se nepodařilo spustit — zkuste to za chvíli znovu.",
  emailSent: "Zkontrolujte e-mail — jeden e-mail na nabídku.",
  sendOffer: "Odeslat nabídku",
  sending: "Odesílání…",
  ariaOffer: "24hodinová nabídka Exam Pass",
};

const POSTMOCK_OFFER_COPY_PL: PostmockOfferStaticCopy = {
  passedHeading: "Dobra robota — zdałeś ten symulator.",
  notPassedHeadingGap: (gapPercent) =>
    `Symulator ukończony — brakuje Ci ${gapPercent} % do zaliczenia.`,
  notPassedHeadingFallback: "Jeszcze niezaliczony",
  earnedDiscount:
    "Zyskujesz 25% osobistą zniżkę za ukończenie symulatora — ważna 24 godziny.",
  exclusiveBadge: "Oferta ekskluzywna",
  exclusivityNote:
    "Tylko dla osób po symulatorze — tej ceny nie ma nigdzie indziej na stronie.",
  countdownPrefix: "Oferta kończy się za",
  emailLinkLabel: "Wyślij mi ofertę e-mailem",
  emailSubject: "Twoja ekskluzywna oferta Exam Pass −25 % (24 godziny)",
  reminderEmailSubject: "Przypomnienie: oferta Exam Pass −25 % kończy się za ~4 h",
  openingCheckout: "Otwieranie płatności…",
  checkoutError: "Nie udało się rozpocząć płatności — spróbuj za chwilę.",
  emailSent: "Sprawdź skrzynkę — jeden e-mail na ofertę.",
  sendOffer: "Wyślij ofertę",
  sending: "Wysyłanie…",
  ariaOffer: "24-godzinna oferta Exam Pass",
};

const POSTMOCK_OFFER_COPY_DA: PostmockOfferStaticCopy = {
  passedHeading: "Godt gået — du bestod denne simulator.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulator afsluttet — du mangler ${gapPercent} % for at bestå.`,
  notPassedHeadingFallback: "Ikke bestået endnu",
  earnedDiscount:
    "Du har fortjent 25 % personlig rabat for at afslutte simulatoren — gyldig i 24 timer.",
  exclusiveBadge: "Eksklusivt tilbud",
  exclusivityNote:
    "Kun til dem der tog simulatoren — denne pris findes ikke andre steder på sitet.",
  countdownPrefix: "Tilbuddet slutter om",
  emailLinkLabel: "Send mig dette tilbud på e-mail",
  emailSubject: "Dit eksklusive Exam Pass −25 %-tilbud (24 timer)",
  reminderEmailSubject: "Påmindelse: dit Exam Pass −25 %-tilbud slutter om ~4 t",
  openingCheckout: "Åbner betaling…",
  checkoutError: "Betaling kunne ikke startes — prøv igen om et øjeblik.",
  emailSent: "Tjek indbakken — én e-mail pr. tilbud.",
  sendOffer: "Send tilbud",
  sending: "Sender…",
  ariaOffer: "24-timers Exam Pass-tilbud",
};

const POSTMOCK_OFFER_COPY_FI: PostmockOfferStaticCopy = {
  passedHeading: "Hyvin tehty — läpäisit tämän simulaattorin.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulaattori valmis — läpäisyyn puuttuu ${gapPercent} %.`,
  notPassedHeadingFallback: "Ei vielä läpäisty",
  earnedDiscount:
    "Sait 25 %:n henkilökohtaisen alennuksen simulaattorin suorituksesta — voimassa 24 tuntia.",
  exclusiveBadge: "Yksinoikeustarjous",
  exclusivityNote:
    "Vain simulaattorin tehneille — tätä hintaa ei ole muualla sivustolla.",
  countdownPrefix: "Tarjous päättyy",
  emailLinkLabel: "Lähetä tarjous sähköpostiini",
  emailSubject: "Yksinoikeudellinen Exam Pass −25 % -tarjous (24 h)",
  reminderEmailSubject: "Muistutus: Exam Pass −25 % -tarjous päättyy ~4 h kuluttua",
  openingCheckout: "Avataan maksua…",
  checkoutError: "Maksua ei voitu aloittaa — yritä hetken kuluttua.",
  emailSent: "Tarkista sähköposti — yksi viesti per tarjous.",
  sendOffer: "Lähetä tarjous",
  sending: "Lähetetään…",
  ariaOffer: "24 tunnin Exam Pass -tarjous",
};

const POSTMOCK_OFFER_COPY_NB: PostmockOfferStaticCopy = {
  passedHeading: "Bra jobba — du besto denne simulatoren.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulatoren fullført — du mangler ${gapPercent} % for å bestå.`,
  notPassedHeadingFallback: "Ikke bestått ennå",
  earnedDiscount:
    "Du har fortjent 25 % personlig rabatt for å fullføre simulatoren — gyldig i 24 timer.",
  exclusiveBadge: "Eksklusivt tilbud",
  exclusivityNote:
    "Kun for dem som tok simulatoren — denne prisen finnes ikke andre steder på nettstedet.",
  countdownPrefix: "Tilbudet slutter om",
  emailLinkLabel: "Send meg dette tilbudet på e-post",
  emailSubject: "Ditt eksklusive Exam Pass −25 %-tilbud (24 timer)",
  reminderEmailSubject: "Påminnelse: Exam Pass −25 %-tilbudet slutter om ~4 t",
  openingCheckout: "Åpner betaling…",
  checkoutError: "Betaling kunne ikke startes — prøv igjen om et øyeblikk.",
  emailSent: "Sjekk innboksen — én e-post per tilbud.",
  sendOffer: "Send tilbud",
  sending: "Sender…",
  ariaOffer: "24-timers Exam Pass-tilbud",
};

const POSTMOCK_OFFER_COPY_SV: PostmockOfferStaticCopy = {
  passedHeading: "Bra jobbat — du klarade den här simulatorn.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulatorn klar — du saknar ${gapPercent} % för att bli godkänd.`,
  notPassedHeadingFallback: "Inte godkänd än",
  earnedDiscount:
    "Du har förtjänat 25 % personlig rabatt för att slutföra simulatorn — giltig i 24 timmar.",
  exclusiveBadge: "Exklusivt erbjudande",
  exclusivityNote:
    "Endast för dig som gjorde simulatorn — det här priset finns inte någon annanstans på sajten.",
  countdownPrefix: "Erbjudandet slutar om",
  emailLinkLabel: "Skicka erbjudandet till min e-post",
  emailSubject: "Ditt exklusiva Exam Pass −25 %-erbjudande (24 timmar)",
  reminderEmailSubject: "Påminnelse: ditt Exam Pass −25 %-erbjudande slutar om ~4 h",
  openingCheckout: "Öppnar betalning…",
  checkoutError: "Betalningen kunde inte startas — försök igen om en stund.",
  emailSent: "Kolla inkorgen — ett mejl per erbjudande.",
  sendOffer: "Skicka erbjudande",
  sending: "Skickar…",
  ariaOffer: "24-timmars Exam Pass-erbjudande",
};

const POSTMOCK_STATIC_BY_LOCALE: Partial<Record<MockRunnerUiLocale, PostmockOfferStaticCopy>> = {
  fr: POSTMOCK_OFFER_COPY_FR,
  es: POSTMOCK_OFFER_COPY_ES,
  de: POSTMOCK_OFFER_COPY_DE,
  nl: POSTMOCK_OFFER_COPY_NL,
  it: POSTMOCK_OFFER_COPY_IT,
  pt: POSTMOCK_OFFER_COPY_PT,
  cs: POSTMOCK_OFFER_COPY_CS,
  pl: POSTMOCK_OFFER_COPY_PL,
  da: POSTMOCK_OFFER_COPY_DA,
  fi: POSTMOCK_OFFER_COPY_FI,
  nb: POSTMOCK_OFFER_COPY_NB,
  sv: POSTMOCK_OFFER_COPY_SV,
};

export function getPostmockOfferStaticCopy(locale: MockRunnerUiLocale): PostmockOfferStaticCopy {
  return localeCopyOrEn(locale, POSTMOCK_STATIC_BY_LOCALE, POSTMOCK_OFFER_COPY);
}

type IncludesLine = { pass: string; fail: string };

const EXAM_PASS_INCLUDES: Partial<Record<MockRunnerUiLocale, (hasDeck: boolean) => IncludesLine>> = {
  fr: (hasDeck) =>
    hasDeck
      ? {
          pass: "tous les simulateurs et decks Anki pour cet examen, accès à vie",
          fail: "chaque simulateur et deck Anki pour cet examen, à vie",
        }
      : {
          pass: "simulateurs complets illimités pour cet examen, accès à vie",
          fail: "tous les simulateurs pour cet examen, à vie",
        },
  es: (hasDeck) =>
    hasDeck
      ? {
          pass: "todos los simulacros y mazos Anki de este examen, acceso de por vida",
          fail: "cada simulacro y mazo Anki de este examen, de por vida",
        }
      : {
          pass: "simulacros completos ilimitados de este examen, acceso de por vida",
          fail: "todos los simulacros de este examen, de por vida",
        },
  de: (hasDeck) =>
    hasDeck
      ? {
          pass: "alle Simulatoren und Anki-Decks für diese Prüfung, lebenslanger Zugang",
          fail: "jeden Simulator und jedes Anki-Deck für diese Prüfung, lebenslang",
        }
      : {
          pass: "unbegrenzte volle Simulatoren für diese Prüfung, lebenslanger Zugang",
          fail: "alle Simulatoren für diese Prüfung, lebenslang",
        },
  nl: (hasDeck) =>
    hasDeck
      ? {
          pass: "alle simulatoren en Anki-decks voor dit examen, levenslange toegang",
          fail: "elke simulator en elk Anki-deck voor dit examen, levenslang",
        }
      : {
          pass: "onbeperkte volledige simulatoren voor dit examen, levenslange toegang",
          fail: "alle simulatoren voor dit examen, levenslang",
        },
  it: (hasDeck) =>
    hasDeck
      ? {
          pass: "tutti i simulatori e mazzi Anki per questo esame, accesso a vita",
          fail: "ogni simulatore e mazzo Anki per questo esame, a vita",
        }
      : {
          pass: "simulatori completi illimitati per questo esame, accesso a vita",
          fail: "tutti i simulatori per questo esame, a vita",
        },
  pt: (hasDeck) =>
    hasDeck
      ? {
          pass: "todos os simuladores e baralhos Anki deste exame, acesso vitalício",
          fail: "cada simulador e baralho Anki deste exame, vitalício",
        }
      : {
          pass: "simuladores completos ilimitados deste exame, acesso vitalício",
          fail: "todos os simuladores deste exame, vitalício",
        },
  cs: (hasDeck) =>
    hasDeck
      ? {
          pass: "všechny simulátory a Anki balíčky k této zkoušce, přístup navždy",
          fail: "každý simulátor a Anki balíček k této zkoušce, navždy",
        }
      : {
          pass: "neomezené plné simulátory k této zkoušce, přístup navždy",
          fail: "všechny simulátory k této zkoušce, navždy",
        },
  pl: (hasDeck) =>
    hasDeck
      ? {
          pass: "wszystkie symulatory i talie Anki do tego egzaminu, dostęp na zawsze",
          fail: "każdy symulator i talia Anki do tego egzaminu, na zawsze",
        }
      : {
          pass: "nieograniczone pełne symulatory do tego egzaminu, dostęp na zawsze",
          fail: "wszystkie symulatory do tego egzaminu, na zawsze",
        },
  da: (hasDeck) =>
    hasDeck
      ? {
          pass: "alle simulatorer og Anki-decks til denne prøve, livstidsadgang",
          fail: "hver simulator og hvert Anki-deck til denne prøve, livstid",
        }
      : {
          pass: "ubegrænsede fulde simulatorer til denne prøve, livstidsadgang",
          fail: "alle simulatorer til denne prøve, livstid",
        },
  fi: (hasDeck) =>
    hasDeck
      ? {
          pass: "kaikki simulaattorit ja Anki-pakat tälle kokeelle, elinikäinen käyttö",
          fail: "jokainen simulaattori ja Anki-pakka tälle kokeelle, elinikäinen",
        }
      : {
          pass: "rajattomat täydet simulaattorit tälle kokeelle, elinikäinen käyttö",
          fail: "kaikki simulaattorit tälle kokeelle, elinikäinen",
        },
  nb: (hasDeck) =>
    hasDeck
      ? {
          pass: "alle simulatorer og Anki-kortstokker for denne prøven, livstids tilgang",
          fail: "hver simulator og hver Anki-kortstokk for denne prøven, livstid",
        }
      : {
          pass: "ubegrensede fulle simulatorer for denne prøven, livstids tilgang",
          fail: "alle simulatorer for denne prøven, livstid",
        },
  sv: (hasDeck) =>
    hasDeck
      ? {
          pass: "alla simulatorer och Anki-kortlekar för det här provet, livstidsåtkomst",
          fail: "varje simulator och Anki-kortlek för det här provet, livstid",
        }
      : {
          pass: "obegränsade fullständiga simulatorer för det här provet, livstidsåtkomst",
          fail: "alla simulatorer för det här provet, livstid",
        },
};

const EXAM_FALLBACK: Partial<Record<MockRunnerUiLocale, string>> = {
  fr: "cet examen",
  es: "este examen",
  de: "diese Prüfung",
  nl: "dit examen",
  it: "questo esame",
  pt: "este exame",
  cs: "tuto zkoušku",
  pl: "ten egzamin",
  da: "denne prøve",
  fi: "tämä koe",
  nb: "denne prøven",
  sv: "det här provet",
};

const PASS_BODY: Partial<Record<MockRunnerUiLocale, (exam: string, includes: string, discount: string) => string>> = {
  fr: (exam, includes, discount) =>
    `Bon départ — verrouillez l’Exam Pass ${exam} (${includes}). ${discount}`,
  es: (exam, includes, discount) =>
    `Buen comienzo — consolida el Exam Pass ${exam} (${includes}). ${discount}`,
  de: (exam, includes, discount) =>
    `Guter Start — sichern Sie den Exam Pass ${exam} (${includes}). ${discount}`,
  nl: (exam, includes, discount) =>
    `Goede start — vergrendel Exam Pass ${exam} (${includes}). ${discount}`,
  it: (exam, includes, discount) =>
    `Ottimo inizio — blocca l'Exam Pass ${exam} (${includes}). ${discount}`,
  pt: (exam, includes, discount) =>
    `Bom começo — fixe o Exam Pass ${exam} (${includes}). ${discount}`,
  cs: (exam, includes, discount) =>
    `Dobrý začátek — zajistěte si Exam Pass ${exam} (${includes}). ${discount}`,
  pl: (exam, includes, discount) =>
    `Dobry start — zabezpiecz Exam Pass ${exam} (${includes}). ${discount}`,
  da: (exam, includes, discount) =>
    `God start — lås Exam Pass ${exam} (${includes}). ${discount}`,
  fi: (exam, includes, discount) =>
    `Hyvä alku — lukitse Exam Pass ${exam} (${includes}). ${discount}`,
  nb: (exam, includes, discount) =>
    `God start — lås Exam Pass ${exam} (${includes}). ${discount}`,
  sv: (exam, includes, discount) =>
    `Bra start — lås Exam Pass ${exam} (${includes}). ${discount}`,
};

const FAIL_BODY: Partial<Record<MockRunnerUiLocale, (exam: string, includes: string, discount: string) => string>> = {
  fr: (exam, includes, discount) =>
    `Travaillez les thèmes faibles avec l’Exam Pass ${exam} — ${includes}. ${discount}`,
  es: (exam, includes, discount) =>
    `Trabaja temas débiles con el Exam Pass ${exam} — ${includes}. ${discount}`,
  de: (exam, includes, discount) =>
    `Üben Sie schwache Themen mit Exam Pass ${exam} — ${includes}. ${discount}`,
  nl: (exam, includes, discount) =>
    `Oefen zwakke onderwerpen met Exam Pass ${exam} — ${includes}. ${discount}`,
  it: (exam, includes, discount) =>
    `Lavora gli argomenti deboli con Exam Pass ${exam} — ${includes}. ${discount}`,
  pt: (exam, includes, discount) =>
    `Trabalhe temas fracos com o Exam Pass ${exam} — ${includes}. ${discount}`,
  cs: (exam, includes, discount) =>
    `Procvičte slabá témata s Exam Pass ${exam} — ${includes}. ${discount}`,
  pl: (exam, includes, discount) =>
    `Ćwicz słabe tematy z Exam Pass ${exam} — ${includes}. ${discount}`,
  da: (exam, includes, discount) =>
    `Træn svage emner med Exam Pass ${exam} — ${includes}. ${discount}`,
  fi: (exam, includes, discount) =>
    `Harjoittele heikkoja aiheita Exam Passilla ${exam} — ${includes}. ${discount}`,
  nb: (exam, includes, discount) =>
    `Øv svake emner med Exam Pass ${exam} — ${includes}. ${discount}`,
  sv: (exam, includes, discount) =>
    `Träna svaga ämnen med Exam Pass ${exam} — ${includes}. ${discount}`,
};

function examPassIncludesForLocale(locale: MockRunnerUiLocale, hasDeck: boolean): IncludesLine {
  return EXAM_PASS_INCLUDES[locale]?.(hasDeck) ?? examPassIncludesLine(hasDeck);
}

export function buildPostmockOfferCopy(input: {
  report: Pick<MockReport, "verdict" | "scorePercent" | "passThresholdPercent">;
  examShortName: string;
  examSlug?: string;
  hasDeck: boolean;
  locale?: MockRunnerUiLocale;
}): PostmockOfferCopy {
  const locale = input.locale ?? "en";
  const staticCopy = getPostmockOfferStaticCopy(locale);
  const exam = input.examShortName.trim() || EXAM_FALLBACK[locale] || "this exam";
  const includes = examPassIncludesForLocale(locale, input.hasDeck);
  const passed = isPassVerdict(input.report.verdict);

  if (passed) {
    const body =
      PASS_BODY[locale]?.(exam, includes.pass, staticCopy.earnedDiscount) ??
      `Great start — lock in the ${exam} Exam Pass (${includes.pass}). ${staticCopy.earnedDiscount}`;
    return {
      passed: true,
      heading: staticCopy.passedHeading,
      body,
    };
  }

  const gap = gapToPassPercent(input.report);
  const heading = gap
    ? staticCopy.notPassedHeadingGap(formatGapPercent(gap))
    : staticCopy.notPassedHeadingFallback;

  const body =
    FAIL_BODY[locale]?.(exam, includes.fail, staticCopy.earnedDiscount) ??
    `Drill weak topics with the ${exam} Exam Pass — ${includes.fail}. ${staticCopy.earnedDiscount}`;

  return {
    passed: false,
    heading,
    body,
  };
}
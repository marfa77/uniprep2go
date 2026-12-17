import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

export type CivicCookieConsentCopy = {
  dialogTitle: string;
  statusAccepted: string;
  statusRejected: string;
  statusDefault: string;
  bodyIntro: string;
  policyLead: string;
  cookiePolicy: string;
  privacyPolicy: string;
  turnOff: string;
  allow: string;
  close: string;
  bannerAriaLabel: string;
  bannerTitle: string;
  bannerMobileLead: string;
  bannerDetailsLink: string;
  bannerBody: string;
  rejectAnalytics: string;
  acceptAnalytics: string;
  /** Word between cookie and privacy policy links in the banner body (e.g. "and", "y", "et"). */
  policyAnd: string;
};

const EN: CivicCookieConsentCopy = {
  dialogTitle: "Cookie settings",
  statusAccepted: "Analytics on",
  statusRejected: "Analytics off",
  statusDefault: "Default for your region",
  bodyIntro:
    "Optional analytics include Google Analytics, Ahrefs Analytics, and Microsoft Clarity session recording. First-party /api/events metrics always run without third-party cookies.",
  policyLead: "See our",
  cookiePolicy: "Cookie Policy",
  privacyPolicy: "Privacy Policy",
  turnOff: "Turn off analytics",
  allow: "Allow analytics",
  close: "Close",
  bannerAriaLabel: "Cookie consent",
  bannerTitle: "Cookies and analytics",
  bannerMobileLead: "Optional analytics cookies.",
  bannerDetailsLink: "Details",
  bannerBody:
    "We use strictly necessary local storage for your cookie choice. Optional Google Analytics, Ahrefs Analytics, and Microsoft Clarity session recording load only when you accept. Basic first-party page metrics run without cookies. See our",
  rejectAnalytics: "Reject analytics",
  acceptAnalytics: "Accept analytics",
  policyAnd: "and",
};

const FR: CivicCookieConsentCopy = {
  dialogTitle: "Paramètres cookies",
  statusAccepted: "Analytique activée",
  statusRejected: "Analytique désactivée",
  statusDefault: "Réglage par défaut pour votre région",
  bodyIntro:
    "L'analytique optionnelle inclut Google Analytics, Ahrefs Analytics et l'enregistrement Clarity. Les métriques first-party /api/events fonctionnent sans cookies tiers.",
  policyLead: "Voir notre",
  cookiePolicy: "Politique de cookies",
  privacyPolicy: "Politique de confidentialité",
  turnOff: "Désactiver l'analytique",
  allow: "Autoriser l'analytique",
  close: "Fermer",
  bannerAriaLabel: "Consentement cookies",
  bannerTitle: "Cookies et analytique",
  bannerMobileLead: "Cookies analytiques optionnels.",
  bannerDetailsLink: "Détails",
  bannerBody:
    "Stockage local strictement nécessaire pour votre choix. Google Analytics, Ahrefs Analytics et Microsoft Clarity ne se chargent qu'après acceptation. Les métriques first-party /api/events fonctionnent sans cookies tiers. Voir notre",
  rejectAnalytics: "Refuser l'analytique",
  acceptAnalytics: "Accepter l'analytique",
  policyAnd: "et",
};

const ES: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Ajustes de cookies",
  statusAccepted: "Analítica activada",
  statusRejected: "Analítica desactivada",
  statusDefault: "Valor por defecto de su región",
  bodyIntro:
    "La analítica opcional incluye Google Analytics, Ahrefs Analytics y grabación Clarity. Las métricas propias /api/events funcionan sin cookies de terceros.",
  policyLead: "Consulte nuestra",
  cookiePolicy: "Política de cookies",
  privacyPolicy: "Política de privacidad",
  turnOff: "Desactivar analítica",
  allow: "Permitir analítica",
  close: "Cerrar",
};

const DE: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Cookie-Einstellungen",
  statusAccepted: "Analyse aktiv",
  statusRejected: "Analyse aus",
  statusDefault: "Standard für Ihre Region",
  bodyIntro:
    "Optionale Analyse umfasst Google Analytics, Ahrefs Analytics und Microsoft Clarity. First-Party-/api/events-Metriken laufen ohne Drittanbieter-Cookies.",
  policyLead: "Siehe unsere",
  cookiePolicy: "Cookie-Richtlinie",
  privacyPolicy: "Datenschutzerklärung",
  turnOff: "Analyse deaktivieren",
  allow: "Analyse erlauben",
  close: "Schließen",
};

const NL: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Cookie-instellingen",
  statusAccepted: "Analyse aan",
  statusRejected: "Analyse uit",
  statusDefault: "Standaard voor uw regio",
  bodyIntro:
    "Optionele analyse omvat Google Analytics, Ahrefs Analytics en Microsoft Clarity. First-party /api/events draait zonder cookies van derden.",
  policyLead: "Zie ons",
  cookiePolicy: "Cookiebeleid",
  privacyPolicy: "Privacybeleid",
  turnOff: "Analyse uitzetten",
  allow: "Analyse toestaan",
  close: "Sluiten",
};

const IT: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Impostazioni cookie",
  statusAccepted: "Analisi attiva",
  statusRejected: "Analisi disattivata",
  statusDefault: "Predefinito per la tua regione",
  bodyIntro:
    "L'analisi facoltativa include Google Analytics, Ahrefs Analytics e Microsoft Clarity. Le metriche first-party /api/events funzionano senza cookie di terze parti.",
  policyLead: "Consulta la nostra",
  cookiePolicy: "Informativa sui cookie",
  privacyPolicy: "Informativa sulla privacy",
  turnOff: "Disattiva analisi",
  allow: "Consenti analisi",
  close: "Chiudi",
};

const PT: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Definições de cookies",
  statusAccepted: "Análise ativa",
  statusRejected: "Análise desativada",
  statusDefault: "Predefinição da sua região",
  bodyIntro:
    "A análise opcional inclui Google Analytics, Ahrefs Analytics e Microsoft Clarity. Métricas próprias /api/events funcionam sem cookies de terceiros.",
  policyLead: "Consulte a nossa",
  cookiePolicy: "Política de cookies",
  privacyPolicy: "Política de privacidade",
  turnOff: "Desativar análise",
  allow: "Permitir análise",
  close: "Fechar",
};

const CS: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Nastavení cookies",
  statusAccepted: "Analytika zapnuta",
  statusRejected: "Analytika vypnuta",
  statusDefault: "Výchozí pro váš region",
  bodyIntro:
    "Volitelná analytika zahrnuje Google Analytics, Ahrefs Analytics a Microsoft Clarity. Metriky first-party /api/events běží bez cookies třetích stran.",
  policyLead: "Viz naše",
  cookiePolicy: "Zásady cookies",
  privacyPolicy: "Zásady ochrany osobních údajů",
  turnOff: "Vypnout analytiku",
  allow: "Povolit analytiku",
  close: "Zavřít",
};

const PL: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Ustawienia plików cookie",
  statusAccepted: "Analityka włączona",
  statusRejected: "Analityka wyłączona",
  statusDefault: "Domyślne dla Twojego regionu",
  bodyIntro:
    "Opcjonalna analityka obejmuje Google Analytics, Ahrefs Analytics i Microsoft Clarity. Metryki first-party /api/events działają bez cookies stron trzecich.",
  policyLead: "Zobacz naszą",
  cookiePolicy: "Politykę cookies",
  privacyPolicy: "Politykę prywatności",
  turnOff: "Wyłącz analitykę",
  allow: "Zezwól na analitykę",
  close: "Zamknij",
};

const DA: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Cookieindstillinger",
  statusAccepted: "Analyse til",
  statusRejected: "Analyse fra",
  statusDefault: "Standard for din region",
  bodyIntro:
    "Valgfri analyse omfatter Google Analytics, Ahrefs Analytics og Microsoft Clarity. First-party /api/events kører uden tredjepartscookies.",
  policyLead: "Se vores",
  cookiePolicy: "Cookiepolitik",
  privacyPolicy: "Privatlivspolitik",
  turnOff: "Slå analyse fra",
  allow: "Tillad analyse",
  close: "Luk",
};

const FI: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Evästeasetukset",
  statusAccepted: "Analytiikka päällä",
  statusRejected: "Analytiikka pois",
  statusDefault: "Alueen oletus",
  bodyIntro:
    "Valinnainen analytiikka sisältää Google Analyticsin, Ahrefs Analyticsin ja Microsoft Clarityn. First-party /api/events toimii ilman kolmannen osapuolen evästeitä.",
  policyLead: "Katso",
  cookiePolicy: "Evästekäytäntö",
  privacyPolicy: "Tietosuojakäytäntö",
  turnOff: "Poista analytiikka",
  allow: "Salli analytiikka",
  close: "Sulje",
};

const NB: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Informasjonskapsel-innstillinger",
  statusAccepted: "Analyse på",
  statusRejected: "Analyse av",
  statusDefault: "Standard for regionen din",
  bodyIntro:
    "Valgfri analyse inkluderer Google Analytics, Ahrefs Analytics og Microsoft Clarity. First-party /api/events kjører uten tredjepartscookies.",
  policyLead: "Se vår",
  cookiePolicy: "Retningslinjer for informasjonskapsler",
  privacyPolicy: "Personvernerklæring",
  turnOff: "Slå av analyse",
  allow: "Tillat analyse",
  close: "Lukk",
};

const SV: Partial<CivicCookieConsentCopy> = {
  dialogTitle: "Cookieinställningar",
  statusAccepted: "Analys på",
  statusRejected: "Analys av",
  statusDefault: "Standard för din region",
  bodyIntro:
    "Valfri analys inkluderar Google Analytics, Ahrefs Analytics och Microsoft Clarity. First-party /api/events körs utan tredjepartscookies.",
  policyLead: "Se vår",
  cookiePolicy: "Cookiepolicy",
  privacyPolicy: "Integritetspolicy",
  turnOff: "Stäng av analys",
  allow: "Tillåt analys",
  close: "Stäng",
};

const BANNER_ONLY: Partial<Record<MockRunnerUiLocale, Pick<
  CivicCookieConsentCopy,
  | "bannerAriaLabel"
  | "bannerTitle"
  | "bannerMobileLead"
  | "bannerDetailsLink"
  | "bannerBody"
  | "rejectAnalytics"
  | "acceptAnalytics"
  | "policyAnd"
>>> = {
  es: {
    bannerAriaLabel: "Consentimiento de cookies",
    bannerTitle: "Cookies y analítica",
    bannerMobileLead: "Cookies analíticas opcionales.",
    bannerDetailsLink: "Detalles",
    bannerBody:
      "Almacenamiento local necesario para su elección. Google Analytics, Ahrefs Analytics y Microsoft Clarity solo se cargan si acepta. Las métricas propias /api/events funcionan sin cookies de terceros. Consulte nuestra",
    rejectAnalytics: "Rechazar analítica",
    acceptAnalytics: "Aceptar analítica",
    policyAnd: "y",
  },
  de: {
    bannerAriaLabel: "Cookie-Einwilligung",
    bannerTitle: "Cookies und Analyse",
    bannerMobileLead: "Optionale Analyse-Cookies.",
    bannerDetailsLink: "Details",
    bannerBody:
      "Notwendiger lokaler Speicher für Ihre Wahl. Google Analytics, Ahrefs Analytics und Microsoft Clarity laden nur nach Zustimmung. First-Party-/api/events-Metriken ohne Drittanbieter-Cookies. Siehe unsere",
    rejectAnalytics: "Analyse ablehnen",
    acceptAnalytics: "Analyse akzeptieren",
    policyAnd: "und",
  },
  nl: {
    bannerAriaLabel: "Cookietoestemming",
    bannerTitle: "Cookies en analyse",
    bannerMobileLead: "Optionele analytische cookies.",
    bannerDetailsLink: "Details",
    bannerBody:
      "Strikt noodzakelijke lokale opslag voor uw keuze. Google Analytics, Ahrefs Analytics en Microsoft Clarity laden alleen na acceptatie. First-party /api/events zonder cookies van derden. Zie ons",
    rejectAnalytics: "Analyse weigeren",
    acceptAnalytics: "Analyse accepteren",
    policyAnd: "en",
  },
  it: {
    bannerAriaLabel: "Consenso cookie",
    bannerTitle: "Cookie e analisi",
    bannerMobileLead: "Cookie analitici facoltativi.",
    bannerDetailsLink: "Dettagli",
    bannerBody:
      "Memoria locale necessaria per la scelta. Google Analytics, Ahrefs Analytics e Microsoft Clarity si caricano solo se accetti. Metriche first-party /api/events senza cookie di terze parti. Consulta la nostra",
    rejectAnalytics: "Rifiuta analisi",
    acceptAnalytics: "Accetta analisi",
    policyAnd: "e",
  },
  pt: {
    bannerAriaLabel: "Consentimento de cookies",
    bannerTitle: "Cookies e análise",
    bannerMobileLead: "Cookies analíticos opcionais.",
    bannerDetailsLink: "Detalhes",
    bannerBody:
      "Armazenamento local necessário para a sua escolha. Google Analytics, Ahrefs Analytics e Microsoft Clarity só carregam após aceitar. Métricas próprias /api/events sem cookies de terceiros. Consulte a nossa",
    rejectAnalytics: "Rejeitar análise",
    acceptAnalytics: "Aceitar análise",
    policyAnd: "e",
  },
  cs: {
    bannerAriaLabel: "Souhlas s cookies",
    bannerTitle: "Cookies a analytika",
    bannerMobileLead: "Volitelné analytické cookies.",
    bannerDetailsLink: "Podrobnosti",
    bannerBody:
      "Nezbytné lokální úložiště pro vaši volbu. Google Analytics, Ahrefs Analytics a Microsoft Clarity se načtou jen po souhlasu. Metriky first-party /api/events běží bez cookies třetích stran. Viz naše",
    rejectAnalytics: "Odmítnout analytiku",
    acceptAnalytics: "Přijmout analytiku",
    policyAnd: "a",
  },
  pl: {
    bannerAriaLabel: "Zgoda na cookies",
    bannerTitle: "Pliki cookie i analityka",
    bannerMobileLead: "Opcjonalne pliki cookie analityczne.",
    bannerDetailsLink: "Szczegóły",
    bannerBody:
      "Niezbędna pamięć lokalna dla Twojego wyboru. Google Analytics, Ahrefs Analytics i Microsoft Clarity ładują się dopiero po akceptacji. Metryki first-party /api/events bez cookies stron trzecich. Zobacz naszą",
    rejectAnalytics: "Odrzuć analitykę",
    acceptAnalytics: "Akceptuj analitykę",
    policyAnd: "i",
  },
  da: {
    bannerAriaLabel: "Samtykke til cookies",
    bannerTitle: "Cookies og analyse",
    bannerMobileLead: "Valgfrie analytiske cookies.",
    bannerDetailsLink: "Detaljer",
    bannerBody:
      "Nødvendig lokal lagring til dit valg. Google Analytics, Ahrefs Analytics og Microsoft Clarity indlæses kun ved accept. First-party /api/events uden tredjepartscookies. Se vores",
    rejectAnalytics: "Afvis analyse",
    acceptAnalytics: "Acceptér analyse",
    policyAnd: "og",
  },
  fi: {
    bannerAriaLabel: "Evästesuostumus",
    bannerTitle: "Evästeet ja analytiikka",
    bannerMobileLead: "Valinnaiset analytiikkaevästeet.",
    bannerDetailsLink: "Lisätiedot",
    bannerBody:
      "Välttämätön paikallinen tallennus valinnalle. Google Analytics, Ahrefs Analytics ja Microsoft Clarity latautuvat vain hyväksynnällä. First-party /api/events ilman kolmannen osapuolen evästeitä. Katso",
    rejectAnalytics: "Hylkää analytiikka",
    acceptAnalytics: "Hyväksy analytiikka",
    policyAnd: "ja",
  },
  nb: {
    bannerAriaLabel: "Informasjonskapsel-samtykke",
    bannerTitle: "Informasjonskapsler og analyse",
    bannerMobileLead: "Valgfrie analyse-informasjonskapsler.",
    bannerDetailsLink: "Detaljer",
    bannerBody:
      "Nødvendig lokal lagring for valget ditt. Google Analytics, Ahrefs Analytics og Microsoft Clarity lastes bare ved godkjenning. First-party /api/events uten tredjepartscookies. Se vår",
    rejectAnalytics: "Avslå analyse",
    acceptAnalytics: "Godta analyse",
    policyAnd: "og",
  },
  sv: {
    bannerAriaLabel: "Samtycke till cookies",
    bannerTitle: "Cookies och analys",
    bannerMobileLead: "Valfria analys-cookies.",
    bannerDetailsLink: "Detaljer",
    bannerBody:
      "Nödvändig lokal lagring för ditt val. Google Analytics, Ahrefs Analytics och Microsoft Clarity laddas endast vid godkännande. First-party /api/events utan tredjepartscookies. Se vår",
    rejectAnalytics: "Avvisa analys",
    acceptAnalytics: "Godkänn analys",
    policyAnd: "och",
  },
};

const BY_LOCALE: Record<MockRunnerUiLocale, Partial<CivicCookieConsentCopy>> = {
  en: EN,
  fr: FR,
  es: ES,
  de: DE,
  nl: NL,
  it: IT,
  pt: PT,
  cs: CS,
  pl: PL,
  da: DA,
  fi: FI,
  nb: NB,
  sv: SV,
};

export function getCivicCookieConsentCopy(
  locale: MockRunnerUiLocale,
): CivicCookieConsentCopy {
  const row = localeCopyOrEn(locale, BY_LOCALE, EN);
  return { ...EN, ...row, ...(BANNER_ONLY[locale] ?? {}) };
}
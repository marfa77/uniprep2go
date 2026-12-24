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
  return { ...EN, ...row };
}
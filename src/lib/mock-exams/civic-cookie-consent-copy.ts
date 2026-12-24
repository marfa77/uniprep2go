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
    "You can turn off Google Analytics and Ahrefs Analytics. Microsoft Clarity session recording always runs; when analytics are off, it runs without cookies. First-party /api/events metrics always run without third-party cookies.",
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
    "Vous pouvez désactiver Google Analytics et Ahrefs Analytics. L'enregistrement de session Microsoft Clarity reste toujours actif ; sans analytique, il fonctionne sans cookies. Les métriques first-party /api/events fonctionnent sans cookies tiers.",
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
    "Puede desactivar Google Analytics y Ahrefs Analytics. La grabación de sesiones de Microsoft Clarity siempre está activa; con la analítica desactivada, funciona sin cookies. Las métricas propias /api/events funcionan sin cookies de terceros.",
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
    "Sie können Google Analytics und Ahrefs Analytics ausschalten. Die Sitzungsaufzeichnung von Microsoft Clarity läuft immer; bei ausgeschalteter Analyse ohne Cookies. First-Party-/api/events-Metriken laufen ohne Drittanbieter-Cookies.",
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
    "U kunt Google Analytics en Ahrefs Analytics uitschakelen. De sessieopname van Microsoft Clarity is altijd actief; als analyse uit staat, zonder cookies. First-party /api/events draait zonder cookies van derden.",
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
    "Puoi disattivare Google Analytics e Ahrefs Analytics. La registrazione delle sessioni di Microsoft Clarity è sempre attiva; con l'analisi disattivata funziona senza cookie. Le metriche first-party /api/events funzionano senza cookie di terze parti.",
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
    "Pode desativar o Google Analytics e o Ahrefs Analytics. A gravação de sessões do Microsoft Clarity está sempre ativa; com a análise desativada, funciona sem cookies. Métricas próprias /api/events funcionam sem cookies de terceiros.",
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
    "Google Analytics a Ahrefs Analytics můžete vypnout. Záznam relací Microsoft Clarity běží vždy; při vypnuté analytice bez cookies. Metriky first-party /api/events běží bez cookies třetích stran.",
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
    "Możesz wyłączyć Google Analytics i Ahrefs Analytics. Nagrywanie sesji Microsoft Clarity działa zawsze; przy wyłączonej analityce bez plików cookie. Metryki first-party /api/events działają bez cookies stron trzecich.",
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
    "Du kan slå Google Analytics og Ahrefs Analytics fra. Sessionsoptagelse med Microsoft Clarity kører altid; når analyse er slået fra, uden cookies. First-party /api/events kører uden tredjepartscookies.",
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
    "Voit poistaa Google Analyticsin ja Ahrefs Analyticsin käytöstä. Microsoft Clarityn istuntotallennus on aina käytössä; kun analytiikka on pois päältä, se toimii ilman evästeitä. First-party /api/events toimii ilman kolmannen osapuolen evästeitä.",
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
    "Du kan slå av Google Analytics og Ahrefs Analytics. Øktopptak med Microsoft Clarity kjører alltid; når analyse er slått av, uten informasjonskapsler. First-party /api/events kjører uten tredjepartscookies.",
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
    "Du kan stänga av Google Analytics och Ahrefs Analytics. Sessionsinspelning med Microsoft Clarity körs alltid; när analys är avstängd, utan cookies. First-party /api/events körs utan tredjepartscookies.",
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
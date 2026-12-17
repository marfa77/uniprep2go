import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

export type CivicMockFlowCopy = {
  unlimitedAccessActive: string;
  passAttemptsLeft: (remaining: number) => string;
  freeDiagnosticNeedsExamPass: (examPassOffer: string) => string;
  sessionLoadFailed: string;
  couldNotStartMock: string;
  networkStartError: string;
  couldNotScoreAttempt: string;
  examPassActiveFallback: string;
  activationKeyPlaceholder: string;
  activationKeyChecking: string;
  activationKeyUnlock: string;
  keyRedeemFailed: string;
  keyExhausted: string;
  keyNetworkError: string;
};

const EN: CivicMockFlowCopy = {
  unlimitedAccessActive: "Unlimited access active.",
  passAttemptsLeft: (remaining) =>
    `Pass active: ${remaining} attempt${remaining === 1 ? "" : "s"} left.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Free diagnostic used on this browser. Full mocks need ${offer}.`,
  sessionLoadFailed: "Could not load this mock session. Try starting again.",
  couldNotStartMock: "Could not start the mock. Try again.",
  networkStartError: "Network error — could not start the mock. Try again.",
  couldNotScoreAttempt: "Could not score this attempt. Try again.",
  examPassActiveFallback: "Exam Pass · active",
  activationKeyPlaceholder: "Activation key",
  activationKeyChecking: "Checking…",
  activationKeyUnlock: "Unlock",
  keyRedeemFailed: "Could not unlock with this key.",
  keyExhausted:
    "This key is valid, but all its attempts are already used. Get a new Exam Pass to continue.",
  keyNetworkError: "Network error. Try again.",
};

const FR: CivicMockFlowCopy = {
  unlimitedAccessActive: "Accès illimité actif.",
  passAttemptsLeft: (remaining) =>
    `Pass actif : ${remaining} tentative${remaining === 1 ? "" : "s"} restante${remaining === 1 ? "" : "s"}.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Diagnostic gratuit déjà utilisé sur ce navigateur. Les simulateurs complets nécessitent ${offer}.`,
  sessionLoadFailed: "Impossible de charger cette session. Réessayez de démarrer.",
  couldNotStartMock: "Impossible de lancer le simulateur. Réessayez.",
  networkStartError: "Erreur réseau — impossible de lancer le simulateur. Réessayez.",
  couldNotScoreAttempt: "Impossible de corriger cette tentative. Réessayez.",
  examPassActiveFallback: "Exam Pass · actif",
  activationKeyPlaceholder: "Clé d'activation",
  activationKeyChecking: "Vérification…",
  activationKeyUnlock: "Débloquer",
  keyRedeemFailed: "Cette clé n'a pas débloqué l'accès.",
  keyExhausted:
    "Clé valide, mais toutes les tentatives sont déjà utilisées. Obtenez un nouvel Exam Pass pour continuer.",
  keyNetworkError: "Erreur réseau. Réessayez.",
};

const ES: CivicMockFlowCopy = {
  unlimitedAccessActive: "Acceso ilimitado activo.",
  passAttemptsLeft: (remaining) =>
    `Pass activo: ${remaining} intento${remaining === 1 ? "" : "s"} restante${remaining === 1 ? "" : "s"}.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Diagnóstico gratuito ya usado en este navegador. Los simulacros completos requieren ${offer}.`,
  sessionLoadFailed: "No se pudo cargar la sesión. Intente iniciar de nuevo.",
  couldNotStartMock: "No se pudo iniciar el simulacro. Inténtelo otra vez.",
  networkStartError: "Error de red — no se pudo iniciar el simulacro. Inténtelo otra vez.",
  couldNotScoreAttempt: "No se pudo corregir este intento. Inténtelo otra vez.",
  examPassActiveFallback: "Exam Pass · activo",
  activationKeyPlaceholder: "Clave de activación",
  activationKeyChecking: "Comprobando…",
  activationKeyUnlock: "Desbloquear",
  keyRedeemFailed: "No se pudo desbloquear con esta clave.",
  keyExhausted:
    "Clave válida, pero ya se usaron todos los intentos. Obtenga un nuevo Exam Pass para continuar.",
  keyNetworkError: "Error de red. Inténtelo otra vez.",
};

const DE: CivicMockFlowCopy = {
  unlimitedAccessActive: "Unbegrenzter Zugang aktiv.",
  passAttemptsLeft: (remaining) =>
    `Pass aktiv: noch ${remaining} Versuch${remaining === 1 ? "" : "e"}.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Kostenlose Diagnose in diesem Browser bereits genutzt. Volle Simulatoren erfordern ${offer}.`,
  sessionLoadFailed: "Sitzung konnte nicht geladen werden. Bitte erneut starten.",
  couldNotStartMock: "Simulator konnte nicht gestartet werden. Bitte erneut versuchen.",
  networkStartError: "Netzwerkfehler — Simulator konnte nicht gestartet werden.",
  couldNotScoreAttempt: "Versuch konnte nicht ausgewertet werden. Bitte erneut versuchen.",
  examPassActiveFallback: "Exam Pass · aktiv",
  activationKeyPlaceholder: "Aktivierungsschlüssel",
  activationKeyChecking: "Prüfe…",
  activationKeyUnlock: "Freischalten",
  keyRedeemFailed: "Freischaltung mit diesem Schlüssel fehlgeschlagen.",
  keyExhausted:
    "Schlüssel gültig, aber alle Versuche verbraucht. Neuen Exam Pass holen, um fortzufahren.",
  keyNetworkError: "Netzwerkfehler. Bitte erneut versuchen.",
};

const NL: CivicMockFlowCopy = {
  unlimitedAccessActive: "Onbeperkte toegang actief.",
  passAttemptsLeft: (remaining) =>
    `Pass actief: nog ${remaining} poging${remaining === 1 ? "" : "en"}.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Gratis diagnose al gebruikt in deze browser. Volledige simulaties vereisen ${offer}.`,
  sessionLoadFailed: "Sessie kon niet worden geladen. Probeer opnieuw te starten.",
  couldNotStartMock: "Simulatie kon niet starten. Probeer opnieuw.",
  networkStartError: "Netwerkfout — simulatie kon niet starten.",
  couldNotScoreAttempt: "Poging kon niet worden nagekeken. Probeer opnieuw.",
  examPassActiveFallback: "Exam Pass · actief",
  activationKeyPlaceholder: "Activatiesleutel",
  activationKeyChecking: "Controleren…",
  activationKeyUnlock: "Ontgrendelen",
  keyRedeemFailed: "Ontgrendelen met deze sleutel mislukt.",
  keyExhausted:
    "Sleutel geldig, maar alle pogingen zijn gebruikt. Haal een nieuwe Exam Pass om verder te gaan.",
  keyNetworkError: "Netwerkfout. Probeer opnieuw.",
};

const IT: CivicMockFlowCopy = {
  unlimitedAccessActive: "Accesso illimitato attivo.",
  passAttemptsLeft: (remaining) =>
    `Pass attivo: ${remaining} tentativ${remaining === 1 ? "o" : "i"} rimanent${remaining === 1 ? "e" : "i"}.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Diagnostica gratuita già usata su questo browser. I simulatori completi richiedono ${offer}.`,
  sessionLoadFailed: "Impossibile caricare la sessione. Riprovare ad avviare.",
  couldNotStartMock: "Impossibile avviare il simulatore. Riprovare.",
  networkStartError: "Errore di rete — impossibile avviare il simulatore.",
  couldNotScoreAttempt: "Impossibile valutare il tentativo. Riprovare.",
  examPassActiveFallback: "Exam Pass · attivo",
  activationKeyPlaceholder: "Chiave di attivazione",
  activationKeyChecking: "Verifica…",
  activationKeyUnlock: "Sblocca",
  keyRedeemFailed: "Sblocco con questa chiave non riuscito.",
  keyExhausted:
    "Chiave valida, ma tutti i tentativi sono esauriti. Ottenere un nuovo Exam Pass per continuare.",
  keyNetworkError: "Errore di rete. Riprovare.",
};

const PT: CivicMockFlowCopy = {
  unlimitedAccessActive: "Acesso ilimitado ativo.",
  passAttemptsLeft: (remaining) =>
    `Pass ativo: ${remaining} tentativa${remaining === 1 ? "" : "s"} restante${remaining === 1 ? "" : "s"}.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Diagnóstico gratuito já usado neste browser. Simuladores completos requerem ${offer}.`,
  sessionLoadFailed: "Não foi possível carregar a sessão. Tente iniciar novamente.",
  couldNotStartMock: "Não foi possível iniciar o simulador. Tente novamente.",
  networkStartError: "Erro de rede — não foi possível iniciar o simulador.",
  couldNotScoreAttempt: "Não foi possível corrigir esta tentativa. Tente novamente.",
  examPassActiveFallback: "Exam Pass · ativo",
  activationKeyPlaceholder: "Chave de ativação",
  activationKeyChecking: "A verificar…",
  activationKeyUnlock: "Desbloquear",
  keyRedeemFailed: "Não foi possível desbloquear com esta chave.",
  keyExhausted:
    "Chave válida, mas todas as tentativas já foram usadas. Obtenha um novo Exam Pass para continuar.",
  keyNetworkError: "Erro de rede. Tente novamente.",
};

const CS: CivicMockFlowCopy = {
  unlimitedAccessActive: "Neomezený přístup aktivní.",
  passAttemptsLeft: (remaining) =>
    `Pass aktivní: zbývá ${remaining} pokus${remaining === 1 ? "" : remaining >= 2 && remaining <= 4 ? "y" : "ů"}.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Bezplatná diagnostika v tomto prohlížeči již byla použita. Plné simulace vyžadují ${offer}.`,
  sessionLoadFailed: "Relaci se nepodařilo načíst. Zkuste spustit znovu.",
  couldNotStartMock: "Simulaci se nepodařilo spustit. Zkuste to znovu.",
  networkStartError: "Chyba sítě — simulaci se nepodařilo spustit.",
  couldNotScoreAttempt: "Pokus se nepodařilo vyhodnotit. Zkuste to znovu.",
  examPassActiveFallback: "Exam Pass · aktivní",
  activationKeyPlaceholder: "Aktivační klíč",
  activationKeyChecking: "Kontrola…",
  activationKeyUnlock: "Odemknout",
  keyRedeemFailed: "Tímto klíčem se nepodařilo odemknout přístup.",
  keyExhausted:
    "Klíč je platný, ale všechny pokusy jsou vyčerpány. Pořiďte nový Exam Pass a pokračujte.",
  keyNetworkError: "Chyba sítě. Zkuste to znovu.",
};

function plPassAttemptsLeft(remaining: number): string {
  if (remaining === 1) return "Pass aktywny: pozostała 1 próba.";
  const mod10 = remaining % 10;
  const mod100 = remaining % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `Pass aktywny: pozostały ${remaining} próby.`;
  }
  return `Pass aktywny: pozostało ${remaining} prób.`;
}

const PL: CivicMockFlowCopy = {
  unlimitedAccessActive: "Nielimitowany dostęp aktywny.",
  passAttemptsLeft: plPassAttemptsLeft,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Bezpłatna diagnostyka została już użyta w tej przeglądarce. Pełne symulatory wymagają ${offer}.`,
  sessionLoadFailed: "Nie udało się wczytać sesji. Spróbuj uruchomić ponownie.",
  couldNotStartMock: "Nie udało się uruchomić symulatora. Spróbuj ponownie.",
  networkStartError: "Błąd sieci — nie udało się uruchomić symulatora.",
  couldNotScoreAttempt: "Nie udało się ocenić próby. Spróbuj ponownie.",
  examPassActiveFallback: "Exam Pass · aktywny",
  activationKeyPlaceholder: "Klucz aktywacyjny",
  activationKeyChecking: "Sprawdzanie…",
  activationKeyUnlock: "Odblokuj",
  keyRedeemFailed: "Nie udało się odblokować tym kluczem.",
  keyExhausted:
    "Klucz jest ważny, ale wszystkie próby zostały wykorzystane. Kup nowy Exam Pass, aby kontynuować.",
  keyNetworkError: "Błąd sieci. Spróbuj ponownie.",
};

const DA: CivicMockFlowCopy = {
  unlimitedAccessActive: "Ubegrænset adgang aktiv.",
  passAttemptsLeft: (remaining) =>
    `Pass aktivt: ${remaining} forsøg tilbage.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Gratis diagnose allerede brugt i denne browser. Fulde simuleringer kræver ${offer}.`,
  sessionLoadFailed: "Kunne ikke indlæse sessionen. Prøv at starte igen.",
  couldNotStartMock: "Kunne ikke starte simulatoren. Prøv igen.",
  networkStartError: "Netværksfejl — kunne ikke starte simulatoren.",
  couldNotScoreAttempt: "Kunne ikke bedømme forsøget. Prøv igen.",
  examPassActiveFallback: "Exam Pass · aktiv",
  activationKeyPlaceholder: "Aktiveringsnøgle",
  activationKeyChecking: "Kontrollerer…",
  activationKeyUnlock: "Lås op",
  keyRedeemFailed: "Kunne ikke låse op med denne nøgle.",
  keyExhausted:
    "Nøglen er gyldig, men alle forsøg er brugt. Få et nyt Exam Pass for at fortsætte.",
  keyNetworkError: "Netværksfejl. Prøv igen.",
};

const FI: CivicMockFlowCopy = {
  unlimitedAccessActive: "Rajoittamaton käyttö aktiivinen.",
  passAttemptsLeft: (remaining) =>
    `Pass aktiivinen: ${remaining} yritystä jäljellä.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Ilmainen diagnostiikka on jo käytetty tässä selaimessa. Täydet simulaatiot vaativat ${offer}.`,
  sessionLoadFailed: "Istuntoa ei voitu ladata. Yritä käynnistää uudelleen.",
  couldNotStartMock: "Simulaatiota ei voitu käynnistää. Yritä uudelleen.",
  networkStartError: "Verkkovirhe — simulaatiota ei voitu käynnistää.",
  couldNotScoreAttempt: "Yritystä ei voitu arvioida. Yritä uudelleen.",
  examPassActiveFallback: "Exam Pass · aktiivinen",
  activationKeyPlaceholder: "Aktivointiavain",
  activationKeyChecking: "Tarkistetaan…",
  activationKeyUnlock: "Avaa",
  keyRedeemFailed: "Avainta ei voitu käyttää.",
  keyExhausted:
    "Avain on voimassa, mutta kaikki yritykset on käytetty. Hanki uusi Exam Pass jatkaaksesi.",
  keyNetworkError: "Verkkovirhe. Yritä uudelleen.",
};

const NB: CivicMockFlowCopy = {
  unlimitedAccessActive: "Ubegrenset tilgang aktiv.",
  passAttemptsLeft: (remaining) =>
    `Pass aktivt: ${remaining} forsøk igjen.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Gratis diagnose er allerede brukt i denne nettleseren. Full simulering krever ${offer}.`,
  sessionLoadFailed: "Kunne ikke laste økten. Prøv å starte på nytt.",
  couldNotStartMock: "Kunne ikke starte simulatoren. Prøv igjen.",
  networkStartError: "Nettverksfeil — kunne ikke starte simulatoren.",
  couldNotScoreAttempt: "Kunne ikke vurdere forsøket. Prøv igjen.",
  examPassActiveFallback: "Exam Pass · aktivt",
  activationKeyPlaceholder: "Aktiveringsnøkkel",
  activationKeyChecking: "Kontrollerer…",
  activationKeyUnlock: "Lås opp",
  keyRedeemFailed: "Kunne ikke låse opp med denne nøkkelen.",
  keyExhausted:
    "Nøkkelen er gyldig, men alle forsøk er brukt. Skaff ny Exam Pass for å fortsette.",
  keyNetworkError: "Nettverksfeil. Prøv igjen.",
};

const SV: CivicMockFlowCopy = {
  unlimitedAccessActive: "Obegränsad åtkomst aktiv.",
  passAttemptsLeft: (remaining) =>
    `Pass aktivt: ${remaining} försök kvar.`,
  freeDiagnosticNeedsExamPass: (offer) =>
    `Gratis diagnostik har redan använts i den här webbläsaren. Full simulering kräver ${offer}.`,
  sessionLoadFailed: "Kunde inte ladda sessionen. Försök starta igen.",
  couldNotStartMock: "Kunde inte starta simulatorn. Försök igen.",
  networkStartError: "Nätverksfel — kunde inte starta simulatorn.",
  couldNotScoreAttempt: "Kunde inte rätta försöket. Försök igen.",
  examPassActiveFallback: "Exam Pass · aktivt",
  activationKeyPlaceholder: "Aktiveringsnyckel",
  activationKeyChecking: "Kontrollerar…",
  activationKeyUnlock: "Lås upp",
  keyRedeemFailed: "Kunde inte låsa upp med den här nyckeln.",
  keyExhausted:
    "Nyckeln är giltig, men alla försök är förbrukade. Skaffa ett nytt Exam Pass för att fortsätta.",
  keyNetworkError: "Nätverksfel. Försök igen.",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicMockFlowCopy>> = {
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

/** Runtime UI for non-English civic mock session flow (errors, access notes, activation key). */
export function getCivicMockFlowCopy(locale: MockRunnerUiLocale): CivicMockFlowCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}
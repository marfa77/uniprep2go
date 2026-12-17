import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

/** Localized mirrors of English API / license-verify errors shown on civic mock flow UI. */
export type CivicApiErrorCopy = {
  startFromLandingFirst: string;
  sessionExpiredRestart: string;
  couldNotCheckAttempts: string;
  stripeKeyInvalid: string;
  mockPassKeyInvalid: string;
  bankPassKeyInvalid: string;
  missingAttemptSeed: string;
  unlockTemporarilyUnavailable: string;
  unlockFailedRetry: string;
  couldNotReachGumroad: string;
  pasteMockPassKey: string;
  pasteBankPassKey: string;
  noAttemptsLeftOnKey: string;
  mockPassRefunded: string;
  bankPassRefunded: string;
  fullMocksNeedExamPass: string;
};

const EN: CivicApiErrorCopy = {
  startFromLandingFirst: "Start the mock from the landing page first.",
  sessionExpiredRestart: "Session expired — start again from the landing page.",
  couldNotCheckAttempts: "Could not check your attempts right now. Try again in a minute.",
  stripeKeyInvalid:
    "That Stripe activation key is not valid. Use the key shown on your order page after checkout.",
  mockPassKeyInvalid:
    "That key is not a Mock Pass license. Copy it exactly from your Gumroad receipt email.",
  bankPassKeyInvalid:
    "That key is not a Bank Pass license. Copy it exactly from your Gumroad receipt email.",
  missingAttemptSeed: "Missing attempt seed.",
  unlockTemporarilyUnavailable:
    "Unlock is temporarily unavailable. Your key is safe — try again shortly.",
  unlockFailedRetry: "Unlock failed. Try again in a minute.",
  couldNotReachGumroad: "Could not reach Gumroad. Try again in a minute.",
  pasteMockPassKey: "Paste your Mock Pass activation key.",
  pasteBankPassKey: "Paste your Bank Pass activation key.",
  noAttemptsLeftOnKey:
    "This key has no attempts left. Paste it again to turn on unlimited access.",
  mockPassRefunded:
    "This Mock Pass purchase was refunded or disputed, so the key is no longer active.",
  bankPassRefunded:
    "This Bank Pass purchase was refunded or disputed, so the key is no longer active.",
  fullMocksNeedExamPass:
    "Full-length mocks require Exam Pass for this exam. The first 25 questions stay free with unlimited retakes.",
};

const FR: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Lancez le simulateur depuis la page d'accueil d'abord.",
  sessionExpiredRestart: "Session expirée — recommencez depuis la page d'accueil.",
  couldNotCheckAttempts:
    "Impossible de vérifier vos tentatives pour le moment. Réessayez dans une minute.",
  stripeKeyInvalid:
    "Cette clé d'activation n'est pas valide. Utilisez la clé affichée sur votre page de commande après l'achat.",
  mockPassKeyInvalid:
    "Cette clé n'est pas une licence Mock Pass. Copiez-la exactement depuis l'e-mail de reçu Gumroad.",
  bankPassKeyInvalid:
    "Cette clé n'est pas une licence Bank Pass. Copiez-la exactement depuis l'e-mail de reçu Gumroad.",
  missingAttemptSeed: "Identifiant de tentative manquant.",
  unlockTemporarilyUnavailable:
    "Le déblocage est temporairement indisponible. Votre clé est en sécurité — réessayez bientôt.",
  unlockFailedRetry: "Échec du déblocage. Réessayez dans une minute.",
  couldNotReachGumroad: "Impossible de joindre Gumroad. Réessayez dans une minute.",
  pasteMockPassKey: "Collez votre clé d'activation Mock Pass.",
  pasteBankPassKey: "Collez votre clé d'activation Bank Pass.",
  noAttemptsLeftOnKey:
    "Cette clé n'a plus de tentatives. Collez-la à nouveau pour activer l'accès illimité.",
  mockPassRefunded:
    "Cet achat Mock Pass a été remboursé ou contesté — la clé n'est plus active.",
  bankPassRefunded:
    "Cet achat Bank Pass a été remboursé ou contesté — la clé n'est plus active.",
  fullMocksNeedExamPass:
    "Les simulateurs complets nécessitent un Exam Pass pour cet examen. Les 25 premières questions restent gratuites avec des reprises illimitées.",
};

const ES: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Inicie el simulacro desde la página de inicio primero.",
  sessionExpiredRestart: "Sesión caducada — vuelva a empezar desde la página de inicio.",
  couldNotCheckAttempts:
    "No se pudieron comprobar sus intentos ahora. Inténtelo de nuevo en un minuto.",
  stripeKeyInvalid:
    "Esa clave de activación no es válida. Use la clave que aparece en su página de pedido tras la compra.",
  mockPassKeyInvalid:
    "Esa clave no es una licencia Mock Pass. Cópiela exactamente del correo de Gumroad.",
  bankPassKeyInvalid:
    "Esa clave no es una licencia Bank Pass. Cópiela exactamente del correo de Gumroad.",
  missingAttemptSeed: "Falta el identificador del intento.",
  unlockTemporarilyUnavailable:
    "El desbloqueo no está disponible temporalmente. Su clave está a salvo — inténtelo en breve.",
  unlockFailedRetry: "No se pudo desbloquear. Inténtelo de nuevo en un minuto.",
  couldNotReachGumroad: "No se pudo contactar con Gumroad. Inténtelo de nuevo en un minuto.",
  pasteMockPassKey: "Pegue su clave de activación Mock Pass.",
  pasteBankPassKey: "Pegue su clave de activación Bank Pass.",
  noAttemptsLeftOnKey:
    "Esta clave no tiene intentos restantes. Péguela de nuevo para activar acceso ilimitado.",
  mockPassRefunded:
    "Esta compra Mock Pass fue reembolsada o disputada; la clave ya no está activa.",
  bankPassRefunded:
    "Esta compra Bank Pass fue reembolsada o disputada; la clave ya no está activa.",
  fullMocksNeedExamPass:
    "Los simulacros completos requieren Exam Pass para este examen. Las primeras 25 preguntas siguen siendo gratuitas con reintentos ilimitados.",
};

const DE: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Starten Sie den Übungstest zuerst von der Startseite.",
  sessionExpiredRestart: "Sitzung abgelaufen — starten Sie erneut von der Startseite.",
  couldNotCheckAttempts:
    "Versuche konnten gerade nicht geprüft werden. Versuchen Sie es in einer Minute erneut.",
  stripeKeyInvalid:
    "Dieser Aktivierungsschlüssel ist ungültig. Verwenden Sie den Schlüssel auf Ihrer Bestellseite nach dem Kauf.",
  mockPassKeyInvalid:
    "Dieser Schlüssel ist keine Mock-Pass-Lizenz. Kopieren Sie ihn exakt aus der Gumroad-E-Mail.",
  bankPassKeyInvalid:
    "Dieser Schlüssel ist keine Bank-Pass-Lizenz. Kopieren Sie ihn exakt aus der Gumroad-E-Mail.",
  missingAttemptSeed: "Versuchs-Kennung fehlt.",
  unlockTemporarilyUnavailable:
    "Freischaltung vorübergehend nicht möglich. Ihr Schlüssel ist sicher — versuchen Sie es gleich erneut.",
  unlockFailedRetry: "Freischaltung fehlgeschlagen. Versuchen Sie es in einer Minute erneut.",
  couldNotReachGumroad: "Gumroad nicht erreichbar. Versuchen Sie es in einer Minute erneut.",
  pasteMockPassKey: "Fügen Sie Ihren Mock-Pass-Aktivierungsschlüssel ein.",
  pasteBankPassKey: "Fügen Sie Ihren Bank-Pass-Aktivierungsschlüssel ein.",
  noAttemptsLeftOnKey:
    "Dieser Schlüssel hat keine Versuche mehr. Fügen Sie ihn erneut ein, um unbegrenzten Zugang zu aktivieren.",
  mockPassRefunded:
    "Dieser Mock-Pass-Kauf wurde erstattet oder bestritten — der Schlüssel ist nicht mehr aktiv.",
  bankPassRefunded:
    "Dieser Bank-Pass-Kauf wurde erstattet oder bestritten — der Schlüssel ist nicht mehr aktiv.",
  fullMocksNeedExamPass:
    "Vollständige Übungstests erfordern Exam Pass für diese Prüfung. Die ersten 25 Fragen bleiben kostenlos mit unbegrenzten Wiederholungen.",
};

const NL: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Start de oefentest eerst vanaf de landingspagina.",
  sessionExpiredRestart: "Sessie verlopen — begin opnieuw vanaf de landingspagina.",
  couldNotCheckAttempts:
    "Pogingen konden nu niet worden gecontroleerd. Probeer het over een minuut opnieuw.",
  stripeKeyInvalid:
    "Die activeringssleutel is niet geldig. Gebruik de sleutel op uw bestelpagina na afrekenen.",
  mockPassKeyInvalid:
    "Die sleutel is geen Mock Pass-licentie. Kopieer hem exact uit de Gumroad-e-mail.",
  bankPassKeyInvalid:
    "Die sleutel is geen Bank Pass-licentie. Kopieer hem exact uit de Gumroad-e-mail.",
  missingAttemptSeed: "Pogings-ID ontbreekt.",
  unlockTemporarilyUnavailable:
    "Ontgrendelen is tijdelijk niet beschikbaar. Uw sleutel is veilig — probeer het zo opnieuw.",
  unlockFailedRetry: "Ontgrendelen mislukt. Probeer het over een minuut opnieuw.",
  couldNotReachGumroad: "Gumroad niet bereikbaar. Probeer het over een minuut opnieuw.",
  pasteMockPassKey: "Plak uw Mock Pass-activeringssleutel.",
  pasteBankPassKey: "Plak uw Bank Pass-activeringssleutel.",
  noAttemptsLeftOnKey:
    "Deze sleutel heeft geen pogingen meer. Plak hem opnieuw voor onbeperkte toegang.",
  mockPassRefunded:
    "Deze Mock Pass-aankoop is terugbetaald of betwist — de sleutel is niet meer actief.",
  bankPassRefunded:
    "Deze Bank Pass-aankoop is terugbetaald of betwist — de sleutel is niet meer actief.",
  fullMocksNeedExamPass:
    "Volledige oefentests vereisen Exam Pass voor dit examen. De eerste 25 vragen blijven gratis met onbeperkte herkansen.",
};

const IT: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Avvia la simulazione prima dalla pagina iniziale.",
  sessionExpiredRestart: "Sessione scaduta — ricomincia dalla pagina iniziale.",
  couldNotCheckAttempts:
    "Impossibile verificare i tentativi in questo momento. Riprova tra un minuto.",
  stripeKeyInvalid:
    "Questa chiave di attivazione non è valida. Usa la chiave mostrata nella pagina ordine dopo l'acquisto.",
  mockPassKeyInvalid:
    "Questa chiave non è una licenza Mock Pass. Copiala esattamente dall'e-mail Gumroad.",
  bankPassKeyInvalid:
    "Questa chiave non è una licenza Bank Pass. Copiala esattamente dall'e-mail Gumroad.",
  missingAttemptSeed: "Identificativo del tentativo mancante.",
  unlockTemporarilyUnavailable:
    "Sblocco temporaneamente non disponibile. La chiave è al sicuro — riprova tra poco.",
  unlockFailedRetry: "Sblocco non riuscito. Riprova tra un minuto.",
  couldNotReachGumroad: "Impossibile raggiungere Gumroad. Riprova tra un minuto.",
  pasteMockPassKey: "Incolla la chiave di attivazione Mock Pass.",
  pasteBankPassKey: "Incolla la chiave di attivazione Bank Pass.",
  noAttemptsLeftOnKey:
    "Questa chiave non ha tentativi rimasti. Incollala di nuovo per attivare l'accesso illimitato.",
  mockPassRefunded:
    "Questo acquisto Mock Pass è stato rimborsato o contestato — la chiave non è più attiva.",
  bankPassRefunded:
    "Questo acquisto Bank Pass è stato rimborsato o contestato — la chiave non è più attiva.",
  fullMocksNeedExamPass:
    "Le simulazioni complete richiedono Exam Pass per questo esame. Le prime 25 domande restano gratuite con ripetizioni illimitate.",
};

const PT: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Inicie o simulacro a partir da página inicial primeiro.",
  sessionExpiredRestart: "Sessão expirada — comece de novo na página inicial.",
  couldNotCheckAttempts:
    "Não foi possível verificar as tentativas agora. Tente novamente dentro de um minuto.",
  stripeKeyInvalid:
    "Essa chave de ativação não é válida. Use a chave mostrada na página do pedido após a compra.",
  mockPassKeyInvalid:
    "Essa chave não é uma licença Mock Pass. Copie exatamente do e-mail de recibo Gumroad.",
  bankPassKeyInvalid:
    "Essa chave não é uma licença Bank Pass. Copie exatamente do e-mail de recibo Gumroad.",
  missingAttemptSeed: "Identificador da tentativa em falta.",
  unlockTemporarilyUnavailable:
    "Desbloqueio temporariamente indisponível. A sua chave está segura — tente em breve.",
  unlockFailedRetry: "Falha ao desbloquear. Tente novamente dentro de um minuto.",
  couldNotReachGumroad: "Não foi possível contactar o Gumroad. Tente novamente dentro de um minuto.",
  pasteMockPassKey: "Cole a sua chave de ativação Mock Pass.",
  pasteBankPassKey: "Cole a sua chave de ativação Bank Pass.",
  noAttemptsLeftOnKey:
    "Esta chave não tem tentativas restantes. Cole-a novamente para ativar acesso ilimitado.",
  mockPassRefunded:
    "Esta compra Mock Pass foi reembolsada ou disputada — a chave já não está ativa.",
  bankPassRefunded:
    "Esta compra Bank Pass foi reembolsada ou disputada — a chave já não está ativa.",
  fullMocksNeedExamPass:
    "Simulacros completos exigem Exam Pass para este exame. As primeiras 25 perguntas continuam gratuitas com repetições ilimitadas.",
};

const CS: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Nejprve spusťte simulaci ze vstupní stránky.",
  sessionExpiredRestart: "Relace vypršela — začněte znovu ze vstupní stránky.",
  couldNotCheckAttempts:
    "Pokusy teď nelze ověřit. Zkuste to znovu za minutu.",
  stripeKeyInvalid:
    "Tento aktivační klíč není platný. Použijte klíč zobrazený na stránce objednávky po nákupu.",
  mockPassKeyInvalid:
    "Tento klíč není licence Mock Pass. Zkopírujte ho přesně z e-mailu od Gumroad.",
  bankPassKeyInvalid:
    "Tento klíč není licence Bank Pass. Zkopírujte ho přesně z e-mailu od Gumroad.",
  missingAttemptSeed: "Chybí identifikátor pokusu.",
  unlockTemporarilyUnavailable:
    "Odemčení je dočasně nedostupné. Váš klíč je v bezpečí — zkuste to brzy znovu.",
  unlockFailedRetry: "Odemčení se nezdařilo. Zkuste to znovu za minutu.",
  couldNotReachGumroad: "Gumroad není dostupný. Zkuste to znovu za minutu.",
  pasteMockPassKey: "Vložte aktivační klíč Mock Pass.",
  pasteBankPassKey: "Vložte aktivační klíč Bank Pass.",
  noAttemptsLeftOnKey:
    "Tento klíč nemá žádné pokusy. Vložte ho znovu pro neomezený přístup.",
  mockPassRefunded:
    "Nákup Mock Pass byl vrácen nebo zpochybněn — klíč už není aktivní.",
  bankPassRefunded:
    "Nákup Bank Pass byl vrácen nebo zpochybněn — klíč už není aktivní.",
  fullMocksNeedExamPass:
    "Plné simulace vyžadují Exam Pass pro tuto zkoušku. Prvních 25 otázek zůstává zdarma s neomezenými opakováními.",
};

const PL: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Najpierw uruchom symulator ze strony startowej.",
  sessionExpiredRestart: "Sesja wygasła — zacznij ponownie ze strony startowej.",
  couldNotCheckAttempts:
    "Nie można teraz sprawdzić prób. Spróbuj ponownie za minutę.",
  stripeKeyInvalid:
    "Ten klucz aktywacyjny jest nieprawidłowy. Użyj klucza z widoku zamówienia po zakupie.",
  mockPassKeyInvalid:
    "Ten klucz nie jest licencją Mock Pass. Skopiuj go dokładnie z e-maila Gumroad.",
  bankPassKeyInvalid:
    "Ten klucz nie jest licencją Bank Pass. Skopiuj go dokładnie z e-maila Gumroad.",
  missingAttemptSeed: "Brak identyfikatora próby.",
  unlockTemporarilyUnavailable:
    "Odblokowanie jest tymczasowo niedostępne. Klucz jest bezpieczny — spróbuj wkrótce.",
  unlockFailedRetry: "Odblokowanie nie powiodło się. Spróbuj ponownie za minutę.",
  couldNotReachGumroad: "Nie można połączyć z Gumroad. Spróbuj ponownie za minutę.",
  pasteMockPassKey: "Wklej klucz aktywacyjny Mock Pass.",
  pasteBankPassKey: "Wklej klucz aktywacyjny Bank Pass.",
  noAttemptsLeftOnKey:
    "Ten klucz nie ma już prób. Wklej go ponownie, aby włączyć nielimitowany dostęp.",
  mockPassRefunded:
    "Zakup Mock Pass został zwrócony lub zakwestionowany — klucz nie jest już aktywny.",
  bankPassRefunded:
    "Zakup Bank Pass został zwrócony lub zakwestionowany — klucz nie jest już aktywny.",
  fullMocksNeedExamPass:
    "Pełne symulatory wymagają Exam Pass dla tego egzaminu. Pierwsze 25 pytań pozostaje bezpłatne z nieograniczonymi powtórkami.",
};

const DA: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Start simuleringen fra landingssiden først.",
  sessionExpiredRestart: "Sessionen udløb — start forfra fra landingssiden.",
  couldNotCheckAttempts:
    "Kunne ikke tjekke dine forsøg lige nu. Prøv igen om et minut.",
  stripeKeyInvalid:
    "Den aktiveringsnøgle er ikke gyldig. Brug nøglen fra din ordreside efter købet.",
  mockPassKeyInvalid:
    "Den nøgle er ikke en Mock Pass-licens. Kopiér den præcis fra Gumroad-e-mailen.",
  bankPassKeyInvalid:
    "Den nøgle er ikke en Bank Pass-licens. Kopiér den præcis fra Gumroad-e-mailen.",
  missingAttemptSeed: "Forsøgs-id mangler.",
  unlockTemporarilyUnavailable:
    "Oplåsning er midlertidigt utilgængelig. Din nøgle er sikker — prøv igen om lidt.",
  unlockFailedRetry: "Oplåsning mislykkedes. Prøv igen om et minut.",
  couldNotReachGumroad: "Kunne ikke nå Gumroad. Prøv igen om et minut.",
  pasteMockPassKey: "Indsæt din Mock Pass-aktiveringsnøgle.",
  pasteBankPassKey: "Indsæt din Bank Pass-aktiveringsnøgle.",
  noAttemptsLeftOnKey:
    "Denne nøgle har ingen forsøg tilbage. Indsæt den igen for at aktivere ubegrænset adgang.",
  mockPassRefunded:
    "Dette Mock Pass-køb blev refunderet eller bestridt — nøglen er ikke længere aktiv.",
  bankPassRefunded:
    "Dette Bank Pass-køb blev refunderet eller bestridt — nøglen er ikke længere aktiv.",
  fullMocksNeedExamPass:
    "Fulde simuleringer kræver Exam Pass til denne prøve. De første 25 spørgsmål forbliver gratis med ubegrænsede gentagelser.",
};

const FI: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Aloita simulaatio ensin aloitussivulta.",
  sessionExpiredRestart: "Istunto vanhentui — aloita uudelleen aloitussivulta.",
  couldNotCheckAttempts:
    "Yrityksiä ei voitu tarkistaa juuri nyt. Yritä uudelleen minuutin kuluttua.",
  stripeKeyInvalid:
    "Tämä aktivointiavain ei ole kelvollinen. Käytä avainta, joka näkyy tilaussivulla ostoksen jälkeen.",
  mockPassKeyInvalid:
    "Tämä avain ei ole Mock Pass -lisenssi. Kopioi se tarkasti Gumroad-sähköpostista.",
  bankPassKeyInvalid:
    "Tämä avain ei ole Bank Pass -lisenssi. Kopioi se tarkasti Gumroad-sähköpostista.",
  missingAttemptSeed: "Yritystunniste puuttuu.",
  unlockTemporarilyUnavailable:
    "Avaus ei ole tilapäisesti käytettävissä. Avaimesi on turvassa — yritä pian uudelleen.",
  unlockFailedRetry: "Avaus epäonnistui. Yritä uudelleen minuutin kuluttua.",
  couldNotReachGumroad: "Gumroadiin ei saatu yhteyttä. Yritä uudelleen minuutin kuluttua.",
  pasteMockPassKey: "Liitä Mock Pass -aktivointiavaimesi.",
  pasteBankPassKey: "Liitä Bank Pass -aktivointiavaimesi.",
  noAttemptsLeftOnKey:
    "Tässä avaimessa ei ole yrityksiä jäljellä. Liitä se uudelleen rajoittamattoman käytön aktivoimiseksi.",
  mockPassRefunded:
    "Tämä Mock Pass -osto palautettiin tai kiistettiin — avain ei ole enää aktiivinen.",
  bankPassRefunded:
    "Tämä Bank Pass -osto palautettiin tai kiistettiin — avain ei ole enää aktiivinen.",
  fullMocksNeedExamPass:
    "Täydet simulaatiot vaativat Exam Passin tähän kokeeseen. Ensimmäiset 25 kysymystä pysyvät ilmaisina rajattomilla uusinnoilla.",
};

const NB: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Start simuleringen fra landingssiden først.",
  sessionExpiredRestart: "Økten utløp — start på nytt fra landingssiden.",
  couldNotCheckAttempts:
    "Kunne ikke sjekke forsøkene dine nå. Prøv igjen om et minutt.",
  stripeKeyInvalid:
    "Den aktiveringsnøkkelen er ikke gyldig. Bruk nøkkelen fra bestillingssiden etter kjøp.",
  mockPassKeyInvalid:
    "Den nøkkelen er ikke en Mock Pass-lisens. Kopier den nøyaktig fra Gumroad-e-posten.",
  bankPassKeyInvalid:
    "Den nøkkelen er ikke en Bank Pass-lisens. Kopier den nøyaktig fra Gumroad-e-posten.",
  missingAttemptSeed: "Forsøks-id mangler.",
  unlockTemporarilyUnavailable:
    "Opplåsing er midlertidig utilgjengelig. Nøkkelen din er trygg — prøv igjen snart.",
  unlockFailedRetry: "Opplåsing mislyktes. Prøv igjen om et minutt.",
  couldNotReachGumroad: "Kunne ikke nå Gumroad. Prøv igjen om et minutt.",
  pasteMockPassKey: "Lim inn Mock Pass-aktiveringsnøkkelen din.",
  pasteBankPassKey: "Lim inn Bank Pass-aktiveringsnøkkelen din.",
  noAttemptsLeftOnKey:
    "Denne nøkkelen har ingen forsøk igjen. Lim den inn på nytt for ubegrenset tilgang.",
  mockPassRefunded:
    "Dette Mock Pass-kjøpet ble refundert eller bestridt — nøkkelen er ikke lenger aktiv.",
  bankPassRefunded:
    "Dette Bank Pass-kjøpet ble refundert eller bestridt — nøkkelen er ikke lenger aktiv.",
  fullMocksNeedExamPass:
    "Full simulering krever Exam Pass for denne prøven. De første 25 spørsmålene forblir gratis med ubegrensede forsøk.",
};

const SV: CivicApiErrorCopy = {
  ...EN,
  startFromLandingFirst: "Starta simuleringen från startsidan först.",
  sessionExpiredRestart: "Sessionen gick ut — börja om från startsidan.",
  couldNotCheckAttempts:
    "Kunde inte kontrollera dina försök just nu. Försök igen om en minut.",
  stripeKeyInvalid:
    "Den aktiveringsnyckeln är inte giltig. Använd nyckeln på din beställningssida efter köpet.",
  mockPassKeyInvalid:
    "Den nyckeln är inte en Mock Pass-licens. Kopiera den exakt från Gumroad-mailet.",
  bankPassKeyInvalid:
    "Den nyckeln är inte en Bank Pass-licens. Kopiera den exakt från Gumroad-mailet.",
  missingAttemptSeed: "Försöks-id saknas.",
  unlockTemporarilyUnavailable:
    "Upplåsning är tillfälligt otillgänglig. Din nyckel är säker — försök igen snart.",
  unlockFailedRetry: "Upplåsning misslyckades. Försök igen om en minut.",
  couldNotReachGumroad: "Kunde inte nå Gumroad. Försök igen om en minut.",
  pasteMockPassKey: "Klistra in din Mock Pass-aktiveringsnyckel.",
  pasteBankPassKey: "Klistra in din Bank Pass-aktiveringsnyckel.",
  noAttemptsLeftOnKey:
    "Den här nyckeln har inga försök kvar. Klistra in den igen för obegränsad åtkomst.",
  mockPassRefunded:
    "Detta Mock Pass-köp återbetalades eller bestrids — nyckeln är inte längre aktiv.",
  bankPassRefunded:
    "Detta Bank Pass-köp återbetalades eller bestrids — nyckeln är inte längre aktiv.",
  fullMocksNeedExamPass:
    "Full simulering kräver Exam Pass för detta prov. De första 25 frågorna förblir gratis med obegränsade omförsök.",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicApiErrorCopy>> = {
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

export function getCivicApiErrorCopy(locale: MockRunnerUiLocale): CivicApiErrorCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}

/** English API strings used for client-side classification on localized civic pages. */
export const CIVIC_API_ERROR_EN = EN;
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

export type CivicFooterCopy = {
  navPracticeTests: string;
  navDecks: string;
  navQuestions: string;
  navSignIn: string;
  navAccount: string;
  navPrivacy: string;
  navTerms: string;
  checkoutLine: string;
  customDecksLead: string;
  customDecksLink: string;
  partnerLead: string;
  partnerLink: string;
  sisterProducts: string;
  independenceDisclaimer: string;
  trademarksDisclaimer: string;
  legalAbout: string;
  legalPrivacy: string;
  legalTerms: string;
  legalCookies: string;
  legalContact: string;
  legalPress: string;
  cookieSettingsLabel: string;
  siteByLabel: string;
  sisterPrep2Go: string;
  sisterGaivota: string;
  sisterRoleRadar: string;
};

const EN: CivicFooterCopy = {
  navPracticeTests: "Practice tests",
  navDecks: "Decks",
  navQuestions: "Questions",
  navSignIn: "Sign in",
  navAccount: "Account",
  navPrivacy: "Privacy",
  navTerms: "Terms",
  checkoutLine:
    "Checkout and payment processing via our payment partners. Digital products are licensed for personal study use only.",
  customDecksLead: "Need something not in the catalog?",
  customDecksLink: "We build custom Anki decks on request",
  partnerLead: "Authors with a strong exam deck can also",
  partnerLink: "partner with us",
  sisterProducts: "Sister products",
  independenceDisclaimer:
    "UniPrep2Go is independent exam prep. We are not affiliated with, endorsed by, or sponsored by any exam body, certifier, or government agency.",
  trademarksDisclaimer:
    "All trademarks belong to their owners. Exam names are used for identification only.",
  legalAbout: "About & methodology",
  legalPrivacy: "Privacy Policy",
  legalTerms: "Terms of Service",
  legalCookies: "Cookie Policy",
  legalContact: "Contact",
  legalPress: "Press & citations",
  cookieSettingsLabel: "Do not track / Cookie settings",
  siteByLabel: "Site by",
  sisterPrep2Go: "Prep2Go — language courses",
  sisterGaivota: "Gaivota — comics",
  sisterRoleRadar: "Role Radar — senior job digests",
};

const FR: CivicFooterCopy = {
  navPracticeTests: "Tests gratuits",
  navDecks: "Jeux de cartes",
  navQuestions: "Questions",
  navSignIn: "Connexion",
  navAccount: "Compte",
  navPrivacy: "Confidentialité",
  navTerms: "Conditions",
  checkoutLine:
    "Paiement sécurisé via nos prestataires. Produits numériques réservés à un usage personnel d'étude.",
  customDecksLead: "Il vous manque un produit au catalogue ?",
  customDecksLink: "Nous créons des paquets Anki sur demande",
  partnerLead: "Vous avez un deck solide ? Vous pouvez aussi",
  partnerLink: "collaborer avec nous",
  sisterProducts: "Produits associés",
  independenceDisclaimer:
    "UniPrep2Go est une préparation indépendante. Aucun lien ni approbation avec un organisme d'examen, certificateur ou autorité publique.",
  trademarksDisclaimer:
    "Les marques appartiennent à leurs titulaires. Les noms d'examens servent uniquement à l'identification.",
  legalAbout: "À propos et méthodologie",
  legalPrivacy: "Politique de confidentialité",
  legalTerms: "Conditions d'utilisation",
  legalCookies: "Politique de cookies",
  legalContact: "Contact",
  legalPress: "Presse et citations",
  cookieSettingsLabel: "Ne pas suivre / Paramètres cookies",
  siteByLabel: "Site par",
  sisterPrep2Go: "Prep2Go — cours de langues",
  sisterGaivota: "Gaivota — bandes dessinées",
  sisterRoleRadar: "Role Radar — synthèses d'offres senior",
};

const ES: CivicFooterCopy = {
  navPracticeTests: "Simulacros",
  navDecks: "Mazos",
  navQuestions: "Preguntas",
  navSignIn: "Entrar",
  navAccount: "Cuenta",
  navPrivacy: "Privacidad",
  navTerms: "Términos",
  checkoutLine:
    "Pago seguro con nuestros proveedores. Productos digitales solo para estudio personal.",
  customDecksLead: "¿Falta algo en el catálogo?",
  customDecksLink: "Creamos mazos Anki bajo pedido",
  partnerLead: "Si tienes un mazo sólido, también puedes",
  partnerLink: "colaborar con nosotros",
  sisterProducts: "Productos hermanos",
  independenceDisclaimer:
    "UniPrep2Go es preparación independiente. No está afiliada ni avalada por ningún organismo examinador ni autoridad pública.",
  trademarksDisclaimer:
    "Las marcas pertenecen a sus titulares. Los nombres de exámenes solo identifican el servicio.",
  legalAbout: "Acerca de y metodología",
  legalPrivacy: "Política de privacidad",
  legalTerms: "Términos del servicio",
  legalCookies: "Política de cookies",
  legalContact: "Contacto",
  legalPress: "Prensa y citas",
  cookieSettingsLabel: "No rastrear / Ajustes de cookies",
  siteByLabel: "Sitio de",
  sisterPrep2Go: "Prep2Go — cursos de idiomas",
  sisterGaivota: "Gaivota — cómics",
  sisterRoleRadar: "Role Radar — resúmenes de empleo senior",
};

const DE: CivicFooterCopy = {
  navPracticeTests: "Übungstests",
  navDecks: "Karteikarten",
  navQuestions: "Fragen",
  navSignIn: "Anmelden",
  navAccount: "Konto",
  navPrivacy: "Datenschutz",
  navTerms: "Nutzungsbedingungen",
  checkoutLine:
    "Sichere Zahlung über unsere Anbieter. Digitale Produkte nur für persönliches Lernen.",
  customDecksLead: "Fehlt etwas im Katalog?",
  customDecksLink: "Wir erstellen Anki-Decks auf Anfrage",
  partnerLead: "Autoren mit starkem Deck können auch",
  partnerLink: "mit uns zusammenarbeiten",
  sisterProducts: "Schwesterprodukte",
  independenceDisclaimer:
    "UniPrep2Go ist unabhängige Vorbereitung — nicht verbunden mit oder befürwortet von Prüfungsträgern oder Behörden.",
  trademarksDisclaimer:
    "Marken gehören den jeweiligen Inhabern. Prüfungsnamen dienen nur der Orientierung.",
  legalAbout: "Über uns und Methodik",
  legalPrivacy: "Datenschutzerklärung",
  legalTerms: "Nutzungsbedingungen",
  legalCookies: "Cookie-Richtlinie",
  legalContact: "Kontakt",
  legalPress: "Presse und Zitate",
  cookieSettingsLabel: "Nicht verfolgen / Cookie-Einstellungen",
  siteByLabel: "Website von",
  sisterPrep2Go: "Prep2Go — Sprachkurse",
  sisterGaivota: "Gaivota — Comics",
  sisterRoleRadar: "Role Radar — Job-Digests für Senioren",
};

const NL: CivicFooterCopy = {
  navPracticeTests: "Oefentests",
  navDecks: "Pakketten",
  navQuestions: "Vragen",
  navSignIn: "Inloggen",
  navAccount: "Account",
  navPrivacy: "Privacy",
  navTerms: "Voorwaarden",
  checkoutLine:
    "Veilig betalen via onze partners. Digitale producten alleen voor persoonlijk studiegebruik.",
  customDecksLead: "Ontbreekt er iets in de catalogus?",
  customDecksLink: "We bouwen Anki-decks op aanvraag",
  partnerLead: "Auteurs met een sterk deck kunnen ook",
  partnerLink: "met ons samenwerken",
  sisterProducts: "Zusterproducten",
  independenceDisclaimer:
    "UniPrep2Go is onafhankelijke voorbereiding — niet gelieerd aan of goedgekeurd door exameninstanties of overheden.",
  trademarksDisclaimer:
    "Merken blijven eigendom van hun houders. Examennamen dienen alleen ter identificatie.",
  legalAbout: "Over ons en methodiek",
  legalPrivacy: "Privacybeleid",
  legalTerms: "Servicevoorwaarden",
  legalCookies: "Cookiebeleid",
  legalContact: "Contact",
  legalPress: "Pers en vermeldingen",
  cookieSettingsLabel: "Niet volgen / Cookie-instellingen",
  siteByLabel: "Site door",
  sisterPrep2Go: "Prep2Go — taalcursussen",
  sisterGaivota: "Gaivota — strips",
  sisterRoleRadar: "Role Radar — vacatureoverzichten voor senioren",
};

const IT: CivicFooterCopy = {
  navPracticeTests: "Simulazioni",
  navDecks: "Mazzi",
  navQuestions: "Domande",
  navSignIn: "Accedi",
  navAccount: "Account",
  navPrivacy: "Privacy",
  navTerms: "Termini",
  checkoutLine:
    "Pagamento sicuro tramite i nostri partner. Prodotti digitali solo per studio personale.",
  customDecksLead: "Manca qualcosa nel catalogo?",
  customDecksLink: "Creiamo mazzi Anki su richiesta",
  partnerLead: "Autori con un mazzo solido possono anche",
  partnerLink: "collaborare con noi",
  sisterProducts: "Prodotti collegati",
  independenceDisclaimer:
    "UniPrep2Go è preparazione indipendente — non affiliata né approvata da enti d'esame o autorità pubbliche.",
  trademarksDisclaimer:
    "I marchi appartengono ai rispettivi titolari. I nomi degli esami servono solo a identificare il servizio.",
  legalAbout: "Chi siamo e metodo",
  legalPrivacy: "Informativa sulla privacy",
  legalTerms: "Termini di servizio",
  legalCookies: "Informativa sui cookie",
  legalContact: "Contatti",
  legalPress: "Stampa e citazioni",
  cookieSettingsLabel: "Non tracciare / Impostazioni cookie",
  siteByLabel: "Sito di",
  sisterPrep2Go: "Prep2Go — corsi di lingua",
  sisterGaivota: "Gaivota — fumetti",
  sisterRoleRadar: "Role Radar — sintesi di offerte senior",
};

const PT: CivicFooterCopy = {
  navPracticeTests: "Simulacros",
  navDecks: "Baralhos",
  navQuestions: "Perguntas",
  navSignIn: "Entrar",
  navAccount: "Conta",
  navPrivacy: "Privacidade",
  navTerms: "Termos",
  checkoutLine:
    "Pagamento seguro pelos nossos parceiros. Produtos digitais apenas para estudo pessoal.",
  customDecksLead: "Falta algo no catálogo?",
  customDecksLink: "Criamos baralhos Anki sob pedido",
  partnerLead: "Autores com um baralho forte também podem",
  partnerLink: "fazer parceria connosco",
  sisterProducts: "Produtos relacionados",
  independenceDisclaimer:
    "UniPrep2Go é preparação independente — sem ligação nem aval de entidades examinadoras ou autoridades públicas.",
  trademarksDisclaimer:
    "As marcas pertencem aos respetivos titulares. Os nomes dos exames servem só para identificação.",
  legalAbout: "Sobre nós e metodologia",
  legalPrivacy: "Política de privacidade",
  legalTerms: "Termos de serviço",
  legalCookies: "Política de cookies",
  legalContact: "Contacto",
  legalPress: "Imprensa e citações",
  cookieSettingsLabel: "Não rastrear / Definições de cookies",
  siteByLabel: "Site de",
  sisterPrep2Go: "Prep2Go — cursos de idiomas",
  sisterGaivota: "Gaivota — banda desenhada",
  sisterRoleRadar: "Role Radar — resumos de emprego sénior",
};

const CS: CivicFooterCopy = {
  navPracticeTests: "Simulace",
  navDecks: "Balíčky",
  navQuestions: "Otázky",
  navSignIn: "Přihlásit",
  navAccount: "Účet",
  navPrivacy: "Soukromí",
  navTerms: "Podmínky",
  checkoutLine:
    "Bezpečná platba přes naše partnery. Digitální produkty jen pro osobní studium.",
  customDecksLead: "Chybí vám něco v katalogu?",
  customDecksLink: "Vytvoříme Anki balíček na zakázku",
  partnerLead: "Autoři se silným balíčkem mohou také",
  partnerLink: "spolupracovat s námi",
  sisterProducts: "Související produkty",
  independenceDisclaimer:
    "UniPrep2Go je nezávislá příprava — bez vazby ani schválení od zkušebních orgánů či úřadů.",
  trademarksDisclaimer:
    "Ochranné známky patří jejich vlastníkům. Názvy zkoušek slouží jen k orientaci.",
  legalAbout: "O nás a metodika",
  legalPrivacy: "Zásady ochrany soukromí",
  legalTerms: "Podmínky služby",
  legalCookies: "Zásady cookies",
  legalContact: "Kontakt",
  legalPress: "Tisk a citace",
  cookieSettingsLabel: "Nesledovat / Nastavení cookies",
  siteByLabel: "Web od",
  sisterPrep2Go: "Prep2Go — jazykové kurzy",
  sisterGaivota: "Gaivota — komiksy",
  sisterRoleRadar: "Role Radar — přehledy práce pro seniory",
};

const PL: CivicFooterCopy = {
  navPracticeTests: "Symulacje",
  navDecks: "Talie",
  navQuestions: "Pytania",
  navSignIn: "Zaloguj",
  navAccount: "Konto",
  navPrivacy: "Prywatność",
  navTerms: "Regulamin",
  checkoutLine:
    "Bezpieczna płatność u naszych partnerów. Produkty cyfrowe wyłącznie do nauki osobistej.",
  customDecksLead: "Brakuje czegoś w katalogu?",
  customDecksLink: "Tworzymy talie Anki na zamówienie",
  partnerLead: "Autorzy z mocną talią mogą też",
  partnerLink: "współpracować z nami",
  sisterProducts: "Powiązane produkty",
  independenceDisclaimer:
    "UniPrep2Go to niezależne przygotowanie — bez powiązań ani aprobaty organów egzaminacyjnych czy urzędów.",
  trademarksDisclaimer:
    "Znaki towarowe należą do właścicieli. Nazwy egzaminów służą wyłącznie identyfikacji.",
  legalAbout: "O nas i metodologia",
  legalPrivacy: "Polityka prywatności",
  legalTerms: "Regulamin",
  legalCookies: "Polityka plików cookie",
  legalContact: "Kontakt",
  legalPress: "Prasa i cytowania",
  cookieSettingsLabel: "Nie śledź / Ustawienia cookie",
  siteByLabel: "Strona autorstwa",
  sisterPrep2Go: "Prep2Go — kursy językowe",
  sisterGaivota: "Gaivota — komiksy",
  sisterRoleRadar: "Role Radar — skróty ofert dla seniorów",
};

const DA: CivicFooterCopy = {
  navPracticeTests: "Øvelsestests",
  navDecks: "Kortspil",
  navQuestions: "Spørgsmål",
  navSignIn: "Log ind",
  navAccount: "Konto",
  navPrivacy: "Privatliv",
  navTerms: "Vilkår",
  checkoutLine:
    "Sikker betaling via vores partnere. Digitale produkter kun til personlig studiebrug.",
  customDecksLead: "Mangler du noget i kataloget?",
  customDecksLink: "Vi bygger Anki-decks efter ønske",
  partnerLead: "Forfattere med et stærkt deck kan også",
  partnerLink: "samarbejde med os",
  sisterProducts: "Søsterprodukter",
  independenceDisclaimer:
    "UniPrep2Go er uafhængig forberedelse — ikke tilknyttet eller godkendt af eksamensorganer eller myndigheder.",
  trademarksDisclaimer:
    "Varemærker tilhører deres ejere. Eksamensnavne bruges kun til identifikation.",
  legalAbout: "Om os og metode",
  legalPrivacy: "Privatlivspolitik",
  legalTerms: "Servicevilkår",
  legalCookies: "Cookiepolitik",
  legalContact: "Kontakt",
  legalPress: "Presse og citater",
  cookieSettingsLabel: "Spor ikke / Cookieindstillinger",
  siteByLabel: "Site af",
  sisterPrep2Go: "Prep2Go — sprogkurser",
  sisterGaivota: "Gaivota — tegneserier",
  sisterRoleRadar: "Role Radar — joboversigter for seniorer",
};

const FI: CivicFooterCopy = {
  navPracticeTests: "Harjoitukset",
  navDecks: "Pakat",
  navQuestions: "Kysymykset",
  navSignIn: "Kirjaudu",
  navAccount: "Tili",
  navPrivacy: "Yksityisyys",
  navTerms: "Ehdot",
  checkoutLine:
    "Turvallinen maksu kumppaneidemme kautta. Digitaaliset tuotteet vain henkilökohtaiseen opiskeluun.",
  customDecksLead: "Puuttuuko jotain valikoimasta?",
  customDecksLink: "Rakennamme Anki-pakkoja pyynnöstä",
  partnerLead: "Vahvan paketin tekijät voivat myös",
  partnerLink: "tehdä yhteistyötä kanssamme",
  sisterProducts: "Liittyvät tuotteet",
  independenceDisclaimer:
    "UniPrep2Go on itsenäinen valmennus — ei sidoksissa koeviranomaisiin tai virastoihin eikä niiden hyväksymä.",
  trademarksDisclaimer:
    "Tavaramerkit kuuluvat haltijoilleen. Koenimet palvelevat vain tunnistusta.",
  legalAbout: "Tietoa ja menetelmä",
  legalPrivacy: "Tietosuojakäytäntö",
  legalTerms: "Käyttöehdot",
  legalCookies: "Evästekäytäntö",
  legalContact: "Yhteystiedot",
  legalPress: "Lehdistö ja viittaukset",
  cookieSettingsLabel: "Älä seuraa / Evästeasetukset",
  siteByLabel: "Sivuston tekijä",
  sisterPrep2Go: "Prep2Go — kielikurssit",
  sisterGaivota: "Gaivota — sarjakuvat",
  sisterRoleRadar: "Role Radar — työtiivistelmät seniorille",
};

const NB: CivicFooterCopy = {
  navPracticeTests: "Øvingstester",
  navDecks: "Kortstokker",
  navQuestions: "Spørsmål",
  navSignIn: "Logg inn",
  navAccount: "Konto",
  navPrivacy: "Personvern",
  navTerms: "Vilkår",
  checkoutLine:
    "Sikker betaling via våre partnere. Digitale produkter kun til personlig studiebruk.",
  customDecksLead: "Mangler du noe i katalogen?",
  customDecksLink: "Vi lager Anki-decks på forespørsel",
  partnerLead: "Forfattere med et sterkt deck kan også",
  partnerLink: "samarbeide med oss",
  sisterProducts: "Søsterprodukter",
  independenceDisclaimer:
    "UniPrep2Go er uavhengig forberedelse — ikke tilknyttet eller godkjent av eksamensorganer eller myndigheter.",
  trademarksDisclaimer:
    "Varemerker tilhører eierne. Eksamensnavn brukes bare til identifikasjon.",
  legalAbout: "Om oss og metode",
  legalPrivacy: "Personvernerklæring",
  legalTerms: "Tjenestevilkår",
  legalCookies: "Informasjonskapsler",
  legalContact: "Kontakt",
  legalPress: "Presse og sitater",
  cookieSettingsLabel: "Ikke spor / Informasjonskapsler",
  siteByLabel: "Nettsted av",
  sisterPrep2Go: "Prep2Go — språkkurs",
  sisterGaivota: "Gaivota — tegneserier",
  sisterRoleRadar: "Role Radar — jobboppsummeringer for seniorer",
};

const SV: CivicFooterCopy = {
  navPracticeTests: "Övningstester",
  navDecks: "Kortlekar",
  navQuestions: "Frågor",
  navSignIn: "Logga in",
  navAccount: "Konto",
  navPrivacy: "Integritet",
  navTerms: "Villkor",
  checkoutLine:
    "Säker betalning via våra partners. Digitala produkter endast för personligt studiebruk.",
  customDecksLead: "Saknas något i katalogen?",
  customDecksLink: "Vi bygger Anki-kortlekar på begäran",
  partnerLead: "Författare med en stark kortlek kan också",
  partnerLink: "samarbeta med oss",
  sisterProducts: "Syskonprodukter",
  independenceDisclaimer:
    "UniPrep2Go är oberoende förberedelse — inte knuten till eller godkänd av provgivare eller myndigheter.",
  trademarksDisclaimer:
    "Varumärken tillhör respektive innehavare. Provnamn används bara för identifiering.",
  legalAbout: "Om oss och metod",
  legalPrivacy: "Integritetspolicy",
  legalTerms: "Användarvillkor",
  legalCookies: "Cookiepolicy",
  legalContact: "Kontakt",
  legalPress: "Press och citat",
  cookieSettingsLabel: "Spåra inte / Cookieinställningar",
  siteByLabel: "Webbplats av",
  sisterPrep2Go: "Prep2Go — språkkurser",
  sisterGaivota: "Gaivota — serier",
  sisterRoleRadar: "Role Radar — jobbsammanfattningar för seniorer",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicFooterCopy>> = {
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

export function getCivicFooterCopy(locale: MockRunnerUiLocale): CivicFooterCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}
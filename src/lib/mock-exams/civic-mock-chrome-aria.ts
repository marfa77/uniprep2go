import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

export type CivicChromeAriaCopy = {
  navProduct: string;
  navLegalLinks: string;
  navSisterProducts: string;
  officialResourcesAside: string;
  /** Start-button hero section (`#mock-hero-cta`). */
  mockAccessSection: string;
};

const EN: CivicChromeAriaCopy = {
  navProduct: "Product",
  navLegalLinks: "Legal, contact, and machine-readable links",
  navSisterProducts: "Sister PixID products",
  officialResourcesAside: "Official certification resources",
  mockAccessSection: "Mock access and question bank",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicChromeAriaCopy>> = {
  fr: {
    navProduct: "Produit",
    navLegalLinks: "Liens légaux, contact et lisibles par machine",
    navSisterProducts: "Produits frères PixID",
    officialResourcesAside: "Ressources officielles de certification",
    mockAccessSection: "Accès au simulateur et banque de questions",
  },
  es: {
    navProduct: "Producto",
    navLegalLinks: "Enlaces legales, de contacto y legibles por máquina",
    navSisterProducts: "Productos hermanos de PixID",
    officialResourcesAside: "Recursos oficiales de certificación",
    mockAccessSection: "Acceso al simulacro y banco de preguntas",
  },
  de: {
    navProduct: "Produkt",
    navLegalLinks: "Rechtliche, Kontakt- und maschinenlesbare Links",
    navSisterProducts: "PixID-Schwesterprodukte",
    officialResourcesAside: "Offizielle Zertifizierungsressourcen",
    mockAccessSection: "Simulatorzugang und Fragenbank",
  },
  nl: {
    navProduct: "Product",
    navLegalLinks: "Juridische, contact- en machineleesbare links",
    navSisterProducts: "Zusterproducten van PixID",
    officialResourcesAside: "Officiële certificeringsbronnen",
    mockAccessSection: "Toegang tot simulatie en vragenbank",
  },
  it: {
    navProduct: "Prodotto",
    navLegalLinks: "Link legali, contatti e leggibili da macchina",
    navSisterProducts: "Altri prodotti PixID",
    officialResourcesAside: "Risorse ufficiali di certificazione",
    mockAccessSection: "Accesso al simulatore e banco domande",
  },
  pt: {
    navProduct: "Produto",
    navLegalLinks: "Ligações legais, de contacto e legíveis por máquina",
    navSisterProducts: "Produtos irmãos PixID",
    officialResourcesAside: "Recursos oficiais de certificação",
    mockAccessSection: "Acesso ao simulador e banco de perguntas",
  },
  cs: {
    navProduct: "Produkt",
    navLegalLinks: "Právní, kontaktní a strojově čitelné odkazy",
    navSisterProducts: "Sesterské produkty PixID",
    officialResourcesAside: "Oficiální certifikační zdroje",
    mockAccessSection: "Přístup k simulaci a bance otázek",
  },
  pl: {
    navProduct: "Produkt",
    navLegalLinks: "Linki prawne, kontaktowe i czytelne maszynowo",
    navSisterProducts: "Produkty siostrzane PixID",
    officialResourcesAside: "Oficjalne zasoby certyfikacyjne",
    mockAccessSection: "Dostęp do symulacji i bazy pytań",
  },
  da: {
    navProduct: "Produkt",
    navLegalLinks: "Juridiske, kontakt- og maskinlæsbare links",
    navSisterProducts: "PixID-søsterprodukter",
    officialResourcesAside: "Officielle certificeringsressourcer",
    mockAccessSection: "Adgang til simulering og spørgsmålsbank",
  },
  fi: {
    navProduct: "Tuote",
    navLegalLinks: "Oikeudelliset, yhteys- ja koneellisesti luettavat linkit",
    navSisterProducts: "PixID-sisarustuotteet",
    officialResourcesAside: "Viralliset sertifiointiresurssit",
    mockAccessSection: "Pääsy simulaatioon ja kysymyspankkiin",
  },
  nb: {
    navProduct: "Produkt",
    navLegalLinks: "Juridiske, kontakt- og maskinlesbare lenker",
    navSisterProducts: "PixID-søsterprodukter",
    officialResourcesAside: "Offisielle sertifiseringsressurser",
    mockAccessSection: "Tilgang til simulering og spørsmålsbank",
  },
  sv: {
    navProduct: "Produkt",
    navLegalLinks: "Juridiska, kontakt- och maskinläsbara länkar",
    navSisterProducts: "PixID-systerprodukter",
    officialResourcesAside: "Officiella certifieringsresurser",
    mockAccessSection: "Åtkomst till simulering och frågebank",
  },
};

export function getCivicChromeAria(locale: MockRunnerUiLocale): CivicChromeAriaCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}

/** Czech/PL trust line: genitive after «u»; ES/IT/FR contact phrases for verify/trust copy. */
export function civicTrustLineCertifier(locale: MockRunnerUiLocale, certifier: string): string {
  const c = certifier.trim();
  if (locale === "cs" && c === "Česká republika") {
    return "České republiky";
  }
  if (locale === "pl" && c === "Rząd RP") {
    return "Rządu RP";
  }
  return certifier;
}

/** Fragment after French «auprès » (includes de/du/de la). */
export function civicFrenchAupresPhrase(certifier: string): string {
  const c = certifier.trim();
  if (c.startsWith("Centres agréés")) return `des ${c}`;
  if (c === "Fédération Wallonie-Bruxelles") return `de la ${c}`;
  if (c.startsWith("Confédération suisse")) return `de la ${c}`;
  if (c.startsWith("Ministère")) return `du ${c}`;
  return `de ${c}`;
}

/** Name after Spanish «con ». */
export function civicSpanishConPhrase(certifier: string): string {
  const c = certifier.trim();
  if (c === "Instituto Cervantes") return `el ${c}`;
  return c;
}

/** Name after Italian «con ». */
export function civicItalianConPhrase(certifier: string): string {
  const c = certifier.trim();
  if (c.startsWith("Confederazione svizzera")) return `la ${c}`;
  return c;
}

/** Verify / trust copy: certifier formatted for locale contact templates. */
export function civicVerifyContactCertifier(
  locale: MockRunnerUiLocale,
  certifier: string,
): string {
  const c = certifier.trim();
  if (locale === "fr") return civicFrenchAupresPhrase(c);
  if (locale === "es") return civicSpanishConPhrase(c);
  if (locale === "it") return civicItalianConPhrase(c);
  return civicTrustLineCertifier(locale, c);
}
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

export type CivicChromeAriaCopy = {
  navProduct: string;
  navLegalLinks: string;
  navSisterProducts: string;
  officialResourcesAside: string;
};

const EN: CivicChromeAriaCopy = {
  navProduct: "Product",
  navLegalLinks: "Legal, contact, and machine-readable links",
  navSisterProducts: "Sister PixID products",
  officialResourcesAside: "Official certification resources",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicChromeAriaCopy>> = {
  fr: {
    navProduct: "Produit",
    navLegalLinks: "Liens légaux, contact et lisibles par machine",
    navSisterProducts: "Produits frères PixID",
    officialResourcesAside: "Ressources officielles de certification",
  },
  es: {
    navProduct: "Producto",
    navLegalLinks: "Enlaces legales, de contacto y legibles por máquina",
    navSisterProducts: "Productos hermanos de PixID",
    officialResourcesAside: "Recursos oficiales de certificación",
  },
  de: {
    navProduct: "Produkt",
    navLegalLinks: "Rechtliche, Kontakt- und maschinenlesbare Links",
    navSisterProducts: "PixID-Schwesterprodukte",
    officialResourcesAside: "Offizielle Zertifizierungsressourcen",
  },
  nl: {
    navProduct: "Product",
    navLegalLinks: "Juridische, contact- en machineleesbare links",
    navSisterProducts: "Zusterproducten van PixID",
    officialResourcesAside: "Officiële certificeringsbronnen",
  },
  it: {
    navProduct: "Prodotto",
    navLegalLinks: "Link legali, contatti e leggibili da macchina",
    navSisterProducts: "Prodotti sorelle PixID",
    officialResourcesAside: "Risorse ufficiali di certificazione",
  },
  pt: {
    navProduct: "Produto",
    navLegalLinks: "Ligações legais, de contacto e legíveis por máquina",
    navSisterProducts: "Produtos irmãos PixID",
    officialResourcesAside: "Recursos oficiais de certificação",
  },
  cs: {
    navProduct: "Produkt",
    navLegalLinks: "Právní, kontaktní a strojově čitelné odkazy",
    navSisterProducts: "Sesterské produkty PixID",
    officialResourcesAside: "Oficiální certifikační zdroje",
  },
  pl: {
    navProduct: "Produkt",
    navLegalLinks: "Linki prawne, kontaktowe i czytelne maszynowo",
    navSisterProducts: "Produkty siostrzane PixID",
    officialResourcesAside: "Oficjalne zasoby certyfikacyjne",
  },
  da: {
    navProduct: "Produkt",
    navLegalLinks: "Juridiske, kontakt- og maskinlæsbare links",
    navSisterProducts: "PixID-søsterprodukter",
    officialResourcesAside: "Officielle certificeringsressourcer",
  },
  fi: {
    navProduct: "Tuote",
    navLegalLinks: "Oikeudelliset, yhteys- ja koneellisesti luettavat linkit",
    navSisterProducts: "PixID-sisarustuotteet",
    officialResourcesAside: "Viralliset sertifiointiresurssit",
  },
  nb: {
    navProduct: "Produkt",
    navLegalLinks: "Juridiske, kontakt- og maskinlesbare lenker",
    navSisterProducts: "PixID-søsterprodukter",
    officialResourcesAside: "Offisielle sertifiseringsressurser",
  },
  sv: {
    navProduct: "Produkt",
    navLegalLinks: "Juridiska, kontakt- och maskinläsbara länkar",
    navSisterProducts: "PixID-systerprodukter",
    officialResourcesAside: "Officiella certifieringsresurser",
  },
};

export function getCivicChromeAria(locale: MockRunnerUiLocale): CivicChromeAriaCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}

/** Czech trust line: genitive after «u». */
export function civicTrustLineCertifier(locale: MockRunnerUiLocale, certifier: string): string {
  if (locale === "cs" && certifier === "Česká republika") {
    return "České republiky";
  }
  return certifier;
}
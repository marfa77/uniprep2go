import type { Metadata } from "next";
import { leafPageTitle } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

/** Series catalog for Gaivota em Portugal comics (HTML free + paid PDFs on Prep2Go). */
export const gaivotaSeries = {
  slug: "gaivota-em-portugal",
  title: "Gaivota em Portugal",
  subtitle: "Portuguese history comics — noir B&W, one event per episode",
  hubPath: "/comics/gaivota-em-portugal",
  paidHubUrl: "https://www.prep2go.study/comics/gaivota-em-portugal",
  gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal",
  paidPriceUsd: 5,
} as const;

export type GaivotaEpisode = {
  id: string;
  number: number;
  titlePt: string;
  titleEn: string;
  event: string;
  year: string;
  price: "free" | number;
  status: "live" | "coming";
  readerPath?: string;
  pagePath?: string;
  /** Prep2Go checkout for paid episodes. */
  gumroadCheckoutUrl?: string;
};

export const gaivotaEpisodes: GaivotaEpisode[] = [
  {
    id: "01-1755-earthquake",
    number: 1,
    titlePt: "O Terramoto",
    titleEn: "The Great Lisbon Earthquake",
    event: "Great Lisbon Earthquake",
    year: "1755",
    price: "free",
    status: "live",
    readerPath: "/comics/gaivota-em-portugal/01-1755-earthquake/reader.html",
    pagePath: "/comics/gaivota-em-portugal/01-1755-earthquake",
  },
  {
    id: "02-25-de-abril",
    number: 2,
    titlePt: "25 de Abril",
    titleEn: "Carnation Revolution",
    event: "Carnation Revolution (25 de Abril)",
    year: "1974",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/02-25-de-abril",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/02-25-de-abril",
  },
  {
    id: "03-aljubarrota",
    number: 3,
    titlePt: "Aljubarrota",
    titleEn: "Battle of Aljubarrota",
    event: "Battle of Aljubarrota",
    year: "1385",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/03-aljubarrota",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/03-aljubarrota",
  },
  {
    id: "04-ceuta",
    number: 4,
    titlePt: "Ceuta",
    titleEn: "Conquest of Ceuta",
    event: "Conquest of Ceuta (start of the Discoveries)",
    year: "1415",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/04-ceuta",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/04-ceuta",
  },
  {
    id: "05-vasco-da-gama",
    number: 5,
    titlePt: "Vasco da Gama",
    titleEn: "Vasco da Gama reaches India",
    event: "Vasco da Gama reaches Calicut",
    year: "1498",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/05-vasco-da-gama",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/05-vasco-da-gama",
  },
  {
    id: "06-liberal-revolution",
    number: 6,
    titlePt: "Revolução Liberal",
    titleEn: "Liberal Revolution",
    event: "Liberal Revolution (Porto)",
    year: "1820",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/06-liberal-revolution",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/06-liberal-revolution",
  },
  {
    id: "07-republic",
    number: 7,
    titlePt: "República",
    titleEn: "Republic proclaimed",
    event: "Portuguese Republic proclaimed",
    year: "1910",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/07-republic",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/07-republic",
  },
  {
    id: "08-estado-novo",
    number: 8,
    titlePt: "Estado Novo",
    titleEn: "Estado Novo atmosphere",
    event: "Estado Novo (mid-20th century)",
    year: "c. 1950",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/08-estado-novo",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/08-estado-novo",
  },
  {
    id: "09-treaty-of-windsor",
    number: 9,
    titlePt: "Tratado de Windsor",
    titleEn: "Treaty of Windsor",
    event: "Treaty of Windsor",
    year: "1386",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/09-treaty-of-windsor",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/09-treaty-of-windsor",
  },
  {
    id: "10-eu-accession",
    number: 10,
    titlePt: "Adesão à Europa",
    titleEn: "EU Accession",
    event: "Portugal joins the EEC",
    year: "1986",
    price: 5,
    status: "live",
    pagePath: "/comics/gaivota-em-portugal/10-eu-accession",
    gumroadCheckoutUrl: "https://www.prep2go.study/comics/gaivota-em-portugal/10-eu-accession",
  },
];

export function gaivotaAbsolute(path: string) {
  return new URL(path, siteConfig.url).toString();
}

export function gaivotaHubPageTitle(): Metadata["title"] {
  return leafPageTitle("Gaivota em Portugal | Free History Comics");
}

export function gaivotaEpisodePageTitle(episodeId: string): Metadata["title"] {
  const episode = gaivotaEpisodes.find((entry) => entry.id === episodeId);
  if (!episode) {
    return leafPageTitle("Gaivota em Portugal | History Comic");
  }
  return leafPageTitle(`${episode.titlePt} (${episode.year}) | Gaivota Comic`);
}

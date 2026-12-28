/** Approved public homepage positioning (Dec 2026). Exam/country counts are editorial, not live catalog tallies. */
export const sitePositioning = {
  homeTitle: "UniPrep2Go | The Independent Standard for Exam Preparation",
  eyebrow: "Independent exam preparation center",
  h1: "The independent standard for exam preparation",
  /** The first 155 characters are also the search description. */
  lead:
    "UniPrep2Go is an independent exam preparation center. We prepare candidates for 113 exams with timed practice tests and results by topic. Pass the complete practice test and we issue a UniPrep2Go Certificate of Achievement that anyone can check.",
  independence:
    "We answer to the candidate, not to an exam body. That independence lets us write original questions, follow the published exam outline and state the result plainly.",
  certificate:
    "Pass a complete timed practice test and receive a UniPrep2Go Certificate of Achievement with your name, your score, the date and a number that anyone can check.",
  scaleLine: "113 exams for 77 countries. One independent standard.",
  /** Sum of docs/mock-bank-qa/sku-status.json, rounded down. */
  questionCountLabel: "19,000+",
  catalogExamCount: 113,
  catalogCountryCount: 77,
} as const;

export const siteConfig = {
  name: "UniPrep2Go",
  url: "https://uniprep2go.study",
  description: sitePositioning.lead,
  primaryMarket: "United States",
  primaryPositioning: `${sitePositioning.independence} ${sitePositioning.scaleLine}`,
  primaryUseCases: [
    "FINRA SIE, Series 7, and Series 63 exam prep",
    "US insurance and California real estate licensing exam prep",
    "CFA Level 1 / FRM Part 1 Anki + timed mocks (first free) + formula sheets",
    "Other US licensing and specialty exam practice tests (also on this site)",
    "Language decks and EU citizenship prep live on Prep2Go; UniPrep keeps timed mocks indexed (free 25-question diagnostic)",
  ],
  contactEmail: "support@uniprep2go.study",
  customDeckInquiry: {
    title: "Custom decks on request",
    summary:
      "We build custom Anki decks to order — licensing exams, language certifications, corporate training, immigration topics, and niche subjects not yet in the catalog.",
    instructions:
      "Email us with your exam or topic, target audience, preferred card count, and deadline. We will reply with scope, timeline, and pricing.",
    mailtoSubject: "Custom deck inquiry",
  },
  partnerDeckInquiry: {
    title: "Sell your Anki deck on UniPrep",
    summary:
      "Bring any Anki deck that clears quality review — UniPrep handles the rest: we build a free timed mock from your bank, publish deck + mock with SEO and LLM/GEO citation pages, sell via Stripe checkout on uniprep2go.study at a price we agree with you, ping sales and funnel stats to your Telegram, and pay 70% of net (after payment processing fees) monthly bank-to-bank once your accrued share hits $100.",
    instructions:
      "Email support@uniprep2go.study with topic/exam, card count, sample cards or a private .apkg, proof of rights, payout country, Telegram for stats, and your price ask. Any subject is welcome if quality passes; you do not build the mock — we do. No upload portal or author web dashboard — email intake only.",
    mailtoSubject: "Partner Anki deck submission",
    authorSharePercent: 70,
    uniSharePercent: 30,
    minPayoutUsd: 100,
    statsChannel: "Telegram",
    intentPath: "/sell-anki-deck",
  },
  checkoutProviders: "Stripe checkout on uniprep2go.study",
  checkoutSellers: "PixID Studio and Prep2Go",
  gumroadStoreUrl: "https://pixidstudio.gumroad.com",
  starterDeckUrl: "https://uniprep2go.study/api/stripe/checkout?kind=deck&deckSlug=sie-exam-anki-deck&returnPath=%2Fdecks%2Fsie-exam-anki-deck",
  lemonSqueezyStoreUrl: "https://prep2go.lemonsqueezy.com",
  googleAnalyticsId: "G-NDF8PVD7N3",
  googleAdsConversionId: "AW-18617395577",
  googleAdsPurchaseLabel: "1b5aCNT4psYdEPnSu61F",
  googleAdsBeginCheckoutLabel: "ehD5CNf4psYdEPnSu61F",
  ahrefsAnalyticsKey: "X11yI8gl/4QXmr55ol2GlA",
  legalLastUpdated: "2026-12-27",
  footerDisclaimer: {
    independence:
      "UniPrep2Go is an independent exam preparation center. We answer to the candidate, not to an exam body. Our timed practice and study materials are for personal exam preparation only — not official exam materials, licenses, or credentials.",
    trademarks:
      "CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute. Other exam, credential, and program names on this site belong to their respective owners. No exam body or government authority — including CFA Institute, FINRA, GARP, IB, CAPLE, or immigration agencies — endorses, promotes, sponsors, or warrants our products.",
  },
} as const;

export const legalLinks = [
  { href: "/about", label: "About & methodology" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/contact", label: "Contact" },
  { href: "/press", label: "Press & citations" },
] as const;

export function customDeckMailtoUrl() {
  const subject = encodeURIComponent(siteConfig.customDeckInquiry.mailtoSubject);

  return `mailto:${siteConfig.contactEmail}?subject=${subject}`;
}

export function partnerDeckMailtoUrl() {
  const subject = encodeURIComponent(siteConfig.partnerDeckInquiry.mailtoSubject);

  return `mailto:${siteConfig.contactEmail}?subject=${subject}`;
}

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

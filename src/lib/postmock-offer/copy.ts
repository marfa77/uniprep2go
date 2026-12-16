import type { MockReport } from "@/lib/mock-exams/types";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";

export type PostmockOfferCopy = {
  heading: string;
  body: string;
  passed: boolean;
};

function isPassVerdict(verdict: MockReport["verdict"]): boolean {
  return verdict === "PASS" || verdict === "READINESS PASS";
}

function gapToPassPercent(report: Pick<MockReport, "scorePercent" | "passThresholdPercent">): number | null {
  const gap = report.passThresholdPercent - report.scorePercent;
  if (!Number.isFinite(gap) || gap <= 0) return null;
  const rounded = Math.round(gap * 10) / 10;
  return rounded > 0 ? rounded : null;
}

function formatGapPercent(gap: number): string {
  return Number.isInteger(gap) ? String(gap) : gap.toFixed(1);
}

function examPassIncludesLine(hasDeck: boolean): { pass: string; fail: string } {
  if (hasDeck) {
    return {
      pass: "all mocks and flashcard decks for this exam, lifetime access",
      fail: "every mock and flashcard deck for this exam, lifetime",
    };
  }
  return {
    pass: "unlimited full mocks for this exam, lifetime access",
    fail: "every mock for this exam, lifetime",
  };
}

export type PostmockOfferStaticCopy = {
  passedHeading: string;
  notPassedHeadingGap: (gapPercent: string) => string;
  notPassedHeadingFallback: string;
  earnedDiscount: string;
  exclusiveBadge: string;
  exclusivityNote: string;
  countdownPrefix: string;
  emailLinkLabel: string;
  emailSubject: string;
  reminderEmailSubject: string;
  openingCheckout: string;
  checkoutError: string;
  emailSent: string;
  sendOffer: string;
  sending: string;
  ariaOffer: string;
};

/** Owner-approved English strings (site default locale). */
export const POSTMOCK_OFFER_COPY: PostmockOfferStaticCopy = {
  passedHeading: "Nice work — you passed this mock.",
  notPassedHeadingGap: (gapPercent: string) =>
    `You finished the mock — you are ${gapPercent}% away from a pass.`,
  notPassedHeadingFallback: "Not a pass yet",
  earnedDiscount:
    "You've earned a personal 25% discount for finishing this mock — valid for the next 24 hours.",
  exclusiveBadge: "Exclusive offer",
  exclusivityNote:
    "Exclusive to mock takers — this price isn't available anywhere else on the site.",
  countdownPrefix: "Offer ends in",
  emailLinkLabel: "Email me this offer",
  emailSubject: "Your exclusive 25% Exam Pass offer (24 hours)",
  reminderEmailSubject: "Reminder: your exclusive 25% Exam Pass offer ends in ~4 hours",
  openingCheckout: "Opening checkout…",
  checkoutError: "Checkout could not start — try again in a moment.",
  emailSent: "Check your inbox — one email per offer.",
  sendOffer: "Send offer",
  sending: "Sending…",
  ariaOffer: "24-hour Exam Pass offer",
};

const POSTMOCK_OFFER_COPY_FR: PostmockOfferStaticCopy = {
  passedHeading: "Bon travail — vous avez réussi ce simulateur.",
  notPassedHeadingGap: (gapPercent) =>
    `Simulateur terminé — il vous manque ${gapPercent} % pour la réussite.`,
  notPassedHeadingFallback: "Pas encore la réussite",
  earnedDiscount:
    "Vous avez mérité une réduction personnelle de 25 % pour avoir terminé ce simulateur — valable 24 heures.",
  exclusiveBadge: "Offre exclusive",
  exclusivityNote:
    "Réservée aux candidats ayant fait le simulateur — ce prix n’existe nulle part ailleurs sur le site.",
  countdownPrefix: "L’offre se termine dans",
  emailLinkLabel: "M’envoyer cette offre par e-mail",
  emailSubject: "Votre offre exclusive Exam Pass −25 % (24 heures)",
  reminderEmailSubject: "Rappel : votre offre exclusive Exam Pass −25 % se termine dans ~4 h",
  openingCheckout: "Ouverture du paiement…",
  checkoutError: "Le paiement n’a pas pu démarrer — réessayez dans un instant.",
  emailSent: "Consultez votre boîte mail — un seul e-mail par offre.",
  sendOffer: "Envoyer l’offre",
  sending: "Envoi…",
  ariaOffer: "Offre Exam Pass 24 heures",
};

export function getPostmockOfferStaticCopy(locale: MockRunnerUiLocale): PostmockOfferStaticCopy {
  return locale === "fr" ? POSTMOCK_OFFER_COPY_FR : POSTMOCK_OFFER_COPY;
}

function examPassIncludesLineFr(hasDeck: boolean): { pass: string; fail: string } {
  if (hasDeck) {
    return {
      pass: "tous les simulateurs et decks Anki pour cet examen, accès à vie",
      fail: "chaque simulateur et deck Anki pour cet examen, à vie",
    };
  }
  return {
    pass: "simulateurs complets illimités pour cet examen, accès à vie",
    fail: "tous les simulateurs pour cet examen, à vie",
  };
}

export function buildPostmockOfferCopy(input: {
  report: Pick<MockReport, "verdict" | "scorePercent" | "passThresholdPercent">;
  examShortName: string;
  examSlug?: string;
  hasDeck: boolean;
  locale?: MockRunnerUiLocale;
}): PostmockOfferCopy {
  const locale = input.locale ?? "en";
  const staticCopy = getPostmockOfferStaticCopy(locale);
  const exam = input.examShortName.trim() || (locale === "fr" ? "cet examen" : "this exam");
  const includes = locale === "fr" ? examPassIncludesLineFr(input.hasDeck) : examPassIncludesLine(input.hasDeck);
  const passed = isPassVerdict(input.report.verdict);

  if (passed) {
    return {
      passed: true,
      heading: staticCopy.passedHeading,
      body:
        locale === "fr"
          ? `Bon départ — verrouillez l’Exam Pass ${exam} (${includes.pass}). ${staticCopy.earnedDiscount}`
          : `Great start — lock in the ${exam} Exam Pass (${includes.pass}). ${staticCopy.earnedDiscount}`,
    };
  }

  const gap = gapToPassPercent(input.report);
  const heading = gap
    ? staticCopy.notPassedHeadingGap(formatGapPercent(gap))
    : staticCopy.notPassedHeadingFallback;

  return {
    passed: false,
    heading,
    body:
      locale === "fr"
        ? `Travaillez les thèmes faibles avec l’Exam Pass ${exam} — ${includes.fail}. ${staticCopy.earnedDiscount}`
        : `Drill weak topics with the ${exam} Exam Pass — ${includes.fail}. ${staticCopy.earnedDiscount}`,
  };
}
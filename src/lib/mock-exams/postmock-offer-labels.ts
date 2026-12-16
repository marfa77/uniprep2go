import {
  POSTMOCK_OFFER_DISCOUNTED_PRICE_USD,
} from "@/lib/postmock-offer/constants";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { mockRunnerUiLocale } from "./runner-ui-locale";

const PRIMARY_LABEL: Partial<Record<MockRunnerUiLocale, string>> = {
  fr: "Débloquer Exam Pass — {price} (25 % de réduction)",
  es: "Desbloquear Exam Pass — {price} (25 % de descuento)",
  de: "Exam Pass freischalten — {price} (25 % Rabatt)",
  nl: "Exam Pass ontgrendelen — {price} (25 % korting)",
  it: "Sblocca Exam Pass — {price} (25 % di sconto)",
  pt: "Desbloquear Exam Pass — {price} (25 % de desconto)",
  cs: "Odemknout Exam Pass — {price} (25% sleva)",
  pl: "Odblokuj Exam Pass — {price} (25% zniżki)",
  da: "Lås op for Exam Pass — {price} (25 % rabat)",
  fi: "Avaa Exam Pass — {price} (25 % alennus)",
  nb: "Lås opp Exam Pass — {price} (25 % rabatt)",
  sv: "Lås upp Exam Pass — {price} (25 % rabatt)",
};

export function postmockOfferPrimaryButtonLabelForLocale(locale: MockRunnerUiLocale): string {
  const discounted = `$${POSTMOCK_OFFER_DISCOUNTED_PRICE_USD.toFixed(2)}`;
  const template = PRIMARY_LABEL[locale] ?? "Unlock Exam Pass — {price} (25% off)";
  return template.replace("{price}", discounted);
}

export function postmockOfferPrimaryButtonLabel(mockSlug: string): string {
  return postmockOfferPrimaryButtonLabelForLocale(mockRunnerUiLocale(mockSlug));
}
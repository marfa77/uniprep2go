export type PaymentsProvider = "gumroad" | "stripe";

/** Default gumroad so production can roll back without redeploying catalog URLs. */
export function getPaymentsProvider(): PaymentsProvider {
  const raw = process.env.PAYMENTS_PROVIDER?.trim().toLowerCase();
  if (raw === "stripe") return "stripe";
  return "gumroad";
}

export function isStripePayments(): boolean {
  return getPaymentsProvider() === "stripe";
}

export function isGumroadPayments(): boolean {
  return getPaymentsProvider() === "gumroad";
}
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BankCarousel } from "@/components/mock-exams/bank-carousel";
import { SiteHeader } from "@/components/site-header";
import { getPricedDeckBySlug } from "@/lib/checkout-pricing";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { resolveBankPassCheckoutLinks } from "@/lib/payments-client-checkout";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getMockExamConfig(slug);
  if (!config) return { title: "Question bank" };
  return {
    title: `${config.shortTitle} question bank`,
    description: `Flip ${config.shortTitle} practice questions on the site. Nine cards free, then Bank Pass.`,
    robots: { index: false, follow: true },
  };
}

export default async function BankCarouselPage({ params }: PageProps) {
  const { slug } = await params;
  const config = getMockExamConfig(slug);
  if (!config || config.status === "coming_soon") notFound();
  const pricedLinkedDeck = await getPricedDeckBySlug(config.linkedDeckSlug);
  const bankCheckoutLinks = resolveBankPassCheckoutLinks(config.slug);

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#18140f]" id="main-content" tabIndex={-1}>
      <div className="hidden sm:block">
        <SiteHeader
          cta={{
            href: `/mock-exams/${config.slug}`,
            label: "Practice test",
          }}
        />
      </div>
      <BankCarousel
        bankPassCheckoutUrl={bankCheckoutLinks.bankPassCheckoutUrl}
        deckForSale={Boolean(pricedLinkedDeck?.checkoutUrl)}
        deckSlug={config.linkedDeckSlug}
        examSlug={config.slug}
        useStripeCheckout={bankCheckoutLinks.useStripeCheckout}
        examTitle={config.shortTitle}
        topics={config.topics.map((topic) => ({ id: topic.id, label: topic.label }))}
      />
    </main>
  );
}

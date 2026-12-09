import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PostMockOfferBlock } from "@/components/mock-exams/postmock-offer-block";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { loadValidPostmockOffer } from "@/lib/postmock-offer/server-handlers";
import { postmockOfferToClientPayload } from "@/lib/postmock-offer/create-after-grade";
import { getBuyerSession } from "@/lib/buyer/get-buyer-session";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Exam Pass offer",
    robots: { index: false, follow: false },
  };
}

export default async function PostmockOfferReclaimPage({ params }: PageProps) {
  const { token } = await params;
  const offer = await loadValidPostmockOffer(token);
  if (!offer) notFound();

  const buyer = await getBuyerSession();
  const clientOffer = {
    ...postmockOfferToClientPayload(offer),
    emailSent: Boolean(offer.emailSentAt),
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="sr-only">Exam Pass limited offer</h1>
        <PostMockOfferBlock
          deckSlug={offer.deckSlug}
          mockSlug={offer.examSlug}
          offer={clientOffer}
          placement="reclaim"
          prefilledEmail={buyer?.email ?? null}
        />
      </main>
      <SiteFooter />
    </>
  );
}
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BuyerLoginForm } from "@/components/buyer/login-form";
import { leafPageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: leafPageTitle("Sign in"),
  robots: { index: false, follow: true },
};

type PageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:px-10">
        <h1 className="font-serif text-3xl text-ink">Sign in</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          Enter the email you used at Stripe checkout. We send a one-time link — no password.
        </p>
        <div className="mt-8">
          <BuyerLoginForm errorCode={params.error ?? null} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
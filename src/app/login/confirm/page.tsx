import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { MagicLinkConfirmForm } from "@/components/buyer/magic-link-confirm-form";
import { verifyBuyerMagicLinkTokenShape } from "@/lib/buyer/magic-link-token";
import { leafPageTitle } from "@/lib/seo";
import { btnSecondary } from "@/lib/ui-button-classes";

export const metadata: Metadata = {
  title: leafPageTitle("Confirm sign in"),
  robots: { index: false, follow: true },
};

type PageProps = {
  searchParams: Promise<{ token?: string }>;
};

export default async function LoginConfirmPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const token = params.token?.trim() ?? "";
  if (!token || !verifyBuyerMagicLinkTokenShape(token)) {
    redirect("/login?error=link");
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:px-10">
        <h1 className="font-serif text-3xl text-ink">Confirm sign in</h1>
        <div className="mt-8">
          <MagicLinkConfirmForm token={token} />
        </div>
        <Link className={`${btnSecondary} mt-6 inline-flex`} href="/login">
          Request a new link
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
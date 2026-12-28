import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { certificatePath, parseCertificateId } from "@/lib/certificates/certificate";
import { readCertificate } from "@/lib/certificates/certificate-store";
import { PUBLIC_EXAM_PASS_PRICE_USD } from "@/lib/public-buy-surfaces";
import { siteConfig } from "@/lib/site";
import { btnPrimary } from "@/lib/ui-button-classes";

type Props = { searchParams: Promise<{ number?: string | string[] }> };

const title = "Certificates: How to Earn and Check One";
const description =
  "Check a UniPrep2Go Certificate of Achievement by its number, see what it confirms, and learn how to earn one by passing a complete timed practice test.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/certificates" },
  openGraph: { title, description, url: "/certificates" },
};

const confirms = [
  "The holder passed our complete practice test for the named exam, against the clock.",
  "The score, the number of correct answers and the date are the ones we recorded.",
  "The result came from one attempt with no answers shown along the way.",
] as const;

const doesNotConfirm = [
  "It is not an official exam result, license or credential, and no exam body issued it.",
  "The test is taken online without a proctor.",
  "The name is the one the holder gave us.",
] as const;

export default async function CertificatesPage({ searchParams }: Props) {
  const raw = (await searchParams).number;
  const number = typeof raw === "string" ? raw.trim().slice(0, 40) : "";
  const id = number ? parseCertificateId(number) : null;
  if (id && (await readCertificate(id))) redirect(certificatePath(id));

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10 sm:py-14" id="main-content" tabIndex={-1}>
        <h1 className="text-4xl text-balance sm:text-5xl">UniPrep2Go certificates</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
          We issue a Certificate of Achievement to every candidate who passes a complete practice test. Each one has a
          number, and anyone can check it here.
        </p>

        <form action="/certificates" className="mt-8 border border-line bg-white p-5 sm:p-6" method="get">
          <label className="block font-medium" htmlFor="certificate-number">Certificate number</label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              aria-describedby={number ? "certificate-result" : undefined}
              autoCapitalize="characters"
              autoComplete="off"
              className="h-12 w-full min-w-0 rounded-[6px] border border-line bg-white px-3.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              defaultValue={number}
              id="certificate-number"
              name="number"
              placeholder="UP-XXXX-XXXX"
              required
              spellCheck={false}
              type="text"
            />
            <button className={`${btnPrimary} shrink-0`} type="submit">Check certificate</button>
          </div>
          {number ? (
            <p className="mt-3 text-[#7a2e2e]" id="certificate-result" role="status">
              {id
                ? `We have not issued a certificate with the number ${id}.`
                : "That is not one of our numbers. They look like UP-XXXX-XXXX and are printed at the bottom right of the certificate."}
            </p>
          ) : null}
        </form>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          <section>
            <h2 className="text-2xl">What it confirms</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-[#4f493e]">
              {confirms.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl">What it does not</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-[#4f493e]">
              {doesNotConfirm.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl">How to earn one</h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#4f493e]">
            Get the ${PUBLIC_EXAM_PASS_PRICE_USD} Exam Pass for your exam, sit the complete test in Exam mode and reach
            the pass mark shown on the test page. The certificate is ready on the results screen. Add your name, download
            the PDF and put it on LinkedIn. If you do not pass, study the weak topics and sit the test again.
          </p>
          <p className="mt-6">
            <Link className={btnPrimary} href="/mock-exams">Find your exam</Link>
          </p>
          <Image
            alt="Sample UniPrep2Go Certificate of Achievement for the FINRA SIE Practice Test"
            className="mt-8 h-auto w-full shadow-[0_18px_50px_-20px_rgba(21,34,56,0.55)]"
            height={1414}
            sizes="(min-width: 900px) 816px, 100vw"
            src="/certificates/sample/sie-full-mock"
            width={2000}
          />
          <p className="mt-6 text-sm leading-6 text-muted">
            Questions about a certificate:{" "}
            <a className="underline underline-offset-4" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

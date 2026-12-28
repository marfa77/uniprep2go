import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { CertificateHolderTools } from "@/components/certificates/certificate-holder-tools";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  certificateImagePath, certificatePath, formatCertificateDate, parseCertificateId,
} from "@/lib/certificates/certificate";
import { readCertificate } from "@/lib/certificates/certificate-store";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

const loadCertificate = cache(async (rawId: string) => {
  const id = parseCertificateId(rawId);
  return id ? readCertificate(id) : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const certificate = await loadCertificate((await params).id);
  // Certificates carry people's names, so they stay out of search engines.
  const robots = { index: false, follow: false };
  if (!certificate?.name) return { title: "Certificate", robots };
  const title = `${certificate.name}: ${certificate.examTitle}`;
  const description = `Passed with ${certificate.score}% on ${formatCertificateDate(certificate.issuedAt)}. Practice test certificate ${certificate.id} from UniPrep2Go.`;
  const image = { url: absoluteUrl(certificateImagePath(certificate, "og")), width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    robots,
    alternates: { canonical: certificatePath(certificate.id) },
    openGraph: { title, description, url: absoluteUrl(certificatePath(certificate.id)), type: "article", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function CertificatePage({ params }: Props) {
  const certificate = await loadCertificate((await params).id);
  if (!certificate) notFound();
  const { id, name, examTitle, examSlug, score, correct, total, issuedAt } = certificate;
  const exam = getMockExamConfig(examSlug);
  const fileLink = "font-semibold text-navy underline underline-offset-4";

  return (
    <main className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <article className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-10 sm:py-12" id="main-content" tabIndex={-1}>
        {name ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- drawn on request, already sized */}
            <img
              alt={`Certificate of Achievement. ${name} passed the ${examTitle} with ${score}%.`}
              className="aspect-[2000/1414] h-auto w-full bg-line shadow-[0_18px_50px_-20px_rgba(21,34,56,0.55)]"
              height={1414}
              src={certificateImagePath(certificate)}
              width={2000}
            />
            <CertificateHolderTools certificate={certificate} />
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              <a className={fileLink} href={certificateImagePath(certificate, "pdf")}>Download PDF</a>
              <a className={fileLink} download={`UniPrep2Go-${id}.png`} href={certificateImagePath(certificate)}>Download image</a>
            </p>
            <h1 className="mt-10 text-2xl font-semibold tracking-tight sm:text-3xl">This certificate is genuine</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#4f493e]">
              UniPrep2Go issued certificate {id} to {name} on {formatCertificateDate(issuedAt)} for passing
              the {examTitle} with {correct} of {total} correct answers ({score}%).
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">This certificate has no name yet</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#4f493e]">
              Certificate {id} was issued for passing the {examTitle}. The holder can add a name here, in the browser used for the test.
            </p>
            <CertificateHolderTools certificate={certificate} />
          </>
        )}
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#4f493e]">
          This is a UniPrep2Go practice test, taken online without a proctor. The name is the one the holder gave us.
          It is not an official exam result, license or credential, and the exam body did not issue it.
        </p>
        {exam ? (
          <section className="mt-10 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">What the test covers</h2>
            <p className="mt-3 text-base leading-7 text-[#4f493e]">
              {exam.questionCount} questions in {exam.durationMinutes} minutes. The pass mark is {exam.passRule.passPercent}%.
            </p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {exam.topics.map((topic) => (
                <li className="flex justify-between gap-6 py-3" key={topic.id}>
                  <span>{topic.label}</span>
                  {topic.weightPercent ? <span className="shrink-0 text-muted">{topic.weightPercent}%</span> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <p className="mt-6">
          <Link className={fileLink} href={`/mock-exams/${examSlug}`}>Try this practice test free</Link>
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}

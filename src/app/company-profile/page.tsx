import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { company, profilePdf } from "@/data/company";
import { PDFViewerLoader } from "@/components/pdf/PDFViewerLoader";

export const metadata: Metadata = {
  title: "Company Profile (PDF)",
  description: `View or download the original ${profilePdf.pages}-page company profile of ${company.name}.`,
  openGraph: {
    title: `Company Profile (PDF) | ${company.shortName}`,
    url: "/company-profile",
  },
};

export default function CompanyProfilePage() {
  return (
    <>
      <section aria-labelledby="pdf-heading" className="bg-paper border-line border-b">
        <div className="container-page flex flex-col gap-6 py-8 lg:flex-row lg:items-end lg:justify-between lg:py-10">
          <div>
            <Link
              href="/"
              className="label-mono text-muted hover:text-brand inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft aria-hidden className="size-4" />
              Back to website
            </Link>
            <h1
              id="pdf-heading"
              className="font-display text-ink mt-4 text-4xl leading-none font-semibold tracking-tight sm:text-5xl"
            >
              Company Profile
            </h1>
            <p className="text-muted mt-3 max-w-2xl">
              The original {profilePdf.pages}-page document of {company.name}, exactly as published.
              PDF · {profilePdf.sizeLabel}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <a
              href={profilePdf.href}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono border-ink hover:bg-ink hover:text-paper inline-flex min-h-12 items-center justify-center gap-2 border px-3 transition-colors sm:px-5"
            >
              <ExternalLink aria-hidden className="size-4" />
              Open in new tab
            </a>
            <a
              href={profilePdf.href}
              download={profilePdf.downloadName}
              className="label-mono bg-brand text-paper hover:bg-brand-dark inline-flex min-h-12 items-center justify-center gap-2 px-3 transition-colors sm:px-5"
            >
              <Download aria-hidden className="size-4" />
              Download PDF
            </a>
          </div>
        </div>
      </section>

      <section aria-label="PDF viewer" className="h-[calc(100dvh-4rem)] min-h-[28rem]">
        <PDFViewerLoader />
        <noscript>
          <p className="p-8 text-center">
            JavaScript is required for the in-page viewer.{" "}
            <a href={profilePdf.href} className="text-brand underline">
              Open the PDF directly
            </a>
            .
          </p>
        </noscript>
      </section>
    </>
  );
}

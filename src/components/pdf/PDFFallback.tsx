import { Download, ExternalLink, FileWarning } from "lucide-react";
import { profilePdf } from "@/data/company";

/** Shown if the in-page viewer cannot load; the original file is always reachable. */
export function PDFFallback() {
  return (
    <div
      role="alert"
      className="bg-paper flex h-full min-h-[50vh] flex-col items-center justify-center gap-5 p-8 text-center"
    >
      <FileWarning aria-hidden className="text-brand size-10" strokeWidth={1.5} />
      <div>
        <p className="font-display text-ink text-3xl font-semibold">
          The viewer couldn’t display the document here.
        </p>
        <p className="text-muted mt-2">
          You can still open or download the original company profile.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={profilePdf.href}
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono border-ink hover:bg-ink hover:text-paper inline-flex min-h-12 items-center justify-center gap-2 border px-5 transition-colors"
        >
          <ExternalLink aria-hidden className="size-4" />
          Open PDF
        </a>
        <a
          href={profilePdf.href}
          download={profilePdf.downloadName}
          className="label-mono bg-brand text-paper hover:bg-brand-dark inline-flex min-h-12 items-center justify-center gap-2 px-5 transition-colors"
        >
          <Download aria-hidden className="size-4" />
          Download PDF
        </a>
      </div>
    </div>
  );
}

import { ArrowLeft, FileText } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="bg-paper py-28 sm:py-40">
      <div className="container-page">
        <p className="label-mono text-brand">404 — Page not found</p>
        <h1 className="font-display text-ink mt-4 text-5xl leading-none font-semibold tracking-tight sm:text-7xl">
          This page isn’t on site.
        </h1>
        <p className="text-muted mt-5 max-w-xl text-lg">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" icon={<ArrowLeft className="size-4" />}>
            Back to home
          </ButtonLink>
          <ButtonLink
            href="/company-profile"
            variant="secondary"
            icon={<FileText className="size-4" />}
          >
            Company profile PDF
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

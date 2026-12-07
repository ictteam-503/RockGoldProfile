import Link from "next/link";
import { ArrowRight, Mail, Navigation, Phone } from "lucide-react";
import { company } from "@/data/company";
import { contact, contactChannels, contactIntro, inquiryMailto } from "@/data/contact";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";

interface ContactProps {
  /** Render as the page's h1 (on /contact) instead of an h2. */
  asPageHeading?: boolean;
}

export function Contact({ asPageHeading = false }: ContactProps) {
  const Heading = asPageHeading ? "h1" : "h2";
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      data-surface="brand"
      className="bg-brand text-paper bg-blueprint py-20 sm:py-28"
    >
      <div className="container-page">
        <div className="flex items-start justify-between gap-6">
          <div className="w-full max-w-sm">
            <Logo tone="white" sizes="384px" />
            <p className="label-mono text-paper/80 mt-3">{company.tagline}</p>
          </div>
          <p className="label-mono text-paper/80 hidden sm:block">{contactIntro.label}</p>
        </div>

        <div aria-hidden className="bg-paper mt-14 h-1 w-14 sm:mt-20" />
        <Reveal>
          <Heading
            id="contact-heading"
            className="font-display mt-6 text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.9] font-semibold tracking-tight"
          >
            {contactIntro.headline}
          </Heading>
        </Reveal>

        <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {contactChannels.map((c) => (
            <div key={c.label} className="border-paper/40 border-t pt-4">
              <dt className="label-mono text-paper/80">{c.label}</dt>
              <dd className="mt-2 text-lg">
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="decoration-paper/40 hover:decoration-paper underline underline-offset-4"
                >
                  {c.value}
                  {c.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink
            href={inquiryMailto}
            native
            variant="light"
            icon={<Mail className="size-4" />}
          >
            Send an inquiry
          </ButtonLink>
          <ButtonLink
            href={contact.phoneHref}
            native
            variant="outline-light"
            icon={<Phone className="size-4" />}
          >
            Call {contact.phone}
          </ButtonLink>
          <ButtonLink
            href={contact.directionsHref}
            native
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-light"
            icon={<Navigation className="size-4" />}
          >
            Get directions
          </ButtonLink>
          {!asPageHeading ? (
            <Link
              href="/contact"
              className="label-mono text-paper/90 hover:text-paper inline-flex min-h-12 items-center gap-2 px-2 underline-offset-4 hover:underline"
            >
              Contact page
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

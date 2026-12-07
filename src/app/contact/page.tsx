import type { Metadata } from "next";
import { Mail, Navigation, Phone } from "lucide-react";
import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { Contact } from "@/components/sections/Contact";
import { InquiryForm } from "@/components/contact/InquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${company.name} in Batangas City for construction equipment rentals, construction materials and aggregates. Call ${contact.phone} or email ${contact.email}.`,
  openGraph: { title: `Contact | ${company.shortName}`, url: "/contact" },
};

const quick = [
  { Icon: Phone, label: "Call the office", value: contact.phone, href: contact.phoneHref },
  { Icon: Mail, label: "Email sales", value: contact.email, href: `mailto:${contact.email}` },
  {
    Icon: Navigation,
    label: "Visit the office",
    value: contact.address,
    href: contact.directionsHref,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <Contact asPageHeading />
      <section aria-labelledby="inquiry-heading" className="bg-paper py-20 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="label-mono text-brand">Inquiry</p>
            <h2
              id="inquiry-heading"
              className="font-display text-ink mt-4 text-4xl leading-none font-semibold tracking-tight sm:text-5xl"
            >
              Tell us what your project needs.
            </h2>
            <p className="text-muted mt-5 text-lg leading-relaxed">
              Equipment rentals, construction materials or aggregates — send the details and our
              team will get back to you.
            </p>
            <ul className="border-line mt-10 border-t">
              {quick.map(({ Icon, label, value, href, external }) => (
                <li key={label} className="border-line border-b">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-4 py-5"
                  >
                    <span className="bg-stone text-brand group-hover:bg-brand group-hover:text-paper flex size-11 shrink-0 items-center justify-center transition-colors">
                      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="label-mono text-muted block">{label}</span>
                      <span className="text-ink group-hover:text-brand mt-1 block text-lg transition-colors">
                        {value}
                      </span>
                      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-stone p-6 sm:p-10 lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { company, profilePdf } from "@/data/company";
import { contactChannels } from "@/data/contact";
import { navItems } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-paper" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Logo tone="white" className="max-w-xs" sizes="320px" />
          <p className="label-mono text-paper/70 mt-4">{company.tagline}</p>
          <p className="text-paper/70 mt-6 max-w-sm text-sm leading-relaxed">
            Construction equipment rentals, construction materials and aggregates — serving projects
            across Luzon from Batangas City since {company.established}.
          </p>
          <a
            href={profilePdf.href}
            download={profilePdf.downloadName}
            className="label-mono border-paper/30 hover:bg-paper hover:text-ink mt-8 inline-flex min-h-12 items-center gap-2.5 border px-5 transition-colors"
          >
            <Download aria-hidden className="size-4" />
            Download company profile
            <span className="text-paper/60 font-normal normal-case">
              (PDF, {profilePdf.sizeLabel})
            </span>
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="label-mono text-paper/60">Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm lg:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.sectionId}>
                <Link
                  href={item.sectionId === "home" ? "/" : `/#${item.sectionId}`}
                  className="text-paper/85 hover:text-paper underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/company-profile"
                className="text-paper/85 hover:text-paper underline-offset-4 hover:underline"
              >
                Company Profile PDF
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="label-mono text-paper/60">Get in touch</p>
          <dl className="mt-5 space-y-4 text-sm">
            {contactChannels.map((c) => (
              <div key={c.label}>
                <dt className="text-paper/50 font-mono text-[0.68rem] tracking-[0.14em] uppercase">
                  {c.label}
                </dt>
                <dd className="mt-1">
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-paper/90 hover:text-paper inline-flex items-start gap-1.5 underline-offset-4 hover:underline"
                  >
                    {c.value}
                    {c.external ? (
                      <ArrowUpRight aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                    ) : null}
                    {c.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-paper/15 border-t">
        <div className="container-page text-paper/60 flex flex-col gap-2 py-6 font-mono text-[0.68rem] tracking-[0.12em] uppercase sm:flex-row sm:justify-between">
          <p>© {company.legalShort}</p>
          <p>
            Est. {company.established} · {company.headquarters}
          </p>
        </div>
      </div>
    </footer>
  );
}

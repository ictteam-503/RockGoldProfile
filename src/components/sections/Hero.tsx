import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Download, FileText } from "lucide-react";
import { company, profilePdf } from "@/data/company";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";

const meta = [
  { label: "Headquarters", value: company.headquarters },
  { label: "Business", value: "Equipment Rentals & Supply" },
  { label: "Established", value: company.established },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      data-surface="brand"
      className="bg-brand text-paper bg-blueprint relative isolate overflow-hidden"
    >
      <div className="container-page relative grid gap-12 pt-12 pb-10 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="lg:col-span-7">
          <div className="flex items-start justify-between gap-6">
            <div className="w-full max-w-sm sm:max-w-md">
              <Logo tone="white" priority sizes="(min-width: 640px) 448px, 90vw" />
              <p className="label-mono text-paper/85 mt-3">{company.tagline}</p>
            </div>
            <p className="label-mono text-paper/85 hidden shrink-0 sm:block lg:hidden">
              Est. {company.established}
            </p>
          </div>

          <div aria-hidden className="bg-paper mt-12 h-1 w-14 sm:mt-16" />
          <h1
            id="hero-heading"
            className="font-display mt-6 text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.88] font-semibold tracking-tight"
          >
            Your trusted <br />
            partner.
          </h1>
          <p className="text-paper/85 mt-6 max-w-xl text-lg leading-relaxed text-pretty">
            {company.name} — construction equipment rentals, construction materials and aggregates
            for projects across Luzon since {company.established}.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink
              href="#about"
              native
              variant="light"
              icon={<ArrowDown className="size-4" />}
            >
              Explore Company Profile
            </ButtonLink>
            <ButtonLink
              href="/company-profile"
              variant="outline-light"
              icon={<FileText className="size-4" />}
            >
              View Company Profile PDF
            </ButtonLink>
            <ButtonLink
              href={profilePdf.href}
              native
              download={profilePdf.downloadName}
              variant="outline-light"
              icon={<Download className="size-4" />}
            >
              Download PDF
            </ButtonLink>
          </div>
        </div>

        {/* The printed profile, fanned like a document on a desk */}
        <div className="relative lg:col-span-5">
          <p className="label-mono text-paper/85 hidden text-right lg:block">
            Est. {company.established}
          </p>
          <Link
            href="/company-profile"
            className="group relative mx-auto mt-2 block aspect-[16/11] w-full max-w-xl lg:mt-16"
            aria-label={`Open the ${profilePdf.pages}-page company profile in the PDF viewer`}
          >
            <Image
              src="/images/company/profile-page-07.jpg"
              alt=""
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 34vw, 80vw"
              className="absolute top-0 right-0 w-[78%] rotate-[5deg] shadow-2xl shadow-black/30 transition-transform duration-500 group-hover:rotate-[7deg]"
            />
            <Image
              src="/images/company/profile-page-02.jpg"
              alt=""
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 34vw, 80vw"
              className="absolute top-[12%] right-[6%] w-[78%] rotate-[-2deg] shadow-2xl shadow-black/30 transition-transform duration-500 group-hover:rotate-[-3deg]"
            />
            <Image
              src="/images/company/profile-page-01.jpg"
              alt="Cover of the Rock Gold Trading company profile"
              width={1600}
              height={900}
              priority
              sizes="(min-width: 1024px) 34vw, 80vw"
              className="ring-paper/25 absolute bottom-0 left-0 w-[78%] rotate-[-6deg] shadow-2xl ring-1 shadow-black/40 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-5deg]"
            />
            <span className="label-mono bg-paper text-brand absolute right-0 bottom-[4%] z-10 inline-flex items-center gap-2 px-3 py-2 shadow-lg">
              <FileText aria-hidden className="size-3.5" />
              {profilePdf.pages} pages · PDF
            </span>
          </Link>
        </div>
      </div>

      <div className="container-page pb-12 lg:pb-16">
        <dl className="grid gap-6 sm:grid-cols-3 sm:gap-8">
          {meta.map((m) => (
            <div key={m.label} className="border-paper/40 border-t pt-4">
              <dt className="text-paper/70 font-mono text-[0.68rem] tracking-[0.14em] uppercase">
                {m.label}
              </dt>
              <dd className="label-mono mt-1.5 text-sm">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

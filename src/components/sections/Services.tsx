import { ArrowRight, Mountain, Package, Truck } from "lucide-react";
import { services, servicesIntro } from "@/data/services";
import { pad2 } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = {
  "equipment-rentals": Truck,
  "construction-materials": Package,
  aggregates: Mountain,
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-stone py-20 sm:py-28">
      <div className="container-page">
        <SectionHeader
          id="services-heading"
          number="06"
          label={servicesIntro.label}
          title={servicesIntro.headline}
          intro={servicesIntro.body}
        />
        <ul className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.slug as keyof typeof icons] ?? Truck;
            return (
              <Reveal as="li" key={service.slug} delay={i * 0.08} className="flex">
                <a
                  href={`#${service.sectionId}`}
                  className="group bg-paper border-line hover:border-brand relative flex w-full flex-col border p-7 transition-colors duration-300 sm:p-8"
                >
                  <span
                    aria-hidden
                    className="bg-brand absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="text-brand font-mono text-xs font-bold">{pad2(i + 1)}</span>
                    <span className="bg-stone text-brand group-hover:bg-brand group-hover:text-paper flex size-14 items-center justify-center transition-colors duration-300">
                      <Icon aria-hidden className="size-7" strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="font-display text-ink mt-10 text-4xl leading-none font-semibold uppercase">
                    {service.title}
                  </h3>
                  <p className="text-muted mt-3 text-base">{service.description}</p>
                  <span className="label-mono text-ink group-hover:text-brand mt-auto inline-flex items-center gap-2 pt-10 transition-colors">
                    View range
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import { materials, materialsIntro, supplyCommitments } from "@/data/materials";
import { CatalogueGrid } from "@/components/ui/CatalogueGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Materials() {
  return (
    <section id="materials" aria-labelledby="materials-heading" className="bg-paper py-20 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionHeader
            id="materials-heading"
            number="09"
            label={materialsIntro.label}
            title={materialsIntro.headline}
          />
          <Reveal className="mt-12 sm:mt-16">
            <CatalogueGrid
              label="Construction materials and aggregates"
              items={materials}
              inquiryType="Materials / aggregates supply"
              columns="grid-cols-2 sm:grid-cols-4"
            />
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 lg:pt-2" delay={0.1}>
          <h3 className="label-mono text-muted">Our supply commitments</h3>
          <ul className="border-line mt-5 border-t">
            {supplyCommitments.map((c) => (
              <li key={c.title} className="border-line border-b py-5">
                <p className="text-brand font-mono text-sm font-bold tracking-[0.1em] uppercase">
                  {c.title}
                </p>
                <p className="text-muted mt-1.5 leading-relaxed">{c.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

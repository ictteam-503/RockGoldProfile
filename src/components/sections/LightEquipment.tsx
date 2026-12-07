import { lightEquipment, lightEquipmentIntro } from "@/data/equipment";
import { CatalogueGrid } from "@/components/ui/CatalogueGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LightEquipment() {
  return (
    <section
      id="light-equipment"
      aria-labelledby="light-equipment-heading"
      className="bg-stone py-20 sm:py-28"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            id="light-equipment-heading"
            number="08"
            label={lightEquipmentIntro.label}
            title={lightEquipmentIntro.headline}
            intro={lightEquipmentIntro.body}
          />
          <p className="label-mono text-muted shrink-0">
            {lightEquipment.length} categories · Select one to inquire
          </p>
        </div>
        <Reveal className="mt-12 sm:mt-16">
          <CatalogueGrid
            label="Light equipment available for rent"
            items={lightEquipment}
            inquiryType="Light equipment rental"
            size="lg"
            columns="grid-cols-1 xs:grid-cols-2 lg:grid-cols-3"
          />
        </Reveal>
      </div>
    </section>
  );
}

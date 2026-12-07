import { heavyEquipment, heavyEquipmentIntro } from "@/data/equipment";
import { CatalogueGrid } from "@/components/ui/CatalogueGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function HeavyEquipment() {
  return (
    <section
      id="equipment"
      aria-labelledby="heavy-equipment-heading"
      className="bg-paper py-20 sm:py-28"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            id="heavy-equipment-heading"
            number="07"
            label={heavyEquipmentIntro.label}
            title={heavyEquipmentIntro.headline}
            intro={heavyEquipmentIntro.body}
          />
          <p className="label-mono text-muted shrink-0">
            {heavyEquipment.length} categories · Select one to inquire
          </p>
        </div>
        <Reveal className="mt-12 sm:mt-16">
          <CatalogueGrid
            label="Heavy equipment available for rent"
            items={heavyEquipment}
            inquiryType="Heavy equipment rental"
            columns="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7"
          />
        </Reveal>
      </div>
    </section>
  );
}

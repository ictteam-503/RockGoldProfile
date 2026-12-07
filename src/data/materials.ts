import type { CatalogueItem, NumberedItem } from "@/types";

/** Source: company profile PDF, page 11. */
export const materialsIntro = {
  label: "Supply",
  headline: "Construction Materials & Aggregates",
};

export const materials: CatalogueItem[] = [
  "Cement",
  "Steel",
  "Wood",
  "Tools",
  "Aluminum",
  "Blocks",
  "Scaffolds",
  "Stones",
  "Gravel",
  "Sand",
  "Soil",
  "Fill",
].map((name) => ({ name, slug: name.toLowerCase() }));

export const supplyCommitments: NumberedItem[] = [
  {
    title: "Quality Assurance",
    description:
      "Top-quality aggregates through rigorous testing and adherence to industry standards.",
  },
  {
    title: "Bulk Supply & Timely Delivery",
    description: "Efficient logistics deliver aggregates on time for projects of any size.",
  },
  {
    title: "Expert Consultation",
    description: "Our experienced team advises on your project’s specific needs.",
  },
  {
    title: "Sustainable Practices",
    description: "Environmentally responsible sourcing to minimize our impact.",
  },
  {
    title: "Competitive Pricing",
    description: "Transparent pricing that offers value without compromising quality.",
  },
];

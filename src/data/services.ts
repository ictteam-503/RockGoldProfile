import type { NumberedItem, Service } from "@/types";

/** Source: company profile PDF, pages 8 and 12. */
export const servicesIntro = {
  label: "Our services",
  headline: "One partner for Equipment, Materials and Aggregates.",
  body: "We offer a comprehensive suite of services tailored to the diverse needs of the construction industry. Our commitment to quality, reliability and customer satisfaction sets us apart as a trusted partner for all your construction projects.",
};

export const services: Service[] = [
  {
    slug: "equipment-rentals",
    title: "Equipment Rentals",
    description: "Heavy and light equipment, well maintained.",
    sectionId: "equipment",
  },
  {
    slug: "construction-materials",
    title: "Construction Materials",
    description: "Cement, steel, wood, scaffolding and more.",
    sectionId: "materials",
  },
  {
    slug: "aggregates",
    title: "Aggregates",
    description: "Gravel, sand, soil, stones and fill.",
    sectionId: "materials",
  },
];

export const whyChooseUsIntro = {
  label: "Why choose us",
  headline: "Why clients choose Rock Gold Trading.",
};

export const whyChooseUs: NumberedItem[] = [
  {
    title: "Easy Transactions",
    description:
      "A streamlined rental process for quick, hassle-free transactions that save you time and effort.",
  },
  {
    title: "Wide Range of Equipment",
    description: "A comprehensive selection of construction equipment for diverse project needs.",
  },
  {
    title: "Expertise and Efficiency",
    description:
      "Experienced professionals who help you choose the right equipment for your project.",
  },
  {
    title: "Flexible Rental Terms",
    description: "Terms that fit both short-term and long-term project requirements.",
  },
  {
    title: "Full Safety Compliance",
    description:
      "Third-party certified equipment that's regularly inspected and maintained to the highest standards.",
  },
];

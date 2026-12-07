import type { CatalogueItem } from "@/types";

const item = (name: string): CatalogueItem => ({
  name,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
});

/** Source: company profile PDF, page 9. */
export const heavyEquipmentIntro = {
  label: "Fleet",
  headline: "Heavy Equipment Rentals",
  body: "High-quality heavy equipment to meet the diverse needs of your construction projects.",
};

export const heavyEquipment: CatalogueItem[] = [
  "Backhoe",
  "Payloader",
  "Skid Loader",
  "Forklift",
  "Roller Compactor",
  "Crane",
  "Boom Truck",
  "Motor Grader",
  "Bulldozer",
  "Mini Dump Truck",
  "Trailers",
  "Dump Truck",
  "Fuel Truck",
  "Water Truck",
].map(item);

/** Source: company profile PDF, page 10. */
export const lightEquipmentIntro = {
  label: "Fleet",
  headline: "Light Equipment Rentals",
  body: "A diverse range of light equipment for your construction and maintenance needs. Our well-maintained inventory ensures reliability and efficiency on every project.",
};

export const lightEquipment: CatalogueItem[] = [
  "Manlift",
  "Generator",
  "Air Compressor",
  "Telehandler",
  "Transit Mixer",
  "Tower Light",
].map(item);

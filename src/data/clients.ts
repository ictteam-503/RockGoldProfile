import type { Client } from "@/types";

/**
 * Source: company profile PDF, page 7 — "Trusted by industry leaders".
 * Logos were cropped from the original page in the same order. Do not add
 * clients that are not listed in an approved company document.
 */
export const clientsIntro = {
  label: "Our clients",
  headline: "Trusted by industry leaders.",
};

const logo = (slug: string, name: string, width: number, height: number): Client => ({
  name,
  logo: `/logos/client-logos/${slug}.png`,
  width,
  height,
});

export const clients: Client[] = [
  logo("shell", "Shell", 148, 167),
  logo("aboitiz-construction", "Aboitiz Construction", 132, 167),
  logo("aboitizpower", "AboitizPower", 418, 97),
  logo("agp", "AG&P", 416, 144),
  logo("asian-terminals", "Asian Terminals Incorporated", 332, 167),
  logo("batangas-city", "Batangas City", 168, 167),
  logo("bauer-foundations", "Bauer Foundations Philippines", 379, 137),
  logo("cbi", "CB&I", 306, 165),
  logo("trevi-foundations", "Trevi Foundations Philippines", 447, 83),
  logo("dm-consunji", "D.M. Consunji, Inc.", 417, 125),
  logo("eei-corporation", "EEI Corporation", 170, 167),
  logo("first-balfour", "First Balfour", 418, 83),
  logo("first-gen", "First Gen", 277, 167),
  logo("jg-summit", "JG Summit Holdings, Inc.", 146, 166),
  logo("jgc", "JGC", 243, 133),
  logo("lge-joint-venture", "Lotte • Gülermak • EEI Joint Venture", 318, 167),
  logo("mcconnell-dowell", "McConnell Dowell", 302, 137),
  logo("megawide", "Megawide", 418, 57),
  logo("miescor", "MIESCOR", 318, 163),
  logo("prime-bmd", "Prime BMD", 372, 155),
  logo("siemens", "Siemens", 418, 81),
  logo("san-miguel-global-power", "San Miguel Global Power", 383, 165),
  logo("pnoc", "PNOC", 122, 167),
  logo("van-oord", "Van Oord", 418, 143),
];

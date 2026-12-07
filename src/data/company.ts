import type { Fact } from "@/types";

/** Core company facts. Source: company profile PDF, pages 1–2 and 4–5. */
export const company = {
  name: "Rock Gold Trading and Equipment Rentals Corporation",
  shortName: "Rock Gold Trading",
  legalShort: "Rock Gold Trading & Equipment Rentals Corp.",
  tagline: "Your trusted partner.",
  established: "2009",
  headquarters: "Batangas City, Philippines",
  offering: "Equipment rentals & supply",
  website: "https://rockgoldtrading.com",
  websiteLabel: "rockgoldtrading.com",
  sisterCompany: "Now Builders",
} as const;

export const about = {
  label: "About us",
  headline: "A premier provider of construction equipment and machinery.",
  body: "Rock Gold Trading & Equipment Rentals Corporation is recognized for our unwavering commitment to quality and customer satisfaction. Based in Batangas City, we cater to a wide range of construction needs, offering a seamless rental experience that keeps your projects moving smoothly and efficiently.",
  facts: [
    { label: "Founded", value: "2009" },
    { label: "Headquarters", value: "Batangas City" },
    { label: "Coverage", value: "Across Luzon" },
    { label: "Sister company", value: "Now Builders" },
    { label: "Offering", value: "Equipment, Materials & Aggregates" },
  ] satisfies Fact[],
};

export const missionVision = {
  label: "Mission & vision",
  headline: "Driven by a clear mission and a bold vision.",
  intro:
    "They guide every aspect of our operations, from the first inquiry to the last day on site.",
  mission:
    "To empower construction projects by providing top-notch equipment and exceptional service. We strive to make renting as effortless as possible, so our clients can focus on their core business and achieve outstanding results.",
  vision:
    "To be the leading construction equipment rental company in the Philippines, known for reliability, innovation and unparalleled customer service, setting the gold standard so every project we support is a success.",
};

export const promise = {
  label: "Our promise",
  lines: ["We are not just a service provider.", "We are your trusted partner."],
};

/** The original, unmodified PDF served as a static asset. */
export const profilePdf = {
  href: "/documents/rock-gold-trading-company-profile.pdf",
  downloadName: "Rock Gold Trading - Company Profile.pdf",
  pages: 13,
  sizeLabel: "3.2 MB",
} as const;

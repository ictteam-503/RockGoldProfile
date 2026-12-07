import type { ContactChannel } from "@/types";

/** Source: company profile PDF, page 13. Do not add unverified details. */
export const contactIntro = {
  label: "Contact",
  headline: "Let’s get to work.",
};

export const contact = {
  phone: "(043) 723-7669",
  phoneHref: "tel:+63437237669",
  email: "sales@rockgoldtrading.net",
  website: "www.rockgoldtrading.com",
  websiteHref: "https://www.rockgoldtrading.com",
  address: "9046 National Road, Brgy. Sampaga, Batangas City",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("9046 National Road, Brgy. Sampaga, Batangas City, Philippines"),
} as const;

/** Build a mailto: link with an optional subject and body. */
export function mailto(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${contact.email}${query ? `?${query}` : ""}`;
}

export const inquiryMailto = mailto(
  "Rental / supply inquiry",
  "Hello Rock Gold Trading,\n\nI would like to inquire about:\n\nProject location:\nEquipment / materials needed:\nRental period or delivery date:\n\nName:\nCompany:\nContact number:\n",
);

export const contactChannels: ContactChannel[] = [
  { label: "Phone", value: contact.phone, href: contact.phoneHref },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Web", value: contact.website, href: contact.websiteHref, external: true },
  { label: "Office", value: contact.address, href: contact.directionsHref, external: true },
];

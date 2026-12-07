export interface NavItem {
  label: string;
  /** Section id on the home page, e.g. "about". */
  sectionId: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface NumberedItem {
  title: string;
  description: string;
}

export interface Client {
  name: string;
  /** Path under /public */
  logo: string;
  width: number;
  height: number;
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  /** Section on the home page that lists this service in detail. */
  sectionId: string;
}

export interface CatalogueItem {
  name: string;
  slug: string;
  /**
   * Optional photo under /public/images/... Leave undefined until approved
   * company photography is available; cards render typographically without it.
   */
  image?: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

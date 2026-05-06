export interface CTA {
  label: string;
  href: string;
}

export interface PageSection {
  heading?: string;
  body?: unknown[];
  image?: { asset: { url: string }; alt?: string };
  imagePosition?: 'left' | 'right' | 'top' | 'none';
  cta?: CTA;
}

export interface SanityPage {
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  sections: PageSection[];
}

export interface SiteSettings {
  phone: string;
  email: string;
  address: string;
  hours: { day: string; time: string }[];
  calComLink: string;
  formspreeId: string;
}

export interface Post {
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  mainImage?: { asset: { url: string }; alt?: string };
  categories?: { title: string }[];
  body?: unknown[];
  seoTitle?: string;
  seoDescription?: string;
}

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
  zonesTitle?: string;
  zonesDesc?: string;
  zonesList?: string[];
  footerBrand?: string;
  footerBrandTitle?: string;
  footerNotes?: string[];
  footerLegal?: string;
}

export interface TestimonialsSectionData {
  heading?: string;
  intro?: string;
  items?: { texte: string; nom: string; detail: string }[];
}

// Re-export centralisé — la source de vérité est src/lib/icons.ts
export type { IconKey } from './icons';
import type { IconKey } from './icons';

export interface PourQuiItem {
  title: string;
  description: string;
  icon: IconKey;
}

export interface PourQuiSectionData {
  heading?: string;
  intro?: string;
  items?: PourQuiItem[];
  footerText?: string;
  footerLinkLabel?: string;
  footerLinkHref?: string;
}

// ── Page « Consultations »
export interface ConsultationsPageData {
  seoTitle?: string;
  seoDescription?: string;
  heroEyebrow?: string;
  heroTitle?: string;
  heroBody?: string;
  heroCta1Label?: string;
  heroCta1Href?: string;
  heroCta2Label?: string;
  heroCta2Href?: string;
  formatsTitle?: string;
  formats?: { label: string; lieu: string; detail: string; icon: IconKey }[];
  deroulementTitle?: string;
  consultInitiale?: { num: string; title: string; subtitle: string; description: string; items: string[] };
  consultSuivi?: { num: string; title: string; subtitle: string; description: string; items: string[] };
  approcheEyebrow?: string;
  approcheTitle?: string;
  approcheBody?: string;
  approcheNote?: string;
  approcheQuote?: string;
}

// ── Page « Mon approche »
export interface MonApprochePageData {
  seoTitle?: string;
  seoDescription?: string;
  introEyebrow?: string;
  introTitle?: string;
  introBody?: string;
  principesTitle?: string;
  principes?: { titre: string; texte: string; icon: IconKey }[];
  etapesTitle?: string;
  etapes?: { num: string; titre: string; texte: string }[];
  citation?: string;
  citationAuteur?: string;
  ctaSubtitle?: string;
  ctaTitle?: string;
  ctaButton1Label?: string;
  ctaButton1Href?: string;
  ctaButton2Label?: string;
  ctaButton2Href?: string;
}

// ── Page « Qui suis-je »
export interface QuiSuisJePageData {
  seoTitle?: string;
  seoDescription?: string;
  introEyebrow?: string;
  introName?: string;
  introRole?: string;
  introBio?: string;
  introBadge?: string;
  introPhoto?: { asset?: { url?: string } };
  valeursTitle?: string;
  valeurs?: { titre: string; texte: string; icon: IconKey }[];
  comparisonTitle?: string;
  comparisonDietTitle?: string;
  comparisonDietText?: string;
  comparisonNutriTitle?: string;
  comparisonNutriText?: string;
  formationsTitle?: string;
  formations?: string[];
  engagementsTitle?: string;
  engagements?: { titre: string; detail: string; icon: IconKey }[];
  engagementsCtaLabel?: string;
  engagementsCtaHref?: string;
}

// ── Page « Prévention »
export interface PreventionPageData {
  seoTitle?: string;
  seoDescription?: string;
  heroEyebrow?: string;
  heroTitle?: string;
  heroBody?: string;
  heroCtaLabel?: string;
  heroCtaHref?: string;
  publicsTitle?: string;
  publics?: { label: string; desc: string; services: string[]; icon: IconKey; color: 'vert' | 'neutre' }[];
  pourquoiEyebrow?: string;
  pourquoiTitle?: string;
  pourquoiBody?: string;
  pourquoiCtaLabel?: string;
  pourquoiCtaHref?: string;
  pourquoiAvantages?: string[];
  ctaSubtitle?: string;
  ctaTitle?: string;
  ctaButton1Label?: string;
  ctaButton1Href?: string;
  ctaButton2Label?: string;
  ctaButton2Href?: string;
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

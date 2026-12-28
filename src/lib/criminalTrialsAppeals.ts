import data from "./schemas/criminal-trials-appeals.json";
import type { ContentBlock, InlineSegment } from "@/components/services/ContentBlocks";
import type { SubServicePageData } from "@/components/services/SubServicePage";

/**
 * The ten English "Criminal trials and appeals" pages, pairs of the Romanian
 * court defence pages (aparareInstanta.ts). Their text comes only from
 * content/criminal-trials-appeals/source.md through
 * scripts/build-criminal-trials-appeals.mjs.
 */
export interface CtaPage {
  path: string;
  roPath: string;
  /** Menu, breadcrumb, card and Service name. */
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: InlineSegment[][];
  sections: {
    h2: string;
    blocks: ContentBlock[];
    subsections: { h3: string; blocks: ContentBlock[] }[];
  }[];
  faq: { q: string; a: InlineSegment[] }[];
  contact: InlineSegment[];
  resources: { label: string; href: string }[];
  related: { label: string; to: string }[];
}

export const ctaPages = data.pages as unknown as CtaPage[];
export const ctaPillar = ctaPages[0];
export const ctaCard = data.card;

export const CTA_PROFILE_PATH = "/en/about";
export const CTA_HERO_NOTE = "I handle your case personally";
export const CTA_CALL_LABEL = "Call now - +40 745 506 443";
export const CTA_WHATSAPP_LABEL = "Message me on WhatsApp";
export const CTA_EMAIL_LABEL = "Contact me by email";
export const CTA_FAQ_TITLE = "Frequently asked questions";
export const CTA_CONTACT_TITLE = "Contact - free initial assessment";
export const CTA_CONTACT_NOTE =
  "The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.";
export const CTA_RESOURCES_TITLE = "Legal sources";
export const CTA_RESOURCES_NOTE =
  "This page provides general information. The applicable procedure and deadlines depend on the documents in your case.";
/** The section of the pillar whose situations are shown as grouped cards, like its Romanian pair. */
export const CTA_GROUPED_SECTION = ctaPillar.sections[0].h2;

/** Data for one of the nine pages under the pillar, in the shared sub-service template. */
export function ctaSubService(path: string): SubServicePageData {
  const page = ctaPages.find((item) => item.path === path);
  if (!page || page === ctaPillar) throw new Error(`Unknown criminal trials and appeals page: ${path}`);
  return {
    lang: "en",
    path: page.path,
    altPath: page.roPath,
    roPath: page.roPath,
    title: page.title,
    h1: page.h1,
    description: page.description,
    keywords: null,
    breadcrumbLabel: page.label,
    serviceName: page.label,
    urgency: page.intro,
    bio: [],
    heroNote: CTA_HERO_NOTE,
    heroReviews: false,
    bioProfileTo: CTA_PROFILE_PATH,
    sections: page.sections.map((section) => ({
      h2: section.h2,
      blocks: section.blocks,
      subsections: section.subsections.length > 0 ? section.subsections : undefined,
    })),
    faq: page.faq,
    faqTitle: CTA_FAQ_TITLE,
    faqAccordion: true,
    resourcesTitle: CTA_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: CTA_RESOURCES_NOTE,
    contactTitle: CTA_CONTACT_TITLE,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: CTA_CONTACT_NOTE,
    contactCallLabel: CTA_CALL_LABEL,
    contactWhatsApp: true,
    contactWhatsAppLabel: CTA_WHATSAPP_LABEL,
    contactEmailLabel: CTA_EMAIL_LABEL,
    parent: { to: ctaPillar.path, label: ctaPillar.label, breadcrumbLabel: ctaPillar.label },
    // "Related services" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

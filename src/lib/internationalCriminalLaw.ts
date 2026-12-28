import data from "./schemas/international-criminal-law.json";
import type { ContentBlock, InlineSegment } from "@/components/services/ContentBlocks";
import type { SubServicePageData } from "@/components/services/SubServicePage";

/**
 * The seven English international criminal law pages, pairs of the Romanian
 * ones. Their text comes only from content/international-criminal-law/source.md
 * through scripts/build-international-criminal-law.mjs.
 */
export interface IclPage {
  path: string;
  roPath: string;
  /** Menu, breadcrumb and card label. */
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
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

export const iclPages = data.pages as unknown as IclPage[];
export const iclPillar = iclPages[0];

export const ICL_HERO_NOTE = "I handle your case personally";
export const ICL_CALL_LABEL = "Call now - +40 745 506 443";
export const ICL_WHATSAPP_LABEL = "Message me on WhatsApp";
export const ICL_EMAIL_LABEL = "Contact me by email";
export const ICL_FAQ_TITLE = "Frequently asked questions";
export const ICL_CONTACT_TITLE = "Contact - free initial assessment";
export const ICL_CONTACT_NOTE =
  "The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.";
export const ICL_RESOURCES_TITLE = "Official resources";
export const ICL_RESOURCES_NOTE =
  "This page provides general information. The applicable procedure and deadlines depend on the documents in your case.";
/** First sections shown on the beige background, like their Romanian pairs. */
export const ICL_BEIGE_SECTIONS = ["Which procedure applies to you?", "What happened at the border?"];

/** Data for one of the six pages under the pillar, in the shared sub-service template. */
export function iclSubService(path: string): SubServicePageData {
  const page = iclPages.find((item) => item.path === path);
  if (!page || page === iclPillar) throw new Error(`Unknown international criminal law page: ${path}`);
  const related = page.related.map((link) => link.to);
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
    heroNote: ICL_HERO_NOTE,
    heroReviews: false,
    sections: page.sections.map((section) => ({
      h2: section.h2,
      blocks: section.blocks,
      subsections: section.subsections.length > 0 ? section.subsections : undefined,
      cardClassName: page.path === "/en/services/interpol-red-notice" && ICL_BEIGE_SECTIONS.includes(section.h2) ? "bg-[#faf0e6]" : undefined,
    })),
    faq: page.faq,
    faqTitle: ICL_FAQ_TITLE,
    resourcesTitle: ICL_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: ICL_RESOURCES_NOTE,
    contactTitle: ICL_CONTACT_TITLE,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: ICL_CONTACT_NOTE,
    contactCallLabel: ICL_CALL_LABEL,
    contactWhatsApp: true,
    contactWhatsAppLabel: ICL_WHATSAPP_LABEL,
    contactEmailLabel: ICL_EMAIL_LABEL,
    parent: { to: iclPillar.path, label: iclPillar.label, breadcrumbLabel: iclPillar.label },
    // "Related services" shows exactly the links listed in the document.
    relatedExclude: iclPages.map((other) => other.path).filter((other) => !related.includes(other)),
  };
}

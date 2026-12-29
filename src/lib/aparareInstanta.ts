import data from "./schemas/aparare-instanta.json";
import type { ContentBlock, InlineSegment } from "@/components/services/ContentBlocks";
import type { SubServicePageData } from "@/components/services/SubServicePage";
import { roToEn } from "./routeMap";

/**
 * The ten Romanian "Apărare în instanță și căi de atac" pages (English pairs: criminalTrialsAppeals.ts).
 * Their text comes only from content/aparare-instanta/sursa.md through
 * scripts/build-aparare-instanta.mjs.
 */
export interface AiPage {
  path: string;
  slug: string;
  breadcrumb: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  sections: {
    h2: string;
    blocks: ContentBlock[];
    subsections: { h3: string; blocks: ContentBlock[] }[];
  }[];
  faq: { q: string; a: InlineSegment[]; more?: InlineSegment[][] }[];
  contactTitle: string;
  contact: InlineSegment[];
  resources: { label: string; href: string }[];
  related: { label: string; to: string }[];
}

export const aiPages = data.pages as unknown as AiPage[];
export const aiPillar = aiPages[0];

export const AI_PROFILE_PATH = "/despre-mine";
export const AI_WHATSAPP_LABEL = "Scrie-mi pe WhatsApp";
export const AI_CONTACT_NOTE = "Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale.";
export const AI_RESOURCES_TITLE = "Temeiuri legale și surse";
export const AI_RESOURCES_NOTE =
  "Informațiile sunt generale. Pentru calculul unui termen trebuie verificate actul primit, modul de comunicare și regulile aplicabile dosarului tău.";
/** The section of the pillar whose situations are shown as grouped cards. */
export const AI_GROUPED_SECTION = aiPillar.sections[0].h2;

/** Data for one of the nine pages under the pillar, in the shared sub-service template. */
export function aiSubService(path: string): SubServicePageData {
  const page = aiPages.find((item) => item.path === path);
  if (!page || page === aiPillar) throw new Error(`Unknown court defence page: ${path}`);
  return {
    lang: "ro",
    path: page.path,
    altPath: roToEn[page.path],
    roPath: page.path,
    title: page.title,
    h1: page.h1,
    description: page.description,
    keywords: null,
    breadcrumbLabel: page.breadcrumb,
    serviceName: page.breadcrumb,
    urgency: page.intro,
    bio: [],
    heroReviews: false,
    bioProfileTo: AI_PROFILE_PATH,
    sections: page.sections.map((section) => ({
      h2: section.h2,
      blocks: section.blocks,
      subsections: section.subsections.length > 0 ? section.subsections : undefined,
    })),
    faq: page.faq,
    resourcesTitle: AI_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: AI_RESOURCES_NOTE,
    contactTitle: page.contactTitle,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: AI_CONTACT_NOTE,
    contactWhatsApp: true,
    contactWhatsAppLabel: AI_WHATSAPP_LABEL,
    parent: { to: aiPillar.path, label: aiPillar.breadcrumb, breadcrumbLabel: aiPillar.breadcrumb },
    // "Servicii conexe" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

import data from "./schemas/drept-penal-international.json";
import type { ContentBlock, InlineSegment } from "@/components/services/ContentBlocks";
import type { SubServicePageData } from "@/components/services/SubServicePage";

/**
 * The seven Romanian-only international criminal law pages. Their text comes
 * only from content/drept-penal-international/sursa.md through
 * scripts/build-drept-penal-international.mjs.
 */
export interface DpiPage {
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
    whatsapp?: boolean;
  }[];
  faq: { q: string; a: InlineSegment[] }[];
  contact: InlineSegment[];
  resources: { label: string; href: string }[];
}

export const dpiPages = data.pages as unknown as DpiPage[];
export const dpiPillar = dpiPages[0];

export const DPI_WHATSAPP_LABEL = "Scrie-mi pe WhatsApp";
export const DPI_CONTACT_NOTE = "Prima discuție este gratuită și confidențială.";
export const DPI_RESOURCES_TITLE = "Resurse oficiale";
export const DPI_RESOURCES_NOTE =
  "Informațiile sunt generale. Procedura și termenele depind de actele dosarului, de statele implicate și de legea aplicabilă. Dacă ai fost reținut sau ai primit o hotărâre, verifică imediat termenul indicat în act.";

/** Data for one of the six pages under the pillar, in the shared sub-service template. */
export function dpiSubService(path: string): SubServicePageData {
  const page = dpiPages.find((item) => item.path === path);
  if (!page || page === dpiPillar) throw new Error(`Unknown international criminal law page: ${path}`);
  return {
    lang: "ro",
    path: page.path,
    roPath: page.path,
    title: page.title,
    h1: page.h1,
    description: page.description,
    breadcrumbLabel: page.breadcrumb,
    serviceName: page.breadcrumb,
    urgency: page.intro,
    bio: [],
    sections: page.sections.map((section) => ({
      h2: section.h2,
      blocks: section.blocks,
      subsections: section.subsections.length > 0 ? section.subsections : undefined,
      ctaWhatsApp: section.whatsapp,
      ctaWhatsAppLabel: section.whatsapp ? DPI_WHATSAPP_LABEL : undefined,
    })),
    faq: page.faq,
    resourcesTitle: DPI_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: DPI_RESOURCES_NOTE,
    contactText: page.contact,
    contactNote: DPI_CONTACT_NOTE,
    contactWhatsApp: true,
    contactWhatsAppLabel: DPI_WHATSAPP_LABEL,
    parent: { to: dpiPillar.path, label: dpiPillar.breadcrumb, breadcrumbLabel: dpiPillar.breadcrumb },
  };
}

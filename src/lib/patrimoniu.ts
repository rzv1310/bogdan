import type { ReactNode } from "react";
import data from "./schemas/patrimoniu.json";
import type { SubServicePageData } from "@/components/services/SubServicePage";
import { AI_CONTACT_NOTE, AI_PROFILE_PATH, AI_RESOURCES_TITLE, AI_WHATSAPP_LABEL } from "./aparareInstanta";
import { roToEn } from "./routeMap";
import type { EpPage } from "./executarePedepse";
import type { LawyerBioText } from "@/components/services/LawyerBioBlock";

/**
 * The ten "Infracțiuni contra patrimoniului" pages. Their text comes only from
 * content/patrimoniu/sursa.md through scripts/build-patrimoniu.mjs.
 */
export const patPages = data.pages as unknown as EpPage[];
export const patPillar = patPages[0];
/** Same profile as on the sentence enforcement pages. */
export const PAT_BIO: LawyerBioText = { suffix: " - drept penal, București", line: "Avocat în Baroul București din 2007" };
export const PAT_RESOURCES_NOTE =
  "Informațiile sunt generale. Încadrarea juridică, termenele și limitele de pedeapsă depind de fapte, de actele dosarului și de legea aplicabilă.";
/** The section of the pillar whose situations are shown as grouped cards. */
export const PAT_GROUPED_SECTION = patPillar.sections[0].h2;

/** Data for one of the nine pages under the pillar; `widgets` are the interactive blocks its text mounts. */
export function patSubService(path: string, widgets?: Record<string, ReactNode>): SubServicePageData {
  const page = patPages.find((item) => item.path === path);
  if (!page || page === patPillar) throw new Error(`Unknown property offence page: ${path}`);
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
    bioText: PAT_BIO,
    widgets,
    sections: page.sections.map(({ h2, blocks, subsections }) => ({ h2, blocks, subsections: subsections.length > 0 ? subsections : undefined })),
    faq: page.faq,
    resourcesTitle: AI_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: PAT_RESOURCES_NOTE,
    contactTitle: page.contactTitle,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: AI_CONTACT_NOTE,
    contactWhatsApp: true,
    contactWhatsAppLabel: AI_WHATSAPP_LABEL,
    parent: { to: patPillar.path, label: patPillar.breadcrumb, breadcrumbLabel: patPillar.breadcrumb },
    // "Servicii conexe" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

import type { ReactNode } from "react";
import data from "./schemas/consultanta.json";
import type { SubServicePageData } from "@/components/services/SubServicePage";
import { AI_CONTACT_NOTE, AI_PROFILE_PATH, AI_RESOURCES_TITLE, AI_WHATSAPP_LABEL } from "./aparareInstanta";
import { roToEn } from "./routeMap";
import type { EpPage } from "./executarePedepse";
import type { LawyerBioText } from "@/components/services/LawyerBioBlock";

/**
 * The ten "Consultanță și asistență juridică penală" pages. Their text comes only from
 * content/consultanta/sursa.md through scripts/build-consultanta.mjs.
 */
export const conPages = data.pages as unknown as EpPage[];
export const conPillar = conPages[0];
/** Same profile as on the sentence enforcement pages. */
export const CON_BIO: LawyerBioText = { suffix: " - drept penal, București", line: "Avocat în Baroul București din 2007" };
export const CON_RESOURCES_NOTE =
  "Informațiile sunt generale. Încadrarea juridică, termenele și limitele de pedeapsă depind de fapte, de actele dosarului și de legea aplicabilă.";
/** The section of the pillar whose situations are shown as grouped cards. */
export const CON_GROUPED_SECTION = conPillar.sections[0].h2;

/** Data for one of the nine pages under the pillar; `widgets` are the interactive blocks its text mounts. */
export function conSubService(path: string, widgets?: Record<string, ReactNode>): SubServicePageData {
  const page = conPages.find((item) => item.path === path);
  if (!page || page === conPillar) throw new Error(`Unknown consultation page: ${path}`);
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
    bioText: CON_BIO,
    widgets,
    sections: page.sections.map(({ h2, blocks, subsections }) => ({ h2, blocks, subsections: subsections.length > 0 ? subsections : undefined })),
    faq: page.faq,
    resourcesTitle: AI_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: CON_RESOURCES_NOTE,
    contactTitle: page.contactTitle,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: AI_CONTACT_NOTE,
    contactWhatsApp: true,
    contactWhatsAppLabel: AI_WHATSAPP_LABEL,
    parent: { to: conPillar.path, label: conPillar.breadcrumb, breadcrumbLabel: conPillar.breadcrumb },
    // "Servicii conexe" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

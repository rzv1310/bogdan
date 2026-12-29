import type { ReactNode } from "react";
import data from "./schemas/executare-pedepse.json";
import type { InlineSegment } from "@/components/services/ContentBlocks";
import type { LawyerBioText } from "@/components/services/LawyerBioBlock";
import type { SubServicePageData } from "@/components/services/SubServicePage";
import { AI_CONTACT_NOTE, AI_PROFILE_PATH, AI_RESOURCES_NOTE, AI_RESOURCES_TITLE, AI_WHATSAPP_LABEL, type AiPage } from "./aparareInstanta";
import { roToEn } from "./routeMap";

/**
 * The ten Romanian "Executarea pedepselor și reabilitare" pages. Their text comes only from
 * content/executare-pedepse/sursa.md through scripts/build-executare-pedepse.mjs.
 */
export type EpPage = Omit<AiPage, "intro"> & { intro: (string | InlineSegment[])[] };

export const epPages = data.pages as unknown as EpPage[];
export const epPillar = epPages[0];
export const EP_BIO: LawyerBioText = { suffix: " - drept penal, București", line: "Avocat în Baroul București din 2007" };
/** The section of the pillar whose situations are shown as grouped cards. */
export const EP_GROUPED_SECTION = epPillar.sections[0].h2;

const hasWidget = (section: EpPage["sections"][number], prefix: string) =>
  section.blocks.some((block) => block.type === "widget" && block.name.startsWith(prefix));

/** Extra in-page targets used by the calculators and by the online form. */
const EXTRA_IDS: Record<string, string> = {
  "În cât timp se prescrie executarea?": "termene-generale",
  "Reabilitarea de drept": "reabilitare-de-drept",
};

/** Data for one of the nine pages under the pillar; `widgets` are the interactive blocks its text mounts. */
export function epSubService(path: string, widgets: Record<string, ReactNode> = {}): SubServicePageData {
  const page = epPages.find((item) => item.path === path);
  if (!page || page === epPillar) throw new Error(`Unknown sentence enforcement page: ${path}`);
  const calculator = page.sections.some((section) => hasWidget(section, "CALC"));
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
    bioText: EP_BIO,
    jumpLinks: calculator
      ? [
          { label: "Calculează", to: "#calculator" },
          { label: "Descarcă modelul", to: "#model-cerere" },
          ...(page.sections.some((section) => hasWidget(section, "GEN")) ? [{ label: "Completează online", to: "#completeaza-online" }] : []),
        ]
      : undefined,
    widgets,
    sections: page.sections.map((section) => ({
      h2: section.h2,
      id: hasWidget(section, "CALC") ? "calculator" : hasWidget(section, "MODEL") ? "model-cerere" : EXTRA_IDS[section.h2],
      blocks: section.blocks,
      subsections: section.subsections.length > 0 ? section.subsections.map((sub) => ({ ...sub, id: EXTRA_IDS[sub.h3] })) : undefined,
    })),
    faq: page.faq,
    resourcesTitle: AI_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: AI_RESOURCES_NOTE,
    contactId: "contact",
    contactTitle: page.contactTitle,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: AI_CONTACT_NOTE,
    contactWhatsApp: true,
    contactWhatsAppLabel: AI_WHATSAPP_LABEL,
    parent: { to: epPillar.path, label: epPillar.breadcrumb, breadcrumbLabel: epPillar.breadcrumb },
    // "Servicii conexe" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

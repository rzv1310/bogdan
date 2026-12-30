import type { ReactNode } from "react";
import data from "./schemas/property-crimes.json";
import FormDownloads from "@/components/executare/FormDownloads";
import type { SubServicePageData } from "@/components/services/SubServicePage";
import {
  SE_BIO,
  SE_CALL_LABEL,
  SE_CONTACT_NOTE,
  SE_CONTACT_PAGE,
  SE_FAQ_TITLE,
  SE_HERO_NOTE,
  SE_PROFILE_PATH,
  SE_RESOURCES_NOTE,
  SE_RESOURCES_TITLE,
  SE_WHATSAPP_LABEL,
  type SePage,
} from "./sentenceEnforcement";

/**
 * The ten English "Property crimes" pages, pairs of the Romanian ones (patrimoniu.ts). Their text comes
 * only from content/property-crimes/source.md through scripts/build-property-crimes.mjs.
 */
export const pcPages = data.pages as unknown as SePage[];
export const pcPillar = pcPages[0];
/** The section of the pillar whose situations are shown as grouped cards, like its Romanian pair. */
export const PC_GROUPED_SECTION = pcPillar.sections[0].h2;

/** Headings the shortcuts under the profile lead to, by the block their section holds. */
const TARGETS: Record<string, { id: string; label: string }> = {
  CALC: { id: "calculator", label: "Check the sentencing range" },
  GUIDE: { id: "theft-guide", label: "Theft or aggravated theft?" },
  FORM: { id: "complaint-form", label: "Download a complaint form" },
};

/** Data for one of the nine pages under the pillar; `widgets` are the interactive blocks its text mounts. */
export function pcSubService(path: string, widgets: Record<string, ReactNode> = {}): SubServicePageData {
  const page = pcPages.find((item) => item.path === path);
  if (!page || page === pcPillar) throw new Error(`Unknown property crime page: ${path}`);
  const targetOf = (section: SePage["sections"][number]) => {
    const widget = section.blocks.find((block) => block.type === "widget");
    return widget?.type === "widget" ? TARGETS[widget.name] : undefined;
  };
  const targets = page.sections.flatMap((section) => targetOf(section) ?? []);
  const formTitle = page.sections.find((section) => targetOf(section) === TARGETS.FORM)?.h2;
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
    heroNote: SE_HERO_NOTE,
    heroReviews: false,
    bioProfileTo: SE_PROFILE_PATH,
    bioText: SE_BIO,
    jumpLinks: targets.length > 0 ? targets.map(({ id, label }) => ({ label, to: `#${id}` })) : undefined,
    widgets: page.form ? { ...widgets, FORM: <FormDownloads name={formTitle!} form={page.form} /> } : widgets,
    sections: page.sections.map((section) => ({
      h2: section.h2,
      headingId: targetOf(section)?.id,
      blocks: section.blocks,
      subsections: section.subsections.length > 0 ? section.subsections : undefined,
    })),
    faq: page.faq,
    faqTitle: SE_FAQ_TITLE,
    faqAccordion: true,
    resourcesTitle: SE_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: SE_RESOURCES_NOTE,
    contactTitle: page.contactTitle,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: SE_CONTACT_NOTE,
    contactCallLabel: SE_CALL_LABEL,
    contactWhatsApp: true,
    contactWhatsAppLabel: SE_WHATSAPP_LABEL,
    contactPage: SE_CONTACT_PAGE,
    parent: { to: pcPillar.path, label: pcPillar.label, breadcrumbLabel: pcPillar.label },
    // "Related services" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

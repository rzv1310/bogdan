import type { ReactNode } from "react";
import data from "./schemas/consultations.json";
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

/** A page of the document; `forms` are its pairs of downloads, each mounted under its own heading. */
type ConEnPage = SePage & { forms?: { name: string; docx: string; pdf: string }[] };

/**
 * The ten English "Criminal law consultations and legal assistance" pages, pairs of the Romanian ones
 * (consultanta.ts). Their text comes only from content/consultations/source.md through
 * scripts/build-consultations.mjs.
 */
export const conEnPages = data.pages as unknown as ConEnPage[];
export const conEnPillar = conEnPages[0];
/** The section of the pillar whose situations are shown as grouped cards, like its Romanian pair. */
export const CON_EN_GROUPED_SECTION = conEnPillar.sections[0].h2;

const blockNames = (section: SePage["sections"][number]) =>
  [section, ...section.subsections].flatMap(({ blocks }) => blocks.flatMap((block) => (block.type === "widget" ? [block.name] : [])));

/** Heading a shortcut under the profile leads to, by the blocks its section holds. */
function targetOf(section: SePage["sections"][number]) {
  const names = blockNames(section);
  if (names.includes("OPINION") || names.includes("INTERVIEW")) return { id: "checklist", label: "Start the checklist" };
  if (names.includes("ACCESS")) return { id: "prepare-request", label: "Prepare a request" };
  if (names.includes("FORM1")) return { id: "forms", label: "Download forms" };
}

/** Data for one of the nine pages under the pillar; `widgets` are the interactive blocks its text mounts. */
export function conEnSubService(path: string, widgets: Record<string, ReactNode> = {}): SubServicePageData {
  const page = conEnPages.find((item) => item.path === path);
  if (!page || page === conEnPillar) throw new Error(`Unknown consultation page: ${path}`);
  const targets = page.sections.flatMap((section) => targetOf(section) ?? []);
  // With no form to prepare online, the shortcut names what the forms are.
  if (targets.length === 1 && targets[0].id === "forms") targets[0] = { ...targets[0], label: "View request forms" };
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
    widgets: {
      ...widgets,
      ...Object.fromEntries((page.forms ?? []).map((form, index) => [`FORM${index + 1}`, <FormDownloads key={form.docx} name={form.name} form={form} />])),
    },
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
    parent: { to: conEnPillar.path, label: conEnPillar.label, breadcrumbLabel: conEnPillar.label },
    // "Related services" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

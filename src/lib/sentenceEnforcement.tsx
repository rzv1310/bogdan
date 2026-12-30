import type { ReactNode } from "react";
import data from "./schemas/sentence-enforcement.json";
import FormDownloads from "@/components/executare/FormDownloads";
import type { ContentBlock, InlineSegment } from "@/components/services/ContentBlocks";
import type { LawyerBioText } from "@/components/services/LawyerBioBlock";
import type { SubServicePageData } from "@/components/services/SubServicePage";
import {
  CTA_CALL_LABEL,
  CTA_CONTACT_NOTE,
  CTA_FAQ_TITLE,
  CTA_HERO_NOTE,
  CTA_PROFILE_PATH,
  CTA_RESOURCES_TITLE,
  CTA_WHATSAPP_LABEL,
} from "./criminalTrialsAppeals";

/**
 * The ten English "Sentence enforcement and rehabilitation" pages, pairs of the Romanian ones
 * (executarePedepse.tsx). Their text comes only from content/sentence-enforcement/source.md
 * through scripts/build-sentence-enforcement.mjs.
 */
export interface SePage {
  path: string;
  roPath: string;
  /** Menu, breadcrumb, card and Service name. */
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: InlineSegment[][];
  sections: { h2: string; blocks: ContentBlock[]; subsections: { h3: string; blocks: ContentBlock[] }[] }[];
  faq: { q: string; a: InlineSegment[] }[];
  contactTitle: string;
  contact: InlineSegment[];
  resources: { label: string; href: string }[];
  related: { label: string; to: string }[];
  /** Addresses of the sample application and of its Romanian version. */
  form?: { docx: string; pdf: string; ro?: string };
}

export const sePages = data.pages as unknown as SePage[];
export const sePillar = sePages[0];

export const SE_BIO: LawyerBioText = { suffix: "", line: "Member of the Bucharest Bar since 2007" };
export const SE_CONTACT_PAGE = { label: "Contact", to: "/en/contact" };
export const SE_RESOURCES_NOTE =
  "This page provides general information about Romanian law. The applicable procedure and deadlines depend on your documents.";
/** The section of the pillar whose situations are shown as grouped cards, like its Romanian pair. */
export const SE_GROUPED_SECTION = sePillar.sections[0].h2;
/** Shared contact labels, the same as on the "Criminal trials and appeals" pages. */
export {
  CTA_CALL_LABEL as SE_CALL_LABEL,
  CTA_CONTACT_NOTE as SE_CONTACT_NOTE,
  CTA_FAQ_TITLE as SE_FAQ_TITLE,
  CTA_HERO_NOTE as SE_HERO_NOTE,
  CTA_PROFILE_PATH as SE_PROFILE_PATH,
  CTA_RESOURCES_TITLE as SE_RESOURCES_TITLE,
  CTA_WHATSAPP_LABEL as SE_WHATSAPP_LABEL,
};

/** Headings the calculators and the online form send the reader to. */
const EXTRA_IDS: Record<string, string> = {
  "When does rehabilitation take effect automatically?": "automatic-rehabilitation",
  "Which time limit applies?": "general-periods",
};

/** Data for one of the nine pages under the pillar; `widgets` are the interactive blocks its text mounts. */
export function seSubService(path: string, widgets: Record<string, ReactNode> = {}): SubServicePageData {
  const page = sePages.find((item) => item.path === path);
  if (!page || page === sePillar) throw new Error(`Unknown sentence enforcement page: ${path}`);
  const has = (section: SePage["sections"][number], prefix: string) =>
    section.blocks.some((block) => block.type === "widget" && block.name.startsWith(prefix));
  const uses = (prefix: string) => page.sections.some((section) => has(section, prefix));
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
    bioText: SE_BIO,
    jumpLinks: uses("CALC")
      ? [
          { label: "Calculate", to: "#calculator" },
          { label: "Download the form", to: "#application-form" },
          ...(uses("GEN") ? [{ label: "Prepare a draft", to: "#prepare-online" }] : []),
        ]
      : undefined,
    widgets: page.form ? { ...widgets, FORM: <FormDownloads name={page.label} form={page.form} /> } : widgets,
    sections: page.sections.map((section) => ({
      h2: section.h2,
      headingId: has(section, "CALC")
        ? "calculator"
        : has(section, "FORM")
          ? "application-form"
          : has(section, "GEN")
            ? "prepare-online"
            : EXTRA_IDS[section.h2],
      blocks: section.blocks,
      subsections: section.subsections.length > 0 ? section.subsections : undefined,
    })),
    faq: page.faq,
    faqTitle: CTA_FAQ_TITLE,
    faqAccordion: true,
    resourcesTitle: CTA_RESOURCES_TITLE,
    resources: page.resources.map((resource) => ({ text: "", href: resource.href, linkLabel: resource.label })),
    resourcesNote: SE_RESOURCES_NOTE,
    contactId: "contact",
    contactTitle: page.contactTitle,
    contactTitleLevel: "h2",
    contactText: page.contact,
    contactNote: CTA_CONTACT_NOTE,
    contactCallLabel: CTA_CALL_LABEL,
    contactWhatsApp: true,
    contactWhatsAppLabel: CTA_WHATSAPP_LABEL,
    contactPage: SE_CONTACT_PAGE,
    parent: { to: sePillar.path, label: sePillar.label, breadcrumbLabel: sePillar.label },
    // "Related services" is the exact list of the document (relatedServices.ts), with nothing filtered out.
    relatedExclude: [],
  };
}

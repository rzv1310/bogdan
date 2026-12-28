import { readFileSync } from "node:fs";
import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { buildPages, restoreArticleNumbers, SOURCE } from "../../scripts/build-criminal-trials-appeals.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/criminal-trials-appeals.json";
import {
  ctaCard,
  ctaPages,
  ctaPillar,
  ctaSubService,
  CTA_CALL_LABEL,
  CTA_CONTACT_NOTE,
  CTA_CONTACT_TITLE,
  CTA_EMAIL_LABEL,
  CTA_HERO_NOTE,
  CTA_RESOURCES_NOTE,
  CTA_WHATSAPP_LABEL,
} from "./criminalTrialsAppeals";
import { aiPages } from "./aparareInstanta";
import { englishGraph } from "./schema-en";
import { enServiceGroups } from "./serviceGroups";
import { servicesEn } from "./services";
import SubServicePage from "@/components/services/SubServicePage";
import CriminalCourtDefenseEn from "@/pages/en/services/criminal-court-defense";
import CriminalInvestigationEn from "@/pages/en/services/criminal-investigation";
import VictimRepresentationEn from "@/pages/en/services/victim-representation-in-criminal-cases";
import { drunkDrivingEn, homeSearchEn, policeProsecutorQuestioningEn, preTrialDetentionEn } from "./subServices/en";
import { iclSubService } from "./internationalCriminalLaw";

const PAIRS: [string, string, string][] = [
  ["/servicii/aparare-instanta-penala", "/en/services/criminal-court-defense", "Criminal trials and appeals"],
  ["/servicii/camera-preliminara", "/en/services/preliminary-chamber", "Preliminary chamber"],
  ["/servicii/judecata-prima-instanta", "/en/services/criminal-trial", "Trial at first instance"],
  ["/servicii/apel-penal", "/en/services/criminal-appeal", "Criminal appeal"],
  ["/servicii/acord-recunoastere-vinovatie", "/en/services/plea-agreement", "Plea agreement"],
  ["/servicii/procedura-simplificata", "/en/services/simplified-criminal-procedure", "Simplified trial procedure"],
  ["/servicii/recurs-in-casatie", "/en/services/appeal-in-cassation", "Appeal in cassation"],
  ["/servicii/contestatie-in-anulare", "/en/services/challenge-for-annulment", "Challenge for annulment"],
  ["/servicii/revizuire-penala", "/en/services/revision-criminal-judgment", "Revision of a criminal judgment"],
  ["/servicii/redeschiderea-procesului-penal", "/en/services/trial-in-absentia", "Reopening a trial in absentia"],
];
const PATHS = PAIRS.map(([, en]) => en);

const verbatim = readFileSync(SOURCE, "utf8");
// Four article citations carry a page address where a paragraph number stood; the public text has the number.
const source = restoreArticleNumbers(verbatim);
const norm = (text: string) => text.replace(/\s+/g, " ").trim();
const plain = (line: string) =>
  norm(
    line
      .replace(/^#{1,3} /, "")
      .replace(/^(- |\d+\. )/, "")
      .replace(/\*/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  );

/** The public block of one page: every non-empty line between its START and END markers. */
function documentBlock(index: number): string[] {
  const id = String(index).padStart(2, "0");
  const block = source.split(`<!-- START EN ${id} -->`)[1].split(`<!-- END EN ${id} -->`)[0];
  return block.split("\n").map((line) => line.trim()).filter(Boolean);
}

function renderPage(path: string) {
  const element = path === ctaPillar.path ? <CriminalCourtDefenseEn /> : <SubServicePage data={ctaSubService(path)} />;
  return render(<MemoryRouter initialEntries={[path]}>{element}</MemoryRouter>).container;
}

/** Internal links of the page content, breadcrumb excluded. */
const contentLinks = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')].filter((a) => !a.closest("nav"));
const relatedCard = (container: HTMLElement) =>
  [...container.querySelectorAll("h2")].find((h2) => h2.textContent === "Related services")?.parentElement?.parentElement ?? null;

describe("English criminal trials and appeals pages", () => {
  it("generated data equals the approved document", () => {
    expect(generated).toEqual(buildPages());
    expect(ctaPages.map((page) => [page.roPath, page.path, page.label])).toEqual(PAIRS);
    expect(ctaPages.reduce((total, page) => total + page.faq.length, 0)).toBe(30);
  });

  it("article citations show paragraph numbers, never a page address", () => {
    expect(verbatim.match(/(?<!\])\(\/en\/services\/[\w-]+\)/g)).toHaveLength(5);
    for (const citation of ["Article 406(1),", "Article 438(1)(8) covers", "Article 453(1)(f),", "Article 466(3) sets"]) {
      expect(source.split(citation)).toHaveLength(2);
    }
    expect(JSON.stringify(generated)).not.toMatch(/\(\/en\//);
  });

  it("every page is published and paired with its Romanian page, both ways", () => {
    expect(aiPages.map((page) => page.path)).toEqual(PAIRS.map(([ro]) => ro));
    for (const [ro, en] of PAIRS) {
      expect(ROUTES).toContain(en);
      expect((RO_TO_EN as Record<string, string>)[ro]).toBe(en);
    }
  });

  it.each(PATHS)("%s shows the full document text, once, without internal markers", (path) => {
    const index = PATHS.indexOf(path);
    const container = renderPage(path);
    const text = norm(container.textContent ?? "");
    for (const line of documentBlock(index)) expect(text).toContain(plain(line));
    expect(text).not.toMatch(/Configurare|START EN|END EN|Title tag|Meta description|\*|\]\(|\(\//);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    const h2 = [...container.querySelectorAll("h2")].map((heading) => norm(heading.textContent ?? ""));
    const documentH2 = documentBlock(index).filter((line) => line.startsWith("## ")).map(plain);
    // The profile block heading comes first; the document headings follow in order.
    expect(h2.filter((heading) => heading !== "Lawyer Bogdan Lamatic")).toEqual(documentH2);
    for (const once of [CTA_HERO_NOTE, CTA_CONTACT_NOTE, CTA_RESOURCES_NOTE, CTA_CONTACT_TITLE, "Frequently asked questions", "Legal sources"]) {
      expect(text.split(once)).toHaveLength(2);
    }
    expect(text).not.toMatch(/Google reviews|Official resources/);
    expect(text.split("Related services").length - 1).toBe(index === 0 ? 0 : 1);

    // Hero call button, then the three contact buttons.
    const tel = [...container.querySelectorAll('a[href="tel:+40745506443"]')].map((a) => norm(a.textContent ?? ""));
    expect(tel).toEqual(["☎ Call now - +40 745 506 443", CTA_CALL_LABEL]);
    const whatsapp = [...container.querySelectorAll('a[href^="https://wa.me"]')];
    expect(whatsapp.map((a) => [a.getAttribute("href"), norm(a.textContent ?? "")])).toEqual([["https://wa.me/40745506443", CTA_WHATSAPP_LABEL]]);
    const mail = [...container.querySelectorAll('a[href^="mailto:"]')];
    expect(mail.map((a) => [a.getAttribute("href"), norm(a.textContent ?? "")])).toEqual([["mailto:contact@avocatpenalbucuresti.ro", CTA_EMAIL_LABEL]]);

    // The profile block links to the English profile page.
    const profile = [...container.querySelectorAll("a")].find((a) => a.textContent === "Lawyer Bogdan Lamatic");
    expect(profile?.getAttribute("href")).toBe("/en/about");

    // Every Markdown link of the document is a real link with the same text and target.
    const anchors = [...container.querySelectorAll("a")].map((a) => `${norm(a.textContent ?? "")} -> ${a.getAttribute("href")}`);
    for (const line of documentBlock(index)) {
      for (const match of line.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) expect(anchors).toContain(`${match[1]} -> ${match[2]}`);
    }
    // Internal editorial links: same tab, no rel, no tracking, never the page itself or a slashed address.
    const links = contentLinks(container);
    for (const a of links) {
      expect(a.getAttribute("target")).toBeNull();
      expect(a.getAttribute("rel")).toBeNull();
      expect(a.getAttribute("href")).not.toMatch(/utm_|\?|\/$/);
      expect(a.getAttribute("href")).not.toBe(path);
    }
    expect(links.filter((a) => a.getAttribute("href") === "/en")).toHaveLength(1);
  });

  it.each(PATHS)("%s keeps its three answers in the markup while the accordion is closed", (path) => {
    const page = ctaPages[PATHS.indexOf(path)];
    const container = renderPage(path);
    const buttons = [...container.querySelectorAll<HTMLButtonElement>("h3 > button[aria-expanded]")];
    expect(buttons.map((button) => norm(button.textContent ?? ""))).toEqual(page.faq.map((item) => item.q));
    buttons.forEach((button, index) => {
      const panel = container.querySelector<HTMLElement>(`#${CSS.escape(button.getAttribute("aria-controls")!)}`)!;
      expect(button.getAttribute("aria-expanded")).toBe("false");
      expect(panel.hidden).toBe(true);
      expect(norm(panel.textContent ?? "")).toBe(page.faq[index].a.map((segment) => segment.text).join(""));
      fireEvent.click(button);
      expect(button.getAttribute("aria-expanded")).toBe("true");
      expect(panel.hidden).toBe(false);
    });
  });

  it("Related services lists exactly the links of the document, in its order", () => {
    PATHS.slice(1).forEach((path, offset) => {
      const lines = documentBlock(offset + 1);
      const expected = lines.slice(lines.indexOf("## Related services") + 1).map((line) => {
        const match = line.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
        return `${match[1]} -> ${match[2]}`;
      });
      const card = relatedCard(renderPage(path))!;
      expect([...card.querySelectorAll("a")].map((a) => `${norm(a.textContent ?? "")} -> ${a.getAttribute("href")}`)).toEqual(expected);
    });
    expect(relatedCard(renderPage(PATHS[0]))).toBeNull();
  });

  it("the ten pages link each other 90 times: 47 in the text, 43 in Related services", () => {
    let inText = 0;
    let inRelated = 0;
    for (const path of PATHS) {
      const container = renderPage(path);
      const related = relatedCard(container);
      const targets = contentLinks(container)
        .map((a) => ({ href: a.getAttribute("href")!, related: Boolean(related?.contains(a)) }))
        .filter((link) => PATHS.includes(link.href));
      // Each page links every other page exactly once, never itself.
      expect(targets.map((link) => link.href).sort()).toEqual(PATHS.filter((other) => other !== path).sort());
      inText += targets.filter((link) => !link.related).length;
      inRelated += targets.filter((link) => link.related).length;
    }
    expect([inText, inRelated]).toEqual([47, 43]);
  });

  it("Romanian terms are marked as Romanian text", () => {
    const terms = [...source.matchAll(/(?<![*\w])\*([^*\n]+)\*(?![*\w])/g)].map((match) => match[1]);
    expect(terms).toHaveLength(11);
    const marked = PATHS.flatMap((path) => [...renderPage(path).querySelectorAll('em[lang="ro"]')].map((em) => em.textContent));
    expect(marked).toEqual(terms);
    expect(renderPage(PATHS[0]).querySelector('h2 span[lang="ro"]')?.textContent).toBe("definitivă");
  });

  it.each(PATHS)("%s has a breadcrumb equal to its structured data, without FAQ or ratings", (path) => {
    const index = PATHS.indexOf(path);
    const container = renderPage(path);
    const crumbs = [...container.querySelectorAll("nav li")]
      .map((li) => [norm(li.textContent ?? ""), li.querySelector("a")?.getAttribute("href") ?? path])
      .filter(([name]) => name);
    const expected = [["Home", "/en"], ["Services", "/en/services"], [PAIRS[0][2], PATHS[0]]];
    if (index > 0) expected.push([PAIRS[index][2], path]);
    expect(crumbs).toEqual(expected);

    const page = ctaPages[index];
    const graph = englishGraph(path, { title: page.title, description: page.description })!["@graph"] as Record<string, any>[];
    const origin = "https://avocatpenalbucuresti.ro";
    expect(graph.map((node) => node["@id"])).toEqual([
      `${origin}${path}#webpage`,
      `${origin}/#website`,
      `${origin}/#legalservice`,
      `${origin}/despre-mine#person`,
      `${origin}${path}#breadcrumb`,
      `${origin}${path}#service`,
    ]);
    expect(graph[4].itemListElement.map((item: any) => [item.name, item.item.replace(origin, "")])).toEqual(expected);
    expect(graph[0]).toMatchObject({ name: page.title, description: page.description, inLanguage: "en", url: origin + path });
    expect(graph[5]).toMatchObject({ name: page.label, url: origin + path, provider: { "@id": `${origin}/#legalservice` } });
    expect(JSON.stringify(graph)).not.toMatch(/FAQPage|aggregateRating|"review"|"price"|dateModified|datePublished/);
  });

  it.each(PATHS)("%s has no keywords tag and a reciprocal language pair", (path) => {
    const tag = document.createElement("meta");
    tag.name = "keywords";
    tag.content = "inherited from another page";
    document.head.appendChild(tag);
    renderPage(path);
    const ro = PAIRS[PATHS.indexOf(path)][0];
    expect(document.head.querySelectorAll('meta[name="keywords"]')).toHaveLength(0);
    const alternates = Object.fromEntries(
      [...document.head.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [link.getAttribute("hreflang"), new URL(link.getAttribute("href")!).pathname]),
    );
    expect(alternates).toEqual({ ro, en: path, "x-default": ro });
    expect(new URL(document.head.querySelector('link[rel="canonical"]')!.getAttribute("href")!).pathname).toBe(path);
  });

  it("menu and services card follow the document", () => {
    const labels = servicesEn.map((item) => item.label);
    const at = labels.indexOf("Criminal trials and appeals");
    expect(labels[at - 1]).toBe("Preventive measures");
    expect(labels[at + 1]).toBe("International criminal law");
    expect(servicesEn[at].to).toBe(PATHS[0]);
    expect(servicesEn.filter((item) => (PATHS as string[]).includes(item.to))).toHaveLength(1);

    const group = enServiceGroups[0];
    expect(group.title).toBe("Criminal defense and representation");
    expect(source).toContain(group.title);
    const main = ["/en/services/criminal-investigation", "/en/services/preventive-measures", PATHS[0], "/en/services/international-criminal-law"];
    const cards = group.cards.filter((card) => main.includes(card.to));
    expect(cards.map((card) => card.title)).toEqual([
      "Questioning and criminal investigation",
      "Detention, arrest and preventive measures",
      "Criminal trials and appeals",
      "International criminal law",
    ]);
    expect(enServiceGroups[1].title).toBe("Economic crime and complex cases");
    expect(cards[2]).toEqual(ctaCard);
    expect(source).toContain(ctaCard.description);
    expect(ctaCard.subServices.map((sub) => [sub.to, sub.label])).toEqual(PAIRS.slice(1).map(([, en, label]) => [en, label]));
    expect([ctaCard.to, ctaCard.cta]).toEqual([PATHS[0], "Explore criminal trials and appeals"]);
    expect(enServiceGroups.flatMap((item) => item.cards).filter((card) => card.to === PATHS[0])).toHaveLength(1);
  });

  it("the nine older pages carry their extra paragraph once, with its ten links", () => {
    const section = source.split("## Linkuri din paginile EN existente")[1].split("## Configurare 00")[0];
    const extras = [...section.matchAll(/^### (\/en\/services\/[\w-]+)\n\n[^\n]+\n\n([^\n]+)\n/gm)].map((m) => [m[1], m[2]]);
    expect(extras).toHaveLength(9);
    const elements: Record<string, JSX.Element> = {
      "/en/services/criminal-investigation": <CriminalInvestigationEn />,
      "/en/services/home-search": <SubServicePage data={homeSearchEn} />,
      "/en/services/police-prosecutor-questioning": <SubServicePage data={policeProsecutorQuestioningEn} />,
      "/en/services/victim-representation-in-criminal-cases": <VictimRepresentationEn />,
      "/en/services/drunk-driving": <SubServicePage data={drunkDrivingEn} />,
      "/en/services/european-arrest-warrant": <SubServicePage data={iclSubService("/en/services/european-arrest-warrant")} />,
      "/en/services/extradition": <SubServicePage data={iclSubService("/en/services/extradition")} />,
      "/en/services/pre-trial-detention": <SubServicePage data={preTrialDetentionEn} />,
      "/en/services/criminal-defense-foreigners": <SubServicePage data={iclSubService("/en/services/criminal-defense-foreigners")} />,
    };
    let total = 0;
    for (const [path, paragraph] of extras) {
      const container = render(<MemoryRouter initialEntries={[path]}>{elements[path]}</MemoryRouter>).container;
      const matches = [...container.querySelectorAll("p")].filter((p) => norm(p.textContent ?? "") === plain(paragraph));
      expect(matches).toHaveLength(1);
      expect(matches[0].closest("li")).toBeNull();
      const expected = [...paragraph.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => [m[1], m[2]]);
      expect([...matches[0].querySelectorAll("a")].map((a) => [norm(a.textContent ?? ""), a.getAttribute("href")])).toEqual(expected);
      for (const [, target] of expected) expect(PATHS).toContain(target);
      total += expected.length;
    }
    expect(total).toBe(10);
  });
});

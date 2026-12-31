import { readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { buildPages, SOURCE } from "../../scripts/build-international-criminal-law.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/international-criminal-law.json";
import {
  iclPages,
  iclPillar,
  iclSubService,
  ICL_CALL_LABEL,
  ICL_CONTACT_NOTE,
  ICL_CONTACT_TITLE,
  ICL_EMAIL_LABEL,
  ICL_HERO_NOTE,
  ICL_RESOURCES_NOTE,
  ICL_WHATSAPP_LABEL,
} from "./internationalCriminalLaw";
import { englishGraph } from "./schema-en";
import { enServiceGroups } from "./serviceGroups";
import { servicesEn } from "./services";
import SubServicePage from "@/components/services/SubServicePage";
import InternationalCriminalLawEn from "@/pages/en/services/international-criminal-law";
import { preTrialDetentionEn, policeProsecutorQuestioningEn, judicialControlEn } from "./subServices/en";
import VictimRepresentationEn from "@/pages/en/services/victim-representation-in-criminal-cases";

const PAIRS: [string, string, string][] = [
  ["/servicii/drept-penal-international", "/en/services/international-criminal-law", "International criminal law"],
  ["/servicii/extradare", "/en/services/extradition", "Extradition"],
  ["/servicii/mandat-european-arestare", "/en/services/european-arrest-warrant", "European Arrest Warrant"],
  ["/servicii/interpol", "/en/services/interpol-red-notice", "INTERPOL Red Notices"],
  ["/servicii/recunoastere-hotarari-penale-straine", "/en/services/recognition-foreign-criminal-judgments", "Recognition of foreign criminal judgments"],
  ["/servicii/transfer-persoane-condamnate", "/en/services/prisoner-transfer-to-romania", "Prisoner transfer to Romania"],
  ["/servicii/avocat-cetateni-straini", "/en/services/criminal-defense-foreigners", "Criminal defense for foreign nationals"],
];
const PATHS = PAIRS.map(([, en]) => en);

const source = readFileSync(SOURCE, "utf8");
const norm = (text: string) => text.replace(/\s+/g, " ").trim();
const plain = (line: string) =>
  norm(
    line
      .replace(/^#{1,3} /, "")
      .replace(/^(- |\d+\. |> )/, "")
      .replace(/\*\*/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  );

/** The public block of one page: every non-empty line between its START and END markers. */
function documentBlock(index: number): string[] {
  const id = String(index + 1).padStart(2, "0");
  const block = source.split(`<!-- START EN ${id} -->`)[1].split(`<!-- END EN ${id} -->`)[0];
  return block.split("\n").map((line) => line.trim()).filter(Boolean);
}

function renderPage(path: string) {
  const element = path === iclPillar.path ? <InternationalCriminalLawEn /> : <SubServicePage data={iclSubService(path)} />;
  return render(<MemoryRouter initialEntries={[path]}>{element}</MemoryRouter>).container;
}

/** Internal links of the page content, breadcrumb excluded. */
const contentLinks = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')].filter((a) => !a.closest("nav"));

describe("English international criminal law pages", () => {
  it("generated data equals the approved document", () => {
    expect(generated).toEqual(buildPages());
    expect(iclPages.map((page) => [page.roPath, page.path, page.label])).toEqual(PAIRS);
  });

  it("every page is published and paired with its Romanian page", () => {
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
    expect(text).not.toMatch(/Configurare|START EN|END EN|\*\*|\]\(/);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect([...container.querySelectorAll("h2")].map((heading) => heading.textContent)).toContain(ICL_CONTACT_TITLE);
    for (const once of [ICL_HERO_NOTE, ICL_CONTACT_NOTE, ICL_RESOURCES_NOTE, ICL_CONTACT_TITLE, "Frequently asked questions", "Official resources"]) {
      expect(text.split(once)).toHaveLength(2);
    }
    expect(text).not.toMatch(/Google reviews/);
    expect(text.split("Related services").length - 1).toBe(index === 0 ? 0 : 1);

    // Hero call button, then the three contact buttons.
    const tel = [...container.querySelectorAll('a[href="tel:+40745506443"]')].map((a) => norm(a.textContent ?? ""));
    expect(tel).toEqual(["☎ Call now - +40 745 506 443", ICL_CALL_LABEL]);
    const whatsapp = [...container.querySelectorAll('a[href^="https://wa.me"]')];
    expect(whatsapp.map((a) => [a.getAttribute("href"), norm(a.textContent ?? "")])).toEqual([["https://wa.me/40745506443", ICL_WHATSAPP_LABEL]]);
    const mail = [...container.querySelectorAll('a[href^="mailto:"]')];
    expect(mail.map((a) => [a.getAttribute("href"), norm(a.textContent ?? "")])).toEqual([["mailto:contact@avocatpenalbucuresti.ro", ICL_EMAIL_LABEL]]);

    // Three questions, answers present in the markup.
    expect(iclPages[index].faq).toHaveLength(3);

    // Every Markdown link of the document is a real link with the same text and target.
    const anchors = [...container.querySelectorAll("a")].map((a) => `${norm(a.textContent ?? "")} -> ${a.getAttribute("href")}`);
    for (const line of documentBlock(index)) {
      for (const match of line.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) expect(anchors).toContain(`${match[1]} -> ${match[2]}`);
    }
    // Internal editorial links: same tab, no rel, no tracking, never the page itself or a slashed homepage.
    for (const a of contentLinks(container)) {
      expect(a.getAttribute("target")).toBeNull();
      expect(a.getAttribute("rel")).toBeNull();
      expect(a.getAttribute("href")).not.toMatch(/utm_|\/$/);
      expect(a.getAttribute("href")).not.toBe(path);
    }
    expect(contentLinks(container).some((a) => a.getAttribute("href") === "/en")).toBe(true);
  });

  it("Related services lists exactly the links of the document, in its order", () => {
    PATHS.slice(1).forEach((path, offset) => {
      const lines = documentBlock(offset + 1);
      const expected = lines.slice(lines.indexOf("## Related services") + 1).map((line) => {
        const match = line.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
        return `${match[1]} -> ${match[2]}`;
      });
      const container = renderPage(path);
      const heading = [...container.querySelectorAll("h2")].find((h2) => h2.textContent === "Related services")!;
      const card = heading.parentElement!.parentElement!;
      expect([...card.querySelectorAll("a")].map((a) => `${norm(a.textContent ?? "")} -> ${a.getAttribute("href")}`)).toEqual(expected);
    });
  });

  it("the seven pages link each other 42 times (every ordered pair)", () => {
    const pairs = new Set<string>();
    for (const path of PATHS) {
      for (const a of contentLinks(renderPage(path))) {
        const href = a.getAttribute("href")!;
        if (PATHS.includes(href) && href !== path) pairs.add(`${path} -> ${href}`);
      }
    }
    expect(pairs.size).toBe(42);
  });

  it("the Romanian sentence for the officer is marked as Romanian", () => {
    const quote = renderPage("/en/services/criminal-defense-foreigners").querySelector("blockquote");
    expect(quote?.getAttribute("lang")).toBe("ro");
    expect(quote?.textContent).toContain("Nu înțeleg suficient de bine limba română.");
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

    const page = iclPages[index];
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
    expect(graph[0]).toMatchObject({ name: page.title, description: page.description, inLanguage: "en" });
    expect(graph[5]).toMatchObject({ name: page.label, url: origin + path, provider: { "@id": `${origin}/#legalservice` } });
    expect(JSON.stringify(graph)).not.toMatch(/FAQPage|aggregateRating|"review"|"price"/);
  });

  it("menu and services card follow the document", () => {
    const labels = servicesEn.map((item) => item.label);
    const at = labels.indexOf("International criminal law");
    expect(labels[at - 1]).toBe("Criminal trials and appeals");
    expect(labels[at - 2]).toBe("Preventive measures");
    expect(servicesEn[at + 1].to).toBe("/en/services/criminal-sentence-enforcement");
    expect(servicesEn.filter((item) => PATHS.includes(item.to))).toHaveLength(1);

    const groupIndex = enServiceGroups.findIndex((group) => group.cards.some((card) => card.title === "Detention, arrest and preventive measures"));
    const group = enServiceGroups[groupIndex];
    expect(enServiceGroups[groupIndex + 1].title).toBe("Economic crime and complex cases");
    const card = group.cards.at(-3)!; // followed by the sentence enforcement and consultation cards
    expect(card.title).toBe("International criminal law");
    expect(source).toContain(card.description);
    expect(card.subServices.map((sub) => [sub.to, sub.label])).toEqual(PAIRS.slice(1).map(([, en, label]) => [en, label]));
    expect([card.to, card.cta]).toEqual([PATHS[0], "Explore international criminal law services"]);
  });

  it("the four older pages carry the extra paragraph once, with its link", () => {
    const extras = [...source.matchAll(/^\d\. (\/en\/services\/[\w-]+),[^\n]*\n\n([^\n]+)\n/gm)].map((m) => [m[1], m[2]]);
    expect(extras).toHaveLength(4);
    const elements: Record<string, JSX.Element> = {
      "/en/services/pre-trial-detention": <SubServicePage data={preTrialDetentionEn} />,
      "/en/services/police-prosecutor-questioning": <SubServicePage data={policeProsecutorQuestioningEn} />,
      "/en/services/judicial-control": <SubServicePage data={judicialControlEn} />,
      "/en/services/victim-representation-in-criminal-cases": <VictimRepresentationEn />,
    };
    for (const [path, paragraph] of extras) {
      const container = render(<MemoryRouter initialEntries={[path]}>{elements[path]}</MemoryRouter>).container;
      const [, label, target] = paragraph.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
      const matches = [...container.querySelectorAll("p")].filter((p) => norm(p.textContent ?? "") === plain(paragraph));
      expect(matches).toHaveLength(1);
      const link = matches[0].querySelector("a")!;
      expect([norm(link.textContent ?? ""), link.getAttribute("href")]).toEqual([label, target]);
      expect(matches[0].closest("li")).toBeNull();
    }
  });
});

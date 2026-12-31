import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { buildPages, indexOf, routePairs, SOURCE } from "../../scripts/build-sentence-enforcement.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/sentence-enforcement.json";
import index from "./schemas/sentence-enforcement-index.json";
import { epPages } from "./executarePedepse";
import { englishGraph } from "./schema-en";
import { enServiceGroups } from "./serviceGroups";
import { services, servicesEn } from "./services";
import { SE_BIO, SE_CONTACT_NOTE, SE_HERO_NOTE, SE_RESOURCES_NOTE, sePages } from "./sentenceEnforcement";
import { DISCLAIMER_EN } from "@/components/executare/CalculatorsEn";

const source = readFileSync(SOURCE, "utf8");
const PAIRS = [...routePairs(source).values()] as { label: string; ro: string; en: string }[];
const PATHS = PAIRS.map((pair) => pair.en);
const PAGES = import.meta.glob("../pages/en/services/*.tsx", { eager: true }) as Record<string, { default: React.ComponentType }>;
const norm = (text: string) => text.replace(/\s+/g, " ").trim();
const plain = (line: string) => norm(line.replace(/^#{1,3} /, "").replace(/^- /, "").replace(/\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
const block = (path: string) => {
  const id = String(PATHS.indexOf(path)).padStart(2, "0");
  return source.split(`<!-- START EN ${id} -->`)[1].split(`<!-- END EN ${id} -->`)[0];
};
const links = (markdown: string) => [...markdown.matchAll(/\[([^\]]+)\]\((\/[^)]*)\)/g)].map((match) => [match[1], match[2]]);
const text = (path: string) => block(path).split("\n## Legal sources")[0];
const related = (path: string) => block(path).split("\n## Related services")[1] ?? "";
function renderPage(path: string) {
  const Page = PAGES[`../pages/en/services/${path.split("/").pop()}.tsx`].default;
  return render(<MemoryRouter initialEntries={[path]}><Page /></MemoryRouter>).container;
}
afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("English sentence enforcement and rehabilitation pages", () => {
  it("generated data equals the approved document and every page is published and paired", () => {
    expect(generated).toEqual(JSON.parse(JSON.stringify(buildPages())));
    expect(index).toEqual(indexOf(buildPages()));
    expect(PATHS).toHaveLength(10);
    expect(PAIRS.map((pair) => pair.ro)).toEqual(epPages.map((page) => page.path));
    for (const { ro, en } of PAIRS) {
      expect(ROUTES).toContain(en);
      expect((RO_TO_EN as Record<string, string>)[ro]).toBe(en);
    }
  });

  it.each(PATHS)("%s shows the full text and headings in order, without internal markers", (path) => {
    const container = renderPage(path);
    const shown = norm(container.textContent ?? "");
    const lines = block(path).split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("{{") && !line.startsWith("[Download Word]"));
    for (const line of lines) expect(shown).toContain(plain(line));
    expect(shown).not.toMatch(/Configurare|START EN|END EN|CALC\d|\bGEN\b|\{\{|\]\(|\*/);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect([...container.querySelectorAll("h2")].map((h2) => norm(h2.textContent ?? "")).filter((h2) => h2 !== "Lawyer Bogdan Lamatic")).toEqual(
      lines.filter((line) => line.startsWith("## ")).map(plain),
    );
    for (const once of [SE_HERO_NOTE, SE_BIO.line, SE_CONTACT_NOTE, SE_RESOURCES_NOTE]) expect(shown.split(once)).toHaveLength(2);
    expect(container.querySelectorAll("h3 > button[aria-expanded]")).toHaveLength(3);
    expect(container.querySelector('a[href^="https://wa.me"]')?.getAttribute("href")).toBe("https://wa.me/40745506443");
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(container.querySelector('a[href="/en/contact"]')?.textContent).toBe("Contact");
    expect([...container.querySelectorAll('a[href="tel:+40745506443"]')]).toHaveLength(2);
  });

  it.each(PATHS)("%s renders the links of the document exactly, in order", (path) => {
    const container = renderPage(path);
    const anchors = [...container.querySelectorAll("a[href^='/']")]
      .filter((a) => !a.closest("nav") && !["/en/about", "/en/contact"].includes(a.getAttribute("href")!))
      .map((a) => [norm(a.textContent ?? ""), a.getAttribute("href")]);
    expect(anchors).toEqual(links(block(path)));
    const sources = [...container.querySelectorAll('a[href^="https://legislatie."]')].map((a) => a.getAttribute("href"));
    expect(sources).toEqual([...block(path).matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((match) => match[1]));
    for (const a of container.querySelectorAll('a[href^="#"]')) expect(container.querySelector(a.getAttribute("href")!)).not.toBeNull();
  });

  it("has 90 distinct links between the pages, 42 in the text and 48 related, and ten to /en", () => {
    const pairs = (pick: (path: string) => string) =>
      new Set(PATHS.flatMap((path) => links(pick(path)).filter(([, to]) => PATHS.includes(to) && to !== path).map(([, to]) => `${path}>${to}`)));
    expect([pairs(text).size, pairs(related).size, new Set([...pairs(text), ...pairs(related)]).size]).toEqual([42, 48, 90]);
    expect(PATHS.flatMap((path) => links(text(path))).filter(([, to]) => to === "/en")).toHaveLength(10);
  });

  it.each(PATHS)("%s has a breadcrumb equal to its structured data and a reciprocal language pair", (path) => {
    const tag = document.createElement("meta");
    tag.name = "keywords";
    document.head.appendChild(tag);
    const container = renderPage(path);
    const pair = PAIRS[PATHS.indexOf(path)];
    const page = sePages[PATHS.indexOf(path)];
    const visible = [...container.querySelectorAll('nav[aria-label="breadcrumb"] li')].map((li) => li.textContent?.trim()).filter(Boolean);
    expect(visible).toEqual(["Home", "Services", PAIRS[0].label, ...(path === PATHS[0] ? [] : [pair.label])]);
    const graph = englishGraph(path, { title: page.title, description: page.description })!["@graph"] as Record<string, any>[];
    const node = (suffix: string) => graph.find((item) => item["@id"].endsWith(suffix))!;
    expect(node("#breadcrumb").itemListElement.map((item: any) => item.name)).toEqual(visible);
    expect(node("#webpage")).toMatchObject({ name: page.title, description: page.description, inLanguage: "en" });
    expect(node("#service")).toMatchObject({ name: pair.label, provider: { "@id": "https://avocatpenalbucuresti.ro/#legalservice" } });
    expect(JSON.stringify(graph)).not.toMatch(/FAQPage|aggregateRating|"review"|"offers"|"price"/);
    expect(document.head.querySelectorAll('meta[name="keywords"]')).toHaveLength(0);
    expect([...document.head.querySelectorAll("link[hreflang]")].map((link) => [link.getAttribute("hreflang"), new URL(link.getAttribute("href")!).pathname])).toEqual([
      ["ro", pair.ro],
      ["en", path],
      ["x-default", pair.ro],
    ]);
  });

  it("mounts the calculators and forms on their pages, and serves the supplied files unchanged", () => {
    const sums = new Map(readFileSync("content/sentence-enforcement/SHA256SUMS.txt", "utf8").trim().split("\n").map((line) => line.split(/\s+/).reverse() as [string, string]));
    expect(sums.size).toBe(14);
    const files: string[] = [];
    PATHS.forEach((path, id) => {
      const container = renderPage(path);
      const calculator = [1, 2, 4, 8].includes(id);
      expect(container.querySelectorAll("[data-calculator]")).toHaveLength(calculator ? 1 : 0);
      expect((container.textContent ?? "").includes(DISCLAIMER_EN)).toBe(calculator);
      expect([...container.querySelectorAll('nav[aria-label="On this page"] a')].map((a) => a.textContent)).toEqual(
        calculator ? ["Calculate", "Download the form", ...(id === 2 ? ["Prepare a draft"] : [])] : [],
      );
      expect((container.textContent ?? "").includes("Start preparing my draft")).toBe(id === 2);
      expect(container.querySelector("iframe")).toBeNull();
      for (const a of container.querySelectorAll("a[download]")) {
        const href = a.getAttribute("href")!;
        expect(a.getAttribute("download")).toBe(href.split("/").pop());
        files.push(href);
      }
      cleanup();
    });
    expect(new Set(files).size).toBe(14);
    for (const href of files) {
      expect(existsSync(`public${href}`)).toBe(true);
      expect(createHash("sha256").update(readFileSync(`public${href}`)).digest("hex")).toBe(sums.get(href.split("/").pop()!));
    }
  });

  it("the card is the fifth of the first group and only the pillar enters the English menu", () => {
    const group = enServiceGroups.find((item) => item.title === "Criminal defense and representation")!;
    const at = group.cards.findIndex((card) => card.to === PATHS[0]);
    expect(at).toBe(group.cards.length - 2); // followed by the consultation card
    expect(group.cards[at - 1].to).toBe("/en/services/international-criminal-law");
    expect(group.cards[at].subServices).toEqual(PAIRS.slice(1).map((pair) => ({ label: pair.label, to: pair.en })));
    expect(source).toContain(group.cards[at].description);
    const menu = servicesEn.findIndex((service) => service.to === PATHS[0]);
    expect(servicesEn[menu].label).toBe(PAIRS[0].label);
    expect(servicesEn[menu - 1].to).toBe("/en/services/international-criminal-law");
    expect(servicesEn.filter((service) => PATHS.includes(service.to))).toHaveLength(1);
    expect(services.some((service) => PATHS.includes(service.to))).toBe(false);
  });

  it("the older pages carry the ten paragraphs once, at the end of the named section", () => {
    const items = [...source.matchAll(/^\d+\. (\/en\/services\/\S+) \| H2 „(.+?)”\n\n(.+)\n/gm)];
    expect(items).toHaveLength(10);
    expect(new Set(items.map((item) => item[1])).size).toBe(8);
    for (const [, path, h2, paragraph] of items) {
      const container = renderPage(path);
      const found = [...container.querySelectorAll("p")].filter((p) => norm(p.textContent ?? "") === plain(paragraph));
      expect(found, path).toHaveLength(1);
      expect([...found[0].querySelectorAll("a")].map((a) => [a.textContent, a.getAttribute("href")])).toEqual(links(paragraph));
      const before = [...container.querySelectorAll("h2")].filter((h) => h.compareDocumentPosition(found[0]) & Node.DOCUMENT_POSITION_FOLLOWING);
      expect(norm(before.at(-1)?.textContent ?? "")).toBe(h2);
      cleanup();
    }
  });
});

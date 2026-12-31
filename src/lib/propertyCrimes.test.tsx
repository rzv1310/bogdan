import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildPages, indexOf, routePairs, SOURCE } from "../../scripts/build-property-crimes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import generated from "./schemas/property-crimes.json";
import index from "./schemas/property-crimes-index.json";
import { patPages } from "./patrimoniu";
import { pcPages } from "./propertyCrimes";
import { englishGraph } from "./schema-en";
import { SE_BIO, SE_CONTACT_NOTE, SE_HERO_NOTE, SE_RESOURCES_NOTE } from "./sentenceEnforcement";
import { enServiceGroups } from "./serviceGroups";
import { menuCurrent, services, servicesEn } from "./services";
import EnServicesPage from "@/pages/en/services/index";

const source = readFileSync(SOURCE, "utf8");
const PAIRS = [...routePairs(source).values()] as { label: string; ro: string; en: string }[];
const PATHS = PAIRS.map((pair) => pair.en);
const PAGES = import.meta.glob("../pages/en/services/*.tsx", { eager: true }) as Record<string, { default: React.ComponentType }>;
const norm = (text?: string | null) => (text ?? "").replace(/\s+/g, " ").trim();
const plain = (line: string) => norm(line.replace(/^#{1,3} /, "").replace(/^- /, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
const block = (path: string) => {
  const id = String(PATHS.indexOf(path)).padStart(2, "0");
  return source.split(`\nSTART EN ${id}\n`)[1].split(`\nEND EN ${id}\n`)[0];
};
const links = (markdown: string) => [...markdown.matchAll(/\[([^\]]+)\]\((\/[^)]*)\)/g)].map((match) => [match[1], match[2]]);
const linksOf = (node: Element) => [...node.querySelectorAll("a")].map((a) => [norm(a.textContent), a.getAttribute("href")]);
const sha = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");
function renderPage(path: string) {
  const Page = PAGES[`../pages/en/services/${path.split("/").pop()}.tsx`].default;
  return render(<MemoryRouter initialEntries={[path]}><Page /></MemoryRouter>).container;
}

// Not provided by jsdom; used by decorative parts of the older pages.
const Observer = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
vi.stubGlobal("ResizeObserver", Observer);
vi.stubGlobal("IntersectionObserver", Observer);
afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("English property crime pages", () => {
  it("generated data equals the approved document and every page is paired with its Romanian one", () => {
    expect(generated).toEqual(JSON.parse(JSON.stringify(buildPages())));
    expect(index).toEqual(indexOf(buildPages()));
    expect(source).not.toContain("DetaliiDocument/109855");
    expect(PAIRS.map((pair) => pair.ro)).toEqual(patPages.map((page) => page.path));
    for (const { ro, en } of PAIRS) {
      expect(ROUTES).toContain(en);
      expect((RO_TO_EN as Record<string, string>)[ro]).toBe(en);
    }
  });

  it.each(PATHS)("%s shows the full text, headings and links in order", (path) => {
    const container = renderPage(path);
    const shown = norm(container.textContent);
    const lines = block(path).split("\n").map((line) => line.trim()).filter((line) => line && !/^\{\{|^\[Download|^\|-/.test(line));
    for (const line of lines) {
      if (line.startsWith("|")) for (const cell of line.slice(1, -1).split("|")) expect(shown).toContain(cell.trim());
      else expect(shown).toContain(plain(line));
    }
    expect(shown).not.toMatch(/START EN|END EN|\bCALC\b|\{\{|\]\(/);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect([...container.querySelectorAll("h2")].map((h2) => norm(h2.textContent)).filter((h2) => h2 !== "Lawyer Bogdan Lamatic")).toEqual(
      lines.filter((line) => line.startsWith("## ")).map(plain),
    );
    for (const once of [SE_HERO_NOTE, SE_BIO.line, SE_CONTACT_NOTE, SE_RESOURCES_NOTE]) expect(shown.split(once)).toHaveLength(2);
    expect(container.querySelectorAll("h3 > button[aria-expanded]")).toHaveLength(3);
    expect([...container.querySelectorAll('a[href*="wa.me"]')].map((a) => a.getAttribute("href"))).toEqual(["https://wa.me/40745506443"]);
    const anchors = [...container.querySelectorAll("a[href^='/']")]
      .filter((a) => !a.closest("nav") && !["/en/about", "/en/contact"].includes(a.getAttribute("href")!))
      .map((a) => [norm(a.textContent), a.getAttribute("href")]);
    expect(anchors).toEqual(links(block(path)));
    const sources = [...container.querySelectorAll('a[href^="https://legislatie."], a[href^="https://justify."]')].map((a) => a.getAttribute("href"));
    expect(sources).toEqual([...block(path).matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((match) => match[1]));
  });

  it("has 90 links between the pages and ten to the English homepage", () => {
    const pairs = new Set(PATHS.flatMap((path) => links(block(path)).filter(([, to]) => PATHS.includes(to) && to !== path).map(([, to]) => `${path}>${to}`)));
    expect(pairs.size).toBe(90);
    expect(PATHS.flatMap((path) => links(block(path))).filter(([, to]) => to === "/en")).toHaveLength(10);
  });

  it.each(PATHS)("%s has the requested trail, structured data and language pair", (path) => {
    const container = renderPage(path);
    const pair = PAIRS[PATHS.indexOf(path)];
    const page = pcPages[PATHS.indexOf(path)];
    const visible = [...container.querySelectorAll('nav[aria-label="breadcrumb"] li')].map((li) => li.textContent?.trim()).filter(Boolean);
    expect(visible).toEqual(["Home", "Services", PAIRS[0].label, ...(path === PATHS[0] ? [] : [pair.label])]);
    const graph = englishGraph(path, { title: page.title, description: page.description })!["@graph"] as Record<string, any>[];
    const node = (suffix: string) => graph.find((item) => item["@id"].endsWith(suffix))!;
    expect(node("#breadcrumb").itemListElement.map((item: any) => item.name)).toEqual(visible);
    expect(node("#webpage")).toMatchObject({ name: page.title, description: page.description, inLanguage: "en" });
    expect(node("#service")).toMatchObject({ name: pair.label, provider: { "@id": "https://avocatpenalbucuresti.ro/#legalservice" } });
    expect(JSON.stringify(graph)).not.toMatch(/FAQPage|aggregateRating|"review"|"offers"|"price"/);
    expect([...document.head.querySelectorAll("link[hreflang]")].map((link) => [link.getAttribute("hreflang"), new URL(link.getAttribute("href")!).pathname])).toEqual([
      ["ro", pair.ro],
      ["en", path],
      ["x-default", pair.ro],
    ]);
  });

  it("shows only the shortcuts that have a target, and serves the supplied files unchanged", () => {
    const files: string[] = [];
    PATHS.forEach((path, id) => {
      const container = renderPage(path);
      const shortcuts = [...container.querySelectorAll('nav[aria-label="On this page"] a')];
      expect(shortcuts.map((a) => a.textContent)).toEqual([
        ...([1, 2].includes(id) ? ["Check the sentencing range"] : []),
        ...(id === 1 ? ["Theft or aggravated theft?"] : []),
        ...([1, 4, 6, 7, 9].includes(id) ? ["Download a complaint form"] : []),
      ]);
      for (const a of shortcuts) expect(container.querySelector(`h2${a.getAttribute("href")}`)).not.toBeNull();
      for (const a of container.querySelectorAll("a[download]")) {
        expect(a.getAttribute("download")).toBe(a.getAttribute("href")!.split("/").pop());
        expect(a.getAttribute("aria-label")).toMatch(new RegExp(`^${norm(a.textContent)} - English .+ template`));
        files.push(`public${a.getAttribute("href")}`);
      }
      cleanup();
    });
    const sums = readFileSync("content/property-crimes/SHA256SUMS.txt", "utf8").trim().split("\n").map((line) => line.split(/\s+/));
    expect([...files].sort()).toEqual(sums.map(([, file]) => file).sort());
    const headers = readFileSync("netlify.toml", "utf8");
    for (const [sum, file] of sums) {
      expect(sha(file)).toBe(sum);
      expect(headers).toContain(`for = "${file.replace("public", "")}"`);
    }
  });

  it("the card follows the violent crime card, with its title linked before the nine pages", () => {
    const cards = enServiceGroups.find((group) => group.title === "Other criminal cases")!.cards;
    const at = cards.findIndex((card) => card.to === PATHS[0]);
    expect([cards[at - 1].title, cards[at + 1].title]).toEqual(["Violent Crime Defense Lawyer", "Professional negligence and malpractice"]);
    const { container } = render(<MemoryRouter><EnServicesPage /></MemoryRouter>);
    const card = container.querySelector(`h3 a[href="${PATHS[0]}"]`)!.closest("article")!;
    expect(linksOf(card)).toEqual(PAIRS.map((pair) => [pair.label, pair.en]));
    expect(norm(card.textContent)).toContain("Check the allegation, preserve evidence and find English complaint forms for incidents involving property in Romania.");
  });

  it("only the category enters the English menu, highlighted on all ten pages", () => {
    const at = servicesEn.findIndex((service) => service.to === PATHS[0]);
    expect(servicesEn[at].label).toBe("Property crimes");
    expect(servicesEn[at - 1].label).toBe("Violent Crime Defense Lawyer");
    expect(servicesEn.filter((service) => PATHS.includes(service.to))).toHaveLength(1);
    expect(services.some((service) => PATHS.includes(service.to))).toBe(false);
    expect(PATHS.map((path) => menuCurrent(PATHS[0], path))).toEqual(["page", ...Array(9).fill("true")]);
  });

  it("the older pages carry the 14 paragraphs with 15 links once, last in the named section", () => {
    const items = [...source.matchAll(/^- (\/en\/services\/\S+), „(.+?)” \u2014 (.+)$/gm)];
    expect(items).toHaveLength(14);
    expect(items.flatMap((item) => links(item[3]))).toHaveLength(15);
    for (const [, path, h2, paragraph] of items) {
      const container = renderPage(path);
      const found = [...container.querySelectorAll("p")].filter((p) => norm(p.textContent) === plain(paragraph));
      expect(found, path).toHaveLength(1);
      expect(linksOf(found[0])).toEqual(links(paragraph));
      const before = [...container.querySelectorAll("h2")].filter((h) => h.compareDocumentPosition(found[0]) & Node.DOCUMENT_POSITION_FOLLOWING);
      expect(norm(before.at(-1)?.textContent)).toBe(h2);
      // Only a paragraph added later for the consultation pages may follow it.
      const next = found[0].nextElementSibling;
      if (next) expect(next.querySelector('a[href="/en/services/juvenile-criminal-lawyer"], a[href="/en/services/criminal-complaint"]')).not.toBeNull();
      cleanup();
    }
  });

  it("the calculation module is the supplied one and its own test passes", () => {
    expect(sha("src/lib/propertyCrimes/property.mjs")).toBe("d6fd2e17283667c5d61ef5037473922010aa2ff4a5e14352fc682d52ca49fd6e");
    expect(execFileSync("node", ["src/lib/propertyCrimes/test.mjs"], { encoding: "utf8" }).trim()).toBe("OK");
  });
});

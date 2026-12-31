import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildPages, indexOf, routePairs, SOURCE } from "../../scripts/build-consultations.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import generated from "./schemas/consultations.json";
import index from "./schemas/consultations-index.json";
import { conPages } from "./consultanta";
import { conEnPages } from "./consultations";
import { englishGraph } from "./schema-en";
import { SE_BIO, SE_CONTACT_NOTE, SE_HERO_NOTE, SE_RESOURCES_NOTE } from "./sentenceEnforcement";
import { enServiceGroups } from "./serviceGroups";
import { menuCurrent, services, servicesEn } from "./services";
import EnContactPage from "@/pages/en/contact";
import EnServicesPage from "@/pages/en/services/index";

const source = readFileSync(SOURCE, "utf8");
const PAIRS = [...routePairs(source).values()] as { label: string; ro: string; en: string }[];
const PATHS = PAIRS.map((pair) => pair.en);
const PAGES = import.meta.glob("../pages/en/services/*.tsx", { eager: true }) as Record<string, { default: React.ComponentType }>;
const norm = (text?: string | null) => (text ?? "").replace(/\s+/g, " ").trim();
const plain = (line: string) => norm(line.replace(/^#{1,3} /, "").replace(/^(- |\d+\. )/, "").replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
const block = (path: string) => {
  const id = String(PATHS.indexOf(path) + 1).padStart(2, "0");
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

describe("English consultation pages", () => {
  it("generated data equals the approved document and every page is paired with its Romanian one", () => {
    expect(generated).toEqual(JSON.parse(JSON.stringify(buildPages())));
    expect(index).toEqual(indexOf(buildPages()));
    expect(source).not.toContain("DetaliiDocument/109855");
    expect(PAIRS.map((pair) => pair.ro)).toEqual(conPages.map((page) => page.path));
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
    const sources = [...container.querySelectorAll('a[href^="https://legislatie."], a[href^="https://unbr."]')].map((a) => a.getAttribute("href"));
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
    const page = conEnPages[PATHS.indexOf(path)];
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

  it("shows the requested shortcuts, and serves the supplied files and tools unchanged", () => {
    const files: string[] = [];
    const labels = new Set<string>();
    PATHS.forEach((path, id) => {
      const container = renderPage(path);
      const shortcuts = [...container.querySelectorAll('nav[aria-label="On this page"] a')];
      const expected: Record<number, string[][]> = {
        1: [["Start the checklist", "#checklist"]],
        2: [["Start the checklist", "#checklist"]],
        5: [["Prepare a request", "#prepare-request"], ["Download forms", "#forms"]],
        7: [["View request forms", "#forms"]],
      };
      expect(shortcuts.map((a) => [a.textContent, a.getAttribute("href")])).toEqual(expected[id] ?? []);
      for (const a of shortcuts) expect(container.querySelector(`h2${a.getAttribute("href")}`)).not.toBeNull();
      const frame = container.querySelector("iframe");
      const tool = ({ 1: ["second-opinion", "Second opinion checklist"], 2: ["interview", "Interview preparation checklist"], 5: ["file-access", "Criminal case file access request generator"] } as Record<number, string[]>)[id];
      expect(frame?.getAttribute("title")).toBe(tool?.[1]);
      if (tool) {
        expect(frame!.getAttribute("srcdoc")).toBe(readFileSync(`src/instrumente/consultations/${tool[0]}.html`, "utf8"));
        expect(frame!.getAttribute("sandbox")).toBe("allow-forms allow-scripts allow-downloads allow-modals");
        expect(frame!.getAttribute("referrerpolicy")).toBe("no-referrer");
      }
      for (const a of container.querySelectorAll("a[download]")) {
        expect(a.getAttribute("download")).toBe(a.getAttribute("href")!.split("/").pop());
        expect(a.getAttribute("aria-label")).toBe(`${norm(a.textContent)} - ${norm(a.closest("div.space-y-3")!.querySelector("h3")!.textContent)}`);
        labels.add(a.getAttribute("aria-label")!);
        files.push(`public${a.getAttribute("href")}`);
      }
      cleanup();
    });
    expect(labels.size).toBe(8);
    const sums = readFileSync("content/consultations/SHA256SUMS.txt", "utf8").trim().split("\n").map((line) => line.split(/\s+/));
    expect(sums).toHaveLength(11);
    expect([...files].sort()).toEqual(sums.map(([, file]) => file).filter((file) => file.startsWith("public/")).sort());
    const headers = readFileSync("netlify.toml", "utf8");
    for (const [sum, file] of sums) {
      expect(sha(file)).toBe(sum);
      if (file.startsWith("public/")) expect(headers).toContain(`for = "${file.replace("public", "")}"`);
    }
  });

  it("the card follows the sentence enforcement card, with its title linked before the nine pages", () => {
    const cards = enServiceGroups.find((group) => group.title === "Criminal defense and representation")!.cards;
    const at = cards.findIndex((card) => card.to === PATHS[0]);
    expect(cards[at - 1].title).toBe("Sentence enforcement and rehabilitation");
    const { container } = render(<MemoryRouter><EnServicesPage /></MemoryRouter>);
    const card = container.querySelector(`h3 a[href="${PATHS[0]}"]`)!.closest("article")!;
    expect(linksOf(card)).toEqual(PAIRS.map((pair) => [pair.label, pair.en]));
    expect(norm(card.textContent)).toContain("Received a Romanian summons or need a second opinion? Choose the help you need for an interview, a document or a decision about your case.");
  });

  it("only the category enters the English menu, after Property crimes, highlighted on all ten pages", () => {
    const at = servicesEn.findIndex((service) => service.to === PATHS[0]);
    expect(servicesEn[at].label).toBe("Criminal law consultations and legal assistance");
    expect(servicesEn[at - 1].label).toBe("Property crimes");
    expect(servicesEn.filter((service) => PATHS.includes(service.to))).toHaveLength(1);
    expect(services.some((service) => PATHS.includes(service.to))).toBe(false);
    expect(PATHS.map((path) => menuCurrent(PATHS[0], path))).toEqual(["page", ...Array(9).fill("true")]);
  });

  it("the older pages carry the 15 links once, in the named section and before its call button", () => {
    const items = [...source.split("## 4. ")[1].split("\n## 5.")[0].matchAll(/^\*\*(\/\S+)\*\* · H2 „(.+?)”\n\n(.+)$/gm)];
    expect(items).toHaveLength(15);
    for (const [, path, title, paragraph] of items) {
      // The closing quote of a heading that ends in a quotation is shared with the label.
      const h2 = title.includes("“") && !title.includes("”") ? `${title}”?` : title;
      const container = path === "/en/contact"
        ? render(<MemoryRouter initialEntries={[path]}><EnContactPage /></MemoryRouter>).container
        : renderPage(path);
      const found = [...container.querySelectorAll(path === "/en/contact" ? "li" : "p")].filter((p) => norm(p.textContent) === plain(paragraph));
      expect(found, paragraph).toHaveLength(1);
      expect(linksOf(found[0])).toEqual(links(paragraph));
      const before = [...container.querySelectorAll("h2")].filter((h) => h.compareDocumentPosition(found[0]) & Node.DOCUMENT_POSITION_FOLLOWING);
      expect(norm(before.at(-1)?.textContent)).toBe(h2);
      cleanup();
    }
  });
});

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildPages, indexOf, SOURCE } from "../../scripts/build-patrimoniu.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/patrimoniu.json";
import index from "./schemas/patrimoniu-index.json";
import plangeri from "./schemas/plangeri.json";
import { AI_CONTACT_NOTE } from "./aparareInstanta";
import { PAT_RESOURCES_NOTE, patPages, patPillar } from "./patrimoniu";
import { serviceGraph } from "./schema-servicii";
import { roServiceIndexGroups, roServiceIndexPaths } from "./serviceGroups";
import { menuCurrent, services, servicesEn } from "./services";
import ServiciiPage from "@/pages/servicii/index";

const PATHS = patPages.map((page) => page.path);
const PAGES = import.meta.glob("../pages/services/*.tsx", { eager: true }) as Record<string, { default: React.ComponentType }>;
const source = readFileSync(SOURCE, "utf8");
const norm = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();
const plain = (line: string) => norm(line.replace(/^#{1,3} /, "").replace(/^- /, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
const block = (path: string) => {
  const id = String(PATHS.indexOf(path)).padStart(2, "0");
  return source.split(`\nSTART RO ${id}\n`)[1].split(`\nEND RO ${id}\n`)[0];
};
const links = (markdown: string) => [...markdown.matchAll(/\[([^\]]+)\]\((\/[^)]*)\)/g)].map((match) => [match[1], match[2]]);
const linksOf = (node: Element) => [...node.querySelectorAll("a")].map((a) => [norm(a.textContent), a.getAttribute("href")]);

function renderPage(path: string) {
  const Page = PAGES[`../pages/services/${path.split("/").pop()}.tsx`].default;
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

describe("infracțiuni contra patrimoniului", () => {
  it("datele generate corespund documentului, inclusiv celor două corecturi aprobate", () => {
    expect(generated).toEqual(buildPages());
    expect(index).toEqual(indexOf(buildPages()));
    expect(source).not.toContain("DetaliiDocument/109855");
    expect(block("/servicii/furt")).toContain("Prin Decizia nr. 36/2024, Înalta Curte a stabilit");
    for (const page of patPages) expect(page.resources[0].href).toBe("https://legislatie.just.ro/Public/DetaliiDocument/317405");
  });

  it.each(PATHS)("%s afișează integral textul, titlurile și linkurile din document", (path) => {
    const container = renderPage(path);
    const text = norm(container.textContent);
    for (const line of block(path).split("\n").map((l) => l.trim()).filter((l) => l && !/^\{\{|^\|/.test(l))) {
      expect(text).toContain(plain(line));
      if (/^#{1,3} /.test(line)) {
        const level = line.match(/^#+/)![0].length;
        expect([...container.querySelectorAll(`h${level}`)].filter((h) => norm(h.textContent) === plain(line)), line).toHaveLength(1);
      }
    }
    for (const row of block(path).split("\n").filter((l) => /^\| /.test(l)))
      for (const cell of row.slice(1, -1).split("|")) expect(text).toContain(cell.trim());
    const rendered = linksOf(container).map((link) => link.join("|"));
    for (const link of links(block(path))) expect(rendered).toContain(link.join("|"));
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(text).not.toMatch(/START RO|END RO|\{\{|recenzii/i);
    expect(text.split(PAT_RESOURCES_NOTE)).toHaveLength(2);
    expect(text.split(AI_CONTACT_NOTE)).toHaveLength(2);
    expect([...container.querySelectorAll('a[href^="tel:"]')].map((a) => norm(a.textContent))).toEqual(["☎ Sună-mă acum - +40 745 506 443", "Sună-mă acum"]);
    expect([...container.querySelectorAll('a[href*="wa.me"]')].map((a) => a.getAttribute("href"))).toEqual(["https://wa.me/40745506443"]);
  });

  it("fiecare pagină leagă celelalte nouă, iar pagina principală nu repetă lista", () => {
    let total = 0;
    for (const path of PATHS) {
      const container = renderPage(path);
      const breadcrumb = container.querySelector('nav[aria-label="breadcrumb"]')!;
      const targets = new Set([...container.querySelectorAll("a")].filter((a) => !breadcrumb.contains(a)).map((a) => a.getAttribute("href")!));
      const others = PATHS.filter((other) => other !== path && targets.has(other));
      expect(others, path).toHaveLength(9);
      expect(targets).toContain("/");
      total += others.length;
      if (path === patPillar.path) expect(norm(container.textContent)).not.toContain("Servicii conexe");
      cleanup();
    }
    expect(total).toBe(90);
  });

  it("sunt publicate și legate de perechea în engleză, cu traseul și datele structurate cerute", () => {
    for (const page of patPages) {
      expect(ROUTES).toContain(page.path);
      const en = (RO_TO_EN as Record<string, string>)[page.path];
      expect(ROUTES).toContain(en);
      const graph = serviceGraph(page.path)!["@graph"] as unknown as Record<string, unknown>[];
      const service = graph.find((node) => node["@type"] === "Service")!;
      const trail = graph.find((node) => node["@type"] === "BreadcrumbList") as { itemListElement: { name: string }[] };
      expect(service.name).toBe(page.breadcrumb);
      expect(trail.itemListElement.map((item) => item.name)).toEqual(
        ["Acasă", "Servicii", patPillar.breadcrumb, ...(page === patPillar ? [] : [page.breadcrumb])],
      );
      renderPage(page.path);
      expect(document.title).toBe(page.title);
      expect([...document.querySelectorAll("link[hreflang]")].map((link) => [link.getAttribute("hreflang"), new URL(link.getAttribute("href")!).pathname])).toEqual([
        ["ro", page.path],
        ["en", en],
        ["x-default", page.path],
      ]);
      cleanup();
    }
  });

  it("caseta stă între Infracțiuni contra persoanei și Malpraxis medical, cu titlul legat înaintea listei", () => {
    const cards = roServiceIndexGroups.find((group) => group.title === "Alte cauze penale")!.cards;
    const at = cards.findIndex((card) => card.to === patPillar.path);
    expect([cards[at - 1].title, cards[at + 1].title]).toEqual(["Infracțiuni contra persoanei", "Malpraxis medical"]);
    const { container } = render(<MemoryRouter><ServiciiPage /></MemoryRouter>);
    const card = container.querySelector(`h3 a[href="${patPillar.path}"]`)!.closest("article")!;
    expect(linksOf(card)).toEqual(patPages.map((page) => [page.breadcrumb, page.path]));
    expect(roServiceIndexPaths).toHaveLength(106);
  });

  it("meniul conține numai pagina principală, evidențiată pe toate cele zece adrese", () => {
    const at = services.findIndex((service) => service.to === patPillar.path);
    expect(services[at - 1].to).toBe("/servicii/infractiuni-contra-persoanei");
    expect(services.filter((service) => PATHS.includes(service.to))).toHaveLength(1);
    expect(servicesEn.some((service) => PATHS.includes(service.to))).toBe(false);
    expect(PATHS.map((path) => menuCurrent(patPillar.path, path))).toEqual(["page", ...Array(9).fill("true")]);
    expect(menuCurrent(patPillar.path, "/servicii/delapidare")).toBeUndefined();
  });

  it("cele 12 fraze cu 15 linkuri sunt în secțiunile indicate, la final", () => {
    const part = source.split("## 5. Linkuri editoriale")[1].split("\n## 6. ")[0];
    const items = [...part.matchAll(/^- (\/\S+), (?:„(.+?)”|#(\S+)) \u2014 (.+)$/gm)];
    expect(items).toHaveLength(12);
    expect(items.flatMap((item) => links(item[4]))).toHaveLength(15);
    for (const [, path, h2, , text] of items.filter((item) => item[1].startsWith("/servicii/"))) {
      const container = renderPage(path);
      const paragraphs = [...container.querySelectorAll("p")].filter((p) => norm(p.textContent) === plain(text));
      expect(paragraphs, text).toHaveLength(1);
      expect(linksOf(paragraphs[0])).toEqual(links(text));
      const before = [...container.querySelectorAll("h2")].filter((h) => h.compareDocumentPosition(paragraphs[0]) & Node.DOCUMENT_POSITION_FOLLOWING);
      expect(norm(before.at(-1)?.textContent)).toBe(h2);
      cleanup();
    }
    const articles = JSON.stringify(plangeri);
    for (const item of items.filter((entry) => entry[1].startsWith("/blog/"))) expect(articles.split(item[4].split("[")[0]), item[4]).toHaveLength(2);
  });

  it("descărcările sunt fișierele furnizate, iar cele existente nu s-au schimbat", () => {
    const sums = new Map(readFileSync("content/plangeri/SHA256SUMS.txt", "utf8").trim().split("\n").map((line) => line.split(/\s+/).reverse() as [string, string]));
    const files = PATHS.flatMap((path) => links(block(path))).map(([, to]) => to).filter((to) => to.startsWith("/documente/"));
    expect(new Set(files).size).toBe(10);
    const headers = readFileSync("netlify.toml", "utf8");
    for (const file of files) {
      const name = `public${file}`;
      expect(createHash("sha256").update(readFileSync(name)).digest("hex"), name).toBe(sums.get(name));
      expect(headers).toContain(`for = "${file}"`);
    }
  });

  it("modulul de calcul este cel furnizat, iar testul lui trece", () => {
    const sha = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");
    expect(sha("src/lib/patrimoniu/patrimoniu.mjs")).toBe("c8052f3a21dad6bbc365c8bbc8dea98b9cd62b321ebe4a64512d9f25949efdb6");
    expect(execFileSync("node", ["src/lib/patrimoniu/test.mjs"], { encoding: "utf8" }).trim()).toBe("OK");
  });
});

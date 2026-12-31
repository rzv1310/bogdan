import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildPages, indexOf, SOURCE } from "../../scripts/build-consultanta.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/consultanta.json";
import index from "./schemas/consultanta-index.json";
import plangeri from "./schemas/plangeri.json";
import { AI_CONTACT_NOTE } from "./aparareInstanta";
import { CON_RESOURCES_NOTE, conPages, conPillar } from "./consultanta";
import { serviceGraph } from "./schema-servicii";
import { roServiceIndexGroups, roServiceIndexPaths } from "./serviceGroups";
import { menuCurrent, services, servicesEn } from "./services";
import ServiciiPage from "@/pages/servicii/index";
import Contact from "@/pages/Contact";

const PATHS = conPages.map((page) => page.path);
const PAGES = import.meta.glob("../pages/services/*.tsx", { eager: true }) as Record<string, { default: React.ComponentType }>;
const source = readFileSync(SOURCE, "utf8");
const norm = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();
const plain = (line: string) =>
  norm(line.replace(/^#{1,3} /, "").replace(/^(- |\d+\. )/, "").replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
const block = (path: string) => {
  const id = String(PATHS.indexOf(path) + 1).padStart(2, "0");
  return source.split(`\nSTART RO ${id}\n`)[1].split(`\nEND RO ${id}\n`)[0];
};
const links = (markdown: string) => [...markdown.matchAll(/\[([^\]]+)\]\((\/[^)]*)\)/g)].map((match) => [match[1], match[2]]);
const linksOf = (node: Element) => [...node.querySelectorAll("a")].map((a) => [norm(a.textContent), a.getAttribute("href")]);

const renderRoute = (path: string, Page: React.ComponentType) =>
  render(<MemoryRouter initialEntries={[path]}><Page /></MemoryRouter>).container;
const renderPage = (path: string) => renderRoute(path, PAGES[`../pages/services/${path.split("/").pop()}.tsx`].default);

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

describe("consultanță și asistență juridică penală", () => {
  it("datele generate corespund documentului", () => {
    expect(generated).toEqual(buildPages());
    expect(index).toEqual(indexOf(buildPages()));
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
    expect(text.split(CON_RESOURCES_NOTE)).toHaveLength(2);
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
      expect(targets).not.toContain(path);
      total += PATHS.filter((other) => targets.has(other)).length;
      expect(targets).toContain("/");
      if (path === conPillar.path) expect(norm(container.textContent)).not.toContain("Servicii conexe");
      cleanup();
    }
    expect(total).toBe(90);
  });

  it("au perechea engleză, traseul și datele structurate cerute", () => {
    for (const page of conPages) {
      expect(ROUTES).toContain(page.path);
      const graph = serviceGraph(page.path)!["@graph"] as unknown as Record<string, unknown>[];
      expect(graph.find((node) => node["@type"] === "Service")!.name).toBe(page.breadcrumb);
      const trail = graph.find((node) => node["@type"] === "BreadcrumbList") as { itemListElement: { name: string }[] };
      expect(trail.itemListElement.map((item) => item.name)).toEqual(
        ["Acasă", "Servicii", conPillar.breadcrumb, ...(page === conPillar ? [] : [page.breadcrumb])],
      );
      renderPage(page.path);
      expect(document.title).toBe(page.title);
      expect(document.querySelectorAll("meta[name=keywords]")).toHaveLength(0);
      expect([...document.querySelectorAll("link[hreflang]")].map((link) => [link.getAttribute("hreflang"), new URL(link.getAttribute("href")!).pathname])).toEqual([
        ["ro", page.path],
        ["en", (RO_TO_EN as Record<string, string>)[page.path]],
        ["x-default", page.path],
      ]);
      cleanup();
    }
  });

  it("caseta stă imediat după Executarea pedepselor și reabilitare, cu titlul legat și nouă linkuri", () => {
    const cards = roServiceIndexGroups.find((group) => group.title === "Asistență și apărare în dosare penale")!.cards;
    const at = cards.findIndex((card) => card.to === conPillar.path);
    expect(cards[at - 1].title).toBe("Executarea pedepselor și reabilitare");
    const container = renderRoute("/servicii", ServiciiPage);
    const card = container.querySelector(`h3 a[href="${conPillar.path}"]`)!.closest("article")!;
    expect(linksOf(card)).toEqual(conPages.map((page) => [page.breadcrumb, page.path]));
    expect(norm(card.textContent)).toContain("Ai nevoie de o a doua opinie, de ajutor la audiere sau de verificarea unui document? Alege serviciul potrivit situației tale.");
    expect(roServiceIndexPaths).toHaveLength(106);
  });

  it("meniul conține numai pagina principală, după Infracțiuni contra patrimoniului", () => {
    const at = services.findIndex((service) => service.to === conPillar.path);
    expect(services[at - 1].to).toBe("/servicii/infractiuni-contra-patrimoniului");
    expect(services.filter((service) => PATHS.includes(service.to))).toHaveLength(1);
    expect(servicesEn.some((service) => PATHS.includes(service.to))).toBe(false);
    expect(PATHS.map((path) => menuCurrent(conPillar.path, path))).toEqual(["page", ...Array(9).fill("true")]);
  });

  it("cele 15 linkuri din paginile existente sunt în secțiunile indicate", () => {
    const part = source.split("## 5. Cele 15 linkuri")[1].split("\n## 6. ")[0];
    const items = [...part.matchAll(/^\*\*(\/\S+)\*\* · H2 „(.+?)”\n\n(.+)$/gm)];
    expect(items).toHaveLength(15);
    for (const [, path, h2, text] of items.filter((item) => !item[1].startsWith("/blog/"))) {
      const container = path === "/contact" ? renderRoute(path, Contact) : renderPage(path);
      const found = [...container.querySelectorAll(path === "/contact" ? "li" : "p")].filter((p) => norm(p.textContent) === plain(text));
      expect(found, text).toHaveLength(1);
      expect(linksOf(found[0])).toEqual(links(text));
      const before = [...container.querySelectorAll("h2")].filter((h) => h.compareDocumentPosition(found[0]) & Node.DOCUMENT_POSITION_FOLLOWING);
      expect(norm(before.at(-1)?.textContent)).toBe(h2);
      cleanup();
    }
    const articles = JSON.stringify(plangeri);
    for (const item of items.filter((entry) => entry[1].startsWith("/blog/"))) expect(articles.split(item[3].split("[")[0]), item[3]).toHaveLength(2);
  });

  it("documentele și instrumentele sunt exact cele furnizate, iar descărcările au nume clar", () => {
    const sums = readFileSync("content/consultanta/SHA256SUMS.txt", "utf8").trim().split("\n").map((line) => line.split(/\s+/));
    expect(sums).toHaveLength(11);
    const headers = readFileSync("netlify.toml", "utf8");
    for (const [sum, file] of sums) {
      expect(createHash("sha256").update(readFileSync(file)).digest("hex"), file).toBe(sum);
      if (file.startsWith("public/")) expect(headers).toContain(`for = "${file.slice(6)}"`);
    }
    const downloads = ["/servicii/studiu-dosar-penal", "/servicii/cereri-memorii-penale"].flatMap((path) => {
      const found = [...renderPage(path).querySelectorAll("a[download]")].map((a) => a.getAttribute("aria-label"));
      cleanup();
      return found;
    });
    expect(new Set(downloads).size).toBe(8);
    expect(downloads[0]).toBe("Descarcă Word - Cerere de consultare a dosarului penal");
  });
});

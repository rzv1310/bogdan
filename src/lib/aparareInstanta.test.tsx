import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { buildPages, SOURCE } from "../../scripts/build-aparare-instanta.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/aparare-instanta.json";
import { aiPages, aiPillar, aiSubService, AI_CONTACT_NOTE, AI_RESOURCES_NOTE } from "./aparareInstanta";
import { serviceGraph } from "./schema-servicii";
import { roServiceIndexGroups } from "./serviceGroups";
import { services, servicesEn } from "./services";
import SubServicePage from "@/components/services/SubServicePage";
import AparareInstantaPenala from "@/pages/services/aparare-instanta-penala";

const PATHS = [
  "/servicii/aparare-instanta-penala",
  "/servicii/camera-preliminara",
  "/servicii/judecata-prima-instanta",
  "/servicii/apel-penal",
  "/servicii/acord-recunoastere-vinovatie",
  "/servicii/procedura-simplificata",
  "/servicii/recurs-in-casatie",
  "/servicii/contestatie-in-anulare",
  "/servicii/revizuire-penala",
  "/servicii/redeschiderea-procesului-penal",
];

const source = readFileSync(SOURCE, "utf8");
const norm = (text: string) => text.replace(/\s+/g, " ").trim();
const plain = (line: string) =>
  norm(
    line
      .replace(/^#{1,3} /, "")
      .replace(/^(- |\d+\. )/, "")
      .replace(/\*\*/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  );

/** The Markdown of one page, between its START RO / END RO markers. */
function block(path: string): string {
  const id = String(PATHS.indexOf(path)).padStart(2, "0");
  return source.split(`<!-- START RO ${id} -->`)[1].split(`<!-- END RO ${id} -->`)[0];
}
const documentLines = (path: string) => block(path).split("\n").map((line) => line.trim()).filter(Boolean).map(plain);
/** Internal links of a Markdown fragment as [text, target] pairs, in reading order. */
const links = (markdown: string) => [...markdown.matchAll(/\[([^\]]+)\]\((\/[^)]*)\)/g)].map((match) => [match[1], match[2]]);
const editorial = (path: string) => block(path).split("\n## Temeiuri legale și surse")[0];
const related = (path: string) => block(path).split("\n## Servicii conexe")[1];

function renderPage(path: string) {
  const element = path === aiPillar.path ? <AparareInstantaPenala /> : <SubServicePage data={aiSubService(path)} />;
  return render(<MemoryRouter initialEntries={[path]}>{element}</MemoryRouter>).container;
}

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("paginile de apărare în instanță și căi de atac", () => {
  it("datele generate corespund documentului aprobat", () => {
    expect(generated).toEqual(buildPages());
    expect(aiPages.map((page) => page.path)).toEqual(PATHS);
    expect(aiPages.reduce((total, page) => total + page.faq.length, 0)).toBe(31);
    for (const page of aiPages) expect(page.intro).toHaveLength(2);
  });

  it("sunt publicate și au fiecare o pereche în engleză", () => {
    for (const path of PATHS) {
      expect(ROUTES).toContain(path);
      expect((RO_TO_EN as Record<string, string>)[path]).toMatch(/^\/en\/services\/[a-z-]+$/);
    }
    expect(new Set(PATHS.map((path) => (RO_TO_EN as Record<string, string>)[path])).size).toBe(PATHS.length);
  });

  it.each(PATHS)("%s afișează integral textul documentului, fără marcaje interne", (path) => {
    const container = renderPage(path);
    const text = norm(container.textContent ?? "");
    for (const line of documentLines(path)) expect(text).toContain(line);
    expect(text).not.toMatch(/START RO|END RO|Configurare \d|Title tag|Meta description/);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(text.split(AI_RESOURCES_NOTE)).toHaveLength(2);
    expect(text.split(AI_CONTACT_NOTE)).toHaveLength(2);
    expect(text).not.toMatch(/recenzii/i);
  });

  it.each(PATHS)("%s păstrează nivelurile titlurilor și întrebările din document", (path) => {
    const container = renderPage(path);
    const page = aiPages.find((item) => item.path === path)!;
    const h2 = [...container.querySelectorAll("h2")].map((node) => norm(node.textContent ?? ""));
    const h3 = [...container.querySelectorAll("h3")].map((node) => norm(node.textContent ?? ""));
    for (const line of block(path).split("\n")) {
      if (line.startsWith("## ")) expect(h2).toContain(plain(line));
      if (line.startsWith("### ")) expect(h3).toContain(plain(line));
    }
    expect(h2).toContain(page.contactTitle);
    for (const item of page.faq) expect(h3.filter((title) => title === item.q)).toHaveLength(1);
  });

  it.each(PATHS)("%s are butoanele de contact cerute, fără mesaj precompletat", (path) => {
    const container = renderPage(path);
    const calls = [...container.querySelectorAll('a[href="tel:+40745506443"]')].map((a) => norm(a.textContent ?? ""));
    expect(calls).toEqual(["☎ Sună-mă acum - +40 745 506 443", "Sună-mă acum"]);
    const whatsapp = [...container.querySelectorAll('a[href^="https://wa.me"]')];
    expect(whatsapp.map((a) => [a.getAttribute("href"), norm(a.textContent ?? "")])).toEqual([
      ["https://wa.me/40745506443", "Scrie-mi pe WhatsApp"],
    ]);
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(container.textContent).toContain("Mă ocup personal de dosar");
    const profile = container.querySelector('a[href="/despre-mine"]');
    expect(norm(profile?.textContent ?? "")).toBe("Avocat Bogdan Lamatic");
  });

  it.each(PATHS)("%s redă linkurile interne exact ca în document", (path) => {
    const container = renderPage(path);
    const anchors = [...container.querySelectorAll("a[href^='/']")]
      .filter((a) => !a.closest('nav[aria-label="breadcrumb"]') && a.getAttribute("href") !== "/despre-mine")
      .map((a) => [norm(a.textContent ?? ""), a.getAttribute("href")]);
    expect(anchors).toEqual(links(block(path)));
    for (const a of container.querySelectorAll("a[href^='/']")) {
      expect(a.getAttribute("rel")).toBeNull();
      expect(a.getAttribute("target")).toBeNull();
    }
    expect(links(editorial(path)).filter(([, to]) => to === path)).toEqual([]);
    expect(links(editorial(path)).filter(([, to]) => to === "/")).toHaveLength(1);
    const sources = [...container.querySelectorAll('a[href^="https://legislatie."]')].map((a) => a.getAttribute("href"));
    expect(sources).toEqual([...block(path).matchAll(/\]\((https:\/\/legislatie\.[^)]+)\)/g)].map((match) => match[1]));
  });

  it("are cele 90 de legături distincte între paginile noi: 43 în text și 47 în Servicii conexe", () => {
    const pairs = (pick: (path: string) => string) =>
      new Set(PATHS.flatMap((path) => links(pick(path)).filter(([, to]) => PATHS.includes(to) && to !== path).map(([, to]) => `${path}>${to}`)));
    const inText = pairs(editorial);
    const inRelated = pairs(related);
    expect(inText.size).toBe(43);
    expect(inRelated.size).toBe(47);
    expect(new Set([...inText, ...inRelated]).size).toBe(90);
  });

  it.each(PATHS)("%s are breadcrumb vizibil identic cu cel din datele structurate", (path) => {
    const container = renderPage(path);
    const visible = [...container.querySelectorAll('nav[aria-label="breadcrumb"] li')]
      .map((li) => li.textContent?.trim())
      .filter(Boolean);
    const page = aiPages.find((item) => item.path === path)!;
    expect(visible).toEqual(
      path === aiPillar.path ? ["Acasă", "Servicii", aiPillar.breadcrumb] : ["Acasă", "Servicii", aiPillar.breadcrumb, page.breadcrumb],
    );
    const graph = serviceGraph(path, { title: page.title, description: page.description })!["@graph"] as any[];
    const crumbs = graph[2].itemListElement;
    expect(crumbs.map((item: any) => item.name)).toEqual(visible);
    expect(crumbs.map((item: any) => item.position)).toEqual(crumbs.map((_: unknown, i: number) => i + 1));
    expect(crumbs.at(-1).item).toBe(`https://avocatpenalbucuresti.ro${path}`);
    expect(graph[0].name).toBe(page.title);
    expect(graph[0].description).toBe(page.description);
    expect(graph[0].inLanguage).toBe("ro-RO");
    expect(graph[1].name).toBe(page.breadcrumb);
    expect(graph[1].mainEntityOfPage["@id"]).toBe(graph[0]["@id"]);
    expect(graph[0].mainEntity["@id"]).toBe(graph[1]["@id"]);
    expect(JSON.stringify(graph)).not.toMatch(/FAQPage|aggregateRating|"review"|"offers"/);
    const crumbLinks = [...container.querySelectorAll('nav[aria-label="breadcrumb"] a')].map((a) => a.getAttribute("href"));
    expect(crumbLinks).toEqual(path === aiPillar.path ? ["/", "/servicii"] : ["/", "/servicii", aiPillar.path]);
  });

  it.each(PATHS)("%s nu are tagul keywords, nici moștenit de la altă pagină", (path) => {
    const tag = document.createElement("meta");
    tag.name = "keywords";
    tag.content = "inherited from another page";
    document.head.appendChild(tag);
    renderPage(path);
    expect(document.head.querySelectorAll('meta[name="keywords"]')).toHaveLength(0);
    const alternate = (lang: string) => new URL(document.head.querySelector(`link[hreflang="${lang}"]`)!.getAttribute("href")!).pathname;
    expect(alternate("en")).toBe((RO_TO_EN as Record<string, string>)[path]);
    expect(alternate("ro")).toBe(path);
    expect(alternate("x-default")).toBe(path);
  });

  it("primul grup din /servicii are casetele în ordinea cerută", () => {
    const group = roServiceIndexGroups[0];
    expect(group.id).toBe("urgent");
    expect(group.title).toBe("Asistență și apărare în dosare penale");
    expect(group.cards.map((card) => card.title)).toEqual([
      "Audieri și urmărire penală",
      "Reținere, arest și măsuri preventive",
      "Apărare în instanță și căi de atac",
      "Drept penal internațional",
      "Executarea pedepselor și reabilitare",
      "Consultanță și asistență juridică penală",
    ]);
    const card = group.cards[2];
    expect(card.description).toBe(
      "Ai primit un rechizitoriu sau o hotărâre penală? Te asist în camera preliminară, la judecată și în apel. Dacă hotărârea este definitivă, verific ce cale de atac mai poți folosi.",
    );
    expect(card.subServices).toEqual(aiPages.slice(1).map((page) => ({ label: page.breadcrumb, to: page.path })));
    expect([card.to, card.cta]).toEqual([aiPillar.path, "Vezi toate serviciile de apărare în instanță"]);
    const allCards = roServiceIndexGroups.flatMap((item) => item.cards);
    expect(allCards.filter((item) => item.to === "/servicii/drept-penal-international")).toHaveLength(1);
    expect(group.cards[3].subServices).toHaveLength(6);
  });

  it("apare în meniul român între Măsuri preventive și Drept penal internațional, fără subpagini și fără meniul englez", () => {
    const index = services.findIndex((service) => service.to === aiPillar.path);
    expect(services[index]).toEqual({ label: "Apărare în instanță și căi de atac", to: aiPillar.path });
    expect(services[index - 1].to).toBe("/servicii/masuri-preventive");
    expect(services[index + 1].to).toBe("/servicii/drept-penal-international");
    expect(services.filter((service) => service.to === aiPillar.path)).toHaveLength(1);
    for (const path of PATHS.slice(1)) expect(services.some((service) => service.to === path)).toBe(false);
    for (const path of PATHS) expect(servicesEn.some((service) => (service.to as string) === path)).toBe(false);
  });
});

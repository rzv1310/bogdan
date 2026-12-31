import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { buildModels, buildPages, indexOf, SOURCE } from "../../scripts/build-executare-pedepse.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/executare-pedepse.json";
import index from "./schemas/executare-index.json";
import modele from "./schemas/executare-modele.json";
import { AI_CONTACT_NOTE, AI_RESOURCES_NOTE } from "./aparareInstanta";
import { epPages, epPillar } from "./executarePedepse";
import { serviceGraph } from "./schema-servicii";
import { roServiceIndexGroups } from "./serviceGroups";
import { services, servicesEn } from "./services";
import { CALC_DISCLAIMER } from "@/components/executare/CalculatorShell";
import { MODEL_NOTE } from "@/components/executare/ModelDescarcare";

const PATHS = [
  "/servicii/executarea-pedepselor",
  "/servicii/liberare-conditionata",
  "/servicii/reabilitare-cazier-judiciar",
  "/servicii/contestatie-executare-penala",
  "/servicii/contopirea-pedepselor",
  "/servicii/amanarea-executarii-pedepsei",
  "/servicii/intreruperea-executarii-pedepsei",
  "/servicii/suspendarea-executarii-pedepsei",
  "/servicii/prescriptia-executarii-pedepsei",
  "/servicii/revocarea-suspendarii",
];
const PAGES = import.meta.glob("../pages/services/*.tsx", { eager: true }) as Record<string, { default: React.ComponentType }>;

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
const documentLines = (path: string) => block(path).split("\n").map((line) => line.trim()).filter((line) => line && !/^\{\{\w+\}\}$/.test(line)).map(plain);
/** Internal links of a Markdown fragment as [text, target] pairs, in reading order. */
const links = (markdown: string) => [...markdown.matchAll(/\[([^\]]+)\]\((\/[^)]*)\)/g)].map((match) => [match[1], match[2]]);
const editorial = (path: string) => block(path).split("\n## Temeiuri legale și surse")[0];
const related = (path: string) => block(path).split("\n## Servicii conexe")[1] ?? "";

function renderPage(path: string) {
  const Page = PAGES[`../pages/services/${path.split("/").pop()}.tsx`].default;
  return render(<MemoryRouter initialEntries={[path]}><Page /></MemoryRouter>).container;
}

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("paginile despre executarea pedepselor și reabilitare", () => {
  it("datele generate corespund documentului aprobat", () => {
    expect(generated).toEqual(buildPages());
    expect(index).toEqual(indexOf(buildPages()));
    expect(modele).toEqual(buildModels());
    expect(epPages.map((page) => page.path)).toEqual(PATHS);
    expect(epPages.reduce((total, page) => total + page.faq.length, 0)).toBe(30);
    for (const page of epPages) expect(page.intro).toHaveLength(2);
  });

  it("sunt publicate și au fiecare o pereche în engleză", () => {
    for (const path of PATHS) {
      expect(ROUTES).toContain(path);
      expect((RO_TO_EN as Record<string, string>)[path]).toMatch(/^\/en\/services\//);
    }
  });

  it.each(PATHS)("%s afișează integral textul documentului, fără marcaje interne", (path) => {
    const container = renderPage(path);
    const text = norm(container.textContent ?? "");
    for (const line of documentLines(path)) expect(text).toContain(line);
    expect(text).not.toMatch(/START RO|END RO|Configurare \d|Title tag|Meta description|\{\{/);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(text.split(AI_RESOURCES_NOTE)).toHaveLength(2);
    expect(text.split(AI_CONTACT_NOTE)).toHaveLength(2);
    expect(text).not.toMatch(/recenzii/i);
  });

  it.each(PATHS)("%s păstrează nivelurile titlurilor și întrebările din document", (path) => {
    const container = renderPage(path);
    const page = epPages.find((item) => item.path === path)!;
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
    expect(norm(profile?.closest("h2")?.textContent ?? "")).toBe("Avocat Bogdan Lamatic - drept penal, București");
    expect(container.textContent).toContain("Avocat în Baroul București din 2007");
  });

  it.each(PATHS)("%s redă linkurile interne exact ca în document", (path) => {
    const container = renderPage(path);
    const anchors = [...container.querySelectorAll("a[href^='/']")]
      .filter((a) => !a.closest('nav[aria-label="breadcrumb"]') && a.getAttribute("href") !== "/despre-mine" && !a.hasAttribute("download"))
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

  it("are cele 90 de legături distincte între paginile noi: 42 în text și 48 în Servicii conexe", () => {
    const pairs = (pick: (path: string) => string) =>
      new Set(PATHS.flatMap((path) => links(pick(path)).filter(([, to]) => PATHS.includes(to) && to !== path).map(([, to]) => `${path}>${to}`)));
    const inText = pairs(editorial);
    const inRelated = pairs(related);
    expect(inText.size).toBe(42);
    expect(inRelated.size).toBe(48);
    expect(new Set([...inText, ...inRelated]).size).toBe(90);
  });

  it.each(PATHS)("%s are breadcrumb vizibil identic cu cel din datele structurate", (path) => {
    const container = renderPage(path);
    const visible = [...container.querySelectorAll('nav[aria-label="breadcrumb"] li')]
      .map((li) => li.textContent?.trim())
      .filter(Boolean);
    const page = epPages.find((item) => item.path === path)!;
    expect(visible).toEqual(
      path === epPillar.path ? ["Acasă", "Servicii", epPillar.breadcrumb] : ["Acasă", "Servicii", epPillar.breadcrumb, page.breadcrumb],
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
    expect(crumbLinks).toEqual(path === epPillar.path ? ["/", "/servicii"] : ["/", "/servicii", epPillar.path]);
  });

  it.each(PATHS)("%s nu are tagul keywords, nici moștenit de la altă pagină", (path) => {
    const tag = document.createElement("meta");
    tag.name = "keywords";
    tag.content = "inherited from another page";
    document.head.appendChild(tag);
    renderPage(path);
    expect(document.head.querySelectorAll('meta[name="keywords"]')).toHaveLength(0);
    const alternates = [...document.head.querySelectorAll("link[hreflang]")].map((link) => [link.getAttribute("hreflang"), new URL(link.getAttribute("href")!).pathname]);
    expect(alternates).toEqual([["ro", path], ["en", (RO_TO_EN as Record<string, string>)[path]], ["x-default", path]]);
  });

  it("instrumentele apar pe paginile cerute, cu ancorele și fișierele lor", () => {
    const calculatoare = [1, 2, 4, 8];
    const documente = [1, 2, 3, 4, 5, 6, 8];
    PATHS.forEach((path, id) => {
      const container = renderPage(path);
      const text = norm(container.textContent ?? "");
      expect(container.querySelectorAll("[data-calculator]")).toHaveLength(calculatoare.includes(id) ? 1 : 0);
      expect(text.includes(CALC_DISCLAIMER)).toBe(calculatoare.includes(id));
      expect(text.includes(MODEL_NOTE)).toBe(documente.includes(id));
      const slug = modele.find((model) => model.id === id)?.slug;
      expect([...container.querySelectorAll("a[download]")].map((a) => a.getAttribute("href"))).toEqual(
        slug ? [`/modele/executare/${slug}.docx`, `/modele/executare/${slug}.pdf`] : [],
      );
      const salt = [...container.querySelectorAll('nav[aria-label="În această pagină"] a')].map((a) => [a.textContent, a.getAttribute("href")]);
      expect(salt).toEqual(
        calculatoare.includes(id)
          ? [["Calculează", "#calculator"], ["Descarcă modelul", "#model-cerere"], ...(id === 2 ? [["Completează online", "#completeaza-online"]] : [])]
          : [],
      );
      for (const a of container.querySelectorAll('a[href^="#"]')) expect(container.querySelector(a.getAttribute("href")!), a.getAttribute("href")!).not.toBeNull();
      cleanup();
    });
  });

  it("caseta nouă este a cincea din primul grup, cu textul din document", () => {
    const group = roServiceIndexGroups[0];
    expect(group.cards.map((card) => card.title)).toEqual([
      "Audieri și urmărire penală",
      "Reținere, arest și măsuri preventive",
      "Apărare în instanță și căi de atac",
      "Drept penal internațional",
      "Executarea pedepselor și reabilitare",
      "Consultanță și asistență juridică penală",
    ]);
    const card = group.cards[4];
    expect(card.description).toBe(
      "Ai primit un mandat de executare sau vrei să afli când poți cere liberarea condiționată ori reabilitarea? Verific hotărârea, termenele și actele de care ai nevoie.",
    );
    expect(card.subServices).toEqual(epPages.slice(1).map((page) => ({ label: page.breadcrumb, to: page.path })));
    expect([card.to, card.cta]).toEqual([epPillar.path, "Vezi toate serviciile privind executarea pedepselor și reabilitarea"]);
  });

  it("în meniul român apare numai pagina principală, după Drept penal internațional", () => {
    const at = services.findIndex((service) => service.to === epPillar.path);
    expect(services[at].label).toBe("Executarea pedepselor și reabilitare");
    expect(services[at - 1].to).toBe("/servicii/drept-penal-international");
    expect(services[at + 1].to).toBe("/servicii/criminalitate-economica");
    expect(services.filter((service) => PATHS.includes(service.to))).toHaveLength(1);
    expect(servicesEn.some((service) => PATHS.includes(service.to))).toBe(false);
  });

  it("paginile vechi au cele 10 linkuri, cu textul exact din document", () => {
    const parte = source.split("## 3. Linkuri editoriale")[1].split("## 4. Implementare")[0];
    const items = [...parte.matchAll(/### (\/servicii\/\S+)\n\nH2 „(.+?)”\n\n(.+?)\n/g)];
    expect(items).toHaveLength(9);
    expect(items.flatMap((item) => links(item[3]))).toHaveLength(10);
    for (const [, path, h2, text] of items) {
      const container = renderPage(path);
      const paragraf = [...container.querySelectorAll("p")].filter((p) => norm(p.textContent ?? "") === plain(text));
      expect(paragraf, path).toHaveLength(1);
      expect([...paragraf[0].querySelectorAll("a")].map((a) => [a.textContent, a.getAttribute("href")])).toEqual(links(text));
      const titluri = [...container.querySelectorAll("h2")].filter((h) => h.compareDocumentPosition(paragraf[0]) & Node.DOCUMENT_POSITION_FOLLOWING);
      expect(norm(titluri.at(-1)?.textContent ?? "")).toBe(h2);
      cleanup();
    }
  });
});

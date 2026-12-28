import { readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { buildPages, SOURCE } from "../../scripts/build-drept-penal-international.mjs";
import { ROUTES } from "../../scripts/routes.mjs";
import { RO_TO_EN } from "../../scripts/langPairs.mjs";
import generated from "./schemas/drept-penal-international.json";
import { dpiPages, dpiPillar, dpiSubService, DPI_CONTACT_NOTE, DPI_RESOURCES_NOTE } from "./dreptPenalInternational";
import { serviceGraph } from "./schema-servicii";
import { roServiceGroups } from "./serviceGroups";
import SubServicePage from "@/components/services/SubServicePage";
import DreptPenalInternational from "@/pages/services/drept-penal-international";

const PATHS = [
  "/servicii/drept-penal-international",
  "/servicii/extradare",
  "/servicii/mandat-european-arestare",
  "/servicii/interpol",
  "/servicii/recunoastere-hotarari-penale-straine",
  "/servicii/transfer-persoane-condamnate",
  "/servicii/avocat-cetateni-straini",
];

const source = readFileSync(SOURCE, "utf8");
const norm = (text: string) => text.replace(/\s+/g, " ").trim();

/** The public text of one page as plain text: Markdown syntax and internal markers removed. */
function documentLines(path: string): string[] {
  const start = source.indexOf(`URL ${path} `);
  const rest = source.slice(start);
  const end = rest.search(/\n---\n/);
  return rest
    .slice(0, end)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !/^(URL|Breadcrumb|Title|Description) /.test(line) && !/^\{\{\w+\}\}$/.test(line))
    .map((line) =>
      norm(
        line
          .replace(/^#{1,3} /, "")
          .replace(/^(- |\d+\. |> )/, "")
          .replace(/\*\*/g, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      )
    );
}

function renderPage(path: string) {
  const element =
    path === dpiPillar.path ? <DreptPenalInternational /> : <SubServicePage data={dpiSubService(path)} />;
  return render(<MemoryRouter initialEntries={[path]}>{element}</MemoryRouter>).container;
}

describe("paginile de drept penal internațional", () => {
  it("datele generate corespund documentului aprobat", () => {
    expect(generated).toEqual(buildPages());
    expect(dpiPages.map((page) => page.path)).toEqual(PATHS);
  });

  it("sunt publicate și au fiecare o pereche în engleză", () => {
    for (const path of PATHS) {
      expect(ROUTES).toContain(path);
      expect(ROUTES).toContain((RO_TO_EN as Record<string, string>)[path]);
    }
  });

  it.each(PATHS)("%s afișează integral textul documentului, fără marcaje interne", (path) => {
    const container = renderPage(path);
    const text = norm(container.textContent ?? "");
    for (const line of documentLines(path)) expect(text).toContain(line);
    expect(text).not.toMatch(/\{\{|\}\}|Fișă tehnică|\bP[0-6]\b/);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(text.split(DPI_RESOURCES_NOTE)).toHaveLength(2);
    expect(text.split(DPI_CONTACT_NOTE)).toHaveLength(2);
    expect(text.split("Contact | Evaluare inițială gratuită")).toHaveLength(2);
    const whatsapp = [...container.querySelectorAll('a[href^="https://wa.me"]')];
    expect(whatsapp.map((a) => [a.getAttribute("href"), a.textContent?.trim()])).toEqual([
      ["https://wa.me/40745506443", "Scrie-mi pe WhatsApp"],
      ["https://wa.me/40745506443", "Scrie-mi pe WhatsApp"],
    ]);
    const call = container.querySelector('a[href="tel:+40745506443"]');
    expect(call?.textContent).toContain("Sună-mă acum - +40 745 506 443");
  });

  it.each(PATHS)("%s are breadcrumb vizibil identic cu cel din datele structurate", (path) => {
    const container = renderPage(path);
    const visible = [...container.querySelectorAll('nav[aria-label="breadcrumb"] li')]
      .map((li) => li.textContent?.trim())
      .filter(Boolean);
    const page = dpiPages.find((item) => item.path === path)!;
    const graph = serviceGraph(path, { title: page.title, description: page.description })!["@graph"] as any[];
    const crumbs = graph[2].itemListElement;
    expect(crumbs.map((item: any) => item.name)).toEqual(visible);
    expect(crumbs.map((item: any) => item.position)).toEqual(crumbs.map((_: unknown, i: number) => i + 1));
    expect(crumbs.at(-1).item).toBe(`https://avocatpenalbucuresti.ro${path}`);
    expect(graph[0].name).toBe(page.title);
    expect(graph[0].description).toBe(page.description);
    expect(JSON.stringify(graph)).not.toMatch(/FAQPage|aggregateRating/);
    const links = [...container.querySelectorAll('nav[aria-label="breadcrumb"] a')].map((a) => a.getAttribute("href"));
    expect(links).toEqual(
      path === dpiPillar.path ? ["/", "/servicii"] : ["/", "/servicii", dpiPillar.path]
    );
  });

  it("caseta din /servicii stă în primul grup, după apărarea în instanță, și listează cele șase pagini în ordine", () => {
    const cards = roServiceGroups.find((group) => group.id === "urgent")!.cards;
    const index = cards.findIndex((card) => card.to === dpiPillar.path);
    expect(cards[index - 1].title).toBe("Apărare în instanță și căi de atac");
    expect(roServiceGroups.flatMap((group) => group.cards).filter((card) => card.to === dpiPillar.path)).toHaveLength(1);
    expect(cards[index].subServices.map((sub) => sub.to)).toEqual(PATHS.slice(1));
    expect(cards[index].subServices.map((sub) => sub.label)).toEqual(dpiPages.slice(1).map((page) => page.breadcrumb));
  });
});

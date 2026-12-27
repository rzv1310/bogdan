import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ControlJudiciar from "@/pages/services/control-judiciar";
import ReprezentareaVictimelor from "@/pages/services/reprezentarea-victimelor-in-procese-penale";
import Extradare from "@/pages/services/extradare";
import MandatEuropean from "@/pages/services/mandat-european-arestare";
import Interpol from "@/pages/services/interpol";
import Recunoastere from "@/pages/services/recunoastere-hotarari-penale-straine";
import Transfer from "@/pages/services/transfer-persoane-condamnate";
import CetateniStraini from "@/pages/services/avocat-cetateni-straini";
import { DPI_RELATED, dpiSubService } from "./dreptPenalInternational";
import { getRelatedServices } from "./relatedServices";

const PAGES: Record<string, () => JSX.Element> = {
  "/servicii/extradare": Extradare,
  "/servicii/mandat-european-arestare": MandatEuropean,
  "/servicii/interpol": Interpol,
  "/servicii/recunoastere-hotarari-penale-straine": Recunoastere,
  "/servicii/transfer-persoane-condamnate": Transfer,
  "/servicii/avocat-cetateni-straini": CetateniStraini,
  "/servicii/control-judiciar": ControlJudiciar,
  "/servicii/reprezentarea-victimelor-in-procese-penale": ReprezentareaVictimelor,
};

/** The 15 contextual links the owner asked for: [page, link text, destination, heading of its section]. */
const LINKS: [string, string, string, string][] = [
  ["/servicii/mandat-european-arestare", "procedura de extrădare", "/servicii/extradare", "În ce situație te afli acum?"],
  ["/servicii/mandat-european-arestare", "notificare roșie INTERPOL", "/servicii/interpol", "În ce situație te afli acum?"],
  ["/servicii/mandat-european-arestare", "arestarea preventivă", "/servicii/arest-preventiv", "Ce analizez înainte de ședința de judecată"],
  ["/servicii/recunoastere-hotarari-penale-straine", "mandat european de arestare", "/servicii/mandat-european-arestare", "De ce ai nevoie de recunoașterea hotărârii?"],
  ["/servicii/transfer-persoane-condamnate", "procedura de extrădare", "/servicii/extradare", "Ce condiții contează pentru transfer?"],
  ["/servicii/avocat-cetateni-straini", "asistență juridică în procedura de extrădare", "/servicii/extradare", "În ce situație te afli acum?"],
  ["/servicii/avocat-cetateni-straini", "notificare roșie INTERPOL", "/servicii/interpol", "În ce situație te afli acum?"],
  ["/servicii/control-judiciar", "asistență penală pentru cetățeni străini", "/servicii/avocat-cetateni-straini", "Pot pleca din țară sau din localitate dacă sunt sub control judiciar?"],
  ["/servicii/reprezentarea-victimelor-in-procese-penale", "cetățenii străini victime ale unor infracțiuni în România", "/servicii/avocat-cetateni-straini", "Ce cazuri preiau"],
  ["/servicii/extradare", "avocat penal din București", "/", "Cum te poți opune extrădării din România?"],
  ["/servicii/mandat-european-arestare", "avocat specializat în drept penal", "/", "Cât timp ai pentru contestație în România?"],
  ["/servicii/interpol", "avocat penalist", "/", "Ce îmi poți spune la primul contact"],
  ["/servicii/recunoastere-hotarari-penale-straine", "avocat de drept penal", "/", "Ce documente verific"],
  ["/servicii/transfer-persoane-condamnate", "avocat Bogdan Lamatic", "/", "Ce acte poate pregăti familia?"],
  ["/servicii/avocat-cetateni-straini", "avocat penalist în București", "/", "Ce să-mi comunici la primul contact"],
];

function page(path: string): HTMLElement {
  const Page = PAGES[path];
  return render(<MemoryRouter initialEntries={[path]}><Page /></MemoryRouter>).container;
}

describe("cele 15 linkuri contextuale cerute", () => {
  it.each(LINKS)("%s: „%s” -> %s", (path, text, to, heading) => {
    const root = page(path);
    const matches = [...root.querySelectorAll("a")].filter((a) => a.textContent === text && a.getAttribute("href") === to);
    expect(matches).toHaveLength(1);
    const link = matches[0];
    // The link sits in a paragraph that comes after the heading of its section and before the next H2.
    expect(link.closest("p")).not.toBeNull();
    const headings = [...root.querySelectorAll("h2")];
    const before = headings.filter((h) => h.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(before[before.length - 1]?.textContent?.trim()).toBe(heading);
    expect(link.getAttribute("target")).toBeNull();
    expect(link.getAttribute("rel")).toBeNull();
    expect(link.querySelector("a, strong")).toBeNull();
    expect(link.closest("strong")).toBeNull();
    expect(link.parentElement?.closest("a")).toBeNull();
  });

  it("nicio pagină nu trimite către ea însăși prin linkurile noi", () => {
    for (const [path, , to] of LINKS) expect(to).not.toBe(path);
  });

  it("„Servicii conexe” rămâne lista aprobată pe cele șase subpagini", () => {
    for (const [path, expected] of Object.entries(DPI_RELATED)) {
      const shown = getRelatedServices(path, "ro", dpiSubService(path).relatedExclude).map((link) => link.to);
      expect(shown, path).toEqual(expected);
    }
  });
});

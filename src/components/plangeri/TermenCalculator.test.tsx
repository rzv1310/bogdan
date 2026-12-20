import { fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import TermenCalculator, { DISCLAIMER } from "./TermenCalculator";

const squash = (text: string) => text.replace(/\s+/g, " ").trim();

/** Fills the form on a simulated day; the public restriction on future dates stays in force. */
function calculate(today: string, start: string, simple = true) {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(`${today}T10:00:00Z`));
  const view = render(<TermenCalculator />);
  const date = view.container.querySelector('input[type="date"]') as HTMLInputElement;
  fireEvent.change(date, { target: { value: start } });
  if (simple) fireEvent.click(view.container.querySelector('input[type="checkbox"]')!);
  fireEvent.click(view.getByRole("button", { name: "Calculează termenul" }));
  return { ...view, date };
}
afterEach(() => vi.useRealTimers());

describe("calculatorul de termen", () => {
  it("shows the full disclaimer, the legal basis and the calendar date before any calculation", () => {
    const { container } = render(<TermenCalculator />);
    const block = container.querySelector("[data-termen-disclaimer]")!;
    expect(squash(block.textContent ?? "")).toBe(
      `${DISCLAIMER}Temei legal: art. 269 și art. 296 din Codul de procedură penală, art. 139 din Codul muncii.Calendarul zilelor nelucrătoare a fost actualizat ultima dată la 20 decembrie 2026.`,
    );
    expect(DISCLAIMER.startsWith("Acest calculator are caracter orientativ")).toBe(true);
    expect(DISCLAIMER.endsWith("privind termenul legal.")).toBe(true);
    const links = [...block.querySelectorAll("a")];
    expect(links.map((link) => link.textContent)).toEqual(["art. 269", "art. 296", "art. 139"]);
    for (const link of links) {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer nofollow");
    }
    expect(container.querySelector("details, [role=tooltip]")).toBeNull();
    expect(container.innerHTML).not.toMatch(/[\u2013\u2014]/);
  });

  it.each([
    ["2026-12-20", "2026-09-25", "2026-12-28", null],
    ["2026-12-20", "2026-10-06", "2027-01-08", "2027-01-11"],
    ["2026-12-20", "2026-10-08", "2027-01-08", "2027-01-11"],
    ["2027-02-01", "2027-01-31", "2027-05-04", null],
    ["2027-09-01", "2027-08-29", "2027-11-29", "2027-12-02"],
  ])("on %s, for %s shows %s and the possible extension %s", (today, start, principal, prelungire) => {
    const { container } = calculate(today, start);
    expect(container.querySelector("[data-termen-principal]")!.getAttribute("data-termen-principal")).toBe(principal);
    expect(container.querySelector("[data-termen-prelungire]")?.getAttribute("data-termen-prelungire") ?? null).toBe(prelungire);
  });

  it("writes the bridge warning with the owner's exact text and never as a certain term", () => {
    const { container } = calculate("2026-12-20", "2026-10-08");
    expect(squash(container.querySelector("[data-termen-prelungire]")!.textContent ?? "")).toBe(
      "Atenție! Termenul estimat coincide cu o zi liberă acordată personalului bugetar. În funcție de aplicabilitatea acestei zile nelucrătoare, termenul s-ar putea prelungi până la 11 ianuarie 2027. Îți recomand să verifici situația înainte de a amâna depunerea plângerii.",
    );
    expect(squash(container.querySelector("[data-termen-principal]")!.textContent ?? "")).toBe("vineri, 8 ianuarie 2027");
    // The days left are counted to the main estimate, not to the possible extension.
    expect(container.querySelector("[data-termen-ramase]")!.getAttribute("data-termen-ramase")).toBe("19");
    expect(container.querySelector("[data-termen-urgenta]")!.getAttribute("data-termen-urgenta")).toBe("galben");
    expect(container.textContent).toContain("Zi de punte pentru personalul bugetar");
  });

  it("lists every free day with its label and the days left", () => {
    const { container } = calculate("2026-12-20", "2026-09-25");
    const text = squash(container.querySelector("[data-termen]")!.textContent ?? "");
    expect(text).toContain("vineri, 25 septembrie 2026");
    expect(text).toContain("vineri, 25 decembrie 2026: Sărbătoare legală: Crăciunul (prima zi)");
    expect(text).toContain("sâmbătă, 26 decembrie 2026: Sâmbătă · Sărbătoare legală: Crăciunul (a doua zi)");
    expect(text).toContain("duminică, 27 decembrie 2026: Duminică");
    expect(text).toContain("luni, 28 decembrie 2026");
    expect(container.querySelector("[data-termen-ramase]")!.textContent).toBe("8 zile");
    expect(container.querySelector("[data-termen-urgenta]")!.textContent).toBe("Termenul estimat se apropie. Pregătește documentele necesare.");
  });

  it("gives no estimated last day for a year outside the verified calendar", () => {
    const { container } = calculate("2026-12-20", "2025-08-10");
    expect(container.querySelector("[data-termen]")!.getAttribute("data-termen")).toBe("neacoperit");
    expect(container.querySelector("[data-termen-principal]")).toBeNull();
    expect(container.textContent).toContain("Anul 2025 nu este acoperit de calendarul verificat");
  });

  it("keeps the restrictions: future dates, the simple-case confirmation and the reset button", () => {
    const future = calculate("2026-12-20", "2026-12-21");
    expect(future.date.getAttribute("max")).toBe("2026-12-20");
    expect(future.container.textContent).toContain("Alege o dată care nu este în viitor.");
    expect(future.container.querySelector("[data-termen]")).toBeNull();
    future.unmount();

    const other = calculate("2026-12-20", "2026-09-25", false);
    expect(other.container.textContent).toContain("Pentru această situație, punctul de plecare trebuie verificat individual.");
    expect(other.container.querySelector("[data-termen]")).toBeNull();
    other.unmount();

    const done = calculate("2026-12-20", "2026-09-25");
    fireEvent.click(done.getByRole("button", { name: "Resetează" }));
    expect(done.container.querySelector("[data-termen]")).toBeNull();
    expect(done.date.value).toBe("");
    expect((done.container.querySelector('input[type="checkbox"]') as HTMLInputElement).checked).toBe(false);
  });
});

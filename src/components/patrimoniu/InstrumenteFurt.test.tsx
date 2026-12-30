import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { CALC_NOTE, CalculatorFurt, GhidFurt } from "./InstrumenteFurt";
import { conditii, intrebari, type Mod } from "@/lib/patrimoniu/patrimoniu.mjs";

afterEach(cleanup);
const raspunde = (intrebare: string, raspuns: string) =>
  fireEvent.click(within(screen.getByRole("group", { name: intrebare })).getByRole("radio", { name: raspuns }));
const alege = (label: string) => {
  const select = screen.getByLabelText("Încadrarea de bază din act") as HTMLSelectElement;
  fireEvent.change(select, { target: { value: [...select.options].find((o) => o.text === label)!.value } });
};
const apasa = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const rezultat = () => document.querySelector('[aria-live="polite"]')!.textContent;
const calculator = (mod: Mod) => render(<MemoryRouter><CalculatorFurt mod={mod} /></MemoryRouter>);
const ghid = () => render(<MemoryRouter><GhidFurt /></MemoryRouter>);

describe("calculatorul limitelor pentru furt", () => {
  it.each<[Mod, string, string]>([
    ["normal", "Art. 228 - furt", "între 6 luni și 3 ani"],
    ["normal", "Art. 229 alin. (1)", "între 1 an și 5 ani"],
    ["normal", "Art. 229 alin. (2)", "între 2 ani și 7 ani"],
    ["normal", "Art. 229 alin. (3)", "între 3 ani și 10 ani"],
    ["vehicul", "Art. 228 - furt", "de la 4 luni la 2 ani"],
    ["vehicul", "Art. 229 alin. (1)", "de la 8 luni la 3 ani și 4 luni"],
    ["vehicul", "Art. 229 alin. (2)", "de la 1 an și 4 luni la 4 ani și 8 luni"],
    ["vehicul", "Art. 229 alin. (3)", "de la 2 ani la 6 ani și 8 luni"],
  ])("%s, %s: %s", (mod, baza, text) => {
    calculator(mod);
    alege(baza);
    conditii.forEach((intrebare) => raspunde(intrebare, "Da"));
    apasa("Calculează limitele");
    expect(rezultat()).toContain(text);
    expect(rezultat()!.includes("amenda penală")).toBe(baza.includes("228"));
  });

  it("nu are răspunsuri implicite și se oprește la Nu, Nu știu, omisiune sau alt articol", () => {
    calculator("normal");
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
    expect(screen.getByText(CALC_NOTE)).toBeInTheDocument();
    const oprit = () => {
      apasa("Calculează limitele");
      expect(rezultat()).toContain("Verifică articolul și condițiile de aplicare.");
      expect(rezultat()).not.toMatch(/\d/);
    };
    oprit();
    alege("Art. 228 - furt");
    conditii.slice(1).forEach((intrebare) => raspunde(intrebare, "Da"));
    oprit();
    raspunde(conditii[0], "Da");
    for (const intrebare of conditii) {
      for (const raspuns of ["Nu", "Nu știu"]) {
        raspunde(intrebare, raspuns);
        expect(rezultat()).toBe("");
        oprit();
      }
      raspunde(intrebare, "Da");
    }
    alege("Nu știu / alt articol");
    expect(rezultat()).toBe("");
    oprit();
  });

  it("Reia golește răspunsurile și mută focusul la primul control", () => {
    calculator("vehicul");
    alege("Art. 228 - furt");
    conditii.forEach((intrebare) => raspunde(intrebare, "Da"));
    apasa("Calculează limitele");
    apasa("Reia");
    expect(rezultat()).toBe("");
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
    expect(screen.getByLabelText("Încadrarea de bază din act")).toHaveValue("");
    expect(screen.getByLabelText("Încadrarea de bază din act")).toHaveFocus();
  });
});

describe("ghidul furt simplu sau calificat", () => {
  const text = Object.fromEntries(intrebari);
  const completeaza = (da: string[]) => intrebari.forEach(([key, intrebare]) => raspunde(intrebare, da.includes(key) ? "Da" : "Nu"));

  it.each([
    [["violenta"], "Vezi pagina despre tâlhărie și tâlhărie calificată", "/servicii/talharie"],
    [["incredintat"], "Vezi pagina despre abuz de încredere", "/servicii/abuz-de-incredere"],
    [["gasit"], "Vezi pagina despre însușirea bunului găsit", "/servicii/insusirea-bunului-gasit"],
    [["luare", "folosinta"], "Vezi pagina despre furt în scop de folosință", "/servicii/furt-in-scop-de-folosinta"],
  ])("%s trimite la pagina potrivită", (da, nume, to) => {
    ghid();
    completeaza(da);
    apasa("Verifică împrejurările");
    expect(screen.getByRole("link", { name: nume })).toHaveAttribute("href", to);
    raspunde(text.scop, "Nu știu");
    expect(rezultat()).toBe("");
  });

  it("cere toate răspunsurile, arată alineatele indicate și nu dă linkuri în plus", () => {
    ghid();
    apasa("Verifică împrejurările");
    expect(rezultat()).toContain("Răspunde la toate întrebările.");
    completeaza(["luare", "scop", "tip1", "tip2"]);
    apasa("Verifică împrejurările");
    expect(rezultat()).toContain("art. 229, alin. (1), (2)");
    expect(screen.queryByRole("link")).toBeNull();
    apasa("Reia");
    expect(screen.getAllByRole("radio")[0]).toHaveFocus();
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
  });
});

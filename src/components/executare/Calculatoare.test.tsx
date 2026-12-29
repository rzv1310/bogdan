import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { INTREBARI, type Instrument } from "@/lib/executare/filtre";
import { CalculatorContopire, CalculatorLiberare, CalculatorPrescriptie, CalculatorReabilitare } from "./Calculatoare";

afterEach(cleanup);
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const alege = (legend: string, option: string) => fireEvent.click(within(screen.getByRole("group", { name: legend })).getByLabelText(option));
const scrie = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const raspunde = (instrument: Instrument) => {
  for (const item of INTREBARI[instrument]) {
    const group = screen.queryByRole("group", { name: item.text });
    if (group) fireEvent.click(within(group).getByLabelText(item.bun === "nu" ? "Nu" : "Da"));
  }
};
const rezultat = () => document.querySelector('[data-calc="rezultat"]')?.textContent?.replace(/\u00a0/g, " ");
const oprire = () => document.querySelector('[data-calc="stop"]')?.textContent;

const liberare = (total = "1800") => {
  render(<CalculatorLiberare />);
  scrie("Durata totală din evidența penitenciarului, în zile", total);
  scrie("Zile executate efectiv, inclusiv deducerile deja recunoscute", "800");
  scrie("Zile recunoscute suplimentar, fără zilele efective", "400");
  alege("Pedeapsa depășește 10 ani?", "Nu");
  alege("Persoana a împlinit deja 60 de ani la data situației folosite?", "Nu");
};

describe("calculatoarele în pagină", () => {
  it("nu are niciun răspuns ales inițial și cere fiecare răspuns", () => {
    render(<CalculatorLiberare />);
    expect(screen.getAllByRole("radio").some((radio) => (radio as HTMLInputElement).checked)).toBe(false);
    click("Calculează");
    expect(rezultat()).toBeUndefined();
    expect(screen.getAllByText("Alege un răspuns.").length).toBe(INTREBARI.liberare.length + 2);
    expect(document.activeElement).toBe(screen.getByLabelText("Durata totală din evidența penitenciarului, în zile"));
  });

  it("liberare: exemplul din document, ștergerea rezultatului la modificare și resetarea", () => {
    liberare();
    raspunde("liberare");
    click("Calculează");
    expect(rezultat()).toContain("fără alte zile câștigate100 de zile");
    scrie("Zile recunoscute suplimentar, fără zilele efective", "0");
    expect(rezultat()).toBeUndefined();
    click("Calculează");
    expect(rezultat()).toContain("ținta este fracția totală");
    click("Resetează");
    expect(rezultat()).toBeUndefined();
    expect((screen.getByLabelText("Durata totală din evidența penitenciarului, în zile") as HTMLInputElement).value).toBe("");
    expect(screen.getAllByRole("radio").some((radio) => (radio as HTMLInputElement).checked)).toBe(false);
  });

  it("liberare: un răspuns incompatibil sau un prag contradictoriu oprește calculul", () => {
    liberare();
    raspunde("liberare");
    alege("Există mandate de executare neclarificate?", "Nu știu");
    click("Calculează");
    expect(rezultat()).toBeUndefined();
    expect(oprire()).toContain("mandatele de executare");
    alege("Există mandate de executare neclarificate?", "Nu");
    expect(oprire()).toBeUndefined();
    scrie("Durata totală din evidența penitenciarului, în zile", "4000");
    click("Calculează");
    expect(oprire()).toContain("pragul de 10 ani");
  });

  it("reabilitare: suspendare, închisoare executată, an bisect și dată în viitor", () => {
    render(<CalculatorReabilitare />);
    fireEvent.click(screen.getByLabelText("Închisoare cu suspendare sub supraveghere"));
    scrie("Ani", "2");
    scrie("Luni (0-11)", "0");
    scrie("Data la care se împlinește termenul de supraveghere", "2023-03-15");
    raspunde("reabilitare");
    click("Calculează");
    expect(rezultat()).toContain("14.03.2026");
    expect(rezultat()).toContain("nu este procedura obișnuită");
    scrie("Data la care se împlinește termenul de supraveghere", "2090-03-15");
    click("Calculează");
    expect(rezultat()).toContain("Dacă supravegherea se încheie la data indicată");

    fireEvent.click(screen.getByLabelText("Închisoare executată"));
    scrie("Ani", "3");
    scrie("Data la care s-a încheiat executarea", "2020-02-29");
    raspunde("reabilitare");
    raspunde("reabilitare");
    click("Calculează");
    expect(rezultat()).toContain("28.02.2024");
    expect(rezultat()).toContain("art. 168");
    scrie("Data la care s-a încheiat executarea", "2090-01-01");
    click("Calculează");
    expect(rezultat()).toBeUndefined();
    expect(screen.getByText("Alege o dată care nu este în viitor.")).toBeTruthy();
    scrie("Data la care s-a încheiat executarea", "2013-01-01");
    click("Calculează");
    expect(oprire()).toContain("1 februarie 2014");
  });

  it("contopire: exemplul din document, rânduri adăugate și eliminate, maximul general", () => {
    render(<CalculatorContopire />);
    fireEvent.click(screen.getByLabelText("Simulez doar formula pentru infracțiuni concurente"));
    click("Adaugă o pedeapsă");
    const ani = () => screen.getAllByLabelText("Ani");
    const luni = () => screen.getAllByLabelText("Luni (0-11)");
    ["3", "2", "1"].forEach((value, i) => {
      fireEvent.change(ani()[i], { target: { value } });
      fireEvent.change(luni()[i], { target: { value: "0" } });
    });
    raspunde("contopire");
    click("Calculează");
    expect(rezultat()).toContain("Pedeapsa rezultantă4 ani");
    click("Elimină pedeapsa 3");
    expect(rezultat()).toBeUndefined();
    fireEvent.change(ani()[0], { target: { value: "30" } });
    click("Calculează");
    expect(oprire()).toContain("30 de ani");
  });

  it("prescripție: cazul simplu și infracțiunile a căror executare nu se prescrie", () => {
    render(<CalculatorPrescriptie />);
    fireEvent.click(screen.getByLabelText("Închisoare cu executare"));
    scrie("Ani", "12");
    scrie("Luni (0-11)", "0");
    scrie("Data rămânerii definitive", "2016-05-10");
    raspunde("prescriptie");
    click("Calculează");
    expect(rezultat()).toContain("Durata de bază15 ani");
    expect(rezultat()).toContain("09.05.2031");
    alege(INTREBARI.prescriptie[0].text, "Da");
    click("Calculează");
    expect(rezultat()).toBeUndefined();
    expect(oprire()).toContain("art. 161");
    click("Resetează");
    fireEvent.click(screen.getByLabelText("Amendă penală"));
    alege(INTREBARI.prescriptie[0].text, "Da");
    click("Calculează");
    expect(oprire()).toContain("art. 161");
  });
});

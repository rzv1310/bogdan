import { describe, expect, it } from "vitest";
import { campuriLipsa, cerereGoala, compuneCerere, CONDITII, MODEL_CERERE, perioada, potrivire, problemePerioade, TEXTE, type Cerere } from "./cerere";

const bune = { pedeapsa: "peste2", ...Object.fromEntries(CONDITII.map((item) => [item.id, item.bun])) };
const plin = (): Cerere => {
  const form = cerereGoala();
  for (const key of Object.keys(form) as (keyof Cerere)[]) if (form[key] === "") (form as any)[key] = `valoare ${key}`;
  return {
    ...form,
    ani: "3",
    luni: "0",
    dataHotarare: "2015-01-10",
    definitivareData: "2015-02-10",
    executareData: "2018-02-09",
    data: "2026-12-29",
    localitati: [{ ...perioada(1), inceput: "2018-02-09", prezent: true, detaliu: "Iași" }],
    munca: [{ ...perioada(1), inceput: "2018-02-09", prezent: true, detaliu: "", faraServiciu: true }],
  };
};

describe("cererea de reabilitare", () => {
  it("gol: păstrează toate rubricile modelului și este marcată ca incompletă, fără declarații adăugate", () => {
    const text = compuneCerere(cerereGoala());
    expect(text[0]).toMatch(/^PROIECT INCOMPLET\nCâmpuri lipsă: /);
    for (const p of MODEL_CERERE.paragraphs.filter((p) => !p.startsWith("Alte informații"))) expect(text).toContain(p);
  });
  it("complet: nu mai are marcaj, rubrici goale sau câmpuri lipsă", () => {
    const form = plin();
    expect(campuriLipsa(form)).toEqual([]);
    const text = compuneCerere(form).join("\n");
    expect(text).not.toMatch(/INCOMPLET|\[(?!semnătură)/);
    for (const key of Object.keys(TEXTE)) if (typeof (form as any)[key] === "string" && !/data/i.test(key)) expect(text).toContain((form as any)[key]);
    expect(text).toContain("3 ani de închisoare");
    expect(text).toContain("09.02.2018 - prezent: Iași");
    expect(text).toContain("fără serviciu");
    expect(text).toContain("Data 29.12.2026");
  });
  it("completarea de mână lasă doar numele și domiciliul ca linii", () => {
    const text = compuneCerere({ ...plin(), deMana: true, nume: "", domiciliu: "" }).join("\n");
    expect(text.match(/\.{40,}/g)).toHaveLength(2);
    expect(text).not.toContain("INCOMPLET");
  });
  it("textul utilizatorului rămâne text simplu", () => {
    expect(compuneCerere({ ...plin(), fapta: '<img src=x onerror="a">$&' }).join("\n")).toContain('<img src=x onerror="a">$&');
  });
  it("semnalează intervalele inversate, golurile, suprapunerile și datele viitoare", () => {
    const p = (inceput: string, sfarsit: string) => ({ ...perioada(1), inceput, sfarsit });
    const azi = "2026-12-29";
    expect(problemePerioade([p("2020-01-02", "2020-01-01")], "", azi)[0]).toContain("se încheie înainte");
    expect(problemePerioade([p("2020-01-01", "2020-02-01"), p("2020-03-01", azi)], "2020-01-01", azi)).toEqual(["Lipsește perioada dintre 01.02.2020 și 01.03.2020."]);
    expect(problemePerioade([p("2020-01-01", "2020-02-01"), p("2020-02-02", azi)], "2020-01-01", azi)).toEqual([]);
    expect(problemePerioade([p("2020-01-01", "2020-05-01"), p("2020-02-02", azi)], "", azi)[0]).toContain("suprapune");
    expect(problemePerioade([p("2027-01-01", "2027-02-01")], "", azi)[0]).toContain("viitor");
  });
  it("primul pas acceptă numai cazul din document", () => {
    expect(potrivire(bune)).toEqual({ lipsa: [], deDrept: false, motive: [] });
    for (const pedeapsa of ["amenda", "suspendare", "max2"]) expect(potrivire({ ...bune, pedeapsa }).deDrept).toBe(true);
    for (const item of CONDITII) {
      expect(potrivire({ ...bune, [item.id]: item.bun === "da" ? "nu" : "da" }).motive).toEqual([item.stop]);
      expect(potrivire({ ...bune, [item.id]: "nustiu" }).motive).toHaveLength(1);
      expect(potrivire({ ...bune, [item.id]: "" }).lipsa).toEqual([item.id]);
    }
  });
});

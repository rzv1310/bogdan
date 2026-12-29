import { describe, expect, it } from "vitest";
import {
  campuriLipsa, cerereGoala, compuneCerere, CONDITII, esteProiect, intrebariRamase, MODEL_CERERE, perioada, potrivire, problemePerioade, TEXTE, verificaTermen,
  type Cerere,
} from "./cerere";
import { corpul, PROIECT } from "./documente";

const bune = { pedeapsa: "peste2", ...Object.fromEntries(CONDITII.map((item) => [item.id, item.bun])) };
/** The case of the audit: 3 years, served in full on 14.03.2025. */
const plin = (patch: Partial<Cerere> = {}): Cerere => {
  const form = cerereGoala();
  for (const key of Object.keys(form) as (keyof Cerere)[]) if (form[key] === "") (form as any)[key] = `valoare ${key}`;
  return {
    ...form,
    ani: "3",
    luni: "0",
    mod: "integral",
    verificare: { regim: "da", masuri: "nu", zile: "nu", dovada: "da" },
    dataHotarare: "2022-01-10",
    definitivareData: "2022-02-10",
    executareData: "2025-03-14",
    data: "2029-03-14",
    localitati: [{ ...perioada(1), inceput: "2025-03-14", prezent: true, detaliu: "Iași" }],
    munca: [{ ...perioada(1), inceput: "2025-03-14", prezent: true, faraServiciu: true }],
    ...patch,
  };
};
const textul = (form: Cerere) => compuneCerere(form).map((bloc) => bloc.text).join("\n");
const sub = (form: Cerere, eticheta: string) => {
  const blocuri = compuneCerere(form);
  return blocuri[blocuri.findIndex((bloc) => bloc.text === eticheta) + 1].text;
};

describe("termenul de reabilitare din formular", () => {
  it("cererea dinainte de termen este semnalată cu data și rămâne proiect", () => {
    const form = plin({ data: "2026-01-01", temei: "art. 166, 4 ani", calcul: "Solicit verificarea datelor." });
    expect(verificaTermen(form)).toMatchObject({
      stare: "inainte",
      mesaj: "La data cererii, termenul de reabilitare nu pare împlinit. Potrivit datelor introduse, acesta se împlinește la 13.03.2029. Verifică data înainte de depunere.",
    });
    expect(compuneCerere(form)[0]).toEqual({ text: PROIECT, style: "heading" });
    expect(textul(form)).not.toMatch(/Consider împlinit|Subsemnat|condamnat\(ă\)/);
    expect(sub(form, "Temeiul legal și calculul termenului")).toBe("art. 166, 4 ani\nSolicit verificarea datelor.");
  });
  it.each([["2029-03-12", "inainte", true], ["2029-03-13", "limita", true], ["2029-03-14", "dupa", false]])("%s: %s", (data, stare, proiect) => {
    const form = plin({ data });
    expect(verificaTermen(form).stare).toBe(stare);
    expect(verificaTermen(form).mesaj).toContain("13.03.2029");
    expect(esteProiect(form)).toBe(proiect);
    expect(textul(form).includes(PROIECT)).toBe(proiect);
  });
  it("datele lipsă, „Nu știu” și situațiile complexe opresc verificarea", () => {
    const cazuri: Partial<Cerere>[] = [
      { data: "" }, { executareData: "" }, { ani: "" }, { mod: "" }, { mod: "nustiu" }, { mod: "alt" },
      { executareData: "2024-02-29", ani: "6" }, { executareData: "2013-05-05", definitivareData: "2012-01-01" }, { definitivareData: "2026-01-01" },
      { ani: "2" }, { verificare: {} },
      { mod: "conditionata" }, // the question about the release date has no answer
      ...["regim", "masuri", "zile", "dovada"].map((id) => ({ verificare: { ...plin().verificare, [id]: "nustiu" as const } })),
    ];
    for (const caz of cazuri) {
      const termen = verificaTermen(plin(caz));
      expect(termen.mesaj, JSON.stringify(caz)).toBe("Termenul nu poate fi verificat automat pentru această situație.");
      expect(termen.motive.length).toBeGreaterThan(0);
      expect(esteProiect(plin(caz))).toBe(true);
    }
  });
  it("la liberarea condiționată întreabă de data la care pedeapsa se consideră executată", () => {
    expect(intrebariRamase(plin()).map((item) => item.id)).toEqual(["regim", "masuri", "zile", "dovada"]);
    const form = plin({ mod: "conditionata" });
    expect(intrebariRamase(form).map((item) => item.id)).toContain("considerata");
    expect(verificaTermen({ ...form, verificare: { ...form.verificare, considerata: "da" } }).stare).toBe("dupa");
    expect(verificaTermen({ ...form, verificare: { ...form.verificare, considerata: "nu" } }).stare).toBe("neverificabil");
  });
});

describe("textul cererii", () => {
  it("gol: păstrează toate rubricile modelului, cu marcaj și fără declarații adăugate", () => {
    const blocuri = compuneCerere(cerereGoala());
    expect(blocuri[0].text).toBe(PROIECT);
    const text = blocuri.map((bloc) => bloc.text).join("\n");
    expect(text).toContain("Câmpuri lipsă: ");
    const model = corpul(MODEL_CERERE);
    model.forEach((bloc, i) => {
      if (!bloc.text.startsWith("Informații utile") && !(bloc.style === "hint" && model[i - 1].text.startsWith("Informații utile"))) expect(text).toContain(bloc.text);
    });
  });
  it("complet: fără marcaj, rubrici goale sau câmpuri lipsă și cu o singură semnătură", () => {
    const form = plin();
    expect(campuriLipsa(form)).toEqual([]);
    const text = textul(form);
    expect(text).not.toMatch(/PROIECT|\[(?!semnătură)/);
    for (const key of Object.keys(TEXTE)) if (typeof (form as any)[key] === "string" && !/data|executareMod/i.test(key)) expect(text).toContain((form as any)[key]);
    expect(sub(form, "Pedeapsa aplicată")).toBe("Închisoare, 3 ani");
    expect(sub(form, "Modul de executare a pedepsei principale")).toBe("Executare integrală");
    expect(sub(form, "Data încheierii executării")).toBe("14.03.2025");
    expect(text).toContain("14.03.2025 - data cererii (14.03.2029): Iași");
    expect(text).toContain("Data 14.03.2029");
    expect(text.match(/Semnătura/g)).toHaveLength(1);
  });
  it("păstrează exact punctuația, abrevierile și alineatele scrise de solicitant", () => {
    for (const scris of ["Achitate integral.", "Achitate integral", "Art. 166 alin. (1) lit. a) Cod penal. Termen de 4 ani.", "Primul alineat, ș.a.\n\nAl doilea... etc."]) {
      expect(sub(plin({ cheltuieli: `  ${scris} \n` }), "Situația cheltuielilor judiciare")).toBe(scris);
      expect(sub(plin({ alteFapte: scris }), "Declarația privind săvârșirea altor infracțiuni")).toBe(scris);
    }
  });
  it("textul scris nu poate deveni titlu, etichetă sau semnătură", () => {
    const fals = `${MODEL_CERERE.title}`;
    const bloc = compuneCerere(plin({ probe: fals })).filter((item) => item.text === fals);
    expect(bloc.map((item) => item.style)).toEqual(["title", "body"]);
    expect(textul(plin({ fapta: '<img src=x onerror="a">$&' }))).toContain('<img src=x onerror="a">$&');
  });
  it("completarea de mână lasă doar numele și domiciliul ca linii", () => {
    const text = textul(plin({ deMana: true, nume: "", domiciliu: "" }));
    expect(text.match(/\.{40,}/g)).toHaveLength(2);
    expect(text).not.toContain(PROIECT);
  });
});

describe("perioadele", () => {
  const p = (inceput: string, sfarsit: string) => ({ ...perioada(1), inceput, sfarsit });
  const azi = "2026-12-29";
  it("resping datele de după cerere și intervalele inversate", () => {
    expect(problemePerioade([p("2020-01-01", "2026-01-01")], "", "2021-01-01", azi).erori).toEqual([
      "Perioada care se încheie la 01.01.2026 depășește data cererii, 01.01.2021.",
    ]);
    expect(problemePerioade([p("2020-01-02", "2020-01-01")], "", "2021-01-01", azi).erori[0]).toContain("se încheie înainte");
    expect(problemePerioade([{ ...p("2022-01-01", ""), prezent: true }], "", "2021-01-01", azi).erori).toHaveLength(1);
    expect(problemePerioade([p("2027-01-01", "")], "", "", azi).erori[0]).toContain("ziua de azi");
  });
  it("„până la data cererii” folosește data cererii", () => {
    expect(problemePerioade([{ ...p("2020-01-01", ""), prezent: true }], "2020-01-01", "2021-01-01", azi)).toEqual({ erori: [], avertismente: [] });
  });
  it("golurile și suprapunerile sunt numai semnalate", () => {
    const g = (...lista: ReturnType<typeof p>[]) => problemePerioade(lista, "2020-01-01", azi, azi);
    expect(g(p("2020-01-01", "2020-02-01"), p("2020-03-01", azi))).toEqual({ erori: [], avertismente: ["Lipsește perioada dintre 01.02.2020 și 01.03.2020."] });
    expect(g(p("2020-01-01", "2020-02-01"), p("2020-02-02", azi)).avertismente).toEqual([]);
    expect(g(p("2020-01-01", "2020-05-01"), p("2020-02-02", azi)).avertismente[0]).toContain("suprapune");
  });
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

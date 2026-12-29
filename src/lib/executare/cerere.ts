/**
 * Text of the rehabilitation request, on the skeleton of model 2. Pure: no storage, no network.
 * Every bracket of the model is replaced by what the reader typed or stays visible; nothing is
 * declared on the reader's behalf.
 */
import modele from "@/lib/schemas/executare-modele.json";
import { DATA_RUBRICA, INCOMPLET, semnatura } from "./documente";
import { dataCifre, durata, durataText } from "./filtre";

export const MODEL_CERERE = modele.find((model) => model.id === 2)!;

export interface Perioada {
  id: number;
  inceput: string;
  sfarsit: string;
  prezent: boolean;
  detaliu: string;
  /** Only for the work list: a period without a job. */
  faraServiciu?: boolean;
}

export const TEXTE = {
  instanta: "Instanța căreia îi adresezi cererea",
  nume: "Nume și prenume",
  domiciliu: "Domiciliul complet",
  hotarare: "Felul hotărârii",
  numarHotarare: "Numărul hotărârii",
  dataHotarare: "Data hotărârii",
  instantaFond: "Instanța de fond",
  dosar: "Numărul dosarului",
  definitivareMod: "Cum a rămas definitivă",
  definitivareData: "Data rămânerii definitive",
  fapta: "Fapta",
  incadrare: "Încadrarea juridică",
  pedeapsa: "Pedeapsa",
  executareMod: "Cum s-a încheiat executarea",
  executareData: "Data încheierii executării",
  executareDovada: "Dovada executării",
  temei: "Temeiul și durata termenului de reabilitare",
  calcul: "Calculul motivat al termenului",
  localitati: "Localitățile",
  munca: "Locurile de muncă și perioadele fără serviciu",
  alteFapte: "Situația privind alte fapte",
  cheltuieli: "Cheltuielile judiciare",
  civile: "Obligațiile civile",
  informatii: "Informații suplimentare",
  probe: "Probele",
  anexe: "Anexele",
} as const;
export type Camp = keyof typeof TEXTE;
type CampText = Exclude<Camp, "pedeapsa" | "localitati" | "munca">;

export type Cerere = Record<CampText, string> & {
  ani: string;
  luni: string;
  /** Name and address left as blank lines, to be filled in by hand. */
  deMana: boolean;
  data: string;
  localitati: Perioada[];
  munca: Perioada[];
};

export const perioada = (id: number): Perioada => ({ id, inceput: "", sfarsit: "", prezent: false, detaliu: "" });
export const cerereGoala = (): Cerere => ({
  ...(Object.fromEntries(
    Object.keys(TEXTE)
      .filter((key) => !["pedeapsa", "localitati", "munca"].includes(key))
      .map((key) => [key, ""]),
  ) as Record<CampText, string>),
  ani: "",
  luni: "",
  deMana: false,
  data: "",
  localitati: [perioada(1)],
  munca: [perioada(1)],
});

// eslint-disable-next-line no-control-regex
const curat = (value: string) => value.replace(/\r/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\n{2,}/g, "\n").trim();
const zi = (iso: string) => (/^\d{4}-\d\d-\d\d$/.test(iso) ? dataCifre(iso) : "");
const completa = (item: Perioada) => Boolean(item.inceput && (item.prezent || item.sfarsit) && (item.faraServiciu || curat(item.detaliu)));
export const areDate = (form: Cerere) => JSON.stringify(form) !== JSON.stringify(cerereGoala());

/** Fields still missing, in document order. Name and address do not count when left for paper. */
export function campuriLipsa(form: Cerere): Camp[] {
  return (Object.keys(TEXTE) as Camp[]).filter((key) => {
    if (form.deMana && (key === "nume" || key === "domiciliu")) return false;
    if (key === "informatii") return false;
    if (key === "pedeapsa") return durata(form.ani, form.luni) === null;
    if (key === "localitati" || key === "munca") return form[key].length === 0 || !form[key].every(completa);
    return !curat(form[key]);
  });
}

/** Problems in a list of periods: wrong order, future dates, overlaps and gaps from the end of the sentence until today. */
export function problemePerioade(lista: Perioada[], deLa: string, azi: string): string[] {
  const out: string[] = [];
  const plusZi = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);
  const valide = lista
    .filter((item) => item.inceput && (item.prezent || item.sfarsit))
    .map((item) => ({ inceput: item.inceput, sfarsit: item.prezent ? azi : item.sfarsit }));
  for (const item of valide) {
    if (item.sfarsit < item.inceput) out.push(`Perioada care începe la ${zi(item.inceput)} se încheie înainte de început.`);
    if (item.inceput > azi || item.sfarsit > azi) out.push(`Perioada care începe la ${zi(item.inceput)} are o dată în viitor.`);
  }
  if (out.length > 0 || valide.length === 0) return out;
  const ordonate = [...valide].sort((a, b) => a.inceput.localeCompare(b.inceput));
  if (deLa && ordonate[0].inceput > deLa) out.push(`Lipsește perioada dintre ${zi(deLa)} și ${zi(ordonate[0].inceput)}.`);
  let capat = ordonate[0].sfarsit;
  for (const item of ordonate.slice(1)) {
    if (item.inceput > plusZi(capat)) out.push(`Lipsește perioada dintre ${zi(capat)} și ${zi(item.inceput)}.`);
    else if (item.inceput < capat) out.push(`Perioada care începe la ${zi(item.inceput)} se suprapune cu cea anterioară.`);
    if (item.sfarsit > capat) capat = item.sfarsit;
  }
  if (capat < azi) out.push(`Lipsește perioada de după ${zi(capat)}.`);
  return out;
}

const LINIE = ".".repeat(60);
const listaText = (lista: Perioada[]) => {
  const scrise = lista.filter((item) => item.inceput || item.sfarsit || item.prezent || item.faraServiciu || curat(item.detaliu));
  if (scrise.length === 0) return "";
  return `\n${scrise
    .map((item) => {
      const interval = `${zi(item.inceput) || "[data de început]"} - ${item.prezent ? "prezent" : zi(item.sfarsit) || "[data de sfârșit]"}`;
      const detaliu = curat(item.detaliu);
      return `- ${interval}: ${item.faraServiciu ? `fără serviciu${detaliu ? ` (${detaliu})` : ""}` : detaliu || "[detalii]"}`;
    })
    .join("\n")}`;
};

/** Paragraphs of the document. With missing fields it is visibly marked as an incomplete draft. */
export function compuneCerere(form: Cerere): string[] {
  const t = (key: CampText) => curat(form[key]);
  const sau = (value: string, camp: string) => value || `[${camp}]`;
  const oricare = (...values: string[]) => values.some(Boolean);
  const luni = durata(form.ani, form.luni);
  // One entry per bracket of the model, in reading order; "" keeps the bracket.
  const valori = [
    t("instanta"),
    form.deMana ? LINIE : t("nume"),
    form.deMana ? LINIE : t("domiciliu"),
    oricare(t("hotarare"), t("numarHotarare"), form.dataHotarare, t("instantaFond"), t("dosar"))
      ? `${sau(t("hotarare"), "hotărârea")} nr. ${sau(t("numarHotarare"), "numărul")} din ${sau(zi(form.dataHotarare), "data")}, pronunțată de ${sau(t("instantaFond"), "instanța")} în dosarul nr. ${sau(t("dosar"), "numărul dosarului")}`
      : "",
    oricare(t("definitivareMod"), form.definitivareData) ? `${sau(t("definitivareMod"), "modalitatea")}, la data de ${sau(zi(form.definitivareData), "data")}` : "",
    luni === null ? "" : `${durataText(luni)} de închisoare`,
    oricare(t("fapta"), t("incadrare")) ? `${sau(t("fapta"), "fapta")}, ${sau(t("incadrare"), "încadrarea juridică")}` : "",
    oricare(t("executareMod"), form.executareData, t("executareDovada"))
      ? `${sau(t("executareMod"), "modalitatea")}, la data de ${sau(zi(form.executareData), "data")}, potrivit ${sau(t("executareDovada"), "dovada")}`
      : "",
    oricare(t("temei"), t("calcul")) ? `${sau(t("temei"), "temeiul și durata")}\n${sau(t("calcul"), "calculul")}` : "",
    listaText(form.localitati),
    listaText(form.munca),
    t("alteFapte"),
    t("cheltuieli"),
    t("civile"),
    t("informatii"),
    oricare(t("probe"), t("anexe")) ? `\nProbe: ${sau(t("probe"), "probele")}\nAnexe: ${sau(t("anexe"), "lista documentelor")}` : "",
  ];
  let index = 0;
  const text = MODEL_CERERE.paragraphs.map((paragraf) =>
    paragraf.replace(/ ?\[[^\]]+\]/g, (camp) => {
      const value = valori[index++];
      return value ? (value.startsWith("\n") ? value : `${camp.startsWith(" ") ? " " : ""}${value}`) : camp;
    }),
  );
  if (index !== valori.length) throw new Error("Model 2 no longer matches the form");
  // The optional paragraph is left out when the reader has nothing to add.
  const corp = t("informatii") ? text : text.filter((paragraf) => !paragraf.startsWith("Alte informații utile"));
  // A list ends without the full stop the model puts after the bracket.
  const curatat = corp.map((paragraf) => paragraf.replace(/([^\n]*\n- [\s\S]*)\.$/, "$1").replace(/\.\.$/, "."));
  const lipsa = campuriLipsa(form);
  const [destinatar, ...rest] = curatat;
  return [
    ...(lipsa.length > 0 ? [`${INCOMPLET}\nCâmpuri lipsă: ${lipsa.map((key) => TEXTE[key]).join("; ")}.`] : []),
    destinatar,
    MODEL_CERERE.title,
    ...rest,
    semnatura(form.data ? `Data ${zi(form.data)}` : DATA_RUBRICA),
  ];
}

/* Step 1: is the model suitable? */
export type Potrivire = Record<string, string>;
export const PEDEPSE: [string, string][] = [
  ["peste2", "Închisoare executată, mai mare de 2 ani"],
  ["max2", "Închisoare executată, de cel mult 2 ani"],
  ["suspendare", "Închisoare cu suspendare sub supraveghere"],
  ["amenda", "Amendă penală"],
  ["nustiu", "Nu știu"],
];
export const CONDITII: { id: string; text: string; bun: "da" | "nu"; stop: string }[] = [
  { id: "propriu", text: "Tu ești persoana condamnată și faci cererea în nume propriu?", bun: "da", stop: "Modelul este numai pentru persoana condamnată. Cererea făcută de altcineva, inclusiv după deces, trebuie pregătită separat." },
  { id: "una", text: "Cererea privește o singură condamnare?", bun: "da", stop: "La mai multe condamnări, termenul și documentele trebuie verificate împreună." },
  { id: "executata", text: "Pedeapsa a fost executată, fără să intervină prescripția executării?", bun: "da", stop: "Dacă pedeapsa nu a fost executată sau executarea s-a prescris, cererea trebuie adaptată." },
  { id: "alte", text: "Există alte condamnări, o altă infracțiune sau o procedură penală în curs?", bun: "nu", stop: "O altă faptă sau condamnare poate schimba termenul și condițiile." },
  { id: "straina", text: "Condamnarea a fost pronunțată în străinătate?", bun: "nu", stop: "La o condamnare străină trebuie verificat mai întâi efectul ei în România." },
  { id: "special", text: "Există un regim special, de exemplu faptă comisă în minorat, detențiune pe viață, grațiere, revocare, anulare sau amendă aplicată împreună cu închisoarea?", bun: "nu", stop: "Pentru un regim special trebuie pregătită o cerere adaptată." },
];
export function potrivire(raspunsuri: Potrivire): { lipsa: string[]; deDrept: boolean; motive: string[] } {
  const deDrept = ["max2", "suspendare", "amenda"].includes(raspunsuri.pedeapsa);
  const motive = raspunsuri.pedeapsa === "nustiu" ? ["Felul și durata pedepsei trebuie verificate în hotărâre."] : [];
  for (const item of CONDITII) {
    const raspuns = raspunsuri[item.id];
    if (raspuns === "nustiu") motive.push(`Ai răspuns „Nu știu” la întrebarea „${item.text}”`);
    else if (raspuns && raspuns !== item.bun) motive.push(item.stop);
  }
  return { lipsa: ["pedeapsa", ...CONDITII.map((item) => item.id)].filter((id) => !raspunsuri[id]), deDrept, motive };
}

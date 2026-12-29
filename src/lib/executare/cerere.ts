/**
 * Text of the rehabilitation request, on the rubrics of model 2. Pure: no storage, no network.
 * Every rubric holds exactly what the reader typed or stays visible as a hint; nothing is
 * declared, corrected or punctuated on the reader's behalf.
 */
import modele from "@/lib/schemas/executare-modele.json";
import { oprit, reabilitare } from "./calc";
import { corpul, DATA_RUBRICA, PROIECT, semnatura, type Bloc, type Model } from "./documente";
import { dataCifre, durata, durataText, filtreaza, intrebari, type Raspunsuri } from "./filtre";

export const MODEL_CERERE = (modele as Model[]).find((model) => model.id === 2)!;

export interface Perioada {
  id: number;
  inceput: string;
  sfarsit: string;
  /** The period goes on until the date of the request. */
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
  executareMod: "Modul de executare a pedepsei principale",
  executareData: "Data încheierii executării",
  executareDovada: "Dovada executării",
  data: "Data cererii",
  localitati: "Localitățile",
  munca: "Locurile de muncă și perioadele fără serviciu",
  temei: "Temeiul legal și durata termenului",
  calcul: "Calculul termenului",
  alteFapte: "Declarația privind săvârșirea altor infracțiuni",
  cheltuieli: "Situația cheltuielilor judiciare",
  civile: "Situația obligațiilor civile",
  informatii: "Informații suplimentare",
  probe: "Probele",
  anexe: "Anexele",
} as const;
export type Camp = keyof typeof TEXTE;
export type CampText = Exclude<Camp, "pedeapsa" | "localitati" | "munca">;

/** How the main sentence was served. */
export type ModExecutare = "" | "integral" | "conditionata" | "alt" | "nustiu";
export const MODURI: [Exclude<ModExecutare, "">, string][] = [
  ["integral", "Executare integrală"],
  ["conditionata", "Liberare condiționată"],
  ["alt", "Alt mod"],
  ["nustiu", "Nu știu"],
];

export type Cerere = Record<CampText, string> & {
  ani: string;
  luni: string;
  /** `executareMod` holds the reader's own words only for "alt". */
  mod: ModExecutare;
  /** Name and address left as blank lines, to be filled in by hand. */
  deMana: boolean;
  /** Answers to the calculator questions that step 1 does not ask. */
  verificare: Raspunsuri;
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
  mod: "",
  deMana: false,
  verificare: {},
  localitati: [perioada(1)],
  munca: [perioada(1)],
});

// Only the outer spaces go; punctuation, abbreviations and paragraphs stay as typed.
// eslint-disable-next-line no-control-regex
const curat = (value: string) => value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const zi = (iso: string) => (/^\d{4}-\d\d-\d\d$/.test(iso) ? dataCifre(iso) : "");
const completa = (item: Perioada) => Boolean(item.inceput && (item.prezent || item.sfarsit) && (item.faraServiciu || curat(item.detaliu)));
export const areDate = (form: Cerere) => JSON.stringify(form) !== JSON.stringify(cerereGoala());
const modText = (form: Cerere) =>
  form.mod === "alt" ? curat(form.executareMod) : form.mod === "integral" || form.mod === "conditionata" ? MODURI.find(([mod]) => mod === form.mod)![1] : "";

/** Fields still missing, in document order. Name and address do not count when left for paper. */
export function campuriLipsa(form: Cerere): Camp[] {
  return (Object.keys(TEXTE) as Camp[]).filter((key) => {
    if (form.deMana && (key === "nume" || key === "domiciliu")) return false;
    if (key === "informatii") return false;
    if (key === "pedeapsa") return durata(form.ani, form.luni) === null;
    if (key === "executareMod") return !modText(form);
    if (key === "localitati" || key === "munca") return form[key].length === 0 || !form[key].every(completa);
    return !curat(form[key]);
  });
}

/* Is the term fulfilled on the date of the request? */
const TIP = "inchisoare";
/** Calculator questions already settled by step 1 or by `mod`; the others are asked in step 2. */
const DIN_PASUL_1: Raspunsuri = {
  major: "da",
  straina: "nu",
  gratiere: "nu",
  viata: "nu",
  multiple: "nu",
  "amenda-inchisoare": "nu",
  prescrisa: "nu",
  "alta-fapta": "nu",
  revocare: "nu",
};
const raspunsuriCalcul = (form: Cerere): Raspunsuri => ({
  ...form.verificare,
  ...DIN_PASUL_1,
  conditionata: form.mod === "conditionata" ? "da" : form.mod === "integral" ? "nu" : undefined,
});
export const intrebariRamase = (form: Cerere) =>
  intrebari("reabilitare", TIP, raspunsuriCalcul(form)).filter((item) => item.id !== "conditionata" && !(item.id in DIN_PASUL_1));

export interface Termen {
  stare: "neverificabil" | "inainte" | "limita" | "dupa";
  mesaj: string;
  /** Why the term could not be checked. */
  motive: string[];
}
/** Uses the formula and the limits of the calculator. Reached only after step 1 found nothing special. */
export function verificaTermen(form: Cerere): Termen {
  const motive: string[] = [];
  const luni = durata(form.ani, form.luni);
  if (luni === null) motive.push("Lipsește durata pedepsei.");
  if (form.mod === "alt" || form.mod === "nustiu") motive.push("Modul de executare trebuie verificat în acte.");
  if (!form.mod) motive.push("Lipsește modul de executare.");
  if (!zi(form.executareData)) motive.push("Lipsește data încheierii executării.");
  if (!zi(form.data)) motive.push("Lipsește data cererii.");
  if (zi(form.executareData) && zi(form.definitivareData) && form.executareData < form.definitivareData)
    motive.push("Data încheierii executării este anterioară rămânerii definitive.");
  const filtru = filtreaza("reabilitare", TIP, raspunsuriCalcul(form));
  if (filtru.lipsa.some((id) => id !== "conditionata")) motive.push("Nu ai răspuns la toate întrebările despre termen.");
  motive.push(...filtru.motive.map((motiv) => motiv.text));
  if (motive.length === 0) {
    const rezultat = reabilitare({ tip: TIP, luni: luni!, start: form.executareData, simplu: filtru.simplu });
    if (!oprit(rezultat) && rezultat.procedura === "judecătorească") {
      const data = zi(rezultat.reper);
      if (form.data < rezultat.reper)
        return {
          stare: "inainte",
          mesaj: `La data cererii, termenul de reabilitare nu pare împlinit. Potrivit datelor introduse, acesta se împlinește la ${data}. Verifică data înainte de depunere.`,
          motive,
        };
      if (form.data === rezultat.reper)
        return { stare: "limita", mesaj: `Data cererii coincide cu data estimată a împlinirii termenului, ${data}. Verifică data înainte de depunere.`, motive };
      return { stare: "dupa", mesaj: `Data estimată a împlinirii termenului este ${data}. Instanța verifică și celelalte condiții.`, motive };
    }
    motive.push(oprit(rezultat) ? rezultat.motiv : "Durata introdusă ține de reabilitarea de drept.");
  }
  return { stare: "neverificabil", mesaj: "Termenul nu poate fi verificat automat pentru această situație.", motive };
}
/** Only a complete request whose estimated term has passed is exported without the draft mark. */
export const esteProiect = (form: Cerere) => campuriLipsa(form).length > 0 || verificaTermen(form).stare !== "dupa";

export interface ProblemePerioade {
  /** Impossible dates: they stop the form. */
  erori: string[];
  /** Overlaps and gaps from the end of the sentence until the request. */
  avertismente: string[];
}
/** Checks a list against the date of the request, or against today while that date is missing. */
export function problemePerioade(lista: Perioada[], deLa: string, dataCererii: string, azi: string): ProblemePerioade {
  const limita = dataCererii || azi;
  const numeLimita = dataCererii ? `data cererii, ${zi(dataCererii)}` : `ziua de azi, ${zi(azi)}`;
  const erori: string[] = [];
  const avertismente: string[] = [];
  const plusZi = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);
  for (const item of lista) {
    const sfarsit = item.prezent ? "" : item.sfarsit;
    if (item.inceput && sfarsit && sfarsit < item.inceput) erori.push(`Perioada care începe la ${zi(item.inceput)} se încheie înainte de început.`);
    if (item.inceput > limita) erori.push(`Perioada care începe la ${zi(item.inceput)} începe după ${numeLimita}.`);
    else if (sfarsit > limita) erori.push(`Perioada care se încheie la ${zi(sfarsit)} depășește ${numeLimita}.`);
  }
  const valide = lista
    .filter((item) => item.inceput && (item.prezent || item.sfarsit))
    .map((item) => ({ inceput: item.inceput, sfarsit: item.prezent ? limita : item.sfarsit }));
  if (erori.length > 0 || valide.length === 0) return { erori, avertismente };
  const ordonate = [...valide].sort((a, b) => a.inceput.localeCompare(b.inceput));
  if (deLa && ordonate[0].inceput > deLa) avertismente.push(`Lipsește perioada dintre ${zi(deLa)} și ${zi(ordonate[0].inceput)}.`);
  let capat = ordonate[0].sfarsit;
  for (const item of ordonate.slice(1)) {
    if (item.inceput > plusZi(capat)) avertismente.push(`Lipsește perioada dintre ${zi(capat)} și ${zi(item.inceput)}.`);
    else if (item.inceput < capat) avertismente.push(`Perioada care începe la ${zi(item.inceput)} se suprapune cu cea anterioară.`);
    if (item.sfarsit > capat) capat = item.sfarsit;
  }
  if (capat < limita) avertismente.push(`Lipsește perioada de după ${zi(capat)}.`);
  return { erori, avertismente };
}

/** The word before a number, unless the reader typed it. */
const cuNr = (prefix: string, value: string) => (/^\d/.test(value) ? `${prefix} ${value}` : value);
const LINIE = ".".repeat(60);
const listaText = (lista: Perioada[], dataCererii: string) =>
  lista
    .filter((item) => item.inceput || item.sfarsit || item.prezent || item.faraServiciu || curat(item.detaliu))
    .map((item) => {
      const sfarsit = item.prezent ? `data cererii${zi(dataCererii) ? ` (${zi(dataCererii)})` : ""}` : zi(item.sfarsit) || "[data de sfârșit]";
      const detaliu = curat(item.detaliu);
      return `- ${zi(item.inceput) || "[data de început]"} - ${sfarsit}: ${item.faraServiciu ? `fără serviciu${detaliu ? ` (${detaliu})` : ""}` : detaliu || "[detalii]"}`;
    })
    .join("\n");

/** Blocks of the document, shared by the preview, Word and PDF. */
export function compuneCerere(form: Cerere): Bloc[] {
  const t = (key: CampText) => curat(form[key]);
  /** Parts of one rubric; a missing part keeps its own hint once another one is filled in. */
  const parti = (separator: string, ...items: [string, string][]) =>
    items.some(([value]) => value) ? items.map(([value, camp]) => value || `[${camp}]`).join(separator) : "";
  const luni = durata(form.ani, form.luni);
  const valori: Record<string, string> = {
    "Numele și prenumele solicitantului": form.deMana ? LINIE : t("nume"),
    Domiciliul: form.deMana ? LINIE : t("domiciliu"),
    "Hotărârea de condamnare": parti(", ", [t("hotarare"), "felul hotărârii"], [cuNr("nr.", t("numarHotarare")), "numărul"], [zi(form.dataHotarare), "data"]),
    "Instanța și numărul dosarului": parti(", ", [t("instantaFond"), "instanța de fond"], [cuNr("dosar nr.", t("dosar")), "numărul dosarului"]),
    "Rămânerea definitivă a hotărârii": parti("\n", [t("definitivareMod"), "modalitatea"], [zi(form.definitivareData), "data"]),
    "Pedeapsa aplicată": luni === null ? "" : `Închisoare, ${durataText(luni)}`,
    "Fapta și încadrarea juridică": parti("\n", [t("fapta"), "fapta"], [t("incadrare"), "încadrarea juridică"]),
    "Modul de executare a pedepsei principale": modText(form),
    "Data încheierii executării": zi(form.executareData),
    "Dovada executării": t("executareDovada"),
    "Temeiul legal și calculul termenului": parti("\n", [t("temei"), "temeiul și durata"], [t("calcul"), "calculul"]),
    "Localitățile în care am locuit": listaText(form.localitati, form.data),
    "Locurile de muncă și perioadele fără serviciu": listaText(form.munca, form.data),
    "Declarația privind săvârșirea altor infracțiuni": t("alteFapte"),
    "Situația cheltuielilor judiciare": t("cheltuieli"),
    "Situația obligațiilor civile": t("civile"),
    "Informații utile pentru identificarea dosarului și soluționarea cererii": t("informatii"),
    "Probele solicitate": t("probe"),
    Anexe: t("anexe"),
  };
  const [destinatar, ...model] = corpul(MODEL_CERERE);
  const etichete = model.filter((bloc) => bloc.style === "label").map((bloc) => bloc.text);
  if (etichete.join("|") !== Object.keys(valori).join("|")) throw new Error("Model 2 no longer matches the form");
  const corp = model.flatMap((bloc, index): Bloc[] => {
    const eticheta = bloc.style === "label" ? bloc.text : bloc.style === "hint" ? model[index - 1].text : "";
    // The optional rubric is left out when the reader has nothing to add.
    if (eticheta.startsWith("Informații utile") && !valori[eticheta]) return [];
    return [bloc.style === "hint" ? { text: valori[eticheta] || bloc.text, style: "body" } : { text: bloc.text, style: bloc.style }];
  });
  const lipsa = campuriLipsa(form);
  const termen = verificaTermen(form);
  const antet: Bloc[] = esteProiect(form)
    ? [
        { text: PROIECT, style: "heading" },
        ...(termen.stare === "dupa" ? [] : [{ text: termen.mesaj, style: "body" as const }]),
        ...(lipsa.length > 0 ? [{ text: `Câmpuri lipsă: ${lipsa.map((key) => TEXTE[key]).join("; ")}.`, style: "body" as const }] : []),
      ]
    : [];
  return [
    ...antet,
    { text: t("instanta") ? `Către ${t("instanta")}` : destinatar.text, style: "body" },
    { text: MODEL_CERERE.title, style: "title" },
    ...corp,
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

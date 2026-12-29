/**
 * Applicability questions of the four calculators. Every condition of the approved document is
 * asked explicitly, with no preselected answer; `simplu` is computed here and is true only when
 * every question that applies has a compatible answer. A missing answer never counts as "Nu".
 */
export type Raspuns = "da" | "nu" | "nustiu";
export type Raspunsuri = Record<string, Raspuns | undefined>;
export type Instrument = "liberare" | "reabilitare" | "contopire" | "prescriptie";

export interface Intrebare {
  id: string;
  text: string;
  /** The answer that lets the calculation continue; "oricare" = both Da and Nu do. */
  bun: "da" | "nu" | "oricare";
  /** Why the opposite answer stops the calculation. */
  stop: string;
  /** Where the fact can be checked. */
  act: string;
  /** Shown only for these values of `tip`. */
  tip?: string[];
  /** Shown only after this answer to another question. */
  dupa?: { id: string; raspuns: Raspuns };
  /** Heading shown before the first question of a group. */
  grup?: string;
}

const HOTARARE = "hotărârea definitivă";
const FISA = "fișa cu situația executării, de la penitenciar";

const major: Intrebare = {
  id: "major",
  text: "Persoana era majoră la data tuturor faptelor?",
  bun: "da",
  stop: "Pentru faptele comise în timpul minoratului se aplică reguli diferite.",
  act: HOTARARE,
};
const regim: Intrebare = {
  id: "regim",
  text: "Condamnarea este stabilită numai potrivit Codului penal în vigoare de la 1 februarie 2014?",
  bun: "da",
  stop: "Legea anterioară sau regulile tranzitorii pot schimba calculul.",
  act: `${HOTARARE}, partea privind legea aplicată`,
};
const masuri: Intrebare = {
  id: "masuri",
  text: "Hotărârea cuprinde o măsură educativă sau o măsură de siguranță?",
  bun: "nu",
  stop: "Măsurile educative și măsurile de siguranță au un regim separat.",
  act: HOTARARE,
};
const straina: Intrebare = {
  id: "straina",
  text: "Există o hotărâre străină care trebuie luată în calcul?",
  bun: "nu",
  stop: "Efectul hotărârii străine în România trebuie clarificat înainte de calcul.",
  act: "hotărârea străină și actele privind recunoașterea ei",
};
const gratiere: Intrebare = {
  id: "gratiere",
  text: "A intervenit o grațiere, totală sau parțială?",
  bun: "nu",
  stop: "Grațierea schimbă durata sau data de la care se calculează.",
  act: "actul de grațiere și mențiunile de executare",
};
const viata: Intrebare = {
  id: "viata",
  text: "Este vorba despre detențiune pe viață, inclusiv comutată sau înlocuită cu închisoare?",
  bun: "nu",
  stop: "Detențiunea pe viață are reguli proprii, inclusiv după comutare sau înlocuire.",
  act: HOTARARE,
};
const zile: Intrebare = {
  id: "zile",
  text: "Pedeapsa cuprinde și un număr de zile, pe lângă ani și luni?",
  bun: "nu",
  stop: "Zilele distincte nu pot fi ignorate și cer un calcul individual.",
  act: `${HOTARARE} și mandatul de executare`,
};
const INCHISOARE = ["inchisoare"];
const CU_DURATA = ["inchisoare", "suspendare"];

export const INTREBARI: Record<Instrument, Intrebare[]> = {
  liberare: [
    major,
    regim,
    masuri,
    straina,
    gratiere,
    viata,
    {
      id: "aceeasi-zi",
      text: "Toate cifrele sunt din evidența penitenciarului și arată situația din aceeași zi?",
      bun: "da",
      stop: "Cifrele din date sau surse diferite nu pot fi adunate.",
      act: FISA,
    },
    {
      id: "dublare",
      text: "Zilele recunoscute suplimentar sau arestul apar de două ori în cifrele introduse?",
      bun: "nu",
      stop: "Aceleași zile nu pot fi numărate de două ori. Cere defalcarea lor.",
      act: FISA,
    },
    {
      id: "mandate",
      text: "Există mandate de executare neclarificate?",
      bun: "nu",
      stop: "Un alt mandat poate schimba durata totală și fracția.",
      act: "mandatele de executare și fișa de la penitenciar",
    },
    {
      id: "disputa",
      text: "Există perioade de detenție sau zile câștigate în dispută?",
      bun: "nu",
      stop: "Perioadele în dispută trebuie lămurite înainte de calcul.",
      act: FISA,
    },
    {
      id: "intreruperi",
      text: "Există întreruperi ale executării care nu apar încă în fișă?",
      bun: "nu",
      stop: "Timpul întreruperii nu se socotește ca pedeapsă executată și trebuie operat în fișă.",
      act: "hotărârea de întrerupere și fișa de la penitenciar",
    },
    {
      id: "reinnoire",
      text: "Este încă în curs un termen stabilit de instanță pentru reînnoirea cererii?",
      bun: "nu",
      stop: "Termenul de reînnoire trebuie verificat separat de fracție.",
      act: "hotărârea prin care a fost respinsă cererea anterioară",
    },
  ],
  reabilitare: [
    major,
    regim,
    masuri,
    straina,
    gratiere,
    { ...viata, tip: CU_DURATA },
    { ...zile, tip: CU_DURATA },
    {
      id: "multiple",
      text: "Există mai multe condamnări?",
      bun: "nu",
      stop: "La condamnări succesive contează pedeapsa cea mai grea și executarea ultimei pedepse.",
      act: "toate hotărârile de condamnare",
    },
    {
      id: "amenda-inchisoare",
      text: "S-au aplicat împreună amendă și închisoare?",
      bun: "nu",
      stop: "Când există și amendă, și închisoare, trebuie verificată executarea fiecăreia.",
      act: `${HOTARARE} și dovezile de executare`,
    },
    {
      id: "prescrisa",
      text: "Executarea pedepsei s-a prescris sau s-a invocat prescripția?",
      bun: "nu",
      stop: "La prescripție termenul de reabilitare pornește de la alt moment.",
      act: "hotărârea sau actele privind prescripția executării",
    },
    {
      id: "alta-fapta",
      text: "Există o altă infracțiune sau o procedură penală nouă, neclarificată?",
      bun: "nu",
      stop: "O altă infracțiune poate împiedica împlinirea termenului.",
      act: "certificatul de cazier și actele din celălalt dosar",
    },
    {
      id: "revocare",
      text: "S-a dispus ori s-a cerut revocarea sau anularea suspendării ori a liberării condiționate?",
      bun: "nu",
      stop: "Revocarea sau anularea schimbă modul în care se execută pedeapsa.",
      act: "sesizarea și hotărârea privind revocarea sau anularea",
      tip: CU_DURATA,
    },
    {
      id: "amanare-aplicare",
      text: "Hotărârea vorbește despre amânarea aplicării pedepsei, nu despre suspendare sub supraveghere?",
      bun: "nu",
      stop: "Amânarea aplicării pedepsei nu este același lucru cu suspendarea sub supraveghere.",
      act: HOTARARE,
      tip: ["suspendare"],
    },
    {
      id: "conditionata",
      text: "A existat liberare condiționată?",
      bun: "oricare",
      stop: "",
      act: "hotărârea de liberare condiționată",
      tip: INCHISOARE,
    },
    {
      id: "considerata",
      text: "Data introdusă este data la care pedeapsa s-a considerat executată, nu ziua ieșirii din penitenciar?",
      bun: "da",
      stop: "Ziua ieșirii din penitenciar nu este, de regulă, data la care pedeapsa se consideră executată.",
      act: "hotărârea de liberare condiționată și data sfârșitului supravegherii",
      tip: INCHISOARE,
      dupa: { id: "conditionata", raspuns: "da" },
    },
    {
      id: "integral",
      text: "Amenda a fost achitată integral?",
      bun: "da",
      stop: "Termenul pornește de la achitarea integrală sau de la stingerea executării în alt mod.",
      act: "chitanțele sau ordinele de plată",
      tip: ["amenda"],
    },
    {
      id: "dovada",
      text: "Ai un document care confirmă data introdusă?",
      bun: "da",
      stop: "Fără un reper verificabil, data calculată nu ar fi sigură.",
      act: "dovada plății, a executării sau a încheierii supravegherii",
    },
  ],
  contopire: [
    major,
    regim,
    masuri,
    straina,
    gratiere,
    viata,
    zile,
    {
      id: "individuale",
      text: "Ai introdus pedepse individuale, stabilite pentru câte o singură infracțiune?",
      bun: "da",
      stop: "O pedeapsă rezultantă conține deja un spor și nu poate fi folosită în formulă.",
      act: "dispozitivul fiecărei hotărâri",
    },
    {
      id: "mixte",
      text: "Printre pedepse există și amenda penală?",
      bun: "nu",
      stop: "Pedepsele mixte au altă regulă de calcul.",
      act: "dispozitivul fiecărei hotărâri",
    },
    {
      id: "recidiva",
      text: "Una dintre hotărâri reține recidiva?",
      bun: "nu",
      stop: "Recidiva se sancționează după alte reguli decât concursul de infracțiuni.",
      act: "hotărârile și fișa de cazier",
    },
    {
      id: "intermediara",
      text: "Una dintre hotărâri reține pluralitatea intermediară?",
      bun: "nu",
      stop: "Pluralitatea intermediară cere un calcul individual.",
      act: "hotărârile și datele la care au rămas definitive",
    },
    {
      id: "spor",
      text: "Există un spor anterior care nu a fost descontopit?",
      bun: "nu",
      stop: "Sporul anterior trebuie separat de pedepsele individuale înainte de calcul.",
      act: "hotărârea de contopire anterioară",
    },
    {
      id: "revocari",
      text: "A fost revocată sau anulată o suspendare, o amânare ori o liberare condiționată?",
      bun: "nu",
      stop: "Revocarea sau anularea poate adăuga alte pedepse și reguli.",
      act: "hotărârea de revocare sau de anulare",
    },
    {
      id: "legi",
      text: "Pedepsele au fost stabilite potrivit unor legi penale diferite?",
      bun: "nu",
      stop: "Legea aplicabilă trebuie stabilită înainte de contopire.",
      act: "hotărârile, partea privind legea aplicată",
    },
  ],
  prescriptie: [
    {
      id: "imprescriptibila",
      text: "Condamnarea privește genocid, infracțiuni contra umanității sau de război, omor, omor calificat ori o infracțiune intenționată urmată de moartea victimei?",
      bun: "nu",
      stop: "Potrivit art. 161 Cod penal, prescripția nu înlătură executarea pedepselor principale pentru aceste infracțiuni. Trebuie verificată și legea aplicabilă în timp.",
      act: `${HOTARARE}, încadrarea juridică și data faptei`,
    },
    major,
    regim,
    masuri,
    straina,
    gratiere,
    { ...viata, tip: INCHISOARE },
    { ...zile, tip: INCHISOARE },
    {
      id: "inceputa",
      text: "A început executarea, inclusiv printr-o plată parțială?",
      bun: "nu",
      stop: "Începerea executării întrerupe cursul prescripției.",
      act: "dovezile de plată, mandatul și evidența executării",
    },
    {
      id: "inlocuire",
      text: "Amenda a fost înlocuită cu muncă în folosul comunității sau cu închisoare?",
      bun: "nu",
      stop: "Înlocuirea amenzii poate întrerupe termenul sau îi poate schimba durata și începutul.",
      act: "hotărârea de înlocuire",
      tip: ["amenda"],
    },
    {
      id: "noua",
      text: "A fost săvârșită o nouă infracțiune după condamnare?",
      bun: "nu",
      stop: "O nouă infracțiune întrerupe cursul prescripției.",
      act: "certificatul de cazier și actele din celălalt dosar",
    },
    {
      id: "suspendari",
      text: "A existat o suspendare, o întrerupere sau o amânare a executării?",
      bun: "nu",
      stop: "Aceste situații pot suspenda sau schimba cursul termenului.",
      act: "hotărârile din dosarul de executare",
    },
    {
      id: "sustragere",
      text: "Persoana s-a sustras după începerea executării?",
      bun: "nu",
      stop: "Sustragerea după începerea executării face să curgă un nou termen.",
      act: "evidența executării și procesele-verbale",
    },
    {
      id: "revocari",
      text: "A existat o revocare sau o anulare?",
      bun: "nu",
      stop: "După revocare sau anulare, termenul pornește de la rămânerea definitivă a acelei hotărâri.",
      act: "hotărârea de revocare sau de anulare",
    },
    {
      id: "internationale",
      text: "Există mandate ori proceduri internaționale, de exemplu mandat european de arestare sau extrădare?",
      bun: "nu",
      stop: "Efectul acestor proceduri asupra termenului trebuie verificat pe acte.",
      act: "mandatul, cererea de extrădare și datele transmiterii lor",
    },
    {
      id: "modificari",
      text: "Pedeapsa a fost modificată după condamnare, de exemplu prin contopire?",
      bun: "nu",
      stop: "Modificarea pedepsei poate schimba durata termenului.",
      act: "hotărârea prin care a fost modificată pedeapsa",
    },
    {
      id: "necunoscute",
      text: "Există acte de executare al căror efect nu îl cunoști?",
      bun: "nu",
      stop: "Orice act cu efect necunoscut poate schimba calculul.",
      act: "dosarul de executare",
    },
  ],
};

/** A set of questions and the reason given for a "Not sure" answer; the English pages have their own. */
export interface SetIntrebari {
  lista: Record<Instrument, Intrebare[]>;
  nesigur: (intrebare: string) => string;
}
export const SET_RO: SetIntrebari = { lista: INTREBARI, nesigur: (text) => `Ai răspuns „Nu știu” la întrebarea „${text}”` };

/** The questions that apply to the chosen situation. */
export const intrebari = (instrument: Instrument, tip: string, raspunsuri: Raspunsuri, set = SET_RO): Intrebare[] =>
  set.lista[instrument].filter(
    (item) => (!item.tip || item.tip.includes(tip)) && (!item.dupa || raspunsuri[item.dupa.id] === item.dupa.raspuns),
  );

export interface Motiv {
  id: string;
  text: string;
  act: string;
}
export interface Filtru {
  lipsa: string[];
  motive: Motiv[];
  /** True only when every applicable question has a compatible answer. */
  simplu: boolean;
}

export function filtreaza(instrument: Instrument, tip: string, raspunsuri: Raspunsuri, set = SET_RO): Filtru {
  const lipsa: string[] = [];
  const motive: Motiv[] = [];
  for (const item of intrebari(instrument, tip, raspunsuri, set)) {
    const raspuns = raspunsuri[item.id];
    if (raspuns !== "da" && raspuns !== "nu" && raspuns !== "nustiu") lipsa.push(item.id);
    else if (raspuns === "nustiu") motive.push({ id: item.id, text: set.nesigur(item.text), act: item.act });
    else if (item.bun !== "oricare" && raspuns !== item.bun) motive.push({ id: item.id, text: item.stop, act: item.act });
  }
  return { lipsa, motive, simplu: lipsa.length === 0 && motive.length === 0 };
}

/** Whole non-negative number written with digits only; null for anything else, including an empty field. */
export const intreg = (text: string): number | null => (/^\d{1,6}$/.test(text.trim()) ? Number(text.trim()) : null);

/** Years and months as 12 x years + months; null when a field is empty or out of range. */
export function durata(ani: string, luni: string): number | null {
  const a = intreg(ani);
  const l = intreg(luni);
  return a === null || l === null || l > 11 || a * 12 + l === 0 ? null : a * 12 + l;
}

export const dataCifre = (iso: string) => iso.split("-").reverse().join(".");
const parte = (n: number, unu: string, multe: string) => (n === 0 ? "" : n === 1 ? `1 ${unu}` : `${n} ${n >= 20 ? "de " : ""}${multe}`);
/** 41 months, 10 days -> "3 ani, 5 luni și 10 zile". */
export function durataText(luni: number, zile = 0): string {
  const parti = [parte(Math.floor(luni / 12), "an", "ani"), parte(luni % 12, "lună", "luni"), parte(zile, "zi", "zile")].filter(Boolean);
  if (parti.length === 0) return "0 luni";
  return parti.length === 1 ? parti[0] : `${parti.slice(0, -1).join(", ")} și ${parti.at(-1)}`;
}
export const zileText = (n: number) => (n === 1 ? "1 zi" : `${n.toLocaleString("ro-RO")} ${n === 0 || (n % 100 > 0 && n % 100 < 20) ? "" : "de "}zile`);

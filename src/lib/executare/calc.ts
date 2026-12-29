/**
 * Pure formulas of the four calculators, ported 1:1 from the reference module of the approved
 * document (content/executare-pedepse/sursa.md, section 6). They never decide whether a case is
 * simple: `simplu` comes only from src/lib/executare/filtre.ts, after complete and compatible answers.
 */
export interface Oprire {
  manual: true;
  motiv: string;
}

/** True when the formula refused to calculate. */
export const oprit = (x: object): x is Oprire => "manual" in x;

const int = (x: unknown, min: number, max: number): x is number => Number.isSafeInteger(x) && (x as number) >= min && (x as number) <= max;
const stop = (motiv: string): Oprire => ({ manual: true, motiv });
/** The result month lacks the starting day, e.g. 29 February plus three years. */
export const MOTIV_ZI = "Luna finală nu are ziua corespunzătoare. Verifică data individual.";
const review = () => stop("Situația necesită verificarea actelor. Nu pot calcula automat un reper sigur.");

function data(iso: string, luni: number): Oprire | { luni: number; reper: string } {
  if (typeof iso !== "string" || !/^\d{4}-\d\d-\d\d$/.test(iso)) return review();
  const d = new Date(iso + "T00:00:00Z");
  if (!Number.isFinite(+d) || d.toISOString().slice(0, 10) !== iso || iso < "2014-02-01" || iso > "2100-12-31") return review();
  const zi = d.getUTCDate();
  d.setUTCMonth(d.getUTCMonth() + luni);
  if (d.getUTCDate() !== zi) return stop(MOTIV_ZI);
  d.setUTCDate(zi - 1);
  return { luni, reper: d.toISOString().slice(0, 10) };
}

export type TipReabilitare = "amenda" | "inchisoare" | "suspendare";
export interface Reabilitare {
  luni: number;
  reper: string;
  ani: number;
  procedura: "de drept" | "judecătorească";
}
export function reabilitare({ tip, luni, start, simplu }: { tip: TipReabilitare; luni?: number; start: string; simplu: boolean }): Oprire | Reabilitare {
  if (simplu !== true) return review();
  let ani: number;
  if (tip === "amenda") ani = 3;
  else if (tip === "suspendare" && int(luni, 1, 36)) ani = 3;
  else if (tip === "inchisoare" && int(luni, 1, 360)) ani = luni <= 24 ? 3 : luni <= 60 ? 4 : luni <= 120 ? 5 : 7;
  else return review();
  const r = data(start, ani * 12);
  return oprit(r) ? r : { ...r, ani, procedura: ani === 3 ? "de drept" : "judecătorească" };
}

export function prescriptie({ tip, luni, start, simplu }: { tip: "amenda" | "inchisoare"; luni?: number; start: string; simplu: boolean }) {
  if (simplu !== true) return review();
  if (tip === "amenda") return data(start, 36);
  if (tip === "inchisoare" && int(luni, 1, 360)) return data(start, luni > 180 ? 240 : Math.min(180, 60 + luni));
  return review();
}

export interface Contopire {
  baza: number;
  rest: number;
  sporLuni: number;
  sporZile: number;
  totalLuni: number;
  totalZile: number;
}
export function contopire({ pedepse, simplu }: { pedepse: number[]; simplu: boolean }): Oprire | Contopire {
  if (simplu !== true || !Array.isArray(pedepse) || pedepse.length < 2 || pedepse.length > 100 || !Array.from(pedepse).every((x) => int(x, 1, 360)))
    return review();
  const baza = Math.max(...pedepse),
    rest = pedepse.reduce((a, b) => a + b, 0) - baza;
  const sporLuni = Math.floor(rest / 3),
    sporZile = (rest % 3) * 10;
  if (baza + rest / 3 > 360) return review();
  return { baza, rest, sporLuni, sporZile, totalLuni: baza + sporLuni, totalZile: sporZile };
}

export interface Liberare {
  fractie: string;
  fractieMinima: string;
  prag: number;
  minim: number;
  restPrag: number;
  restMinim: number;
  ramase: number;
}
export function liberare({
  total,
  efectiv,
  credit,
  peste10,
  senior,
  simplu,
}: {
  total: number;
  efectiv: number;
  credit: number;
  peste10: boolean;
  senior: boolean;
  simplu: boolean;
}): Oprire | Liberare {
  if (
    simplu !== true ||
    !int(total, 1, 10958) ||
    !int(efectiv, 0, total) ||
    !int(credit, 0, total - efectiv) ||
    typeof peste10 !== "boolean" ||
    typeof senior !== "boolean"
  )
    return review();
  if ((peste10 && total < 3653) || (!peste10 && total > 3653) || total > 9739) return review();
  // Zona plafonului de 20 de ani se examinează individual.
  const [a, b, c, d] = senior ? (peste10 ? [2, 3, 1, 2] : [1, 2, 1, 3]) : peste10 ? [3, 4, 2, 3] : [2, 3, 1, 2];
  const prag = Math.ceil((total * a) / b),
    minim = Math.ceil((total * c) / d);
  const restPrag = Math.max(0, prag - efectiv - credit),
    restMinim = Math.max(0, minim - efectiv);
  return { fractie: a + "/" + b, fractieMinima: c + "/" + d, prag, minim, restPrag, restMinim, ramase: Math.max(restPrag, restMinim) };
}

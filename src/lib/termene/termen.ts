// Calculul termenelor procedurale pe luni (art. 269 CPP), independent de interfață.
// Zilele nelucrătoare din interiorul termenului nu se adaugă; contează numai ziua în care se împlinește.
import { CalendarNeacoperit, sarbatoare } from "./sarbatori";
import { PUNTI, punteLa, type Punte } from "./punti";

const DAY = 86_400_000;
const date = (iso: string) => new Date(iso + "T00:00:00Z");
const iso = (value: Date) => value.toISOString().slice(0, 10);

export const adaugaZile = (data: string, zile: number) => iso(new Date(date(data).getTime() + zile * DAY));
/** Zile calendaristice de la `de` până la `pana` (negativ dacă `pana` a trecut). */
export const zileIntre = (de: string, pana: string) => Math.round((date(pana).getTime() - date(de).getTime()) / DAY);

const ZILE = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];
export const ziuaSaptamanii = (data: string) => ZILE[date(data).getUTCDay()];

/** Aceeași zi peste `luni` luni; dacă luna nu are ziua respectivă, ultima ei zi. */
export function adaugaLuni(data: string, luni: number) {
  const start = date(data);
  const year = start.getUTCFullYear();
  const month = start.getUTCMonth() + luni;
  const day = Math.min(start.getUTCDate(), new Date(Date.UTC(year, month + 1, 0)).getUTCDate());
  return iso(new Date(Date.UTC(year, month, day)));
}

export type RolZi = "ajustare" | "punte" | "prelungire";
export interface ZiIdentificata {
  data: string;
  weekend: "Sâmbătă" | "Duminică" | null;
  sarbatoare: string | null;
  punte: Punte | null;
  /** Etichetele de afișat; o zi care este și weekend, și sărbătoare le are pe amândouă. */
  etichete: string[];
  /** ajustare: mută termenul principal; punte: ziua semnalată; prelungire: contează doar pentru posibila prelungire. */
  rol: RolZi;
}

/** Ce fel de zi este `data`. Aruncă CalendarNeacoperit pentru un an neverificat. */
export function descrieZi(data: string, rol: RolZi = "ajustare", punti: readonly Punte[] = PUNTI): ZiIdentificata {
  const dow = date(data).getUTCDay();
  const weekend = dow === 6 ? "Sâmbătă" : dow === 0 ? "Duminică" : null;
  const legal = sarbatoare(data);
  const punte = weekend || legal ? null : punteLa(data, punti);
  const etichete = [
    ...(weekend ? [weekend] : []),
    ...(legal ? [`Sărbătoare legală: ${legal}`] : []),
    ...(punte ? [punte.tip] : []),
  ];
  return { data, weekend, sarbatoare: legal, punte, etichete, rol };
}

export interface OptiuniCalendar {
  /** Tratează și punțile nevalidate ca zile nelucrătoare (ipoteza prelungirii). */
  cuPunti?: boolean;
  punti?: readonly Punte[];
}

export function esteNelucratoare(data: string, { cuPunti = false, punti = PUNTI }: OptiuniCalendar = {}) {
  const zi = descrieZi(data, "ajustare", punti);
  return Boolean(zi.weekend || zi.sarbatoare || (zi.punte && (cuPunti || zi.punte.statut === "aplicabil")));
}

/** Prima zi lucrătoare de după `data`. */
export function urmatoareaZiLucratoare(data: string, optiuni: OptiuniCalendar = {}) {
  let zi = adaugaZile(data, 1);
  while (esteNelucratoare(zi, optiuni)) zi = adaugaZile(zi, 1);
  return zi;
}

export interface Termen {
  start: string;
  /** Ziua în care se împlinesc lunile calendaristice, înainte de orice mutare. */
  reper: string;
  /** false dacă o zi verificată cade într-un an fără calendar verificat; atunci nu există termen estimat. */
  acoperit: boolean;
  anNeacoperit: number | null;
  /** Toate zilele identificate, în ordine calendaristică. */
  zile: ZiIdentificata[];
  /** Ultima zi estimată: prima zi lucrătoare începând cu reperul. */
  principal: string | null;
  /** Puntea nevalidată cu care coincide termenul principal. */
  punte: Punte | null;
  /** Prima zi lucrătoare de după punte; posibilă prelungire, nu termen cert. */
  prelungire: string | null;
}

export function termenPeLuni(start: string, luni: number, punti: readonly Punte[] = PUNTI): Termen {
  const reper = adaugaLuni(start, luni);
  const zile: ZiIdentificata[] = [];
  try {
    let principal = reper;
    while (esteNelucratoare(principal, { punti })) {
      zile.push(descrieZi(principal, "ajustare", punti));
      principal = adaugaZile(principal, 1);
    }
    const ziPrincipala = descrieZi(principal, "punte", punti);
    const punte = ziPrincipala.punte;
    let prelungire: string | null = null;
    if (punte) {
      zile.push(ziPrincipala);
      prelungire = adaugaZile(principal, 1);
      while (esteNelucratoare(prelungire, { cuPunti: true, punti })) {
        zile.push(descrieZi(prelungire, "prelungire", punti));
        prelungire = adaugaZile(prelungire, 1);
      }
    }
    return { start, reper, acoperit: true, anNeacoperit: null, zile, principal, punte, prelungire };
  } catch (error) {
    if (!(error instanceof CalendarNeacoperit)) throw error;
    return { start, reper, acoperit: false, anNeacoperit: error.an, zile: [], principal: null, punte: null, prelungire: null };
  }
}

export type NivelUrgenta = "verde" | "galben" | "portocaliu" | "rosu";
/** Pragurile de urgență, după zilele calendaristice rămase până la termenul principal. */
export const nivelUrgenta = (zileRamase: number): NivelUrgenta =>
  zileRamase > 30 ? "verde" : zileRamase >= 15 ? "galben" : zileRamase >= 8 ? "portocaliu" : "rosu";

/** "o zi", "5 zile", "25 de zile". */
export function zileRo(numar: number) {
  const n = Math.abs(numar);
  if (n === 1) return "o zi";
  const rest = n % 100;
  return `${n} ${n >= 20 && (rest === 0 || rest >= 20) ? "de " : ""}zile`;
}

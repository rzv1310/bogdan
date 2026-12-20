// Sărbătorile legale din România (art. 139 din Codul muncii), pentru calculul termenelor.
// Modul fără interfață: nu citește ceasul, nu face cereri și nu păstrează nimic.

/** Anii pentru care calendarul a fost verificat. Se extinde manual, după verificare. */
export const ANI_ACOPERITI: readonly number[] = [2026, 2027, 2028, 2029, 2030];
/** Ultima actualizare efectivă a calendarului. Se schimbă doar manual, odată cu datele de mai jos. */
export const CALENDAR_ACTUALIZAT = "2026-12-20";

/** Duminica Paștelui ortodox, verificată pentru fiecare an acoperit. */
export const PASTE_ORTODOX: Readonly<Record<number, string>> = {
  2026: "2026-04-12",
  2027: "2027-05-02",
  2028: "2028-04-16",
  2029: "2029-04-08",
  2030: "2030-04-28",
};

const FIXE: readonly [month: number, day: number, name: string][] = [
  [1, 1, "Anul Nou"],
  [1, 2, "Anul Nou (a doua zi)"],
  [1, 6, "Botezul Domnului - Boboteaza"],
  [1, 7, "Soborul Sfântului Proroc Ioan Botezătorul"],
  [1, 24, "Ziua Unirii Principatelor Române"],
  [5, 1, "Ziua Muncii"],
  [6, 1, "Ziua Copilului"],
  [8, 15, "Adormirea Maicii Domnului"],
  [11, 30, "Sfântul Apostol Andrei"],
  [12, 1, "Ziua Națională a României"],
  [12, 25, "Crăciunul (prima zi)"],
  [12, 26, "Crăciunul (a doua zi)"],
];
const MOBILE: readonly [offset: number, name: string][] = [
  [-2, "Vinerea Mare"],
  [0, "Paștele (prima zi)"],
  [1, "Paștele (a doua zi)"],
  [49, "Rusaliile (prima zi)"],
  [50, "Rusaliile (a doua zi)"],
];

const DAY = 86_400_000;
const iso = (date: Date) => date.toISOString().slice(0, 10);
const pad = (value: number) => String(value).padStart(2, "0");

/** Paștele ortodox calculat (algoritmul Meeus, calendar iulian + 13 zile), valabil 1900-2099. Folosit la verificarea tabelului. */
export function pasteOrtodoxCalculat(an: number) {
  const d = (19 * (an % 19) + 15) % 30;
  const e = (2 * (an % 4) + 4 * (an % 7) - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  return iso(new Date(Date.UTC(an, month - 1, day) + 13 * DAY));
}

export const esteAcoperit = (an: number) => ANI_ACOPERITI.includes(an);

const cache = new Map<number, Map<string, string[]>>();
/** Sărbătorile legale ale unui an acoperit: dată ISO -> denumiri (două, dacă se suprapun). */
export function sarbatoriLegale(an: number): Map<string, string[]> {
  if (!esteAcoperit(an)) throw new CalendarNeacoperit(an);
  let days = cache.get(an);
  if (!days) {
    days = new Map();
    const add = (date: string, name: string) => days!.set(date, [...(days!.get(date) ?? []), name]);
    for (const [month, day, name] of FIXE) add(`${an}-${pad(month)}-${pad(day)}`, name);
    const easter = new Date(PASTE_ORTODOX[an] + "T00:00:00Z").getTime();
    for (const [offset, name] of MOBILE) add(iso(new Date(easter + offset * DAY)), name);
    cache.set(an, days);
  }
  return days;
}

/** Denumirea sărbătorii legale din ziua dată sau null. Aruncă CalendarNeacoperit pentru un an neverificat. */
export function sarbatoare(data: string): string | null {
  const names = sarbatoriLegale(Number(data.slice(0, 4))).get(data);
  return names ? names.join(" și ") : null;
}

export class CalendarNeacoperit extends Error {
  constructor(public an: number) {
    super(`Anul ${an} nu este acoperit de calendarul verificat.`);
  }
}

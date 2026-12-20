// Zile libere acordate personalului bugetar ("punți"). Nu sunt sărbători legale.
// Se adaugă aici, an de an, numai după publicarea actului oficial; nu se extrapolează.

/**
 * nevalidat: semnalată separat, ca posibilă prelungire, fără să mute termenul principal;
 * aplicabil: tratată ca zi nelucrătoare în calculul principal; neaplicabil: ignorată.
 */
export type StatutPunte = "nevalidat" | "aplicabil" | "neaplicabil";

export interface Punte {
  data: string;
  denumire: string;
  tip: "Zi de punte pentru personalul bugetar";
  sursa: { titlu: string; url: string };
  statut: StatutPunte;
}

const COMUNICAT_2027 = {
  titlu: "Comunicatul Guvernului României din 18 decembrie 2026",
  url: "https://agerpres.ro/comunicate/2026/12/18/comunicat-de-presa---guvernul-romaniei--1623985",
};
const TIP = "Zi de punte pentru personalul bugetar" as const;

export const PUNTI: readonly Punte[] = [
  { data: "2027-01-08", denumire: "Vineri, după Bobotează și Sfântul Ioan", tip: TIP, sursa: COMUNICAT_2027, statut: "nevalidat" },
  { data: "2027-05-31", denumire: "Luni, înainte de 1 iunie", tip: TIP, sursa: COMUNICAT_2027, statut: "nevalidat" },
  { data: "2027-11-29", denumire: "Luni, înainte de Sfântul Andrei", tip: TIP, sursa: COMUNICAT_2027, statut: "nevalidat" },
];

/** Puntea din ziua dată, dacă nu a fost declarată neaplicabilă. */
export const punteLa = (data: string, punti: readonly Punte[] = PUNTI): Punte | null =>
  punti.find((punte) => punte.data === data && punte.statut !== "neaplicabil") ?? null;

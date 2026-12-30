/** Types of patrimoniu.mjs, which stays exactly as supplied with the approved document. */
export type Tristate = boolean | null | undefined;
export type Mod = "normal" | "vehicul";
export const variante: [baza: string, label: string, min: number, max: number][];
export const conditii: string[];
export const moduri: [mod: Mod, label: string][];
export const intrebari: [key: string, text: string][];
export function calculeaza(input?: { baza?: string; mod?: string; raspunsuri?: Tristate[] }): {
  status: "manual" | "interval";
  mesaj: string;
  min?: number;
  max?: number;
  amenda?: boolean;
};
export function orienteaza(raspunsuri?: Record<string, Tristate>): {
  status: "manual" | "alternativa" | "indicii" | "baza";
  mesaj: string;
  slug?: string;
};

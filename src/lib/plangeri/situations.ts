/**
 * Situations offered by the online form: the general model plus the twelve
 * situation models. Picking one only changes the helper questions.
 */
import modeleData from "./modele.json";

const modele = modeleData as Record<string, string[]>;
const NOT_COMPLAINTS = new Set(["prealabila", "stadiu", "retragere"]);
const hint = (paragraph: string) => paragraph.split("\n")[0].replace(/^\[|\]$/g, "");

export interface Situation {
  key: string;
  label: string;
  facts: string;
  consequences: string;
}

export const GENERAL_KEY = "penala";
export const situations: Situation[] = Object.keys(modele)
  .filter((key) => !NOT_COMPLAINTS.has(key))
  .map((key) =>
    key === GENERAL_KEY
      ? { key, label: "Altă situație / Nu știu", facts: hint(modele[key][8]), consequences: hint(modele[key][10]) }
      : { key, label: modele[key][1].split("/")[0].trim(), facts: hint(modele[key][9]), consequences: hint(modele[key][11]) },
  );
export const isSituation = (key: unknown): key is string => typeof key === "string" && situations.some((item) => item.key === key);
export const modelPenala = modele[GENERAL_KEY];

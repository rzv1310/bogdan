/**
 * Builds the text of the generated complaint from what the reader typed, on
 * the skeleton of the empty "penala" model. Pure: no storage, no network.
 * Nothing is added that the reader did not provide (no legal classification,
 * no author name, no civil claims, no annexes).
 */
import { modelPenala } from "./situations";

export interface ComplaintForm {
  destinatar: string;
  destinatarUlterior: boolean;
  /** Personal data left for completion by hand (default). */
  personalOffline: boolean;
  nume: string;
  cnp: string;
  domiciliu: string;
  adresaRaspuns: string;
  contact: string;
  moment: string;
  dataAflarii: string;
  loc: string;
  cumAflat: string;
  autor: string;
  autorNecunoscut: boolean;
  relatie: string;
  descriere: string;
  urmari: string;
  prejudiciu: string;
  verificari: string;
  probe: string;
  martori: string;
  inregistrari: string;
  anexe: string;
  faraProbe: boolean;
  /** Explicit confirmation of the wish to also lodge a prior complaint. */
  intentiePrealabila: boolean;
  /** Optional request to be informed about the stage of the investigation. */
  cerereInformare: boolean;
}

export const emptyForm = (): ComplaintForm => ({
  destinatar: "",
  destinatarUlterior: false,
  personalOffline: true,
  nume: "",
  cnp: "",
  domiciliu: "",
  adresaRaspuns: "",
  contact: "",
  moment: "",
  dataAflarii: "",
  loc: "",
  cumAflat: "",
  autor: "",
  autorNecunoscut: false,
  relatie: "",
  descriere: "",
  urmari: "",
  prejudiciu: "",
  verificari: "",
  probe: "",
  martori: "",
  inregistrari: "",
  anexe: "",
  faraProbe: false,
  intentiePrealabila: false,
  cerereInformare: false,
});

const [TITLE, , , , FORMULA, H1, , , FACTS, H2, CONSEQUENCES, H3, EVIDENCE, INFO_REQUEST, SIGNATURE] = modelPenala;
/** The sentence that carries the wish to lodge a prior complaint, shown in full before export. */
export const PRIOR_SENTENCE = FORMULA.slice(FORMULA.indexOf("Dacă legea cere"));
const REQUEST_SENTENCE = FORMULA.slice(0, FORMULA.indexOf("Dacă legea cere")).trim();

const BLANK = "[........................]";
const LONG_BLANK = "[....................................]";
// eslint-disable-next-line no-control-regex
const clean = (value: string) => value.replace(/\r/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const or = (value: string, blank: string) => clean(value) || blank;
/** The dotted lines of the empty model, without the explanatory hint. */
const dotted = (paragraph: string) => paragraph.split("\n").slice(1).join("\n");

export function composeComplaint(form: ComplaintForm): string[] {
  const personal = (value: string, blank: string) => (form.personalOffline ? blank : or(value, blank));
  const destinatar = form.destinatarUlterior ? "" : clean(form.destinatar);
  const autor = form.autorNecunoscut ? "necunoscut" : or(form.autor, "[date cunoscute sau „necunoscut”]");
  const relatie = clean(form.relatie);

  const consequences = [
    clean(form.urmari),
    clean(form.prejudiciu) && `Prejudiciu, în măsura în care îl cunosc: ${clean(form.prejudiciu)}`,
    clean(form.verificari) && `Solicit următoarele verificări: ${clean(form.verificari)}`,
  ].filter(Boolean);
  const evidence = form.faraProbe
    ? ["Nu cunosc încă probe."]
    : [
        clean(form.probe) && `Probe: ${clean(form.probe)}`,
        clean(form.martori) && `Martori: ${clean(form.martori)}`,
        clean(form.inregistrari) && `Înregistrări care pot fi verificate: ${clean(form.inregistrari)}`,
        clean(form.anexe) && `Anexe: ${clean(form.anexe)}`,
      ].filter(Boolean);

  return [
    TITLE,
    `Către ${destinatar || "[unitatea de poliție sau parchetul competent]"}`,
    `Subsemnatul/Subsemnata ${personal(form.nume, "[nume și prenume]")}, CNP ${personal(form.cnp, "[.............................]")}, domiciliat(ă) în ${personal(form.domiciliu, "[adresa completă]")}, în calitate de persoană vătămată.`,
    `Adresă pentru comunicări ${personal(form.adresaRaspuns, LONG_BLANK)}     Telefon sau e-mail ${personal(form.contact, "[..............................]")}`,
    form.intentiePrealabila ? `${REQUEST_SENTENCE} ${PRIOR_SENTENCE}` : REQUEST_SENTENCE,
    H1,
    `Data sau intervalul ${or(form.moment, BLANK)}     Locul ${or(form.loc, BLANK)}     Am aflat despre faptă la ${or(form.dataAflarii, BLANK)}`,
    `Autor ${autor}${relatie ? `     Relația cu autorul ${relatie}` : ""}     Cum am aflat ${or(form.cumAflat, LONG_BLANK)}`,
    clean(form.descriere) || dotted(FACTS),
    H2,
    consequences.length ? consequences.join("\n") : dotted(CONSEQUENCES),
    H3,
    evidence.length ? evidence.join("\n") : dotted(EVIDENCE),
    ...(form.cerereInformare ? [INFO_REQUEST] : []),
    SIGNATURE,
  ];
}

export const INFO_REQUEST_SENTENCE = INFO_REQUEST;

/** Preview text <-> paragraphs: paragraphs are separated by an empty line. */
export const toText = (paragraphs: string[]) => paragraphs.join("\n\n");
export const fromText = (text: string) =>
  text
    .replace(/\r/g, "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.replace(/^\n+|\s+$/g, ""))
    .filter((paragraph) => paragraph.trim());

export type ParagraphStyle = "title" | "heading" | "signature" | "body";
export const styleOf = (paragraph: string, index: number): ParagraphStyle =>
  index === 0 ? "title" : /^\d{2}\s{2,}\S/.test(paragraph) ? "heading" : /^Data\b.*Semnătura/.test(paragraph) ? "signature" : "body";

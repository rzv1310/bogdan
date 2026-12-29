import type { ExtraStyle } from "@/generator/export";
import type { ParagraphStyle } from "@/lib/plangeri/compose";

/** 2 cm, in points. */
export const MARGINE = 56.7;
export const DATA_RUBRICA = "Data [zi/lună/an]";
export const SEMNATURA_RUBRICA = "Semnătura [semnătură]";
/** First paragraph of a request that must be checked before it is filed. */
export const PROIECT = "PROIECT PENTRU VERIFICARE";

/** One paragraph with its style. The style never depends on the text, so typed text cannot change it. */
export interface Bloc {
  text: string;
  style: ParagraphStyle | ExtraStyle;
}
export interface BlocModel extends Bloc {
  /** Writing lines of the version made for paper. */
  rows?: number;
}
export interface Model {
  id: number;
  slug: string;
  title: string;
  blocks: BlocModel[];
}

export const semnatura = (data = DATA_RUBRICA): Bloc => ({ text: `${data}\n\n${SEMNATURA_RUBRICA}`, style: "signature" });

/** The blocks before the first annex: the request itself. */
export const corpul = (model: Model) => {
  const annex = model.blocks.findIndex((block) => block.style === "annex");
  return annex < 0 ? model.blocks : model.blocks.slice(0, annex);
};

/** An empty model: addressee, title, rubrics, one signature, then the annexes. Only the paper version has ruled lines. */
export function modelNecompletat(model: Model, hartie: boolean): Bloc[] {
  const cuRanduri = ({ text, style, rows }: BlocModel): Bloc[] => [
    { text, style },
    ...(hartie && rows ? [{ text: "\n".repeat(rows - 1), style: "rows" as const }] : []),
  ];
  const corp = corpul(model);
  const [destinatar, ...rest] = corp;
  return [
    ...cuRanduri(destinatar),
    { text: model.title, style: "title" },
    ...rest.flatMap(cuRanduri),
    semnatura(),
    ...model.blocks.slice(corp.length).flatMap(cuRanduri),
  ];
}

/** Arguments of the export functions for a list of blocks. */
export const pentruExport = (blocuri: Bloc[], title: string) =>
  [blocuri.map((bloc) => bloc.text), { title, margin: MARGINE, styleOf: (_: string, index: number) => blocuri[index].style }] as const;

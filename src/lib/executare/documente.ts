import type { ParagraphStyle } from "@/lib/plangeri/compose";

/** 2 cm, in points. */
export const MARGINE = 56.7;
export const DATA_RUBRICA = "Data [zi/lună/an]";
export const SEMNATURA_RUBRICA = "Semnătura [semnătură]";
/** First paragraph of a document saved with missing answers. */
export const INCOMPLET = "PROIECT INCOMPLET";

/** The addressee comes first and the title is centred under it. */
export const stilDocument =
  (titlu: string) =>
  (paragraf: string): ParagraphStyle =>
    paragraf === titlu ? "title" : paragraf.startsWith(INCOMPLET) ? "heading" : /^Data [\s\S]*Semnătura/.test(paragraf) ? "signature" : "body";

export const semnatura = (data = DATA_RUBRICA) => `${data}\n\n${SEMNATURA_RUBRICA}`;

export interface Model {
  id: number;
  slug: string;
  title: string;
  paragraphs: string[];
}

const LINIE = ".".repeat(140);
/** Places that ask for a history or for several facts: they get extra lines. */
const CRONOLOGIE = /\[interval|cronolog|\[motivare|\[fapte și date|repetați pentru|\[conduita|\[date, acte|\[data\], conform|\[intervale/i;
/** Hints and one-letter choices that need no writing space of their own. */
const FARA_SPATIU = /^\[(Eliminați|litera aplicabilă|a sau b)/;

/** The text of an empty model. The version made for paper also has dotted space after each bracket. */
export function modelNecompletat(model: Model, hartie: boolean): string[] {
  const spatiu = (paragraf: string) =>
    (hartie ? paragraf.replace(/\[[^\]]+\]/g, (camp) => (FARA_SPATIU.test(camp) ? camp : `${camp} ${".".repeat(camp.length > 40 ? 48 : 28)}`)) : paragraf) +
    (CRONOLOGIE.test(paragraf) ? `\n${Array(4).fill(LINIE).join("\n")}` : "");
  const [destinatar, ...rest] = model.paragraphs;
  return [spatiu(destinatar), model.title, ...rest.map(spatiu), semnatura()];
}

/**
 * Single source for /blog/plangere-penala and /blog/plangere-prealabila: text,
 * anchors, downloadable documents and the lists the schema is built from.
 * The text comes from content/plangeri/*.md through scripts/build-plangeri.mjs.
 */
import data from "@/lib/schemas/plangeri.json";
import modeleData from "./modele.json";
import { PLANGERE_PENALA_PATH, PLANGERE_PREALABILA_PATH, PLANGERI_PATHS } from "./paths";

export type Inline = { t: string; b?: boolean; href?: string };
export type Block =
  | { type: "h"; level: number; id?: string; text: Inline[] }
  | { type: "p"; text: Inline[] }
  | { type: "ul" | "ol"; items: Inline[][] }
  | { type: "table"; head: Inline[][]; rows: Inline[][][] }
  | { type: "quote"; paragraphs: Inline[][] }
  | { type: "marker"; kind: string; key?: string };
export interface Article {
  path: string;
  title: string;
  description: string;
  blocks: Block[];
}

export { PLANGERE_PENALA_PATH, PLANGERE_PREALABILA_PATH, PLANGERI_PATHS };

/** Real publication date, fixed: it must not change with every build. */
export const PLANGERI_PUBLISHED = "2026-12-20";
export const PLANGERI_PUBLISHED_ISO = "2026-12-20T00:00:00+02:00";
export const PLANGERI_PUBLISHED_LABEL = "20 decembrie 2026";

export const SHORT_TITLES: Record<string, string> = {
  [PLANGERE_PENALA_PATH]: "Plângere penală",
  [PLANGERE_PREALABILA_PATH]: "Plângere prealabilă",
};

export const articles = data as unknown as Record<string, Article>;
export const modele = modeleData as Record<string, string[]>;

export const plain = (inline: Inline[]) => inline.map((node) => node.t).join("");

export const DOCS_DIR = "/documente/plangeri";
export const docxHref = (key: string) => `${DOCS_DIR}/${key}.docx`;
export const pdfHref = (key: string) => `${DOCS_DIR}/${key}.pdf`;
export const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
export const PDF_MIME = "application/pdf";

const DOC_HREF = /^\/documente\/plangeri\/([a-z-]+)\.(docx|pdf)$/;
export const docKeyOf = (href?: string) => href?.match(DOC_HREF)?.[1];

export function h1Of(article: Article) {
  const heading = article.blocks.find((block) => block.type === "h" && block.level === 1);
  return heading && heading.type === "h" ? plain(heading.text) : article.title;
}

/** Descriptive names for the documents that are not introduced by an H3. */
const DOC_NAMES: Record<string, string> = {
  penala: "Model de plângere penală pentru Poliție sau Parchet",
  stadiu: modele.stadiu[0],
  prealabila: "Model de plângere prealabilă",
  retragere: modele.retragere[0],
};

export interface ArticleDocument {
  key: string;
  name: string;
}

/** Distinct documents of an article, in the order they first appear in the text. */
export function documentsOf(article: Article): ArticleDocument[] {
  const seen = new Map<string, string>();
  let lastHeading = "";
  const visit = (inline: Inline[]) => {
    for (const node of inline) {
      const key = docKeyOf(node.href);
      if (key && !seen.has(key)) seen.set(key, DOC_NAMES[key] ?? lastHeading);
    }
  };
  for (const block of article.blocks) {
    if (block.type === "h") lastHeading = plain(block.text);
    else if (block.type === "p") visit(block.text);
    else if (block.type === "marker" && block.kind === "FILE" && block.key && !seen.has(block.key))
      seen.set(block.key, DOC_NAMES[block.key] ?? lastHeading);
  }
  return [...seen].map(([key, name]) => ({ key, name }));
}

export interface TocEntry {
  id: string;
  title: string;
  children: { id: string; title: string }[];
}

/** Every H2, plus the model H3s (the ones with their own anchor under #modele). */
export function tocOf(article: Article): TocEntry[] {
  const entries: TocEntry[] = [];
  for (const block of article.blocks) {
    if (block.type !== "h" || !block.id) continue;
    if (block.level === 2) entries.push({ id: block.id, title: plain(block.text), children: [] });
    else if (block.level === 3 && entries.length && entries[entries.length - 1].id === "modele")
      entries[entries.length - 1].children.push({ id: block.id, title: plain(block.text) });
  }
  return entries;
}

/** External sources the reader can actually see in the "Surse" section. */
export function sourcesOf(article: Article): { name: string; url: string }[] {
  const start = article.blocks.findIndex((block) => block.type === "h" && block.id === "surse");
  const seen = new Map<string, string>();
  for (const block of article.blocks.slice(start + 1)) {
    if (block.type !== "ul") continue;
    for (const item of block.items)
      for (const node of item)
        if (node.href?.startsWith("http") && !seen.has(node.href) && !/^\d+$/.test(node.t)) seen.set(node.href, node.t);
  }
  return [...seen].map(([url, name]) => ({ name, url }));
}

/**
 * Turns content/executare-pedepse/sursa.md (the approved document, kept verbatim)
 * into src/lib/schemas/executare-pedepse.json, the single source for the text of
 * the ten "Executarea pedepselor și reabilitare" pages and of their /servicii card, and into
 * src/lib/schemas/executare-modele.json, the text of the seven downloadable models.
 * Run: node scripts/build-executare-pedepse.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parsePage } from "./build-aparare-instanta.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/executare-pedepse/sursa.md");
export const OUTPUT = path.join(root, "src/lib/schemas/executare-pedepse.json");
export const MODELS_OUTPUT = path.join(root, "src/lib/schemas/executare-modele.json");

/** Card, names, titles and related links only: the files every page loads do not carry the full texts. */
export const INDEX_OUTPUT = path.join(root, "src/lib/schemas/executare-index.json");
export const indexOf = ({ card, pages }) => ({
  card,
  pages: pages.map(({ path: route, slug, breadcrumb, title, description, related }) => ({ path: route, slug, breadcrumb, title, description, related })),
});

const fail = (message) => {
  throw new Error(`executare-pedepse: ${message}`);
};

function parseCard(markdown) {
  const text = markdown.split("\n## 2. Caseta din /servicii și navigarea")[1]?.split("\nÎn dropdownul Servicii RO")[0];
  if (!text) fail("missing card text");
  const title = text.match(/^H3: (.+?)\s*$/m)?.[1];
  const description = text.match(/^Paragraf: (.+?)\s*$/m)?.[1];
  const cta = text.match(/^\[([^\]]+)\]\(([^)]+)\)\s*$/m);
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  if (!title || !description || !cta || subServices.length !== 9) fail("incomplete card text");
  return { title, description, subServices, to: cta[2], cta: cta[1], wideWhenAlone: true };
}

const last = (list) => list[list.length - 1];
/**
 * Blocks of one model. `**Label**` starts a rubric, `[hint] {n}` its hint and the n writing lines of
 * the PDF, `☐` a tick box, `==` a subtitle and `===` an annex on a new page.
 */
function modelBlocks(id, text) {
  const blocks = [];
  for (const raw of text.split("\n").map((line) => line.trim()).filter(Boolean)) {
    const [, line, rows] = raw.match(/^(.*?)(?: \{(\d+)\})?$/);
    const block = line.startsWith("=== ")
      ? { style: "annex", text: line.slice(4) }
      : line.startsWith("== ")
        ? { style: "heading", text: line.slice(3) }
        : line.startsWith("☐ ")
          ? { style: "check", text: line.slice(2) }
          : /^\*\*.+\*\*$/.test(line)
            ? { style: "label", text: line.slice(2, -2) }
            : { style: /^\[[^\]]+\]$/.test(line) ? "hint" : "body", text: line };
    if (last(blocks)?.style === "label" && block.style !== "hint") fail(`model ${id}: "${last(blocks).text}" has no hint`);
    if (rows) block.rows = Number(rows);
    if (/\*\*|[{}]/.test(block.text)) fail(`model ${id}: unexpected mark in "${line}"`);
    blocks.push(block);
  }
  return blocks;
}

/** Each model: number, file name, title and blocks (addressee first, as in the document). */
export function buildModels(markdown = readFileSync(SOURCE, "utf8")) {
  const text = markdown.split("\n### Textele pentru fișiere")[1]?.split("\n## 8. ")[0];
  if (!text) fail("missing models");
  const models = text
    .split(/^#### /m)
    .slice(1)
    .map((part) => {
      const [head, ...rest] = part.split("\n");
      const match = head.match(/^MODEL(\d) \| ([a-z-]+) \| (.+?)\s*$/);
      if (!match) return fail(`unexpected model heading "${head}"`);
      const blocks = modelBlocks(match[1], rest.join("\n"));
      if (!blocks[0].text.startsWith("Către ")) fail(`model ${match[1]} must start with the addressee`);
      return { id: Number(match[1]), slug: match[2], title: match[3], blocks };
    });
  if (models.length !== 7) fail(`expected 7 models, found ${models.length}`);
  return models;
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pages = [];
  const pattern = /^## Configurare (\d\d) \| (.+?)\s*$([\s\S]*?)<!-- START RO \1 -->([\s\S]*?)<!-- END RO \1 -->/gm;
  for (const match of markdown.matchAll(pattern))
    pages.push(
      parsePage(match[1], match[2], match[3], match[4], { widgets: true, richIntro: true, longFaq: true, relatedOptional: match[1] === "00" }),
    );
  if (pages.length !== 10) fail(`expected 10 pages, found ${pages.length}`);
  const card = parseCard(markdown);
  const json = JSON.stringify({ card, pages });
  if (/<!--|START RO|END RO|Configurare \d|\{\{|[\u2014\u2013]/.test(json)) fail("an internal marker or a long dash reached the public text");
  return { card, pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(OUTPUT, JSON.stringify(buildPages(), null, 2) + "\n");
  writeFileSync(INDEX_OUTPUT, JSON.stringify(indexOf(buildPages()), null, 2) + "\n");
  writeFileSync(MODELS_OUTPUT, JSON.stringify(buildModels(), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)} and ${path.relative(root, MODELS_OUTPUT)}`);
}

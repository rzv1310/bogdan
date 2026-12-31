/**
 * Turns content/consultations/source.md (the approved document; only the address of the Criminal Code
 * points to the version in force and the long dashes are hyphens) into src/lib/schemas/consultations.json, the single source for the
 * text of the ten English "Criminal law consultations and legal assistance" pages, and into the light consultations-index.json
 * (card, names, titles, related links) that menus, schema and lists load.
 * Run: node scripts/build-consultations.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { indexOf, parsePage } from "./build-sentence-enforcement.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/consultations/source.md");
const OUTPUT = path.join(root, "src/lib/schemas/consultations.json");
const INDEX_OUTPUT = path.join(root, "src/lib/schemas/consultations-index.json");
export { indexOf };

/** The route table of this document lists the English address before the Romanian one. */
export const routePairs = (markdown) =>
  new Map([...markdown.matchAll(/^\| (\d\d) \| (.+?) \| (\/en\/\S+) \| (\/\S+) \|\s*$/gm)].map((row) => [row[1], { label: row[2], en: row[3], ro: row[4] }]));

const fail = (message) => {
  throw new Error(`consultations: ${message}`);
};

function parseCard(markdown) {
  const text = markdown.split("\n## 2. Casetă, meniu, footer")[1]?.split("\nÎn meniul Services EN")[0] ?? fail("missing card text");
  const [, title, to, description] = text.match(/^### \[([^\]]+)\]\((\S+)\)\n\n(.+)\n/m) ?? fail("incomplete card text");
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\((\S+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  return { title, description, subServices, to };
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pairs = routePairs(markdown);
  const pages = [...markdown.matchAll(/^### (\d\d)\. .+\n\n- URL (\/\S+)\n- Title (.+)\n- Meta description (.+)\n\nSTART EN \1\n([\s\S]*?)\nEND EN \1$/gm)].map(
    ([, id, url, title, description, text]) =>
      parsePage(id, `- URL: ${url}\n- Title tag: ${title}\n- Meta description: ${description}`, text, pairs.get(id), { manyForms: true }),
  );
  if (pages.length !== 10) fail(`expected 10 pages, found ${pages.length}`);
  const [pillar, ...children] = pages;
  const label = new Map(pages.map((page) => [page.path, page.label]));
  if (pillar.related.length) fail("the pillar must not list related services");
  for (const page of children)
    if (!page.related.length || page.related.some((link) => label.get(link.to) !== link.label)) fail(`${page.path}: related links do not match the route table`);
  const card = parseCard(markdown);
  const expected = children.map((page) => ({ label: page.label, to: page.path }));
  if (card.to !== pillar.path || card.title !== pillar.label || JSON.stringify(card.subServices) !== JSON.stringify(expected)) fail("the card does not match the route table");
  if (/START EN|END EN|\*|\]\(|\{\{|[\u2014\u2013]/.test(JSON.stringify({ card, pages }))) fail("an internal marker or a long dash reached the public text");
  return { card, pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const built = buildPages();
  writeFileSync(OUTPUT, JSON.stringify(built, null, 2) + "\n");
  writeFileSync(INDEX_OUTPUT, JSON.stringify(indexOf(built), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)} and ${path.relative(root, INDEX_OUTPUT)}`);
}

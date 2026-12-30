/**
 * Turns content/property-crimes/source.md (the approved document; only the address of the Criminal Code
 * points to the version in force) into src/lib/schemas/property-crimes.json, the single source for the
 * text of the ten English "Property crimes" pages, and into the light property-crimes-index.json
 * (card, names, titles, related links) that menus, schema and lists load.
 * Run: node scripts/build-property-crimes.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { indexOf, parsePage, routePairs } from "./build-sentence-enforcement.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/property-crimes/source.md");
const OUTPUT = path.join(root, "src/lib/schemas/property-crimes.json");
const INDEX_OUTPUT = path.join(root, "src/lib/schemas/property-crimes-index.json");
export { indexOf, routePairs };

const fail = (message) => {
  throw new Error(`property-crimes: ${message}`);
};

function parseCard(markdown) {
  const text = markdown.split("\n## Caseta și meniul")[1]?.split("\nÎn meniul Services EN")[0] ?? fail("missing card text");
  const [, title, to, description] = text.match(/^### \[([^\]]+)\]\((\S+)\)\n\n(.+)\n/m) ?? fail("incomplete card text");
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\((\S+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  return { title, description, subServices, to, fullRow: true };
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pairs = routePairs(markdown);
  const pages = [...markdown.matchAll(/^### EN (\d\d) \| .+\n\n- (\/\S+)\n- (.+)\n- (.+)\n\nSTART EN \1\n([\s\S]*?)\nEND EN \1$/gm)].map(
    ([, id, url, title, description, text]) =>
      parsePage(id, `- URL: ${url}\n- Title tag: ${title}\n- Meta description: ${description}`, text, pairs.get(id)),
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

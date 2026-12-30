/**
 * Turns content/patrimoniu/sursa.md (the approved document, with the two corrections the owner approved)
 * into src/lib/schemas/patrimoniu.json, the single source for the text of the ten
 * "Infracțiuni contra patrimoniului" pages, and into the light patrimoniu-index.json
 * (card, names, titles and related links) used by the catalog and by the structured data.
 * Run: node scripts/build-patrimoniu.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parsePage } from "./build-aparare-instanta.mjs";
import { indexOf } from "./build-executare-pedepse.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/patrimoniu/sursa.md");
const OUTPUT = path.join(root, "src/lib/schemas/patrimoniu.json");
const INDEX_OUTPUT = path.join(root, "src/lib/schemas/patrimoniu-index.json");
export { indexOf };

const fail = (message) => {
  throw new Error(`patrimoniu: ${message}`);
};

function parseCard(markdown) {
  const text = markdown.split("\n## 2. Casetă, meniu, adresare")[1]?.split("\nÎn dropdownul Servicii")[0] ?? fail("missing card text");
  const title = text.match(/^### \[([^\]]+)\]\(([^)]+)\)\s*$/m);
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  if (!title || subServices.length !== 9) fail("incomplete card text");
  return { title: title[1], subServices, to: title[2], fullRow: true };
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pages = [];
  const pattern = /^### RO (\d\d) \| (.+?)\s*\n\n- (\/\S+)\n- (.+?)\s*\n- (.+?)\s*\n\nSTART RO \1\n([\s\S]*?)\nEND RO \1$/gm;
  for (const [, id, breadcrumb, url, title, description, text] of markdown.matchAll(pattern))
    pages.push(
      parsePage(id, breadcrumb, `- URL: ${url}\n- Title tag: ${title}\n- Meta description: ${description}`, text, {
        widgets: true,
        richIntro: true,
        tables: true,
        relatedOptional: id === "00",
      }),
    );
  if (pages.length !== 10) fail(`expected 10 pages, found ${pages.length}`);
  const card = parseCard(markdown);
  if (card.subServices.some((link, i) => link.to !== pages[i + 1].path || link.label !== pages[i + 1].breadcrumb)) fail("the card and the pages differ");
  if (/START RO|END RO|\{\{|[\u2014\u2013]/.test(JSON.stringify({ card, pages }))) fail("an internal marker or a long dash reached the public text");
  return { card, pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const built = buildPages();
  writeFileSync(OUTPUT, JSON.stringify(built, null, 2) + "\n");
  writeFileSync(INDEX_OUTPUT, JSON.stringify(indexOf(built), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)} and ${path.relative(root, INDEX_OUTPUT)}`);
}

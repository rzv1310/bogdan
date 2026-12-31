/**
 * Turns content/consultanta/sursa.md (the approved document) into src/lib/schemas/consultanta.json,
 * the single source for the text of the ten "Consultanță și asistență juridică penală" pages, and into
 * the light consultanta-index.json used by the catalog, the related links and the structured data.
 * Run: node scripts/build-consultanta.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parsePage } from "./build-aparare-instanta.mjs";
import { indexOf } from "./build-executare-pedepse.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/consultanta/sursa.md");
const OUTPUT = path.join(root, "src/lib/schemas/consultanta.json");
const INDEX_OUTPUT = path.join(root, "src/lib/schemas/consultanta-index.json");
export { indexOf };

const fail = (message) => {
  throw new Error(`consultanta: ${message}`);
};

function parseCard(markdown) {
  const text = markdown.split("\n## 2. Integrare RO")[1]?.split("\nÎn meniul Servicii")[0] ?? fail("missing card text");
  const description = text.match(/Descrierea exactă este „([^”]+)”/)?.[1];
  const title = text.match(/^\[([^\]]+)\]\(([^)]+)\)\s*$/m);
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  if (!title || !description || subServices.length !== 9) fail("incomplete card text");
  return { title: title[1], description, subServices, to: title[2] };
}

/** The download links all read "Descarcă Word" / "Descarcă PDF", so each one also gets the name of its model. */
function nameDownloads(page) {
  for (const { subsections } of page.sections)
    for (const { h3, blocks } of subsections)
      for (const segment of blocks.flatMap((block) => block.content ?? []))
        if (segment.to?.startsWith("/documente/")) segment.label = `${segment.text} - ${h3}`;
  return page;
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pages = [];
  const pattern = /^### (\d\d)\. (.+?)\s*\n\n- URL (\/\S+)\n- Title (.+?)\s*\n- Meta description (.+?)\s*\n\nSTART RO \1\n([\s\S]*?)\nEND RO \1$/gm;
  for (const [, id, breadcrumb, url, title, description, text] of markdown.matchAll(pattern))
    pages.push(
      nameDownloads(
        parsePage(id, breadcrumb, `- URL: ${url}\n- Title tag: ${title}\n- Meta description: ${description}`, text, {
          widgets: true,
          richIntro: true,
          tables: true,
          relatedOptional: id === "01",
        }),
      ),
    );
  if (pages.length !== 10) fail(`expected 10 pages, found ${pages.length}`);
  const card = parseCard(markdown);
  if (card.to !== pages[0].path || card.title !== pages[0].breadcrumb) fail("the card title and the main page differ");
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

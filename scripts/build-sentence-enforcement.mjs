/**
 * Turns content/sentence-enforcement/source.md (the approved document, kept verbatim) into
 * src/lib/schemas/sentence-enforcement.json, the single source for the text of the ten English
 * "Sentence enforcement and rehabilitation" pages, and into sentence-enforcement-index.json, the
 * light version (card, names, titles, related links) that menus, schema and lists load.
 * Only the card, the route table and the START EN / END EN blocks are read.
 * Run: node scripts/build-sentence-enforcement.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseInline } from "./build-criminal-trials-appeals.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/sentence-enforcement/source.md");
export const OUTPUT = path.join(root, "src/lib/schemas/sentence-enforcement.json");
export const INDEX_OUTPUT = path.join(root, "src/lib/schemas/sentence-enforcement-index.json");
export const indexOf = ({ card, pages }) => ({
  card,
  pages: pages.map(({ path: route, roPath, label, title, description, related }) => ({ path: route, roPath, label, title, description, related })),
});

const FAQ_TITLE = "Frequently asked questions";
const RESOURCES_TITLE = "Legal sources";
const RELATED_TITLE = "Related services";
const FORM_LINE = /^\[Download Word\]\((\S+\.docx)\) · \[Download PDF\]\((\S+\.pdf)\)(?: · \[Romanian version\]\((\S+)\))?$/;

const fail = (page, message) => {
  throw new Error(`sentence-enforcement ${page}: ${message}`);
};

export function routePairs(markdown) {
  return new Map([...markdown.matchAll(/^\| (\d\d) \| (.+?) \| (\/\S+) \| (\/\S+) \|\s*$/gm)].map((row) => [row[1], { label: row[2], ro: row[3], en: row[4] }]));
}

const linkList = (id, lines, internal) =>
  lines.map((line) => {
    const match = line.match(/^- \[(.+)\]\((\S+)\)$/);
    if (!match || match[2].startsWith("/") !== internal) return fail(id, `expected a list of links, found "${line}"`);
    return internal ? { label: match[1], to: match[2] } : { label: match[1], href: match[2] };
  });

/** Rows of a Markdown table, or nothing when the lines are not one. */
function tableBlock(id, lines) {
  if (lines.length < 3 || !lines.every((line) => /^\|.*\|$/.test(line)) || !/^[|-]+$/.test(lines[1])) return undefined;
  const [head, , ...rows] = lines.map((line) => line.slice(1, -1).split("|").map((cell) => parseInline(cell.trim())));
  if (rows.some((row) => row.length !== head.length)) fail(id, "uneven table rows");
  return { type: "table", head, rows };
}

/**
 * One page of an approved English document: its data sheet, its text and its row of the route table.
 * With `manyForms`, every pair of downloads becomes its own block, named after the heading above it.
 */
export function parsePage(id, sheet, text, pair, { manyForms = false } = {}) {
  const meta = (name) => sheet.match(new RegExp(`^- ${name}: (.+?)\\s*$`, "m"))?.[1] ?? fail(id, `missing ${name}`);
  if (!pair || pair.en !== meta("URL")) fail(id, "the URL is missing from the route table");
  const page = {
    path: pair.en,
    roPath: pair.ro,
    label: pair.label,
    title: meta("Title tag"),
    description: meta("Meta description"),
    h1: "",
    intro: [],
    sections: [],
    faq: [],
    contactTitle: "",
    contact: null,
    resources: [],
    related: [],
  };
  const chunks = text
    .split(/\n\s*\n/)
    .map((chunk) => chunk.split("\n").map((line) => line.trimEnd()).filter(Boolean))
    .filter((lines) => lines.length);
  let mode = "h1";
  let target = null;
  for (const lines of chunks) {
    const [first] = lines;
    const heading = lines.length === 1 && first.match(/^(#{1,3}) (.+)$/);
    if (heading?.[1] === "#") {
      if (mode !== "h1") fail(id, "more than one H1");
      page.h1 = heading[2];
      mode = "intro";
    } else if (heading?.[1] === "##") {
      const h2 = heading[2];
      if (h2 === FAQ_TITLE) mode = "faq";
      else if (h2 === RESOURCES_TITLE) mode = "resources";
      else if (h2 === RELATED_TITLE) mode = "related";
      else if (mode === "faq") {
        // The heading that follows the questions is the page's own contact section.
        mode = "contact";
        page.contactTitle = h2;
      } else {
        if (mode !== "intro" && mode !== "body") fail(id, `section "${h2}" outside the page body`);
        mode = "body";
        target = { h2, blocks: [], subsections: [] };
        page.sections.push(target);
      }
    } else if (heading) {
      if (mode === "faq") page.faq.push({ q: heading[2], a: null });
      else if (mode === "body") {
        target = { h3: heading[2], blocks: [] };
        page.sections[page.sections.length - 1].subsections.push(target);
      } else fail(id, `unexpected H3 "${heading[2]}"`);
    } else if (mode === "resources" || mode === "related") page[mode].push(...linkList(id, lines, mode === "related"));
    else if (mode === "body") {
      const widget = lines.length === 1 && first.match(/^\{\{(CALC\d?|GEN|GUIDE|OPINION|INTERVIEW|ACCESS)\}\}$/);
      const form = lines.length === 1 && first.match(FORM_LINE);
      const table = tableBlock(id, lines);
      if (table) target.blocks.push(table);
      else if (widget) target.blocks.push({ type: "widget", name: widget[1] });
      else if (form && manyForms) {
        page.forms = [...(page.forms ?? []), { name: target.h3 ?? target.h2, docx: form[1], pdf: form[2] }];
        target.blocks.push({ type: "widget", name: `FORM${page.forms.length}` });
      } else if (form) {
        if (page.form) fail(id, "more than one form");
        page.form = { docx: form[1], pdf: form[2], ...(form[3] && { ro: form[3] }) };
        target.blocks.push({ type: "widget", name: "FORM" });
      } else if (lines.every((line) => line.startsWith("- "))) target.blocks.push({ type: "ul", items: lines.map((line) => parseInline(line.slice(2))) });
      else if (lines.length > 1 && lines.every((line, index) => line.startsWith(`${index + 1}. `)))
        target.blocks.push({ type: "ol", items: lines.map((line) => parseInline(line.replace(/^\d+\. /, ""))) });
      else if (lines.length === 1 && !/^[#>|{-]/.test(first)) target.blocks.push({ type: "p", content: parseInline(first) });
      else fail(id, `unsupported block "${first}"`);
    } else {
      if (lines.length !== 1 || /^[#>|{-]/.test(first)) fail(id, `expected a paragraph, found "${first}"`);
      const content = parseInline(first);
      if (mode === "intro") page.intro.push(content);
      else if (mode === "faq" && page.faq.length && !page.faq[page.faq.length - 1].a) page.faq[page.faq.length - 1].a = content;
      else if (mode === "contact" && !page.contact) page.contact = content;
      else fail(id, `unexpected paragraph "${first}"`);
    }
  }
  if (!page.h1 || page.intro.length !== 2 || !page.sections.length || !page.contact || !page.resources.length) fail(id, "incomplete page");
  if (page.faq.length !== 3 || page.faq.some((item) => !item.a)) fail(id, "expected three complete questions");
  return page;
}

function parseCard(markdown) {
  const text = markdown.split("\n## Caseta și meniul")[1]?.split("\nÎn meniul Services EN")[0] ?? fail("card", "missing");
  const [, title, description] = text.match(/^### (.+)\n\n(.+)\n/m) ?? fail("card", "missing title");
  const cta = text.match(/^\[([^\]]+)\]\((\S+)\)\s*$/m) ?? fail("card", "missing link");
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\((\S+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  return { title, description, subServices, to: cta[2], cta: cta[1], wideWhenAlone: true };
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pairs = routePairs(markdown);
  const pages = [...markdown.matchAll(/^## Configurare (\d\d) \|[^\n]*\n([\s\S]*?)<!-- START EN \1 -->([\s\S]*?)<!-- END EN \1 -->/gm)].map((match) =>
    parsePage(match[1], match[2], match[3], pairs.get(match[1])),
  );
  if (pages.length !== 10) fail("all", `expected 10 pages, found ${pages.length}`);
  const [pillar, ...children] = pages;
  if (pillar.related.length) fail(pillar.path, "the pillar must not list related services");
  const label = new Map(pages.map((page) => [page.path, page.label]));
  for (const page of children) {
    if (!page.related.length || page.related.some((link) => label.get(link.to) !== link.label)) fail(page.path, "related links do not match the route table");
    if (page.form && !page.form.ro.startsWith(`${page.roPath}#`)) fail(page.path, "the Romanian form belongs to another page");
  }
  const card = parseCard(markdown);
  const expected = children.map((page) => ({ label: page.label, to: page.path }));
  if (card.to !== pillar.path || card.title !== pillar.label || JSON.stringify(card.subServices) !== JSON.stringify(expected)) fail("card", "does not match the route table");
  if (/<!--|START EN|END EN|Configurare|\*|\]\(|\{\{|[\u2014\u2013]/.test(JSON.stringify({ card, pages }))) fail("all", "an internal marker or a long dash reached the public text");
  return { card, pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = buildPages();
  writeFileSync(OUTPUT, JSON.stringify(data, null, 2) + "\n");
  writeFileSync(INDEX_OUTPUT, JSON.stringify(indexOf(data), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)} and ${path.relative(root, INDEX_OUTPUT)}`);
}

/**
 * Turns content/criminal-trials-appeals/source.md (the approved document, kept
 * verbatim) into src/lib/schemas/criminal-trials-appeals.json, the single source
 * for the text of the ten English "Criminal trials and appeals" pages and of
 * their /en/services card. Only the public parts are read: the card text and
 * the START EN / END EN blocks; instructions and labels never reach the output.
 * Run: node scripts/build-criminal-trials-appeals.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseInline as parseLinks } from "./build-drept-penal-international.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/criminal-trials-appeals/source.md");
export const OUTPUT = path.join(root, "src/lib/schemas/criminal-trials-appeals.json");

const FAQ_TITLE = "Frequently asked questions";
const CONTACT_TITLE = "Contact - free initial assessment";
const RESOURCES_TITLE = "Legal sources";
const RELATED_TITLE = "Related services";

const fail = (page, message) => {
  throw new Error(`criminal-trials-appeals ${page}: ${message}`);
};

/** Links plus the Romanian terms written in italics (*termen*), marked as Romanian text. */
export function parseInline(source) {
  const out = [];
  let last = 0;
  for (const match of source.matchAll(/(?<![*\w])\*([^*\n]+)\*(?![*\w])/g)) {
    out.push(...parseLinks(source.slice(last, match.index)));
    out.push({ text: match[1], lang: "ro" });
    last = match.index + match[0].length;
  }
  out.push(...parseLinks(source.slice(last)));
  return out;
}

const routePairs = (markdown) => {
  const pairs = new Map();
  for (const row of markdown.matchAll(/^\| (\d\d) \| (.+?) \| (\/\S+) \| (\/\S+) \|\s*$/gm)) {
    pairs.set(row[1], { label: row[2], ro: row[3], en: row[4] });
  }
  return pairs;
};

/**
 * In four article citations the approved document carries a page address where a paragraph
 * number stood, e.g. "Article 466(/en/services/criminal-appeal)" for "Article 466(3)": the
 * provisional link numbers (1, 3, 8) were swapped for the addresses of pages 01, 03 and 08.
 * The source file stays verbatim; the public text gets the number back. A real link always
 * follows "]", so only a bare "(/en/services/...)" is touched.
 */
export function restoreArticleNumbers(markdown) {
  const numbers = new Map([...routePairs(markdown)].map(([id, pair]) => [pair.en, Number(id)]));
  return markdown.replace(/(?<!\])\((\/en\/services\/[\w-]+)\)/g, (whole, target) => {
    if (!numbers.has(target)) throw new Error(`criminal-trials-appeals: stray address ${whole} cannot be restored`);
    return `(${numbers.get(target)})`;
  });
}

function toBlock(id, lines) {
  const first = lines[0];
  if (lines.every((line) => line.startsWith("- "))) return { type: "ul", items: lines.map((line) => parseInline(line.slice(2))) };
  if (lines.every((line) => /^\d+\. /.test(line))) return { type: "ol", items: lines.map((line) => parseInline(line.replace(/^\d+\. /, ""))) };
  if (lines.length === 1 && !/^[#>|-]/.test(first)) return { type: "p", content: parseInline(first) };
  return fail(id, `unsupported block starting with "${first.slice(0, 40)}"`);
}

const linkList = (id, block, internal) => {
  if (block.type !== "ul") fail(id, "expected a list of links");
  return block.items.map((item) => {
    const link = item[0];
    if (item.length !== 1 || !(internal ? link.to : link.href)) fail(id, "each list item must be a single link");
    return internal ? { label: link.text, to: link.to } : { label: link.text, href: link.href };
  });
};

function parsePage(id, sheet, text, pair) {
  const meta = {};
  for (const [key, name] of [["url", "URL"], ["title", "Title tag"], ["description", "Meta description"]]) {
    const match = sheet.match(new RegExp(`^- ${name}: (.+?)\\s*$`, "m"));
    if (!match) fail(id, `missing ${name}`);
    meta[key] = match[1];
  }
  if (!pair || pair.en !== meta.url) fail(id, "the URL is missing from the route table");
  const h1Match = text.match(/^# (.+?)\s*$/m);
  if (!h1Match) fail(id, "missing H1");
  const chunks = text
    .slice(h1Match.index + h1Match[0].length)
    .split(/\n\s*\n/)
    .map((chunk) => chunk.split("\n").map((line) => line.trimEnd()).filter(Boolean))
    .filter((lines) => lines.length);

  const page = {
    path: meta.url,
    roPath: pair.ro,
    label: pair.label,
    title: meta.title,
    description: meta.description,
    h1: h1Match[1],
    intro: [],
    sections: [],
    faq: [],
    contact: null,
    resources: [],
    related: [],
  };

  let mode = "intro";
  let section = null;
  let sub = null;
  for (const lines of chunks) {
    const first = lines[0];
    if (lines.length === 1 && first.startsWith("## ")) {
      const h2 = first.slice(3).trim();
      sub = null;
      if (h2 === FAQ_TITLE) mode = "faq";
      else if (h2 === CONTACT_TITLE) mode = "contact";
      else if (h2 === RESOURCES_TITLE) mode = "resources";
      else if (h2 === RELATED_TITLE) mode = "related";
      else {
        if (mode !== "intro" && mode !== "body") fail(id, `section "${h2}" outside the page body`);
        mode = "body";
        section = { h2, blocks: [], subsections: [] };
        page.sections.push(section);
      }
      continue;
    }
    if (lines.length === 1 && first.startsWith("### ")) {
      const h3 = first.slice(4).trim();
      if (mode === "faq") page.faq.push({ q: h3, a: null });
      else if (mode === "body" && section) {
        sub = { h3, blocks: [] };
        section.subsections.push(sub);
      } else fail(id, `unexpected H3 "${h3}"`);
      continue;
    }
    const block = toBlock(id, lines);
    if (mode === "intro") {
      if (block.type !== "p") fail(id, "the intro must be paragraphs");
      page.intro.push(block.content);
    } else if (mode === "body") (sub ?? section).blocks.push(block);
    else if (mode === "faq") {
      const item = page.faq.at(-1);
      if (!item || item.a || block.type !== "p") fail(id, "each question needs exactly one answer paragraph");
      item.a = block.content;
    } else if (mode === "contact") {
      if (page.contact || block.type !== "p") fail(id, "the contact section needs exactly one paragraph");
      page.contact = block.content;
    } else if (mode === "resources") page.resources.push(...linkList(id, block, false));
    else if (mode === "related") page.related.push(...linkList(id, block, true));
  }

  if (page.intro.length !== 2) fail(id, `expected two intro paragraphs, found ${page.intro.length}`);
  if (page.sections.length < 1) fail(id, "missing sections");
  if (page.faq.length !== 3 || page.faq.some((item) => !item.a)) fail(id, "expected three complete questions");
  if (!page.contact) fail(id, "missing contact paragraph");
  if (page.resources.length < 1) fail(id, "missing legal sources");
  return page;
}

function parseCard(markdown) {
  const start = markdown.indexOf("H3 nou: ");
  const end = markdown.indexOf("\nÎn dropdownul Services", start);
  if (start === -1 || end === -1) throw new Error("criminal-trials-appeals: missing card text");
  const text = markdown.slice(start, end);
  const title = text.match(/^H3 nou: (.+?)\s*$/m)?.[1];
  const description = text.match(/^Paragraf: (.+?)\s*$/m)?.[1];
  const cta = text.match(/^\[([^\]]+)\]\(([^)]+)\)\s*$/m);
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  if (!title || !description || !cta || subServices.length !== 9) throw new Error("criminal-trials-appeals: incomplete card text");
  return { title, description, subServices, to: cta[2], cta: cta[1] };
}

export function buildPages(verbatim = readFileSync(SOURCE, "utf8")) {
  const markdown = restoreArticleNumbers(verbatim);
  const pairs = routePairs(markdown);
  const pages = [];
  for (const match of markdown.matchAll(/^## Configurare (\d\d) \|[^\n]*\n([\s\S]*?)<!-- START EN \1 -->([\s\S]*?)<!-- END EN \1 -->/gm)) {
    pages.push(parsePage(match[1], match[2], match[3], pairs.get(match[1])));
  }
  if (pages.length !== 10) throw new Error(`criminal-trials-appeals: expected 10 pages, found ${pages.length}`);
  const pillar = pages[0];
  if (pillar.related.length) throw new Error("criminal-trials-appeals: the pillar must not list related services");
  for (const page of pages.slice(1)) {
    if (page.related.length < 1) fail(page.path, "missing related services");
    for (const link of page.related) {
      const target = pages.find((other) => other.path === link.to);
      if (!target || target.label !== link.label) fail(page.path, `related link ${link.to} does not match the route table`);
    }
  }
  const card = parseCard(markdown);
  if (card.to !== pillar.path || card.title !== pillar.label) throw new Error("criminal-trials-appeals: the card does not match the pillar");
  card.subServices.forEach((sub, index) => {
    const target = pages[index + 1];
    if (target.path !== sub.to || target.label !== sub.label) throw new Error(`criminal-trials-appeals: card link ${sub.to} does not match the route table`);
  });
  const json = JSON.stringify({ card, pages });
  if (/<!--|START EN|END EN|Configurare|\*|\]\(|\(\/|\{\{|\}\}|[\u2014\u2013]/.test(json)) {
    throw new Error("criminal-trials-appeals: an internal marker or a long dash reached the public text");
  }
  return { card, pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(OUTPUT, JSON.stringify(buildPages(), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)}`);
}

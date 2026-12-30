/**
 * Turns content/aparare-instanta/sursa.md (the approved document, kept verbatim)
 * into src/lib/schemas/aparare-instanta.json, the single source for the text of
 * the ten "Apărare în instanță și căi de atac" pages and of their /servicii card.
 * Only the public parts are read: the card text and the START RO / END RO blocks.
 * Run: node scripts/build-aparare-instanta.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseInline } from "./build-drept-penal-international.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/aparare-instanta/sursa.md");
export const OUTPUT = path.join(root, "src/lib/schemas/aparare-instanta.json");

const FAQ_TITLE = "Întrebări frecvente";
const RESOURCES_TITLE = "Temeiuri legale și surse";
const RELATED_TITLE = "Servicii conexe";

const fail = (page, message) => {
  throw new Error(`${page}: ${message}`);
};

const chunksOf = (text) =>
  text
    .split(/\n\s*\n/)
    .map((chunk) => chunk.split("\n").map((line) => line.trimEnd()).filter(Boolean))
    .filter((lines) => lines.length && !(lines.length === 1 && lines[0] === "---"));

function toBlock(label, lines, widgets, tables) {
  const first = lines[0];
  // {{NAME}} on its own line: an interactive block the page mounts there.
  const widget = widgets && lines.length === 1 && first.match(/^\{\{([A-Z]+\d?)\}\}$/);
  if (widget) return { type: "widget", name: widget[1] };
  if (tables && lines.length > 2 && lines.every((line) => /^\|.*\|$/.test(line)) && /^[|-]+$/.test(lines[1])) {
    const [head, , ...rows] = lines.map((line) => line.slice(1, -1).split("|").map((cell) => parseInline(cell.trim())));
    if (rows.some((row) => row.length !== head.length)) fail(label, "uneven table rows");
    return { type: "table", head, rows };
  }
  if (lines.every((line) => line.startsWith("- "))) return { type: "ul", items: lines.map((line) => parseInline(line.slice(2))) };
  if (lines.every((line) => /^\d+\. /.test(line))) return { type: "ol", items: lines.map((line) => parseInline(line.replace(/^\d+\. /, ""))) };
  if (lines.length === 1 && !/^[#>|-]/.test(first)) return { type: "p", content: parseInline(first) };
  return fail(label, `unsupported block starting with "${first.slice(0, 40)}"`);
}

const linkList = (label, block, internal) => {
  if (block.type !== "ul") fail(label, "expected a list of links");
  return block.items.map((item) => {
    const link = item[0];
    if (item.length !== 1 || !(internal ? link.to : link.href)) fail(label, "each list item must be a single link");
    return internal ? { label: link.text, to: link.to } : { label: link.text, href: link.href };
  });
};

/**
 * One page of an approved document. Options: `widgets` accepts {{NAME}} blocks, `richIntro` keeps
 * links in the intro paragraphs, `relatedOptional` allows a page without "Servicii conexe",
 * `longFaq` allows answers of several paragraphs, `tables` accepts Markdown tables.
 */
export function parsePage(id, breadcrumb, config, text, { widgets = false, richIntro = false, relatedOptional = false, longFaq = false, tables = false } = {}) {
  const label = `RO ${id}`;
  const meta = {};
  for (const [key, name] of [["path", "URL"], ["title", "Title tag"], ["description", "Meta description"]]) {
    const match = config.match(new RegExp(`^- ${name}: (.+?)\\s*$`, "m"));
    if (!match) fail(label, `missing ${name}`);
    meta[key] = match[1];
  }
  const h1Match = text.match(/^# (.+?)\s*$/m);
  if (!h1Match) fail(label, "missing H1");

  const page = {
    path: meta.path,
    slug: meta.path.replace("/servicii/", ""),
    breadcrumb,
    title: meta.title,
    description: meta.description,
    h1: h1Match[1],
    intro: [],
    sections: [],
    faq: [],
    contactTitle: "",
    contact: null,
    resources: [],
    related: [],
  };

  let mode = "intro";
  let section = null;
  let sub = null;
  for (const lines of chunksOf(text.slice(h1Match.index + h1Match[0].length))) {
    const first = lines[0];
    if (lines.length === 1 && first.startsWith("## ")) {
      const h2 = first.slice(3).trim();
      sub = null;
      if (h2 === FAQ_TITLE) mode = "faq";
      else if (h2 === RESOURCES_TITLE) mode = "resources";
      else if (h2 === RELATED_TITLE) mode = "related";
      else if (mode === "faq") {
        // The section between the FAQ and the sources is the page's contact section.
        mode = "contact";
        page.contactTitle = h2;
      } else if (mode === "intro" || mode === "body") {
        mode = "body";
        section = { h2, blocks: [], subsections: [] };
        page.sections.push(section);
      } else fail(label, `unexpected section "${h2}"`);
      continue;
    }
    if (lines.length === 1 && first.startsWith("### ")) {
      const h3 = first.slice(4).trim();
      if (mode === "faq") page.faq.push({ q: h3, a: null });
      else if (mode === "body") {
        sub = { h3, blocks: [] };
        section.subsections.push(sub);
      } else fail(label, `unexpected H3 "${h3}"`);
      continue;
    }
    const block = toBlock(label, lines, widgets, tables);
    if (mode === "intro" && richIntro) {
      if (block.type !== "p") fail(label, "intro must be paragraphs");
      page.intro.push(block.content.length === 1 && !block.content[0].to ? block.content[0].text : block.content);
    } else if (mode === "intro") {
      if (block.type !== "p" || block.content.length !== 1 || block.content[0].bold) fail(label, "intro must be plain paragraphs");
      page.intro.push(block.content[0].text);
    } else if (mode === "body") (sub ?? section).blocks.push(block);
    else if (mode === "faq") {
      const item = page.faq.at(-1);
      // Only documents that allow it: later paragraphs of the same answer.
      if (longFaq && item?.a && block.type === "p") {
        (item.more ??= []).push(block.content);
        continue;
      }
      if (!item || item.a || block.type !== "p") fail(label, "each question needs exactly one answer paragraph");
      item.a = block.content;
    } else if (mode === "contact") {
      if (page.contact || block.type !== "p") fail(label, "the contact section needs exactly one paragraph");
      page.contact = block.content;
    } else if (mode === "resources") page.resources.push(...linkList(label, block, false));
    else if (mode === "related") page.related.push(...linkList(label, block, true));
  }

  if (page.intro.length !== 2) fail(label, `expected two intro paragraphs, found ${page.intro.length}`);
  if (page.sections.length < 1) fail(label, "missing sections");
  if (page.faq.length < 1 || page.faq.some((item) => !item.a)) fail(label, "incomplete FAQ");
  if (!page.contact || !page.contactTitle) fail(label, "missing contact section");
  if (page.resources.length < 1) fail(label, "missing sources");
  if (page.related.length < 1 && !relatedOptional) fail(label, "missing related services");
  return page;
}

function parseCard(markdown) {
  const start = markdown.indexOf("### Textul casetei noi");
  const end = markdown.indexOf("\nÎn dropdownul Servicii RO", start);
  if (start === -1 || end === -1) throw new Error("aparare-instanta: missing card text");
  const text = markdown.slice(start, end);
  const title = text.match(/^H3: (.+?)\s*$/m)?.[1];
  const description = text.match(/^Paragraf: (.+?)\s*$/m)?.[1];
  const cta = text.match(/^Link final distinct: \[([^\]]+)\]\(([^)]+)\)/m);
  const subServices = [...text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)\s*$/gm)].map((match) => ({ label: match[1], to: match[2] }));
  if (!title || !description || !cta || subServices.length !== 9) throw new Error("aparare-instanta: incomplete card text");
  return { title, description, subServices, to: cta[2], cta: cta[1] };
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pages = [];
  const pattern = /^## Configurare (\d\d) \| (.+?)\s*$([\s\S]*?)<!-- START RO \1 -->([\s\S]*?)<!-- END RO \1 -->/gm;
  for (const match of markdown.matchAll(pattern)) pages.push(parsePage(match[1], match[2], match[3], match[4]));
  if (pages.length !== 10) throw new Error(`aparare-instanta: expected 10 pages, found ${pages.length}`);
  const card = parseCard(markdown);
  const json = JSON.stringify({ card, pages });
  if (/<!--|START RO|END RO|Configurare \d|[\u2014\u2013]/.test(json)) {
    throw new Error("aparare-instanta: an internal marker or a long dash reached the public text");
  }
  return { card, pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(OUTPUT, JSON.stringify(buildPages(), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)}`);
}

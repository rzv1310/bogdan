/**
 * Turns content/international-criminal-law/source.md (the approved document,
 * kept verbatim) into src/lib/schemas/international-criminal-law.json, the
 * single source for the text of the seven English international criminal law
 * pages. Only the public parts are read: the Romanian instructions, the
 * configuration labels and the START/END markers never reach the output.
 * Run: node scripts/build-international-criminal-law.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseInline } from "./build-drept-penal-international.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/international-criminal-law/source.md");
export const OUTPUT = path.join(root, "src/lib/schemas/international-criminal-law.json");

const FAQ_TITLE = "Frequently asked questions";
const CONTACT_TITLE = "Contact - free initial assessment";
const RESOURCES_TITLE = "Official resources";
const RELATED_TITLE = "Related services";

const fail = (page, message) => {
  throw new Error(`international-criminal-law ${page}: ${message}`);
};

function parsePage(id, sheet, text, pair) {
  const meta = {};
  for (const [key, pattern] of [
    ["url", /^- URL (.+?)\s*$/m],
    ["title", /^- Title tag: (.+?)\s*$/m],
    ["description", /^- Meta description: (.+?)\s*$/m],
  ]) {
    const match = sheet.match(pattern);
    if (!match) fail(id, `missing ${key}`);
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

    let block;
    if (lines.every((line) => line.startsWith("- "))) {
      block = { type: "ul", items: lines.map((line) => parseInline(line.slice(2))) };
    } else if (lines.every((line) => /^\d+\. /.test(line))) {
      block = { type: "ol", items: lines.map((line) => parseInline(line.replace(/^\d+\. /, ""))) };
    } else if (lines.every((line) => line.startsWith(">"))) {
      // The only quote is the Romanian sentence to show an officer.
      block = { type: "quote", lang: "ro", content: parseInline(lines.map((line) => line.replace(/^>\s?/, "")).join(" ")) };
    } else if (lines.length === 1 && !/^[#>-]/.test(first)) {
      block = { type: "p", content: parseInline(first) };
    } else fail(id, `unsupported block starting with "${first.slice(0, 40)}"`);

    if (mode === "intro") {
      if (block.type !== "p" || block.content.length !== 1 || block.content[0].bold) fail(id, "intro must be plain paragraphs");
      page.intro.push(block.content[0].text);
    } else if (mode === "body") {
      (sub ?? section).blocks.push(block);
    } else if (mode === "faq") {
      const item = page.faq.at(-1);
      if (!item || item.a || block.type !== "p") fail(id, "each question needs exactly one answer paragraph");
      item.a = block.content;
    } else if (mode === "contact") {
      if (page.contact || block.type !== "p") fail(id, "the contact block needs exactly one paragraph");
      page.contact = block.content;
    } else if (mode === "resources") {
      if (block.type !== "ul") fail(id, "resources must be a list of links");
      for (const item of block.items) {
        if (item.length !== 1 || !item[0].href) fail(id, "each resource must be a single external link");
        page.resources.push({ label: item[0].text, href: item[0].href });
      }
    } else if (mode === "related") {
      if (block.type !== "ul") fail(id, "related services must be a list of links");
      for (const item of block.items) {
        if (item.length !== 1 || !item[0].to) fail(id, "each related service must be a single internal link");
        page.related.push({ label: item[0].text, to: item[0].to });
      }
    }
  }

  if (page.intro.length < 1 || page.intro.length > 2) fail(id, "the intro needs one or two paragraphs");
  if (!page.contact) fail(id, "missing contact paragraph");
  if (page.faq.length !== 3 || page.faq.some((item) => !item.a)) fail(id, "expected three complete questions");
  if (page.resources.length < 1) fail(id, "missing resources");
  return page;
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const pairs = new Map();
  for (const row of markdown.matchAll(/^\| (\d\d) \| (\/\S+) \| (\/\S+) \| (.+?) \|\s*$/gm)) {
    pairs.set(row[1], { ro: row[2], en: row[3], label: row[4] });
  }
  const pages = [];
  for (const match of markdown.matchAll(/^## Configurare (\d\d) \|[^\n]*\n([\s\S]*?)<!-- START EN \1 -->([\s\S]*?)<!-- END EN \1 -->/gm)) {
    pages.push(parsePage(match[1], match[2], match[3], pairs.get(match[1])));
  }
  if (pages.length !== 7) throw new Error(`international-criminal-law: expected 7 pages, found ${pages.length}`);
  for (const page of pages) {
    for (const link of page.related) {
      const target = pages.find((other) => other.path === link.to);
      if (!target || target.label !== link.label) throw new Error(`international-criminal-law: related link ${link.to} on ${page.path} does not match the route table`);
    }
  }
  const json = JSON.stringify(pages);
  if (/<!--|Configurare|\{\{|\}\}|[\u2014\u2013]/.test(json)) {
    throw new Error("international-criminal-law: an internal marker or a long dash reached the public text");
  }
  return { pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(OUTPUT, JSON.stringify(buildPages(), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)}`);
}

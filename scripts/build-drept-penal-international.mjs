/**
 * Turns content/drept-penal-international/sursa.md (the approved document,
 * kept verbatim) into src/lib/schemas/drept-penal-international.json, the
 * single source for the text of the seven international criminal law pages.
 * Only the public parts are read: page markers, technical sheets and the
 * {{HERO}} / {{WA}} / {{CONTACT}} placeholders never reach the output.
 * Run: node scripts/build-drept-penal-international.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SOURCE = path.join(root, "content/drept-penal-international/sursa.md");
export const OUTPUT = path.join(root, "src/lib/schemas/drept-penal-international.json");

/** Inline text -> [{ text, bold?, to?, href? }] (bold and links only). */
export function parseInline(source, bold = false) {
  const out = [];
  const push = (text, extra = {}) => {
    if (!text) return;
    out.push({ text, ...(bold ? { bold: true } : {}), ...extra });
  };
  const pattern = /\*\*([\s\S]+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of source.matchAll(pattern)) {
    push(source.slice(last, match.index));
    if (match[1] !== undefined) out.push(...parseInline(match[1], true));
    else push(match[2], match[3].startsWith("/") ? { to: match[3] } : { href: match[3] });
    last = match.index + match[0].length;
  }
  push(source.slice(last));
  return out;
}

const fail = (page, message) => {
  throw new Error(`drept-penal-international ${page}: ${message}`);
};

function parsePage(label, text) {
  const meta = {};
  for (const key of ["URL", "Breadcrumb", "Title", "Description"]) {
    const match = text.match(new RegExp(`^${key} (.+?)\\s*$`, "m"));
    if (!match) fail(label, `missing ${key}`);
    meta[key] = match[1];
  }
  const h1Match = text.match(/^# (.+?)\s*$/m);
  if (!h1Match) fail(label, "missing H1");
  const body = text.slice(h1Match.index + h1Match[0].length);

  const chunks = body
    .split(/\n\s*\n/)
    .map((chunk) => chunk.split("\n").map((line) => line.trimEnd()).filter(Boolean))
    .filter((lines) => lines.length && !(lines.length === 1 && lines[0] === "---"));

  const page = {
    path: meta.URL,
    slug: meta.URL.replace("/servicii/", ""),
    breadcrumb: meta.Breadcrumb,
    title: meta.Title,
    description: meta.Description,
    h1: h1Match[1],
    intro: [],
    sections: [],
    faq: [],
    contact: null,
    resources: [],
  };

  let mode = "intro";
  let section = null;
  let sub = null;
  let waCount = 0;
  let afterWa = false;

  for (const lines of chunks) {
    const first = lines[0];
    const marker = lines.length === 1 && first.match(/^\{\{(\w+)\}\}$/);
    if (marker) {
      if (marker[1] === "HERO" && mode === "intro") mode = "body";
      else if (marker[1] === "WA" && mode === "body" && section) {
        section.whatsapp = true;
        waCount += 1;
        afterWa = true;
      } else if (marker[1] === "CONTACT") mode = "contact";
      else fail(label, `unexpected marker ${first}`);
      continue;
    }
    if (lines.length === 1 && first.startsWith("## ")) {
      const h2 = first.slice(3).trim();
      afterWa = false;
      sub = null;
      if (h2 === "Întrebări frecvente") mode = "faq";
      else if (h2 === "Resurse oficiale") mode = "resources";
      else {
        if (mode !== "body") fail(label, `section "${h2}" outside the page body`);
        section = { h2, blocks: [], subsections: [] };
        page.sections.push(section);
      }
      continue;
    }
    if (afterWa) fail(label, "the WhatsApp marker must close its section");
    if (lines.length === 1 && first.startsWith("### ")) {
      const h3 = first.slice(4).trim();
      if (mode === "faq") page.faq.push({ q: h3, a: null });
      else if (mode === "body" && section) {
        sub = { h3, blocks: [] };
        section.subsections.push(sub);
      } else fail(label, `unexpected H3 "${h3}"`);
      continue;
    }

    let block;
    if (lines.every((line) => line.startsWith("- "))) {
      block = { type: "ul", items: lines.map((line) => parseInline(line.slice(2))) };
    } else if (lines.every((line) => /^\d+\. /.test(line))) {
      block = { type: "ol", items: lines.map((line) => parseInline(line.replace(/^\d+\. /, ""))) };
    } else if (lines.every((line) => line.startsWith(">"))) {
      block = { type: "quote", content: parseInline(lines.map((line) => line.replace(/^>\s?/, "")).join(" ")) };
    } else if (lines.length === 1 && !/^[#>-]/.test(first)) {
      block = { type: "p", content: parseInline(first) };
    } else fail(label, `unsupported block starting with "${first.slice(0, 40)}"`);

    if (mode === "intro") {
      if (block.type !== "p" || block.content.length !== 1 || block.content[0].bold) fail(label, "intro must be plain paragraphs");
      page.intro.push(block.content[0].text);
    } else if (mode === "body") {
      if (!section) fail(label, "text before the first section");
      (sub ?? section).blocks.push(block);
    } else if (mode === "faq") {
      const item = page.faq.at(-1);
      if (!item || item.a || block.type !== "p") fail(label, "each question needs exactly one answer paragraph");
      item.a = block.content;
    } else if (mode === "contact") {
      if (page.contact || block.type !== "p") fail(label, "the contact block needs exactly one paragraph");
      page.contact = block.content;
    } else if (mode === "resources") {
      if (block.type !== "ul") fail(label, "resources must be a list of links");
      for (const item of block.items) {
        if (item.length !== 1 || !item[0].href) fail(label, "each resource must be a single external link");
        page.resources.push({ label: item[0].text, href: item[0].href });
      }
    }
  }

  if (page.intro.length < 1) fail(label, "missing intro");
  if (waCount !== 1) fail(label, `expected one WhatsApp marker, found ${waCount}`);
  if (!page.contact) fail(label, "missing contact paragraph");
  if (page.faq.length < 1 || page.faq.some((item) => !item.a)) fail(label, "incomplete FAQ");
  if (page.resources.length < 1) fail(label, "missing resources");
  return page;
}

export function buildPages(markdown = readFileSync(SOURCE, "utf8")) {
  const end = markdown.indexOf("\n## Sfârșitul textelor publice");
  if (end === -1) throw new Error("drept-penal-international: missing end marker");
  const parts = markdown.slice(0, end).split(/^## (P\d) \| Fișă tehnică\s*$/m);
  const pages = [];
  for (let i = 1; i < parts.length; i += 2) pages.push(parsePage(parts[i], parts[i + 1]));
  if (pages.length !== 7) throw new Error(`drept-penal-international: expected 7 pages, found ${pages.length}`);
  const json = JSON.stringify(pages);
  if (/\{\{|\}\}|Fișă tehnică|\bP[0-6]\b|[\u2014\u2013]/.test(json)) {
    throw new Error("drept-penal-international: an internal marker or a long dash reached the public text");
  }
  return { pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(OUTPUT, JSON.stringify(buildPages(), null, 2) + "\n");
  console.log(`Wrote ${path.relative(root, OUTPUT)}`);
}

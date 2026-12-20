/**
 * Turns content/plangeri/*.md into src/lib/schemas/plangeri.json, the single
 * source for the text of /blog/plangere-penala and /blog/plangere-prealabila.
 * The Markdown subset is fixed: headings with {#id}, paragraphs, bold, links,
 * lists, tables, blockquotes and the special comment markers. No HTML is
 * passed through. Run: node scripts/build-plangeri.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILES = ["plangere-penala.md", "plangere-prealabila.md"];

/** Inline text -> [{ t, b?, href? }] (bold and links only). */
export function parseInline(source, bold = false) {
  const out = [];
  const push = (t, extra = {}) => {
    if (!t) return;
    out.push({ t, ...(bold ? { b: true } : {}), ...extra });
  };
  const pattern = /\*\*([\s\S]+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of source.matchAll(pattern)) {
    push(source.slice(last, match.index));
    if (match[1] !== undefined) out.push(...parseInline(match[1], true));
    else push(match[2], { href: match[3] });
    last = match.index + match[0].length;
  }
  push(source.slice(last));
  return out;
}

const cells = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => parseInline(cell.trim()));

export function parseArticle(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const meta = {};
  let i = 0;
  if (lines[0] === "---") {
    for (i = 1; lines[i] !== "---"; i++) {
      const [, key, value] = lines[i].match(/^(\w+):\s*(.*)$/);
      meta[key] = value;
    }
    i++;
  }
  const blocks = [];
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const marker = line.match(/^<!--\s*([A-Z]+)(?::([a-z-]+))?\s*-->$/);
    if (marker) {
      blocks.push({ type: "marker", kind: marker[1], ...(marker[2] ? { key: marker[2] } : {}) });
      i++;
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.*?)(?:\s*\{#([a-z0-9-]+)\})?$/);
    if (heading) {
      blocks.push({
        type: "h",
        level: heading[1].length,
        ...(heading[3] ? { id: heading[3] } : {}),
        text: parseInline(heading[2]),
      });
      i++;
      continue;
    }
    if (line.startsWith(">")) {
      const paragraphs = [[]];
      for (; i < lines.length && lines[i].startsWith(">"); i++) {
        const inner = lines[i].replace(/^>\s?/, "");
        if (!inner.trim()) paragraphs.push([]);
        else paragraphs[paragraphs.length - 1].push(inner);
      }
      blocks.push({
        type: "quote",
        paragraphs: paragraphs.filter((p) => p.length).map((p) => parseInline(p.join(" "))),
      });
      continue;
    }
    if (line.startsWith("|")) {
      const rows = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i]);
      blocks.push({ type: "table", head: cells(rows[0]), rows: rows.slice(2).map(cells) });
      continue;
    }
    const listItem = /^(?:-|\d+\.)\s+(.*)$/;
    if (listItem.test(line)) {
      const ordered = /^\d+\./.test(line);
      const items = [];
      for (; i < lines.length && listItem.test(lines[i]); i++) items.push(parseInline(lines[i].match(listItem)[1]));
      blocks.push({ type: ordered ? "ol" : "ul", items });
      continue;
    }
    const paragraph = [];
    for (; i < lines.length && lines[i].trim() && !/^(#|>|\||<!--|-\s|\d+\.\s)/.test(lines[i]); i++) paragraph.push(lines[i]);
    blocks.push({ type: "p", text: parseInline(paragraph.join(" ")) });
  }
  return { path: meta.url, title: meta.title, description: meta.description, blocks };
}

export function buildAll() {
  return Object.fromEntries(
    FILES.map((file) => {
      const article = parseArticle(readFileSync(path.join(root, "content/plangeri", file), "utf8"));
      return [article.path, article];
    }),
  );
}

const plain = (inline) => inline.map((node) => node.t).join("");
const DOC_HREF = /^\/documente\/plangeri\/([a-z-]+)\.(docx|pdf)$/;

/**
 * The small part of the articles the JSON-LD needs (titles, the distinct
 * documents in order of first appearance, the visible external sources), so
 * schema-resurse.ts does not have to load the full text.
 */
export function buildMeta(all, modele) {
  const names = {
    penala: "Model de plângere penală pentru Poliție sau Parchet",
    stadiu: modele.stadiu[0],
    prealabila: "Model de plângere prealabilă",
    retragere: modele.retragere[0],
  };
  return Object.fromEntries(
    Object.values(all).map((article) => {
      const documents = new Map();
      const sources = new Map();
      let lastHeading = "";
      let inSources = false;
      for (const block of article.blocks) {
        if (block.type === "h") {
          lastHeading = plain(block.text);
          inSources = block.id === "surse";
        }
        const add = (key) => !documents.has(key) && documents.set(key, names[key] ?? lastHeading);
        if (block.type === "p") for (const node of block.text) if (DOC_HREF.test(node.href ?? "")) add(node.href.match(DOC_HREF)[1]);
        if (block.type === "marker" && block.kind === "FILE") add(block.key);
        if (inSources && block.type === "ul")
          for (const item of block.items)
            for (const node of item)
              if (node.href?.startsWith("http") && !sources.has(node.href) && !/^\d+$/.test(node.t)) sources.set(node.href, node.t);
      }
      return [
        article.path,
        {
          path: article.path,
          title: article.title,
          description: article.description,
          h1: plain(article.blocks.find((block) => block.type === "h" && block.level === 1).text),
          documents: [...documents].map(([key, name]) => ({ key, name })),
          sources: [...sources].map(([url, name]) => ({ name, url })),
        },
      ];
    }),
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = buildAll();
  const modele = JSON.parse(readFileSync(path.join(root, "src/lib/plangeri/modele.json"), "utf8"));
  writeFileSync(path.join(root, "src/lib/schemas/plangeri.json"), JSON.stringify(all, null, 1) + "\n");
  writeFileSync(path.join(root, "src/lib/schemas/plangeri-meta.json"), JSON.stringify(buildMeta(all, modele), null, 1) + "\n");
  console.log(`plangeri.json and plangeri-meta.json written (${FILES.length} articles)`);
}

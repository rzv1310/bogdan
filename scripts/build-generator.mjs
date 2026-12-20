/**
 * Builds public/instrumente/generator-plangere.html: the online complaint form
 * as ONE self-contained file (script, styles and fonts inlined) that the
 * article loads in a sandboxed iframe. Its Content-Security-Policy allows only
 * that exact script (by hash), inline styles and no connection of any kind, so
 * nothing the reader types can leave the frame. Runs in prebuild.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const result = await build({
  entryPoints: [path.join(root, "src/generator/main.tsx")],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2019",
  jsx: "automatic",
  legalComments: "none",
  charset: "utf8",
  // docx probes Node built-ins inside try/catch; in the browser they are empty.
  alias: { "@": path.join(root, "src"), buffer: path.join(root, "src/generator/empty.ts"), stream: path.join(root, "src/generator/empty.ts") },
  loader: { ".ttf": "base64" },
  define: { "process.env.NODE_ENV": '"production"' },
});
const script = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const style = readFileSync(path.join(root, "src/generator/styles.css"), "utf8").replace(/\s*\n\s*/g, "");
const hash = (text) => `'sha256-${createHash("sha256").update(text).digest("base64")}'`;
const csp = [
  "default-src 'none'",
  `script-src ${hash(script)}`,
  // Inline styles only: with img-src/font-src limited to data: and no connections, CSS cannot load anything.
  "style-src 'unsafe-inline'",
  "img-src data:",
  "font-src data:",
  "connect-src 'none'",
  "form-action 'none'",
  "base-uri 'none'",
  "object-src 'none'",
  "worker-src 'none'",
].join("; ");
const html = `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Formular pentru plângere penală</title>
<style>${style}</style>
</head>
<body>
<div id="root"></div>
<script>${script}</script>
</body>
</html>
`;
const out = path.join(root, "public/instrumente");
mkdirSync(out, { recursive: true });
writeFileSync(path.join(out, "generator-plangere.html"), html);
console.log(`generator-plangere.html written (${(html.length / 1024).toFixed(0)} KB)`);

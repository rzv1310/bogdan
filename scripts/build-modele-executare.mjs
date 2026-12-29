/**
 * Writes the seven empty models (Word and PDF) to public/modele/executare, from
 * src/lib/schemas/executare-modele.json and with the same export code as the online forms.
 * The clock and the random source are fixed, so the same text always gives the same files.
 * Runs in prebuild.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

process.env.TZ = "UTC";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const temp = mkdtempSync(path.join(tmpdir(), "modele-"));
const bundle = path.join(temp, "modele.mjs");
await build({
  entryPoints: [path.join(root, "src/lib/executare/export-modele.ts")],
  outfile: bundle,
  bundle: true,
  format: "esm",
  platform: "node",
  mainFields: ["module", "main"],
  alias: { "@": path.join(root, "src") },
  loader: { ".ttf": "base64" },
  banner: { js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);' },
});

const RealDate = Date;
const FIXED = RealDate.UTC(2026, 11, 29, 12);
globalThis.Date = class extends RealDate {
  constructor(...args) {
    if (args.length) super(...args);
    else super(FIXED);
  }
  static now() {
    return FIXED;
  }
};
let seed = 1;
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const { genereaza } = await import(pathToFileURL(bundle).href);
const out = path.join(root, "public/modele/executare");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const files = await genereaza();
for (const { name, data } of files) writeFileSync(path.join(out, name), data);
rmSync(temp, { recursive: true, force: true });
console.log(`modele/executare: ${files.length} files written`);

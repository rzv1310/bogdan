import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const SOURCES_WITH_INCOMING_LINKS = [
  "src/pages/Index.tsx",
  "src/lib/subServices/ro.ts",
  "content/plangeri/plangere-penala.md",
  "content/plangeri/plangere-prealabila.md",
  "src/generator/App.tsx",
];

const ANCHORED_COMPLAINT_LINK = /\/blog\/plangere-(?:penala|prealabila)#/g;

describe("linkurile către paginile de plângeri", () => {
  it.each(SOURCES_WITH_INCOMING_LINKS)("%s folosește numai adrese fără ancora", (file) => {
    const source = readFileSync(resolve(process.cwd(), file), "utf8");
    expect(source.match(ANCHORED_COMPLAINT_LINK)).toBeNull();
  });
});

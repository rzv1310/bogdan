import { readFileSync } from "node:fs";
import path from "node:path";
import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import PlangeriArticle from "./PlangeriArticle";
import { CookieConsentProvider } from "@/context/cookie-consent";
import { articles, documentsOf, h1Of, modele, sourcesOf, tocOf, PLANGERI_PATHS } from "@/lib/plangeri/articles";
import data from "@/lib/schemas/plangeri.json";
import meta from "@/lib/schemas/plangeri-meta.json";
import { resourcesGraph } from "@/lib/schema-resurse";
import { HERO_CTA_AFTER_DOWNLOAD, WHATSAPP_CTA } from "@/lib/plangeri/ui";
import { buildAll, buildMeta } from "../../../scripts/build-plangeri.mjs";

const FILES: Record<string, string> = {
  "/blog/plangere-penala": "plangere-penala.md",
  "/blog/plangere-prealabila": "plangere-prealabila.md",
};
const squash = (text: string) => text.replace(/\s+/g, " ").trim();

/** The source text of one Markdown file, block by block, with the syntax removed (independent of the parser). */
function sourceBlocks(file: string) {
  const markdown = readFileSync(path.resolve("content/plangeri", file), "utf8");
  return markdown
    .replace(/^---[\s\S]*?---\n/, "")
    .split("\n")
    .filter((line) => line.trim() && !/^<!--/.test(line) && !/^\|[-|\s]+\|$/.test(line) && line.trim() !== ">")
    .flatMap((line) => (line.startsWith("|") ? line.split("|").slice(1, -1) : [line]))
    .map((line) =>
      squash(
        line
          .replace(/^#{1,3}\s+/, "")
          .replace(/\s*\{#[a-z0-9-]+\}$/, "")
          .replace(/^>\s?/, "")
          .replace(/^(?:-|\d+\.)\s+/, "")
          .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
          .replace(/\*\*/g, ""),
      ),
    )
    .filter(Boolean);
}

const renderArticle = (route: string) =>
  render(
    <CookieConsentProvider>
      <MemoryRouter initialEntries={[route]}>
        <PlangeriArticle article={articles[route]} slots={{ generator: <div data-testid="generator" />, calculator: <div data-testid="calculator" /> }} />
      </MemoryRouter>
    </CookieConsentProvider>,
  );

describe.each(PLANGERI_PATHS)("%s", (route) => {
  it("is generated from the Markdown source and is up to date", () => {
    expect(buildAll()[route]).toEqual((data as Record<string, unknown>)[route]);
    expect(buildMeta(buildAll(), modele)[route]).toEqual((meta as Record<string, unknown>)[route]);
  });

  it("renders every block of the source text, in order, with no marker or Markdown left", () => {
    const { container } = renderArticle(route);
    const rendered = squash(container.textContent ?? "");
    let cursor = 0;
    for (const block of sourceBlocks(FILES[route])) {
      // Action groups drop the " · " separators between buttons.
      const parts = block.includes(" · ") ? block.split(" · ") : [block];
      for (const part of parts) {
        const at = rendered.indexOf(part, cursor);
        expect(at, `missing or out of order: ${part.slice(0, 80)}`).toBeGreaterThanOrEqual(0);
        cursor = at + part.length;
      }
    }
    expect(rendered).not.toMatch(/CUPRINS|FORMULAR:|GENERATOR|CALCULATOR|FILE:|\{#|\*\*|\]\(/);
    expect(container.innerHTML).not.toMatch(/[\u2013\u2014]/);
  });

  it("has one H1, unique ids and a target for every in-page link", () => {
    const { container } = renderArticle(route);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.querySelector("h1")!.textContent).toBe(h1Of(articles[route]));
    const ids = [...container.querySelectorAll("[id]")].map((element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const link of container.querySelectorAll('a[href^="#"]')) expect(ids).toContain(link.getAttribute("href")!.slice(1));
    // Links to the other article point at anchors that exist there.
    for (const link of container.querySelectorAll('a[href^="/blog/plang"]')) {
      const [target, hash] = link.getAttribute("href")!.split("#");
      const targetIds = articles[target].blocks.flatMap((block) => (block.type === "h" && block.id ? [block.id] : []));
      if (hash) expect(targetIds).toContain(hash);
    }
  });

  it("adds nofollow while preserving safe new-tab behavior on every external link", () => {
    const { container } = renderArticle(route);
    // The WhatsApp button is the owner's one exception (see the WhatsApp block tests).
    const external = [...container.querySelectorAll('a[href^="https://"]:not([href^="https://wa.me/"])')];
    expect(external.length).toBeGreaterThan(0);
    for (const link of external) {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")?.split(/\s+/)).toEqual(expect.arrayContaining(["noopener", "noreferrer", "nofollow"]));
    }
  });

  it("lists every H2 in the table of contents", () => {
    const { container } = renderArticle(route);
    const toc = container.querySelector('nav[aria-labelledby="cuprins-titlu"]')!;
    const h2 = [...container.querySelectorAll("h2")].map((heading) => heading.id);
    const linked = [...toc.querySelectorAll("a")].map((link) => link.getAttribute("href")!.slice(1));
    expect(linked.filter((id) => h2.includes(id))).toEqual(h2);
    expect(tocOf(articles[route]).length).toBe(h2.length);
  });

  it("offers a Word and a PDF link for each document and lists each document once in the schema", () => {
    const { container } = renderArticle(route);
    const documents = documentsOf(articles[route]);
    const hrefs = new Set([...container.querySelectorAll('a[href^="/documente/plangeri/"]')].map((link) => link.getAttribute("href")));
    expect([...hrefs].sort()).toEqual(documents.flatMap(({ key }) => [`/documente/plangeri/${key}.docx`, `/documente/plangeri/${key}.pdf`]).sort());
    const graph = resourcesGraph(route)!["@graph"] as Record<string, unknown>[];
    const list = graph.find((node) => node["@type"] === "ItemList") as { numberOfItems: number; itemListElement: { item: { name: string } }[] };
    expect(list.numberOfItems).toBe(documents.length);
    expect(list.itemListElement.map((entry) => entry.item.name)).toEqual(documents.map(({ name }) => name));
    const article = graph.find((node) => node["@type"] === "BlogPosting") as { headline: string; citation: { url: string }[] };
    expect(article.headline).toBe(h1Of(articles[route]));
    expect(article.citation.map(({ url }) => url)).toEqual(sourcesOf(articles[route]).map(({ url }) => url));
  });
});

describe.each([
  ["/blog/plangere-penala", "penala", "Ai nevoie de ajutor înainte să depui plângerea?"],
  ["/blog/plangere-prealabila", "prealabila", "Nu ești sigur de când curge termenul?"],
])("blocul de contact din zona de sus: %s", (route, key, initialTitle) => {
  const setup = () => {
    const { container } = renderArticle(route);
    const hero = container.querySelector("#plangeri-hero")!;
    // jsdom cannot follow the download link; the click handlers still run.
    hero.addEventListener("click", (event) => event.preventDefault());
    const blocks = () => [...hero.querySelectorAll("[data-plangeri-hero-cta]")];
    const word = hero.querySelector(`a[href="/documente/plangeri/${key}.docx"]`)!;
    const pdf = hero.querySelector(`a[href="/documente/plangeri/${key}.pdf"]`)!;
    return { hero, blocks, word, pdf };
  };
  const after = HERO_CTA_AFTER_DOWNLOAD[route];
  const expectAfter = (hero: Element, blocks: () => Element[]) => {
    expect(blocks()).toHaveLength(1);
    const [block] = blocks();
    expect(block.getAttribute("data-plangeri-hero-cta")).toBe("after-download");
    expect(squash(block.textContent ?? "")).toBe(`${after.title}${after.text}Sună-mă la 0745 506 443${after.note}`);
    expect(block.querySelector("strong")!.textContent).toBe(after.title);
    expect(hero.querySelectorAll('a[href^="tel:"]')).toHaveLength(1);
    expect(hero.querySelector('a[href^="tel:"]')!.getAttribute("href")).toBe("tel:+40745506443");
    expect(hero.textContent).not.toContain(initialTitle);
    expect(hero.textContent).not.toContain("Vrei să discutăm înainte să depui plângerea?");
  };

  it("shows only the article's own contact text at first", () => {
    const { hero, blocks } = setup();
    expect(blocks()).toHaveLength(1);
    expect(blocks()[0].getAttribute("data-plangeri-hero-cta")).toBe("initial");
    expect(blocks()[0].getAttribute("aria-live")).toBe("polite");
    expect(blocks()[0].textContent).toContain(initialTitle);
    expect(hero.querySelectorAll('a[href^="tel:"]')).toHaveLength(1);
    expect(hero.textContent).not.toContain(after.title);
  });

  it.each(["word", "pdf"] as const)("replaces it in place after a %s download, without a second message", (which) => {
    const { hero, blocks, ...links } = setup();
    fireEvent.click(links[which]);
    expectAfter(hero, blocks);
    expect(links[which].hasAttribute("download")).toBe(true);
  });

  it("stays the same after repeated clicks on both downloads", () => {
    const { hero, blocks, word, pdf } = setup();
    for (const link of [word, pdf, word, word, pdf]) fireEvent.click(link);
    expectAfter(hero, blocks);
  });
});

describe("primul buton galben de telefon pe mobil", () => {
  it("is centered only in the penal complaint hero and aligned left again from md", () => {
    const { container } = renderArticle("/blog/plangere-penala");
    const phone = container.querySelector('#plangeri-hero a[href="tel:+40745506443"]')!;
    expect(squash(phone.textContent ?? "")).toBe("Sună-mă la 0745 506 443");
    const group = phone.parentElement!;
    expect(group.className).toContain("justify-center");
    expect(group.className).toContain("md:justify-start");

    const other = renderArticle("/blog/plangere-prealabila").container;
    const otherPhone = other.querySelector('#plangeri-hero a[href="tel:+40745506443"]')!;
    expect(otherPhone.parentElement!.className).not.toContain("justify-center");
  });
});

describe("butoanele din zona de sus: /blog/plangere-penala", () => {
  const setup = () => {
    const { container } = renderArticle("/blog/plangere-penala");
    const hero = container.querySelector("#plangeri-hero")!;
    hero.addEventListener("click", (event) => event.preventDefault());
    const button = hero.querySelector("button[aria-controls]") as HTMLButtonElement;
    const panel = hero.querySelector(`[id="${button.getAttribute("aria-controls")}"]`)!;
    const cta = () => hero.querySelector("[data-plangeri-hero-cta]")!.getAttribute("data-plangeri-hero-cta");
    return { hero, button, panel, cta };
  };

  it("keeps the three options as real links in the page while the list is closed", () => {
    const { hero, button, panel } = setup();
    expect(squash(button.textContent ?? "")).toBe("Descarcă modelul gratuit");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(panel.className).toContain("invisible");
    const links = [...panel.querySelectorAll("a")];
    expect(links.map((link) => [link.getAttribute("href"), link.hasAttribute("download"), link.hasAttribute("rel")])).toEqual([
      ["/documente/plangeri/penala.docx", true, false],
      ["/documente/plangeri/penala.pdf", true, false],
      ["#modele", false, false],
    ]);
    expect(links.map((link) => squash(link.textContent ?? ""))).toEqual(["Descarcă WordModel editabil", "Descarcă PDFGata de tipărit", "Vezi toate cele 12 modeleÎn funcție de infracțiune"]);
    expect(hero.querySelectorAll('a[href="#completeaza-online"]')).toHaveLength(1);
    expect(hero.textContent).toContain("Gratuit · Fără cont · Direct în browser");
  });

  it("opens and closes with the button, Escape and a click outside", () => {
    const { button, panel } = setup();
    const isOpen = () => button.getAttribute("aria-expanded") === "true" && !panel.className.includes("invisible");
    fireEvent.click(button);
    expect(isOpen()).toBe(true);
    fireEvent.click(button);
    expect(isOpen()).toBe(false);
    fireEvent.click(button);
    fireEvent.keyDown(panel.querySelector("a")!, { key: "Escape" });
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(button);
    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(isOpen()).toBe(false);
  });

  it("changes the contact block only after Word or PDF, not after opening the list or going to the models", () => {
    const { button, panel, cta } = setup();
    fireEvent.click(button);
    expect(cta()).toBe("initial");
    fireEvent.click(panel.querySelector('a[href="#modele"]')!);
    expect(cta()).toBe("initial");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(button);
    fireEvent.click(panel.querySelector('a[href$="penala.pdf"]')!);
    expect(cta()).toBe("after-download");
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

});

describe.each(PLANGERI_PATHS)("poza avocatului din hero: %s", (route) => {
  it("is a link to the homepage", () => {
    const { container } = renderArticle(route);
    const hero = container.querySelector("#plangeri-hero")!;
    const photos = hero.querySelectorAll("img");
    expect(photos).toHaveLength(1);
    const link = photos[0].closest("a")!;
    expect(link.getAttribute("href")).toBe("/");
    expect(photos[0].getAttribute("alt")).toBe("Avocat Bogdan Lamatic, drept penal București");
  });
});

describe.each(PLANGERI_PATHS)("textul autorului din hero: %s", (route) => {
  it("hides the title author below md and adds the exact requested line immediately after the photo", () => {
    const { container } = renderArticle(route);
    const hero = container.querySelector("#plangeri-hero")!;
    const links = [...hero.querySelectorAll('a[href="/despre-mine"]')];
    expect(links).toHaveLength(2);
    expect(links[0].textContent).toBe("Avocat Bogdan Lamatic");
    const titleParagraph = links[0].closest("p")!;
    expect(titleParagraph.className).toContain("hidden");
    expect(titleParagraph.className).toContain("md:block");

    const photoLink = hero.querySelector("img")!.closest("a")!;
    const mobileParagraph = photoLink.nextElementSibling!;
    expect(mobileParagraph.tagName).toBe("P");
    expect(squash(mobileParagraph.textContent ?? "")).toBe("Avocat Bogdan Lamatic · Baroul București · 19+ ani de experiență în drept penal");
    expect(mobileParagraph.className).toContain("md:hidden");
    expect(mobileParagraph.querySelector('a[href="/despre-mine"]')).toBe(links[1]);
    expect(links[1].textContent).toBe("Avocat Bogdan Lamatic");
  });
});

describe("butoanele din zona de sus: /blog/plangere-prealabila", () => {
  it("groups Word and PDF under one button and keeps the calculator action separate", () => {
    const { container } = renderArticle("/blog/plangere-prealabila");
    const hero = container.querySelector("#plangeri-hero")!;
    const buttons = hero.querySelectorAll("button[aria-controls]");
    expect(buttons).toHaveLength(1);
    const button = buttons[0];
    expect(squash(button.textContent ?? "")).toBe("Descarcă model");
    expect(button.getAttribute("aria-expanded")).toBe("false");

    const panel = hero.querySelector(`[id="${button.getAttribute("aria-controls")}"]`)!;
    const links = [...panel.querySelectorAll("a")];
    expect(links.map((link) => [link.getAttribute("href"), link.hasAttribute("download")])).toEqual([
      ["/documente/plangeri/prealabila.docx", true],
      ["/documente/plangeri/prealabila.pdf", true],
    ]);
    expect(links.map((link) => squash(link.textContent ?? ""))).toEqual(["Descarcă WordModel editabil", "Descarcă PDFGata de tipărit"]);
    expect(panel.querySelector('a[href="#calculator"]')).toBeNull();

    const calculator = hero.querySelector('a[href="#calculator"]')!;
    expect(squash(calculator.textContent ?? "")).toBe("Calculează termenul");
    expect(hero.textContent).not.toContain("Calculează orientativ termenul");
    expect(hero.textContent).not.toContain("Gratuit · Fără cont · Direct în browser");
  });

  it("highlights only the requested deadline guidance paragraph", () => {
    const { container } = renderArticle("/blog/plangere-prealabila");
    const section = container.querySelector('[data-plangeri-section="calculator"]')!;
    const paragraphs = [...section.querySelectorAll("p")];
    const target = paragraphs.find((paragraph) => paragraph.textContent?.startsWith("Nu ești sigur de la ce dată se calculează termenul"));
    expect(target).toBeDefined();
    expect(target!.className).toContain("bg-[#faf0e6]");
    for (const paragraph of paragraphs.filter((item) => item !== target)) expect(paragraph.className).not.toContain("bg-[#faf0e6]");
  });

  it("reads the five notes above the calculator at 14 px", () => {
    const { container } = renderArticle("/blog/plangere-prealabila");
    const section = container.querySelector('[data-plangeri-section="calculator"]')!;
    const list = section.querySelector("ul");
    expect(list).not.toBeNull();
    expect(list!.children).toHaveLength(5);
    expect(list!.className).toContain("text-sm");
    expect(list!.className).toContain("leading-relaxed");
    for (const other of container.querySelectorAll("ul")) {
      if (other !== list) expect(other.className).not.toContain("text-sm");
    }
  });
});

describe("numărul de modele", () => {
  it("is 14 on the first article and 2 on the second: 32 files in all", () => {
    const counts = PLANGERI_PATHS.map((route) => documentsOf(articles[route]).length);
    expect(counts).toEqual([14, 2]);
    expect(counts.reduce((sum, count) => sum + count, 0) * 2).toBe(32);
  });
});

describe("WhatsApp block", () => {
  it("sits once at the end of the online filing section of /blog/plangere-penala, with the owner's exact link", () => {
    const { container } = renderArticle("/blog/plangere-penala");
    const blocks = container.querySelectorAll("[data-plangeri-whatsapp]");
    expect(blocks).toHaveLength(1);
    const block = blocks[0];
    expect(block.closest("section")?.querySelector("h2")?.id).toBe("depunere-online");
    expect(block.nextElementSibling).toBeNull();
    expect(squash(block.previousElementSibling?.textContent ?? "")).toMatch(/prin scrisoare recomandată\.$/);
    expect(block.querySelector("h1, h2, h3, h4")).toBeNull();
    expect(squash(block.textContent ?? "")).toBe(`${WHATSAPP_CTA.title}${WHATSAPP_CTA.label}${WHATSAPP_CTA.note}`);

    const links = block.querySelectorAll("a");
    expect(links).toHaveLength(1);
    const link = links[0];
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    const url = new URL(link.getAttribute("href")!);
    expect(`${url.origin}${url.pathname}`).toBe("https://wa.me/40745506443");
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(url.searchParams.get("text")).toBe("Bună ziua, domnule avocat! Am nevoie de ajutor pentru redactarea și depunerea unei plângeri penale.");

    const image = block.querySelector("img")!;
    expect(image.getAttribute("width")).toBe("80");
    expect(image.getAttribute("height")).toBe("80");
    expect(image.getAttribute("loading")).toBe("lazy");
    expect(image.getAttribute("decoding")).toBe("async");
  });

  it("is absent from /blog/plangere-prealabila", () => {
    const { container } = renderArticle("/blog/plangere-prealabila");
    expect(container.querySelector("[data-plangeri-whatsapp]")).toBeNull();
    expect(container.querySelector('a[href^="https://wa.me/"]')).toBeNull();
  });
});

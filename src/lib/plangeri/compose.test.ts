import { describe, expect, it } from "vitest";
import { PRIOR_SENTENCE, composeComplaint, emptyForm, fromText, styleOf, toText } from "./compose";
import { articles, documentsOf, PLANGERE_PENALA_PATH } from "./articles";
import { situations } from "./situations";

describe("plângerea generată", () => {
  it("leaves the blanks of the empty model when nothing was typed", () => {
    const text = toText(composeComplaint(emptyForm()));
    expect(text).toContain("Către [unitatea de poliție sau parchetul competent]");
    expect(text).toContain("[nume și prenume]");
    expect(text).toContain("Data [........................]");
    expect(text).toContain("Semnătura [...................................]");
  });

  it("includes the prior-complaint sentence only after explicit confirmation", () => {
    expect(PRIOR_SENTENCE).toBe("Dacă legea cere plângere prealabilă, declar expres că o formulez prin acest înscris.");
    expect(toText(composeComplaint(emptyForm()))).not.toContain(PRIOR_SENTENCE);
    expect(toText(composeComplaint({ ...emptyForm(), intentiePrealabila: true }))).toContain(PRIOR_SENTENCE);
  });

  it("adds the information request only when the reader asks for it", () => {
    const sentence = "Solicit confirmarea înregistrării";
    expect(toText(composeComplaint(emptyForm()))).not.toContain(sentence);
    expect(toText(composeComplaint({ ...emptyForm(), cerereInformare: true }))).toContain(sentence);
  });

  it("keeps personal data out of the document while they are left for completion by hand", () => {
    const form = { ...emptyForm(), nume: "Ana Exemplu", cnp: "1234567890123" };
    expect(toText(composeComplaint(form))).not.toContain("Ana Exemplu");
    expect(toText(composeComplaint({ ...form, personalOffline: false }))).toContain("Subsemnatul/Subsemnata Ana Exemplu, CNP 1234567890123");
  });

  it("never names an author the reader did not give and never invents annexes", () => {
    const unknown = toText(composeComplaint({ ...emptyForm(), autorNecunoscut: true, autor: "X" }));
    expect(unknown).toContain("Autor necunoscut");
    expect(unknown).not.toContain("Autor X");
    expect(unknown).not.toContain("Anexe:");
    expect(toText(composeComplaint({ ...emptyForm(), faraProbe: true, probe: "ceva" }))).toContain("Nu cunosc încă probe.");
  });

  it("keeps the reader's lines and special characters as plain text", () => {
    const descriere = "Rândul 1 cu <script>alert(1)</script> & ăâîșț\nRândul 2";
    const paragraphs = composeComplaint({ ...emptyForm(), descriere });
    expect(paragraphs).toContain(descriere);
    expect(fromText(toText(paragraphs))).toEqual(paragraphs);
  });

  it("recognises the title, the section headings and the signature line", () => {
    const styles = composeComplaint(emptyForm()).map(styleOf);
    expect(styles[0]).toBe("title");
    expect(styles.filter((style) => style === "heading")).toHaveLength(3);
    expect(styles.at(-1)).toBe("signature");
  });
});

describe("situațiile formularului", () => {
  it("offers the general option plus exactly the twelve models of the article", () => {
    const fileKeys = documentsOf(articles[PLANGERE_PENALA_PATH])
      .map(({ key }) => key)
      .filter((key) => !["penala", "stadiu"].includes(key));
    expect(fileKeys).toHaveLength(12);
    expect(situations.map(({ key }) => key)).toEqual(["penala", ...fileKeys]);
    expect(situations[0].label).toBe("Altă situație / Nu știu");
    for (const item of situations) expect(item.facts.length * item.consequences.length).toBeGreaterThan(0);
  });
});

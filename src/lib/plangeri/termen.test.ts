import { describe, expect, it } from "vitest";
import { aziBucuresti, dataRo, mesajUrgenta, reper } from "./termen";

// Same cases as content/plangeri/termen.test.mjs from the implementation package.
describe("reperul de trei luni", () => {
  it.each([
    ["2026-01-31", "2026-04-30"],
    ["2026-06-15", "2026-09-15"],
    ["2023-11-30", "2024-02-29"],
    ["2025-11-30", "2026-02-28"],
    ["2026-06-12", "2026-09-12"],
    ["2026-09-25", "2026-12-25"],
  ])("%s -> %s", (from, to) => {
    expect(reper(from, true, "2026-12-20")!.iso).toBe(to);
  });

  it("marks a weekend result and never adjusts it", () => {
    expect(reper("2026-06-12", true, "2026-12-20")).toEqual({ iso: "2026-09-12", weekend: true, atins: true });
  });

  it("does not calculate without the simple-case confirmation", () => {
    expect(reper("", false)).toBeNull();
  });

  it.each(["", "2026-02-29", "2026-13-01", "2026-12-21"])("rejects %s", (value) => {
    expect(() => reper(value, true, "2026-12-20")).toThrow();
  });

  it("uses the Bucharest calendar day", () => {
    expect(aziBucuresti(new Date("2026-07-01T22:30:00Z"))).toBe("2026-07-02");
  });

  it("formats the date in Romanian from the ISO parts", () => {
    expect(dataRo("2026-09-12")).toBe("12 septembrie 2026");
  });
});

describe("mesajul de urgență al calculatorului", () => {
  it.each([
    [45, "verde", "Mai ai aproximativ 45 de zile pentru depunerea plângerii."],
    [31, "verde", "Mai ai aproximativ 31 de zile pentru depunerea plângerii."],
    [30, "galben", "Mai sunt 30 de zile până la expirarea termenului estimat."],
    [15, "galben", "Mai sunt 15 zile până la expirarea termenului estimat."],
    [14, "portocaliu", "Termenul estimat se apropie. Pregătește documentele necesare."],
    [8, "portocaliu", "Termenul estimat se apropie. Pregătește documentele necesare."],
    [7, "rosu", "Mai sunt doar 7 zile până la expirarea termenului estimat."],
    [2, "rosu", "Mai sunt doar 2 zile până la expirarea termenului estimat."],
    [1, "rosu", "Mai este o singură zi până la expirarea termenului estimat."],
    [0, "rosu", "Astăzi este ultima zi estimată pentru depunerea plângerii."],
    [-1, "rosu", "Termenul estimat a fost depășit cu o zi. Verifică dacă situației tale i se aplică reguli speciale."],
    [-12, "rosu", "Termenul estimat a fost depășit cu 12 zile. Verifică dacă situației tale i se aplică reguli speciale."],
    [-40, "rosu", "Termenul estimat a fost depășit cu 40 de zile. Verifică dacă situației tale i se aplică reguli speciale."],
  ])("%i zile", (zile, nivel, mesaj) => {
    expect(mesajUrgenta(zile)).toEqual({ nivel, mesaj });
  });

  it("never states that the term is lost", () => {
    for (let zile = -400; zile <= 120; zile++) expect(mesajUrgenta(zile).mesaj).not.toMatch(/ai pierdut|nu mai poți|ești în termen/i);
  });
});

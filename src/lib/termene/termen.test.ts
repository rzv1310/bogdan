import { describe, expect, it } from "vitest";
import { ANI_ACOPERITI, PASTE_ORTODOX, pasteOrtodoxCalculat, sarbatoare, sarbatoriLegale } from "./sarbatori";
import { PUNTI, type Punte } from "./punti";
import { adaugaLuni, descrieZi, esteNelucratoare, nivelUrgenta, termenPeLuni, urmatoareaZiLucratoare, zileIntre, zileRo } from "./termen";

describe("calendarul sărbătorilor legale", () => {
  it("has a verified Orthodox Easter for every covered year, equal to the computed one", () => {
    for (const an of ANI_ACOPERITI) expect(PASTE_ORTODOX[an]).toBe(pasteOrtodoxCalculat(an));
  });

  it("holds the 2027 movable holidays given by the owner", () => {
    expect(sarbatoare("2027-04-30")).toBe("Vinerea Mare");
    expect(sarbatoare("2027-05-02")).toBe("Paștele (prima zi)");
    expect(sarbatoare("2027-05-03")).toBe("Paștele (a doua zi)");
    expect(sarbatoare("2027-06-20")).toBe("Rusaliile (prima zi)");
    expect(sarbatoare("2027-06-21")).toBe("Rusaliile (a doua zi)");
  });

  it("holds the 12 fixed holidays in every covered year", () => {
    const fixe = ["01-01", "01-02", "01-06", "01-07", "01-24", "05-01", "06-01", "08-15", "11-30", "12-01", "12-25", "12-26"];
    for (const an of ANI_ACOPERITI) for (const zi of fixe) expect(sarbatoare(`${an}-${zi}`), `${an}-${zi}`).not.toBeNull();
    expect(sarbatoriLegale(2027).size).toBe(17);
  });

  it("names both holidays when they fall on the same day, once", () => {
    // 1 June 2026 is both Children's Day and the second day of Pentecost.
    expect(descrieZi("2026-06-01").etichete).toEqual(["Sărbătoare legală: Ziua Copilului și Rusaliile (a doua zi)"]);
    expect(sarbatoriLegale(2026).size).toBe(16);
  });

  it("does not answer for a year outside the verified calendar", () => {
    expect(() => sarbatoare("2031-01-01")).toThrow();
    expect(() => esteNelucratoare("2025-12-25")).toThrow();
  });
});

describe("punțile", () => {
  it("are exactly the three days of 2027, never legal holidays, with source and status", () => {
    expect(PUNTI.map((punte) => punte.data)).toEqual(["2027-01-08", "2027-05-31", "2027-11-29"]);
    for (const punte of PUNTI) {
      expect(sarbatoare(punte.data)).toBeNull();
      expect(punte.tip).toBe("Zi de punte pentru personalul bugetar");
      expect(punte.sursa.url).toBe("https://agerpres.ro/comunicate/2026/12/18/comunicat-de-presa---guvernul-romaniei--1623985");
      expect(punte.statut).toBe("nevalidat");
      expect(punte.denumire).toBeTruthy();
    }
  });

  it("are not carried over to other years", () => {
    for (const an of [2026, 2028, 2029, 2030])
      for (const zi of ["01-08", "05-31", "11-29"]) expect(descrieZi(`${an}-${zi}`).punte, `${an}-${zi}`).toBeNull();
  });

  it("31.05.2027: the next working day, past 1 June, is 02.06.2027", () => {
    expect(descrieZi("2027-05-31").etichete).toEqual(["Zi de punte pentru personalul bugetar"]);
    expect(esteNelucratoare("2027-05-31")).toBe(false);
    expect(esteNelucratoare("2027-05-31", { cuPunti: true })).toBe(true);
    expect(urmatoareaZiLucratoare("2027-05-31", { cuPunti: true })).toBe("2027-06-02");
  });

  it("move the main term only once declared applicable, without touching the algorithm", () => {
    const aplicabile: Punte[] = PUNTI.map((punte) => ({ ...punte, statut: "aplicabil" }));
    const termen = termenPeLuni("2026-10-08", 3, aplicabile);
    expect([termen.principal, termen.punte, termen.prelungire]).toEqual(["2027-01-11", null, null]);
    const neaplicabile: Punte[] = PUNTI.map((punte) => ({ ...punte, statut: "neaplicabil" }));
    expect(termenPeLuni("2026-10-08", 3, neaplicabile)).toMatchObject({ principal: "2027-01-08", prelungire: null, zile: [] });
  });
});

describe("termenul pe luni", () => {
  // The owner's scenarios: start, main estimate, possible extension.
  it.each([
    ["2026-09-25", "2026-12-25", "2026-12-28", null],
    ["2026-10-06", "2027-01-06", "2027-01-08", "2027-01-11"],
    ["2026-10-08", "2027-01-08", "2027-01-08", "2027-01-11"],
    ["2027-01-31", "2027-04-30", "2027-05-04", null],
    ["2027-08-29", "2027-11-29", "2027-11-29", "2027-12-02"],
  ])("%s -> 3 luni %s, termen %s, prelungire %s", (start, reper, principal, prelungire) => {
    const termen = termenPeLuni(start, 3);
    expect(termen.acoperit).toBe(true);
    expect([termen.reper, termen.principal, termen.prelungire]).toEqual([reper, principal, prelungire]);
  });

  it("explains each adjustment: Christmas and the weekend", () => {
    expect(termenPeLuni("2026-09-25", 3).zile.map((zi) => [zi.data, zi.etichete, zi.rol])).toEqual([
      ["2026-12-25", ["Sărbătoare legală: Crăciunul (prima zi)"], "ajustare"],
      ["2026-12-26", ["Sâmbătă", "Sărbătoare legală: Crăciunul (a doua zi)"], "ajustare"],
      ["2026-12-27", ["Duminică"], "ajustare"],
    ]);
  });

  it("explains Epiphany, Saint John, the bridge and the weekend", () => {
    expect(termenPeLuni("2026-10-06", 3).zile.map((zi) => [zi.data, zi.rol])).toEqual([
      ["2027-01-06", "ajustare"],
      ["2027-01-07", "ajustare"],
      ["2027-01-08", "punte"],
      ["2027-01-09", "prelungire"],
      ["2027-01-10", "prelungire"],
    ]);
  });

  it("explains April's 30 days, Good Friday, 1 May and Easter", () => {
    expect(termenPeLuni("2027-01-31", 3).zile.map((zi) => zi.etichete.join(" + "))).toEqual([
      "Sărbătoare legală: Vinerea Mare",
      "Sâmbătă + Sărbătoare legală: Ziua Muncii",
      "Duminică + Sărbătoare legală: Paștele (prima zi)",
      "Sărbătoare legală: Paștele (a doua zi)",
    ]);
  });

  it("explains the bridge, Saint Andrew and the National Day", () => {
    expect(termenPeLuni("2027-08-29", 3).zile.map((zi) => zi.etichete[0])).toEqual([
      "Zi de punte pentru personalul bugetar",
      "Sărbătoare legală: Sfântul Apostol Andrei",
      "Sărbătoare legală: Ziua Națională a României",
    ]);
  });

  it("uses the last day of a shorter month, leap years included", () => {
    expect(adaugaLuni("2027-11-30", 3)).toBe("2028-02-29");
    expect(adaugaLuni("2026-11-30", 3)).toBe("2027-02-28");
    expect(adaugaLuni("2027-11-29", 3)).toBe("2028-02-29");
    expect(adaugaLuni("2026-01-31", 3)).toBe("2026-04-30");
    expect(termenPeLuni("2027-11-30", 3)).toMatchObject({ reper: "2028-02-29", principal: "2028-02-29", zile: [] });
  });

  it("is three calendar months, never 90 days, and adds nothing for free days inside the term", () => {
    // 15 June -> 15 September is 92 days and crosses 15 August, a legal holiday.
    const termen = termenPeLuni("2026-06-15", 3);
    expect(termen.principal).toBe("2026-09-15");
    expect(zileIntre("2026-06-15", termen.principal!)).toBe(92);
  });

  it("moves a weekend result to Monday", () => {
    expect(termenPeLuni("2026-06-12", 3)).toMatchObject({ reper: "2026-09-12", principal: "2026-09-14" });
  });

  it("walks consecutive free days across the turn of the year", () => {
    // 31 December 2027 is a Friday; 1 and 2 January 2028 are holidays on a weekend.
    expect(termenPeLuni("2027-10-01", 3)).toMatchObject({ reper: "2028-01-01", principal: "2028-01-03" });
    expect(termenPeLuni("2027-10-01", 3).zile.map((zi) => zi.etichete)).toEqual([
      ["Sâmbătă", "Sărbătoare legală: Anul Nou"],
      ["Duminică", "Sărbătoare legală: Anul Nou (a doua zi)"],
    ]);
    // 1 January 2027 is a Friday: holiday, holiday on Saturday, Sunday.
    expect(termenPeLuni("2026-10-01", 3)).toMatchObject({ reper: "2027-01-01", principal: "2027-01-04" });
  });

  it("gives no estimate when a checked day falls outside the verified years", () => {
    expect(termenPeLuni("2025-08-10", 3)).toMatchObject({ reper: "2025-11-10", acoperit: false, anNeacoperit: 2025, principal: null, prelungire: null });
    // 28 December 2030 is a Saturday; the next working day would be in 2031.
    expect(termenPeLuni("2030-09-28", 3)).toMatchObject({ reper: "2030-12-28", acoperit: true, principal: "2030-12-30" });
    expect(termenPeLuni("2030-10-01", 3)).toMatchObject({ acoperit: false, anNeacoperit: 2031, principal: null });
  });
});

describe("indicatorul de urgență", () => {
  it.each([
    [31, "verde"],
    [30, "galben"],
    [15, "galben"],
    [14, "portocaliu"],
    [8, "portocaliu"],
    [7, "rosu"],
    [1, "rosu"],
    [0, "rosu"],
    [-3, "rosu"],
  ])("%i zile -> %s", (zile, nivel) => {
    expect(nivelUrgenta(zile)).toBe(nivel);
  });

  it("writes the number of days in correct Romanian", () => {
    expect([1, 2, 19, 20, 31, 100, 101, 119, 120, -1, -25].map(zileRo)).toEqual([
      "o zi", "2 zile", "19 zile", "20 de zile", "31 de zile", "100 de zile", "101 zile", "119 zile", "120 de zile", "o zi", "25 de zile",
    ]);
  });
});

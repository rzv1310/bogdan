import { describe, expect, it } from "vitest";
import { contopire, liberare, oprit, prescriptie, reabilitare, type TipReabilitare } from "./calc";
import { durata, durataText, filtreaza, INTREBARI, intreg, type Instrument, type Raspunsuri } from "./filtre";

const b = { simplu: true, start: "2020-03-15", tip: "inchisoare" as const };
const l = { simplu: true, total: 1800, efectiv: 800, credit: 400, peste10: false, senior: false };
const R = (x: object) => x as any;

describe("formulele din document", () => {
  it.each([[24, 3], [25, 4], [60, 4], [61, 5], [120, 5], [121, 7]])("reabilitare: %i luni -> %i ani", (luni, ani) => {
    expect(R(reabilitare({ ...b, luni })).ani).toBe(ani);
  });
  it("reabilitare după suspendare și an bisect", () => {
    expect(R(reabilitare({ ...b, luni: 36, tip: "suspendare" })).reper).toBe("2023-03-14");
    expect(R(reabilitare({ ...b, luni: 24, tip: "suspendare", start: "2023-03-15" })).reper).toBe("2026-03-14");
    expect(oprit(reabilitare({ ...b, tip: "amenda", start: "2024-02-29" }))).toBe(true);
    expect(R(reabilitare({ ...b, tip: "amenda", start: "2024-01-01" })).reper).toBe("2026-12-31");
  });
  it.each([[12, 72], [48, 108], [120, 180], [144, 180], [180, 180], [181, 240]])("prescripție: %i luni -> %i luni", (luni, r) => {
    expect(R(prescriptie({ ...b, luni })).luni).toBe(r);
  });
  it("prescripția amenzii este de 3 ani", () => expect(R(prescriptie({ ...b, tip: "amenda" })).luni).toBe(36));
  it.each([[[36, 24, 12], 48, 0], [[12, 12], 16, 0], [[24, 10], 27, 10], [[24, 11], 27, 20]])("contopire %j", (pedepse, luni, zile) => {
    const r = R(contopire({ simplu: true, pedepse: pedepse as number[] }));
    expect([r.totalLuni, r.totalZile]).toEqual([luni, zile]);
  });
  it("liberare condiționată", () => {
    expect(R(liberare(l)).ramase).toBe(100);
    expect(R(liberare({ ...l, senior: true })).ramase).toBe(0);
    for (const [senior, prag, minim] of [[true, 3200, 2400], [false, 3600, 3200]] as const) {
      const r = R(liberare({ ...l, total: 4800, peste10: true, senior }));
      expect([r.prag, r.minim]).toEqual([prag, minim]);
    }
  });
  it("refuză datele imposibile și orice caz neconfirmat ca simplu", () => {
    const toate = { ...l, ...b, luni: 36, pedepse: [36, 12], simplu: false };
    for (const f of [liberare, contopire, reabilitare, prescriptie]) expect(oprit(f(toate as never))).toBe(true);
    expect(oprit(liberare({ ...l, credit: -1 }))).toBe(true);
    expect(oprit(contopire({ simplu: true, pedepse: [360, 90] }))).toBe(true);
    expect(oprit(prescriptie({ ...b, luni: 10, start: "2023-02-30" }))).toBe(true);
  });
});

const TIPURI: Record<Instrument, string[]> = {
  liberare: ["inchisoare"],
  reabilitare: ["amenda", "inchisoare", "suspendare"] satisfies TipReabilitare[],
  contopire: ["inchisoare"],
  prescriptie: ["amenda", "inchisoare"],
};
const cazuri = (Object.keys(TIPURI) as Instrument[]).flatMap((instrument) => TIPURI[instrument].map((tip) => [instrument, tip] as const));
const bune = (instrument: Instrument): Raspunsuri => Object.fromEntries(INTREBARI[instrument].map((item) => [item.id, item.bun === "oricare" ? "da" : item.bun]));

describe("întrebările de aplicabilitate", () => {
  it.each(cazuri)("%s / %s: numai răspunsurile complete și compatibile permit calculul", (instrument, tip) => {
    const ok = bune(instrument);
    expect(filtreaza(instrument, tip, ok).simplu).toBe(true);
    expect(filtreaza(instrument, tip, {}).simplu).toBe(false);
    for (const item of INTREBARI[instrument].filter((q) => !q.tip || q.tip.includes(tip))) {
      const fara = filtreaza(instrument, tip, { ...ok, [item.id]: undefined });
      expect(fara.simplu, item.id).toBe(false);
      expect(fara.lipsa).toContain(item.id);
      const nustiu = filtreaza(instrument, tip, { ...ok, [item.id]: "nustiu" });
      expect(nustiu.simplu, item.id).toBe(false);
      expect(nustiu.motive[0].act).toBe(item.act);
      if (item.bun === "oricare") continue;
      const opus = filtreaza(instrument, tip, { ...ok, [item.id]: item.bun === "da" ? "nu" : "da" });
      expect(opus.simplu, item.id).toBe(false);
      expect(opus.motive.map((motiv) => motiv.text)).toEqual([item.stop]);
    }
  });
  it("câmpul gol, zecimalele și semnele nu devin numere", () => {
    for (const text of ["", " ", "-1", "2,5", "2.5", "1e3", "abc"]) expect(intreg(text)).toBeNull();
    expect(intreg("0")).toBe(0);
    expect(durata("", "6")).toBeNull();
    expect(durata("1", "12")).toBeNull();
    expect(durata("0", "0")).toBeNull();
    expect(durata("2", "6")).toBe(30);
    expect(durataText(41, 10)).toBe("3 ani, 5 luni și 10 zile");
  });
});

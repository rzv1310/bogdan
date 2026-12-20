import { describe, expect, it } from "vitest";
import { aziBucuresti, dataRo, reper } from "./termen";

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

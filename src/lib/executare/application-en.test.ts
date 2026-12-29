import { describe, expect, it } from "vitest";
import { emptyApplication, evaluate, fileName, labels, questions, toBlocks, type Application } from "./application-en";

const TODAY = "2026-12-29";
/** The complete case of the approved document: 3 years, served in full on 14 March 2025. */
const base = (): Application => ({
  ...emptyApplication(),
  ...(Object.fromEntries(Object.keys(labels).map((key) => [key, "Test."])) as Record<keyof typeof labels, string>),
  type: "long",
  answers: [true, true, true, false, false, false, true, false, false, true],
  mode: "Served in full",
  years: "3",
  months: "0",
  judgment: "2022-01-01",
  final: "2022-02-01",
  start: "2025-03-14",
  date: "2026-01-01",
  homes: [{ id: 1, start: "2025-03-14", end: "", current: true, details: "Test" }],
  jobs: [{ id: 1, start: "2025-03-14", end: "", current: true, details: "", unemployed: true }],
});
const run = (patch: Partial<Application> = {}, today = TODAY) => evaluate({ ...base(), ...patch }, today);

describe("English rehabilitation application", () => {
  it.each([
    ["", "draft"],
    ["2026-01-01", "draft"],
    ["2029-03-12", "draft"],
    ["2029-03-13", "draft"],
    ["2029-03-14", "standard"],
  ])("application date %s gives a %s document", (date, status) => {
    const result = run({ date });
    expect([result.status, result.ref]).toEqual([status, "2029-03-13"]);
    expect(result.rows[0][0] === "DRAFT FOR REVIEW").toBe(status === "draft");
    expect(fileName(result.status)).toBe(status === "draft" ? "draft-for-review-judicial-rehabilitation" : "judicial-rehabilitation-en");
    if (date) expect(result.note).toContain("13 March 2029");
    expect(JSON.stringify(result.rows)).not.toContain("Test..");
    expect(JSON.stringify(result.rows)).not.toMatch(/\d\/\d\d\/\d{4}/);
  });

  it("refuses inverted periods and periods after the application date or, without one, after today", () => {
    for (const end of ["2025-01-01", "2026-01-02"]) expect(run({ homes: [{ ...base().homes[0], current: false, end }] }).status).toBe("blocked");
    expect(run({ date: "", homes: [{ ...base().homes[0], current: false, end: "2027-01-01" }] }).status).toBe("blocked");
  });

  it("refuses dates in the future presented as facts and dates out of order", () => {
    expect(run({ date: "", start: "2027-05-01" }).errors).toEqual(["This date cannot be in the future."]);
    expect(run({ final: "2021-12-31" }).status).toBe("blocked");
    expect(run({ date: "2025-03-13" }).status).toBe("blocked");
  });

  it("is blocked for unsuitable sentences, terms and answers, including Not sure", () => {
    for (const type of ["", "short", "suspended", "fine", "unknown"] as const) expect(run({ type }).status).toBe("blocked");
    for (const [years, months] of [["2", "0"], ["31", "0"], ["3", "12"], ["-3", "0"], ["3.5", "0"], ["30", "1"]]) expect(run({ years, months }).status).toBe("blocked");
    for (let index = 0; index < 6; index += 1)
      for (const value of [null, undefined, !base().answers[index]]) expect(run({ answers: base().answers.map((old, at) => (at === index ? value : old)) }).status).toBe("blocked");
  });

  it("stays a draft while the date cannot be checked, and tells missing answers from negative ones", () => {
    const late = { date: "2029-04-01" };
    for (let index = 6; index < 10; index += 1)
      for (const value of [null, undefined, !base().answers[index]]) {
        const result = run({ ...late, answers: base().answers.map((old, at) => (at === index ? value : old)) });
        expect([result.status, result.ref]).toEqual(["draft", undefined]);
        expect(result.gaps.includes(questions[index])).toBe(value === undefined);
      }
    expect(run({ ...late, mode: "Conditional release" }).status).toBe("draft");
    expect(run({ ...late, mode: "Conditional release", deemed: true }).status).toBe("standard");
    for (const mode of ["Other", "Not sure"]) expect(run({ ...late, mode }).status).toBe("draft");
    expect(run({ ...late, jobs: [] }).status).toBe("draft");
    expect(run({ ...late, start: "2024-02-29", homes: [{ ...base().homes[0], start: "2024-02-29" }], jobs: [{ ...base().jobs[0], start: "2024-02-29" }], years: "3" }).ref).toBe("2028-02-28");
    expect(run({ ...late, years: "6", start: "2024-02-29", date: "2029-04-01" }).ref).toBeUndefined();
  });

  it("keeps typed text as typed, in its own paragraph, and never as a title", () => {
    const offense = "Furt, art. 228.\n\nȘtefan & Ținca <b>";
    const blocks = toBlocks(run({ offense, law: "DRAFT FOR REVIEW", date: "2029-03-14" }).rows);
    const at = blocks.findIndex((block) => block.text === "Offense");
    expect(blocks[at + 1]).toEqual({ text: offense, style: "body" });
    expect(blocks.filter((block) => block.style === "heading")).toHaveLength(0);
    expect(blocks.filter((block) => block.text === "Signature")).toHaveLength(1);
  });

  it("leaves the name and address as blank lines when they are added by hand", () => {
    const result = run({ hand: true, name: "", address: "", date: "2029-03-14" });
    expect(result.status).toBe("standard");
    expect(Object.fromEntries(result.rows)["Full name"]).toMatch(/^_+$/);
  });

  it("never states that the period has been completed or that the request will be granted", () => {
    expect(JSON.stringify(run({ date: "2029-03-14" }).rows)).not.toMatch(/has (elapsed|expired|been completed)|will be granted/i);
  });
});

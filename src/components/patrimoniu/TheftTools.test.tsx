import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { CALC_NOTE_EN, TheftCalculator, TheftGuide } from "./TheftTools";
import { checks, questions, type Mode } from "@/lib/propertyCrimes/property.mjs";

afterEach(cleanup);
const answer = (question: string, value: string) =>
  fireEvent.click(within(screen.getByRole("group", { name: question })).getByRole("radio", { name: value }));
const provision = () => screen.getByLabelText("Underlying provision in your document") as HTMLSelectElement;
const choose = (label: string) => fireEvent.change(provision(), { target: { value: [...provision().options].find((o) => o.text === label)!.value } });
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const result = () => document.querySelector('[aria-live="polite"]')!.textContent!;
const calculator = (mode: Mode) => render(<MemoryRouter><TheftCalculator mode={mode} /></MemoryRouter>);

describe("theft sentencing range calculator", () => {
  it.each<[Mode, string, string]>([
    ["normal", "Article 228 - theft", "from 6 months to 3 years"],
    ["normal", "Article 229(1)", "from 1 year to 5 years"],
    ["normal", "Article 229(2)", "from 2 years to 7 years"],
    ["normal", "Article 229(3)", "from 3 years to 10 years"],
    ["vehicle", "Article 228 - theft", "is 4 months to 2 years"],
    ["vehicle", "Article 229(1)", "is 8 months to 3 years and 4 months"],
    ["vehicle", "Article 229(2)", "is 1 year and 4 months to 4 years and 8 months"],
    ["vehicle", "Article 229(3)", "is 2 years to 6 years and 8 months"],
  ])("%s, %s: %s", (mode, base, text) => {
    calculator(mode);
    choose(base);
    checks.forEach((question) => answer(question, "Yes"));
    press("Calculate range");
    expect(result()).toContain(text);
    expect(result().includes("criminal fine")).toBe(base.includes("228"));
  });

  it("starts empty and stops on No, Not sure, an omission or another provision", () => {
    calculator("normal");
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
    expect(screen.getByText(CALC_NOTE_EN)).toBeInTheDocument();
    const stopped = () => {
      press("Calculate range");
      expect(result()).toContain("The standard range cannot be calculated from these answers.");
      expect(result()).not.toMatch(/\d/);
    };
    stopped();
    choose("Article 228 - theft");
    checks.slice(1).forEach((question) => answer(question, "Yes"));
    stopped();
    answer(checks[0], "Yes");
    for (const question of checks) {
      for (const value of ["No", "Not sure"]) {
        answer(question, value);
        expect(result()).toBe("");
        stopped();
      }
      answer(question, "Yes");
    }
    choose("Not sure / other provision");
    expect(result()).toBe("");
    stopped();
  });

  it("Start over clears the answers and focuses the first control", () => {
    calculator("vehicle");
    choose("Article 228 - theft");
    checks.forEach((question) => answer(question, "Yes"));
    press("Calculate range");
    press("Start over");
    expect(result()).toBe("");
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
    expect(provision()).toHaveValue("");
    expect(provision()).toHaveFocus();
  });
});

describe("theft or aggravated theft guide", () => {
  const text = Object.fromEntries(questions);
  const fill = (yes: string[]) => questions.forEach(([key, question]) => answer(question, yes.includes(key) ? "Yes" : "No"));
  const guide = () => render(<MemoryRouter><TheftGuide /></MemoryRouter>);
  const check = () => press("Check the circumstances");

  it.each([
    [["force"], "Read about robbery", "/en/services/robbery"],
    [["entrusted"], "Read about breach of trust", "/en/services/breach-of-trust"],
    [["found"], "Read about found property", "/en/services/keeping-found-property"],
    [["taking", "vehicle"], "Read about taking a vehicle without consent", "/en/services/unauthorized-use-of-a-vehicle"],
  ])("%s leads to the right page", (yes, name, to) => {
    guide();
    fill(yes);
    check();
    expect(screen.getByRole("link", { name })).toHaveAttribute("href", to);
    answer(text.intent, "Not sure");
    expect(result()).toBe("");
  });

  it("names the paragraphs indicated, asks for missing answers and stops on contradictions", () => {
    guide();
    check();
    expect(result()).toContain("Answer every question.");
    for (const [yes, expected] of [
      [["taking", "intent"], "Your answers identify no circumstance listed in Article 229."],
      [["taking", "intent", "one"], "Check Article 229 (1)."],
      [["taking", "intent", "two"], "Check Article 229 (2)."],
      [["taking", "intent", "three"], "Check Article 229 (3)."],
      [["taking", "intent", "one", "two", "three"], "Check Article 229 (1), (2), (3)."],
      [["entrusted", "found"], "The answers point to different situations."],
      [["taking", "vehicle", "intent"], "Clarify whether the initial purpose was temporary use or appropriation."],
    ] as [string[], string][]) {
      fill(yes);
      check();
      expect(result()).toContain(expected);
      expect(screen.queryByRole("link")).toBeNull();
    }
    press("Start over");
    expect(screen.getAllByRole("radio")[0]).toHaveFocus();
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
  });
});

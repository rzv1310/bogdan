import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { Instrument } from "@/lib/executare/filtre";
import { QUESTIONS } from "@/lib/executare/questions-en";
import { CombinedSentencesCalculator, LimitationCalculator, ParoleCalculator, RehabilitationCalculator, STOP_EN } from "./CalculatorsEn";

afterEach(cleanup);
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const choose = (legend: string, option: string) => fireEvent.click(within(screen.getByRole("group", { name: legend })).getByLabelText(option));
const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const answerAll = (instrument: Instrument) => {
  // Twice, so that a question opened by another answer is answered too.
  for (const item of [...QUESTIONS[instrument], ...QUESTIONS[instrument]]) {
    const group = screen.queryByRole("group", { name: item.text });
    if (group) fireEvent.click(within(group).getByLabelText(item.bun === "nu" ? "No" : "Yes"));
  }
};
const result = () => document.querySelector('[data-calc="rezultat"]')?.textContent?.replace(/\u00a0/g, " ");
const stopped = () => document.querySelector('[data-calc="stop"]')?.textContent;

const parole = (total: string, served: string, credit: string, over10: string, senior: string) => {
  render(<ParoleCalculator />);
  type("Total sentence in days on the prison record", total);
  type("Days actually served, including custody already credited", served);
  type("Additional credited days, excluding actual time served", credit);
  choose("Is the sentence longer than 10 years?", over10);
  choose("Was the person at least 60 on the date of the record?", senior);
  answerAll("liberare");
  click("Calculate");
};

describe("English calculators", () => {
  it("have no preselected answer and require every answer", () => {
    render(<ParoleCalculator />);
    expect(screen.getAllByRole("radio").some((radio) => (radio as HTMLInputElement).checked)).toBe(false);
    click("Calculate");
    expect(result()).toBeUndefined();
    expect(screen.getAllByText("Choose an answer.")).toHaveLength(QUESTIONS.liberare.length + 2);
    expect(document.activeElement).toBe(screen.getByLabelText("Total sentence in days on the prison record"));
  });

  it.each([
    ["1800", "800", "400", "No", "No", "100 days"],
    ["1800", "800", "400", "No", "Yes", "0 days"],
    ["4800", "2700", "900", "Yes", "No", "500 days"],
  ])("parole: %s/%s/%s, over 10 years %s, 60 or over %s needs %s", (total, served, credit, over10, senior, days) => {
    parole(total, served, credit, over10, senior);
    expect(result()).toContain(`at the current credit balance${days}`);
    expect(result()!.includes("Both numerical thresholds are met on these figures.")).toBe(days === "0 days");
    type("Additional credited days, excluding actual time served", "0");
    expect(result()).toBeUndefined();
    click("Reset");
    expect(screen.getAllByRole("radio").some((radio) => (radio as HTMLInputElement).checked)).toBe(false);
  });

  it("parole: stops above 9,739 days, on a contradiction and on every Not sure", () => {
    parole("9740", "800", "0", "Yes", "No");
    expect(stopped()).toContain("20-year cap");
    cleanup();
    parole("4000", "800", "0", "No", "No");
    expect(stopped()).toContain("does not match");
    cleanup();
    parole("1800", "800", "400", "No", "No");
    for (const item of QUESTIONS.liberare) {
      choose(item.text, "Not sure");
      click("Calculate");
      expect(result()).toBeUndefined();
      expect(stopped()).toContain(STOP_EN);
      expect((within(screen.getByRole("group", { name: item.text })).getByLabelText("Not sure") as HTMLInputElement).checked).toBe(true);
      choose(item.text, item.bun === "nu" ? "No" : "Yes");
    }
  });

  it("rehabilitation: waiting periods by length of the term, with unambiguous dates", () => {
    render(<RehabilitationCalculator />);
    fireEvent.click(screen.getByLabelText("Prison sentence served"));
    type("Date the sentence was completed or legally deemed served", "2020-03-15");
    answerAll("reabilitare");
    for (const [years, months, expected, date] of [
      ["2", "0", "Automatic", "14 March 2023"],
      ["2", "1", "Judicial", "14 March 2024"],
      ["5", "0", "Judicial", "14 March 2024"],
      ["5", "1", "Judicial", "14 March 2025"],
      ["10", "0", "Judicial", "14 March 2025"],
      ["10", "1", "Judicial", "14 March 2027"],
    ]) {
      type("Years", years);
      type("Months (0 to 11)", months);
      click("Calculate");
      expect(result()).toContain(`Type of rehabilitation${expected}`);
      expect(result()).toContain(`waiting period${date}`);
      expect(Boolean(document.querySelector('a[href="#prepare-online"]'))).toBe(expected === "Judicial");
    }
  });

  it("rehabilitation: leap day, future dates and a deferred sentence", () => {
    render(<RehabilitationCalculator />);
    fireEvent.click(screen.getByLabelText("Criminal fine paid in full"));
    type("Date of full payment", "2024-02-29");
    answerAll("reabilitare");
    click("Calculate");
    expect(stopped()).toContain("The corresponding calendar date does not exist.");
    type("Date of full payment", "2090-01-01");
    click("Calculate");
    expect(screen.getByText("This date cannot be in the future.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Suspended prison sentence under supervision"));
    type("Years", "3");
    type("Months (0 to 11)", "0");
    type("End of supervision", "2020-03-15");
    answerAll("reabilitare");
    click("Calculate");
    expect(result()).toContain("14 March 2023");
    choose("Did the court defer the application of the sentence instead of suspending it under supervision?", "Yes");
    click("Calculate");
    expect(stopped()).toContain(STOP_EN);
  });

  it("combined sentences: the examples of the document, with separate years, months and days", () => {
    render(<CombinedSentencesCalculator />);
    fireEvent.click(screen.getByLabelText("I only want to simulate the formula"));
    const fill = (terms: [string, string][]) =>
      terms.forEach(([years, months], index) => {
        fireEvent.change(screen.getAllByLabelText("Years")[index], { target: { value: years } });
        fireEvent.change(screen.getAllByLabelText("Months (0 to 11)")[index], { target: { value: months } });
      });
    fill([["2", "0"], ["0", "11"]]);
    answerAll("contopire");
    click("Calculate");
    expect(result()).toContain("Combined term before deductions2 years, 3 months and 20 days");
    click("Add a sentence");
    expect(result()).toBeUndefined();
    fill([["3", "0"], ["2", "0"], ["1", "0"]]);
    click("Calculate");
    expect(result()).toContain("Combined term before deductions4 years");
  });

  it("limitation: basic periods, listed events and excluded offenses", () => {
    render(<LimitationCalculator />);
    fireEvent.click(screen.getByLabelText("Prison term to be enforced"));
    type("Date the judgment became final", "2016-05-10");
    answerAll("prescriptie");
    for (const [years, months, period] of [["4", "0", "9 years"], ["10", "0", "15 years"], ["15", "0", "15 years"], ["15", "1", "20 years"]]) {
      type("Years", years);
      type("Months (0 to 11)", months);
      click("Calculate");
      expect(result()).toContain(`Basic limitation period${period}`);
    }
    for (const item of QUESTIONS.prescriptie.filter((question) => question.grup)) {
      choose(item.text, "Yes");
      click("Calculate");
      expect(result()).toBeUndefined();
      expect(stopped()).toContain("Article 161");
      choose(item.text, "No");
    }
    fireEvent.click(screen.getByLabelText("Criminal fine"));
    click("Calculate");
    expect(result()).toContain("Basic limitation period3 years");
    expect(result()).toContain("9 May 2019");
  });
});

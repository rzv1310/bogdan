import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import LanguageSwitcher from "./LanguageSwitcher";

describe("LanguageSwitcher", () => {
  it("names both options in Romanian and marks RO as pressed on Romanian pages", () => {
    render(<LanguageSwitcher lang="ro" onSwitch={() => {}} />);
    const ro = screen.getByRole("button", { name: "RO - Limba română" });
    const en = screen.getByRole("button", { name: "EN - Limba engleză" });
    expect(ro).toHaveTextContent("RO");
    expect(ro).toHaveAttribute("aria-pressed", "true");
    expect(en).toHaveAttribute("aria-pressed", "false");
  });

  it("names both options in English and marks EN as pressed on English pages", () => {
    render(<LanguageSwitcher lang="en" onSwitch={() => {}} />);
    const ro = screen.getByRole("button", { name: "RO - Romanian" });
    const en = screen.getByRole("button", { name: "EN - English" });
    expect(en).toHaveTextContent("EN");
    expect(en).toHaveAttribute("aria-pressed", "true");
    expect(ro).toHaveAttribute("aria-pressed", "false");
  });

  it("starts every accessible name with the visible text", () => {
    for (const lang of ["ro", "en"] as const) {
      const { unmount } = render(<LanguageSwitcher lang={lang} onSwitch={() => {}} />);
      for (const button of screen.getAllByRole("button")) {
        expect(button.getAttribute("aria-label")!.startsWith(button.textContent!)).toBe(true);
      }
      unmount();
    }
  });

  it("asks for the clicked language", () => {
    const onSwitch = vi.fn();
    render(<LanguageSwitcher lang="ro" onSwitch={onSwitch} />);
    fireEvent.click(screen.getByRole("button", { name: "EN - Limba engleză" }));
    expect(onSwitch).toHaveBeenCalledWith("en");
  });
});

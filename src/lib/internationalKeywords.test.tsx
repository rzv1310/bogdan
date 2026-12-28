import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { dpiPages, dpiPillar, dpiSubService } from "./dreptPenalInternational";
import { iclPages, iclPillar, iclSubService } from "./internationalCriminalLaw";
import SubServicePage from "@/components/services/SubServicePage";
import DreptPenalInternational from "@/pages/services/drept-penal-international";
import InternationalCriminalLawEn from "@/pages/en/services/international-criminal-law";

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("keywords absent on all fourteen international criminal law pages", () => {
  it.each([...dpiPages, ...iclPages].map((page) => page.path))("%s removes inherited keywords", (path) => {
    const tag = document.createElement("meta");
    tag.name = "keywords";
    tag.content = "inherited from another page";
    document.head.appendChild(tag);
    const element = path === dpiPillar.path ? <DreptPenalInternational />
      : path === iclPillar.path ? <InternationalCriminalLawEn />
      : <SubServicePage data={path.startsWith("/en/") ? iclSubService(path) : dpiSubService(path)} />;
    render(<MemoryRouter initialEntries={[path]}>{element}</MemoryRouter>);
    expect(document.head.querySelectorAll('meta[name="keywords"]')).toHaveLength(0);
  });
});
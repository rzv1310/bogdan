import { describe, expect, it } from "vitest";
import { services, servicesEn } from "./services";

const DPI_PATH = "/servicii/drept-penal-international";
const DPI_SUBPATHS = [
  "/servicii/extradare",
  "/servicii/mandat-european-arestare",
  "/servicii/interpol",
  "/servicii/recunoastere-hotarari-penale-straine",
  "/servicii/transfer-persoane-condamnate",
  "/servicii/avocat-cetateni-straini",
];

describe("main services navigation", () => {
  it("places the international criminal law pillar immediately after preventive measures", () => {
    expect(services[1]).toEqual({ label: "Măsuri preventive", to: "/servicii/masuri-preventive" });
    expect(services[2]).toEqual({ label: "Drept penal internațional", to: DPI_PATH });
    expect(services[3]).toEqual({ label: "Criminalitate economică", to: "/servicii/criminalitate-economica" });
  });

  it("keeps the pillar unique in Romanian navigation and absent from English navigation", () => {
    expect(services.filter((service) => service.to === DPI_PATH)).toHaveLength(1);
    expect(servicesEn.some((service) => (service.to as string) === DPI_PATH)).toBe(false);
  });

  it("does not add the six international subpages to the main navigation list", () => {
    for (const path of DPI_SUBPATHS) {
      expect(services.some((service) => service.to === path)).toBe(false);
      expect(servicesEn.some((service) => service.to === path)).toBe(false);
    }
  });
});

import { describe, expect, it } from "vitest";
import { allCases, cazuri, cazuriGraph } from "./cazuriReprezentative";

describe("cazuri reprezentative", () => {
  it("has ten cases in three groups, each with six rubrics", () => {
    expect(cazuri.groups.map((group) => group.id)).toEqual(["persoane", "companii", "investigatii"]);
    expect(allCases).toHaveLength(10);
    for (const item of allCases) expect(item.sections).toHaveLength(6);
  });

  it("gives every case a unique anchor", () => {
    expect(new Set(allCases.map((item) => item.id)).size).toBe(10);
  });

  it("lists in the schema exactly the cases the page shows", () => {
    const list = cazuriGraph()["@graph"][2] as {
      numberOfItems: number;
      itemListElement: { position: number; name: string; url: string }[];
    };
    expect(list.numberOfItems).toBe(allCases.length);
    expect(list.itemListElement.map((entry) => [entry.position, entry.name, entry.url])).toEqual(
      allCases.map((item, index) => [
        index + 1,
        item.title,
        `https://avocatpenalbucuresti.ro/cazuri-reprezentative#${item.id}`,
      ]),
    );
  });
});

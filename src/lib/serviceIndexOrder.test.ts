import { describe, expect, it } from "vitest";
import { serviceGraph } from "./schema-servicii";
import { roServiceIndexGroups, roServiceIndexPaths } from "./serviceGroups";

const ORIGIN = "https://avocatpenalbucuresti.ro";

type Entry = { "@type": string; position: number; item: { "@id": string; "@type": string; name: string; url: string; provider: { "@id": string } } };

describe("/servicii ItemList follows the visible service links", () => {
  const graph = serviceGraph("/servicii")!["@graph"] as unknown as Record<string, unknown>[];
  const list = graph.find((node) => node["@type"] === "ItemList") as { numberOfItems: number; itemListElement: Entry[] };
  // Every link the cards render, in DOM order: sub-service links first, then the card's own link; a linked title comes first.
  const visible = roServiceIndexGroups.flatMap((group) =>
    group.cards.flatMap((card) => {
      const links = card.subServices.flatMap((sub) => (sub.to ? [sub.to] : []));
      return card.cta ? [...links, card.to] : [card.to, ...links];
    }),
  );

  it("lists the same URLs in the same order as the page", () => {
    expect(list.itemListElement.map((entry) => entry.item.url)).toEqual([...new Set(visible)].map((path) => ORIGIN + path));
    expect(roServiceIndexPaths).toEqual([...new Set(visible)]);
  });

  it("has no duplicates, consecutive positions and the real count", () => {
    const urls = list.itemListElement.map((entry) => entry.item.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(list.itemListElement.map((entry) => entry.position)).toEqual(urls.map((_, index) => index + 1));
    expect(list.numberOfItems).toBe(urls.length);
    expect(urls.length).toBeGreaterThan(0);
  });

  it("keeps every property of each entry", () => {
    for (const entry of list.itemListElement) {
      expect(entry["@type"]).toBe("ListItem");
      expect(entry.item["@type"]).toBe("Service");
      expect(entry.item["@id"]).toBe(`${entry.item.url}#service`);
      expect(entry.item.name).toBeTruthy();
      expect(entry.item.provider["@id"]).toBe(`${ORIGIN}/#legalservice`);
    }
  });
});

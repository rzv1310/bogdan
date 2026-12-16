import data from "./schemas/cazuri-reprezentative.json";
import aboutSchemaSource from "./schemas/about-ro.json";
import { withBusinessIdentity } from "./schemas/businessIdentity";

/** Text of a paragraph: plain strings and internal links, in reading order. */
export type CaseSegment = string | { text: string; to: string };
export type CaseSection = { heading: string; text: CaseSegment[] };
export type RepresentativeCase = { id: string; title: string; sections: CaseSection[] };
export type CaseGroup = { id: string; title: string; cases: RepresentativeCase[] };

export const CAZURI_PATH = "/cazuri-reprezentative";
export const CAZURI_TITLE = "Cazuri reprezentative | Avocat penal Bogdan Lamatic";
export const CAZURI_DESCRIPTION =
  "Cazuri din practica avocatului Bogdan Lamatic. Apărare în dosare penale, reprezentarea companiilor prejudiciate și investigații interne.";

export const cazuri = data as {
  title: string;
  author: CaseSegment[];
  intro: string[];
  groups: CaseGroup[];
  cta: { title: string; text: string; phoneLabel: string; phoneHref: string };
};

/** The ten cases in page order; the articles and the ItemList both come from it. */
export const allCases: RepresentativeCase[] = cazuri.groups.flatMap((group) => group.cases);

const ORIGIN = "https://avocatpenalbucuresti.ro";
const URL = ORIGIN + CAZURI_PATH;
const SHARED_IDS = [`${ORIGIN}/#website`, `${ORIGIN}/#legalservice`, `${ORIGIN}/despre-mine#person`];

/** The single JSON-LD graph of /cazuri-reprezentative. */
export function cazuriGraph(): { "@context": string; "@graph": object[] } {
  // WebSite, LegalService and Person are the very nodes /despre-mine publishes.
  const about = withBusinessIdentity(aboutSchemaSource)["@graph"] as Array<Record<string, unknown>>;
  const shared = SHARED_IDS.map((id) => {
    const node = about.find((entry) => entry["@id"] === id);
    if (!node) throw new Error(`about-ro.json has no node ${id}`);
    return node;
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: CAZURI_TITLE,
        description: CAZURI_DESCRIPTION,
        inLanguage: "ro-RO",
        isPartOf: { "@id": SHARED_IDS[0] },
        publisher: { "@id": SHARED_IDS[1] },
        author: { "@id": SHARED_IDS[2] },
        breadcrumb: { "@id": `${URL}#breadcrumb` },
        mainEntity: { "@id": `${URL}#lista` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Acasă", item: `${ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: cazuri.title, item: URL },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${URL}#lista`,
        name: cazuri.title,
        numberOfItems: allCases.length,
        itemListElement: allCases.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: `${URL}#${item.id}`,
        })),
      },
      ...shared,
    ],
  };
}

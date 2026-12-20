/** Canonical NAP (name, address, phone) used by every JSON-LD block. */
export const NAP = {
  businessName: "Avocat Bogdan Lamatic - Drept Penal Bucuresti",
  personName: "Bogdan Lamatic",
  telephone: "+40745506443",
  streetAddress: "Strada Colonel Stefan Stoika 22",
  addressLocality: ["București", "Bucuresti", "Bucharest"],
  postalCode: "012244",
  addressCountry: "RO",
};

/**
 * NAP of the user-supplied schemas: Romanian homepage, About, Contact, /servicii,
 * every /servicii/* page, the resource pages of schema-resurse.ts, the pages of schema-pagini-informative.ts and every /en page (schema-en.ts). All other pages keep the global NAP above.
 */
const SUPPLIED_NAP = {
  ...NAP,
  businessName: "Cabinet Avocat Bogdan Lamatic",
  streetAddress: "Strada Colonel Ștefan Stoika 22",
};
const SUPPLIED_ROUTES = new Set([
  "/",
  "/despre-mine",
  "/cazuri-reprezentative",
  "/contact",
  "/servicii",
  // src/lib/schema-resurse.ts
  "/blog",
  "/calculator-despagubiri",
  "/te-cheama-politia-prin-telefon",
  "/cearta-loc-parcare-dosar-penal",
  "/protest-bucuresti-amenda-sau-dosar-penal",
  "/delapidare-universitatea-bucuresti-arestare",
  "/blog/plangere-penala",
  "/blog/plangere-prealabila",
  // src/lib/schema-pagini-informative.ts
  "/harta-site",
  "/termeni-si-conditii",
  "/gdpr",
  "/politica-cookies",
]);
// Every /en page publishes the src/lib/schema-en.ts graph, which uses the supplied NAP too.
const isEnglish = (route) => route === "/en" || String(route).startsWith("/en/");
const napFor = (route) =>
  SUPPLIED_ROUTES.has(route) || String(route).startsWith("/servicii/") || isEnglish(route) ? SUPPLIED_NAP : NAP;

const types = (node) => (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]);

/** Walks a parsed JSON-LD payload and returns NAP mismatch messages. */
export function checkNap(payload, route) {
  const nap = napFor(route);
  const problems = [];
  const walk = (node, where, parentKey) => {
    if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${where}[${i}]`, parentKey));
    if (!node || typeof node !== "object") return;
    const t = types(node);
    if ("telephone" in node && node.telephone !== nap.telephone)
      problems.push(`${where}.telephone is "${node.telephone}", expected "${nap.telephone}"`);
    if (t.includes("PostalAddress")) {
      for (const key of ["streetAddress", "postalCode", "addressCountry"])
        if (node[key] !== nap[key]) problems.push(`${where}.${key} is "${node[key]}", expected "${nap[key]}"`);
      if (!nap.addressLocality.includes(node.addressLocality))
        problems.push(`${where}.addressLocality is "${node.addressLocality}"`);
    }
    // The main business entity: the #legalservice node and the Contact page Attorney.
    // Service pages name their LegalService after the service, so they are not checked here.
    const isBusiness =
      String(node["@id"] || "").endsWith("#legalservice") ||
      (t.includes("Attorney") && "address" in node && parentKey !== "provider");
    if (isBusiness && "name" in node && node.name !== nap.businessName)
      problems.push(`${where}.name is "${node.name}", expected "${nap.businessName}"`);
    const isLawyer = parentKey === "provider" || String(node["@id"] || "").endsWith("#person");
    if (isLawyer && "name" in node && node.name !== nap.personName)
      problems.push(`${where}.name is "${node.name}", expected "${nap.personName}"`);
    for (const [key, value] of Object.entries(node))
      // Reviews carry client names, not NAP data.
      if (key !== "review" && value && typeof value === "object") walk(value, `${where}.${key}`, key);
  };
  walk(payload, "$", null);
  return problems;
}

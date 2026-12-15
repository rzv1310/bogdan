import identity from "./business-identity.json";

/**
 * Single source of truth for the name of the law office and of the website in
 * Romanian JSON-LD. The values live in business-identity.json so the build
 * validator (scripts/validate-seo.mjs) reads the very same data.
 */
export const schemaBusinessIdentity: { name: string; alternateName: string[] } = {
  name: identity.name,
  alternateName: [...identity.alternateName],
};

const IDENTITY_IDS = new Set([
  "https://avocatpenalbucuresti.ro/#legalservice",
  "https://avocatpenalbucuresti.ro/#website",
]);

/**
 * Applies the shared identity to the full LegalService and WebSite nodes of a
 * JSON-LD graph. Reference-only objects ({ "@id": ... }) and every other entity
 * are returned untouched; the identity is spread last so nothing overrides it.
 */
export function withBusinessIdentity<T extends { "@graph": unknown[] }>(schema: T): T {
  return {
    ...schema,
    "@graph": schema["@graph"].map((node) => {
      const entry = node as Record<string, unknown>;
      const isFullNode = Object.keys(entry).some((key) => !key.startsWith("@"));
      return IDENTITY_IDS.has(String(entry["@id"])) && isFullNode ? { ...entry, ...schemaBusinessIdentity } : node;
    }),
  };
}

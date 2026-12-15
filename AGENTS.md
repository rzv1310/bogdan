# Agent rules

- NAP values in JSON-LD must match `scripts/nap.mjs`; `validate-seo.mjs` fails the build on any mismatch, so change NAP only there and in the page schemas together.
- Page URLs never end in "/" (except the homepage): internal links use the no-slash form, `netlify/edge-functions/strip-trailing-slash.ts` 301s the slashed form, and `validate-seo.mjs` fails the build on a slashed internal link - one canonical URL per page.
- `/servicii` and every Romanian `/servicii/*` page take their JSON-LD only from `src/lib/schema-servicii.ts` via `useServiceSEO` (or `serviceGraph` in `SubServicePage`); never add inline `<script type="application/ld+json">` or FAQPage there, and add a new or renamed service page to both `rows` and `pages` in that module - `validate-seo.mjs` fails the build otherwise.
- Routes with user-supplied schemas (`/`, `/despre-mine`, `/contact`, `/servicii`, `/servicii/*`) use the supplied NAP variant defined in `scripts/nap.mjs`; keep `site`, `firm` and `person` in `schema-servicii.ts` in sync with the homepage graph.
- The `name`/`alternateName` of the full `#legalservice` and `#website` nodes on Romanian pages come only from `src/lib/schemas/business-identity.json` (`schemaBusinessIdentity` / `withBusinessIdentity`); spread it last in any new full definition - `validate-seo.mjs` fails the build on a different value.

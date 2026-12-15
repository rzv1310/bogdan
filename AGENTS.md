# Agent rules

- NAP values in JSON-LD must match `scripts/nap.mjs`; `validate-seo.mjs` fails the build on any mismatch, so change NAP only there and in the page schemas together.
- Page URLs never end in "/" (except the homepage): internal links use the no-slash form, `netlify/edge-functions/strip-trailing-slash.ts` 301s the slashed form, and `validate-seo.mjs` fails the build on a slashed internal link - one canonical URL per page.

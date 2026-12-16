# Schema furnizată pe cele 69 de pagini în engleză

## Ce am constatat

- Modulul primit acoperă exact cele 69 de adrese englezești publicate (`/en` plus 68), fără nicio lipsă și fără liniuțe lungi.
- Paginile englezești își generează acum schema în trei feluri: prin setările de SEO ale paginii, prin componenta comună de subservicii și prin blocuri scrise direct în 13 pagini (opt pagini pilon, Contact și cele trei pagini de politici).
- Lista `/en/sitemap` din modul are 78 de destinații unice, la fel ca pagina vizibilă. O singură denumire diferă: modulul numește linkul către `/en/contact` „Attorney Bogdan Lamatic”, iar pagina afișează „Contact - Legal Consultations”.
- Pe `/en/services/preventive-measures`, secțiunea de servicii conexe este afișată fără indicarea limbii engleze, de aceea apare titlul „Servicii conexe” și cele patru linkuri românești.
- Pe `/en/about`, „Home” din breadcrumb duce la `/`; pe `/en/blog`, „Open” din cardul calculatorului duce la `/calculator-despagubiri`.

## Ce se schimbă

1. Modulul devine `src/lib/schema-en.ts`. Numele cabinetului și al site-ului vin din constanta comună de identitate deja existentă, nu dintr-o a doua copie.
2. Toate cele 69 de pagini englezești folosesc doar graful din modul pentru adresa curentă, alimentat cu titlul și descrierea paginii. Rezultatul: un singur script JSON-LD în `<head>`, prezent în HTML-ul prerandat și scos la părăsirea paginii.
3. Se elimină toate blocurile vechi de schemă de pe paginile englezești, inclusiv cele scrise direct în pagini și `FAQPage`. Întrebările frecvente vizibile rămân neschimbate.
4. `/en/sitemap`: lista din schemă se construiește din aceleași date ca linkurile vizibile, deci denumirea pentru Contact va fi cea afișată („Contact - Legal Consultations”). Secțiunea „Pagini în română” rămâne.
5. `/en/services`: lista celor 59 de servicii urmează ordinea vizibilă a paginii.
6. Corecții de linkuri, doar cele trei cerute:
   - `/en/about`: „Home” din breadcrumb duce la `/en`.
   - `/en/blog`: „Open” din cardul calculatorului duce la `/en/compensation-calculator`.
   - `/en/services/preventive-measures`: titlul devine „Related services”, iar cele patru ancore duc la Criminal investigation, Drug offenses, Money laundering and asset concealment și Financial crime, cu același design.

## Ce rămâne neatins

Paginile românești și schema lor, canonical, hreflang, x-default, titluri și descrieri, `sitemap.xml`, robots, meniul, selectorul de limbă, logo-ul, footerul, textele, formularele, calculatorul, bannerul de cookie-uri.

## Verificări

- Build complet și verificare pe toate cele 69 de pagini: un singur graf în `<head>`, adresa paginii, referințele `@id`, breadcrumb-urile, listele și legătura cu cabinetul.
- Fiecare adresă din liste comparată cu linkurile vizibile (`/en`: 12 categorii, `/en/services`: 59, `/en/blog`: 1, `/en/sitemap`: 78).
- Navigare `/en` → `/en/about` → `/en/services` → `/en/services/preventive-measures` → `/en/blog` → `/en/compensation-calculator` → `/en/contact` → `/` → `/en`, cu un singur graf la fiecare pas.
- Paginile românești: schema și restul `<head>`-ului identice cu cele de dinainte.
- Schema.org Validator și Rich Results Test se pot rula doar după publicare.

## Detalii tehnice

- Nou `src/hooks/useEnglishSEO.ts`, după modelul `useInfoSEO`: memoizează `englishGraph(path, { title, description })` și îl trimite prin `useSEO`, deci trece prin prerandare și prin curățarea existentă a scriptului `data-managed`.
- `schema-en.ts`: `...schemaBusinessIdentity` în nodurile `#legalservice` și `#website`; `englishGraph` primește opțional linkurile vizibile pentru `/en/sitemap` și ordinea serviciilor pentru `/en/services`, cu listele din modul ca rezervă.
- `SubServicePage.tsx` și `About.tsx`: ramura engleză trece pe `englishGraph`; ramura română rămâne cum este.
- `src/pages/en/sitemap.tsx`: listele de linkuri urcă la nivel de modul, ca în `Sitemap.tsx`.
- `preventive-measures.tsx`: `RelatedServices` primește `lang="en"`.
- `scripts/nap.mjs`: rutele englezești intră în `SUPPLIED_ROUTES`.
- `scripts/validate-seo.mjs`: verificare nouă `validateEnglishGraph` (exact un script gestionat, tipul paginii pe rută, `inLanguage: "en"`, fără `FAQPage`, `aggregateRating`, `review` sau `Attorney` ca tip, listele egale cu linkurile vizibile și cu rutele publicate), identitatea comună aplicată și pe EN, iar regula veche care cerea `FAQPage` pe `/en` se elimină.
- `AGENTS.md` și memoria de arhitectură a schemelor primesc regula pentru paginile englezești.

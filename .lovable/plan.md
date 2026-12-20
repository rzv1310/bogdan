# Link către homepage pe poza avocatului din hero

## Ce se schimbă

- Fotografia mare a avocatului, din partea de sus a articolului (dreapta titlului), devine link către homepage.
- Cine apasă pe ea ajunge pe pagina principală, în aceeași fereastră.
- Textul alternativ al pozei rămâne „Avocat Bogdan Lamatic, drept penal București” și devine numele linkului pentru cititoarele de ecran.

## Unde

- În componenta comună a celor două articole de plângeri, în blocul de hero.
- Implicit pe ambele pagini: `/blog/plangere-penala` și `/blog/plangere-prealabila`. Dacă vrei doar pe una, se limitează la acea pagină.

## Ce rămâne neschimbat

- Poza rotundă de jos, din blocul „Despre autor”, păstrează linkul către Google Maps.
- Textul articolului, butoanele de descărcare, calculatorul de termen și restul paginii.

## Detalii tehnice

- `src/components/plangeri/PlangeriArticle.tsx`: elementul `<img>` din `<header id="plangeri-hero">` se învelește într-un `<Link to="/">` (react-router, deja importat în fișier).
- Linkul primește `className="block"` plus un inel de focus vizibil, ca să nu se strice centrarea pozei pe mobil și să poată fi apăsat cu tastatura.
- Atributul `alt` rămâne cel actual; nu se adaugă `nofollow`, fiind link intern.
- Test nou în `src/components/plangeri/PlangeriArticle.test.tsx`: poza din hero se află în interiorul unui link cu `href="/"` pe ambele articole.
- Verificare: `bunx vitest run`, apoi Playwright — apăsarea pe poză duce la homepage.

# Publicare live pe Netlify pentru „Cazuri reprezentative”

## Rezultat urmărit

Pagina `https://avocatpenalbucuresti.ro/cazuri-reprezentative` va fi publică, accesibilă fără autentificare, indexabilă și inclusă în navigație, `sitemap.xml` și harta HTML. Nu modific DNS-ul și nu mut site-ul pe altă găzduire.

## Stare confirmată

- Domeniul este servit de Netlify, unde pagina nouă răspunde momentan cu 404, iar homepage-ul și sitemap-ul live nu conțin linkul nou.
- Versiunea locală construită are canonicalul corect și directiva `index, follow`; ruta este inclusă în navigație, footer, harta HTML și sitemap-ul XML.
- Publicarea Lovable este publică, dar nu actualizează domeniul găzduit separat pe Netlify.
- Nu există momentan acces Netlify sau o conexiune Google Search Console disponibilă în acest proiect.

## Pași

1. Îți cer un token Netlify printr-un câmp securizat, fără să-l transmiți în chat. Identific site-ul Netlify care deservește `avocatpenalbucuresti.ro` și confirm că publicarea se face în site-ul corect.
2. Generez o versiune proaspătă de producție și rulez testele și validările SEO existente. Nu modific textele, designul sau alte pagini.
3. Public versiunea în producție pe Netlify, apoi verific direct domeniul live, nu previzualizarea.
4. Verific într-o sesiune nouă, fără autentificare:
   - pagina răspunde HTTP 200 la adresa fără slash final, cu H1-ul și conținutul corect;
   - canonicalul este exact `https://avocatpenalbucuresti.ro/cazuri-reprezentative`, iar robots este `index, follow`, fără `noindex`;
   - varianta cu slash final redirecționează către adresa canonică;
   - linkul apare și funcționează în meniul desktop și mobil, footer, secțiunea de pe homepage și `/harta-site`;
   - `sitemap.xml` conține adresa paginii, iar `robots.txt` permite accesul și indică sitemap-ul;
   - schema JSON-LD publicată corespunde versiunii validate local, iar browserul nu raportează erori.

## Detalii tehnice

Folosesc comanda de build existentă (`bun run build`), testele Vitest și publicarea Netlify în modul production. Tokenul va fi stocat ca secret și nu va fi afișat în jurnale sau în conținutul site-ului.

## Limită privind Google

Voi confirma toate condițiile tehnice de indexare și acces public. Indexarea efectivă și momentul apariției în rezultate sunt decise de Google; fără Search Console nu pot confirma starea indexării sau trimite solicitarea de indexare. După publicare, îți pot indica adresa exactă pentru „Inspectare URL” în Search Console.

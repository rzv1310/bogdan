# Pagina „Cazuri reprezentative” și integrarea ei în site

## Ce am verificat

- Textul dintre BEGIN și END are 1 H1, 3 H2, 10 H3 și 60 de rubrici H4 (șase pe caz) și nu conține em dash sau en dash.
- Toate cele nouă adrese interne din text (profil și opt pagini de servicii) există pe site.
- Nodurile WebSite, LegalService și Person din schema primită sunt identice cu cele deja folosite pe `/despre-mine`, deci le refolosesc de acolo, fără copie.
- Site-ul are acum 142 de adrese publicate și 141 în harta vizibilă. După adăugare: 143 în sitemap.xml și 142 în `/harta-site`, cum cere documentul.
- Pe `/despre-mine` secțiunea „Cazuri reprezentative” (`id="relevant-record-ro"`) este o listă de 28 de puncte. Pagina nu are un cuprins propriu; singura legătură către această ancoră este cea de pe homepage („Vezi cazurile mele reprezentative”), care rămâne.

## Pagina nouă `/cazuri-reprezentative`

- Titlu, descriere, canonical, og:title, og:description și og:url exact ca în document; imaginea socială implicită; `lang="ro"`; indexabilă; fără pereche EN și fără hreflang.
- Un singur `main`, în stilul paginii „Despre mine”: breadcrumb „Acasă / Cazuri reprezentative”, H1, rândul de autor cu link către profil, cele trei paragrafe introductive.
- Cuprins compact cu trei ancore reale către `#persoane`, `#companii`, `#investigatii`, așezat vertical pe mobil.
- Zece `article`, fiecare cu eticheta discretă „Caz reprezentativ 01” - „10”, H3, șase H4 urmate de câte un paragraf, id-ul din schemă (`luare-de-mita`, `abuz-in-serviciu`, `transferuri-bancare`, `perchezitie`, `delapidare`, `parte-civila`, `frauda-informatica`, `plati-neobisnuite`, `investigatii-paralele`, `conformitate`) și spațiu de derulare pentru meniul fix.
- O coloană de maximum 760 px, separatoare între cazuri, focus vizibil pe linkuri.
- Blocul final cu întrebarea, paragraful și butonul „Sună-mă la 0745 506 443” legat la `tel:+40745506443`.
- Toate textele sunt preluate cuvânt cu cuvânt, cu linkurile interne din document, și sunt prezente în HTML-ul inițial.

## Integrare în site

1. Meniu românesc desktop și mobil: „Cazuri reprezentative” imediat după „Despre mine”. Același link în zona „Utile” din footer. Meniul și footerul englezești rămân neschimbate.
2. Homepage românesc, imediat înainte de „Întrebări frecvente ale clienților mei”: H2 „Cazuri reprezentative”, trei carduri cu titlu H3 legat la ancora cazului și descrierea din document, apoi linkul „Vezi toate cazurile reprezentative”. Titlul și descrierea stau pe rânduri separate, fără liniuță lungă.
3. `/despre-mine`: rămân `id="relevant-record-ro"`, H2-ul și fundalul; lista de 28 de puncte este înlocuită cu paragraful și linkul din document. Experiența profesională, publicațiile și versiunea engleză rămân neatinse.
4. Ruta intră în lista comună de pagini imediat după `/despre-mine`, deci apare în prerandare și în sitemap.xml (fără fragmente). În `/harta-site` apare în „Pagini Principale” după „Despre Mine”; contorul vizibil, `numberOfItems` și pozițiile se recalculează singure din lista vizibilă. `/en/sitemap` și paginile EN rămân neschimbate.

## Verificări la final

- Acces direct cu răspuns 200, un singur canonical, 1 H1, 3 H2 în corpul editorial, 10 articole cu câte 6 H4, 10 ancore unice, toate linkurile interne funcționale.
- Test la 360 px și pe desktop, inclusiv salt la ancoră și navigare înapoi.
- Comparație între HTML-ul inițial și pagina după încărcare completă (text și schemă identice, un singur script JSON-LD, fără resturi după schimbarea rutei).
- Legăturile din homepage și din profil, meniul, footerul și harta site-ului.
- Schema din pagina construită comparată exact cu cea din document; build complet cu validatorul SEO.
- Raport separat: ce am verificat, ce probleme am găsit și ce nu se poate verifica decât după publicare (Rich Results Test, Schema.org Validator).

## Detalii tehnice

- `src/lib/cazuriReprezentative.ts`: datele (trei grupuri, zece cazuri cu id, titlu și rubrici cu segmente text/link) și `cazuriGraph()`. Graful are ordinea din document: CollectionPage, BreadcrumbList, ItemList (generat din aceleași date ca articolele), apoi WebSite, LegalService și Person luate din `src/lib/schemas/about-ro.json` prin `withBusinessIdentity`.
- `src/pages/CazuriReprezentative.tsx`: pagina, cu un singur apel `useSEO` (graful memoizat la nivel de modul), înregistrată în `src/routes.tsx` cu `lazyRoute`.
- `scripts/routes.mjs` (ruta după `/despre-mine`, prioritate 0.8), `scripts/lastmod.json` (data adăugării), `RO_ONLY` în `validate-seo.mjs`, `SUPPLIED_ROUTES` în `scripts/nap.mjs`.
- `validate-seo.mjs`: regulă nouă pentru această rută - exact un script gestionat în `<head>`, egal cu graful din document, `ItemList` egal cu articolele vizibile (id și H3), fără FAQPage, rating sau recenzii.
- `src/pages/Sitemap.tsx`: intrare nouă în `mainPages`; `Header.tsx`, `Footer.tsx`, `Index.tsx`, `About.tsx` pentru integrare.
- Test mic (vitest) pentru date: 10 cazuri, id-uri unice, 6 rubrici fiecare, `numberOfItems` egal cu numărul de articole.
- Actualizez `AGENTS.md` (sursa schemei pentru ruta nouă) și memoria despre arhitectura schemelor.

## De știut

- Pe pagina nouă, butonul de limbă EN duce la `/en`, ca pe celelalte pagini fără traducere.
- Lista veche de pe `/despre-mine` conține nume și sume concrete; dispare doar din versiunea română. Versiunea engleză `/en/about` o păstrează, pentru că documentul cere ca paginile EN să rămână neschimbate.

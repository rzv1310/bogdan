# Articolele „Plângere penală” și „Plângere prealabilă”

## Ce vei avea la final

- Două pagini publice noi: `/blog/plangere-penala` și `/blog/plangere-prealabila`, cu textele din pachet integral, în designul actual al site-ului.
- 32 de descărcări funcționale (16 modele, fiecare în Word și PDF) la `/documente/plangeri/`.
- Generatorul de plângere penală în 6 pași, care produce local un Word și un PDF, fără să trimită nimic nicăieri.
- Calculatorul reperului de trei luni pentru plângerea prealabilă.
- Linkuri noi din homepage și din 8 pagini de servicii, plus includere în Resurse, harta site-ului și sitemap.xml.

## Decizii deja luate

- Liniile lungi din texte devin cratimă „-” (răspunsul tău). Titlul primei pagini: „Plângere penală - Model Word gratuit și completare online”.
- Pachetul este aprobat juridic (răspunsul tău). Nu afișez „Verificat juridic de…”, pentru că nu există o dată de verificare.
- Data publicării afișată: 20 decembrie 2026, fixă, nu se schimbă la fiecare build.
- `/onorarii` răspunde 404, deci textul despre cost rămâne fără link.
- Fără variantă în engleză și fără hreflang pentru cele două pagini; `/en/sitemap` rămâne neatins.
- Fără FAQPage în datele structurate: regula site-ului o interzice pe articole, iar documentul o lasă opțională.

## Pași

1. Conținut
   - Copiez cele 32 de fișiere în `public/documente/plangeri/`, fără să suprascriu altceva, și verific sumele de control.
   - Un script transformă cele două texte într-un fișier de date al site-ului (titluri cu id-urile lor, paragrafe, liste, tabele, linkuri, marcaje speciale). Paginile afișează aceste date, deci tot textul este în HTML-ul inițial, iar marcajele nu se văd.
   - Un test compară textul afișat cu sursa, după înlocuirea marcajelor.

2. Paginile
   - Breadcrumb „Acasă › Blog › …”, un singur H1, autor legat de profil, introducere, descărcări și „Sună-mă” (`tel:+40745506443`) cu precizarea exactă despre gratuitate; fotografia lui Bogdan în dreapta pe desktop, sub text pe mobil.
   - Cuprins cu toate titlurile H2 și sublistă pliabilă pentru modele.
   - Blocul cu modelul gol și butonul „Copiază modelul”, cu confirmare.
   - La fiecare model: „Descarcă Word”, „Descarcă PDF” și „Completează online”.
   - Mesajul discret după prima descărcare, o singură dată, fără fereastră peste pagină; varianta separată pentru retragere.
   - Tabele cu derulare locală pe mobil, întrebări frecvente pliabile, ancore care se opresc sub meniul fix, inclusiv la Înapoi/Înainte.
   - Bara de jos de pe mobil arată pe aceste două pagini „Sună avocatul” și „Descarcă model”; se ascunde în timpul completării, sub dialogul de cookie-uri și la îndemnul final.

3. Generatorul
   - Cei 6 pași din document, cu textele de avertizare exacte, bifa de intenție nebifată inițial, previzualizare editabilă, „Șterge datele”.
   - Rulează într-un cadru izolat, cu propriul fișier autonom (cod și font incluse), fără acces la pagina din jur, fără conexiuni la rețea, fără măsurare, fără stocare. Fișierele se numesc `plangere.docx` și `plangere.pdf`, fără metadate personale.
   - Pagina trimite cadrului doar ce model a fost ales din linkul „Completează online”; din cadru nu iese nicio valoare introdusă.

4. Calculatorul
   - Folosește funcția din pachet, neschimbată, cu textele de rezultat exacte; nu afirmă niciodată „ești în termen” sau „ai pierdut termenul”.

5. Descoperire și linkuri
   - Ambele articole în `/blog`, `/harta-site` (144 de pagini în loc de 142), sitemap.xml (145 de adrese) și lista de prerandare.
   - Cele 9 propoziții cu link, exact ca în document, în homepage și în cele 8 pagini de servicii, la locul indicat; unde paragraful-reper lipsește, în secțiunea pentru persoana vătămată, înainte de întrebări, și îți spun unde.

6. Verificări
   - Build complet, teste, comparație cu build-ul de dinainte (nicio pagină existentă pierdută sau schimbată).
   - HTML fără JavaScript: câte un H1, title, canonical, descriere și un singur JSON-LD; id-uri unice; toate ancorele au destinație.
   - Cele 32 de fișiere: status, tip, semnătură, sumă de control, deschidere în LibreOffice și într-un cititor PDF.
   - Browser la 360, 390, 768 și 1440 px, plus WebKit dacă pornește; tastatură, zoom 200%, axe-core.
   - Generator: autor necunoscut, diacritice, semnele `< > &`, text de peste trei pagini, export cu rețeaua oprită, căutarea unui șir fictiv în trafic, consolă, istoric și stocare.
   - Calculator: 29 februarie, lună scurtă, weekend, sărbătoare, dată viitoare, caz special.
   - Linkurile externe (Poliția Capitalei, Ministerul Public, Portalul Legislativ, penal.ro) deschise în browser; ce nu răspunde rămâne text simplu și apare în raport.

7. Publicare și raport
   - Salvez în ramura `main`, din care publică Netlify, ca la „Cazuri reprezentative”.
   - Salvarea ajunge la Netlify abia după ce închei mesajul, deci verificarea pe `avocatpenalbucuresti.ro` (cele două pagini, `/blog`, `/harta-site`, sitemap.xml, cele 32 de descărcări cu sumele de control) o pot face doar în mesajul următor. Până atunci nu raportez paginile ca fiind live.
   - Dacă Netlify nu preia singur: **Deploys → Trigger deploy → Clear cache and deploy site**.
   - Google Rich Results Test și Schema.org Validator le rulez după publicare; dacă cer autentificare sau CAPTCHA, le raportez ca neexecutate.

## Detalii tehnice

- Conținut: `scripts/build-plangeri.mjs` → `src/lib/schemas/plangeri.json` (commit-uit, ca `cazuri-reprezentative.json`); `modele.json` → `src/lib/plangeri/modele.json`; fără bibliotecă de Markdown la rulare.
- Pagini: `src/pages/blog/PlangerePenala.tsx`, `PlangerePrealabila.tsx` (fiecare cu `const PATH`), componente comune în `src/components/plangeri/`; rute în `src/routes.tsx` și `scripts/routes.mjs`, date în `scripts/lastmod.json`, NAP în `scripts/nap.mjs`.
- JSON-LD numai prin `src/lib/schema-resurse.ts` / `useResourceSEO`: WebPage, BreadcrumbList, BlogPosting (`#article`, author `/despre-mine#person`, publisher `/#legalservice`, `citation`), ItemList cu DigitalDocument (14 și 2), legat prin `mentions`; articolele intră și în `ItemList` și `blogPost` ale `/blog`. `validate-seo.mjs` primește rutele în `RO_ONLY` și verificările aferente.
- Generator: a doua intrare de build, un singur HTML autonom (`/instrumente/generator-plangere.html`) cu JS și NotoSans incluse, încărcat în `iframe sandbox="allow-scripts allow-downloads"`; CSP `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; connect-src 'none'; form-action 'none'`. Word cu `docx` (deja în proiect), PDF cu `pdf-lib` + `@pdf-lib/fontkit` (dependențe noi, verificate cu `npm install --dry-run`). Bibliotecile nu intră în bundle-ul global.
- Calculator: `src/lib/plangeri/termen.ts` din `termen.mjs`, cu testele portate în vitest și `node termen.test.mjs` rulat pe original.
- `netlify.toml`: `X-Robots-Tag: noindex` pe `/documente/plangeri/*` și pe fișierul generatorului, tipurile MIME pentru docx și pdf; nimic în `robots.txt`, nimic în sitemap.
- Bara mobilă: extindere în `MobileConversionBar.tsx`, activă doar pe cele două rute.
- `AGENTS.md` și memoria primesc regula pentru sursa unică a celor două articole.

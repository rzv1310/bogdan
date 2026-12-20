# Retușuri pentru articolele despre plângeri

## Domeniu

Modificările se aplică la `/blog/plangere-penala`, `/blog/plangere-prealabila`, formularul online, calculatorul și bara mobilă asociate acestora. Restul site-ului, cele 32 de fișiere Word/PDF, rutele și sitemap-ul rămân neschimbate.

## Modificări

1. Linkuri externe
   - Toate cele 16 linkuri externe din cele două articole primesc `nofollow`.
   - Păstrez deschiderea în filă nouă și protecțiile `noopener noreferrer`; linkurile interne, telefonice și cele către ancore rămân neschimbate.

2. Texte și cuvinte cheie
   - Înlocuiesc „oral” cu „verbal” în ambele articole: „Poți face plângerea și verbal” și „Poți formula plângerea verbal”.
   - Înlocuiesc cu cifre toate cantitățile scrise cu litere din textele vizibile ale celor două pagini și ale instrumentelor lor, inclusiv „2 luni”, „2 documente”, „2 modele”, „2 perioade”, „2 date”, „3 luni”, „3 lucruri”, „6 luni”, „7 greșeli” și titlul „3 luni înseamnă 90 de zile?”.
   - Aplic aceeași regulă în mesajele formularului și rezultatul calculatorului. Nu transform articolele nehotărâte sau formulări precum „un singur înscris”.
   - Pe `/blog/plangere-penala`, meta keywords devine exact: `plangere penala, model plangere penala, plangere penala online`. Valoarea generală din `index.html` și cealaltă pagină rămân neschimbate.

3. Butoane bej
   - Toate butoanele de descărcare și completare devin bej (`#faf0e6`), cu o variantă puțin mai închisă la interacțiune și focus vizibil: butoanele din introducere și de la modele, „Completează online”, „Începe completarea”, descărcările din formular și „Descarcă model” din bara mobilă.
   - Butoanele de sunat, calculare, navigare în formular și copiere își păstrează stilul actual.

4. Fundaluri bej
   - Pe `/blog/plangere-penala`, întrebarea „Poate un avocat să depună plângerea în numele meu?” și răspunsul ei formează un singur bloc cu fundal bej.
   - Întreaga secțiune „Cât costă o plângere penală?”, cu titlul și cele trei paragrafe, primește fundal bej.
   - Păstrez textul, spațierea lizibilă și contrastul; nu transform aceste blocuri în întrebări pliabile.

5. Salturi line la ancore
   - Linkurile către ancore din aceeași pagină, cuprinsul și bara mobilă folosesc derulare lină, cu destinația poziționată în continuare sub meniul fix.
   - Același comportament se aplică salturilor comandate de „Completează online” și de linkul din formular către depunerea electronică.
   - La `prefers-reduced-motion: reduce`, salturile revin la comportament instant. Navigarea către alte pagini nu este schimbată.

## Detalii tehnice

- Textele se modifică în `content/plangeri/*.md`, apoi se regenerează `src/lib/schemas/plangeri.json` și `plangeri-meta.json` cu `scripts/build-plangeri.mjs`.
- `PlangeriArticle.tsx` primește regula comună pentru `rel="noopener noreferrer nofollow"` pe linkurile externe, stilul distinct al acțiunilor bej și cele două blocuri evidențiate.
- `PlangerePenala.tsx` transmite keywords prin `useResourceSEO`; `useSEO` include keywords printre dependențele efectului, iar prerender-ul existent scrie valoarea în HTML.
- Derularea lină este activă doar pe cele două rute; `GeneratorFrame.tsx` folosește explicit aceeași preferință de mișcare pentru `scrollIntoView`.
- După modificarea formularului, `scripts/build-generator.mjs` regenerează și se commit-e `public/instrumente/generator-plangere.html`; izolarea, CSP-ul și lipsa rețelei/stocării rămân neschimbate.
- Datele structurate continuă să provină numai din `schema-resurse.ts`; nu adaug FAQPage și nu modific datele de publicare.

## Verificări

- Rulez `bunx vitest run`, lint și build-ul complet, apoi verific cele două HTML-uri prerandate: keywords exact, toate linkurile externe cu `nofollow`, fără „oral” și fără cantitățile vizate scrise cu litere.
- Extind verificarea articolelor pentru atributul `nofollow`, fără a slăbi testele existente pentru text, documente și date structurate.
- Verific în browser la 390 și 1440 px: fundalurile și butoanele bej, aspectul fără derulare orizontală, salturile din cuprins și bara mobilă, deschiderea formularului și saltul către depunerea electronică.
- Verific `prefers-reduced-motion`, descărcarea Word/PDF din articole și formular, calculul datei și lipsa erorilor din consolă; refac verificarea în WebKit pentru formular.

# Retușuri ale hero-ului articolelor despre plângeri

## Domeniu

Modific cele două pagini `/blog/plangere-penala` și `/blog/plangere-prealabila`, numai în zona de introducere. Textul articolelor, cele 32 de fișiere Word/PDF, formularul, calculatorul, rutele și datele structurate rămân neschimbate.

## Modificări

1. Elimin data din hero
   - Pe ambele articole, rândul autorului păstrează numele, experiența și Baroul București, dar nu mai afișează sufixul `· Publicat la 20 decembrie 2026`.
   - Data rămâne neschimbată pe cardurile din Resurse și în metadatele articolelor, inclusiv în datele structurate.

2. Elimin linkul suplimentar din primul hero
   - Pe `/blog/plangere-penala`, șterg paragraful `Vezi modelele pentru fiecare situație`.
   - Cuprinsul, secțiunea `#modele` și celelalte linkuri către modele rămân disponibile.

3. Lărgesc butoanele pe mobil
   - Pe `/blog/plangere-penala`, butoanele `Descarcă model Word`, `Descarcă PDF` și `Completează plângerea online` ocupă toată lățimea disponibilă în hero la lățimi mici și se așază una sub alta.
   - Textul, pictogramele, ordinea, culoarea bej, înălțimea minimă și funcțiile butoanelor rămân neschimbate.
   - Pe desktop păstrez dispunerea actuală. Celelalte grupuri de butoane din articole și bara mobilă nu sunt modificate.

## Detalii tehnice

- Șterg linkul din `content/plangeri/plangere-penala.md`, apoi regenerez `src/lib/schemas/plangeri.json` și `plangeri-meta.json` cu `scripts/build-plangeri.mjs`.
- În `PlangeriArticle.tsx`, elimin numai afișarea datei din autor și adaug o variantă de lățime completă pe mobil pentru grupul de acțiuni din hero.
- Actualizez regula din memorie care cerea afișarea datei în hero, păstrând data fixă pentru metadate.
- Nu modific generatorul autonom, schema-resurse.ts sau fișierele de descărcat.

## Verificări

- Extind testele articolului pentru absența datei vizibile din hero și a linkului eliminat, fără a slăbi verificarea integrală a textului sursă.
- Rulez testele cu `bunx vitest run` și build-ul complet, inclusiv validările SEO și regenerarea conținutului.
- Verific în browser la 390 px și 1440 px: cele 3 butoane au lățimea containerului pe mobil, sunt stivuite și lizibile, nu produc derulare orizontală, iar pe desktop își păstrează aspectul.
- Verific pe ambele pagini că data nu mai apare în hero, dar rămâne pe cardurile din Resurse și în metadate.
- Exercit cele 3 acțiuni după retuș: descărcarea Word, descărcarea PDF și deschiderea formularului online.
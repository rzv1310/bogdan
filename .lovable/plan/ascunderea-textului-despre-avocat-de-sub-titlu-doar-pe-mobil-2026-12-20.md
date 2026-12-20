# Ascunderea textului despre avocat de sub titlu, doar pe mobil

## Schimbarea vizibilă

Pe ambele pagini, `/blog/plangere-penala` și `/blog/plangere-prealabila`, textul despre avocat aflat imediat sub titlu nu va mai fi afișat pe ecranele mobile.

Nu se mută textul sub fotografie și nu se schimbă poziția fotografiei, introducerea, butoanele sau blocul de contact. Conținutul textului rămâne neschimbat.

Pe desktop și tablete, de la pragul actual `md`, textul rămâne vizibil exact unde este acum. Linkul „Avocat Bogdan Lamatic” către `/despre-mine` și linkul fotografiei către homepage rămân funcționale în varianta în care sunt afișate.

## Modificări tehnice

- În `src/components/plangeri/PlangeriArticle.tsx`, paragraful existent cu autorul primește clase responsive care îl ascund sub pragul `md` și îl afișează de la `md` în sus.
- Textul este randat o singură dată; nu se adaugă o copie separată pentru mobil sau desktop.
- Nu se modifică fișierele Markdown, metadatele, schema JSON-LD, fotografia, butoanele, calculatorul sau formularul.

## Verificare

- Se adaugă în `src/components/plangeri/PlangeriArticle.test.tsx` o verificare pentru ambele articole: paragraful autorului există o singură dată, are clasele responsive cerute și păstrează linkul numelui către `/despre-mine`.
- Se rulează testele proiectului cu `bunx vitest run` și se verifică rezultatul compilării.
- În browser, pe mobil la 390 px, se verifică pe ambele pagini că textul nu este vizibil sub titlu și că restul zonei de sus rămâne neschimbat.
- La 1280 px se verifică că textul și linkul către `/despre-mine` sunt vizibile și funcționale, iar aranjarea de desktop rămâne ca înainte.

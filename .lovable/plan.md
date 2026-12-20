# Mutarea textului despre avocat sub fotografie, pe mobil

## Schimbarea vizibilă

Pe ambele pagini, `/blog/plangere-penala` și `/blog/plangere-prealabila`, doar pe ecranele mobile, zona de sus va avea această ordine:

1. Titlul articolului.
2. Fotografia dreptunghiulară a avocatului.
3. Textul despre avocat, imediat sub fotografie.
4. Introducerea, butoanele și blocul de contact.

Textul rămâne exact cel existent pe fiecare pagină, inclusiv ordinea informațiilor despre experiență și Baroul București. „Avocat Bogdan Lamatic” rămâne link către `/despre-mine`, iar fotografia rămâne link către homepage.

Pe desktop și tablete, de la pragul actual `md`, poziția și aspectul rămân neschimbate: textul despre avocat stă sub titlu, în coloana din stânga, iar fotografia în dreapta.

## Modificări tehnice

- În `src/components/plangeri/PlangeriArticle.tsx`, titlul, fotografia, textul despre avocat și introducerea devin elemente de grid poziționate responsive, fără duplicarea textului sau a linkurilor.
- Pe mobil se folosește ordinea vizuală și DOM cerută; pe desktop, aceleași elemente sunt așezate în cele două coloane existente.
- Nu se modifică fișierele Markdown, metadatele, schema JSON-LD, butoanele, calculatorul sau formularul.
- Se păstrează spațierea interioară existentă, dimensiunea și centrarea fotografiei, focusul vizibil și stilurile actuale ale textului.

## Verificare

- Se adaugă în `src/components/plangeri/PlangeriArticle.test.tsx` verificări pentru ambele articole: textul despre avocat apare o singură dată, numele are link către `/despre-mine`, iar fotografia păstrează linkul către `/`.
- Se rulează testele proiectului cu `bunx vitest run` și se verifică rezultatul compilării.
- În browser, pe mobil la 390 px, se controlează ordinea titlu - fotografie - text autor - introducere pe ambele pagini, funcționarea celor două linkuri și absența derulării orizontale.
- La 1280 px se verifică faptul că aranjarea de desktop rămâne ca înainte.

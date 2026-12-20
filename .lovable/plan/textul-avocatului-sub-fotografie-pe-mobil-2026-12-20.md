# Textul avocatului sub fotografie, pe mobil

## Schimbarea vizibilă

Pe ambele pagini, `/blog/plangere-penala` și `/blog/plangere-prealabila`, doar pe mobil, imediat sub fotografia dreptunghiulară apare exact textul:

„Avocat Bogdan Lamatic · Baroul București · 19+ ani de experiență în drept penal”

Doar „Avocat Bogdan Lamatic” este link către `/despre-mine`. Textul de sub titlu rămâne ascuns pe mobil, ca în modificarea precedentă.

Nu se schimbă nimic altceva: fotografia păstrează linkul către homepage, dimensiunea și poziția; introducerea, butoanele, blocurile de contact și restul paginilor rămân neschimbate. Pe desktop și tablete, de la pragul actual `md`, rămân vizibile exact elementele actuale, fără text suplimentar sub fotografie și fără modificarea formulării existente de sub titlu.

## Modificări tehnice

- În `src/components/plangeri/PlangeriArticle.tsx`, fotografia și noul paragraf sunt grupate în același container, astfel încât textul să stea imediat sub imagine.
- Noul paragraf este vizibil doar sub pragul `md` și folosește stilul textului discret existent. Numele este un `Link` intern către `/despre-mine`, cu același stil și focus vizibil ca celelalte linkuri din articol.
- Paragraful existent de sub titlu rămâne neschimbat și vizibil doar de la `md` în sus.
- Nu se modifică fișierele Markdown, metadatele, schema JSON-LD, fotografia, butoanele, calculatorul sau formularul.

## Verificare

- Se actualizează testele din `src/components/plangeri/PlangeriArticle.test.tsx` pentru ambele articole: textul suplimentar apare o singură dată sub fotografie, are clasele mobile cerute, iar numele duce la `/despre-mine`; paragraful de sub titlu rămâne ascuns pe mobil.
- Se rulează toate testele cu `bunx vitest run` și se verifică rezultatul compilării.
- În browser, la 390 px, se verifică pe ambele pagini poziția imediat sub fotografie, textul exact, funcționarea linkului către `/despre-mine`, păstrarea linkului fotografiei către homepage și absența derulării orizontale.
- La 1280 px se verifică că noul text nu este vizibil și că varianta de desktop este neschimbată.

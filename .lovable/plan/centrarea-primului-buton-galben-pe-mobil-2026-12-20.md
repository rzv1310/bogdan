# Centrarea primului buton galben pe mobil

## Schimbarea vizibilă

Pe `/blog/plangere-penala`, doar pe mobil, primul buton galben „Sună-mă la 0745 506 443” din zona de sus va fi centrat orizontal în spațiul disponibil.

Nu se schimbă textul, culoarea, dimensiunea, pictograma, linkul de telefon sau poziția verticală a butonului. Celelalte butoane, cealaltă pagină de plângere și varianta de desktop rămân neschimbate.

## Modificări tehnice

- În `src/components/plangeri/PlangeriArticle.tsx`, containerul grupei de acțiuni primește condiționat clasele `justify-center md:justify-start`.
- Condiția se aplică numai grupului din hero care conține exclusiv linkul de telefon, pe `/blog/plangere-penala`; grupurile de acțiuni din restul articolelor nu primesc aceste clase.
- Nu se modifică fișierele Markdown, metadatele, schema JSON-LD, fotografia, textul autorului sau alte componente.

## Verificare

- Se adaugă un test în `src/components/plangeri/PlangeriArticle.test.tsx` care identifică linkul `tel:+40745506443` din hero și verifică clasele de centrare responsive numai pentru pagina „Plângere penală”.
- Se rulează toate testele cu `bunx vitest run` și se verifică rezultatul compilării.
- În browser, la 390 px, se măsoară poziția butonului față de container, se verifică linkul de telefon și absența derulării orizontale; la 1280 px se verifică alinierea la stânga, ca înainte.
- Se controlează și pagina `/blog/plangere-prealabila`, pentru a confirma că nu este afectată.

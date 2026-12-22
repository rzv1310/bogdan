# Înlocuirea adresei cabinetului și unificarea linkului Google Maps

## Obiectiv

Peste tot unde apare adresa cabinetului, textul vizibil devine exact:

**Strada Colonel Stefan Stoika 22, București 012244**

Adresa devine link către **https://maps.app.goo.gl/zRNUysHANFEr1mhJ7**, deschis într-o filă nouă. Aceeași formă se folosește și pe paginile în engleză, fără traducerea sau rearanjarea componentelor adresei.

## Ce am confirmat

- Footerul afișează deja adresa corectă în română, dar folosește alt link Google Maps; în engleză apare „Bucuresti”, fără diacritice.
- Pagina „Despre mine” are două apariții, română și engleză, ambele cu vechiul link; varianta engleză folosește „Bucuresti”.
- Adresa veche, lungă, mai apare în „Termeni și condiții” în ambele limbi și în pagina română „Cauze penale privind droguri”.
- Paginile GDPR în română și engleză folosesc „Bucuresti” și nu au link pe adresă.
- Datele structurate folosesc în mai multe module varianta „Strada Colonel Ștefan Stoika 22” și vechiul link `hasMap`.
- Linkul Google Maps furnizat răspunde și duce la profilul cabinetului.

## Modificări vizibile

1. **Footer, pe toate paginile:** aceeași adresă exactă în română și engleză, cu noul link Google Maps.
2. **Despre mine / About:** ambele apariții primesc textul exact și noul link.
3. **Termeni și condiții, în ambele limbi:** vechea adresă lungă este înlocuită integral cu adresa exactă; restul frazei, telefonul și emailul rămân neschimbate.
4. **GDPR, în ambele limbi:** numele cabinetului rămâne în frază, iar adresa este înlocuită cu forma exactă și devine link.
5. **Cauze penale privind droguri:** adresa veche din blocul „Contact direct” este înlocuită cu forma exactă și devine link.
6. Linkurile de adresă păstrează stilul zonei în care apar și folosesc `target="_blank"` cu `rel="noopener noreferrer"`. Etichetele „Adresă” / „Address”, telefonul și emailul nu fac parte din link.

## Date structurate

- `streetAddress` devine peste tot **Strada Colonel Stefan Stoika 22**, inclusiv în varianta NAP folosită de schemele furnizate.
- `hasMap` devine peste tot **https://maps.app.goo.gl/zRNUysHANFEr1mhJ7**.
- `addressLocality` rămâne **București**, codul poștal rămâne **012244**, țara rămâne **RO**, iar coordonatele geografice rămân neschimbate.
- Nu se adaugă și nu se elimină noduri sau proprietăți JSON-LD. Schemele existente și validarea NAP rămân sincronizate.

## Ce rămâne neschimbat

- Telefonul, emailul, programul, coordonatele și hărțile Google încorporate.
- Linkurile recenziilor Google, pictograma Google Maps din zona socială și linkurile puse pe numele avocatului.
- Adresele altor cabinete menționate în biografie și titlurile SEO care conțin doar „Sector 1”.
- Orice alt text sau funcționalitate a paginilor.

## Verificare

- Căutare în surse pentru vechea adresă lungă, variantele „Bucuresti” asociate cabinetului, „Ștefan” din NAP și vechiul link `place_id` din adrese și `hasMap`.
- În browser, la 390 px și 1280 px: footerul pe homepage-ul român și englez, `/despre-mine`, `/en/about`, `/termeni-si-conditii`, `/en/terms-and-conditions`, `/gdpr`, `/en/gdpr` și `/servicii/cauze-penale-privind-droguri`.
- Pentru fiecare apariție: text exact, linkul furnizat, deschidere în filă nouă, atribute de siguranță corecte și lipsa problemelor de aspect sau derulării orizontale.
- Toate testele existente cu `bunx vitest run`, apoi compilarea completă cu validările SEO și NAP pe toate rutele prerandate.
- După publicarea Netlify, aceleași verificări pot fi repetate direct pe avocatpenalbucuresti.ro.

## Detalii tehnice

- Text vizibil: `src/components/layout/Footer.tsx`, `src/pages/About.tsx`, `src/pages/termeni-si-conditii.tsx`, `src/pages/en/terms-and-conditions.tsx`, `src/pages/gdpr.tsx`, `src/pages/en/gdpr.tsx`, `src/pages/services/cauze-penale-privind-droguri.tsx`.
- NAP: `scripts/nap.mjs`, prin alinierea `SUPPLIED_NAP.streetAddress` la adresa exactă; valoarea globală existentă rămâne aceeași.
- JSON-LD: `src/lib/schemas/homepage-ro.json`, `about-ro.json`, `contact-ro.json`, `src/lib/schema-servicii.ts`, `schema-resurse.ts`, `schema-pagini-informative.ts` și `schema-en.ts`.
- `scripts/validate-seo.mjs` nu necesită schimbare: va compara schemele prerandate cu sursele actualizate și va verifica NAP cu noile valori sincronizate.

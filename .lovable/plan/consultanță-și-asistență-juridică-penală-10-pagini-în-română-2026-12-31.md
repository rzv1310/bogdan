# Consultanță și asistență juridică penală - 10 pagini în română

## Ce vei avea

Cele zece pagini din arhivă, cu textele exact cum sunt redactate:

1. `/servicii/consultanta-juridica-penala` (pagina principală)
2. `/servicii/a-doua-opinie-dosar-penal`
3. `/servicii/avocat-martor`
4. `/servicii/avocat-minori`
5. `/servicii/schimbare-avocat`
6. `/servicii/studiu-dosar-penal`
7. `/servicii/redactare-plangere-penala`
8. `/servicii/cereri-memorii-penale`
9. `/servicii/consultanta-penala-online`
10. `/servicii/asistenta-penala-companii`

Fiecare pagină are designul categoriei „Infracțiuni contra patrimoniului”: titlul și cele două paragrafe introductive, butonul de apel, profilul tău, secțiunile, întrebările frecvente afișate deschis, contactul, sursele și, pe cele nouă subpagini, „Servicii conexe”. Pagina principală nu repetă lista la final.

## Verificat până acum

- Documentul este complet: 10 pagini, 30 de întrebări frecvente, 90 de legături între pagini, 10 linkuri către prima pagină și 15 linkuri de adăugat pe 12 pagini vechi. Toate secțiunile indicate pentru aceste linkuri există.
- Cele 11 fișiere din arhivă corespund sumelor de control. Fiecare PDF are o pagină A4.
- Chestionarele au rulat separat pe toate cele 243 de combinații, fără erori, pe lățime de telefon și de calculator.
- Generatorul permite exact 17 combinații de calitate și etapă, iar cererea încape pe o pagină și cu toate câmpurile la lungimea maximă, atât în Word, cât și la tipărire.
- Am comparat principalele afirmații juridice cu Codul de procedură penală, Codul penal și Statutul profesiei: art. 90, 91, 93, 94, 100, 117, 118, 124, 184, 289, 295, 296, 491 și 505 CPP, art. 113, 114 și 135 CP, art. 147-149 din Statut. Nu am găsit nepotriviri.
- Pe domeniul principal, sitemap.xml are 219 adrese. Cele două adrese noi încercate afișează acum prima pagină, deci un simplu răspuns „200” nu dovedește publicarea.

## Instrumente

- **Chestionarul pentru o a doua opinie**, pe pagina 2.
- **Pregătirea audierii ca martor**, pe pagina 3.
- **Generatorul cererii de consultare a dosarului**, pe pagina 6, cu descărcare Word și tipărire sau salvare ca PDF.

Rulează izolat în pagină. Răspunsurile nu se trimit, nu se salvează și nu se măsoară. Textele și logica primite rămân neschimbate; adaptez doar aspectul și adaug transmiterea înălțimii, ca instrumentul să nu fie tăiat.

## Documente

Cele opt fișiere Word și PDF se publică neschimbate, cu numele originale, la `/documente/consultanta/`. Se descarcă direct și nu apar în Google sau în hărțile site-ului.

## Legături în site

- **/servicii:** caseta nouă, cu descrierea exactă și nouă linkuri, în „Asistență și apărare în dosare penale”, imediat după „Executarea pedepselor și reabilitare”. Va fi a șasea din grup și completează rândul; „Executarea pedepselor” revine la lățimea celorlalte.
- **Meniu pe calculator și telefon, footer:** doar „Consultanță și asistență juridică penală”, după „Infracțiuni contra patrimoniului”.
- **Cele 15 linkuri contextuale**, la finalul secțiunilor indicate. Pe `/contact`, propoziția intră ca element al listei „Pagini utile”, numai acolo.
- **Totaluri așteptate:** 106 servicii în română, 228 de linkuri în `/harta-site`, 229 de adrese în sitemap.xml. Listele englezești rămân la 96 și 115.

## Ce nu se schimbă

- Versiunea în engleză.
- Articolele despre plângerea penală și plângerea prealabilă, în afara câte unui link.
- Formularul de plângere și modelele existente, titlurile și adresele paginilor vechi.
- Paginile noi nu primesc pereche engleză și nici legătură de limbă către o pagină generică.

## O singură adaptare de text

Documentul folosește linia lungă în șase liste de articole, de exemplu „478–488”. O scriu cu cratimă, „478-488”, conform regulii site-ului. Restul textelor rămâne identic.

## De confirmat de Bogdan, fără să blocheze lucrul

Trei răspunsuri „Nu” nu afișează niciun mesaj propriu în fișierele primite: termen apropiat (a doua opinie), persoană minoră și nevoie de interpret (audierea martorului). Le păstrez așa, pentru că par intenționate.

## Ordinea lucrului

1. Import textele, documentele și instrumentele și verific identitatea lor.
2. Construiesc cele zece pagini.
3. Adaug caseta, meniul, footerul, cele 15 linkuri, datele structurate și hărțile.
4. Rulez toate verificările locale și compar site-ul cu versiunea anterioară.
5. Salvez modificările pentru același flux Netlify.
6. Verific pe domeniul principal, imediat ce versiunea nouă este publicată.

## Verificări și raportare

**Local:** textul integral fără JavaScript, un singur titlu principal, descrierile, adresele canonice, datele structurate, 90 + 10 + 15 linkuri, 243 de combinații pentru fiecare chestionar, mesajele fiecărui răspuns, situațiile blocate și cele 17 permise în generator, diacritice, texte lungi, resetare, lipsa datelor după reîncărcare, lipsa cererilor de rețea și a stocării, Word deschis în LibreOffice, tipărirea, cele opt descărcări, tastatura, contrastul și meniurile, la 390 și 1440 px.

**Live:** aceleași puncte, adresă cu adresă, pe avocatpenalbucuresti.ro, plus antetele fișierelor. Încerc Schema.org Validator și Rich Results Test. Raportul separă local, live, eșuat și neverificat.

Publicarea Netlify pornește după salvarea modificărilor la finalul lucrului și nu o pot declanșa direct. Dacă versiunea nouă nu este încă live în raportul meu, spun clar acest lucru, iar mesajul tău „verifică live” pornește verificarea finală. Indexarea în Google este decizia Google și nu o pot confirma doar pentru că paginile sunt publice.

## Detalii tehnice

- Sursă: `content/consultanta/sursa.md` + sume de control -> `scripts/build-consultanta.mjs`, care refolosește `parsePage` și `indexOf` -> `consultanta.json` și `consultanta-index.json`. Validări: 10 pagini, 9 linkuri în casetă, fără marcaje interne sau linii lungi.
- `src/lib/consultanta.ts`, pagina principală și nouă pagini pe `SubServicePage`; se refolosesc `ContentBlocks`, `ServiceFaq`, `LawyerBioBlock` și `ServiceHeroCta`.
- `InstrumentFrame`: fișierele HTML importate cu `?raw`, `srcDoc` memorat, `sandbox="allow-forms allow-scripts allow-downloads allow-modals"`, `referrerPolicy="no-referrer"`, fără `allow-same-origin`. Mesajul de înălțime este singurul acceptat: se verifică sursa, tipul și limitele, iar listenerul se elimină la demontare. `noscript` primește textul din document. Titlul din interior, identic cu cel al secțiunii, se ascunde doar vizual, prin stil. Nu există CSP global în `netlify.toml`; CSP-ul strict din fișiere rămâne.
- Descărcările generează perechi de linkuri native `download`, cu etichete accesibile; opt blocuri în `netlify.toml` pentru MIME, `attachment` și `noindex`. `/documente` nu intră în rutele cu revenire la prima pagină.
- Înregistrări: `routes.tsx`, `scripts/routes.mjs`, `RO_ONLY` din `validate-seo.mjs`, `serviceGroups.ts`, `services.ts`, `relatedServices.ts`, `schema-servicii.ts`, `Sitemap.tsx`, `sitemap.xml`, `lastmod.json`. Fără intrări în `langPairs.mjs`.
- Linkurile din paginile generate se adaugă în sursele lor (`content/aparare-instanta`, `content/drept-penal-international`, `content/plangeri`) și se regenerează; restul în paginile respective.
- Teste noi lângă cele existente: identitatea textelor, legăturile, sumele de control, instrumentele, ordinea casetei și totalurile. Apoi toate testele, compilarea completă și comparația dintre versiuni.

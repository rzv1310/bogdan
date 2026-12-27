# Drept penal internațional: 7 pagini noi de servicii

## Obiectiv

Public cele 7 pagini românești din document, cu textele exact așa cum sunt redactate (fără rezumări, reformulări sau eliminări), în designul actual al paginilor de servicii, apoi le leg în site și verific fiecare adresă pe avocatpenalbucuresti.ro.

| Pagină | Adresă |
|---|---|
| P0 Drept penal internațional (pagina principală) | /servicii/drept-penal-international |
| P1 Extrădare | /servicii/extradare |
| P2 Mandat european de arestare | /servicii/mandat-european-arestare |
| P3 Notificări roșii INTERPOL | /servicii/interpol |
| P4 Recunoașterea hotărârilor penale străine | /servicii/recunoastere-hotarari-penale-straine |
| P5 Transferul persoanelor condamnate | /servicii/transfer-persoane-condamnate |
| P6 Asistență penală pentru cetățeni străini | /servicii/avocat-cetateni-straini |

Am verificat: niciuna dintre aceste adrese nu există încă în site, iar documentul nu conține linii lungi (em dash), deci textele intră nemodificate.

## Ce construiesc

1. **Paginile**
   - P0 după modelul paginii „Măsuri preventive”, cu cele șase situații afișate ca carduri, în ordinea din document.
   - P1-P6 după modelul paginii „Arest preventiv”: aceeași structură, fotografie, card al avocatului, recenzii din sursa comună, bară mobilă și footer.
   - În primul ecran: paragrafele de sub titlu, butonul „Sună-mă acum - +40 745 506 443”, mesajul de asumare personală și cardul profesional.
   - Un singur buton „Scrie-mi pe WhatsApp” în locul marcat, fără text precompletat despre caz.
   - Blocul „Contact | Evaluare inițială gratuită” cu paragraful din document, „Prima discuție este gratuită și confidențială.” și cele două butoane.
   - Întrebările frecvente în componenta existentă, cu răspunsurile prezente în pagină.
   - „Resurse oficiale” cu linkuri reale către sursele oficiale, urmate o singură dată de nota discretă din document.
   - Etichetele P0-P6, fișele tehnice și marcajele dintre acolade nu apar nicăieri în pagini.

2. **Legături în site**
   - În /servicii: caseta „Drept penal internațional” după „Crypto și active digitale”, în grupul „Criminalitate economică și dosare complexe”, cu cele șase linkuri și linkul către pagina principală; pe toată lățimea cu două coloane pe desktop, o coloană pe mobil.
   - În footer: P0 adăugat în „Arii de practică”. Meniul principal rămâne neschimbat.
   - În „Arest preventiv” și „Audiere la poliție sau parchet”: câte o frază cu link, exact cum este dată în document, la finalul secțiunii indicate, înaintea butonului.
   - Harta site-ului (/harta-site), cu contorul „Total pagini”, și sitemap.xml primesc cele 7 pagini.

3. **Date pentru motoarele de căutare**
   - Titlul și descrierea exact ca în fiecare fișă, adresă canonică proprie, breadcrumb vizibil identic cu cel din datele structurate (P1-P6 trec prin P0, care este link).
   - Aceleași date structurate ca la restul serviciilor; lista de pe /servicii crește de la 59 la 66 de pagini.
   - Fără versiune engleză: nicio trimitere către o traducere inexistentă, iar butonul de limbă se comportă ca la celelalte pagini fără corespondent.
   - Datele paginilor vechi rămân neschimbate; paginile noi primesc data reală a lansării.

## Trei precizări față de document

- **Fără FAQPage în datele structurate.** Paginile de servicii existente nu îl folosesc (regulă a site-ului, verificată automat la compilare), iar documentul cere refolosirea lui doar „conform șablonului”. Întrebările rămân vizibile integral în pagină.
- **Textele documentului au prioritate** față de regula internă despre varierea textului linkurilor: linkurile rămân exact cum sunt scrise.
- **Homepage-ul nu se modifică.** Dacă lista de servicii de pe homepage folosește aceeași sursă ca /servicii, o separ astfel încât caseta nouă să apară doar în /servicii și footer, cum cere documentul.

## Publicare și verificare live

Site-ul ajunge pe avocatpenalbucuresti.ro prin Netlify, care construiește din codul salvat. Eu nu pot porni sau urmări direct acea publicare; salvez modificarea, apoi verific domeniul principal.

De reținut: adresele noi răspund deja cu „200” pe domeniu, fiindcă Netlify trimite pagina generică a aplicației pentru orice adresă /servicii/. De aceea confirmarea se face pe conținut: titlul, H1, adresa canonică și textul propriu al fiecărei pagini în HTML-ul primit direct, plus lipsa „noindex” (inclusiv în antetul X-Robots-Tag), accesul din robots.txt și prezența în ambele hărți. Dacă noua versiune nu apare pe domeniu până la finalul lucrului, spun exact ce este implementat și ce a rămas neverificat live.

## Verificări (cele 8 puncte din document)

1. Verificarea tipurilor, toate testele și compilarea completă; inventar înainte/după: +7 pagini RO, 0 diferențe EN, nicio rută pierdută sau dublată.
2. HTML-ul inițial al fiecărei pagini comparat automat cu documentul: titlu, descriere, canonical, un singur H1, text integral, întrebări și răspunsuri, linkuri, date structurate; nicio etichetă internă sau text standard dublat.
3. /servicii, cardurile P0, legăturile între pagini, cele două fraze din paginile vechi, footerul și fiecare link extern (cele care resping cereri automate, verificate în browser și raportate separat).
4. Chromium la 390 și 1440 px, navigare directă și prin site pe traseul cerut, înapoi/înainte, reîncărcare și butonul RO/EN.
5. Butoanele de telefon și WhatsApp fără apel sau mesaj real, focus, tastatură, contrast, bara mobilă, axe-core, fără derulare orizontală.
6. Schema.org Validator și Google Rich Results Test, dacă sunt accesibile din mediul meu; altfel spun clar că nu au putut fi rulate. Nu promit eligibilitate pentru rezultate îmbogățite.
7. După publicare: cele 7 adrese de producție, hărțile HTML și XML și versiunea mobilă live.
8. Tabel final cu cele 7 linkuri: status, H1, canonical, linkuri, schema, mobil, axe și ce a rămas de verificat; confirmare separată pentru /servicii și cele două hărți; publicarea și indexabilitatea prezentate separat de indexarea efectivă în Google.

## Detalii tehnice

- `src/lib/subServices/ro.ts`: șase obiecte noi pentru P1-P6, cu `parent` = P0. `SubServicePage` primește câmpuri opționale: fără `altPath` (fără hreflang EN), eticheta butonului din hero, nota de sub resurse, titlul și textele blocului de contact. Valorile implicite rămân cele actuale, deci paginile existente nu se schimbă.
- `src/pages/services/drept-penal-international.tsx` pornind de la `masuri-preventive.tsx`; șase fișiere scurte pentru P1-P6; rute în `src/routes.tsx`.
- `scripts/routes.mjs` (prerandare, sitemap.xml), `scripts/lastmod.json` (doar intrările noi), `src/lib/schema-servicii.ts` (`rows` + `pages`, cu `trail` prin P0), `src/lib/serviceGroups.ts`, `src/lib/relatedServices.ts` (P0 cu cei șase copii), `src/pages/Sitemap.tsx` și lista corespunzătoare din `schema-pagini-informative.ts`, `Footer.tsx`. `scripts/langPairs.mjs` nu primește perechi noi.
- Test nou care compară textul fiecărei pagini cu documentul și verifică absența marcajelor interne; testele existente actualizate pentru noile contoare.
- Memoria proiectului: numărul de pagini de servicii (66) și regula că aceste 7 pagini sunt doar în română, cu texte aprobate care nu se reformulează.

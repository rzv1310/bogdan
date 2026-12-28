# Apărare în instanță și căi de atac - 10 pagini noi în română

## Ce se construiește

Zece pagini publice și indexabile, cu textele din document redate integral, fără reformulări:

| Pagină | Adresă |
|---|---|
| Apărare în instanță și căi de atac (pagina principală) | /servicii/aparare-instanta-penala |
| Camera preliminară | /servicii/camera-preliminara |
| Judecata în primă instanță | /servicii/judecata-prima-instanta |
| Apel penal | /servicii/apel-penal |
| Acord de recunoaștere a vinovăției | /servicii/acord-recunoastere-vinovatie |
| Procedura simplificată de judecată | /servicii/procedura-simplificata |
| Recurs în casație | /servicii/recurs-in-casatie |
| Contestație în anulare | /servicii/contestatie-in-anulare |
| Revizuire penală | /servicii/revizuire-penala |
| Redeschiderea procesului penal | /servicii/redeschiderea-procesului-penal |

Am verificat: niciuna dintre aceste adrese nu există acum în site, deci nu se suprascrie nimic.

## Cum arată fiecare pagină

- Același șablon ca „Drept penal internațional” (pagina principală) și „Extrădare” (subpaginile).
- Titlu, cele două paragrafe introductive, butonul „Sună-mă acum - +40 745 506 443”, apoi „Mă ocup personal de dosar”. Fără rândul cu recenzii Google.
- Blocul de profil existent, cu numele „Avocat Bogdan Lamatic” legat la /despre-mine, și harta în zona de locație.
- Secțiunile și subtitlurile exact la nivelurile din document; pe pagina principală, situațiile de sub „În ce etapă se află dosarul tău?” sunt grupate vizual ca pe pagina internațională.
- Întrebările frecvente afișate deschis (31 în total), fără un al doilea modul de întrebări.
- Ultima secțiune de contact ca titlu de nivel 2, urmată de „Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale.” și de două butoane: „Sună-mă acum” și „Scrie-mi pe WhatsApp” (fără mesaj precompletat, fără buton de e-mail, fără buton WhatsApp în mijlocul textului).
- „Temeiuri legale și surse” cu lista din document și nota „Informațiile sunt generale. Pentru calculul unui termen...”.
- „Servicii conexe” cu lista exactă din fiecare bloc (pe pagina principală: cele trei linkuri din document, fără repetarea celor nouă proceduri).
- Traseu vizibil: Acasă → Servicii → Apărare în instanță și căi de atac → pagina curentă.

## Pagina „Servicii”

- Titlul primului grup devine „Asistență și apărare în dosare penale” (identificatorul secțiunii rămâne același; titlul paginii și descrierea nu se schimbă).
- Primul grup are patru casete, două pe rând pe desktop și una pe rând pe mobil: Audieri și urmărire penală, Reținere, arest și măsuri preventive, Apărare în instanță și căi de atac (nouă, cu textul și cele nouă linkuri din document plus „Vezi toate serviciile de apărare în instanță”), Drept penal internațional (mutată o singură dată din al doilea grup, cu toate linkurile ei).
- Pagina engleză „Services” rămâne neschimbată.

## Meniu și footer (doar română)

„Apărare în instanță și căi de atac” apare o singură dată în dropdownul „Servicii” (desktop și mobil) și în footer, după „Măsuri preventive” și înainte de „Drept penal internațional”. Subpaginile nu intră în meniu.

## Linkuri în paginile existente

Cele opt paragrafe din document se adaugă o singură dată, în secțiunile indicate, pe: Urmărire penală, Percheziție domiciliară, Audiere la poliție sau parchet, Reprezentarea victimelor, Alcool la volan, Mandat european de arestare, Extrădare, Arest preventiv. Am verificat că toate cele opt secțiuni există cu titlurile din document.

Pe „Cazuri reprezentative”, fraza „Dosarul a parcurs urmărirea penală, camera preliminară, judecata în primă instanță și apelul.” există o singură dată; doar „camera preliminară” și „apelul” devin linkuri, restul textului rămâne neatins.

## Hărți și date pentru motoarele de căutare

- Cele 10 adrese intră în sitemap.xml (169 în total, calculat automat) și în „Harta site” (contorul și lista se actualizează singure). Harta engleză rămâne neschimbată.
- Fără pereche în engleză: fără hreflang către pagini engleze, comutatorul de limbă se comportă ca la celelalte pagini fără traducere.
- Fără tag keywords pe cele 10 pagini, inclusiv după navigare.
- Date structurate: un singur bloc pe pagină, cu pagina, serviciul și traseul, legate de cabinet și de profilul avocatului; fără întrebări frecvente, note, recenzii sau tarife în datele structurate.
- Lista de servicii din datele structurate ale paginii „Servicii” urmează ordinea vizibilă (76 de servicii).

## Verificări

1. Tipuri, toate testele și compilarea completă; test nou care compară fiecare pagină cu documentul (text, linkuri, cifre, diacritice, 31 de întrebări).
2. Pe paginile generate: un singur titlu principal, titlu și descriere unice, adresă canonică proprie, fără noindex, text complet fără JavaScript.
3. Numărătoarea linkurilor din document: 90 de legături între paginile noi (43 în text, 47 în „Servicii conexe”), un link spre prima pagină pe fiecare, 11 trimiteri din 9 pagini vechi, caseta cu 10 destinații, niciun link către sine.
4. În browser la 1440 și 390 px: meniu, tastatură, footer, butoane de contact, întrebări, fără derulare orizontală, verificare de accesibilitate, plus o pagină engleză pentru regresii.
5. Navigare de la „Servicii” la pagina principală, la subpagini, înapoi și la o pagină veche, fără resturi din pagina precedentă.
6. Reconfirmarea celor 14 pagini de drept penal internațional (fără keywords, perechi RO/EN intacte).
7. Sursele externe: cele care resping accesul automat sunt raportate ca neverificate, nu ca valide.

## Publicare

Modificările se salvează pentru fluxul Netlify existent, care pornește publicarea abia după încheierea mesajului. De aceea verificarea pe avocatpenalbucuresti.ro se face separat: raportul final desparte rezultatele locale de starea reală pe domeniu, iar confirmarea live pentru fiecare adresă se face la un mesaj ulterior („verifică live”). Schema.org Validator, Google Rich Results Test și indexarea în Google se raportează separat, dacă nu pot fi rulate.

## De știut

- Notele salvate se actualizează: „Drept penal internațional” stă acum în primul grup pe pagina „Servicii”, iar în meniu vine după noua categorie.
- Textele noi nu se rescriu: orice diferență față de legislație observată la verificare se semnalează punctual, pentru decizia avocatului.

## Detalii tehnice

- Sursa: documentul copiat verbatim în `content/aparare-instanta/sursa.md`; script nou `scripts/build-aparare-instanta.mjs` (refolosește `parseInline`) → `src/lib/schemas/aparare-instanta.json`; modul `src/lib/aparareInstanta.ts` cu `aiPages`, `aiPillar`, `aiSubService(path)`, `keywords: null`, `heroReviews: false`, liste „Servicii conexe” citite din document.
- Pagini: `src/pages/services/aparare-instanta-penala.tsx` (după modelul pilonului DPI) și 9 fișiere scurte cu `SubServicePage`; eventuale câmpuri opționale noi în `SubServicePage` (etichetă contact fără e-mail, „Servicii conexe” pe pilon).
- Legături: `src/routes.tsx`, `scripts/routes.mjs`, `scripts/lastmod.json`, `RO_ONLY` în `validate-seo.mjs`, `rows` și `pages` în `schema-servicii.ts`, `services.ts`, `serviceGroups.ts` (titlu grup, casetă nouă, mutare DPI, `RO_INDEX_CARD_PATHS`), grilă 2 coloane pentru primul grup în `src/pages/servicii/index.tsx`, `relatedServices.ts`, `Sitemap.tsx` + `schema-pagini-informative.ts`.
- Paragrafe vechi: `urmarire-penala.tsx`, `reprezentarea-victimelor-in-procese-penale.tsx`, `src/lib/subServices/ro.ts` (percheziție, audiere, alcool la volan, arest preventiv), `content/drept-penal-international/sursa.md` (mandat european, extrădare; regenerare), `cazuri-reprezentative.json` + graful său.
- Teste: `aparareInstanta.test.tsx`; actualizări în `services.test.ts`, `serviceIndexOrder.test.ts`, `internationalKeywords.test.tsx`, testele DPI și cazuri.
- `AGENTS.md` (sursa unică a textelor), memoria și `roadmap.md` actualizate; fără modificări în fișierele EN.

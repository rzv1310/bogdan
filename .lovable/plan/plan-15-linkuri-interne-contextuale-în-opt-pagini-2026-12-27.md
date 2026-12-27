# Plan: 15 linkuri interne contextuale în opt pagini

Adaug exact cele 15 fraze din document, cu textele de link și destinațiile indicate. Restul conținutului, titlurile, metadatele, breadcrumbs, datele structurate, adresele și versiunile în engleză rămân neschimbate.

## Ce am verificat acum în site

- Toate cele 15 locuri indicate există, o singură dată fiecare, în paginile respective.
- Între cele șapte pagini de drept penal internațional sunt astăzi 42 de legături (fiecare pagină trimite către celelalte șase).
- „Control judiciar” și „Reprezentarea victimelor” nu au încă niciun link către aceste pagini.
- Pe paginile de drept penal internațional, „Servicii conexe” ascunde automat paginile deja linkate în text. Fără o ajustare, noile linkuri ar scoate din „Servicii conexe” patru pagini: „Extrădare” și „INTERPOL” de pe „Mandat european de arestare”, „Mandat european de arestare” de pe „Recunoașterea hotărârilor”, „Extrădare” de pe „Transfer”, „Extrădare” și „INTERPOL” de pe „Cetățeni străini”.

## Linkurile noi

| Nr. | Pagina | Unde | Text link | Destinație |
|---|---|---|---|---|
| 1 | Mandat european de arestare | paragraf nou imediat sub titlul „În ce situație te afli acum?” | procedura de extrădare | `/servicii/extradare` |
| 2 | Mandat european de arestare | după „…documentele utile pentru termen.” | notificare roșie INTERPOL | `/servicii/interpol` |
| 3 | Mandat european de arestare | după lista din „Ce analizez înainte de ședința de judecată” | arestarea preventivă | `/servicii/arest-preventiv` |
| 4 | Recunoașterea hotărârilor | după „…procedura de transfer al persoanei condamnate.” | mandat european de arestare | `/servicii/mandat-european-arestare` |
| 5 | Transfer | după „…efectele deciziei asupra procedurii.” | procedura de extrădare | `/servicii/extradare` |
| 6 | Cetățeni străini | după „…unde te afli acum.” | asistență juridică în procedura de extrădare | `/servicii/extradare` |
| 7 | Cetățeni străini | după „…discuția despre predare.” | notificare roșie INTERPOL | `/servicii/interpol` |
| 8 | Control judiciar | după „…se aplică și aici.” | asistență penală pentru cetățeni străini | `/servicii/avocat-cetateni-straini` |
| 9 | Reprezentarea victimelor | paragraf nou sub lista din „Ce cazuri preiau” | cetățenii străini victime ale unor infracțiuni în România | `/servicii/avocat-cetateni-straini` |
| 10 | Extrădare | după „…ce a consemnat instanța.” | avocat penal din București | `/` |
| 11 | Mandat european de arestare | ultima frază din „Cât timp ai pentru contestație în România?” se înlocuiește cu textul nou | avocat specializat în drept penal | `/` |
| 12 | INTERPOL | după „…actele sensibile.” | avocat penalist | `/` |
| 13 | Recunoașterea hotărârilor | în „Ce documente verific”, vezi mai jos | avocat de drept penal | `/` |
| 14 | Transfer | după „…în baza cărui mandat.” | avocat Bogdan Lamatic | `/` |
| 15 | Cetățeni străini | după „Nu este nevoie să trimiți fotografia pașaportului în primul mesaj.” | avocat penalist în București | `/` |

Total pe pagină: Extrădare 1, Mandat european de arestare 4, INTERPOL 1, Recunoașterea hotărârilor 2, Transfer 2, Cetățeni străini 3, Control judiciar 1, Reprezentarea victimelor 1.

Linkurile folosesc stilul actual al linkurilor din text, se deschid în aceeași filă, nu au nofollow, sponsored, ugc sau parametri de urmărire și nu sunt îngroșate. Vor fi prezente în pagina generată la compilare, înainte de rularea scripturilor.

## Decizii de implementare

- **Linkul 13.** Sub lista de documente există deja un paragraf („Dacă ai doar un extras de cazier…”) și butonul WhatsApp. Pun fraza nouă după acel paragraf și înaintea butonului, deci tot după listă și înaintea titlului următor.
- **Linkurile 8, 12, 14, 15.** Secțiunile se termină cu un buton sau o casetă de apel. Fraza nouă stă imediat după paragraful indicat, înaintea butonului.
- **„Servicii conexe”.** Pe cele șapte pagini lista rămâne exact cea de azi, chiar dacă o pagină apare acum și în text. Asta respectă cerința din document de a păstra toate linkurile existente.
- **Textele aprobate.** Cele șapte pagini își iau textul din documentul aprobat anterior. Adaug frazele noi în acel text-sursă și actualizez nota din memoria proiectului: paginile conțin acum documentul inițial plus aceste completări.

## Abateri de la regulile tale salvate pentru linkuri

Urmez documentul, dar ține cont că el se abate în două locuri de regulile stabilite mai devreme:

- „procedura de extrădare” apare pe două pagini către aceeași destinație (linkurile 1 și 5), la fel „notificare roșie INTERPOL” (linkurile 2 și 7). Regula salvată cere texte diferite.
- Linkurile 6 și 9 au 6, respectiv 8 cuvinte; regula salvată cere 2 - 5.

Dacă vrei să păstrez regulile vechi, respinge planul și spune-mi ce variante de text preferi.

## Verificări după implementare

- Compilare completă cu toate verificările automate și testele existente.
- În paginile compilate: cele 15 linkuri, textele exacte, paragraful și secțiunea corecte, fără paragrafe duplicate, fără linkuri imbricate, fără linkuri către propria pagină.
- Linkurile contextuale de dinainte și cele 42 de legături dintre cele șapte pagini, comparate înainte și după; „Servicii conexe” identic.
- Titlu, descriere, H1, canonical, hreflang și datele structurate, comparate înainte și după pe cele opt pagini; `/servicii` și lista de adrese din `sitemap.xml` neschimbate.
- Chromium la 390 px și 1440 px: fiecare link vizibil, navigare în aceeași filă, axe-core fără probleme noi.
- Destinațiile: verific local că toate există ca pagini reale.

## Publicare

Modificările pleacă spre Netlify după încheierea mesajului meu, ca până acum. Raportul final va avea cele opt pagini, numărul de linkuri noi pe fiecare și rezultatele, cu o coloană separată pentru ce a fost verificat pe `avocatpenalbucuresti.ro`. Răspunsul 200 fără redirecționare și prezența linkurilor pe domeniu le pot confirma abia la mesajul tău următor, după publicare.

## Detalii tehnice

- `content/drept-penal-international/sursa.md`: frazele 1-7 și 10-15, cu sintaxa de link existentă; apoi `node scripts/build-drept-penal-international.mjs`. Dacă generatorul nu acceptă un paragraf între H2 și primul H3 (linkul 1) sau linkul `/`, îl extind minim.
- `src/lib/subServices/ro.ts`: paragraf nou cu segmente în secțiunea `deplasare` a paginii „Control judiciar”.
- `src/pages/services/reprezentarea-victimelor-in-procese-penale.tsx`: `<p>` cu `Link` după `<ol>`.
- `src/lib/relatedServices.ts` + `SubServicePage`: liste explicite pentru cele șase subpagini (valorile afișate azi), fără excluderea automată pe aceste pagini.
- Test nou: cele 15 linkuri (pagină, text, destinație) și lista „Servicii conexe” a celor șapte pagini.
- Memoria `features/drept-penal-international.md` și `seo/anchor-text-rules.md`: notez completările și excepțiile cerute.

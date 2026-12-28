# Eliminarea tagului keywords doar din cele 14 pagini

## Obiectiv

Elimin complet `<meta name="keywords">` din cele șapte pagini RO și cele șapte perechi EN enumerate în cerere. Nu îl înlocuiesc și nu las un tag cu `content` gol. Nu schimb conținutul, aspectul sau celelalte metadate.

## Situația verificată

- `index.html` conține tagul implicit al site-ului.
- `useSEO` înlocuiește keywords numai când primește o valoare; absența unei valori nu elimină tagul existent.
- Prerandarea păstrează tagul implicit și îl înlocuiește numai pentru paginile care declară keywords.
- Cele două pagini pilon și șablonul comun al subpaginilor folosesc mecanismul existent `useSEO`.

## Implementare

1. Salvez înainte de modificare o referință a HTML-ului prerandat și a metadatelor tuturor rutelor publice.
2. Introduc o opțiune explicită de eliminare a keywords în mecanismul existent de metadate și o activez numai pentru cele 14 pagini. Cele două pagini pilon o declară direct, iar cele 12 subpagini o primesc din datele lor comune. Nu modific textele sursă aprobate.
3. În prerandare, elimin tagul implicit numai când pagina declară eliminarea. Toate celelalte pagini păstrează regulile actuale.
4. În browser, elimin toate tagurile keywords când este activă opțiunea. La ieșirea spre o pagină neafectată, restabilesc comportamentul anterior: valoarea proprie a paginii, dacă există, sau starea implicită/moștenită care ar fi existat fără această eliminare. Acopăr și intrarea directă pe o pagină din cele 14, nu doar navigarea din altă pagină.

## Verificări

- Compilare completă, validatorul SEO existent și testele proiectului.
- Pentru fiecare dintre cele 14 adrese, zero taguri keywords în HTML-ul prerandat și în browser după încărcare directă.
- Navigare dinamică între paginile vizate, schimbarea limbii RO/EN în ambele sensuri și istoricul înapoi/înainte: tagul rămâne absent pe paginile vizate.
- Navigare din pagini cu keywords spre paginile vizate și înapoi, inclusiv spre o pagină fără keywords proprii: tagul paginilor neafectate este păstrat/restabilit corect.
- Comparație înainte/după pentru toate celelalte rute: metadate identice, inclusiv keywords.
- Comparație pentru cele 14 pagini: singura diferență în metadate este dispariția keywords; title, description, canonical, hreflang, Open Graph și JSON-LD rămân identice. Headingurile, linkurile și conținutul rămân neschimbate.

## Detalii tehnice

- Folosesc o stare explicită distinctă de keywords nedefinite, de exemplu `keywords: null`, în `useSEO`, colectarea head pentru SSR și prerandare.
- Actualizez tipurile necesare și transmit această stare prin șablonul comun fără să schimb valoarea implicită pentru alte servicii.
- Adaug teste pentru eliminare și revenirea la pagini neafectate, plus o verificare a tuturor celor 14 pagini generate.
- Nu schimb `index.html` pentru a elimina global tagul și nu adaug dependențe.

## Publicare Netlify

Salvez modificările prin fluxul Git existent pentru producția Netlify, fără publicare alternativă pe Lovable. Verific separat HTML-ul primit de la `https://avocatpenalbucuresti.ro` pentru fiecare dintre cele 14 adrese după apariția noii versiuni.

Codul salvat este transmis către depozitul proiectului după încheierea turei. Dacă versiunea Netlify nu este încă disponibilă pentru verificare, raportez separat verificările locale și confirmarea live rămasă deschisă; nu declar publicarea confirmată doar pe baza unei verificări locale sau a unui răspuns HTTP 200.

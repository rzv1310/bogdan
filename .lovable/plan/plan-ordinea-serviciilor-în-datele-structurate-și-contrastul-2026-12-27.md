# Plan: ordinea serviciilor în datele structurate și contrastul butoanelor WhatsApp

Două corecturi, exact cum sunt descrise în document. Nu se schimbă texte, titluri, adrese, linkuri, ordinea vizibilă a serviciilor sau aspectul general.

## Ce am verificat acum în site

- Pagina `/servicii` afișează 66 de linkuri către servicii, fără dubluri, iar lista pentru motoarele de căutare conține aceleași 66 de servicii.
- Ordinea diferă în 26 de poziții. De exemplu, „Extrădare” apare al 30-lea în pagină, dar al 12-lea în listă; „Drept penal internațional” apare al 36-lea în pagină, dar al 11-lea în listă. Valorile coincid cu tabelul din document.
- Butonul verde WhatsApp folosit în aproape toate paginile are culoarea `#1DA851` cu text alb.
- Alte patru butoane WhatsApp cu text alb folosesc un verde și mai deschis (`#25D366`), deci au un contrast și mai slab: butonul „WhatsApp” din bara de jos pe mobil (RO și EN), butoanele „Scrie-mi pe WhatsApp” din „Cazuri reprezentative” și butonul WhatsApp din cele două calculatoare de despăgubiri (RO și EN).

## 1. Ordinea serviciilor în `/servicii`

- Lista pentru motoarele de căutare va fi generată din aceeași structură care desenează casetele și linkurile din pagină, deci ordinea va fi mereu cea vizibilă.
- Pozițiile se numerotează automat, de la 1 la numărul real de servicii; nicio poziție nu se scrie de mână.
- Numărul total și toate celelalte proprietăți (identificator, tip, nume, adresă, furnizor) rămân neschimbate.
- Ordinea vizibilă a casetelor și datele structurate ale celorlalte pagini nu se modifică.

Protecție pentru viitor, la fiecare compilare:

- lista adreselor vizibile din pagina compilată trebuie să fie identică, inclusiv ca ordine, cu lista din datele structurate;
- fără dubluri, fără adrese lipsă sau în plus;
- poziții consecutive, începând de la 1;
- numărul total corect.

Verificarea nu depinde de valoarea 66, deci funcționează și după adăugarea unor servicii noi. Dacă ceva nu corespunde, compilarea se oprește.

## 2. Contrastul butoanelor WhatsApp

Culori noi, definite într-un singur loc și folosite de toate butoanele:

| Proprietate | Valoare nouă |
|---|---|
| Fundal și bordură | `#147A3E` |
| Fundal și bordură la trecerea cu mouse-ul | `#106633` |
| Text și iconiță | alb, în toate stările |

Unde se aplică, pe paginile RO și EN:

- butonul verde comun din paginile de servicii, articole, „Despre mine” și contact;
- butonul „WhatsApp” din bara de jos pe mobil;
- butoanele „Scrie-mi pe WhatsApp” din „Cazuri reprezentative”;
- butonul WhatsApp din cele două calculatoare de despăgubiri.

Ultimele trei nu au exact culoarea din tabel, dar au text alb pe un verde și mai deschis; fără ele, cerința „minimum 4,5:1 în toate stările” nu ar fi îndeplinită.

Ce rămâne neschimbat:

- dimensiunile, fontul, spațierea, poziția, colțurile, iconițele și animațiile;
- numărul de telefon, adresele WhatsApp, mesajele precompletate și măsurătorile de trafic;
- indicatorul vizibil de focus la navigarea cu tastatura; nu se folosește transparență pe întregul buton;
- butonul rotund plutitor cu iconița WhatsApp (nu are text) și iconița verde din varianta cu fundal alb;
- butonul WhatsApp din articolul despre plângerea penală, care are deja un verde închis ce trece testul (4,69:1);
- butonul verde „Acceptă toate” din fereastra de cookie-uri și orice alt element verde care nu este buton WhatsApp.

## 3. Verificări după implementare

- Compilare completă și toate testele existente.
- Chromium cu axe-core la 390 px și 1440 px pe: `/`, `/en`, `/servicii`, cele 7 pagini de drept penal internațional, `/servicii/arest-preventiv`, `/blog/plangere-penala`, `/blog/plangere-prealabila`, `/contact` și o pagină de serviciu în engleză.
- Confirmări: aceeași ordine în pagină și în datele structurate, fără diferențe, dubluri sau poziții lipsă; un singur bloc de date structurate în `/servicii`; nicio semnalare de contrast pe butoanele WhatsApp; contrast de cel puțin 4,5:1 în stările normală, hover, focus și activă; aceleași destinații ale butoanelor; comparație vizuală pe desktop și mobil.

## 4. Publicare și limite

- Modificările pleacă spre Netlify după ce se încheie mesajul meu, ca până acum. De aceea verificarea pe `avocatpenalbucuresti.ro` o fac la mesajul tău următor, iar rezultatele le primești într-un tabel cu două coloane separate: verificat local și verificat LIVE.
- Schema.org Validator nu poate fi rulat din mediul meu de lucru. Verific local că datele structurate sunt valide și complete, iar după publicare îți dau adresa de introdus în validator.

## Detalii tehnice

- `src/lib/serviceGroups.ts`: mut aici lista paginilor principale din `src/pages/servicii/index.tsx` și export grupurile filtrate plus lista ordonată a adreselor (linkurile din fiecare casetă, apoi linkul casetei), folosite atât de pagină, cât și de schema.
- `src/lib/schema-servicii.ts`: `ItemList` se construiește din lista ordonată; `rows` rămâne sursa numelor, `numberOfItems` devine lungimea listei.
- `scripts/validate-seo.mjs`: pe `/servicii`, extrage linkurile `/servicii/*` din `<main>` în ordinea din HTML și le compară cu `itemListElement` (ordine, dubluri, lipsă/în plus, `position` consecutiv, `numberOfItems`).
- Test vitest nou pentru aceleași reguli, la nivel de date.
- Culori: două valori noi în `tailwind.config.ts` (`whatsapp` și `whatsapp-hover`), folosite în `WhatsAppDocsCta.tsx`, `MobileConversionBar.tsx`, `CazuriReprezentative.tsx`, `CalculatorDespagubiri.tsx` și `en/compensation-calculator.tsx`.
- Regulă scurtă în `AGENTS.md` despre sursa unică a ordinii și a culorilor.

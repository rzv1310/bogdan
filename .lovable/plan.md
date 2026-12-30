# Property crimes: cele zece pagini în engleză

## Ce vei avea

- Zece pagini noi în engleză, publice și indexabile, fiecare legată în ambele sensuri de perechea ei românească.
- Două calculatoare pentru limitele de pedeapsă, un chestionar „theft or aggravated theft” și zece documente descărcabile.
- Textele exact ca în document, cu o singură corectură, explicată mai jos.

| Pagina | Adresa în engleză | Perechea românească |
|---|---|---|
| Property crimes (principala) | `/en/services/property-crimes` | Infracțiuni contra patrimoniului |
| Theft and aggravated theft | `/en/services/theft` | Furt |
| Taking a vehicle without consent | `/en/services/unauthorized-use-of-a-vehicle` | Furt în scop de folosință |
| Robbery and aggravated robbery | `/en/services/robbery` | Tâlhărie |
| Criminal breach of trust | `/en/services/breach-of-trust` | Abuz de încredere |
| Receiving stolen goods | `/en/services/receiving-stolen-goods` | Tăinuire |
| Criminal damage to property | `/en/services/criminal-damage` | Distrugere |
| Unlawful occupation of land | `/en/services/disturbance-of-possession` | Tulburare de posesie |
| Keeping found property | `/en/services/keeping-found-property` | Însușirea bunului găsit |
| Fraudulent management of assets | `/en/services/fraudulent-management` | Gestiune frauduloasă |

## Ce am verificat deja

- Arhiva este completă: documentul, modulul de calcul cu testele lui (trec) și cele zece fișiere, cu sumele de control identice cu manifestul.
- Fiecare PDF are trei pagini, cu semnătura pe ultima. Textul din Word și cel din PDF coincid.
- Documentul conține toate cele 90 de legături între pagini, 10 linkuri către prima pagină și 30 de întrebări frecvente.
- Toate secțiunile din paginile vechi în care intră cele 15 linkuri există.
- Paginile românești din etapa anterioară au ajuns pe domeniul principal: harta XML are 209 adrese, iar „Furt” afișează pagina corectă.
- Pedepsele, termenele și regulile principale din text corespund formei în vigoare a Codului penal și a Codului de procedură penală.

## Singura corectură față de document

Linkul către Codul penal din document duce iar la forma inițială din 2009, fără art. 256¹ și alte modificări folosite în text. Pun pe toate cele zece pagini adresa formei în vigoare, corectura pe care ai aprobat-o la paginile românești. Textul linkului și articolele citate rămân la fel.

## Paginile

- Structura paginilor EN existente: introducere, buton de telefon, profilul „Member of the Bucharest Bar since 2007”, secțiuni, întrebări în acordeon, contact, surse și „Related services”.
- Pe pagina principală, situațiile sunt grupate în casete, ca în română.
- Sub profil apar doar scurtăturile care au o țintă pe pagină: „Check the sentencing range”, „Theft or aggravated theft?” și „Download a complaint form”. Ele duc la titlul potrivit, fără să pornească un calcul sau o descărcare.
- Contactul are telefon, WhatsApp fără mesaj precompletat și butonul „Contact”.

## Calculatoarele și chestionarul

- Calculatorul de pe „Theft” acoperă art. 228 și 229. Cel de pe pagina despre vehicule aplică reducerea de o treime din art. 230 alin. (1).
- Niciun răspuns nu este ales dinainte. „No”, „Not sure” sau o omisiune oprește calculul și ascunde cifrele.
- Chestionarul apare numai pe „Theft”. Poate trimite la patru pagini, nu stabilește vinovăția și nu completează calculatorul.
- „Start over” golește doar instrumentul respectiv. Orice modificare șterge rezultatul vechi, iar schimbarea paginii sau a limbii golește tot.
- Răspunsurile nu se salvează, nu se trimit și nu ajung în adresă sau statistici.

## Documentele

- Cele zece fișiere se publică neschimbate, la `/documente/plangeri/en/`, cu numele lor.
- Apar ca butoane „Download Word” și „Download PDF” pe cinci pagini. Nu se indexează și nu intră în harta site-ului.
- Documentele românești nu se modifică.

## Caseta, meniul și linkurile

- Caseta „Property crimes” intră în „Other criminal cases”, între „Violent Crime Defense Lawyer” și „Professional negligence and malpractice”. Are aspectul casetei românești, cu titlu legat, descriere și nouă linkuri.
- În meniul englezesc și în footer apare numai „Property crimes”, după „Violent Crime Defense Lawyer”. Rămâne evidențiată în meniu pe toate cele zece pagini.
- Se adaugă 14 paragrafe cu 15 linkuri în 11 pagini englezești existente, în secțiunile indicate.
- Totaluri așteptate: 96 în `/en/services`, 218 în `/harta-site`, 115 în `/en/sitemap`, 219 în harta XML. `/servicii` rămâne la 96.

## Ce nu se schimbă

Textele, calculatorul, ghidul și documentele românești rămân intacte. Pe cele zece pagini românești se adaugă doar legăturile de limbă. Domeniul și fluxul de publicare rămân aceleași.

## De semnalat lui Bogdan

- Pagina românească „Furt” are paragraful despre Decizia ÎCCJ nr. 36/2024 (spațiul comercial ca sediu profesional). Documentul englezesc nu îl conține și nu îl adaug.
- Singurul text public scris de mine este mesajul pentru browserele fără JavaScript: „Enable JavaScript to use this tool.”
- PDF-urile au „python-docx” la autor, în proprietățile fișierului. Le las așa, fiindcă ai cerut fișierele originale.

## Verificări și publicare

**Local, înainte de predare**

- Compararea textelor cu documentul și compararea site-ului vechi cu cel nou.
- Toate testele și compilarea completă.
- Pagini, meniuri, tabel, contact fără trimitere, instrumente și descărcări la 390 și 1440 px, plus accesibilitate și tastatură.
- Cele 20 de comutări de limbă, linkurile și totalurile hărților.
- Fișierele Word deschise și PDF-urile numărate la trei pagini.

**Pe domeniul principal**

Publicarea pornește după ce termin și salvez, prin același flux Netlify. De aceea verificarea live se face într-un mesaj separat: scrie-mi „verifică live” după ce apare versiunea nouă. Îți raportez atunci, pe fiecare pagină, adresa, răspunsul, titlul, legăturile de limbă, datele structurate, harta și linkurile, plus descărcările și instrumentele.

Schema.org Validator și Google Rich Results Test le încerc atunci; dacă sunt blocate, spun explicit. Nu voi declara paginile indexate în Google doar pentru că se deschid.

## Detalii tehnice

- **Conținut:** `content/property-crimes/source.md` (copie cu adresa Codului penal corectată) → `scripts/build-property-crimes.mjs` → `src/lib/schemas/property-crimes.json` și `property-crimes-index.json`. Se refolosește parserul comun (`tables`, `widgets`, `richIntro`), cu test de identitate față de sursă.
- **Pagini:** `src/lib/propertyCrimes.tsx` după modelul `sentenceEnforcement.tsx`; pagina principală și nouă pagini `SubServicePage` în `src/pages/en/services`. `FormDownloads` primește link românesc opțional, fiindcă documentul nu cere „Romanian version”.
- **Instrumente:** `property.mjs` se păstrează neschimbat, cu tipuri `.d.mts` și sumă de control în test. Partea vizuală `Instrument` din `InstrumenteFurt.tsx` devine comună, cu etichetele ca parametri. Textul românesc rezultat rămâne identic. ID-uri: `calculator`, `theft-guide`, `complaint-form`.
- **Înregistrări:** `routes.tsx`, `scripts/routes.mjs`, `langPairs.mjs`, `lastmod.json`, `services.ts` (`servicesEn`, `CATEGORY_PAGES`), `serviceGroups.ts`, `relatedServices.ts`, `schema-en.ts`, `schema-pagini-informative.ts`, `en/sitemap.tsx`. Cele zece rute românești ies din `RO_ONLY` și primesc `altPath`/`alternates`, cu `x-default` românesc.
- **Caseta:** `/en/services` preia logica `fullRow` și titlul legat din `/servicii`. `ItemList` pune linkul titlului înaintea copiilor doar pentru această casetă.
- **Linkuri vechi:** `src/lib/subServices/en.ts` și paginile `criminal-investigation`, `offenses-against-persons`, `money-laundering-and-asset-concealment` și `victim-representation-in-criminal-cases`.
- **Fișiere:** zece blocuri în `netlify.toml` pentru `Content-Type` și `Content-Disposition`. `X-Robots-Tag: noindex` vine din regula existentă `/documente/plangeri/*`, fără dublare.
- **Teste:** cele opt intervale, toate blocările, toate rezultatele chestionarului, resetarea, cele 15 linkuri, cele 90 de perechi și sumele fișierelor.
- La final: `roadmap.md`, o regulă în `AGENTS.md` și commit.

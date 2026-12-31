# Criminal law consultations and legal assistance - 10 pagini în engleză

## Ce vei avea

Cele zece pagini din arhivă, cu textele exact cum sunt redactate, fiecare legată de perechea ei în română:

| Pagină în engleză | Pereche în română |
|---|---|
| `/en/services/criminal-law-consultation` (principală) | `/servicii/consultanta-juridica-penala` |
| `/en/services/second-opinion-criminal-case` | `/servicii/a-doua-opinie-dosar-penal` |
| `/en/services/witness-lawyer` | `/servicii/avocat-martor` |
| `/en/services/juvenile-criminal-lawyer` | `/servicii/avocat-minori` |
| `/en/services/change-criminal-lawyer` | `/servicii/schimbare-avocat` |
| `/en/services/criminal-case-file-access` | `/servicii/studiu-dosar-penal` |
| `/en/services/criminal-complaint` | `/servicii/redactare-plangere-penala` |
| `/en/services/evidence-requests-and-submissions` | `/servicii/cereri-memorii-penale` |
| `/en/services/online-criminal-law-consultation` | `/servicii/consultanta-penala-online` |
| `/en/services/corporate-criminal-defense` | `/servicii/asistenta-penala-companii` |

Designul este cel de la „Property crimes”: introducere, buton de apel, profilul lui Bogdan, secțiuni, trei întrebări frecvente care se deschid la apăsare, contact, surse și „Related services”. Pagina principală nu repetă lista la final.

## Verificat până acum

- Documentul este complet: 10 pagini, 30 de întrebări, 90 de legături între pagini, 10 către `/en` și 15 linkuri pentru pagini mai vechi. Toate cele 15 secțiuni-țintă există pe site-ul publicat.
- Cele 11 fișiere corespund sumelor de control. Fiecare PDF are două pagini A4: ghidul în engleză și formularul în română.
- Am comparat principalele afirmații juridice cu legea în vigoare și Statutul profesiei. Nu am găsit nepotriviri.
- Pe avocatpenalbucuresti.ro, două dintre paginile românești de consultanță verificate acum afișează conținutul corect, sitemap.xml are 229 de adrese, iar un document românesc încercat se descarcă. Adresa engleză nouă încercată afișează încă prima pagină.

## Instrumente

- **„Second opinion checklist”** și **„Interview preparation checklist”**: câte cinci întrebări, cu Yes, No și Not sure. Cele trei răspunsuri „No” fără mesaj propriu rămân așa.
- **Generatorul cererii de acces la dosar**: interfață în engleză, export în engleză („DRAFT FOR REVIEW”, implicit) sau în română, în Word și prin tipărire/PDF. Ce scrie vizitatorul nu se traduce.

Folosesc fișierele primite fără nicio modificare. Rulează izolat: răspunsurile nu se trimit, nu se salvează și nu se măsoară.

Scurtături sub profil: „Start the checklist” pe paginile 2 și 3, „Prepare a request” și „Download forms” pe pagina 6, „View request forms” pe pagina 8.

## Documente

Cele opt fișiere Word și PDF se publică neschimbate la `/documente/consultanta/en/`, ca descărcări directe, neindexate și în afara hărților. Cele românești rămân neatinse.

## Legături în site

- **/en/services:** caseta în „Criminal defense and representation”, imediat după „Sentence enforcement and rehabilitation”, cu titlul legat și nouă linkuri.
- **Meniu pe calculator și telefon, footer:** doar „Criminal law consultations and legal assistance”, după „Property crimes”. Rămâne evidențiată pe toate cele zece pagini.
- **15 paragrafe cu link** pe paginile englezești indicate, la finalul secțiunilor cerute.
- **Limbă:** comutare directă între perechi, în ambele sensuri, și hreflang reciproc.
- **Totaluri așteptate:** 106 în `/en/services`, 238 în `/harta-site`, 125 în `/en/sitemap`, 239 în sitemap.xml. `/servicii` rămâne la 106.

## Două adaptări față de document

1. **Linkul către Codul penal**, pe paginile despre minori și companii, duce în document la forma din 2009. Îl îndrept către forma în vigoare, aceeași folosită deja pe paginile românești și la „Property crimes”.
2. **Linia lungă** din cinci pagini, de exemplu „478–488”, devine cratimă, conform regulii site-ului.

Restul textelor rămâne identic.

## Ce nu se schimbă

Textele, instrumentele și documentele românești, celelalte pagini în afara linkurilor cerute, domeniul și modul de publicare. Paginile românești pereche primesc doar legătura de limbă.

## Verificări și raportare

**Local**
- Texte comparate cu documentul, afișare fără JavaScript, adrese canonice, date structurate, toate linkurile și cele 20 de schimbări de limbă.
- Câte 243 de combinații pentru fiecare chestionar și 168 pentru generator, la 390 și 1440 px, cu răspunsuri omise, resetare, texte la lungimea maximă, diacritice și caractere speciale.
- Exporturile Word și PDF în engleză și română, deschise și verificate pe A4.
- Lipsa cererilor de rețea și a stocării, cele opt descărcări, meniurile, footerul, tastatura și accesibilitatea. Tabelul și butoanele și la 320 px.
- Toate testele, compilarea completă și comparația cu versiunea anterioară.

**Pe avocatpenalbucuresti.ro, după publicare:** aceleași puncte, adresă cu adresă, plus antetele fișierelor. Încerc Schema.org Validator și Google Rich Results Test. Verific în aceeași rundă și paginile românești de consultanță.

Publicarea Netlify pornește după ce salvez modificările la finalul lucrului și nu o pot declanșa direct. Raportul separă local, live și neverificat. Dacă versiunea nouă nu este încă publicată, spun clar, iar mesajul tău „verifică live” pornește verificarea finală. Indexarea este decizia Google și nu o pot confirma doar pentru că paginile sunt publice.

## Detalii tehnice

- Sursă: `content/consultations/source.md` + `SHA256SUMS.txt` -> `scripts/build-consultations.mjs`, care refolosește `parsePage` și `indexOf` din `build-sentence-enforcement.mjs` (extins opțional pentru `{{OPINION}}`, `{{INTERVIEW}}`, `{{ACCESS}}`, liste numerotate și mai multe descărcări pe pagină) -> `consultations.json` și `consultations-index.json`. Ieșirile categoriilor existente trebuie să rămână identice.
- `src/lib/consultations.tsx`, pagina principală și nouă pagini pe `SubServicePage`; constante comune din `sentenceEnforcement.tsx`.
- HTML-urile primite merg neschimbate în `src/instrumente/consultations`, importate cu `?raw`. Ele conțin deja stilul și mesajul de înălțime, deci `InstrumentFrame` primește o opțiune care nu le mai adaugă și textul noscript „Enable JavaScript to use this tool.”; varianta RO rămâne identică. Se păstrează `sandbox="allow-forms allow-scripts allow-downloads allow-modals"`, fără `allow-same-origin`, și CSP-ul strict.
- Id-uri pe H2: `checklist`, `prepare-request`, `forms`, cu `scroll-margin-top` și focus la activare. Descărcări cu `download` și etichetă accesibilă care numește cererea; opt blocuri în `netlify.toml` (MIME, `attachment`, `noindex`).
- Înregistrări: `routes.tsx`, `scripts/routes.mjs`, `langPairs.mjs`, `lastmod.json`, `sitemap.xml`, `schema-en.ts`, `schema-pagini-informative.ts`, `en/sitemap.tsx`, `services.ts`, `serviceGroups.ts`, `relatedServices.ts`, `/en/services`. Cele zece rute RO ies din `RO_ONLY` și primesc `altPath`/`alternates`. `MAX_PRERENDER_PAGES` rămâne peste numărul de rute.
- Cele 15 paragrafe se adaugă în sursele lor; pentru paginile generate (`content/criminal-trials-appeals`) se editează sursa și se regenerează.
- Teste noi: identitatea textelor, legături, perechi, sume de control, logica instrumentelor, caseta și totalurile. Se actualizează `AGENTS.md` și `roadmap.md`.

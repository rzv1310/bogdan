# Sentence enforcement and rehabilitation - cele 10 pagini în engleză

## Ce am verificat înainte de plan

- Arhiva este completă: documentul, 14 fișiere Word și PDF, cele două module și testul lor, care trece.
- Structura documentului se potrivește cu cerințele: 10 pagini, câte trei întrebări, 42 de linkuri în text plus 48 conexe, 10 linkuri către /en, nicio linie lungă.
- Toate cele 10 secțiuni pentru inserții există în cele 8 pagini englezești vechi.
- Versiunea românească, cu textele din audit, este live. Ancora modelului există pe toate cele 7 pagini românești la care trimit linkurile „Romanian version”.
- Numerele de pornire de pe domeniul principal sunt cele din document: 76 de servicii în engleză, 188 în Harta site, 95 în /en/sitemap, 189 în sitemap.xml.
- Trimiterile la articole din „Legal sources” ajung la articolele indicate. Fișierele PDF se afișează corect, fără texte tăiate.
- Adresele englezești noi răspund deja cu 200, dar afișează prima pagină. De aceea, live, verific titlul și conținutul, nu doar codul de răspuns.

## Ce se va vedea pe site

### Paginile
- Pilonul `/en/services/criminal-sentence-enforcement` și cele 9 subpagini, cu textele exact din document și designul paginilor Criminal trials and appeals.
- Sus: introducerea, „Call now - +40 745 506 443”, „I handle your case personally”, blocul cu fotografia și „Member of the Bucharest Bar since 2007”, doar pe aceste 10 pagini.
- Întrebările frecvente în acordeon. Apoi secțiunea de contact cu titlul propriu fiecărei pagini, fraza despre primul apel și trei butoane: telefon, WhatsApp, „Contact” către /en/contact. La final, sursele și „Related services”.
- Pe pilon, situațiile stau în casete bej, ca în română.
- Pe paginile cu calculator, „Calculate” și „Download the form”, iar la reabilitare și „Prepare a draft”, mută ecranul și focusul la secțiunea potrivită.

### Navigarea
- A cincea casetă din „Criminal defense and representation”, pe toată lățimea, ca în română.
- În meniul și footerul englezesc intră doar pilonul, după „International criminal law”.
- Selectorul de limbă leagă direct cele 10 perechi, în ambele sensuri.
- Cele 10 paragrafe cu linkuri se adaugă în cele 8 pagini vechi, fără alte modificări de text acolo.
- Totaluri așteptate: 86 de servicii, 198 în Harta site, 105 în /en/sitemap, 199 în sitemap.xml. Se calculează din paginile reale.

### Cele patru calculatoare
- Aceleași formule și același comportament ca în română, cu întrebările și etichetele englezești din document.
- Niciun răspuns preselectat. „Not sure”, un răspuns incompatibil sau o dată incertă oprește calculul și arată mesajul din document, fără cifre rămase.
- Orice modificare șterge rezultatul. Sub fiecare instrument apare avertismentul din document.
- La reabilitare adaug două verificări care există deja în română: amânarea aplicării pedepsei nu se tratează ca suspendare, iar la liberarea condiționată se confirmă data la care pedeapsa este considerată executată.

### Generatorul de pe pagina de reabilitare
- Patru pași, încărcat numai la click, complet izolat: nu trimite, nu salvează și nu pune date în adresă. La închidere, resetare sau schimbarea limbii, datele dispar.
- „DRAFT FOR REVIEW” apare în previzualizare, Word, PDF și în numele fișierului ori de câte ori termenul nu este depășit sau lipsesc date.
- Previzualizarea, Word și PDF folosesc același text. Ce scrie utilizatorul nu se corectează și nu primește punct.
- Preiau din română și protecțiile care lipsesc din modulul atașat: datele viitoare prezentate ca fapte petrecute sunt respinse, inclusiv când lipsește data cererii, iar întrebările fără răspuns apar în lista de lipsuri.

### Cele 14 documente
- Fișierele din arhivă se publică neschimbate, octet cu octet, la `/forms/sentence-enforcement/`, cu „Download Word”, „Download PDF” și „Romanian version”.
- Se descarcă direct, cu numele real, și nu intră în Google sau în sitemap.

## Decizii și observații

- **Formatul datei.** Modulul generatorului scrie 13/03/2029, iar regulile interfeței cer 13 March 2029. Folosesc 13 March 2029 peste tot în calculatoare și generator. Formularele furnizate păstrează „DD/MM/YYYY”, scris explicit.
- **Texte care nu apar în document.** Mesajele de eroare și câteva întrebări de control, mai ales la combinarea pedepselor, sunt cerute, dar nu sunt redactate. Le scriu scurt, în același ton, și le livrez într-un document Word separat, pentru verificarea lui Bogdan.
- **„Articles 162” și „Articles 583”** apar la plural pentru un singur articol. Le păstrez exact și le semnalez.
- **Proprietățile fișierelor Word** au autorul „python-docx”. Nu îl schimb, fiindcă documentul cere fișierele neschimbate. Dacă vrei alt autor, trebuie trimise din nou.

## Ce nu se modifică

Textele, calculatoarele, formularul și cele 14 modele românești, celelalte pagini englezești în afara celor 10 inserții, domeniul, DNS-ul și fluxul de publicare. Pe paginile românești se schimbă doar legătura către perechea engleză.

## Verificări înainte de publicare

1. Testul din arhivă, testele proiectului, tipurile și construirea completă a site-ului.
2. Textul celor 10 pagini comparat cu documentul, fără marcaje sau instrucțiuni vizibile.
3. Comparație a tuturor paginilor înainte și după, ca să confirm că restul site-ului nu s-a schimbat.
4. În browser, la 390 și 1440 px: cele 10 pagini, cele 20 de comutări de limbă, meniul cu tastatura, prin atingere și la zoom, footerul, caseta și accesibilitatea.
5. Toate valorile de calcul din document, inclusiv 29 februarie, amenda, pragurile de luni și resetarea, comparate cu rezultatele din română.
6. Generatorul: cererea din 1 ianuarie 2026, apoi 12, 13 și 14 martie 2029, perioade greșite, câmpuri lipsă, texte lungi, diacritice, export offline, rețea și stocare.
7. Cele 14 descărcări prin click și atingere, comparate cu fișierele furnizate și deschise în ambele formate. Retestez și cele 14 românești.
8. Un singur set de date structurate pe pagină, linkurile și cele trei hărți ale site-ului.

## Publicare și verificări în producție

Paginile sunt setate de la început ca publice și indexabile. Publicarea pe avocatpenalbucuresti.ro pornește automat după mesajul meu final, prin același flux ca la Criminal trials and appeals, deci nu pot confirma producția în același mesaj. După ce scrii „verifică live”:

- repet pe domeniul principal verificările pentru pagini, limbi, calculatoare, generator și cele 28 de descărcări;
- încerc Schema.org Validator și Google Rich Results Test. Anterior au fost blocate de CAPTCHA;
- raportez separat rezultatele locale, cele din producție și ce nu am putut verifica. Indexarea efectivă depinde de Google și nu o voi prezenta drept confirmată.

## Detalii tehnice

- `content/sentence-enforcement/source.md` păstrează documentul verbatim. `scripts/build-sentence-enforcement.mjs` generează JSON-ul complet și un index ușor pentru meniuri, schemă și servicii conexe. Un test vitest semnalează orice diferență.
- `src/lib/sentenceEnforcement.tsx` alimentează `SubServicePage`, pagina pilon și cele 9 pagini scurte. `SubServicePage` primește opțional butonul „Contact”, id și focus pe H2 și eticheta engleză a navigării interne; valorile implicite rămân cele actuale.
- Inserțiile se fac în `content/criminal-trials-appeals/source.md` și `content/international-criminal-law/source.md`, apoi se regenerează JSON-urile.
- Calculatoarele folosesc în continuare `src/lib/executare/calc.ts`. `CalculatorShell` primește un dicționar de texte, cu româna implicită. Întrebările englezești au propriul set, iar aplicabilitatea se calculează numai intern.
- Generatorul: `src/generator-rehabilitation`, cu logica din `generator.mjs`, construit de `scripts/build-generator.mjs` în `public/tools/judicial-rehabilitation.html`, cu CSP și hash propriu, sandbox `allow-scripts allow-downloads` și fără `allow-same-origin`.
- `netlify.toml`: antete noindex pentru `/tools/*` și câte un bloc pentru fiecare dintre cele 14 fișiere.
- Înregistrări: `routes.tsx`, `scripts/routes.mjs`, `langPairs.mjs`, `lastmod.json`, `schema-en.ts`, `schema-pagini-informative.ts`, `serviceGroups.ts`, `relatedServices.ts`, `services.ts`, ambele hărți HTML și `validate-seo.mjs`. Pe cele 10 pagini românești se adaugă hreflang către perechea engleză.
- La final actualizez `AGENTS.md`, memoria proiectului și `roadmap.md`.

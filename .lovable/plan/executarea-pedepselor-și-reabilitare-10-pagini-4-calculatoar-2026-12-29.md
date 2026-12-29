# Executarea pedepselor și reabilitare: 10 pagini, 4 calculatoare, un formular online, 14 documente

## Rezultatul

Zece pagini noi în română, publice și indexabile, după modelul „Apărare în instanță și căi de atac”, cu textele exact din document:

| Pagina | Adresa | Instrumente |
|---|---|---|
| Executarea pedepselor și reabilitare (principală) | /servicii/executarea-pedepselor | - |
| Liberare condiționată | /servicii/liberare-conditionata | calculator, model |
| Reabilitare și ștergere cazier judiciar | /servicii/reabilitare-cazier-judiciar | calculator, model, formular online |
| Contestație la executare penală | /servicii/contestatie-executare-penala | model |
| Contopirea pedepselor | /servicii/contopirea-pedepselor | calculator, model |
| Amânarea executării pedepsei | /servicii/amanarea-executarii-pedepsei | model |
| Întreruperea executării pedepsei | /servicii/intreruperea-executarii-pedepsei | model |
| Suspendarea executării sub supraveghere | /servicii/suspendarea-executarii-pedepsei | - |
| Prescripția executării pedepsei | /servicii/prescriptia-executarii-pedepsei | calculator, model |
| Revocarea suspendării | /servicii/revocarea-suspendarii | - |

Niciuna dintre adrese nu este folosită în proiect. Domeniul răspunde deja la ele cu pagina generică, de aceea verificarea live va urmări titlul și textul propriu, nu doar codul 200. Versiunea engleză nu se modifică.

## Paginile

- H1, cele două paragrafe introductive, un singur buton de apel, „Mă ocup personal de dosar”, profilul cu legătură la /despre-mine, fără recenzii.
- Întrebările frecvente sunt deschise (3 pe pagină, 30 în total), ca la paginile românești de apărare.
- Contact H2 cu nota despre prima discuție și două butoane. Apoi „Temeiuri legale și surse” cu nota și „Servicii conexe” doar pe subpagini.
- Pe pagina principală, cele 5 situații din „Ce ai nevoie să rezolvi?” apar în casete, pe fundal bej. A cincea ocupă tot rândul.
- Pe cele 4 pagini cu calculator, sub profil: linia „Calculează”, „Descarcă modelul” și, doar la reabilitare, „Completează online”.

## Calculatoarele

- Formulele sunt cele din document, rulate local în browser. Am rulat deja testele din document și trec.
- Înainte de rezultat, vizitatorul răspunde la fiecare condiție cu „Da”, „Nu” sau „Nu știu”, fără răspuns preselectat. Un răspuns lipsă, incert sau incompatibil oprește calculul, explică motivul și actul relevant și oferă „Discută cu avocatul”, către contactul din pagină.
- Orice modificare șterge rezultatul anterior. Fără verdicte, fără mesaje verzi, fără date în adresă sau statistici. Avertismentul rămâne vizibil permanent.
- Fără JavaScript rămân explicațiile, exemplele și documentele, plus mesajul din document.

## Documentele și formularul

- 7 modele, fiecare în Word și PDF, la `/modele/executare/{nume}.docx` și `.pdf`: A4, margini de 2 cm, diacritice, text selectabil, spații de completare, data și semnătura. Se descarcă direct, nu se indexează și nu apar în sitemap.
- Formularul de reabilitare are 4 pași, previzualizare, export Word și PDF, proiect incomplet marcat vizibil și ștergerea datelor. Este izolat ca formularul de plângeri: nu trimite și nu salvează nimic, funcționează și după pierderea conexiunii și se golește la închidere, resetare sau revenire. Nu cere CNP.
- Bifa „Voi completa datele personale de mână” pornește nebifată.

## Navigare și linkuri

- În `/servicii`, a cincea casetă din primul grup, pe toată lățimea pe desktop, cu lista pe două coloane; o coloană pe mobil.
- În meniul și footerul românesc, o singură intrare între „Drept penal internațional” și „Criminalitate economică”.
- 9 paragrafe cu 10 linkuri în 8 pagini vechi, cu textul exact.
- Numărătoarea confirmă documentul: 90 de linkuri între pagini, 42 în text și 48 în „Servicii conexe”.
- După publicare: 189 de adrese în sitemap.xml, 188 în Harta site, 86 de servicii în lista din `/servicii`. Totalurile engleze rămân neschimbate.

## De știut înainte de aprobare

1. **Textele scurte din instrumente.** Documentul descrie condițiile, dar nu dă formularea exactă a tuturor întrebărilor, etichetelor și mesajelor de oprire. Le scriu scurt, strict după cerințe, și ți le predau separat pentru verificarea lui Bogdan.
2. **Art. 161 Cod penal.** Textul paginii despre omor corespunde formei consolidate de pe Portalul Legislativ. Linkul JURIDICE.ro din document afișează însă o formă mai veche, fără omor. Și art. 91 apare acolo fără completările din 2023-2024. Păstrez linkurile cerute și le semnalez pentru decizia avocatului.
3. **Trei poziții de paragrafe.**
   - La „Apărare în instanță”, secțiunea se termină cu o listă, deci paragraful intră după ea.
   - La „Transfer”, intră înaintea butonului WhatsApp de la finalul secțiunii.
   - La „Acord de recunoaștere”, ultimul paragraf este sub „Prejudiciul și bunurile tale”, deci textul nou apare imediat după el.
4. **Hotărâri vechi.** Formula nu acceptă date anterioare lui 1 februarie 2014 la calculele de reabilitare și prescripție. Pentru ele se afișează trimiterea la verificare individuală.
5. **Butonul EN.** Pe paginile fără traducere rămâne comportamentul actual, către homepage-ul englez. Nu se declară nicio pereche EN.

## Publicare

Toate cele 10 pagini, instrumentele și documentele intră într-o singură versiune. Codul pleacă spre Netlify după ce se încheie mesajul de implementare, deci confirmarea pe domeniul principal se face într-un mesaj următor. Până atunci raportez „local: da, live: neconfirmat”.

## Verificări

- Testele de calcul din document, plus teste pentru fiecare cauză de oprire, răspuns lipsă, resetare, modificare după calcul, dată invalidă și an bisect.
- Text integral comparat cu documentul, 90 + 10 + 10 linkuri numărate cu BeautifulSoup, metadate, canonical, date structurate, breadcrumbs, ordine în `/servicii`, sitemap-uri.
- Chromium la 1440 și 390 px: meniu, tastatură, footer, contact, FAQ, calculatoare, navigare înainte și înapoi, axe-core.
- Cele 14 descărcări pe desktop și mobil: integritate, fonturi, diacritice, aspect vizual.
- Formularul cu texte lungi și caractere speciale, inclusiv offline, cu zero cereri de rețea și zero date salvate.
- Regresii pe paginile EN și pe cele 10 perechi RO/EN anterioare.
- Articolele citate comparate cu forma actuală din Portalul Legislativ. Diferențele se raportează, nu se corectează în text.
- Schema.org Validator, Google Rich Results Test și verificările live apar separat, ca neexecutate dacă nu pot fi rulate. Nu declar indexarea în Google.

## Detalii tehnice

- **Sursă:** `content/executare-pedepse/sursa.md` (copie identică), `scripts/build-executare-pedepse.mjs` generează JSON-ul pentru pagini, casetă și modele. Build-ul respinge marcaje interne rămase. Test de drift.
- **Pagini:** modul `src/lib/executarePedepse.ts`, pagina pilon și 9 fișiere cu `SubServicePage`. Extinderi opționale: ancore sub profil, id pe secțiuni, blocuri `calculator`, `model`, `generator`. Paginile existente nu își schimbă randarea. `keywords: null`.
- **Calcule:** `src/lib/executare/calc.ts` tipizat, plus un modul separat pentru filtrele de aplicabilitate, care calculează intern `simplu`. Componente în `src/components/executare`, cu stilul din `TermenCalculator`.
- **Documente:** script de prebuild cu `docx`, `pdf-lib` și Noto Sans, ieșire în `public/modele/executare`. `netlify.toml` primește `X-Robots-Tag` și `Content-Disposition` cu numele fiecărui fișier.
- **Formular:** `src/generator-reabilitare` și `public/instrumente/generator-reabilitare.html`, cu același CSP și iframe `sandbox`. `build-generator.mjs` și exportul devin comune, iar formularul de plângeri își păstrează comportamentul. `postMessage` transmite doar înălțime, stare și ancore permise.
- **Înregistrări:** `routes.tsx`, `routes.mjs`, `lastmod.json` (paginile noi și cele modificate), `RO_ONLY`, `schema-servicii.ts`, `relatedServices.ts`, `serviceGroups.ts`, `services.ts`, `Sitemap.tsx`. Grila din `/servicii` primește varianta pentru caseta lată.
- **Pagini vechi:** paragrafele se adaugă în `content/aparare-instanta/sursa.md` și `content/drept-penal-international/sursa.md`, apoi se regenerează.
- **Final:** actualizez regulile proiectului, memoria și lista de lucru, apoi fac commit.

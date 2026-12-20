# Calculator termen plângere prealabilă - weekenduri, sărbători legale și punți

Modificarea privește numai secțiunea calculatorului din `/blog/plangere-prealabila`. Restul articolului, adresa, titlul și descrierea paginii, linkurile interne și celelalte pagini rămân neschimbate.

## Ce se schimbă pe pagină

1. Titlul secțiunii devine „Calculator termen plângere prealabilă”, cu aceeași ancoră `#calculator`. Cuprinsul se actualizează singur.
2. Introducerea de sub titlu este înlocuită cu textul dat („Introdu data la care ai aflat despre săvârșirea faptei…”).
3. Calculatorul păstrează câmpul de dată, bifa „Sunt adult, acționez în nume propriu…”, interdicția datelor viitoare, mesajul „punctul de plecare trebuie verificat individual” și butonul „Resetează”.
4. Rezultatul apare într-un bloc în stilul actual (bej, contur discret) cu:
   - data la care ai aflat despre faptă;
   - data împlinirii celor 3 luni calendaristice;
   - zilele nelucrătoare găsite, fiecare cu eticheta ei: „Sâmbătă”, „Duminică”, „Sărbătoare legală - denumire”, „Zi de punte pentru personalul bugetar” (o zi care este și weekend, și sărbătoare primește ambele etichete, dar se numără o singură dată);
   - motivul fiecărei mutări;
   - ultima zi estimată pentru depunere, cu font mare și îngroșat;
   - numărul de zile calendaristice rămase.
5. Dacă termenul estimat cade pe o zi de punte, apare blocul galben deschis cu textul exact „Atenție! Termenul estimat coincide cu o zi liberă acordată personalului bugetar…”, cu data posibilei prelungiri. Data aceasta nu este prezentată ca termen cert.
6. Indicatorul de urgență, calculat față de termenul principal: verde (peste 30 de zile), galben (15-30), portocaliu (8-14), roșu (1-7, o zi, astăzi, depășit), cu textele date și acord singular/plural. Culorile sunt alese pentru contrast AA.
7. Sub calculator, mereu vizibil și prezent în pagina inițială: disclaimerul integral, cu pictogramă informativă, text de 14 px, fundal discret.
8. Sub disclaimer: „Temei legal: art. 269 și art. 296 din Codul de procedură penală, art. 139 din Codul muncii.”, cu linkuri către textele oficiale (cu `nofollow`, ca restul linkurilor externe), și „Calendarul zilelor nelucrătoare a fost actualizat ultima dată la 20 decembrie 2026.” - dată fixă, schimbată doar manual.

## Două puncte pe care le decid astfel, dacă nu spui altfel

- Paragraful de după calculator începe acum cu „Calculatorul îți indică data la care se împlinesc cele 3 luni, înainte de eventualele ajustări pentru zilele nelucrătoare. Verifică zilele nelucrătoare…”. După modificare ar fi fals. Elimin aceste două propoziții și păstrez doar ultima: „Pentru fapte repetate, obligații de întreținere, reprezentare legală sau date incerte, termenul trebuie analizat individual.” Blocul „Nu ești sigur de la ce dată se calculează termenul…” rămâne neschimbat, după disclaimer.
- Calendarul acoperă 2026-2030, cum ai cerut. Pentru o dată al cărei rezultat cade în alt an (de exemplu aflare în august 2025), calculatorul arată doar data celor 3 luni calendaristice și un avertisment că anul nu este acoperit de calendarul verificat, fără „ultima zi estimată”.

## Cum se calculează

1. 3 luni calendaristice de la data introdusă; dacă luna nu are ziua respectivă, ultima zi a lunii (inclusiv 29 februarie în anii bisecți).
2. Dacă rezultatul este sâmbătă, duminică sau sărbătoare legală, se trece la prima zi lucrătoare următoare, zi cu zi, inclusiv peste trecerea dintre ani.
3. Dacă ziua astfel obținută este o punte, ea rămâne termenul principal, iar prima zi lucrătoare de după ea se afișează separat, ca posibilă prelungire.
4. Zilele libere din interiorul celor 3 luni nu se adaugă. Nu se folosesc 90 de zile. „Astăzi” este ziua din București.

Sărbători legale: 1, 2, 6, 7 și 24 ianuarie, 1 mai, 1 iunie, 15 august, 30 noiembrie, 1, 25 și 26 decembrie, plus Vinerea Mare, Paștele (2 zile) și Rusaliile (2 zile) după calendarul ortodox.

Punți 2027: 8 ianuarie, 31 mai, 29 noiembrie. Am citit comunicatul Guvernului din 18 decembrie 2026 de la adresa trimisă: confirmă cele 3 zile ca zile libere pentru salariații din instituțiile și autoritățile publice și precizează că hotărârea nu se aplică magistraților și personalului instanțelor implicat în procese cu termen în acele zile, nici participanților la ele. De aceea punțile rămân doar semnalate, cu statutul „aplicabilitate asupra termenelor procedurale nevalidată”.

## Confidențialitate

Calculul rămâne integral în browser: fără servicii externe, fără trimiterea sau păstrarea datei introduse, fără măsurare a ei.

## Verificare

Teste automate, cu „astăzi” simulat pentru datele viitoare (interdicția datelor viitoare din pagină rămâne):

| Data introdusă | Termen principal așteptat | Posibilă prelungire |
|---|---|---|
| 25.09.2026 | 28.12.2026 | - |
| 06.10.2026 | 08.01.2027 | 11.01.2027 |
| 08.10.2026 | 08.01.2027 | 11.01.2027 |
| 31.01.2027 | 04.05.2027 | - |
| 29.08.2027 | 29.11.2027 | 02.12.2027 |
| calendar, 31.05.2027 | prima zi lucrătoare ulterioară: 02.06.2027 | |

Plus: an bisect, weekend, sărbători consecutive, schimbarea anului, an neacoperit, toate pragurile indicatorului de urgență și singular/plural. Apoi verificare în browser la 360, 390, 768 și 1440 px, toate testele existente și compilarea completă. La final primești tabelul cu rezultatul așteptat și cel obținut.

## Publicare

După salvare, modificarea ajunge în depozitul de cod, de unde Netlify publică singur pe avocatpenalbucuresti.ro. Nu pot porni sau urmări eu publicarea Netlify în aceeași tură; după ce apare pe domeniu, scrie-mi „verifică live” și repet scenariile direct acolo.

## Detalii tehnice

- Modul nou, fără interfață, `src/lib/termene/`: `sarbatori.ts` (sărbători fixe, Paște ortodox calculat și comparat în teste cu tabelul verificat 2026-2030, `ANI_ACOPERITI`), `punti.ts` (listă separată: dată, denumire, tip, sursă oficială, statut; se adaugă ani noi fără a atinge algoritmul), `termen.ts` (`termenPeLuni(data, luni)` → reper calendaristic, zile sărite cu etichete, termen principal, prelungire posibilă, acoperire), `urgenta.ts` (prag + mesaj). Refolosibil pentru alte calculatoare de termene.
- `src/lib/plangeri/termen.ts`: `reper`, `aziBucuresti`, `dataRo` rămân (validare, dată viitoare, caz simplu); testele existente rămân valabile.
- `TermenCalculator.tsx`: bloc de rezultat nou, indicator, bloc punte, `aria-live="polite"`. Disclaimerul și temeiul legal sunt randate static, deci intră în HTML-ul prerandat.
- `content/plangeri/plangere-prealabila.md`: titlu, introducere, paragraful de după calculator; apoi `node scripts/build-plangeri.mjs` (regenerarea `plangeri.json` și `plangeri-meta.json`, din care vine și JSON-LD).
- `content/plangeri/termen.mjs` din pachetul inițial nu se modifică.
- Teste: `src/lib/termene/*.test.ts`, completări în `PlangeriArticle.test.tsx` (titlu, disclaimer în HTML inițial, linkuri legale cu `nofollow`).
- Memoria articolelor este deja actualizată cu noua regulă a calculatorului; `roadmap.md` primește sarcina de verificare live.

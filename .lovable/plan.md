# Infracțiuni contra patrimoniului: 10 pagini, 2 instrumente, 10 descărcări

## Ce se va vedea

**Zece pagini noi în română**, cu textele exact ca în document, în afara celor două corecturi de mai jos: categoria „Infracțiuni contra patrimoniului” și cele nouă pagini (furt, furt în scop de folosință, tâlhărie, abuz de încredere, tăinuire, distrugere, tulburare de posesie, însușirea bunului găsit, gestiune frauduloasă).

- Structura celor din „Executarea pedepselor și reabilitare”: introducere, butonul de apel, profil, secțiuni, întrebări deschise, contact, temeiuri legale, servicii conexe.
- Pe pagina principală, situațiile apar grupate în casete, ca la „Apărare în instanță”.
- Pe pagina despre furt, tabelul pedepselor derulează în propriul spațiu pe telefon.
- Profilul este cel de la „Executarea pedepselor” („Avocat în Baroul București din 2007”), fiindcă documentul cere să nu apară cifre.
- După textul de contact apar o singură dată fraza despre prima discuție gratuită și cele două butoane, telefon și WhatsApp, fără mesaj precompletat.

**Două instrumente**, cu formulele și textele din arhivă:

- Calculatorul limitelor de pedeapsă, pe „Furt” (art. 228-229) și pe „Furt în scop de folosință” (art. 230).
- Ghidul „Furt simplu sau calificat?”, numai pe „Furt”.
- Niciun răspuns nu este bifat dinainte. „Nu”, „Nu știu” sau lipsa unui răspuns la condițiile calculatorului oprește calculul. Orice schimbare șterge rezultatul, iar „Reia” golește tot.
- Răspunsurile nu se salvează și nu se trimit nicăieri.

**Zece descărcări**: cele patru fișiere noi din arhivă, publicate neschimbate, și cele șase existente pentru furt, abuz de încredere și distrugere, care nu se modifică.

**Caseta din „Servicii”**: în „Alte cauze penale”, între „Infracțiuni contra persoanei” și „Malpraxis medical”. Are titlul cu link și cele nouă linkuri, fără descriere, pentru că documentul nu conține una. Pe ecran lat ocupă tot rândul, cu linkurile pe două coloane; pe telefon, pe una.

**Meniu și footer**: doar pagina principală a categoriei, după „Infracțiuni contra persoanei”. În meniu, categoria este evidențiată pe toate cele zece pagini.

**Paginile existente**: 12 fraze cu 15 linkuri, în 9 pagini, exact în locurile indicate. Restul textului rămâne la fel.

**Engleza rămâne neschimbată.** Paginile noi nu au pereche, așa că butonul EN duce la prima pagină în engleză, ca acum la celelalte pagini fără traducere.

## Ce am verificat deja

- Documentul din arhivă este identic cu cel trimis separat, iar testul inclus trece.
- Textele conțin toate cele 90 de legături cerute între pagini și câte un link către prima pagină.
- Cele patru fișiere se deschid, au câte trei pagini, fără pagini goale sau text tăiat.
- Limitele de pedeapsă și regulile principale corespund Codului penal în forma din 26 decembrie 2026.

## Două corecturi față de document

1. **Linkul către Codul penal**, pe toate cele zece pagini noi, duce la forma în vigoare din 26 decembrie 2026, nu la cea inițială din 2009: `https://legislatie.just.ro/Public/DetaliiDocument/317405`. Textul linkului și articolele enumerate rămân la fel. Adresa este a formei de la acea dată; la o nouă modificare a Codului va trebui actualizată.
2. **La „Furt din magazin la prima abatere”**, după paragraful despre Decizia nr. 6/2020, se adaugă:

   > Dacă se susține că ai intrat fără drept într-un magazin sau ai rămas acolo după închidere, verific și acuzația de furt prin violare de sediu profesional, prevăzută de art. 229 alin. (2) lit. b). Prin Decizia nr. 36/2024, Înalta Curte a stabilit că spațiul comercial care constituie punct de lucru al unei persoane juridice este sediu profesional, dacă în cadrul lui se desfășoară o viață privată societară.

   La „Temeiuri legale și surse”, pe pagina „Furt”, se adaugă: [Înalta Curte de Casație și Justiție, Decizia nr. 36/2024 privind noțiunea de sediu profesional](https://legislatie.just.ro/Public/DetaliiDocument/286647).

Paragraful este formularea mea, pe baza deciziei publicate, și trebuie confirmat de Bogdan. Restul textelor rămân exact ca în document.

## Verificări și publicare

**Local:** teste, compilare completă, paginile fără JavaScript, comparația textului cu documentul, 90 de legături între pagini, 15 linkuri editoriale, opt intervale, toate blocările, ghidul, zece descărcări, telefon și desktop, tastatură, accesibilitate, datele structurate. Compar și site-ul înainte și după, ca să confirm că paginile în engleză și celelalte pagini rămân la fel.

**Pe domeniul principal:** modificările intră în fluxul Netlify folosit la categoria anterioară, după încheierea implementării. Nu pot porni sau urmări publicarea din conexiunile disponibile, deci verificarea live se face separat, când apare versiunea nouă. Acum adresele noi răspund deja cu 200, dar afișează prima pagină, așa că voi verifica titlul și conținutul, nu doar răspunsul.

Raportul final separă rezultatele locale de cele live și numește orice verificare neefectuată. Validatorul Schema.org și Google Rich Results Test au fost blocate anterior de CAPTCHA; le încerc din nou după publicare.

## Detalii tehnice

- `content/patrimoniu/sursa.md` (copia documentului, cu cele două corecturi) + `scripts/build-patrimoniu.mjs`, care generează textele complete și un index ușor pentru meniuri și schema. Parserul comun primește tabele, `{{CALC}}` / `{{GHID}}` și formatul de configurare al documentului.
- `patrimoniu.mjs` și testul se păstrează neschimbate în proiect; interfața le importă printr-un strat cu tipuri. Test de identitate cu arhiva.
- Instrumentele reutilizează stilul și câmpurile din `CalculatorShell`, cu `fieldset`/`legend`, `aria-live="polite"` și textul permanent cerut. Fără H2 suplimentar.
- `ServiceCard` primește descriere și CTA opționale și titlu cu link; celelalte casete nu se schimbă.
- Linkurile „Vezi modelul pentru completare online” deschid `#model-furt`, `#model-abuz-incredere`, `#model-distrugere`; verific saltul după încărcare. Formularul nu pornește singur.
- Frazele din cele două articole se pun în `content/plangeri/*.md`, apoi se regenerează; izolarea formularului și numărul de modele rămân la fel.
- Înregistrări: rute, prerandare, `schema-servicii.ts`, `relatedServices.ts`, `serviceGroups.ts`, meniu, Harta site, sitemap, `lastmod` doar pentru paginile modificate. Totaluri așteptate, calculate din date: `/servicii` 96, `/harta-site` 208, `sitemap.xml` 209; `/en/services` și `/en/sitemap` neschimbate.
- În ItemList, linkul din titlul casetei noi vine înaintea celor nouă.
- Fără hreflang pe cele zece pagini; perechile existente nu se ating.
- `netlify.toml`: tip de fișier, `noindex` și descărcare directă pentru cele zece fișiere. Verific și că descărcările din articolul inițial și din formular funcționează în continuare.

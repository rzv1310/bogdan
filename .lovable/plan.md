# Selectorul de limbă RO/EN: contrast și nume accesibil

## Ce am constatat
- Selectorul există o singură dată în cod, în antetul comun al site-ului, cu două afișări: una pentru desktop și una pentru mobil. Ambele sunt butoane, nu linkuri.
- Limba activă folosește acum text gri pe fundal gri deschis; aceasta este combinația cu contrast insuficient.
- Numele accesibile actuale sunt „Schimbă limba în română” și „Schimbă limba în engleză”, aceleași pe paginile românești și englezești, și nu încep cu textul vizibil RO/EN.

## Ce schimb
1. **Limba activă** (RO pe paginile românești, EN pe cele englezești): fundal `#F5E6D3`, text `#3D2B1F`, grosime 600.
2. **Limba inactivă**: fundalul actual, textul în culoarea principală închisă a site-ului, grosime 400.
3. **La trecerea cu mouse-ul**: tranziție de 150 ms; limba inactivă primește un fundal gri foarte deschis, cea activă rămâne bej, cu o nuanță puțin mai închisă, astfel încât diferența dintre ele se păstrează.
4. **Nume accesibile**:
   - pe paginile românești: „RO - Limba română” și „EN - Limba engleză”;
   - pe paginile englezești: „RO - Romanian” și „EN - English”.
5. Fiind butoane, păstrez `aria-pressed="true"` pe limba activă și `aria-pressed="false"` pe cea inactivă. Nu adaug `aria-current`.
6. Dimensiunile, poziția, spațierea, fontul, colțurile rotunjite, indicatorul de focus și navigarea cu tastatura rămân cele actuale.

## O abatere de la textul cerinței
Numele accesibile din cerință conțin linia lungă „–”. Regula site-ului o interzice peste tot, iar compilarea eșuează dacă o găsește în cod. Folosesc cratima normală, la fel ca în restul site-ului. Cerința axe este îndeplinită oricum, pentru că numele începe cu textul vizibil.

## Ce rămâne neschimbat
Schimbarea limbii, adresele și corespondența paginilor RO/EN, hreflang, canonical, JSON-LD, sitemap.xml, restul antetului și al meniului, conținutul paginilor și celelalte componente.

## Verificare
- axe-core în Chromium prin Playwright, la 1440 px și 390 px, pe: `/`, `/en`, o pagină de servicii RO și perechea ei EN, `/blog/plangere-penala`, `/blog/plangere-prealabila`, `/contact`.
- Confirm că selectorul nu mai produce `color-contrast` și `label-content-name-mismatch`.
- Măsor contrastul în stările activ, inactiv, hover și focus, cu antetul în poziția inițială și după derulare. Antetul este semitransparent, deci verific și cazul în care sub el trece conținut închis la culoare.
- Verific vizual fundalul bej pe limba activă și că apăsarea pe RO/EN duce la pagina pereche.
- Testele existente și compilarea completă.

## Publicare
Site-ul avocatpenalbucuresti.ro se actualizează prin Netlify din codul salvat; de aici nu pot porni publicarea și nu pot confirma domeniul în aceeași sesiune. După ce modificarea apare pe domeniu, rulez aceleași verificări axe direct acolo.

## În afara acestui plan
Măsurarea evenimentelor pentru articolele despre plângeri, discutată anterior, nu este implementată încă și rămâne de reluat separat.

## Detalii tehnice
- Fișier: `src/components/layout/Header.tsx`, cele 4 butoane (2 desktop, 2 mobil). Extrag clasele și etichetele într-o singură definiție locală, ca desktopul și mobilul să nu poată diverge.
- Clase pentru activ: `bg-[#F5E6D3] text-[#3D2B1F] font-semibold hover:bg-[#EEDCC4] hover:text-[#3D2B1F]`; inactiv: `font-normal text-foreground hover:bg-muted hover:text-foreground`; ambele cu `transition-colors duration-150`. Fără `opacity` pe element.
- Contrast calculat: `#3D2B1F` pe `#F5E6D3` și pe `#EEDCC4` depășește 10:1.
- Etichetele depind de `lang` din contextul existent; nu ating `translations.ts`, `routeMap.ts` sau `langPairs.mjs`.
- Test mic pentru numele accesibile și `aria-pressed` în ambele limbi.

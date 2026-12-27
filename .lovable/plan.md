# Plan: „Drept penal internațional” în meniul principal

## Stare confirmată

- `src/lib/services.ts` conține lista românească `services`, folosită de meniul desktop și mobil. „Măsuri preventive” este urmată acum direct de „Criminalitate economică”.
- Lista engleză `servicesEn` este separată și nu trebuie modificată.
- `src/components/layout/Header.tsx` folosește aceeași listă pentru ambele variante românești. Desktopul are linkuri reale, dar elementele de servicii din meniul mobil folosesc navigare programatică, nu un element `a` cu `href`.
- `src/components/layout/Footer.tsx` adaugă separat „Drept penal internațional” la sfârșitul listei românești. După includerea în lista comună, această adăugare ar produce o dublură.
- Prerandarea folosește `renderToString`. În HTML-ul static actual, linkul internațional apare în footer, dar lista dropdownului desktop închis nu este randată.
- Pagina 404 folosește aceeași listă `services`, deci va prelua automat noua intrare. Nu voi crea o listă paralelă și nu voi modifica alte texte ale paginii.

## Modificări

1. **Lista comună de servicii**
   - Adaug în `services` din `src/lib/services.ts`:
     - text: `Drept penal internațional`
     - URL: `/servicii/drept-penal-international`
   - Poziția va fi imediat după `Măsuri preventive` și înainte de `Criminalitate economică`.
   - `servicesEn` rămâne neschimbată. Cele șase subpagini nu sunt adăugate în listă.

2. **Meniul desktop**
   - Păstrez `NavigationMenu`, `NavigationMenuContent`, `NavigationMenuLink`, structura listei și clasele existente.
   - Fac conținutul dropdownului compatibil cu prerandarea prin montarea permanentă a listei existente și ascunderea ei când meniul este închis. Nu adaug o copie statică duplicată.
   - La închidere, conținutul rămâne în HTML, dar nu este vizibil și nu intră în ordinea de navigare cu tastatura. La deschidere, păstrez comportamentul actual: Enter, Escape, focus și navigare prin linkuri.
   - Adaug derulare internă doar pentru înălțimi reduse, astfel încât toate categoriile să rămână accesibile fără ca dropdownul să iasă din ecran. La înălțimi normale, aspectul rămâne același.

3. **Meniul mobil**
   - Păstrez `Drawer`, `Collapsible`, `DrawerClose`, `Button asChild`, clasele și ordinea existente.
   - Transform elementele din lista de servicii în linkuri React Router reale, randate ca `a href`, păstrând închiderea meniului și derularea sus după navigare. Elimin navigarea programatică redundantă pentru aceste elemente.
   - Noul link va apărea în aceeași poziție ca pe desktop. Meniul mobil englez rămâne neschimbat.

4. **Footer**
   - În `src/components/layout/Footer.tsx`, lista românească va folosi direct `services`.
   - Elimin adăugarea separată a paginii internaționale și comentariul aferent, astfel încât linkul să apară o singură dată, în poziția din lista comună.
   - Footerul englez rămâne bazat exclusiv pe `servicesEn`.

5. **Memorie și protecție pe viitor**
   - Actualizez memoria paginilor de drept penal internațional: pagina pilon apare acum și în meniul principal, nu doar în footer.
   - Adaug un test mic pentru poziția și unicitatea intrării în lista românească și pentru absența ei din lista engleză.

## Ce nu se modifică

- Nu modific rutele, sitemapul, schema JSON-LD, metadatele, textele paginilor sau designul vizual.
- Nu adaug cele șase subpagini în meniu.
- Nu modific ordinea relativă a celorlalte categorii.
- Nu modific meniul sau footerul în limba engleză.

## Verificări

1. Rulează testele Vitest și compilarea completă `bun run build`, inclusiv validarea SEO existentă.
2. Verifică HTML-ul prerandat:
   - linkul `/servicii/drept-penal-international` există în header chiar cu dropdownul închis;
   - are textul exact `Drept penal internațional`;
   - este imediat după `Măsuri preventive` și înainte de `Criminalitate economică`;
   - conținutul închis este ascuns accesibil, fără linkuri suplimentare duplicat;
   - footerul român conține o singură apariție;
   - meniul și footerul EN nu conțin linkul;
   - JSON-LD și metadatele rămân neschimbate.
3. Verifică în browser pe desktop:
   - deschiderea dropdownului, poziția linkului și navigarea la URL-ul corect;
   - navigarea cu Tab, activarea cu Enter și închiderea cu Escape;
   - accesul integral la listă pe o fereastră cu înălțime redusă.
4. Verifică în browser pe mobil:
   - `Meniu` → `Servicii` → `Drept penal internațional`;
   - elementul este un link real cu `href`;
   - navigarea funcționează și meniul se închide;
   - lista rămâne accesibilă pe ecran cu înălțime redusă.
5. Verifică explicit că niciuna dintre cele șase adrese de subpagini nu apare în meniul desktop sau mobil.

## Publicare și confirmare live

- Salvez și comit modificările prin fluxul Git existent, apoi folosesc fluxul actual de producție Netlify pentru domeniul `avocatpenalbucuresti.ro`.
- După deploy, verific pe domeniul principal:
  - `https://avocatpenalbucuresti.ro/` pentru dropdownul desktop, HTML-ul static și footer;
  - meniul mobil și navigarea către `https://avocatpenalbucuresti.ro/servicii/drept-penal-international`;
  - `https://avocatpenalbucuresti.ro/en` pentru confirmarea că meniul englez este neschimbat.
- Confirm publicarea numai după ce verificările live sunt trecute. Dacă deploy-ul nu este încă disponibil, raportez separat starea locală și cea live.

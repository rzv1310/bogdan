# Butoanele WhatsApp din pagina de cazuri devin verzi

## Ce se schimbă

În pagina `/cazuri-reprezentative`, îndemnurile de la finalul cazurilor 2, 5 și 8 (cele cu WhatsApp) au acum același buton auriu ca apelul și formularul. Le fac verzi, ca în restul site-ului.

- Fundal verde `#25D366`, text alb, cu o nuanță puțin mai închisă la trecerea mouse-ului - exact verdele folosit pe butonul flotant, în bara de jos de pe telefon și în calculatorul de despăgubiri.
- Iconița devine logo-ul WhatsApp, la fel ca pe celelalte pagini, în loc de bulă de conversație.
- Mărimea, lățimea pe telefon și poziția rămân neschimbate, deci butonul se aliniază cu celelalte două.
- Butoanele pentru apel și pentru formular rămân ca acum.
- Textele, numerele de telefon, linkurile și schema JSON-LD nu se ating.

## Verificare

- Capturi înainte și după, pe calculator și pe telefon.
- Culoarea fundalului celor trei butoane citită direct din pagină.
- Butoanele de apel și formular neschimbate, fără derulare orizontală pe telefon, fără erori.
- Testele existente continuă să treacă.

## Detalii tehnice

- O singură modificare, în `src/pages/CazuriReprezentative.tsx`, în componenta `CaseCtaBlock`: pentru `cta.kind === "whatsapp"` se randează un `<a>` cu clasele `bg-[#25D366] text-white hover:bg-[#25D366]/90` și cu dimensiunile butonului mic (`h-9 rounded-md px-3`, `w-full sm:w-auto`), în loc de `Button variant="premium"`.
- Iconița WhatsApp ia SVG-ul deja folosit în `src/components/services/WhatsAppDocsCta.tsx` și `src/pages/CalculatorDespagubiri.tsx`.
- `src/lib/cazuriCta.ts`, `src/lib/schemas/cazuri-reprezentative.json` și testele din `src/lib/cazuriReprezentative.test.ts` rămân neschimbate; acestea verifică tipul, ordinea și destinațiile, nu culorile.
- Verdele ales este `#25D366` (4 utilizări în proiect) și nu `#1DA851` (folosit doar în `WhatsAppDocsCta`), pentru consistență cu butonul flotant, bara mobilă și calculator.

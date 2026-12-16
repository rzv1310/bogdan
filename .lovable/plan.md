# Descărcarea estimării calculatorului în PDF

## Ce se schimbă

- În rândul cu „Resetează” și „Calculează” apare butonul „Descarcă estimarea (PDF)”, aliniat în dreapta pe desktop. Pe ecrane înguste poate trece pe rândul următor, ca butoanele să nu iasă din pagină.
- Butonul devine disponibil după apăsarea „Calculează” și arată starea de generare, pentru ca vizitatorul să știe că fișierul este în curs de pregătire.
- Butonul vechi din zona rezultatelor, care deschide dialogul de tipărire, este eliminat pentru a rămâne o singură acțiune clară de descărcare.
- PDF-ul se descarcă direct, fără dialogul de tipărire. Pe dispozitivele tactile care permit trimiterea fișierelor, se folosește meniul nativ cu opțiunea de salvare.

## Conținutul PDF-ului

Documentul A4, în română și cu diacritice corecte, include:

- titlul, data generării și adresa paginii calculatorului;
- intervalul estimat, valoarea de referință și detalierea daunelor materiale, veniturilor pierdute și daunelor morale;
- toate valorile introduse: tipul evenimentului, zilele ITT și de spitalizare, invaliditatea, vârsta, impactul psihologic, venitul, lunile de incapacitate, cheltuielile, cota de vinovăție și plafonul poliței;
- ipotezele și regulile utilizate: valorile de referință pentru daune morale, factorii pentru tipul evenimentului și vârstă, calculul veniturilor pierdute, ajustarea pentru culpă, plafonarea și intervalul de ±20%;
- mențiunea vizibilă că rezultatul este orientativ, neoficial și nu reprezintă consultanță juridică, împreună cu explicația existentă privind probele, încadrarea juridică și practica instanțelor.

## Implementare tehnică

- Se adaugă o componentă dedicată documentului în `src/components/pdf`, construită cu `@react-pdf/renderer`, biblioteca deja existentă.
- Se refolosesc fonturile locale Roboto pentru textul românesc. Generatorul PDF și componenta documentului se încarcă dinamic numai la cerere, fără să mărească încărcarea inițială a paginii.
- Componenta primește instantaneul valorilor și rezultatelor afișate în calculator; formula și limitele calculatorului nu se modifică.
- Se păstrează neschimbate schema JSON-LD, celelalte pagini, versiunea engleză și restul conținutului vizibil.

## Verificare

- Se completează calculatorul cu valori concrete, inclusiv culpa victimei și plafonul poliței, se calculează și se descarcă PDF-ul prin butonul nou.
- Se verifică poziția butonului pe desktop și mobil, starea de generare și absența erorilor în consolă.
- Fișierul descărcat se verifică prin extragerea textului și randarea paginilor în imagini: sume identice cu cele afișate, toate ipotezele prezente, diacritice lizibile, fără text tăiat sau suprapus.
- Se confirmă că butonul vechi a dispărut și că restul rezultatelor calculatorului funcționează ca înainte.

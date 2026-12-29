# Corectarea paginării PDF-ului cererii de reabilitare

## Obiectiv și limite

Corectarea exclusivă a PDF-ului generat dinamic pe `/en/services/criminal-record-rehabilitation`, atât standard, cât și „DRAFT FOR REVIEW”. Verificarea aceleiași probleme pe `/servicii/reabilitare-cazier-judiciar` și aplicarea corecției în română dacă problema se reproduce.

Rămân neschimbate exportul Word, cele 28 de documente statice, textele cererilor și avertismentelor, calculatoarele, formulele, validările, interfața, designul, adresele, metadatele, canonical, hreflang, JSON-LD, sitemapul, linkurile, meniul și footerul. Nu se adaugă dependențe.

## Ce am verificat

- Exportul dinamic folosește `pdf-lib`, cu fontul Noto Sans încorporat, prin `buildPdf` din `src/generator/export.ts`. Ambele generatoare apelează această funcție; același modul deservește și plângerea penală și modelele românești.
- Textul este deja împărțit pe rânduri folosind măsurătorile fontului. Paginarea se face însă în timpul desenării, cu rezervări aproximative pentru rubrici și fără redistribuirea finalului cererii.
- În engleză, data și semnătura sunt două rubrici separate. În română sunt într-un singur paragraf cu stil `signature`, dar nu există o regulă care să păstreze alături și conținut efectiv din cerere.
- Numerotarea se adaugă după desenarea paginilor.
- Scriptul de generare produce formulare autonome și recalculează hash-ul CSP din scriptul rezultat.
- Cele două adrese indicate de document pe `avocatpenalbucuresti.ro` răspund cu HTTP 200 și sunt servite de Netlify. Aceasta nu confirmă încă exportul sau versiunea care va fi publicată.

Reproducerea PDF-ului problematic și verificarea vizuală a variantei românești sunt primul pas al implementării; nu sunt încă efectuate.

## 1. Reproducere și repere de comparație

1. Generez PDF-uri reale din ambele formulare cu date exclusiv fictive: pedeapsă de 3 ani, executare integrală, finalul executării la 14 martie 2025 și cerere la 1 ianuarie 2026. Verific reperul estimat de 13 martie 2029 și marcajul de proiect.
2. Completez toate celelalte câmpuri obligatorii cu valori valide, fără a schimba regulile formularului. Examinez fiecare pagină, inclusiv finalul.
3. Păstrez repere pentru exporturile Word, documentele statice și exportul plângerii, astfel încât modificarea comună să nu schimbe aceste rezultate.

## 2. Paginare calculată înainte de desenare

Introduc o opțiune PDF dedicată cererilor de reabilitare. Comportamentul implicit al celorlalte exporturi rămâne neschimbat. Word nu primește această opțiune și nu este modificat.

Pentru cererile vizate:

- Măsor fiecare rând cu fontul, dimensiunea și lățimea efectivă, inclusiv caracterele speciale și paragrafele multiple.
- Calculez înălțimile reale ale textelor, spațiilor dintre etichetă și valoare, spațiilor dintre rubrici și spațiului pentru semnătura olografă.
- Păstrez formatul A4, fontul, dimensiunea textului și marginile existente. Delimitez zona de conținut de footer.
- Construiesc întâi un plan al paginilor, apoi desenez PDF-ul. Nu estimez înălțimea din numărul de caractere și nu impun două pagini.
- Păstrez fiecare etichetă împreună cu minimum două rânduri din valoare, sau cu întreaga valoare dacă este mai scurtă. Aplic regula și etichetelor lungi, pe mai multe rânduri.
- La împărțirea unui paragraf, păstrez minimum două rânduri pe fiecare parte. Paragrafele prea scurte se mută integral; cele foarte lungi se pot împărți natural pe mai multe pagini.
- Păstrez toate avertismentele și marcajele de proiect și includ înălțimea lor în paginare.

## 3. Data, semnătura și ultima pagină

- Grupez data, valoarea datei, eticheta semnăturii și linia de semnătură într-un bloc indivizibil, identificat structural, nu prin textul introdus de utilizator.
- Dacă blocul final nu încape, redistribui înainte de desenare ultima rubrică relevantă, de regulă Attachments / Anexe, împreună cu data și semnătura. Dacă este necesar, redistribui și rubrica precedentă, precum Evidence requested / Probe solicitate.
- Dacă ultima rubrică este foarte lungă, permit împărțirea ei cu regulile de minimum două rânduri, astfel încât pagina finală să includă conținut din acea rubrică împreună cu data și semnătura. Nu încerc să păstrez indivizibil un bloc mai înalt decât o pagină.
- Nu permit o ultimă pagină cu numai data și semnătura și nu creez pagini goale.
- Folosesc mai întâi spațierea existentă. Numai pentru o depășire mică pot reduce moderat spațiul dintre rubrici, fără reducerea marginilor, fontului, spațiului de semnătură sau eliminarea textului.
- Adaug numerotarea `1 / N` numai după paginarea definitivă.

## 4. Teste automate și PDF-uri reale

Adaug teste pentru fiecare regulă de paginare și le rulez împreună cu testele existente, cu maximum doi workers.

### Scenarii obligatorii

1. Proiectul inițial: 3 ani de închisoare, executare integrală, 14.03.2025, cerere 01.01.2026, reper 13.03.2029.
2. Cererea standard: aceleași date, cu cererea la 14.03.2029.
3. Texte lungi: minimum cinci perioade de domiciliu și cinci de muncă, explicații de minimum 2.000 de caractere în câmpurile care permit acest lucru, anexe lungi, paragrafe multiple, diacritice și caractere englezești.
4. Limite: depășire cu un rând la semnătură; data încape, semnătura nu; eticheta încape, valoarea nu; ultima rubrică foarte lungă; date personale completate de mână; informații lipsă care permit numai proiect.
5. Documente de una, două și trei pagini, plus documente mai lungi dacă datele o cer: numere corecte, fără pagini accidentale sau goale.

Verific păstrarea întregului conținut, pozițiile textului, etichetele și valorile, blocul final, lipsa suprapunerilor și numerotarea. Transform PDF-urile reale în imagini și inspectez vizual fiecare pagină; testele de structură nu înlocuiesc această inspecție.

## 5. Formular, izolare și verificări complete

- Verific exportul prin Playwright și Chromium la 1440 px și 390 px în ambele limbi, cu date fictive.
- După inițializarea generatorului opresc rețeaua și repet descărcările PDF și Word.
- Confirm că nu apar cereri de rețea din generator, date în adresă sau stocare, ori mesaje care conțin date personale. Păstrez sandboxul și politica de confidențialitate.
- Regenerez formularele autonome prin `scripts/build-generator.mjs`, cu hash-urile CSP corecte. Verific că formularul plângerii și cele 28 de fișiere statice sunt neschimbate și că exportul Word păstrează același conținut și aceeași structură.
- Rulez testele complete, lintul și compilarea completă cu validarea SEO. Compar paginile rezultate pentru a confirma că modificarea nu atinge textele, metadatele sau inventarele site-ului.

## 6. Publicare și confirmare din producție

1. Verific modalitatea disponibilă de declanșare a fluxului Netlify existent. Livrez modificarea prin acel flux, fără o publicare paralelă pe alt domeniu.
2. După ce versiunea nouă este disponibilă, verific direct cele două adrese de pe `https://avocatpenalbucuresti.ro`, inclusiv formularul autonom și hash-ul CSP publicat.
3. Repet în producție exporturile standard, proiect și texte lungi, verificările desktop/mobil și exportul offline după inițializare. Verific și descărcările statice față de repere.
4. Nu declar modificarea live pe baza unui HTTP 200 sau a verificării locale. Dacă declanșarea publicării ori accesul la versiunea nouă nu este disponibil, raportez explicit blocajul și las verificarea din producție neconfirmată.

## Raport final și documente atașate

Raportez separat rezultatele locale și cele din producție, folosind lista cerută: data și semnătura împreună; lipsa paginilor cu numai semnătura; lipsa etichetelor orfane; texte lungi paginate corect; numerotare; lipsa trunchierilor și suprapunerilor; export standard și proiect; Word și documente statice neschimbate; teste și compilare; disponibilitate live.

Atașez cel puțin două PDF-uri reale generate după corecție, unul standard și unul „DRAFT FOR REVIEW”, exclusiv cu date fictive. Separat notez orice verificare care nu a putut fi efectuată.

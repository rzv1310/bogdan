# Îndemnuri personalizate pentru fiecare caz reprezentativ

## Ce adaug

La finalul fiecăruia dintre cele 10 cazuri, imediat după rubrica de rezultat sau soluție, adaug un bloc discret cu un text contextual și un singur buton. Textele folosesc variante prin care cititorul se poate recunoaște, fără formulări insistente, presiune sau promisiuni privind rezultatul.

Alternarea este: **apel → WhatsApp → formular de contact**, reluată în aceeași ordine:

1. **Luare de mită și abuz în serviciu - apel**  
   „Dacă ai fost denunțat, ai primit o citație sau dosarul se află deja în instanță, putem analiza declarațiile, interceptările și etapa procedurii. Pentru o discuție inițială, mă poți suna.”  
   Buton: **„Sună pentru o discuție”** → `tel:+40745506443`

2. **Abuz în serviciu și prejudiciul bugetului local - WhatsApp**  
   „Dacă ești cercetat pentru decizii luate în exercitarea funcției sau ți se impută un prejudiciu, îmi poți scrie pe WhatsApp câteva detalii despre actele primite și stadiul dosarului.”  
   Buton: **„Scrie-mi pe WhatsApp”** → `https://wa.me/40745506443`

3. **Înșelăciune, spălarea banilor și măsuri asigurătorii - formular**  
   „Dacă sunt verificate transferuri prin conturile tale ori ai bunuri blocate prin măsuri asigurătorii, poți trimite prin formular o scurtă descriere și actele relevante pentru o programare.”  
   Buton: **„Programează o evaluare”** → `/contact`

4. **Percheziție într-un dosar privind droguri - apel**  
   „Dacă ai trecut printr-o percheziție, ai fost citat la DIICOT sau ai întrebări despre legalitatea probelor, putem discuta întâi ce s-a întâmplat și ce acte ai primit.”  
   Buton: **„Discută telefonic”** → `tel:+40745506443`

5. **Suspiciuni de delapidare în companie - WhatsApp**  
   „Dacă verificările interne indică folosirea banilor companiei de către un angajat sau pregătești o plângere penală, îmi poți descrie pe WhatsApp situația și documentele de care dispui.”  
   Buton: **„Scrie-mi pe WhatsApp”** → `https://wa.me/40745506443`

6. **Companie prejudiciată în mai multe dosare - formular**  
   „Dacă compania ta a suferit pierderi și vrei să evaluezi sesizarea penală, constituirea ca parte civilă sau recuperarea prejudiciului, poți solicita o programare prin formular.”  
   Buton: **„Solicită o programare”** → `/contact`

7. **Fraudă informatică și urmărirea activelor - apel**  
   „Dacă ai descoperit accesări neautorizate, tranzacții suspecte sau urmărești recuperarea unor active, putem discuta telefonic despre datele disponibile și pașii unei investigații interne.”  
   Buton: **„Sună pentru o evaluare”** → `tel:+40745506443`

8. **Plăți neobișnuite într-un grup de societăți - WhatsApp**  
   „Dacă ai identificat plăți neobișnuite în grupul de companii și nu știi încă dacă este necesară o sesizare, îmi poți scrie pe WhatsApp despre tranzacții și verificările deja efectuate.”  
   Buton: **„Scrie-mi pe WhatsApp”** → `https://wa.me/40745506443`

9. **Investigații paralele în mai multe state - formular**  
   „Dacă investigația internă se suprapune cu cercetări în mai multe state sau cu solicitări de documente, poți solicita o programare pentru a coordona răspunsurile și comunicarea cu echipele locale.”  
   Buton: **„Programează o consultație”** → `/contact`

10. **Nereguli semnalate la filiale - apel**  
    „Dacă ai identificat nereguli la filiale și vrei să clarifici verificările, măsurile corective sau posibilitatea sesizării autorităților, putem începe cu o discuție telefonică.”  
    Buton: **„Discută telefonic”** → `tel:+40745506443`

## Design

- Bloc separat vizual printr-o linie superioară discretă, spațiu interior și text lizibil, fără un al doilea card greu în interiorul cazului.
- Buton în stilul actual al paginii, cu pictogramă pentru telefon, WhatsApp sau programare.
- Pe ecrane înguste, textul și butonul se așază pe verticală; pe ecrane mai mari, rămân compacte și aliniate coerent.
- Fundalurile bej și spațiul interior recent ajustat rămân neschimbate, iar noul text nu atinge marginile.

## Detalii tehnice

- Păstrez separat configurația celor 10 îndemnuri, legată prin ID de fiecare caz, și o randez în `CazuriReprezentative.tsx`.
- Linkurile WhatsApp se deschid într-o filă nouă, cu `rel="noopener noreferrer"`; cele pentru formular folosesc navigarea internă către `/contact`.
- Textele originale ale cazurilor, titlurile, ancorele, datele SEO și graful JSON-LD rămân neschimbate. Nu modific alte pagini și păstrez îndemnul general de la finalul paginii.
- Extind testele existente pentru a verifica că fiecare caz are exact un îndemn, ordinea celor trei acțiuni și destinațiile corecte.

## Verificări

- Rulez testele și build-ul complet, inclusiv validările SEO existente.
- Verific în browser toate cele 10 blocuri, textele, ordinea acțiunilor și destinațiile butoanelor.
- Fac capturi pe desktop și pe telefon pentru cazuri albe și bej, inclusiv pentru butoanele pe ecran îngust.
- Verific navigarea butonului de formular către pagina Contact și atributele linkurilor de apel și WhatsApp, fără erori în consolă sau derulare orizontală.

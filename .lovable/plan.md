# Urmărirea folosirii modelelor și a completării online

## Domeniu
Adaug măsurarea celor 3 acțiuni pe articolele `/blog/plangere-penala` și `/blog/plangere-prealabila`, fără modificări de aspect, texte, descărcări sau comportament al formularului.

Lista cu Word/PDF există în zona de sus a paginii plângerii penale. Descărcările sunt disponibile în ambele articole. Formularul pornește prin „Începe completarea” sau direct prin „Completează online” lângă un model; legătura din zona de sus doar sare la secțiunea formularului.

## Ce se numără
1. **Deschiderea listei de modele:** câte un eveniment la fiecare deschidere, cu mouse-ul sau tastatura. Închiderea, pierderea focusului și selectarea unei opțiuni nu se numără ca deschideri.
2. **Solicitarea descărcării:** câte un eveniment pentru fiecare apăsare pe o legătură Word/PDF din zona de sus ori din articol. Se disting formatul și zona paginii. Acesta măsoară apăsarea, nu confirmă salvarea fișierului pe dispozitiv. Salturile „Vezi toate cele 12 modele” și „Descarcă model” din bara mobilă nu sunt descărcări.
3. **Începerea completării online:** un eveniment când formularul este pornit efectiv din pagina care îl găzduiește, fie prin „Începe completarea”, fie prin butonul unui model. Saltul către secțiune nu este o pornire. Schimbarea modelului după pornire nu adaugă încă o pornire; după reîncărcarea paginii se poate număra o nouă pornire.

## Confidențialitate și consimțământ
- Trimit numai tipul acțiunii, articolul, formatul Word/PDF și zona sau modalitatea de pornire, după caz.
- Nu trimit modelul/situația juridică aleasă, nume, CNP, răspunsuri, descrieri, documente completate sau alte date personale.
- Formularul izolat rămâne fără urmărire, rețea ori stocare. Nu schimb mesajele trimise între formular și pagină și nu urmăresc exporturile documentelor completate din interiorul lui.
- Respect opțiunea existentă de consimțământ pentru analiză și Global Privacy Control. Nu păstrez o coadă proprie și nu trimit retroactiv acțiuni făcute fără consimțământ.

## Implementare tehnică
- Folosesc exclusiv măsurarea integrată Lovable, prin `window.__lovableEvents?.track?.(...)`, direct în punctele existente care execută acțiunile. Fără Google Analytics nou, chei, serviciu extern sau tabel.
- Evenimente: `project.complaint_models_opened`, `project.complaint_file_download_clicked`, `project.complaint_online_started`.
- Înregistrez cele 3 definiții în `.lovable/events.json`, cu proprietăți limitate și `additionalProperties: false`, apoi validez catalogul.
- Adaug o singură declarație opțională a interfeței de măsurare în tipurile proiectului; verificarea sursei nu a găsit una existentă.
- Deschiderea se urmărește în ambele ramuri existente, click și tastatură, numai la trecerea din închis în deschis.
- Descărcările se urmăresc în handler-ele legăturilor, fără a dubla evenimentul în notificarea comună de după descărcare.
- Pornirea se urmărește în pagina gazdă la prima activare, inclusiv calea cererii de la un model, cu protecție împotriva repetării efectelor React.

## Verificare
- Teste pentru deschidere/închidere, tastatură, Word/PDF în ambele articole, salturi care nu se numără, pornire directă și pornire de la model, fără dublări.
- Teste cu măsurarea absentă, consimțământ refuzat și Global Privacy Control: acțiunile rămân funcționale, fără evenimente.
- Verificare în browser pe desktop și mobil, folosind un receptor de test local; verificarea locală nu dovedește colectarea pe site.
- Validez tipurile, testele și catalogul. După publicare, confirm colectarea reală dintr-o vizită cu consimțământ pentru analiză. Nu modific datele istorice.

## Indicatorul general al site-ului
Indicatorul existent este numărul săptămânal de cereri prin formularul de contact. Aceste cereri sunt trimise prin codul de contact către Netlify Forms; cele 3 evenimente propuse măsoară folosirea instrumentelor, nu cereri de contact și nu clienți noi. Măsurarea separată a trimiterilor reușite poate fi adăugată ulterior, numai la cerere.

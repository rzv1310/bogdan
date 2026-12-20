# Corecturi de exprimare în cele două articole despre plângeri și în formularul online

## Ce se schimbă

Cele 43 de formulări din tabele (18 + 18 + 7) sunt înlocuite cu textele recomandate, exact cum le-ai dat. Le-am căutat pe toate: fiecare există o singură dată în locul vizat.

- `/blog/plangere-penala`: 18 corecturi
- `/blog/plangere-prealabila`: 18 corecturi
- Formularul online de plângere: 7 corecturi

## Diferențe față de tabele

40 de formulări există literă cu literă. La acestea 5, textul din site diferă puțin de prima coloană, așa că adaptez doar ce cer instrucțiunile tale:

| Loc | Ce am găsit | Cum aplic |
|---|---|---|
| Plângere penală, „Pentru faptele care cer plângere prealabilă…” | „3 luni din ziua în care ai aflat despre săvârșirea faptei” este scris îngroșat | Păstrez îngroșarea pe aceeași porțiune din textul nou |
| Plângere prealabilă, „Aflarea numelui expeditorului…” | Apare în mijlocul propoziției, după „Dacă ai citit amenințarea în ziua primirii,” | Textul nou începe cu literă mică: „…, faptul că afli identitatea expeditorului două luni mai târziu nu înseamnă că termenul de 3 luni începe să curgă din nou.” |
| Plângere prealabilă, „Nu trebuie să depui automat 2 documente.” | Apare după „Dacă ți s-a cerut o plângere prealabilă,” | „…, nu este obligatoriu să depui două documente separate.” |
| Plângere prealabilă, „Precizează ce leziuni cunoști.” | Apare după „semnalează fapta și” | „…semnalează fapta și descrie leziunile pe care le-ai suferit, în măsura în care le cunoști la momentul depunerii plângerii.” |
| Formular, „Poți folosi și modelul gol” | Apare în mesajul de eroare, urmat de linkurile către Word și PDF | „Poți descărca și modelul necompletat:” urmat de aceleași linkuri |

Alte trei formulări sunt tot în interiorul unei propoziții („Dacă ai dubii între 2 modele”, „Păstrează o copie a întregului plic de acte”, „O cauză aflată la urmărire penală”); restul propoziției rămâne neschimbat.

## Trei puncte de reținut

1. **Numerale cu litere.** „două luni”, „două documente”, „două modele”, „două termene”, „șase luni” rămân scrise cu litere, exact ca în tabele. Este o excepție de la regula anterioară cu cifre, valabilă numai pentru aceste propoziții; „3 luni” rămâne cu cifre acolo unde așa apare în textul recomandat.
2. **„Nu cunosc încă probe”.** Schimb doar eticheta bifei din formular. Aceeași propoziție este scrisă și în documentul Word/PDF generat când bifa este activă; acolo rămâne neschimbată, pentru că ai cerut ca textul documentelor generate să nu fie atins.
3. **„Notează referința sesizării bancare.”** Propoziția apare în articol (o corectez, este în tabelul 1) și, separat, în avertismentul despre bancă din formular. Tabelul 3 nu o include, așa că în formular rămâne cum este. Dacă vrei aceeași formulare și acolo, spune-mi și o adaug.

## Ce rămâne neschimbat

Adresele, titlurile și descrierile pentru căutare, titlurile de secțiuni, cuprinsul și ancorele, toate linkurile, datele structurate, data publicării, cele 32 de documente descărcabile, calculatorul termenului, butoanele și lista de descărcare, blocurile de contact și WhatsApp, aspectul și restul site-ului. În formular: pașii, validările, generarea Word și PDF, textul documentelor generate și izolarea formularului.

Niciuna dintre cele 43 de formulări nu apare în datele structurate, deci acestea nu se modifică; confirm asta după generare.

## Verificare

- Fiecare dintre cele 43 de texte noi este prezent și fiecare text vechi este absent, verificat individual în pagina generată și în browser după rularea scripturilor.
- Formularul: parcurgere completă, descărcare Word și PDF, fără erori de securitate în consolă, fără cereri în rețea.
- Datele structurate și cele 32 de documente comparate cu versiunea dinainte.
- Testele existente și compilarea completă.

## Publicare

Pe avocatpenalbucuresti.ro site-ul se actualizează prin Netlify din codul salvat; eu nu pot porni publicarea acolo. După ce apare pe domeniu, la „verifică live” repet verificarea celor 43 de texte direct acolo.

## Detalii tehnice

- Articole: editez `content/plangeri/plangere-penala.md` și `plangere-prealabila.md`, apoi `node scripts/build-plangeri.mjs` regenerează `plangeri.json` și `plangeri-meta.json` (cel din urmă trebuie să rămână identic).
- Formular: 7 șiruri în `src/generator/App.tsx` (eticheta `personalOffline`, indiciul CNP, eticheta `faraProbe`, indiciul `inregistrari`, nota de la pasul 4 ca două propoziții, mesajul de eroare la export). `compose.ts` și testul lui nu se ating.
- `scripts/build-generator.mjs` recalculează singur hash-ul CSP; refac și salvez `public/instrumente/generator-plangere.html`.
- Actualizez memoria articolelor cu excepția privind numeralele.

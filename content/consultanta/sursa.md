# Lovable | Consultanță și asistență juridică penală | RO

Implementează integral acest document pe avocatpenalbucuresti.ro. Publică toate cele 10 pagini în aceeași versiune de producție, prin fluxul Netlify folosit pentru Infracțiuni contra patrimoniului. Paginile sunt publice, LIVE și indexabile. Nu le lăsa în preview sau draft. Dacă nu ai acces la publicare, precizează acest lucru și separă rezultatele de build de verificările pe domeniul principal.

## 1. Reguli editoriale și de implementare

- Fișierul conține instrucțiuni, configurări și conținut. Publică numai textele indicate pentru casetă, linkurile editoriale din paginile vechi și blocurile delimitate START RO / END RO. Nu afișa marcajele, identificatorii, tabelele tehnice sau instrucțiunile. Transformă Markdown în HTML semantic. Redă textele integral, inclusiv întrebările, paragrafele, listele și linkurile. Nu scurta conținutul și nu adăuga texte comerciale.
- Folosește template-ul RO pentru /servicii/aparare-instanta-penala și /servicii/apel-penal, componentele comune și stilurile existente. Reutilizează registrul de servicii, mecanismul de prerandare și generatoarele existente. Nu edita manual doar HTML-ul compilat. Nu modifica paginile EN. Nu crea URL-uri pentru sinonime, modele, etape sau variante geografice.
- Fiecare pagină are un main, un H1, apoi exact cele două paragrafe introductive. Butonul vizibil imediat sub introducere este „Sună-mă acum - +40 745 506 443” cu href="tel:+40745506443". Sub acesta, „Mă ocup personal de dosar”. Reutilizează profilul, fotografia și datele profesionale existente. În blocul de profil, numele „Avocat Bogdan Lamatic” trimite la /despre-mine. Păstrează harta în zona dedicată locației. Nu adăuga rezultate, clienți, cifre, tarife sau promisiuni. Nu introduce recenzii statice.
- Păstrează H2 și H3 exact la nivelurile indicate. Grupează vizual situațiile de sub primul H2 al pilonului ca pe pagina despre apărarea în instanță. FAQ se afișează deschis, cu fiecare întrebare H3 urmată de răspuns în HTML, în stilul actual. Nu duplica întrebările cu un alt modul.
- Ultima secțiune de contact din fiecare text este H2. După paragraful său, inserează o singură dată „Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale.” Apoi butoanele „Sună-mă acum” și „Scrie-mi pe WhatsApp” cu tel:+40745506443 și https://wa.me/40745506443. Nu dubla CTA-urile prin montarea simultană a unui bloc generic. Păstrează bara mobilă și mecanismul de consimțământ. Nu precompleta WhatsApp cu date de dosar și nu trimite informații sensibile în analytics.
- În „Temeiuri legale și surse” afișează lista din fiecare bloc. Portalul Legislativ este sursa oficială. Sub listă afișează „Informațiile sunt generale. Încadrarea juridică, termenele și limitele de pedeapsă depind de fapte, de actele dosarului și de legea aplicabilă.” Nu afișa o dată fictivă de verificare profesională. Dacă observi o modificare legislativă, raporteaz-o punctual pentru verificare de către avocat.
- Pentru fiecare subpagină, după surse, afișează „Servicii conexe” cu lista dată. Pe pilon, cele nouă proceduri sunt deja legate în text. Nu le repeta la final. Toate linkurile interne se deschid în aceeași filă, cu href real inclus în HTML, fără UTM, nofollow, sponsored sau ugc. Păstrează stilul actual fără a îngroșa automat ancorele.
- Exemplele de formulare, situațiile de fapt și cifrele din exemple au rol ilustrativ. Nu le prezenta ca dosare ale cabinetului. Nu transforma exemplele în spețe reale.

## 2. Integrare RO

În /servicii, în grupul „Asistență și apărare în dosare penale”, imediat după „Executarea pedepselor și reabilitare”, adaugă o casetă identică vizual cu celelalte. H3 cu link la pilon. Descrierea exactă este „Ai nevoie de o a doua opinie, de ajutor la audiere sau de verificarea unui document? Alege serviciul potrivit situației tale.” Folosește cele nouă subpagini ca listă de linkuri în ordinea de mai jos. Fără al zecelea bullet către pilon.

[Consultanță și asistență juridică penală](/servicii/consultanta-juridica-penala)

- [A doua opinie juridică într-un dosar penal](/servicii/a-doua-opinie-dosar-penal)
- [Avocat pentru martori](/servicii/avocat-martor)
- [Avocat pentru minori](/servicii/avocat-minori)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Studiul dosarului penal](/servicii/studiu-dosar-penal)
- [Redactarea plângerilor penale](/servicii/redactare-plangere-penala)
- [Cereri și memorii în dosare penale](/servicii/cereri-memorii-penale)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

În meniul Servicii desktop și mobil și în lista de servicii din footer adaugă doar pilonul cu eticheta casetei după Infracțiuni contra patrimoniului, o singură dată pe suprafață. Verifică înălțimea meniului, scroll, Escape, Tab, focus vizibil, buton închidere și revenirea focusului. Nu adăuga această listă în meniul EN. Păstrează celelalte linkuri.

## 3. SEO tehnic
- Numai RO în această etapă. Folosește html lang="ro" și inLanguage="ro-RO". Nu inventa perechi EN. Păstrează mecanismul actual pentru paginile fără traducere, fără hreflang en către homepage, /en/services sau rute inexistente. Nu prezenta o pagină generică drept traducere. Nu schimba hreflang pe perechile existente.
- Breadcrumbs vizibile: Acasă → Servicii → Consultanță și asistență juridică penală → eticheta paginii. Pe pilon oprește traseul la categorie. Folosește /, /servicii și URL-ul pilonului. Ultimul element este pagina curentă. Folosește aceleași etichete și poziții în BreadcrumbList, URL-uri absolute.
- Reutilizează generatorul de date structurate RO. Un singur script application/ld+json în head, @context https://schema.org și un singur @graph, la acces direct și după navigare. WebPage (#webpage) cu url, name, description, inLanguage, isPartOf, publisher, breadcrumb și mainEntity. Service (#service) cu url, name, serviceType, description, provider și mainEntityOfPage. Legături reciproce WebPage-Service prin @id. BreadcrumbList (#breadcrumb) cu poziții de la 1. Reutilizează WebSite https://avocatpenalbucuresti.ro/#website, LegalService https://avocatpenalbucuresti.ro/#legalservice și Person https://avocatpenalbucuresti.ro/despre-mine#person. Provider și publisher trimit la cabinet. Folosește datele centrale, păstrează name și alternateName. Nu genera alte firme, sedii, review-uri, note, tarif zero sau FAQPage suplimentar.
- Rute plate, fără slash final. Fiecare URL nou returnează 200 la acces direct, cu HTML prerandat propriu, titlu, descriere, canonical absolut către sine, robots index,follow, OG și Twitter conform template-ului. Fără meta keywords. Evită fallback-ul cu homepage la acces direct. Păstrează titlurile, canonical și ancorele paginilor existente. Nu migra generatorul de plângeri și nu duplica modelele acestuia.
- Actualizează registrul RO, ItemList din /servicii, /harta-site și lista sa structurată, sitemap.xml și verificările de build. Menține ordinea vizibilă, pozițiile consecutive, unicitatea și concordanța numberOfItems. La baza de 96 servicii RO, 218 intrări în harta HTML și 219 URL-uri în XML rezultă 106, 228 și 229. Dacă baza s-a schimbat, diferența așteptată este +10 în fiecare. Harta HTML exclude propria rută. EN rămâne la baza existentă (96 servicii și 115 în /en/sitemap). lastmod real doar unde s-a schimbat conținutul. Fără documente sau iframe-uri în hărți.

## 4. Instrumente și fișiere

Importă fișierele HTML din instrumente ca text brut la build, fără a le publica drept pagini. Înlocuiește marcajele din blocuri, fără a afișa acoladele.

- {{OPINIE}} → opinie.html, title „Chestionar pentru o a doua opinie”.
- {{AUDIERE}} → audiere.html, title „Pregătirea audierii ca martor”.
- {{GEN}} → consultare.html, title „Generator de cerere de consultare a dosarului”.

Montează fiecare într-un iframe cu srcDoc din fișierul local, title conform listei, referrerPolicy="no-referrer", sandbox="allow-forms allow-scripts allow-downloads allow-modals". Nu elimina allow-forms, Chromium blochează evenimentul submit înainte de handler. Menține preventDefault și CSP form-action 'none', connect-src 'none', default-src 'none'. Nu permite allow-same-origin, navigarea ferestrei părinte, acces la cookie-uri, stocare, analytics, sesiuni înregistrate, cereri de rețea sau mesaje cu date. Nu slăbi CSP global. Dacă CSP moștenită blochează scriptul, folosește hashuri exacte pentru scripturile furnizate sau origine izolată cu CSP strictă echivalentă. Verifică în producție că scriptul rulează efectiv.

Lățime 100%, fără decupare, stil în acord cu site-ul. Poți adapta doar stilul. Pentru înălțime dinamică permite exclusiv o valoare numerică de înălțime prin ResizeObserver, validează event.source, tipul și limitele și elimină listenerul la demontare. Nu recrea iframe-ul la rerandare. Oferă în noscript „Pentru a folosi acest instrument, activează JavaScript.” Păstrează modelele și explicațiile în HTML accesibil independent de JS. Rezultatele rămân orientative. Nu calcula scoruri, probabilități sau termene. Generatorul produce un DOCX local și oferă tipărire / salvare ca PDF, fără depunere, semnare ori încărcare de documente.

Copiază binar cele 8 fișiere din modele/ în public/documente/consultanta/ cu numele originale din manifest. Cele patru perechi de linkuri sunt deja poziționate. Folosește linkuri native download și etichete accesibile care încep cu textul vizibil și continuă cu numele modelului. Răspuns 200 direct, MIME application/pdf sau application/vnd.openxmlformats-officedocument.wordprocessingml.document, Content-Disposition attachment cu numele corect și X-Robots-Tag noindex. Exclude folderul din fallback SPA. Nu include fișierele interne de lucru în site.

## 5. Cele 15 linkuri contextuale de intrare

La finalul secțiunii identificate prin H2, înainte de CTA sau următorul heading de același nivel, adaugă paragraful indicat. În „Pagini utile” integrează în stilul listei. Dacă există deja un link echivalent în aceeași secțiune, păstrează o singură apariție. Nu introduce fraze în FAQ, meniu ori JSON-LD.

**/contact** · H2 „Pagini utile”

Vezi ce acte să pregătești pentru o [consultație juridică penală](/servicii/consultanta-juridica-penala).

**/servicii/apel-penal** · H2 „Cum identific motivele de apel?”

Dacă ai deja o strategie și vrei să verifici un motiv de apel, poți cere [o a doua opinie asupra dosarului](/servicii/a-doua-opinie-dosar-penal).

**/servicii/audiere-politie-parchet** · H2 „Situații în care mă poți contacta”

Dacă în citație scrie „martor”, vezi ce presupune [asistența unui avocat la audierea martorului](/servicii/avocat-martor).

**/servicii/audiere-politie-parchet** · H2 „Ce fac pentru tine înainte și în timpul audierii”

Dacă ai primit o citație pentru copilul tău, verifică [regulile privind audierea minorilor](/servicii/avocat-minori) în funcție de calitatea indicată în act.

**/servicii/camera-preliminara** · H2 „Ce verific în dosarul tău?”

Dacă vrei să preiau apărarea în această etapă, verificăm mai întâi termenele care curg în timpul [schimbării avocatului](/servicii/schimbare-avocat).

**/servicii/urmarire-penala** · H2 „Ce fac pentru tine în faza de urmărire penală”

Dacă îți lipsesc acte din anchetă, vezi cum poți cere [consultarea dosarului penal și eliberarea de copii](/servicii/studiu-dosar-penal).

**/servicii/reprezentarea-victimelor-in-procese-penale** · H2 „Ce cazuri preiau”

Dacă nu ai sesizat încă autoritățile, pot începe cu [redactarea plângerii penale](/servicii/redactare-plangere-penala).

**/servicii/judecata-prima-instanta** · H2 „Cum pregătesc probele pentru judecata pe fond?”

Pentru fiecare martor sau înscris, explicăm în [cererea de administrare a probelor](/servicii/cereri-memorii-penale) ce împrejurare vrem să lămurim.

**/servicii/avocat-cetateni-straini** · H2 „Ce să-mi comunici la primul contact”

Dacă ești încă în străinătate, putem discuta actele într-o [consultație juridică online](/servicii/consultanta-penala-online) înainte de deplasare.

**/servicii/criminalitate-economica** · H2 „Tipuri de infracțiuni economice pe care le apăr”

Dacă solicitarea de acte este adresată firmei, verifică ce presupune [asistența penală pentru companii](/servicii/asistenta-penala-companii) și cine poate acorda mandatul.

**/blog/plangere-penala** · H2 „Cum te pot ajuta să formulezi plângerea?”

Dacă preferi să mă ocup eu de document, vezi ce include [redactarea plângerii penale de către avocat](/servicii/redactare-plangere-penala).

**/blog/plangere-prealabila** · H2 „Cine poate depune plângerea prealabilă?”

Când persoana vătămată este un copil, vezi și ce presupune [asistența juridică pentru minori](/servicii/avocat-minori).

**/servicii/perchezitie-domiciliara** · H2 „Ce fac pentru tine în cazul unei percheziții”

În cazul unui sediu comercial, stabilim de la început [cine reprezintă societatea în dosarul penal](/servicii/asistenta-penala-companii).

**/servicii/urmarire-penala** · H2 „Cum te ajut | Metodă de lucru”

Dacă două acte din dosar se contrazic, putem explica diferențele într-un [memoriu adresat procurorului](/servicii/cereri-memorii-penale).

**/servicii/camera-preliminara** · H2 „Cât timp ai pentru cereri și excepții?”

Dacă nu ai primit toate documentele, vezi cum poți solicita [acces la dosar](/servicii/studiu-dosar-penal) fără să pierzi din vedere termenul pentru cereri și excepții.

## 6. Verificări înainte și după publicare

1. Rulează typecheck, testele existente, compilarea completă, verificarea sitemap și a tuturor rutelor. În Chromium la 390 și 1440 px, verifică și cu JavaScript dezactivat textul, ancorele și descărcările. Cu JS activ testează navigarea internă, Back, refresh, tabelul pe mobil, sticky CTA, contrastul, tastatura și axe-core. Verifică separat caseta, meniurile și footerul.
2. Verifică în main cele 90 de perechi orientate distincte între pagini (text + servicii conexe), fiecare subpagină cu link contextual la pilon, cele 10 linkuri editoriale spre / și 15 din paginile vechi. Verifică fiecare destinație finală, H1 și canonical. Nu număra meniul sau breadcrumbul drept link contextual. Nicio autotrimitere în text.
3. Pentru fiecare chestionar testează toate cele 243 de combinații și verifică individual mesajele pentru Da, Nu și opțiunea incertă. Verifică răspunsuri omise, schimbare răspuns, resetare, tabulare și citirea rezultatului. Rezultatul nu substituie sfatul unui avocat.
4. Generatorul trebuie să blocheze minorii, reprezentanții, martorii, calitatea necunoscută și câmpurile obligatorii lipsă. Testează toate combinațiile de calitate și etapă permise în fișier. Verifică previzualizarea, datele românești, diacritice, caractere XML, rânduri multiple, nume lungi, resetare, ascunderea rezultatului după editare și absența datelor la reîncărcare. Inspectează Network și Storage cu date fictive. Verifică exportul Word în Word sau LibreOffice și Print în Chromium desktop și mobil. La A4 nu tăia textul și nu lăsa semnătura singură pe o pagină. Nu confunda PDF-ul tipărit de utilizator cu PDF-urile statice.
5. Descarcă toate cele opt fișiere pe desktop și mobil. Compară SHA-256 cu manifestul, deschide DOCX și inspectează vizual PDF (o pagină A4 fiecare). Verifică la acces direct și SPA graful, referințele și eliminarea vechii scheme. Încearcă Schema.org Validator și Rich Results Test pentru fiecare pagină. Raportează separat ce nu a putut fi testat. Eligibilitatea pentru rezultate speciale și indexarea sunt distincte.
6. După deploy verifică direct pe https://avocatpenalbucuresti.ro toate punctele de mai sus. Raportează URL cu URL și distinge local, live, eșuat și neverificat. Nu confirma publicarea pe baza buildului sau a unui simplu 200.

## 7. Metadate și texte finale


---

### 01. Consultanță și asistență juridică penală

- URL /servicii/consultanta-juridica-penala
- Title Consultanță juridică penală în București - Bogdan Lamatic
- Meta description Ai primit o citație, o ordonanță sau o hotărâre? Află ce documente să pregătești, ce putem clarifica la prima discuție și ce presupune asistența juridică.

START RO 01

# Consultanță și asistență juridică în dosare penale

Ai primit o citație și nu știi ce ți se cere? Uită-te mai întâi cine a semnat-o, în ce calitate ești chemat și la ce dată. Dacă ai primit o ordonanță sau o hotărâre, păstrează și dovada comunicării. Uneori, prima întrebare la care trebuie să răspundem este cât timp mai ai la dispoziție.

Sunt [Bogdan Lamatic, avocat penalist în București](/). La prima discuție stabilim ce trebuie verificat imediat, ce documente îmi lipsesc și dacă ai nevoie de o consultație, de redactarea unui act sau de asistență în dosar.

## Ce fel de ajutor îți trebuie acum?

### Urmează o audiere

Dacă pe citație scrie „martor”, putem discuta despre [asistența unui avocat la audierea martorului](/servicii/avocat-martor). Mă interesează în special dacă întrebările ar putea privi și propriile tale acțiuni.

Dacă este chemat copilul tău, spune-mi ce vârstă avea la data faptelor, ce vârstă are acum și în ce calitate va fi ascultat. Pentru [asistența juridică a unui minor](/servicii/avocat-minori), fiecare dintre aceste informații poate schimba pregătirea audierii.

### Ai un dosar în curs și trebuie să iei o decizie

Dacă nu cunoști conținutul dosarului, începem cu [studiul actelor și al probelor](/servicii/studiu-dosar-penal). Dacă ai deja o recomandare și vrei să îi verifici consecințele, îmi poți cere [o a doua opinie juridică](/servicii/a-doua-opinie-dosar-penal).

Dacă vrei să preiau apărarea, discutăm înainte de [schimbarea avocatului](/servicii/schimbare-avocat) despre următorul termen, actele deja depuse și disponibilitatea mea.

### Vrei să sesizezi o faptă sau să depui un act

Dacă ai suferit o pagubă, pot să mă ocup de [redactarea plângerii penale](/servicii/redactare-plangere-penala). Dacă există deja un dosar și vrei să fie audiată o persoană sau verificată o înregistrare, putem pregăti [o cerere de probe sau un memoriu](/servicii/cereri-memorii-penale).

### Ești departe de București sau reprezinți o firmă

Putem începe printr-o [consultație juridică online](/servicii/consultanta-penala-online) dacă ai primit un act în România, dar locuiești în altă țară. Dacă solicitarea autorităților privește o firmă, verific întâi cine poate cere [asistență în numele societății](/servicii/asistenta-penala-companii) și dacă interesele persoanelor implicate coincid.

## Ce pregătești pentru prima discuție?

- Ultimul document primit, inclusiv ultima pagină, unde poate fi indicată o cale de atac.
- Data la care l-ai primit și dovada comunicării, dacă o ai.
- Următoarea audiere sau înfățișare, cu ora și locul.
- Întrebarea pe care vrei să o lămurim înainte să iei o decizie.

Dacă ai primit doar un telefon, notează numele persoanei care te-a sunat și unitatea indicată. Putem începe cu aceste informații. Nu este nevoie să trimiți de la primul mesaj întregul dosar.

## Ce include o consultație și când începe asistența în dosar?

Într-o consultație putem verifica, de exemplu, ce înseamnă o ordonanță și ce opțiuni ai după comunicare. Dacă vrei să formulez o cerere sau să vin cu tine la [audierea la poliție ori la parchet](/servicii/audiere-politie-parchet), stabilim expres activitățile, termenul și onorariul.

Înainte să discutăm detaliile confidențiale, verific dacă te pot asista în raport cu celelalte persoane implicate. Dacă este nevoie de studierea mai multor volume, îți spun ce pot clarifica imediat și ce concluzii trebuie să aștepte analiza actelor.

## Întrebări frecvente

### Prima discuție include o opinie scrisă?

Prima discuție telefonică și analiza preliminară a actelor sunt gratuite. Pentru o opinie scrisă stabilim separat întrebările, documentele, costul și momentul în care îți pot comunica răspunsul.

### Pot solicita ajutor pentru o singură etapă?

Da. Putem conveni, de exemplu, doar pregătirea și asistența la o audiere. Dacă apar alte demersuri, verificăm ce acoperă contractul înainte să le încep.

### Pot suna pentru o rudă reținută?

Da. Spune-mi unde se află, când a fost reținută și ce instituție se ocupă de dosar. Îți explic ce pot verifica și ce informații îți pot comunica, cu respectarea confidențialității.

## Ce trebuie să lămurești înainte de următorul termen?

Spune-mi ce act ai primit și până când trebuie să iei o decizie. Îți spun ce pot verifica în timpul rămas.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 10, 89, 90, 93, 94](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Statutul profesiei de avocat](https://unbr.ro/statutul-profesiei-de-avocat/)

END RO 01


---

### 02. A doua opinie juridică într-un dosar penal

- URL /servicii/a-doua-opinie-dosar-penal
- Title A doua opinie într-un dosar penal - Avocat Bogdan Lamatic
- Meta description Ai deja avocat și vrei o evaluare independentă înainte să iei o decizie? Află ce acte sunt utile și ce întrebări merită verificate înainte de termen.

START RO 02

# A doua opinie juridică într-un dosar penal

Ai primit recomandarea de a recunoaște fapta, dar nu îți este clar ce se întâmplă cu despăgubirile? Sau te gândești să declari apel și vrei să înțelegi dacă instanța a răspuns argumentului care te interesa cel mai mult?

Îmi poți cere, ca [avocat penalist în București](/), o evaluare independentă a unei întrebări din dosar. Poți continua să lucrezi cu avocatul tău după ce discutăm concluziile.

## Ce pot verifica înainte să iei o decizie?

O întrebare precisă ne ajută să alegem actele care merită citite prima dată. Dacă îmi spui că o expertiză este greșită, vreau să știu ce concluzie contează pentru acuzație și pe ce document se bazează obiecția ta.

| Decizia pe care o ai de luat | De unde încep verificarea |
|---|---|
| Să accepți un acord de recunoaștere a vinovăției | Faptele descrise, încadrarea, soluția discutată și efectele asupra celorlalte aspecte ale cauzei |
| Să soliciți o nouă expertiză | Obiectivele inițiale, datele folosite și contradicțiile care au rămas după explicațiile expertului |
| Să formulezi apel | Hotărârea, dovada comunicării, cererile formulate în prima instanță și răspunsul instanței |
| Să contești legalitatea unei probe | Actul prin care proba a fost obținută, etapa procesuală și termenul în care problema poate fi invocată |

Dacă ai doar o parte din documente, îți precizez ce concluzii se pot susține pe baza lor. Când răspunsul depinde de materiale pe care nu le ai, putem conveni mai întâi [consultarea dosarului](/servicii/studiu-dosar-penal).

## Când este utilă o a doua opinie juridică?

Parcurge cele cinci întrebări ca să identifici decizia, actele necesare și eventualele termene apropiate. Dacă ai primit deja o comunicare, verifică termenul cu avocatul care te asistă.

{{OPINIE}}

## Cum îți prezint concluziile?

Pentru fiecare întrebare discutăm ce rezultă din documente, ce rămâne neclar și ce efect ar avea o altă abordare. Dacă două variante sunt plauzibile, îți explic ce împrejurare ar înclina analiza în favoarea uneia dintre ele.

Să presupunem că vrei să contești o sumă dintr-o expertiză contabilă. Prima verificare ar putea arăta că aceeași factură apare în două anexe. Înainte de a propune [o cerere de administrare a probelor](/servicii/cereri-memorii-penale), verific dacă suma a fost adunată de două ori și în calculul final. Aceeași factură poate fi menționată în două locuri fără să fi fost contabilizată de două ori.

## Ce facem dacă se apropie termenul de apel?

Trimite-mi mai întâi actul comunicat și dovada primirii, prin canalul convenit. Stabilim cine verifică termenul și cine depune, dacă este cazul, [declarația de apel](/servicii/apel-penal). Solicitarea unei opinii nu suspendă termenul și nu înseamnă că am preluat reprezentarea.

## Întrebări frecvente

### Trebuie să renunț la avocatul actual?

Nu. Putem limita discuția la o singură problemă. Dacă ulterior vrei să preiau cauza, discutăm separat despre [schimbarea avocatului](/servicii/schimbare-avocat).

### Pot primi opinia în scris?

Da, dacă stabilim această formă de la început. Convenim ce întrebări acoperă analiza, termenul realist și onorariul înainte de studierea aprofundată.

### Ce se întâmplă dacă ajungi la aceeași concluzie?

Îți explic de ce documentele susțin soluția recomandată și ce riscuri rămân. Poți folosi explicația ca să iei decizia sau să ceri lămuriri suplimentare.

## Între ce variante ai de ales?

Spune-mi ce ți s-a recomandat și când trebuie să răspunzi. La prima [discuție de consultanță penală](/servicii/consultanta-juridica-penala) putem stabili cât de amplă trebuie să fie verificarea.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 10, 89, 94, 100, 410, 478-488](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Statutul profesiei de avocat](https://unbr.ro/statutul-profesiei-de-avocat/)

## Servicii conexe

- [Avocat pentru martori](/servicii/avocat-martor)
- [Avocat pentru minori](/servicii/avocat-minori)
- [Redactarea plângerilor penale](/servicii/redactare-plangere-penala)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 02


---

### 03. Avocat pentru martori

- URL /servicii/avocat-martor
- Title Avocat pentru martor la Poliție sau Parchet în București
- Meta description Ai fost citat ca martor într-un dosar penal? Vezi când poți veni cu avocat, ce înseamnă neautoincriminarea și ce trebuie să verifici înainte de audiere.

START RO 03

# Avocat pentru martori la poliție, la parchet și în instanță

Ai fost chemat ca martor pentru o plată făcută de firmă, dar chiar tu ai semnat ordinul de plată? Este important să înțelegi ce ai făcut personal, ce ai văzut și ce ai aflat ulterior de la colegi.

Ca [avocat penalist în București](/), îți explic înainte de audiere ce obligații ai ca martor și cum îți poți exercita drepturile dacă o întrebare privește propria ta răspundere penală.

## Pot veni cu avocat dacă sunt doar martor?

Da. Art. 118 alin. (4) din Codul de procedură penală prevede că avocatul care însoțește martorul poate asista la audiere. Îmi poți cere să discutăm înainte, să vin cu tine sau să facem ambele lucruri.

Înainte să dau un răspuns despre disponibilitate, am nevoie de data, ora, unitatea și calitatea din citație. Dacă ai fost contactat telefonic, citește și [cum verifici chemarea la poliție prin telefon](/te-cheama-politia-prin-telefon).

## Ce înseamnă dreptul martorului de a nu se autoincrimina?

Ai dreptul să nu declari fapte sau împrejurări care te-ar incrimina. Organul judiciar trebuie să îți comunice acest drept înainte de fiecare audiere. Simplul fapt că o întrebare este incomodă nu îți permite să refuzi orice răspuns.

În exemplul plății, una este să fii întrebat dacă ai văzut o factură și alta să ți se ceară să explici ce știai despre document atunci când ai autorizat plata. Dacă răspunsul te-ar putea incrimina, poți invoca dreptul prevăzut de art. 118 cu privire la acele împrejurări.

Separat, art. 117 le permite anumitor persoane apropiate suspectului sau inculpatului să refuze să fie audiate ca martori. Verificăm relația concretă. Prietenia ori simpla legătură profesională nu sunt suficiente.

## Am nevoie de avocat la audiere?

Răspunsurile te ajută să identifici lucrurile pe care merită să le clarifici înainte să te prezinți. Dacă în citație scrie „suspect” sau „inculpat”, vezi și pagina despre [audierea la poliție sau la parchet](/servicii/audiere-politie-parchet).

{{AUDIERE}}

## Cum ne pregătim fără să influențăm declarația?

- Reconstituim ordinea evenimentelor folosind documentele pe care le deții legal.
- Separăm ce ai perceput direct de relatările celorlalți.
- Identificăm datele de care nu ești sigur. Poți spune că nu îți amintești, atunci când acesta este adevărul.
- Discutăm cum să ceri lămurirea unei întrebări și cum să verifici ce s-a consemnat.

La final, citește declarația integral. Dacă o dată sau o formulare nu redă ce ai spus, cere completarea ori rectificarea înainte de a semna. Nu încerca să îți armonizezi relatarea cu cea a altui martor.

## Întrebări frecvente

### Dacă vin cu avocat, mai trebuie să mă prezint personal?

Da, dacă ai fost legal citat și nu ai primit alte instrucțiuni de la organul judiciar. Avocatul nu poate declara în locul tău. Dacă există un impediment, anunță-l imediat și cere instrucțiuni.

### Pot deveni suspect după ce am fost audiat ca martor?

Da. Dacă dobândești ulterior calitatea de suspect sau inculpat în aceeași cauză, declarația ta de martor nu poate fi folosită împotriva ta, potrivit art. 118 alin. (3). Verific separat ce alte probe există.

### Ce fac dacă martorul este copilul meu?

Spune-mi vârsta lui și dacă tu ai un rol în aceeași cauză. Pentru [audierea unui minor](/servicii/avocat-minori) se aplică reguli speciale privind persoanele prezente.

## Când și unde ai fost chemat?

Spune-mi ce calitate apare în citație și dacă ai mai dat o declarație în același dosar. Putem începe cu o [consultație înainte de audiere](/servicii/consultanta-juridica-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, art. 114-120, 123, 124](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [A doua opinie juridică într-un dosar penal](/servicii/a-doua-opinie-dosar-penal)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Studiul dosarului penal](/servicii/studiu-dosar-penal)
- [Redactarea plângerilor penale](/servicii/redactare-plangere-penala)
- [Cereri și memorii în dosare penale](/servicii/cereri-memorii-penale)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 03


---

### 04. Avocat pentru minori

- URL /servicii/avocat-minori
- Title Avocat pentru minori în dosare penale în București
- Meta description Copilul tău este chemat la audiere? Află ce se schimbă în funcție de vârstă și de calitatea de martor, suspect, inculpat sau persoană vătămată.

START RO 04

# Avocat pentru minori în dosare penale în București

Ai aflat că fiul sau fiica ta trebuie să meargă la poliție după un incident la școală? Întreabă în ce calitate este chemat copilul. Poate fi persoana care a suferit agresiunea, poate să fi văzut incidentul sau poate fi acuzat că a participat.

Ca [avocat de drept penal în București](/), verific actul primit și discut cu tine și cu minorul, într-un limbaj pe care îl poate înțelege, despre ce urmează la audiere.

## De la ce vârstă răspunde penal un minor?

Pentru răspunderea penală contează vârsta la data faptei. Dacă audierea are loc după câteva luni sau după împlinirea vârstei de 18 ani, verificăm distinct regulile procedurale aplicabile atunci.

| Vârsta la data faptei | Ce prevede art. 113 din Codul penal |
|---|---|
| Sub 14 ani | Minorul nu răspunde penal. |
| De la 14 ani până la împlinirea vârstei de 16 ani | Răspunde penal numai dacă se dovedește că a acționat cu discernământ. |
| De la 16 ani până la împlinirea vârstei de 18 ani | Răspunde penal potrivit legii, în regimul aplicabil minorilor. |

Pentru faptele comise între 14 și 16 ani, art. 184 CPP prevede efectuarea unei expertize medico-legale psihiatrice. Verific ce informații despre momentul faptei au avut la dispoziție experții și cum au motivat concluzia.

## Cine participă la audierea copilului?

### Minorul este suspect sau inculpat

Asistența juridică este obligatorie. Dacă nu are avocat ales, organul judiciar ia măsuri pentru desemnarea unuia din oficiu. În cursul urmăririi penale, art. 505 CPP reglementează citarea părinților sau a persoanelor prevăzute de lege și a direcției de asistență socială și protecția copilului la ascultare sau confruntare. Există reguli speciale când participarea unui adult ar afecta interesele copilului.

### Minorul este martor

Pentru martorul care nu a împlinit 14 ani, art. 124 CPP prevede participarea unui psiholog și, de regulă, a unui părinte sau a altei persoane prevăzute de lege. Dacă părintele este și el martor în cauză, se aplică regulile de înlocuire. Vezi și [drepturile martorului la audiere](/servicii/avocat-martor).

### Minorul este persoană vătămată

Verific măsurile de protecție necesare și condițiile în care audierea poate avea loc fără repetarea inutilă a relatării. Dacă persoana vătămată este lipsită de capacitate de exercițiu sau are capacitate restrânsă, asistența juridică este obligatorie. Putem discuta și despre [reprezentarea copilului pentru obținerea despăgubirilor](/servicii/reprezentarea-victimelor-in-procese-penale).

## Ce poate face părintele înainte de audiere?

Păstrează mesajele originale, informările școlii și actele medicale. Notează dacă există camere și intervalul în care s-a produs incidentul. Evită să distribui imaginile cu alți copii sau să îi ceri copilului să repete o versiune pregătită de un adult.

Dacă este vorba despre o altercație, contează și ce s-a întâmplat înaintea secvenței filmate. Pentru o acuzație de [lovire sau vătămare corporală](/servicii/loviri-vatamare-corporala), solicitarea de păstrare a filmării complete poate fi urgentă.

## Întrebări frecvente

### Prezența mea înlocuiește avocatul copilului?

Nu. Părintele și avocatul au roluri diferite. Când legea impune asistența juridică, simpla prezență a părintelui nu este suficientă.

### Ce măsuri se pot lua dacă minorul răspunde penal?

Regula este o măsură educativă neprivativă de libertate, cum ar fi supravegherea. O măsură privativă de libertate poate fi luată în condițiile art. 114 alin. (2) din Codul penal. Verific fapta și eventualele măsuri anterioare.

### Pot solicita ajutor dacă sunt plecat din țară?

Da. Putem clarifica printr-o [consultație la distanță](/servicii/consultanta-penala-online) ce prevede citația și cine se poate prezenta cu minorul. Discuția cu mine nu înlocuiește participarea cerută de organul judiciar.

## Când trebuie să se prezinte copilul?

Spune-mi vârsta, data incidentului și ce scrie în citație. Pentru o primă [discuție de asistență juridică](/servicii/consultanta-juridica-penala), nu îmi trimite imagini cu minorul printr-un mesaj public.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 90, 93, 111, 124, 184, 505](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Codul penal, art. 113-115](https://legislatie.just.ro/Public/DetaliiDocument/317405)

## Servicii conexe

- [A doua opinie juridică într-un dosar penal](/servicii/a-doua-opinie-dosar-penal)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Studiul dosarului penal](/servicii/studiu-dosar-penal)
- [Redactarea plângerilor penale](/servicii/redactare-plangere-penala)
- [Cereri și memorii în dosare penale](/servicii/cereri-memorii-penale)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 04


---

### 05. Schimbarea avocatului

- URL /servicii/schimbare-avocat
- Title Cum schimbi avocatul într-un dosar penal - Bogdan Lamatic
- Meta description Vrei să schimbi avocatul înainte de audiere sau de un termen? Verifică pașii pentru încetarea mandatului, predarea actelor și preluarea apărării.

START RO 05

# Cum schimbi avocatul într-un dosar penal?

Ai următorul termen peste câteva zile și vrei ca alt avocat să preia dosarul? Înainte să rămâi fără reprezentare, verifică ce acte mai trebuie depuse, cine are documentele originale și dacă noul avocat poate ajunge la termen.

Dacă îmi soliciți preluarea apărării ca [avocat penalist în București](/), îți spun după verificările inițiale ce pot face până la data stabilită și ce parte din dosar trebuie să studiez.

## Poți schimba avocatul în timpul procesului?

Da. Dacă ai un avocat ales, verificăm contractul de asistență juridică și modul în care îi comunici încetarea mandatului. Statutul profesiei de avocat reglementează renunțarea unilaterală, obligațiile în cazul preluării unei cauze și predarea documentelor.

Dacă îți dorești doar să verifici o recomandare, îmi poți solicita [o a doua opinie asupra dosarului](/servicii/a-doua-opinie-dosar-penal) înainte să decizi dacă schimbi avocatul.

## Ce verificăm înainte de preluare?

1. **Următoarea dată importantă.** Verificăm când ai primit ultima comunicare, ce termen curge și dacă s-a depus deja actul necesar.
2. **Posibilitatea preluării.** Verific dacă există un conflict de interese și dacă am timp să pregătesc apărarea pentru etapa în care te afli.
3. **Întinderea noului mandat.** Stabilim dacă mă ocup de un singur termen, de o cale de atac sau de întreaga etapă. Consemnăm activitățile și onorariul în contract.
4. **Informarea celor implicați.** Clarificăm cine notifică încetarea mandatului anterior și cine depune noua împuternicire. Înainte de angajare, avocatul care preia cauza trebuie să își informeze confratele, potrivit art. 148 din Statut.
5. **Predarea documentelor.** Comparăm ce ai primit cu actele din dosar și solicităm ceea ce lipsește.

## Ce documente ceri de la avocatul anterior?

Începe cu originalele încredințate, copiile cererilor depuse, dovezile de înregistrare, comunicările primite și răspunsurile autorităților. Pentru o cerere trimisă în ultima zi, dovada expedierii poate fi la fel de importantă ca textul cererii.

Dacă nu ai toate documentele, verificăm ce poate fi obținut prin [consultarea dosarului penal](/servicii/studiu-dosar-penal). Un termen de [apel penal](/servicii/apel-penal) trebuie verificat imediat, chiar dacă predarea dosarului nu s-a încheiat.

## Ce se întâmplă cu onorariul plătit?

Încetarea contractului nu înlătură obligația de a achita serviciile prestate și cheltuielile făcute în interesul tău. Pentru sumele plătite în avans, comparăm clauzele cu activitățile efectiv realizate. Dacă există un dezacord privind onorariul, discutăm procedura aplicabilă separat de preluarea apărării.

## Întrebări frecvente

### Se amână automat procesul dacă schimb avocatul?

Nu. Instanța decide asupra unei cereri de amânare. Pregătim apărarea ținând cont de data deja stabilită și justificăm concret eventuala nevoie de timp.

### Pot angaja un avocat dacă am unul din oficiu?

Da. În situația reglementată de art. 91 alin. (4) CPP, delegația apărătorului din oficiu încetează la prezentarea apărătorului ales. Verificăm prezența efectivă la următorul act.

### Pot primi actele originale dacă există onorarii restante?

Statutul profesiei exclude din dreptul de retenție al avocatului înscrisurile originale pe care i le-ai pus la dispoziție. Cere predarea lor și păstrează o listă a documentelor primite.

## Cât timp mai este până la următorul termen?

Spune-mi când trebuie să te prezinți, unde se află dosarul și ce acte ai la tine. La prima [consultație juridică penală](/servicii/consultanta-juridica-penala), îți spun dacă pot prelua cauza în timp util.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 89-92, 410](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Statutul profesiei de avocat, art. 147-149](https://unbr.ro/statutul-profesiei-de-avocat/)

## Servicii conexe

- [Avocat pentru martori](/servicii/avocat-martor)
- [Avocat pentru minori](/servicii/avocat-minori)
- [Redactarea plângerilor penale](/servicii/redactare-plangere-penala)
- [Cereri și memorii în dosare penale](/servicii/cereri-memorii-penale)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 05


---

### 06. Studiul dosarului penal

- URL /servicii/studiu-dosar-penal
- Title Studiu dosar penal și cerere de consultare - Art. 94 CPP
- Meta description Află cum poți consulta dosarul, obține copii și cere analiza actelor de către un avocat. Completează cererea online sau descarcă modelele Word și PDF.

START RO 06

# Studiul dosarului penal și cererea de consultare

Ai primit o ordonanță care face trimitere la o declarație pe care nu ai văzut-o? Înainte să tragem o concluzie, trebuie să citim pasajul în context și să verificăm dacă persoana a mai dat și alte declarații.

Ca [avocat de drept penal în București](/), pot solicita accesul la dosar în baza mandatului primit, pot identifica actele care lipsesc și îți pot explica pe ce probe se sprijină acuzația sau cererea ta.

## Cine poate consulta dosarul penal potrivit art. 94 CPP?

Avocatul părților și al subiecților procesuali principali poate solicita consultarea dosarului pe parcursul procesului penal. Art. 94 alin. (8) extinde în mod corespunzător regulile și la accesul personal al acestor participanți.

Dacă ești suspect, inculpat, persoană vătămată, parte civilă sau parte responsabilă civilmente, verifică denumirea exactă din ultimul act. Simpla calitate de [martor](/servicii/avocat-martor) sau de rudă a inculpatului nu îți conferă prin ea însăși acces la întregul dosar.

Consultarea permite studierea actelor, luarea de notițe și obținerea de fotocopii pe cheltuiala solicitantului. Accesul la materialul dosarului diferă de verificarea termenelor de judecată pe portalul instanțelor.

## Unde depui cererea și cât durează?

În [faza de urmărire penală](/servicii/urmarire-penala), identifică parchetul care efectuează sau supraveghează urmărirea. Procurorul stabilește data și durata consultării într-un termen rezonabil și poate delega acest drept organului de cercetare penală.

Dacă dosarul se află la instanță, verifică procedura și programul arhivei. Pentru acces electronic, urmărește instrucțiunile instanței respective. Cererea completată aici nu activează accesul la dosarul electronic.

## Completează online cererea de consultare a dosarului penal

Folosește formularul dacă ești major și soliciți acces pentru tine. Ia numărul dosarului dintr-un act recent. Dacă dosarul a trecut de la poliție la parchet sau instanță, este posibil ca numărul să fie diferit.

{{GEN}}

## Modele de cereri în Word și PDF

### Cerere de consultare a dosarului penal

Folosește acest model dacă vrei să studiezi actele. Poți preciza ce documente te interesează și dacă ai o audiere apropiată.

[Descarcă Word](/documente/consultanta/consultare-dosar-penal.docx) · [Descarcă PDF](/documente/consultanta/consultare-dosar-penal.pdf)

### Cerere de eliberare a copiilor din dosarul penal

Dacă știi ce document îți lipsește, indică denumirea și data lui. Când ai consultat dosarul, adaugă volumul și filele. Solicită informații despre cost și modalitatea în care primești copiile.

[Descarcă Word](/documente/consultanta/copii-dosar-penal.docx) · [Descarcă PDF](/documente/consultanta/copii-dosar-penal.pdf)

## Ce verific atunci când studiez dosarul pentru tine?

Încep cu actele care stabilesc acuzația sau limitele cererii tale. Apoi compar datele din declarații cu documentele, înregistrările și rapoartele tehnice. Notez pentru fiecare neconcordanță unde apare și ce consecință ar putea avea.

Dacă o declarație indică o întâlnire la ora 16, iar documentele de acces arată o intrare la 17, verific întâi data, intrarea folosită și ce anume înregistrează sistemul. Abia apoi putem decide dacă merită formulată [o cerere de probe](/servicii/cereri-memorii-penale). Pentru o întrebare punctuală despre strategia deja propusă, poți cere [o a doua opinie](/servicii/a-doua-opinie-dosar-penal).

## Întrebări frecvente

### Procurorul poate restricționa consultarea?

În urmărirea penală, o poate restricționa motivat dacă accesul ar putea afecta buna desfășurare a anchetei. După punerea în mișcare a acțiunii penale, restricția poate fi dispusă pentru cel mult 10 zile. Cele 10 zile nu reprezintă un termen general de răspuns la cerere.

### Avocatul poate citi declarațiile pe care le-am dat?

Potrivit art. 94 alin. (6), avocatului nu îi poate fi restricționat accesul la declarațiile părții sau ale subiectului procesual principal pe care îl asistă ori îl reprezintă.

### Dacă am copii, mai trebuie să mergi la arhivă?

Depinde de întrebare. Pentru a explica un document poate fi suficientă copia integrală. Pentru verificarea tuturor probelor, trebuie să știm dacă setul primit este complet și actualizat.

## Ce document din dosar îți lipsește?

Spune-mi unde se află cauza, în ce calitate participi și ce vrei să verificăm. În cadrul unei [consultații penale](/servicii/consultanta-juridica-penala) putem stabili dacă ai nevoie de o copie sau de analiza mai multor volume.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 77, 79, 81-83, 94, 95](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Avocat pentru minori](/servicii/avocat-minori)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Redactarea plângerilor penale](/servicii/redactare-plangere-penala)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 06


---

### 07. Redactarea plângerilor penale

- URL /servicii/redactare-plangere-penala
- Title Redactare plângere penală de către avocat - Bogdan Lamatic
- Meta description Ce verific înainte să redactez plângerea penală, cum alegem probele și când pot depune plângerea pentru tine. Află cum stabilim onorariul.

START RO 07

# Redactarea plângerii penale de către avocat

Ai plătit un avans, iar vânzătorul a dispărut. Ai conversațiile, ordinul de plată și o adresă de e-mail. Ce merită să incluzi în plângere și cum explici de ce crezi că ai fost indus în eroare?

Ca [avocat penalist în București](/), verific împreună cu tine cronologia, documentele și termenul în care trebuie să acționezi. Putem conveni să mă ocup doar de redactare sau să te asist și după depunere.

## Ce verific înainte să redactez plângerea?

În exemplul avansului, încep cu mesajele primite înainte de plată. Ce ți-a promis vânzătorul? Ce informații ai verificat ulterior? Dacă ți-a trimis o fotografie a bunului, păstrează conversația în care apare. Simpla întârziere la livrare nu dovedește că vânzătorul te-a înșelat.

Verific apoi dacă este necesară o [plângere prealabilă](/blog/plangere-prealabila). În acest caz, termenul este, de regulă, de 3 luni din ziua în care ai aflat despre săvârșirea faptei. Spune-mi dacă ai dat deja o declarație la poliție și dacă ai primit un număr de înregistrare.

## Ce primești când îmi ceri să redactez plângerea?

- Un document adresat organului competent, cu datele de identificare și calitatea în care formulezi plângerea.
- Descrierea faptelor în ordine cronologică, cu indicarea autorului și a probelor cunoscute.
- Lista anexelor și solicitările privind probele care trebuie obținute, dacă este cazul.

Îți trimit textul pentru verificare înainte de semnare. Dacă nu cunoști identitatea autorului, folosim datele pe care le ai, de exemplu contul în care ai făcut plata.

## Cine semnează și cine depune documentul?

Dacă depui personal plângerea scrisă, o semnezi. Dacă o formulez în numele tău ca mandatar, este necesar un mandat special, iar procura se atașează plângerii. Stabilim separat cine urmărește răspunsul și cine te asistă la audiere.

Pentru recuperarea prejudiciului, verificăm și condițiile constituirii ca parte civilă. Găsești detalii despre [reprezentarea persoanei vătămate](/servicii/reprezentarea-victimelor-in-procese-penale).

## Cât costă redactarea unei plângeri penale?

Contează câte acte trebuie verificate, câte operațiuni trebuie explicate și cât de repede trebuie cerute anumite probe. Îți comunic onorariul și serviciile incluse înainte de a începe redactarea. Dacă preferi să scrii singur documentul, poți folosi gratuit [modelele și formularul online pentru plângerea penală](/blog/plangere-penala).

## Întrebări frecvente

### Poți verifica o plângere scrisă deja de mine?

Da. Compar relatarea cu documentele, verific datele și îți spun ce informații lipsesc sau ce pasaje pot crea confuzie.

### Trebuie să știu articolul din Codul penal?

Nu. Spune-mi ce ai observat direct, ce ai aflat de la alte persoane și ce poți susține cu documente.

### Am depus deja plângerea. Cum adaug o probă?

Pregătește dovada depunerii și documentul nou. Putem formula o [cerere de administrare a probelor](/servicii/cereri-memorii-penale) în care explicăm ce fapt poate fi dovedit.

## Ce s-ar putea pierde dacă mai aștepți?

Dacă există o înregistrare care ar putea fi suprascrisă, spune-mi de la început unde se află și ce interval orar contează. La [prima consultație](/servicii/consultanta-juridica-penala) stabilim ce demers este urgent.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 20, 81, 289, 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [A doua opinie juridică într-un dosar penal](/servicii/a-doua-opinie-dosar-penal)
- [Avocat pentru martori](/servicii/avocat-martor)
- [Avocat pentru minori](/servicii/avocat-minori)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Studiul dosarului penal](/servicii/studiu-dosar-penal)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 07


---

### 08. Cereri și memorii în dosare penale

- URL /servicii/cereri-memorii-penale
- Title Cerere de probe și memoriu către procuror - Modele și avocat
- Meta description Când depui o cerere de administrare a probelor și când este util un memoriu? Vezi exemple de formulare și descarcă modelele editabile pentru dosarul penal.

START RO 08

# Cereri și memorii în dosare penale

Vrei ca procurorul să obțină înregistrarea unei camere video sau să verifice de ce orele din două declarații nu coincid? În primul caz ai nevoie de o cerere precisă privind proba. În al doilea poate fi util un memoriu care pune declarațiile în context.

Ca [avocat de drept penal în București](/), te ajut să alegi cui îi adresăm documentul, ce solicităm și cu ce acte susținem cererea.

## Ce document îți este util?

### Cerere de administrare a probelor

Arată ce fapt trebuie lămurit, prin ce mijloc și unde poate fi găsită proba. În loc să ceri toate imaginile dintr-o intersecție, indică adresa, sensul de deplasare, data, intervalul și ce anume se poate vedea.

De exemplu, „Solicit obținerea imaginilor surprinse de camera de la intrarea în depozit la 12 mai, între orele 14.00 și 14.30, pentru a verifica ora la care autoturismul a părăsit incinta.”

Dacă imaginile riscă să fie șterse, semnalează urgent acest lucru. Potrivit art. 100 CPP, admiterea sau respingerea cererii trebuie motivată.

[Descarcă Word](/documente/consultanta/administrare-probe.docx) · [Descarcă PDF](/documente/consultanta/administrare-probe.pdf)

### Memoriu adresat procurorului

Un memoriu îți permite să explici ce rezultă din mai multe acte citite împreună. Identifică fiecare document prin dată și, dacă ai acces la dosar, prin volum și filă. Separă constatările de concluziile tale. La final, precizează ce soliciți procurorului.

Dacă nu ai văzut declarația la care vrei să te referi, verifică mai întâi cum poți cere [consultarea dosarului și copii](/servicii/studiu-dosar-penal).

[Descarcă Word](/documente/consultanta/memoriu-procuror.docx) · [Descarcă PDF](/documente/consultanta/memoriu-procuror.pdf)

## Când trebuie să alegi altă procedură?

Dacă vrei să sesizezi pentru prima dată o faptă care te-a vătămat, vezi cum te pot ajuta cu [redactarea plângerii penale](/servicii/redactare-plangere-penala). Dacă ai primit o soluție de clasare, verifică imediat data comunicării și procedura de contestare. Un memoriu generic nu îți garantează respectarea termenului pentru plângere.

În [camera preliminară](/servicii/camera-preliminara) putem ridica probleme de legalitate privind administrarea probelor. Pentru [judecata în primă instanță](/servicii/judecata-prima-instanta) pregătim și cererile privind probele necesare pentru lămurirea faptelor.

## Întrebări frecvente

### Pot cere audierea unui martor dacă nu știu adresa lui?

Indică datele pe care le cunoști, cum poate fi identificat și ce a perceput direct. Menționează, de exemplu, unde lucra în ziua incidentului.

### Pot depune un memoriu împreună cu o cerere de probe?

Da. Formulează fiecare solicitare distinct, astfel încât să fie clar ce demers ceri pentru fiecare probă.

### Cum dovedesc că am depus anexele?

Numerotează anexele, enumeră-le în document și păstrează exemplarul depus împreună cu dovada înregistrării sau a expedierii.

## Ce vrei să demonstrezi prin documentul pe care îl ai?

Spune-mi în ce fază este dosarul și ce aspect a rămas neclar. Putem stabili într-o [consultație juridică penală](/servicii/consultanta-juridica-penala) ce cerere merită formulată și când.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 81, 83, 97, 100, 336-340, 342, 374](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [A doua opinie juridică într-un dosar penal](/servicii/a-doua-opinie-dosar-penal)
- [Avocat pentru martori](/servicii/avocat-martor)
- [Avocat pentru minori](/servicii/avocat-minori)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 08


---

### 09. Consultanță juridică penală online

- URL /servicii/consultanta-penala-online
- Title Consultație online cu avocat penalist - Bogdan Lamatic
- Meta description Ai un dosar penal în România și ești în alt oraș sau în străinătate? Află cum stabilim consultația, ce acte sunt utile și când e necesară prezența ta.

START RO 09

# Consultanță juridică penală online

Ești în străinătate și ai primit în România o citație la adresa părinților? Spune-mi data la care a ajuns documentul, când ai aflat despre el și când trebuie să te prezinți. Dacă termenul este apropiat, menționează-l în primul mesaj.

Poți discuta cu mine, ca [avocat penalist în București](/), despre un dosar din România chiar dacă te afli în alt oraș sau în altă țară. Stabilim în prealabil ora, modalitatea de comunicare și actele necesare.

## Cum programezi o consultație la distanță?

1. Sună-mă sau scrie-mi pentru programare. Spune-mi în ce țară te afli și în ce interval poți vorbi. Precizăm ora României și ora locală.
2. Verific dacă pot prelua solicitarea. Înainte de a primi detalii confidențiale, îți spun ce date sunt necesare pentru verificarea unui posibil conflict de interese.
3. Stabilim dacă discutăm telefonic sau prin apel video, cum îmi transmiți documentele și care este onorariul pentru analiza solicitată.
4. În timpul discuției, verificăm actele relevante și stabilim ce poți face de la distanță, ce pot face eu în baza mandatului și ce impune prezența ta.

## Ce acte pregătești înainte de apel?

Dacă ai primit o citație, ai nevoie de toate paginile și de dovada comunicării. Dacă ai primit o hotărâre, verifică dacă ai și motivarea. Pentru o [a doua opinie](/servicii/a-doua-opinie-dosar-penal), notează întrebarea asupra căreia vrei să mă pronunț și ce decizie trebuie să iei.

Evită să trimiți întregul dosar prin primul mesaj. Alege un loc în care poți vorbi fără să fii auzit. Dacă dorești să participe o rudă sau un interpret, discutăm acest lucru înaintea apelului.

## Consultația online poate înlocui prezentarea la poliție?

Consultația cu avocatul nu modifică obligațiile din citație. Dacă nu poți ajunge la data indicată, verificăm motivul, documentele justificative și cum anunțăm autoritatea. Până la confirmarea unei schimbări, ține cont de data comunicată.

Dacă nu înțelegi limba în care este redactat documentul, vezi și informațiile despre [asistența pentru cetățeni străini în România](/servicii/avocat-cetateni-straini).

## Întrebări frecvente

### Pot programa o discuție pentru o rudă?

Poți stabili primul contact. Înainte de a discuta detalii despre dosarul rudei tale, clarific pe cine asist și ce informații îți pot comunica.

### Este gratuită întreaga consultație video?

Gratuitatea privește prima discuție telefonică și analiza preliminară a actelor. Pentru analiza aprofundată stabilim în prealabil ce include consultația și cât costă.

### Pot primi o opinie scrisă după apel?

Spune-mi înainte de programare dacă ai nevoie de un răspuns scris. Stabilim întrebările, documentele pe care le verific, termenul și onorariul.

## În ce interval poți vorbi?

Comunică-mi fusul orar și data următoarei audieri. Dacă încă nu știi de ce serviciu ai nevoie, vezi [ce putem clarifica la prima discuție](/servicii/consultanta-juridica-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, art. 10, 12, 89, 90, 96, 120](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Statutul profesiei de avocat](https://unbr.ro/statutul-profesiei-de-avocat/)

## Servicii conexe

- [Avocat pentru martori](/servicii/avocat-martor)
- [Avocat pentru minori](/servicii/avocat-minori)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Studiul dosarului penal](/servicii/studiu-dosar-penal)
- [Redactarea plângerilor penale](/servicii/redactare-plangere-penala)
- [Cereri și memorii în dosare penale](/servicii/cereri-memorii-penale)
- [Asistență juridică penală pentru companii](/servicii/asistenta-penala-companii)

END RO 09


---

### 10. Asistență juridică penală pentru companii

- URL /servicii/asistenta-penala-companii
- Title Avocat pentru companii în dosare penale - Bogdan Lamatic
- Meta description Firma a primit o solicitare de documente sau are loc o percheziție? Află cine reprezintă societatea și când administratorul are nevoie de apărare separată.

START RO 10

# Asistență juridică penală pentru companii

Societatea a primit o solicitare de documente, iar administratorul a fost citat personal. Înainte să pregătim un răspuns comun, verificăm cui îi este adresat fiecare act și în ce calitate este chemată fiecare persoană.

Ca [avocat de drept penal în București](/), pot analiza obligațiile societății, documentele solicitate și eventualele conflicte dintre interesele firmei și cele ale administratorilor ori angajaților.

## Ce faci dacă firmei i se cer documente?

Identifică autoritatea, numărul dosarului, perioada vizată, categoriile de documente și termenul indicat. Desemnează persoanele care pot localiza contractele, evidențele contabile și corespondența relevantă. Păstrează fișierele originale și evidența documentelor predate.

Dacă solicitarea privește o tranzacție, verificăm împreună cine a negociat-o, cine a aprobat plata și ce documente confirmă livrarea. Pentru dosarele privind operațiuni comerciale sau financiare, vezi și secțiunea despre [criminalitatea economică](/servicii/criminalitate-economica).

## Are loc o percheziție la sediu?

Anunță reprezentantul societății și avocatul. Nu împiedica activitatea organelor judiciare. Păstrează datele și sistemele în starea în care se află. Nu șterge conversații și nu modifica documente. Dacă sunt ridicate echipamente folosite zilnic, identifică-le și verifică modul în care sunt consemnate în procesul-verbal.

Vezi ce pot urmări în timpul unei [percheziții la sediul firmei](/servicii/perchezitie-domiciliara).

## Când poate răspunde penal societatea?

Art. 135 din Codul penal privește infracțiunile săvârșite în realizarea obiectului de activitate, în interesul ori în numele persoanei juridice. Legea prevede excepții pentru stat și autoritățile publice, precum și un regim distinct pentru anumite activități ale instituțiilor publice.

Pentru o societate comercială, verificăm cum a fost luată decizia, ce atribuții avea fiecare persoană și ce controale au funcționat efectiv. Răspunderea societății nu exclude răspunderea persoanei fizice care a contribuit la săvârșirea aceleiași fapte.

## Cine reprezintă firma în procesul penal?

În principiu, societatea participă prin reprezentantul legal. Dacă acțiunea penală a fost pusă în mișcare și împotriva acestuia pentru aceeași faptă sau pentru fapte conexe, societatea își numește un mandatar potrivit art. 491 CPP.

Separat, verific dacă pot asista persoanele implicate fără conflict de interese. Dacă administratorul atribuie decizia unui angajat, iar angajatul invocă instrucțiunile primite, fiecare poate avea nevoie de consiliere separată.

## Întrebări frecvente

### Firma trebuie să fie suspectă ca să primească o solicitare de acte?

Nu. Poate deține documente relevante pentru o anchetă privind alte persoane. Verificăm ce scrie în solicitare înainte de a trage concluzii.

### Avocatul firmei îl asistă automat și pe angajatul citat?

Nu. Mandatul societății privește interesele acesteia. Angajatul poate cere separat [asistență la audierea ca martor](/servicii/avocat-martor).

### Ce facem dacă firma a suferit o pagubă?

Identificăm cine poate acționa în numele societății, păstrăm probele și evaluăm prejudiciul. Putem pregăti [plângerea penală a societății](/servicii/redactare-plangere-penala) și documentele necesare pentru solicitarea despăgubirilor.

## Ce act a primit compania și când expiră termenul?

Pentru [prima discuție despre dosar](/servicii/consultanta-juridica-penala), precizează funcția ta, cine este destinatarul actului și dacă există o măsură în curs. Stabilim apoi cine poate acorda mandatul și ce documente trebuie analizate cu prioritate.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 94, 159, 170, 489, 491, 493](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Codul penal, art. 135](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Statutul profesiei de avocat](https://unbr.ro/statutul-profesiei-de-avocat/)

## Servicii conexe

- [A doua opinie juridică într-un dosar penal](/servicii/a-doua-opinie-dosar-penal)
- [Avocat pentru minori](/servicii/avocat-minori)
- [Schimbarea avocatului](/servicii/schimbare-avocat)
- [Studiul dosarului penal](/servicii/studiu-dosar-penal)
- [Cereri și memorii în dosare penale](/servicii/cereri-memorii-penale)
- [Consultanță juridică penală online](/servicii/consultanta-penala-online)

END RO 10

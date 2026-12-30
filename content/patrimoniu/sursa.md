# Lovable | Infracțiuni contra patrimoniului | RO

Implementează integral acest document pe avocatpenalbucuresti.ro. Publică toate cele 10 pagini în aceeași versiune de producție, prin fluxul Netlify folosit pentru Executarea pedepselor și reabilitare. Paginile sunt publice, LIVE și indexabile. Nu le lăsa în preview sau draft. Dacă nu ai acces la publicare, precizează acest lucru și separă rezultatele de build de verificările pe domeniul principal.

## 1. Reguli editoriale și de implementare

- Fișierul conține instrucțiuni, configurări și conținut. Publică numai textele indicate pentru casetă, linkurile editoriale din paginile vechi și blocurile delimitate START RO / END RO. Nu afișa marcajele, identificatorii, tabelele tehnice sau instrucțiunile. Transformă Markdown în HTML semantic. Redă textele integral, inclusiv întrebările, paragrafele, listele și linkurile. Nu scurta conținutul și nu adăuga texte comerciale.
- Folosește template-ul RO pentru /servicii/aparare-instanta-penala și /servicii/apel-penal, componentele comune și stilurile existente. Reutilizează registrul de servicii, mecanismul de prerandare și generatoarele existente. Nu edita manual doar HTML-ul compilat. Nu modifica paginile EN. Nu crea URL-uri pentru sinonime, modele, etape sau variante geografice.
- Fiecare pagină are un main, un H1, apoi exact cele două paragrafe introductive. Butonul vizibil imediat sub introducere este „Sună-mă acum - +40 745 506 443” cu href="tel:+40745506443". Sub acesta, „Mă ocup personal de dosar”. Reutilizează profilul, fotografia și datele profesionale existente. În blocul de profil, numele „Avocat Bogdan Lamatic” trimite la /despre-mine. Păstrează harta în zona dedicată locației. Nu adăuga rezultate, clienți, cifre, tarife sau promisiuni. Nu introduce recenzii statice.
- Păstrează H2 și H3 exact la nivelurile indicate. Grupează vizual situațiile de sub primul H2 al pilonului ca pe pagina despre apărarea în instanță. FAQ se afișează deschis, cu fiecare întrebare H3 urmată de răspuns în HTML, în stilul actual. Nu duplica întrebările cu un alt modul.
- Ultima secțiune de contact din fiecare text este H2. După paragraful său, inserează o singură dată „Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale.” Apoi butoanele „Sună-mă acum” și „Scrie-mi pe WhatsApp” cu tel:+40745506443 și https://wa.me/40745506443. Nu dubla CTA-urile prin montarea simultană a unui bloc generic. Păstrează bara mobilă și mecanismul de consimțământ. Nu precompleta WhatsApp cu date de dosar și nu trimite informații sensibile în analytics.
- În „Temeiuri legale și surse” afișează lista din fiecare bloc. Portalul Legislativ este sursa oficială. Sub listă afișează „Informațiile sunt generale. Încadrarea juridică, termenele și limitele de pedeapsă depind de fapte, de actele dosarului și de legea aplicabilă.” Nu afișa o dată fictivă de verificare profesională. Dacă observi o modificare legislativă, raporteaz-o punctual pentru verificare de către avocat.
- Pentru fiecare subpagină, după surse, afișează „Servicii conexe” cu lista dată. Pe pilon, cele nouă proceduri sunt deja legate în text. Nu le repeta la final. Toate linkurile interne se deschid în aceeași filă, cu href real inclus în HTML, fără UTM, nofollow, sponsored sau ugc. Păstrează stilul actual fără a îngroșa automat ancorele.
- Exemplele de calcul, situațiile de fapt și cifrele din exemple au rol ilustrativ. Nu le prezenta ca dosare ale cabinetului. Nu transforma exemplele în spețe reale.
- Păstrează H2, H3, textele, cifrele și ancorele. Corectează orice eroare tehnică de randare fără a schimba textul juridic. Înainte de lansare verifică forma în vigoare a articolelor. Semnalează diferențele pentru avocat, fără a pretinde că Bogdan a aprobat conținutul sau formulele.

## 2. Casetă, meniu, adresare

Pachetul ZIP conține acest document, două module JavaScript și patru fișiere descărcabile. Nu publica fișierul de instrucțiuni sau testul. Nu afișa marcajele {{CALC}} ori {{GHID}}. Montează în locul lor interfețele descrise la punctul 4. Fiecare bloc START RO este precedat de trei valori de configurare, în ordine URL relativ, title și meta description.

În /servicii, la H2 „Alte cauze penale”, inserează imediat după „Infracțiuni contra persoanei”, înainte de „Malpraxis medical”, o casetă în stilul actual. Titlu H3 cu link către pilon, apoi lista celor nouă linkuri, în ordinea de mai jos. Folosește stilul casetei Executarea pedepselor și reabilitare, două coloane la lățime suficientă și una pe mobil. Fără linkuri imbricate. Nu muta Înșelăciunea sau Delapidarea din categoriile existente.

### [Infracțiuni contra patrimoniului](/servicii/infractiuni-contra-patrimoniului)

- [Furt și furt calificat](/servicii/furt)
- [Furt în scop de folosință](/servicii/furt-in-scop-de-folosinta)
- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Abuz de încredere](/servicii/abuz-de-incredere)
- [Tăinuire](/servicii/tainuire)
- [Distrugere](/servicii/distrugere)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

În dropdownul Servicii pe desktop și în meniul mobil RO inserează numai linkul pilonului, imediat după „Infracțiuni contra persoanei” sau la finalul listei de categorii dacă reperul lipsește. În footerul RO, la „Arii de practică”, o singură apariție a pilonului. Folosește aceeași sursă de date și verifică deduplicarea după URL normalizat. Activează vizual categoria pentru toate cele zece rute. Păstrează focusul vizibil, deschiderea cu tastatura și închiderea prin Escape. Verifică să se poată derula până la ultimul element pe mobil.

## 3. SEO și legături între pagini

- Rute plate cu slash inițial, fără slash final. Același canonical absolut HTTPS fără www în sursă, DOM, og:url și sitemap. Generează metadatele sociale prin template, titluri exacte fără sufix suplimentar, fără meta keywords. Publicare index,follow cu HTTP 200 direct la reîncărcare, fără blocaje robots sau X-Robots-Tag pe pagini. Nu crea rute pentru variantele calificate. Furtul simplu și calificat au adresa unică /servicii/furt. Nu inventa redirecturi de la URL-uri nepublicate.
- Numai RO în această etapă. Folosește html lang="ro" și inLanguage="ro-RO". Nu inventa perechi EN. Păstrează mecanismul actual pentru paginile fără traducere, fără hreflang en către homepage, /en/services sau rute inexistente. Nu prezenta o pagină generică drept traducere. Nu schimba hreflang pe perechile existente.
- Breadcrumbs vizibile: Acasă → Servicii → Infracțiuni contra patrimoniului → eticheta paginii. Pe pilon oprește traseul la categorie. Folosește /, /servicii și URL-ul pilonului. Ultimul element este pagina curentă. Folosește aceleași etichete și poziții în BreadcrumbList, URL-uri absolute.
- Reutilizează generatorul de date structurate RO. Un singur script application/ld+json în head, @context https://schema.org și un singur @graph, la acces direct și după navigare. WebPage (#webpage) cu url, name, description, inLanguage, isPartOf, publisher, breadcrumb și mainEntity. Service (#service) cu url, name, serviceType, description, provider și mainEntityOfPage. Legături reciproce WebPage-Service prin @id. BreadcrumbList (#breadcrumb) cu poziții de la 1. Reutilizează WebSite https://avocatpenalbucuresti.ro/#website, LegalService https://avocatpenalbucuresti.ro/#legalservice și Person https://avocatpenalbucuresti.ro/despre-mine#person. Provider și publisher trimit la cabinet. Folosește datele centrale, păstrează name și alternateName. Nu genera alte firme, sedii, review-uri, note, tarif zero sau FAQPage suplimentar.
- În /servicii actualizează CollectionPage și ItemList în ordinea vizibilă a casetelor, inclusiv H3 cu link înainte de bullets. /harta-site trebuie să corespundă exact cu sitemap.xml minus propria adresă. Reconstruiește contorul, pozițiile consecutive și numberOfItems. Include doar adresele canonice HTML, o singură dată. Actualizează lastmod numai la paginile modificate efectiv. Dacă inventarul nu s-a schimbat între timp, /servicii trece de la 86 la 96, /harta-site de la 198 la 208 și sitemap.xml de la 199 la 209. Păstrează /en/services și /en/sitemap neschimbate. Calculează valorile din date.
- Nu marca serviciul drept aplicație. Nu publica informații despre utilizator în schema.org, URL, loguri sau evenimente. Linkurile din cele zece texte sunt obligatorii, inclusiv cele din FAQ. Fiecare pagină leagă celelalte nouă prin text și, unde este cazul, prin lista complementară. Pentru fiecare pagină păstrează și linkul contextual către homepage, separat de logo și breadcrumbs.

## 4. Instrumente

Reutilizează aspectul calculatoarelor din Executarea pedepselor și reabilitare. Importă instrumente/patrimoniu.mjs sau transpune-l fidel în TypeScript, cu testele aferente. Niciun calcul pe server, fără cookies, storage, parametri URL, apeluri de rețea ori telemetrie a răspunsurilor. Starea se elimină la schimbarea rutei. Păstrează textul explicativ și tabelul în HTML prerandat. Nu monta un H2 suplimentar în componentă.

### {{CALC}} pe /servicii/furt și /servicii/furt-in-scop-de-folosinta

- Pe prima pagină setează mod normal, pe a doua vehicul. Afișează eticheta curentă din moduri, fixă, vizibilă. Linkul contextual între pagini permite schimbarea situației. Nu aplica reducerea de două ori. Art. 230 alin. (2) privind terminalele de comunicații nu intră în calculator.
- Adaugă select „Încadrarea de bază din act”, gol implicit, placeholder „Alege articolul și alineatul”, apoi variante și opțiunea „Nu știu / alt articol” cu valoare goală. La vehicul cere articolul la care trimite art. 230 alin. (1). Afișează condițiile în ordinea din modul, fără selecții implicite. Fiecare grup folosește fieldset și legend, Da, Nu, Nu știu, mapate la true, false, null. Nicio bifă implicită.
- „Calculează limitele” apelează calculeaza({baza, mod, raspunsuri}). Afișează integral mesaj. La status manual nu afișa cifre calculate. La interval afișează mesajul o singură dată, inclusiv alternativa amenzii unde e cazul. Nu calcula pedepse concrete, sancțiuni pentru minori, tentative, recidivă, concurs, reduceri procedurale, suspendare, amenzi sau zile de detenție.
- Sub fiecare calculator, vizibil permanent, scrie „Calculul este orientativ și privește o singură faptă consumată, comisă de un adult. Pentru alte situații, verifică încadrarea și legea aplicabilă împreună cu un avocat.”
- Teste în luni, în ordinea art. 228, art. 229 alin. (1), (2), (3). Normal 6–36, 12–60, 24–84, 36–120. Vehicul 4–24, 8–40, 16–56, 24–80. Amenda este alternativă numai la baza 228. Orice condiție negativă, incertă sau omisă oprește calculul. Pentru o pagubă de exact 2.000.000 lei pragul nu este depășit, pentru 2.000.001 lei calculul se oprește.

### {{GHID}} numai pe /servicii/furt

Randează cele nouă întrebări din intrebari în grupuri radio separate, aceeași mapare, fără preselectare. Buton „Verifică împrejurările” apelează orienteaza cu un obiect cheie-răspuns. Omisiunea rămâne undefined. Afișează mesajul și, doar pentru alternativa, adaugă link „Vezi pagina despre …” folosind eticheta relevantă și /servicii/ urmat de slug din modul. Nu precompleta calculatorul din rezultat. Nu sugera că utilizatorul este vinovat. La ambele instrumente, schimbarea unui răspuns șterge imediat rezultatul vechi. „Reia” resetează toate răspunsurile și mută focusul la primul control. Regiune de rezultat aria-live polite, fără a depinde numai de culoare. Rulează node instrumente/test.mjs și testează suplimentar interfața reală.

### Modele și termen

- Cinci modele, zece linkuri directe. Pentru furt, abuz-incredere și distrugere reutilizează cele șase fișiere publice existente fără a le rescrie. „Vezi modelul pentru completare online” deschide secțiunea corectă din articol, unde există butonul de pornire. Verifică și saltul după hidratare. Nu porni automat formularul și nu modifica izolarea, numărul de modele din blog sau trackingul.
- Copiază integral documente/plangeri din arhivă sub public/documente/plangeri pentru cele două modele noi. Nu suprascrie alte fișiere din director. Folosește exact fișierele furnizate, inclusiv diacritice, paginare și câmpuri. Nu genera alte versiuni. Pentru acestea oferă doar Word și PDF. Linkurile din pagini către calculatorul termenului trimit la instrumentul existent din /blog/plangere-prealabila. Nu crea un calculator de termen separat și nu stabili automat data de început.
- Linkuri a href cu download și numele complet. Servește fișierele înainte de fallback SPA cu status 200, Content-Disposition attachment, X-Robots-Tag noindex limitat la fișiere, application/pdf sau application/vnd.openxmlformats-officedocument.wordprocessingml.document. Verifică prin GET real și click, inclusiv pe mobil. Deschide DOCX și PDF, verifică semnătura PK sau %PDF, începutul și sfârșitul, absența paginilor goale, suprapunerilor și textului tăiat. Nu trimite datele completate către site.

## 5. Linkuri editoriale din paginile existente

Inserează o dată, la finalul secțiunii indicate, înaintea următorului titlu de același nivel sau superior. În fișele de model pune fraza după explicații, înaintea butoanelor. Păstrează restul textului și verifică dacă fraza sau linkul echivalent există deja. Nu modifica documentele sau textul generatorului.

- /servicii/criminalitate-economica, „Tipuri de infracțiuni economice pe care le apăr” — Dacă dosarul privește administrarea ori restituirea unor bunuri, verific și regulile privind [infracțiunile contra patrimoniului](/servicii/infractiuni-contra-patrimoniului).
- /servicii/reprezentarea-victimelor-in-procese-penale, „Ce despăgubiri poți obține” — În dosarele privind [infracțiuni contra patrimoniului](/servicii/infractiuni-contra-patrimoniului), separăm valoarea bunurilor recuperate de pierderea pe care o mai ai de acoperit.
- /blog/plangere-penala, #model-furt — Dacă un obiect a dispărut, împrejurările în care l-ai văzut ultima dată pot ajuta la diferențierea între [furt](/servicii/furt) și [însușirea bunului găsit](/servicii/insusirea-bunului-gasit).
- /servicii/conducere-fara-permis, „Ce analizez imediat în dosarele de conducere fără permis” — Dacă proprietarul susține că ai luat mașina fără acordul lui, analizăm separat și un posibil [furt în scop de folosință](/servicii/furt-in-scop-de-folosinta).
- /servicii/loviri-vatamare-corporala, „Ce analizez imediat” — Dacă agresiunea a avut legătură cu luarea sau păstrarea unui bun, verific și condițiile în care poate exista [tâlhărie](/servicii/talharie).
- /servicii/santaj-hartuire, „Șantaj sau simplă amenințare?” — Dacă amenințarea a fost folosită pentru a lua un bun pe loc, trebuie analizată și diferența față de [tâlhărie](/servicii/talharie).
- /blog/plangere-penala, #model-abuz-incredere — Vezi ce trebuie să poți dovedi într-un dosar de [abuz de încredere](/servicii/abuz-de-incredere) despre scopul predării și obligația de restituire.
- /servicii/inselaciune-frauda, „Ce analizez într-un dosar de înșelăciune” — Dacă bunul a fost predat pentru un anumit scop și disputa a apărut abia la restituire, verific dacă este vorba despre [abuz de încredere](/servicii/abuz-de-incredere).
- /servicii/inselaciune-frauda, „Ce documente trebuie să-mi trimiți” — Dacă ai cumpărat un obiect despre care afli că ar proveni dintr-o infracțiune, păstrează anunțul și conversațiile cu vânzătorul. Pot conta într-un dosar de [tăinuire](/servicii/tainuire).
- /blog/plangere-penala, #model-distrugere — Dacă paguba a apărut după mutarea unui gard, descrie separat deteriorarea bunului și ocuparea terenului. Pot fi relevante atât [distrugerea](/servicii/distrugere), cât și [tulburarea de posesie](/servicii/tulburare-de-posesie).
- /blog/plangere-prealabila, „Pentru ce infracțiuni este necesară plângerea prealabilă?” — Găsești modele de plângere prealabilă și pentru [tulburare de posesie](/servicii/tulburare-de-posesie) și [gestiune frauduloasă](/servicii/gestiune-frauduloasa).
- /servicii/delapidare, „Ce analizez imediat într-un dosar de delapidare” — Dacă acuzația privește o decizie de administrare care ar fi provocat o pagubă, verific și în ce măsură poate fi vorba despre [gestiune frauduloasă](/servicii/gestiune-frauduloasa).

## 6. Recepție și publicare

1. Rulează tipurile, testele, build și prerandarea. Verifică fără JavaScript toate cele zece H1, introducerile, tabelele, întrebările, ancorele și descărcările. Fără dubluri de main, H1 sau JSON-LD. Verifică toate destinațiile și fragmentele interne din sursă și după navigare SPA.
2. În Playwright și Chromium testează la 390 și 1440 px, tastatură, axe-core, scroll, meniu, footer, selectoare, resetare, butoanele de contact, documentele și navigarea înainte/înapoi. Fără scroll orizontal pe pagină. Tabelul poate derula în container. Verifică să nu fie acoperite controalele de bara fixă.
3. Validează JSON-LD în Schema.org Validator și breadcrumbs în Google Rich Results Test dacă sunt accesibile. Separă testele locale de cele externe. Verifică rutele RO fără pereche, pagina /servicii, ambele hărți HTML și XML, paginile EN existente, plus descărcările din articolul inițial.
4. După deploy repetă pe domeniul principal. Raportează URL, status, canonical, H1, numărul linkurilor unice către celelalte pagini din grup, schema și sitemap pentru fiecare rută. Verifică 90 de perechi direcționate între pagini în corp și Servicii conexe, fără meniu, breadcrumb ori footer. Confirmă separat cele 15 legături editoriale de la punctul 5, opt intervale, blocările, ghidul și zece descărcări. Notează explicit orice verificare neexecutată. Nu confunda indexabilitatea cu indexarea efectivă în Google.

## 7. Configurări și texte pentru cele zece rute

---

### RO 00 | Infracțiuni contra patrimoniului

- /servicii/infractiuni-contra-patrimoniului
- Avocat infracțiuni contra patrimoniului București - Bogdan Lamatic
- Ai fost acuzat de furt, tâlhărie sau distrugere? Află ce probe contează, când este necesară plângerea prealabilă și cum poți cere despăgubiri.

START RO 00

# Avocat pentru infracțiuni contra patrimoniului în București

Cine avea bunul înainte să dispară? Îl primise pentru a-l folosi, trebuia să îl păstreze sau l-a luat fără permisiune? Răspunsurile mă ajută să înțeleg ce s-a întâmplat, chiar dacă nu cunoști denumirea infracțiunii.

Sunt [Bogdan Lamatic, avocat penalist în București](/). Dacă ai primit o citație, verific în ce calitate ești chemat. Dacă ai suferit o pagubă, îți explic ce probe merită păstrate imediat și în ce termen poți depune plângerea.

## Care dintre situații se apropie de a ta?

### Un bun a dispărut sau a fost luat fără acord

Dacă lipsește un obiect din locuință, magazin sau mașină, notează când l-ai văzut ultima dată și cine avea acces la el. Pentru [furt și furt calificat](/servicii/furt) contează inclusiv locul, momentul și modul în care a fost luat bunul.

Dacă este vorba despre un vehicul luat pentru o deplasare și apoi restituit, verific dacă există indicii de [furt în scop de folosință](/servicii/furt-in-scop-de-folosinta). Dacă persoana a primit obiectul din greșeală sau l-a găsit, se aplică reguli distincte privind [însușirea bunului găsit](/servicii/insusirea-bunului-gasit).

### Au existat amenințări sau violențe

Spune-mi în ce ordine s-au petrecut lucrurile. Violența poate fi relevantă pentru [tâlhărie](/servicii/talharie) chiar și după luarea bunului, de exemplu dacă persoana a folosit-o pentru a scăpa.

### Ai predat bunul sau ai încredințat cuiva administrarea lui

Un autoturism dat temporar și nerestituit poate ridica problema unui [abuz de încredere](/servicii/abuz-de-incredere). Dacă paguba s-a produs în cursul administrării bunurilor tale, verific atribuțiile persoanei și condițiile în care poate exista [gestiune frauduloasă](/servicii/gestiune-frauduloasa).

Dacă ai făcut plata pe baza unei informații false, păstrează oferta și conversațiile anterioare transferului. Acestea mă ajută să verific dacă există indicii de [înșelăciune](/servicii/inselaciune-frauda).

### Bunul a fost deteriorat sau terenul a fost ocupat

Pentru o acuzație de [distrugere](/servicii/distrugere), compar starea bunului înainte și după incident. Pentru [tulburare de posesie](/servicii/tulburare-de-posesie), mă interesează cine folosea efectiv imobilul și cum s-a produs ocuparea.

### Ai cumpărat un bun căutat de poliție

Păstrează anunțul, dovada plății și discuțiile cu vânzătorul. [Tăinuirea](/servicii/tainuire) este o infracțiune contra înfăptuirii justiției. O prezint aici pentru că poate apărea în același dosar cu furtul bunului.

## Ce verific înainte de prima audiere?

- Ce scrie în citație, cine a emis-o și când trebuie să te prezinți.
- Care este ultimul moment asupra căruia persoanele implicate sunt de acord.
- Ce se poate verifica independent prin acte, plăți, imagini sau martori.
- Ce înregistrări riscă să fie suprascrise și cui îi putem cere păstrarea lor.

Dacă ești chemat la [audiere la poliție sau la parchet](/servicii/audiere-politie-parchet), îți explic drepturile pe care le ai în calitatea comunicată și pregătim documentele pe care le poți prezenta.

## Cum ceri recuperarea prejudiciului?

Separăm bunurile pe care le poți identifica și solicita înapoi de pierderile pentru care ceri bani. Pentru fiecare sumă îți cer documentul din care rezultă și explicația legăturii cu fapta.

Dacă vrei despăgubiri în procesul penal, discutăm [constituirea ca parte civilă](/servicii/reprezentarea-victimelor-in-procese-penale). În principiu, o poți face până la începerea cercetării judecătorești. Trebuie să indici natura și întinderea pretențiilor, motivele și probele. Simpla menționare a pagubei într-o sesizare poate fi insuficientă.

## Întrebări frecvente

### Pot face plângere dacă nu știu cine este autorul?

Da. Descrie fapta, ce ai observat și ce probe cunoști. Poți folosi un [model de plângere penală](/blog/plangere-penala) și poți preciza că autorul este necunoscut.

### Am întotdeauna 3 luni ca să depun plângerea?

Termenul de 3 luni privește [plângerea prealabilă](/blog/plangere-prealabila) și curge, de regulă, din ziua în care ai aflat despre săvârșirea faptei. Regula se aplică doar când legea cere această plângere. Există și situații speciale privind persoana de la care începe să curgă termenul.

### Ce se întâmplă dacă bunul a fost restituit?

Verific dacă a rămas o pagubă, ce s-a declarat la predare și ce efect poate avea înțelegerea dintre părți. Restituirea bunului nu închide automat dosarul.

## Ai o citație sau vrei să reclami o faptă?

Spune-mi ce bun este implicat, când ai aflat ce s-a întâmplat și dacă ai primit un document de la poliție ori de la parchet.

## Temeiuri legale și surse

- [Codul penal, art. 228, 231, 233, 238, 242, 243, 244, 253, 256, 270](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 20, 289, 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)

END RO 00

---

### RO 01 | Furt și furt calificat

- /servicii/furt
- Avocat furt și furt calificat București - Pedepse și calculator
- Verifică diferența dintre furt simplu și calificat, limitele de pedeapsă și ce contează la prima abatere. Descarcă modelul de plângere pentru furt.

START RO 01

# Avocat pentru furt și furt calificat în București

Ai fost oprit la ieșirea dintr-un magazin sau ai primit o citație pentru furt? Dacă ai documentul la îndemână, caută numărul articolului și alineatul. Diferența dintre art. 228 și art. 229 poate schimba semnificativ limitele de pedeapsă.

Ca [avocat penalist în București](/), verific ce arată înregistrarea integrală, ce s-a consemnat la fața locului și ce susține fiecare persoană despre momentul luării bunului.

## Care este diferența dintre furt simplu și furt calificat?

Pentru furt, art. 228 cere luarea unui bun mobil aflat în posesia sau detenția altcuiva, fără acordul acelei persoane, cu scopul de a ți-l însuși pe nedrept. Dacă se dovedește și una dintre împrejurările prevăzute de art. 229, fapta poate constitui furt calificat.

Valoarea redusă a bunului nu exclude o faptă calificată. Un obiect scump poate face obiectul unui furt simplu, iar modul în care a fost luat un obiect ieftin poate schimba încadrarea.

## Ce pedeapsă prevede Codul penal pentru furt?

| Încadrare | Exemple | Limite de bază |
|---|---|---|
| Art. 228 | Furt simplu | 6 luni până la 3 ani de închisoare sau amendă |
| Art. 229 alin. (1) | Noaptea, în transportul în comun, prin efracție sau prin scoaterea din funcțiune a alarmei | 1 până la 5 ani de închisoare |
| Art. 229 alin. (2) | Prin violare de domiciliu ori de sediu profesional sau având asupra sa o armă | 2 până la 7 ani de închisoare |
| Art. 229 alin. (3) | Anumite componente ale rețelelor electrice sau ale sistemelor de irigații | 3 până la 10 ani de închisoare |

Exemplele nu acoperă toate ipotezele. Pentru o pagubă materială mai mare de 2.000.000 de lei, verific separat majorarea limitelor cu jumătate prevăzută de art. 256¹, raportat la art. 183.

## Calculator orientativ pentru limitele de pedeapsă la furt

Selectează încadrarea din actul primit. Dacă documentul menționează art. 228 raportat la art. 229, selectează alineatul din art. 229. Dacă nu îl cunoști, poți începe cu întrebările de mai jos.

{{CALC}}

## Furt simplu sau calificat? Verifică împrejurările

Răspunde doar pe baza informațiilor pe care le ai. Rezultatul îți arată ce trebuie clarificat și nu stabilește vinovăția unei persoane.

{{GHID}}

## Furt din magazin la prima abatere

Dacă ai trecut de casa de marcat cu un produs neachitat, mă interesează ce s-a întâmplat și înainte de acel moment. Într-un magazin cu autoscanare, bonul, istoricul scanărilor și imaginile pot lămuri dacă produsul a fost scanat, dacă aparatul a semnalat o eroare și cum ai reacționat.

Dacă se susține că ai scos sau ai rupt sistemul de siguranță montat pe produs, verific dispozitivul și probele referitoare la el. Înalta Curte a stabilit prin Decizia nr. 6/2020 că un furt comis în acest mod intră sub incidența art. 229 alin. (1) lit. e).

Dacă se susține că ai intrat fără drept într-un magazin sau ai rămas acolo după închidere, verific și acuzația de furt prin violare de sediu profesional, prevăzută de art. 229 alin. (2) lit. b). Prin Decizia nr. 36/2024, Înalta Curte a stabilit că spațiul comercial care constituie punct de lucru al unei persoane juridice este sediu profesional, dacă în cadrul lui se desfășoară o viață privată societară.

Lipsa antecedentelor și recuperarea bunului contează la evaluarea situației tale. Ele nu garantează o anumită soluție. Solicit, când este util, păstrarea secvențelor care surprind întreaga deplasare prin magazin, inclusiv zona caselor.

## Când poate fi vorba despre altă faptă?

- Dacă scopul era doar folosirea unui vehicul, verific [furtul în scop de folosință](/servicii/furt-in-scop-de-folosinta).
- Dacă ai primit bunul cu acordul titularului pentru un anumit scop, analizăm [abuzul de încredere](/servicii/abuz-de-incredere).
- Dacă au existat violențe pentru a păstra bunul sau a scăpa, trebuie verificată și acuzația de [tâlhărie](/servicii/talharie).
- Dacă obiectul fusese pierdut, contează diferența dintre furt și [însușirea bunului găsit](/servicii/insusirea-bunului-gasit).

## Model de plângere penală pentru furt

Notează seria, elementele distinctive, ultima dată când ai avut bunul și intervalul în care a dispărut. Dacă ai imagini cu obiectul sau dovada cumpărării, păstrează-le. Spune unde se află camerele care ar putea surprinde incidentul.

[Descarcă Word](/documente/plangeri/furt.docx) · [Descarcă PDF](/documente/plangeri/furt.pdf) · [Vezi modelul pentru completare online](/blog/plangere-penala#model-furt)

## Întrebări frecvente

### Îmi pot fura propria mașină?

Da, în condițiile art. 228 alin. (2). Chiar dacă mașina îți aparține, trebuie verificat dacă altcineva o deținea legitim, de exemplu în baza unei închirieri, și dacă sunt îndeplinite celelalte condiții ale furtului.

### Când trebuie depusă plângerea prealabilă pentru furt?

Art. 231 alin. (1) privește faptele între membri de familie, cele comise de un minor în paguba tutorelui sau de cel care locuiește împreună cu persoana vătămată ori este găzduit de aceasta. Verifică [termenul plângerii prealabile](/blog/plangere-prealabila#calcul) chiar dacă încă se discută restituirea.

### Dacă ne împăcăm, dosarul se închide?

Art. 231 alin. (2) permite împăcarea pentru faptele de la art. 228 și 230, în condițiile art. 159. Textul nu include furtul calificat prevăzut de art. 229. Dacă legea cere plângere prealabilă, verificăm separat regulile privind retragerea ei.

## Ce scrie în actul pe care l-ai primit?

Spune-mi articolul, alineatul și data audierii. Dacă sesizarea privește mai multe [infracțiuni contra patrimoniului](/servicii/infractiuni-contra-patrimoniului), precizează ce bun corespunde fiecărei acuzații.

## Temeiuri legale și surse

- [Codul penal, art. 158, 159, 183, 228, 229, 230, 231, 232, 256¹](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 289, 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Înalta Curte de Casație și Justiție, Decizia nr. 6/2020 privind sistemul de siguranță al bunului](https://justify.ro/jurisprudenta/ril/6-2020)
- [Înalta Curte de Casație și Justiție, Decizia nr. 36/2024 privind noțiunea de sediu profesional](https://legislatie.just.ro/Public/DetaliiDocument/286647)

## Servicii conexe

- [Tăinuire](/servicii/tainuire)
- [Distrugere](/servicii/distrugere)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

END RO 01

---

### RO 02 | Furt în scop de folosință

- /servicii/furt-in-scop-de-folosinta
- Furt în scop de folosință - Avocat București, art. 230
- Ai luat o mașină fără acord și ai restituit-o? Vezi ce relevanță au intenția, permisiunea anterioară și traseul. Calculează limitele din art. 230.

START RO 02

# Furt în scop de folosință. Ce prevede art. 230 din Codul penal?

Ai luat mașina pentru o deplasare și ai adus-o înapoi, dar proprietarul a făcut plângere? Contează dacă aveai voie să o folosești în acea zi și ce intenționai să faci cu ea când ai luat-o.

Sunt [Bogdan Lamatic, avocat de drept penal în București](/). Verific discuțiile despre folosirea vehiculului, cine avea cheile și ce se poate stabili din traseu și din împrejurările restituirii.

## Ce înseamnă furt în scop de folosință?

Art. 230 alin. (1) privește furtul unui vehicul cu scopul de a-l folosi pe nedrept. Pentru a înțelege diferența față de [furtul prevăzut de art. 228 sau 229](/servicii/furt), verific dacă persoana intenționa să păstreze vehiculul sau doar să îl folosească.

Predarea ulterioară a mașinii este un indiciu. Contează și cine a organizat returnarea, dacă exista o destinație stabilită și ce s-a întâmplat înainte ca proprietarul să descopere lipsa.

## Aveai cheile. Aveai și acordul?

### Ai mai folosit mașina proprietarului

Verific dacă permisiunea era permanentă, limitată la anumite drumuri sau retrasă. Mesajele din săptămânile anterioare pot explica de ce ai crezut că o poți lua și în ziua respectivă.

### Ai primit vehiculul pentru o sarcină precisă

Dacă mașina ți-a fost predată deja pentru reparații, transport sau o altă activitate, trebuie lămurit ce drepturi ai primit. Depășirea acordului inițial poate ridica problema unui [abuz de încredere](/servicii/abuz-de-incredere). Contează în ce calitate dețineai vehiculul înainte să pleci.

## Cum se calculează pedeapsa?

Limitele aplicabile potrivit art. 228 sau 229 se reduc cu o treime. Pentru varianta raportată la art. 228, limitele închisorii devin 4 luni și 2 ani, iar amenda rămâne o alternativă. Dacă se aplică art. 229 alin. (1), intervalul este de la 8 luni la 3 ani și 4 luni.

{{CALC}}

## Ce se întâmplă dacă ai condus fără permis?

Verific separat locul conducerii, categoria vehiculului și situația permisului. Pentru [conducerea fără permis](/servicii/conducere-fara-permis), analiza privește și circulația pe drumurile publice. Calculatorul de mai sus nu combină pedepsele pentru mai multe fapte.

## Întrebări frecvente

### Dacă mașina este a unui părinte, mai poate exista dosar penal?

Da. Pentru fapte între membri de familie trebuie verificată condiția [plângerii prealabile](/blog/plangere-prealabila). Discutăm și despre acordul dat anterior pentru folosirea mașinii.

### Articolul 230 se aplică și unui telefon?

Alin. (2) privește folosirea fără drept a terminalului de comunicații al altuia sau a unui terminal racordat fără drept la o rețea, dacă s-a produs o pagubă. O factură detaliată poate lămuri ce serviciu a fost folosit și ce cost s-a produs.

### Dacă mașina s-a întors avariată, ce documente contează?

Păstrează fotografiile făcute la predare și la returnare, constatarea și devizul. Stabilim separat cauza avariei și dacă sunt indicii ale unei [infracțiuni de distrugere](/servicii/distrugere).

## Ai fost chemat să explici cum ai luat mașina?

Spune-mi cine folosea de obicei vehiculul și ce acord exista. Dacă în citație apar și alte [infracțiuni contra patrimoniului](/servicii/infractiuni-contra-patrimoniului), le verificăm împreună.

## Temeiuri legale și surse

- [Codul penal, art. 159, 228, 229, 230, 231, 238, 335](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Tăinuire](/servicii/tainuire)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

END RO 02

---

### RO 03 | Tâlhărie și tâlhărie calificată

- /servicii/talharie
- Avocat tâlhărie și tâlhărie calificată în București
- Află când furtul urmat de violență poate deveni tâlhărie, ce pedepse prevede legea și ce înregistrări trebuie păstrate înainte de audiere.

START RO 03

# Avocat pentru tâlhărie și tâlhărie calificată în București

Ți se impută că ai împins o persoană după ce ai luat un bun? Ai fost de față când altcineva a amenințat victima? Pentru fiecare participant trebuie stabilit ce a făcut, ce știa și când a intervenit.

Ca [avocat penalist în București](/), verific succesiunea faptelor și imaginile disponibile. Dacă o persoană apropiată a fost reținută, spune-mi unitatea la care se află și ora la care a început măsura.

## Când poate deveni furtul tâlhărie?

Art. 233 privește luarea unui bun prin violență, amenințare sau punerea victimei în stare de inconștiență ori în imposibilitatea de a se apăra. Aceleași mijloace pot interveni după luarea bunului, pentru păstrarea lui, înlăturarea urmelor sau asigurarea scăpării.

De exemplu, la ieșirea dintr-un magazin, o cameră poate surprinde doar o îmbrânceală. Pentru a stabili dacă este vorba despre [furt](/servicii/furt), tâlhărie sau un incident separat, cer să fie analizate și secvențele dinaintea conflictului. Contează locul bunului, gesturile fiecărei persoane și scopul violenței.

## Ce pedeapsă se poate aplica?

- Tâlhăria prevăzută de art. 233 se pedepsește cu închisoare de la 2 la 7 ani și interzicerea exercitării unor drepturi.
- Art. 234 alin. (1) prevede închisoare de la 3 la 10 ani și interzicerea exercitării unor drepturi. Exemplele includ folosirea unei arme, fapta comisă noaptea și profitarea de starea de vădită vulnerabilitate a victimei.
- Pentru situațiile de la art. 234 alin. (2) și (3), inclusiv când urmarea este vătămarea corporală în sensul legii, intervalul este de la 5 la 12 ani, cu interzicerea unor drepturi.
- Dacă fapta a avut ca urmare moartea victimei, art. 236 prevede închisoare de la 7 la 18 ani și interzicerea exercitării unor drepturi.

Verific distinct eventualele consecințe deosebit de grave și actele medico-legale. O leziune nu atrage automat aplicarea art. 234 alin. (3).

Pentru tâlhărie și tâlhărie calificată, o pagubă materială mai mare de 2.000.000 de lei atrage majorarea cu jumătate a limitelor speciale de pedeapsă, potrivit art. 183 și 256¹ din Codul penal.

## Cum pregătim apărarea dacă au fost mai multe persoane?

Compar declarațiile despre ce s-a stabilit înainte, cine a luat bunul și cine a intervenit ulterior. Dacă o persoană a primit bunul după incident, verific ce cunoștea și dacă a existat o promisiune anterioară. Acest detaliu poate schimba analiza dintre participație și [tăinuire](/servicii/tainuire).

Dacă se discută despre [arestare preventivă](/servicii/arest-preventiv), pregătesc separat argumentele privind necesitatea măsurii și împrejurările personale relevante.

## Dacă tu ai fost agresat

Pune-te în siguranță. În caz de pericol imediat, apelează 112. Solicită îngrijiri pentru leziuni și păstrează documentele medicale. Notează cât mai curând ce ți s-a cerut, cuvintele folosite, bunurile luate și traseul parcurs. Te pot ajuta cu [reprezentarea ca persoană vătămată](/servicii/reprezentarea-victimelor-in-procese-penale).

## Întrebări frecvente

### Poate exista tâlhărie fără lovituri?

Da. Și amenințarea poate fi suficientă dacă a fost folosită în scopul prevăzut de lege. Verific formularea exactă și reacția persoanei.

### Contează dacă bunul a fost recuperat imediat?

Da, pentru pagubă și pentru reconstituirea incidentului. Recuperarea bunului nu înlătură automat răspunderea penală.

### Dacă victima își retrage declarația, cercetarea se oprește?

Tâlhăria se urmărește din oficiu. O nouă declarație este analizată împreună cu restul probelor.

## Ai primit o citație sau cineva apropiat a fost reținut?

Spune-mi ce acuzație a fost comunicată, dacă există imagini și când urmează audierea. Verific și eventualele acuzații privind alte [infracțiuni contra patrimoniului](/servicii/infractiuni-contra-patrimoniului).

## Temeiuri legale și surse

- [Codul penal, art. 183, 233, 234, 236, 237, 256¹](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 20, 81](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Furt în scop de folosință](/servicii/furt-in-scop-de-folosinta)
- [Abuz de încredere](/servicii/abuz-de-incredere)
- [Distrugere](/servicii/distrugere)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

END RO 03

---

### RO 04 | Abuz de încredere

- /servicii/abuz-de-incredere
- Abuz de încredere - Avocat București și model de plângere
- Ai împrumutat o mașină sau un bun și nu îl mai primești înapoi? Verifică art. 238, termenul plângerii prealabile și probele. Model Word și PDF.

START RO 04

# Abuz de încredere. Avocat în București și model de plângere

Ai dat cuiva mașina pentru câteva zile, iar acum refuză să o restituie? Sau ai primit o citație după un conflict privind un bun pe care l-ai avut în grijă?

Sunt [Bogdan Lamatic, avocat penalist în București](/). Verific în ce condiții a fost predat bunul, ce avea voie să facă persoana care l-a primit și cum a răspuns când i s-a cerut să îl înapoieze.

## Când este abuz de încredere potrivit art. 238?

Bunul mobil al altuia trebuie să fi fost încredințat în baza unui titlu și cu un anumit scop. Legea sancționează însușirea, folosirea sau dispunerea pe nedrept de bun, precum și refuzul de a-l restitui. Pedeapsa este închisoarea de la 3 luni la 2 ani sau amenda.

De exemplu, ai lăsat un aparat la reparat și afli că a fost vândut. Înainte de a discuta despre preț, verific fișa de predare, seria aparatului, ce lucrare s-a convenit și ce dovadă există despre vânzare.

## Cum se deosebește de alte situații?

### Bunul a fost luat fără permisiune

Dacă proprietarul nu a predat mașina și nici nu a autorizat folosirea ei, verific dacă este vorba despre [furt în scop de folosință](/servicii/furt-in-scop-de-folosinta). Dacă bunul a fost luat pentru a fi păstrat, poate deveni relevantă acuzația de [furt](/servicii/furt).

### Ai plătit un avans, iar lucrarea nu a fost executată

Un termen depășit sau un împrumut de bani nerambursat nu dovedește, prin el însuși, abuzul de încredere. Verific ce obligație a fost asumată și dacă la început au fost prezentate informații false care te-au determinat să plătești. În acest caz analizăm și [înșelăciunea](/servicii/inselaciune-frauda).

### Persoana administra mai multe bunuri

Dacă problema este o decizie luată în administrarea patrimoniului, verific obligațiile persoanei și paguba produsă prin acea decizie. Poate intra în discuție [gestiunea frauduloasă](/servicii/gestiune-frauduloasa).

## Când începe termenul pentru plângerea prealabilă?

Pentru art. 238 este necesară plângerea prealabilă. Termenul este, de regulă, de 3 luni din ziua în care ai aflat despre săvârșirea faptei.

Pune în ordine data predării, termenul de restituire, cererile de înapoiere, răspunsurile și ziua în care ai aflat că bunul a fost vândut sau folosit fără drept. O nouă notificare nu îți deschide automat un alt termen. Dacă există mai multe date posibile, verifică-le înainte de a folosi [calculatorul pentru plângerea prealabilă](/blog/plangere-prealabila#calcul).

## Model de plângere penală pentru abuz de încredere

Descrie scopul predării și conduita concretă pe care o reclami. Pentru un vehicul, include datele de identificare, cine avea cheile și actele, când trebuia înapoiat și unde se află, dacă știi.

[Descarcă Word](/documente/plangeri/abuz-incredere.docx) · [Descarcă PDF](/documente/plangeri/abuz-incredere.pdf) · [Vezi modelul pentru completare online](/blog/plangere-penala#model-abuz-incredere)

## Întrebări frecvente

### Pot face plângere dacă nu am un contract scris?

Da. Mesajele, martorii, fotografiile și actele de predare pot ajuta la stabilirea acordului. Contează ce anume poate confirma fiecare.

### Ce fac dacă am încercat să restitui bunul, dar proprietarul nu l-a primit?

Păstrează propunerile de predare, răspunsurile și orice dovadă privind locul în care ai păstrat bunul. Verific dacă se poate susține că ai refuzat restituirea.

### Dacă primesc bunul înapoi, pot retrage plângerea?

În principiu, retragerea este posibilă până la pronunțarea unei hotărâri definitive. Potrivit art. 158 alin. (4), pentru a produce efecte, retragerea trebuie însușită de procuror. Verificăm și legea aplicabilă la data faptei.

## Ai mesajul prin care s-a cerut restituirea?

Spune-mi când a fost predat bunul și ce răspuns a urmat. Dacă ai primit o citație pentru o altă [infracțiune contra patrimoniului](/servicii/infractiuni-contra-patrimoniului), precizează formularea din document.

## Temeiuri legale și surse

- [Codul penal, art. 158, 238, 244](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 289, 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Tăinuire](/servicii/tainuire)
- [Distrugere](/servicii/distrugere)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)

END RO 04

---

### RO 05 | Tăinuire

- /servicii/tainuire
- Avocat tăinuire București - Ce prevede art. 270 Cod penal
- Ai cumpărat un telefon sau o mașină și poliția spune că bunul provine dintr-o infracțiune? Vezi ce contează la audiere și ce dovezi să păstrezi.

START RO 05

# Avocat pentru tăinuire în București

Ai cumpărat un telefon, o mașină sau un utilaj și poliția te-a anunțat că bunul provine dintr-o infracțiune? Păstrează anunțul, dovada plății și conversația integrală cu vânzătorul.

Ca [avocat de drept penal în București](/), verific ce informații aveai la momentul tranzacției, ce ai aflat ulterior și ce anume ți se impută. Dacă ai fost citat, stabilim mai întâi în ce calitate urmează să fii audiat.

## Ce înseamnă tăinuire?

Art. 270 din Codul penal privește primirea, dobândirea sau transformarea unui bun, precum și ajutorul dat pentru valorificarea lui, dacă persoana cunoștea ori a prevăzut din împrejurările concrete că bunul provine dintr-o faptă prevăzută de legea penală. Nu este necesar să fi cunoscut exact ce faptă a fost comisă.

Tăinuirea este o infracțiune contra înfăptuirii justiției. Legătura cu [infracțiunile contra patrimoniului](/servicii/infractiuni-contra-patrimoniului) apare, de exemplu, când este cercetată revânzarea unor obiecte provenite dintr-un [furt](/servicii/furt).

## Ce probe contează dacă ai cumpărat un bun online?

### Prețul și starea bunului

Compar prețul plătit cu cel al unor bunuri similare la data achiziției. Un telefon cu ecranul spart, fără accesorii și fără garanție poate avea altă valoare decât același model în stare bună. Păstrează fotografiile din anunț.

### Identitatea vânzătorului și modul de predare

Păstrează profilul, numărul anunțului, factura sau chitanța, dovada transferului, documentul de transport și mesajele despre proveniență. Pentru electronice pot conta seria și codul IMEI, iar pentru vehicule seria de șasiu.

### Momentul în care ai aflat că există o problemă

Separ ce știai la cumpărare de ceea ce ai aflat ulterior. Dacă ai primit între timp o notificare despre proveniența bunului, păstrează-l în starea în care se află și cere lămuriri înainte să îl predai ori să îl înstrăinezi.

## Tăinuire sau complicitate?

Momentul promisiunii poate schimba încadrarea. Potrivit art. 48 alin. (2), promisiunea de a tăinui bunurile, făcută înainte sau în timpul faptei, poate atrage răspunderea pentru complicitate chiar dacă nu este îndeplinită ulterior. De aceea verific inclusiv conversațiile anterioare anunțului de vânzare.

Dacă este vorba despre plăți succesive prin mai multe conturi, verific separat ce acuzație a fost formulată și dacă se invocă [spălarea banilor](/servicii/spalare-de-bani-si-ascundere-de-bunuri).

## Ce pedeapsă prevede art. 270?

Limitele sunt de la 1 la 5 ani de închisoare sau amendă. Pedeapsa aplicată tăinuitorului nu poate depăși pedeapsa prevăzută de lege pentru fapta autorului. Tăinuirea săvârșită de un membru de familie nu se pedepsește. Verific relația cu autorul potrivit definiției legale și dacă au existat alte acte de participare.

## Întrebări frecvente

### Este suficient că am plătit sub prețul pieței?

Prețul poate avea valoare de indiciu. Trebuie analizate și starea bunului, actele, explicațiile vânzătorului și celelalte împrejurări ale tranzacției.

### Pot fi cercetat dacă am ajutat doar la vânzare?

Da. Înlesnirea valorificării este una dintre modalitățile prevăzute de lege. Verific ce ajutor ai dat efectiv și ce știai atunci.

### Ce pot face dacă poliția a ridicat bunul?

Păstrează actul de ridicare și verifică seria consemnată. Dacă ai fost indus în eroare la cumpărare, discutăm și despre o eventuală [plângere pentru înșelăciune](/servicii/inselaciune-frauda).

## Urmează să dai o declarație despre proveniența unui bun?

Spune-mi data cumpărării și ce document ai primit. Te pot asista la [audierea de la poliție sau parchet](/servicii/audiere-politie-parchet).

## Temeiuri legale și surse

- [Codul penal, art. 48, 177, 270](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 83, 108](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Furt în scop de folosință](/servicii/furt-in-scop-de-folosinta)
- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Abuz de încredere](/servicii/abuz-de-incredere)
- [Distrugere](/servicii/distrugere)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

END RO 05

---

### RO 06 | Distrugere

- /servicii/distrugere
- Distrugere - Avocat București, art. 253 și model de plângere
- Mașină zgâriată, geam spart sau incendiu? Vezi când este necesară plângerea prealabilă, ce probe contează și cum documentezi paguba. Word și PDF.

START RO 06

# Distrugere. Avocat în București și model de plângere penală

Ai găsit mașina zgâriată, geamul spart sau ușa forțată? Înainte de reparație, dacă este sigur, fotografiază bunul de aproape și de la distanță. Notează când l-ai văzut ultima dată intact și ce camere acoperă zona.

Sunt [Bogdan Lamatic, avocat penalist în București](/). Dacă ești acuzat de distrugere, verific ce deteriorări existau anterior, cine le-a constatat și cum s-a ajuns la suma cerută pentru reparație.

## Ce intră în sfera art. 253 din Codul penal?

Forma de bază include distrugerea, degradarea sau aducerea în stare de neîntrebuințare a unui bun al altuia. Legea sancționează și împiedicarea măsurilor de conservare ori de salvare sau înlăturarea lor. Pedeapsa prevăzută de alin. (1) este închisoarea de la 3 luni la 2 ani sau amenda.

Distrugerea unui înscris sub semnătură privată care aparține, măcar în parte, altcuiva și dovedește un drept patrimonial are un regim separat dacă a produs o pagubă. Art. 253 alin. (2) prevede închisoare de la 6 luni la 3 ani sau amendă.

## Incendiu, accident sau distrugere calificată?

### Când contează pericolul pentru alte persoane sau bunuri?

Pentru incendiere, explozie sau un mijloc asemănător, verific dacă fapta putea pune în pericol alte persoane ori bunuri. Art. 253 alin. (4) prevede închisoare de la 2 la 7 ani. Poate intra în discuție și bunul propriu. Pentru bunurile din patrimoniul cultural există regula distinctă din alin. (3).

### Orice pagubă accidentală este distrugere din culpă?

O avarie produsă din neatenție nu intră automat sub incidența art. 255. Forma de bază cere un mijloc precum incendierea ori explozia și pericolul prevăzut de lege. Verific documentele de intervenție, sursa incidentului și concluziile expertizei. Pentru forma de bază, limitele sunt de la 3 luni la un an de închisoare sau amendă.

### Ce înseamnă distrugere calificată?

Art. 254 cere producerea unui dezastru în sensul definit de lege, care presupune inclusiv moartea sau vătămarea corporală a cel puțin două persoane. Valoarea mare a reparației, luată separat, nu este suficientă. Limitele sunt de la 7 la 15 ani de închisoare și se interzice exercitarea unor drepturi.

## Când se depune plângerea prealabilă?

Art. 253 alin. (6) o cere pentru faptele de la alin. (1) și (2). Termenul este, de regulă, de 3 luni din ziua în care ai aflat despre faptă. Poți verifica [modul de calcul al termenului](/blog/plangere-prealabila#calcul). Nu aștepta identificarea autorului sau devizul final dacă prin aceasta riști să depășești termenul.

Pentru distrugerea unui dispozitiv de monitorizare electronică folosit în proceduri judiciare ori execuțional penale, verific separat alin. (2¹). Regula plângerii prealabile de mai sus nu se extinde la această variantă.

## Model de plângere penală pentru distrugere

Descrie starea inițială, deteriorările și costurile cunoscute. Dacă bunul a fost reparat între timp, păstrează fotografiile, factura, devizul și discuțiile cu atelierul.

[Descarcă Word](/documente/plangeri/distrugere.docx) · [Descarcă PDF](/documente/plangeri/distrugere.pdf) · [Vezi modelul pentru completare online](/blog/plangere-penala#model-distrugere)

## Întrebări frecvente

### Pot cere costul reparației dacă asigurătorul a plătit o parte?

Verific ce sumă a fost acoperită și ce pagubă ai suportat personal. Discutăm separat [cererea de despăgubiri](/servicii/reprezentarea-victimelor-in-procese-penale) pentru diferența justificată.

### Ce se întâmplă dacă a fost spartă o ușă pentru a lua un bun?

Verific legătura dintre deteriorare și [furtul prin efracție](/servicii/furt), precum și dacă au existat acte distincte de distrugere. Contează ce s-a deteriorat și în ce moment.

### Dacă vecinul a rupt gardul, este și tulburare de posesie?

Verific dacă a ocupat efectiv o parte din teren și ce s-a întâmplat cu semnele de hotar. Aceste elemente pot indica o [tulburare de posesie](/servicii/tulburare-de-posesie).

## Ai un deviz sau o citație pentru distrugere?

Spune-mi când ai constatat paguba și dacă există imagini. Dacă sunt cercetate mai multe [infracțiuni contra patrimoniului](/servicii/infractiuni-contra-patrimoniului), precizează ce bun a fost afectat prin fiecare faptă.

## Temeiuri legale și surse

- [Codul penal, art. 253, 254, 255](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 20, 289, 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Furt în scop de folosință](/servicii/furt-in-scop-de-folosinta)
- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Abuz de încredere](/servicii/abuz-de-incredere)
- [Tăinuire](/servicii/tainuire)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

END RO 06

---

### RO 07 | Tulburare de posesie

- /servicii/tulburare-de-posesie
- Tulburare de posesie - Avocat și model de plângere, art. 256
- Vecinul a mutat gardul sau a ocupat o parte din teren? Află când poate fi vorba despre o infracțiune și descarcă modelul de plângere prealabilă.

START RO 07

# Tulburare de posesie. Avocat în București și model de plângere

Vecinul a mutat gardul și folosește acum o parte din terenul tău? Pentru analiza penală am nevoie să știu cine folosea acea suprafață înainte, ce s-a schimbat pe teren și cum s-a produs ocuparea.

Ca [avocat penalist în București](/), compar situația din teren cu fotografiile, actele și măsurătorile. Îți explic dacă împrejurările descrise pot intra sub incidența art. 256 sau dacă trebuie analizată o cale civilă.

## Când este tulburarea de posesie o infracțiune?

Art. 256 cere ocuparea fără drept, integrală sau parțială, a unui imobil aflat în posesia altuia. Pentru răspunderea penală contează și mijlocul folosit. Legea prevede violența, amenințarea, desființarea sau strămutarea semnelor de hotar.

Pedeapsa este închisoarea de la 1 la 5 ani sau amenda. Acțiunea penală se pune în mișcare la plângerea prealabilă a persoanei vătămate.

## Dacă a fost mutat gardul, ce trebuie verificat?

### Unde era limita înainte de incident?

Caută fotografii în care apar repere fixe, de exemplu colțul unei clădiri, un cămin de apă ori un stâlp. Dacă există o măsurătoare anterioară, păstrează și schița care a însoțit-o. Verific dacă gardul avea rolul unui semn de hotar.

### Ce suprafață a fost ocupată?

Descrie cum foloseai terenul înainte și ce nu mai poți face acum. O fotografie a unui gard rupt poate dovedi deteriorarea, dar trebuie lămurit și dacă altcineva a ocupat suprafața. Pentru paguba produsă gardului analizăm separat [distrugerea](/servicii/distrugere).

### Cum s-a produs ocuparea?

Dacă au existat amenințări, precizează cuvintele folosite, cui i-au fost adresate și când a început ocuparea. Dacă ai fost agresat, păstrează documentele despre [loviri sau vătămări corporale](/servicii/loviri-vatamare-corporala). Evită o confruntare pentru a reface singur hotarul.

## Plângere penală sau acțiune civilă?

O neconcordanță între două planuri cadastrale poate necesita lămurirea hotarului pe cale civilă. Într-un dosar penal trebuie dovedite și ocuparea fără drept, posesia anterioară și modul concret în care s-a produs ocuparea. Dacă ai deja un litigiu civil, adu cererea, eventualele expertize și hotărârile pronunțate.

## Model de plângere prealabilă pentru tulburare de posesie

Termenul este, de regulă, de 3 luni din ziua în care ai aflat despre săvârșirea faptei. Notează separat data când ai văzut gardul mutat, când ai constatat ocuparea și când ai primit măsurătorile. Nu presupune că termenul reîncepe zilnic cât timp terenul rămâne ocupat. Dacă datele diferă, verifică [regulile plângerii prealabile](/blog/plangere-prealabila) înainte de a alege o dată pentru calcul.

[Descarcă Word](/documente/plangeri/tulburare-de-posesie.docx) · [Descarcă PDF](/documente/plangeri/tulburare-de-posesie.pdf)

## Întrebări frecvente

### Trebuie să aștept o expertiză topografică?

Poți descrie situația cunoscută și indica probele care trebuie obținute. Dacă termenul se apropie, verifică imediat ce poți depune cu actele disponibile.

### Este suficient să prezint actul de proprietate?

Actul este relevant. Trebuie să arăți și cine exercita efectiv posesia, ce parte a imobilului a fost ocupată și prin ce mijloace.

### Sunt acuzat că am mutat hotarul. Ce acte pregătesc?

Păstrează documentele pe baza cărora s-a făcut lucrarea, mesajele cu vecinul, datele persoanei care a trasat limita și fotografiile din timpul lucrărilor. Îți explic ce poate conta la [audiere](/servicii/audiere-politie-parchet).

## Când ai observat prima schimbare pe teren?

Spune-mi ce reper a dispărut sau a fost mutat și cine folosește acum suprafața. Dacă incidentul privește și alte [infracțiuni contra patrimoniului](/servicii/infractiuni-contra-patrimoniului), le analizăm separat.

## Temeiuri legale și surse

- [Codul penal, art. 256](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 289, 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Furt și furt calificat](/servicii/furt)
- [Furt în scop de folosință](/servicii/furt-in-scop-de-folosinta)
- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Abuz de încredere](/servicii/abuz-de-incredere)
- [Tăinuire](/servicii/tainuire)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

END RO 07

---

### RO 08 | Însușirea bunului găsit

- /servicii/insusirea-bunului-gasit
- Însușirea bunului găsit - Termenul de 10 zile și art. 243
- Ai găsit un telefon sau ai primit bani din greșeală? Află ce înseamnă termenul de 10 zile, de când curge și cum poți dovedi predarea bunului.

START RO 08

# Însușirea bunului găsit sau ajuns din eroare. Ce faci în primele 10 zile?

Ai găsit un telefon într-un taxi sau ai primit în cont o sumă pe care nu o așteptai? Păstrează dovezile despre momentul în care ai observat bunul sau plata și despre ce ai făcut apoi.

Ca [avocat penalist în București](/), verific dacă bunul era pierdut, dacă se afla încă în posesia cuiva și ce se poate dovedi despre intenția ta.

## Ce înseamnă termenul de 10 zile?

Pentru un bun găsit, art. 243 alin. (1) din Codul penal sancționează nepredarea lui în termen de 10 zile autorităților sau persoanei care l-a pierdut. Același alineat sancționează și faptul că dispui de bun ca și cum ar fi al tău. Dacă îl vinzi a doua zi, faptul că nu au trecut 10 zile nu te protejează.

Dacă un bun mobil care aparține altcuiva ajunge la tine din eroare sau din întâmplare, alin. (2) are în vedere atât însușirea lui pe nedrept, cât și nepredarea în termen de 10 zile din momentul în care ai aflat că nu îți aparține.

## Cum documentezi predarea?

Notează locul și ora, descrierea bunului și persoana căreia i l-ai predat. La poliție, cere o dovadă a predării. Dacă proprietarul te contactează direct, verifică dacă poate identifica bunul fără să îi dai tu toate detaliile. Păstrează confirmarea restituirii.

Dacă ai primit o plată neașteptată, contactează banca printr-un canal oficial și cere verificarea operațiunii. Nu muta banii într-un alt cont indicat de un necunoscut. Păstrează extrasul și numărul sesizării. O simplă notificare de plată nu permite stabilirea unei infracțiuni.

## Bun pierdut sau bun lăsat pentru câteva minute?

Un telefon lăsat la masa prietenilor nu devine bun pierdut doar pentru că proprietarul a ieșit câteva minute din restaurant. Contează cine controla bunul în acel moment. Într-o astfel de situație poate fi analizată acuzația de [furt](/servicii/furt).

Dacă ai primit telefonul pentru a-l repara, discutăm despre un bun încredințat. Verificăm în ce condiții a fost predat și dacă se pune problema unui [abuz de încredere](/servicii/abuz-de-incredere).

## Întrebări frecvente

### Ce pedeapsă prevede art. 243?

Pentru ambele variante, legea prevede închisoarea de la o lună la 3 luni sau amenda penală.

### Dacă am restituit bunul, s-a închis dosarul?

Restituirea și împăcarea sunt lucruri diferite. Art. 243 alin. (3) permite împăcarea, care înlătură răspunderea penală dacă sunt îndeplinite condițiile art. 159. Verificăm momentul și conținutul declarațiilor.

### Cum reclam dispariția unui obiect dacă nu știu cine l-a luat?

Descrie unde l-ai văzut ultima dată, cum îl poți identifica și unde ar putea exista imagini. În [plângerea penală](/blog/plangere-penala) separă ce ai observat personal de ceea ce presupui.

## Ai fost contactat de poliție după ce ai predat bunul?

Spune-mi când l-ai găsit, când ai aflat cui îi aparține și ce dovadă ai primit la predare. Pornind de la aceste date, putem distinge între [infracțiunile contra patrimoniului](/servicii/infractiuni-contra-patrimoniului) care ar putea fi avute în vedere.

## Temeiuri legale și surse

- [Codul penal, art. 159, 228, 243](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 289](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Furt în scop de folosință](/servicii/furt-in-scop-de-folosinta)
- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Tăinuire](/servicii/tainuire)
- [Distrugere](/servicii/distrugere)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Gestiune frauduloasă](/servicii/gestiune-frauduloasa)

END RO 08

---

### RO 09 | Gestiune frauduloasă

- /servicii/gestiune-frauduloasa
- Avocat gestiune frauduloasă București - Art. 242 Cod penal
- Verifică atribuțiile administratorului, paguba și diferența față de delapidare. Descarcă modelul de plângere prealabilă în Word sau PDF.

START RO 09

# Avocat pentru gestiune frauduloasă în București

Cine avea obligația să protejeze bunurile, ce decizie a luat și ce pierdere a produs? Acestea sunt primele întrebări pe care le verific atunci când un administrator este acuzat că a păgubit o firmă sau o persoană fizică.

Ca [avocat de drept penal în București](/), analizez mandatul, documentele contabile și explicațiile celor implicați. Te pot asista dacă ești cercetat sau dacă ai suferit paguba.

## Ce înseamnă gestiune frauduloasă potrivit art. 242?

Legea are în vedere producerea unei pagube cu ocazia administrării sau conservării bunurilor altuia, de către persoana care are ori ar trebui să aibă grija acelor bunuri. O pierdere constatată în contabilitate nu dovedește singură intenția sau legătura dintre conduita administratorului și prejudiciu.

De exemplu, dacă o firmă a vândut utilaje sub valoarea din contabilitate, verific starea lor la data vânzării, ofertele primite, costul depozitării și aprobările necesare. Prețul de achiziție de acum cinci ani poate spune foarte puțin despre valoarea actuală a utilajelor.

## Gestiune frauduloasă, delapidare sau abuz de încredere?

La [delapidare](/servicii/delapidare) verific dacă persoana avea calitatea cerută de lege și dacă și-a însușit, a folosit sau a traficat bunurile gestionate ori administrate, în interes propriu sau pentru altcineva.

Pentru [abuzul de încredere](/servicii/abuz-de-incredere), punctul de plecare este bunul mobil predat în baza unui titlu și cu un anumit scop. La gestiunea frauduloasă urmăresc obligațiile de administrare sau conservare și paguba produsă cu acea ocazie.

## Ce pedepse prevede legea?

- Pentru forma de bază, închisoare de la 6 luni la 3 ani sau amendă.
- Pentru fapta administratorului judiciar, a lichidatorului averii debitorului ori a unui reprezentant sau prepus al acestora, închisoare de la 1 la 5 ani.
- Dacă fapta este comisă pentru a obține un folos patrimonial, închisoare de la 2 la 7 ani.

Dacă paguba materială depășește 2.000.000 de lei, limitele speciale se majorează cu jumătate, potrivit art. 183 și 256¹ din Codul penal.

## Model de plângere prealabilă pentru gestiune frauduloasă

Art. 242 alin. (4) cere [plângerea prealabilă](/blog/plangere-prealabila). Termenul este, de regulă, de 3 luni din ziua în care persoana vătămată a aflat despre săvârșirea faptei. Nu presupune că termenul începe la finalizarea auditului.

[Descarcă Word](/documente/plangeri/gestiune-frauduloasa.docx) · [Descarcă PDF](/documente/plangeri/gestiune-frauduloasa.pdf)

Indică documentul din care rezultă atribuțiile, operațiunea contestată și modul de calcul al pagubei. Dacă suma este provizorie, explică ce informații mai lipsesc.

## Întrebări frecvente

### Poate un asociat să semneze în numele societății?

Simpla calitate de asociat nu îi conferă automat drept de reprezentare. Verificăm actele societății, cine a fost prejudiciat și dacă reprezentantul are un conflict de interese.

### Ce acte pregătesc dacă sunt acuzat?

Pregătește mandatul, limitele de aprobare, ofertele și corespondența de la data deciziei. Într-un dosar de [criminalitate economică](/servicii/criminalitate-economica), contează inclusiv informațiile disponibile atunci când ai ales între două variante.

### Am nevoie de o expertiză înainte de a depune plângerea?

Poți descrie operațiunea și indica probele cunoscute fără să aștepți o expertiză privată. Putem cere analizarea documentelor și stabilirea prejudiciului printr-o expertiză în dosar.

## Ce operațiune este contestată?

Spune-mi cine a aprobat-o, când a fost observată pierderea și dacă există un raport de control. Îți explic ce trebuie verificat pentru a deosebi o dispută contractuală de o posibilă [infracțiune contra patrimoniului](/servicii/infractiuni-contra-patrimoniului).

## Temeiuri legale și surse

- [Codul penal, art. 183, 242, 256¹, 295, 308](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Codul de procedură penală, art. 20, 289, 295, 296](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Servicii conexe

- [Furt și furt calificat](/servicii/furt)
- [Furt în scop de folosință](/servicii/furt-in-scop-de-folosinta)
- [Tâlhărie și tâlhărie calificată](/servicii/talharie)
- [Tăinuire](/servicii/tainuire)
- [Distrugere](/servicii/distrugere)
- [Tulburare de posesie](/servicii/tulburare-de-posesie)
- [Însușirea bunului găsit](/servicii/insusirea-bunului-gasit)

END RO 09

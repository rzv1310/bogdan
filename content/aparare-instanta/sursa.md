# Lovable | Apărare în instanță și căi de atac | Implementare RO

Implementează integral acest document pe avocatpenalbucuresti.ro. Publică toate cele 10 pagini în aceeași versiune de producție, prin fluxul Netlify folosit pentru Drept penal internațional. Paginile sunt publice, LIVE și indexabile. Nu le lăsa în preview sau draft. Dacă nu ai acces la publicare, precizează acest lucru și separă rezultatele de build de verificările pe domeniul principal.

## 1. Reguli editoriale și de implementare

- Fișierul conține instrucțiuni, configurări și conținut. Publică numai textele indicate pentru casetă, linkurile editoriale din paginile vechi și blocurile delimitate START RO / END RO. Nu afișa marcajele, identificatorii, tabelele tehnice sau instrucțiunile. Transformă Markdown în HTML semantic. Redă textele integral, inclusiv întrebările, paragrafele, listele și linkurile. Nu scurta conținutul și nu adăuga texte comerciale.
- Folosește template-ul RO pentru /servicii/drept-penal-international și /servicii/extradare, componentele comune și stilurile existente. Reutilizează registrul de servicii, mecanismul de prerandare și generatoarele existente. Nu edita manual doar HTML-ul compilat. Nu modifica paginile EN. Nu crea URL-uri pentru sinonime, modele, etape sau variante geografice.
- Fiecare pagină are un main, un H1, apoi exact cele două paragrafe introductive. Butonul vizibil imediat sub introducere este „Sună-mă acum - +40 745 506 443” cu href="tel:+40745506443". Sub acesta, „Mă ocup personal de dosar”. Reutilizează profilul, fotografia și datele profesionale existente. În blocul de profil, numele „Avocat Bogdan Lamatic” trimite la /despre-mine. Păstrează harta în zona dedicată locației. Nu adăuga rezultate, clienți, cifre, tarife sau promisiuni. Nu introduce recenzii statice.
- Păstrează H2 și H3 exact la nivelurile indicate. Grupează vizual situațiile de sub primul H2 al pilonului ca pe pagina internațională. FAQ se afișează deschis, cu fiecare întrebare H3 urmată de răspuns în HTML, în stilul actual. Nu duplica întrebările cu un alt modul.
- Ultima secțiune de contact din fiecare text este H2. După paragraful său, inserează o singură dată „Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale.” Apoi butoanele „Sună-mă acum” și „Scrie-mi pe WhatsApp” cu tel:+40745506443 și https://wa.me/40745506443. Nu dubla CTA-urile prin montarea simultană a unui bloc generic. Păstrează bara mobilă și mecanismul de consimțământ. Nu precompleta WhatsApp cu date de dosar și nu trimite informații sensibile în analytics.
- În „Temeiuri legale și surse” afișează lista din fiecare bloc. Portalul Legislativ este sursa oficială. JURIDICE.ro este un reper editorial cu linkuri direct la articolele din versiunea consultată. Sub listă afișează „Informațiile sunt generale. Pentru calculul unui termen trebuie verificate actul primit, modul de comunicare și regulile aplicabile dosarului tău.” Nu afișa o dată fictivă de verificare profesională. Dacă observi o modificare legislativă, raporteaz-o punctual pentru verificare de către avocat.
- Pentru fiecare subpagină, după surse, afișează „Servicii conexe” cu lista dată. Pe pilon, cele nouă proceduri sunt deja legate în text. Nu le repeta la final. Toate linkurile interne se deschid în aceeași filă, cu href real inclus în HTML, fără UTM, nofollow, sponsored sau ugc. Păstrează stilul actual fără a îngroșa automat ancorele.
- Exemplele de calcul, situațiile cu depozitul și celelalte exemple explicative au rol ilustrativ. Nu le prezenta ca dosare ale cabinetului. Păstrează trimiterile la cazurile publicate, fără să adaugi date despre persoane sau rezultate.

## 2. Caseta în /servicii și navigația

În pagina RO există acum un grup H2 „Ai nevoie urgentă de avocat?” cu două casete, urmat de H2 „Criminalitate economică și dosare complexe”. „Drept penal internațional” este în al doilea grup. Pentru a aduce cele patru categorii dorite împreună fără a le prezenta pe toate drept urgențe, schimbă doar titlul primului grup în „Asistență și apărare în dosare penale”. Păstrează ID-ul secțiunii și orice ancore existente. Nu modifica H1, title și description ale paginii /servicii.

Prima grilă, 2 × 2 pe desktop și o coloană pe mobil, în această ordine DOM:

1. Audieri și urmărire penală
2. Reținere, arest și măsuri preventive
3. Apărare în instanță și căi de atac
4. Drept penal internațional

Mută caseta internațională existentă o singură dată, cu toate destinațiile ei. Păstrează ordinea celorlalte categorii și comportamentul responsive. Nu crea o a doua casetă internațională. Dacă grila veche afișează un spațiu gol, lasă elementele să se reașeze normal. Fără înălțimi fixe care taie textul.

### Textul casetei noi

H3: Apărare în instanță și căi de atac

Paragraf: Ai primit un rechizitoriu sau o hotărâre penală? Te asist în camera preliminară, la judecată și în apel. Dacă hotărârea este definitivă, verific ce cale de atac mai poți folosi.

Listează cele nouă servicii în ordinea de mai jos. Acordul este prezentat distinct de judecata pe fond, deoarece se încheie în urmărirea penală.

- [Camera preliminară](/servicii/camera-preliminara)
- [Judecata în primă instanță](/servicii/judecata-prima-instanta)
- [Apel penal](/servicii/apel-penal)
- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Procedura simplificată de judecată](/servicii/procedura-simplificata)
- [Recurs în casație](/servicii/recurs-in-casatie)
- [Contestație în anulare](/servicii/contestatie-in-anulare)
- [Revizuire penală](/servicii/revizuire-penala)
- [Redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal)

Link final distinct: [Vezi toate serviciile de apărare în instanță](/servicii/aparare-instanta-penala) cu săgeata decorativă existentă.

În dropdownul Servicii RO, desktop și mobil, adaugă doar pilonul „Apărare în instanță și căi de atac” după „Măsuri preventive” și înainte de „Drept penal internațional”. Aceeași poziție în footer RO, o singură apariție per listă. Folosește aceeași sursă de date și verifică overflow, scroll, tastatura și suprafața de atingere. Nu adăuga cele 9 subpagini în meniul global. Nu modifica meniul sau footerul EN.

## 3. Linkuri editoriale din paginile existente

Introdu fiecare paragraf o singură dată în secțiunea indicată, înaintea următorului H2, în afara listelor și a FAQ. Dacă aceeași trimitere este deja integrată în paragraful respectiv, nu o dubla. Păstrează toate celelalte texte.

1. /servicii/urmarire-penala | „Ce fac pentru tine în faza de urmărire penală”

Dacă procurorul îți propune un [acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie), verificăm faptele și soluția propusă înainte să semnezi. Dacă ai fost deja trimis în judecată, vezi ce putem contesta în [camera preliminară](/servicii/camera-preliminara).

2. /servicii/perchezitie-domiciliara | „Ce trebuie să știi în timpul unei percheziții domiciliare”

Păstrează copia procesului-verbal și a inventarului. Dacă dosarul ajunge în instanță, aceste acte pot fi importante pentru [verificarea legalității probelor în camera preliminară](/servicii/camera-preliminara).

3. /servicii/audiere-politie-parchet | „De ce contează ce se întâmplă la prima audiere”

Dacă ești chemat ulterior în fața judecătorului, comparăm declarația dată la urmărirea penală cu celelalte probe înainte de [judecata în primă instanță](/servicii/judecata-prima-instanta).

4. /servicii/reprezentarea-victimelor-in-procese-penale | „Ce despăgubiri poți obține”

Dacă instanța ți-a respins cererea de despăgubiri sau ți-a acordat doar o parte din suma cerută, verific ce putem contesta prin [apel penal](/servicii/apel-penal).

5. /servicii/alcool-la-volan | „Ce analizez imediat într-un dosar de alcool la volan”

Dacă ai primit rechizitoriul, discutăm ce rezultă din probe despre momentul conducerii înainte să decizi dacă soliciți [procedura simplificată de judecată](/servicii/procedura-simplificata).

6. /servicii/mandat-european-arestare | „În ce situație te afli acum?”, după ultimul bloc, în afara casetelor

Dacă România a emis mandatul pentru executarea unei condamnări pronunțate în lipsa ta, verific și condițiile în care ai putea cere [redeschiderea procesului penal în România](/servicii/redeschiderea-procesului-penal).

7. /servicii/extradare | „Ce verific în cererea de extrădare”

Dacă ai fost extrădat în România pentru executarea unei condamnări pronunțate în lipsă, păstrează dovada comunicării hotărârii după aducerea în țară. Poate fi esențială pentru [termenul de redeschidere a procesului penal](/servicii/redeschiderea-procesului-penal).

8. /servicii/arest-preventiv | „Cum contești arestarea preventivă și ce se poate obține?”

Dacă ai primit și o sentință în dosarul principal, verificăm separat termenul pentru măsura preventivă și opțiunile de [apărare în instanță și exercitare a căilor de atac](/servicii/aparare-instanta-penala).

9. /cazuri-reprezentative | Fără paragrafe noi și fără modificări de text. În prima apariție a frazei „Dosarul a parcurs urmărirea penală, camera preliminară, judecata în primă instanță și apelul.”, transformă doar expresiile „camera preliminară” și „apelul” în linkuri către paginile 01 și 03, conform tabelului. Forma finală a frazei este „Dosarul a parcurs urmărirea penală, [camera preliminară](/servicii/camera-preliminara), judecata în primă instanță și [apelul](/servicii/apel-penal).” Păstrează fraza care urmează. Dacă fraza nu mai există, raportează diferența și nu rescrie speța.

## 4. Implementare SEO și tehnică

- Rute plate, fără slash final. Canonical absolut propriu pe fiecare pagină sub https://avocatpenalbucuresti.ro. Un singur title, description, canonical și H1. Fără meta keywords pe cele 10 pagini, inclusiv după hidratare, navigare SPA și revenire. Nu modifica regula keywords pe rutele existente. Păstrează OG, Twitter și imaginea de distribuire conform template-ului, cu metadatele specifice paginii. Nu anexa automat încă un sufix la title.
- Numai RO în această etapă. Folosește html lang="ro" și inLanguage="ro-RO". Nu inventa perechi EN. Păstrează mecanismul actual pentru paginile fără traducere, fără hreflang en către homepage, /en/services sau rute inexistente. Nu prezenta o pagină generică drept traducere. Nu schimba hreflang pe perechile existente.
- Breadcrumbs vizibile: Acasă → Servicii → Apărare în instanță și căi de atac → eticheta paginii. Pe pilon oprește traseul la categorie. Folosește /, /servicii și URL-ul pilonului. Ultimul element este pagina curentă. Folosește aceleași etichete și poziții în BreadcrumbList, URL-uri absolute.
- Reutilizează generatorul de date structurate RO. Un singur script application/ld+json în head, @context https://schema.org și un singur @graph, la acces direct și după navigare. WebPage (#webpage) cu url, name, description, inLanguage, isPartOf, publisher, breadcrumb și mainEntity. Service (#service) cu url, name, serviceType, description, provider și mainEntityOfPage. Legături reciproce WebPage-Service prin @id. BreadcrumbList (#breadcrumb) cu poziții de la 1. Reutilizează WebSite https://avocatpenalbucuresti.ro/#website, LegalService https://avocatpenalbucuresti.ro/#legalservice și Person https://avocatpenalbucuresti.ro/despre-mine#person. Provider și publisher trimit la cabinet. Folosește datele centrale, păstrează name și alternateName. Nu genera alte firme, sedii, review-uri, note, tarif zero sau FAQPage suplimentar.
- /servicii rămâne CollectionPage cu ItemList. Construiește lista din ordinea reală a linkurilor către servicii, inclusiv caseta mutată, fără navigație globală. Verifică fiecare pereche poziție-URL, nu doar numărul. Primul inventar are 66 servicii RO, noul inventar ar avea 76 dacă nu au apărut alte modificări. /en/services rămâne cu 66.
- În /sitemap.xml include fiecare URL nou o singură dată, cu data reală a modificării. Total de referință 159 + 10 = 169. În /harta-site introdu paginile RO, fără propria adresă a hărții, actualizează contorul și ItemList în aceeași ordine (168 la inventarul de referință). /en/sitemap rămâne neschimbat. Nu fixa numere în cod. Nu schimba artificial lastmod pentru tot site-ul.
- Dacă un URL propus există deja la implementare, verifică ce conține, evită suprascrierea și semnalează conflictul. Nu crea duplicate cu „-2”.

## 5. Tabel pentru rute și breadcrumbs

| ID | Etichetă | Cale canonică |
|---|---|---|
| 00 | Apărare în instanță și căi de atac | /servicii/aparare-instanta-penala |
| 01 | Camera preliminară | /servicii/camera-preliminara |
| 02 | Judecata în primă instanță | /servicii/judecata-prima-instanta |
| 03 | Apel penal | /servicii/apel-penal |
| 04 | Acord de recunoaștere a vinovăției | /servicii/acord-recunoastere-vinovatie |
| 05 | Procedura simplificată de judecată | /servicii/procedura-simplificata |
| 06 | Recurs în casație | /servicii/recurs-in-casatie |
| 07 | Contestație în anulare | /servicii/contestatie-in-anulare |
| 08 | Revizuire penală | /servicii/revizuire-penala |
| 09 | Redeschiderea procesului penal | /servicii/redeschiderea-procesului-penal |

---

## Configurare 00 | Apărare în instanță și căi de atac

- URL: /servicii/aparare-instanta-penala
- Title tag: Avocat pentru procese penale în București | Bogdan Lamatic
- Meta description: Ai primit un rechizitoriu, o citație sau o hotărâre penală? Află ce acte să pregătești și ce opțiuni ai pentru apărare în instanță sau o cale de atac.

<!-- START RO 00 -->

# Avocat pentru apărare în instanță și căi de atac în dosare penale

Ai primit un rechizitoriu, o citație sau o hotărâre penală? Spune-mi ce scrie în partea de sus a documentului și când l-ai primit. Dacă ai plicul sau mesajul prin care ți-a fost comunicat, păstrează-l.

Verific ce trebuie făcut înainte de următorul termen, ce probe putem folosi și ce opțiuni ai dacă instanța s-a pronunțat deja.

## În ce etapă se află dosarul tău?

### Ai primit rechizitoriul

În [camera preliminară](/servicii/camera-preliminara) verific dacă instanța a fost sesizată legal, cum au fost obținute probele și ce nereguli putem invoca. Caută în adresa primită de la instanță termenul acordat pentru cereri și excepții.

### Urmează primul termen de judecată

Pentru [judecata în primă instanță](/servicii/judecata-prima-instanta) stabilim ce anume contești, ce martori vrei să fie audiați și dacă avem nevoie de o expertiză. Dacă recunoști toate faptele descrise în rechizitoriu, discutăm și despre [procedura simplificată de judecată](/servicii/procedura-simplificata) înainte să îți exprimi opțiunea în instanță.

### Procurorul ți-a propus să închei un acord

Un [acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie) se discută în cursul urmăririi penale. Înainte să semnezi, îți explic ce anume accepți, ce soluție se propune și ce urmează să verifice instanța.

### Ai primit o sentință și nu ești de acord cu ea

Verific mai întâi dacă poți declara [apel penal](/servicii/apel-penal) și când expiră termenul. Apoi compar motivarea instanței cu probele din dosar. Analizăm separat soluția penală, despăgubirile și măsurile care îți afectează bunurile.

## Ce poți face după o hotărâre definitivă?

Pentru fiecare dintre situațiile de mai jos am nevoie de hotărârea definitivă și de actele care susțin motivul invocat.

- Dacă pedeapsa depășește limitele prevăzute de lege, verific dacă este admisibil un [recurs în casație](/servicii/recurs-in-casatie).
- Dacă apelul s-a judecat fără să fii legal citat, analizez condițiile unei [contestații în anulare](/servicii/contestatie-in-anulare).
- Dacă ai descoperit o împrejurare pe care instanța nu a cunoscut-o, verific dacă poți cere [revizuirea hotărârii penale](/servicii/revizuire-penala).
- Dacă ai aflat despre condamnare după ce ai fost oprit în străinătate, verific în ce condiții poți solicita [redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal).

Dacă hotărârea este clară, dar ai întrebări despre mandat, durata pedepsei sau cazier, vezi ce pot verifica în etapa de [executare a pedepselor](/servicii/executarea-pedepselor).

## Cum pregătesc apărarea în instanță?

Pornesc de la ce trebuie dovedit pentru fiecare acuzație. Pentru o operațiune bancară, de exemplu, verific separat cine a autorizat plata, cine a avut acces la cont și ce știa fiecare persoană despre destinația banilor.

În [cazurile reprezentative](/cazuri-reprezentative) poți vedea cum am abordat contestarea unei percheziții și administrarea probelor în dosare care au ajuns în instanță.

## Întrebări frecvente

### Pot să te contactez dacă am avut alt avocat la urmărirea penală?

Da. Spune-mi ce cereri au fost deja făcute și ce a decis instanța. Stabilim ce mai poate fi discutat în etapa în care a ajuns dosarul.

### Reprezinți și persoana care a suferit un prejudiciu?

Da. Pentru [reprezentarea persoanei vătămate](/servicii/reprezentarea-victimelor-in-procese-penale), verific inclusiv dacă ai cerut despăgubiri, ce sumă ai indicat și ce dovezi susțin cererea.

### Cât costă reprezentarea în instanță?

Îți propun un onorariu în funcție de etapa dosarului, volumul actelor și activitățile necesare. Precizăm în contract dacă sunt incluse și eventualele căi de atac.

## Ai un termen apropiat?

Pentru o primă discuție cu un [avocat penalist în București](/), spune-mi instanța, numărul dosarului și data următoarei ședințe. Poți suna și dacă încă nu ai toate actele.

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 342 CPP - Obiectul procedurii în camera preliminară | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-342)
- [Art. 374 CPP - Aducerea la cunoștință a învinuirii, lămuriri și cereri | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-374)
- [Art. 410 CPP - Termenul de declarare a apelului | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-410)
- [Art. 478 CPP - Titularii acordului de recunoaștere a vinovăției și limitele acestuia | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-478)

## Servicii conexe

- [Urmărire penală](/servicii/urmarire-penala)
- [Măsuri preventive](/servicii/masuri-preventive)
- [Drept penal internațional](/servicii/drept-penal-international)

<!-- END RO 00 -->

---

## Configurare 01 | Camera preliminară

- URL: /servicii/camera-preliminara
- Title tag: Avocat pentru camera preliminară în București | Bogdan Lamatic
- Meta description: Ai primit rechizitoriul? Verific termenul pentru cereri și excepții, legalitatea probelor și posibilitatea de a contesta încheierea de cameră preliminară.

<!-- START RO 01 -->

# Avocat pentru camera preliminară în București

Ai primit acasă rechizitoriul și o adresă prin care instanța îți cere să formulezi cereri și excepții? Verifică data la care ai primit plicul și termenul înscris în adresă.

Pot să studiez dosarul de urmărire penală, să identific actele pe care le putem contesta și să redactez cererile înainte de expirarea termenului.

## Ce se verifică în camera preliminară?

După trimiterea în judecată prin rechizitoriu, judecătorul verifică dacă instanța este competentă și a fost sesizată legal. Verifică și legalitatea administrării probelor și a actelor efectuate în cursul [urmăririi penale](/servicii/urmarire-penala).

Dacă un martor a dat două declarații contradictorii, contează ce vrem să demonstrăm. Condițiile în care a fost obținută declarația pot ridica o problemă de legalitate. Credibilitatea martorului se discută, de regulă, la [judecata în primă instanță](/servicii/judecata-prima-instanta).

## Cât timp ai pentru cereri și excepții?

Judecătorul stabilește termenul în funcție de dosar. Potrivit art. 344 alin. (2) din Codul de procedură penală, termenul se calculează de la comunicare și nu poate fi mai scurt de **20 de zile**.

Dacă ai primit doar o parte dintre documente sau încă nu ai consultat dosarul, spune-mi când ai cerut acces și ce răspuns ai primit. Nu presupune că termenul s-a prelungit automat.

Dacă nu ai primit toate documentele, vezi cum poți solicita [acces la dosar](/servicii/studiu-dosar-penal) fără să pierzi din vedere termenul pentru cereri și excepții.

## Ce verific în dosarul tău?

### Rechizitoriul

Compar fapta descrisă de procuror cu actele prin care ți-a fost adusă la cunoștință acuzația. Într-un dosar cu mai mulți inculpați, urmăresc dacă rezultă ce conduită îți este atribuită personal și în ce perioadă.

### Perchezițiile și probele ridicate

Pentru o [percheziție domiciliară](/servicii/perchezitie-domiciliara), compar mandatul cu procesul-verbal și inventarul bunurilor ridicate. Dacă au fost analizate date dintr-un telefon, verific separat actele care au autorizat [percheziția informatică](/servicii/perchezitie-informatica).

### Nulitățile și excluderea probelor

Poți citi cum am pregătit apărarea într-un [dosar în care am contestat legalitatea percheziției](/cazuri-reprezentative#perchezitie-titlu).

Pentru fiecare neregulă indic actul, norma încălcată și consecința pe care o solicit. Dacă legea cere dovedirea unei vătămări, explic ce posibilitate concretă de apărare ai pierdut și de ce problema nu poate fi remediată altfel.

Dacă vrei să preiau apărarea în această etapă, verificăm mai întâi termenele care curg în timpul [schimbării avocatului](/servicii/schimbare-avocat).

## Ce poate decide judecătorul?

Judecătorul poate dispune începerea judecății sau, în cazurile prevăzute de art. 346, restituirea cauzei la parchet. Excluderea unei probe nu atrage automat restituirea dosarului.

Pentru încheierile prevăzute de art. 347 alin. (1), termenul de contestație este de **3 zile de la comunicare**. Pot verifica inclusiv cum au fost soluționate cererile și excepțiile formulate.

## Întrebări frecvente

### Cât durează camera preliminară?

Art. 343 prevede cel mult 60 de zile de la înregistrarea cauzei la instanță. Acesta este un termen distinct de cel acordat pentru cererile tale. Depășirea lui nu închide automat dosarul.

### Pot obține achitarea în camera preliminară?

În această procedură, judecătorul nu decide dacă ești vinovat. O cerere de achitare se argumentează în etapa de judecată.

### Mai pot cere procedura simplificată dacă am contestat probele?

Formularea unor excepții nu exclude, prin ea însăși, o cerere ulterioară de [judecată în procedură simplificată](/servicii/procedura-simplificata). Decizia depinde de faptele pe care le recunoști și de condițiile legale.

## Când ai primit rechizitoriul?

Spune-mi data comunicării și ce termen apare în adresă. Ca [avocat de drept penal](/), îți explic ce putem contesta acum și ce trebuie pregătit pentru [apărarea în instanță](/servicii/aparare-instanta-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 342 CPP - Obiectul procedurii în camera preliminară | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-342)
- [Art. 344 CPP - Măsurile premergătoare | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-344)
- [Art. 346 CPP - Soluțiile | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-346)
- [Art. 347 CPP - Contestația | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-347)

## Servicii conexe

- [Apel penal](/servicii/apel-penal)
- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Recurs în casație](/servicii/recurs-in-casatie)
- [Contestație în anulare](/servicii/contestatie-in-anulare)
- [Revizuire penală](/servicii/revizuire-penala)
- [Redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal)

<!-- END RO 01 -->

---

## Configurare 02 | Judecata în primă instanță

- URL: /servicii/judecata-prima-instanta
- Title tag: Judecata în primă instanță în dosare penale | Bogdan Lamatic
- Meta description: Urmează primul termen pe fond? Află când dai declarații, cum ceri audierea martorilor sau o expertiză și ce opțiuni ai pentru apărare.

<!-- START RO 02 -->

# Avocat pentru judecata în primă instanță în dosare penale

Urmează primul termen pe fond? Spune-mi ce fapte din rechizitoriu contești, ce persoane au fost de față și dacă există documente pe care procurorul nu le-a avut la dispoziție.

Înainte de ședință, discutăm dacă dai o declarație, ce probe cerem și ce consecințe ar avea recunoașterea faptelor.

## Ce se întâmplă la primul termen de judecată?

Caută în citație instanța, numărul dosarului și calitatea în care ești chemat. Dacă ai primit și o încheiere de [cameră preliminară](/servicii/camera-preliminara), vreau să văd ce probe au rămas în dosar.

La primul termen la care citarea este legal îndeplinită și cauza se poate judeca, instanța îți explică acuzația și drepturile pe care le ai ca inculpat. Poți alege să nu dai declarații. Dacă vrei să fii audiat, pregătim împreună cronologia faptelor și identificăm aspectele pe care le cunoști direct.

Înainte să înceapă cercetarea judecătorească, discutăm dacă sunt îndeplinite condițiile pentru [procedura simplificată](/servicii/procedura-simplificata). E important să știi din timp ce presupune această alegere.

## Cum pregătesc probele pentru judecata pe fond?

### Audierea martorilor

Dacă doi martori descriu diferit același incident, verific unde se afla fiecare, ce putea vedea și ce a aflat ulterior de la altcineva. Pentru fiecare martor propus, arăt instanței ce fapt relevant poate lămuri.

### Expertizele

Într-un dosar cu prejudiciu contestat, compar documentele folosite de expert cu cele aflate la dosar. Dacă observ că aceeași factură apare în două calcule, formulez întrebări precise. În funcție de problemă, pot cere audierea expertului, un supliment sau o nouă expertiză.

### Schimbarea încadrării juridice

Aceleași fapte pot primi o altă încadrare juridică în cursul judecății. Dacă se discută o schimbare, îți explic efectele și, când avem nevoie de timp pentru pregătirea apărării, cer amânarea.

Pentru fiecare martor sau înscris, explicăm în [cererea de administrare a probelor](/servicii/cereri-memorii-penale) ce împrejurare vrem să lămurim.

## Ce soluție putem cere instanței?

În funcție de probe, pot solicita achitarea sau, dacă există un temei legal, încetarea procesului penal. Putem formula și o apărare subsidiară privind individualizarea pedepsei. Îți explic ce documente despre situația ta personală merită prezentate și de ce.

Dacă ești persoana prejudiciată, discutăm din timp despre [constituirea ca parte civilă](/servicii/reprezentarea-victimelor-in-procese-penale). Potrivit art. 20 alin. (1) din Codul de procedură penală, aceasta se poate face până la începerea cercetării judecătorești.

Când legea permite [suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei), îți explic ce documente pot susține această solicitare și ce obligații ar urma.

## Întrebări frecvente

### Cât durează un proces penal în primă instanță?

Depinde de numărul de persoane audiate, de expertize și de actele care trebuie obținute. După ce văd ce probe se solicită, îți pot explica ce etape mai sunt de parcurs.

### Pot lipsi de la un termen dacă am avocat?

Verific citația, calitatea ta și ce a dispus instanța. Anunță-mă înainte de termen dacă ai un impediment. Prezența avocatului nu te scutește automat de obligația de a te prezenta.

### Ce fac după pronunțarea sentinței?

Păstrează comunicarea primită și contactează-mă pentru a verifica termenul de [apel penal](/servicii/apel-penal). Dacă nu ești de acord doar cu despăgubirile, spune-mi ce sumă contești și de ce.

## Pregătim primul termen?

Pentru a discuta cu un [avocat penal din București](/), spune-mi când e ședința și ce scrie în citație. Dacă dosarul a trecut deja de prima instanță, vezi [căile de atac în materie penală](/servicii/aparare-instanta-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 20 CPP - Constituirea ca parte civilă | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-20)
- [Art. 374 CPP - Aducerea la cunoștință a învinuirii, lămuriri și cereri | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-374)
- [Art. 386 CPP - Schimbarea încadrării juridice | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-386)
- [Art. 396 CPP - Rezolvarea acțiunii penale | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-396)

## Servicii conexe

- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Recurs în casație](/servicii/recurs-in-casatie)
- [Contestație în anulare](/servicii/contestatie-in-anulare)
- [Revizuire penală](/servicii/revizuire-penala)
- [Redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal)

<!-- END RO 02 -->

---

## Configurare 03 | Apel penal

- URL: /servicii/apel-penal
- Title tag: Avocat pentru apel penal în București | Bogdan Lamatic
- Meta description: Ai primit o sentință penală? Verific termenul de apel, motivele de fapt și de drept, probele noi și ce soluții putem cere instanței de apel.

<!-- START RO 03 -->

# Avocat pentru apel penal în București

Ai primit o sentință de condamnare sau ai aflat că procurorul a atacat achitarea ta? Spune-mi cine a declarat apel și când ți-a fost comunicată hotărârea sau copia minutei.

Verific mai întâi termenul. Dacă ai declarat deja apel, putem discuta separat despre motive, probe și reprezentarea la judecată.

## În cât timp poți declara apel penal?

Pentru procuror, persoana vătămată și părți, termenul obișnuit este de **10 zile**, dacă legea nu prevede altfel. Potrivit art. 410 alin. (1) din Codul de procedură penală, termenul curge de la comunicarea hotărârii în cazurile prevăzute de art. 406 alin. (1) sau, în celelalte cazuri, de la comunicarea copiei minutei.

Pe portal poți vedea soluția înainte să primești actele. Ca să verific termenul, am nevoie de documentul comunicat și de dovada primirii. Dacă ai primit mai multe comunicări, păstrează-le pe toate.

## Unde se depune apelul și ce trebuie să conțină?

Cererea se depune, ca regulă, la instanța care a pronunțat hotărârea atacată. Pentru persoanele deținute există și posibilitatea depunerii la administrația locului de deținere.

În cerere identific dosarul, hotărârea, instanța și persoana care declară apelul. Verific datele obligatorii și semnătura. Motivele de fapt și de drept se formulează în scris. Dacă termenul este apropiat, discutăm imediat despre declararea apelului, chiar dacă analiza motivării este în curs.

## Cum identific motivele de apel?

### Contești condamnarea

Compar ce a reținut instanța cu declarațiile, înscrisurile și expertizele din dosar. Dacă sentința se bazează pe o singură parte a unei conversații, verific dacă restul discuției schimbă sensul pasajului citat.

### Contești pedeapsa

Verific limitele aplicabile și cum a motivat judecătorul pedeapsa aleasă. Dacă ai urmat [procedura simplificată](/servicii/procedura-simplificata), verific și dacă reducerea limitelor a fost aplicată corect.

### Contești despăgubirile

Compar suma acordată cu pretențiile formulate și probele administrate la [judecata în primă instanță](/servicii/judecata-prima-instanta). Identific ce cheltuieli au fost respinse, ce sume se suprapun și ce documente mai putem prezenta.

Dacă ai deja o strategie și vrei să verifici un motiv de apel, poți cere [o a doua opinie asupra dosarului](/servicii/a-doua-opinie-dosar-penal).

## Ce poate decide instanța de apel?

Instanța poate respinge apelul sau îl poate admite și desființa sentința în tot ori în parte. Poate pronunța o nouă hotărâre sau, în cazurile prevăzute de lege, dispune rejudecarea. Pot cere readministrarea unor probe ori administrarea unor probe noi, explicând ce ar putea schimba în soluție.

Dacă decizia este definitivă și apare o nelămurire la punerea ei în aplicare, verific dacă poți formula o [contestație la executare penală](/servicii/contestatie-executare-penala). În cazul unei condamnări cu executare, o problemă medicală gravă poate impune verificarea condițiilor pentru [amânarea executării](/servicii/amanarea-executarii-pedepsei) înainte de încarcerare.

## Întrebări frecvente

### Pot primi o pedeapsă mai mare dacă declar apel?

Instanța nu îți poate agrava situația în propriul apel. Verific însă dacă a declarat apel și procurorul sau o altă parte și ce schimbare solicită fiecare.

### Apelul suspendă executarea sentinței?

În principiu, apelul declarat în termen suspendă executarea pe latura penală și civilă, cu excepțiile prevăzute de lege. Situația [măsurilor preventive](/servicii/masuri-preventive) se verifică separat.

### Mai pot face apel dacă am depășit termenul?

Art. 411 permite repunerea în termen dacă instanța constată o cauză temeinică de împiedicare, iar cererea de apel este făcută în cel mult 10 zile de la încetarea ei. Spune-mi ce te-a împiedicat și ce dovezi ai.

### Pot ataca decizia definitivă din apel?

Verific motivul concret și hotărârea. Analizez separat condițiile pentru [recursul în casație](/servicii/recurs-in-casatie) și pentru [contestația în anulare](/servicii/contestatie-in-anulare). Niciuna dintre aceste căi nu permite reluarea integrală a apelului la simpla cerere a părții.

## Când ai primit hotărârea?

Dacă termenul se apropie, sună-mă cu actele în față. Ca [avocat penalist în București](/), îți explic ce putem solicita în apel și ce presupune [reprezentarea în instanță](/servicii/aparare-instanta-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 410 CPP - Termenul de declarare a apelului | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-410)
- [Art. 412 CPP - Declararea și motivarea apelului | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-412)
- [Art. 418 CPP - Neagravarea situației în propriul apel | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-418)
- [Art. 420 CPP - Judecarea apelului | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-420)

## Servicii conexe

- [Camera preliminară](/servicii/camera-preliminara)
- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Revizuire penală](/servicii/revizuire-penala)
- [Redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal)

<!-- END RO 03 -->

---

## Configurare 04 | Acord de recunoaștere a vinovăției

- URL: /servicii/acord-recunoastere-vinovatie
- Title tag: Acord de recunoaștere a vinovăției | Avocat Bogdan Lamatic
- Meta description: Ce accepți când semnezi acordul cu procurorul? Verific încadrarea, pedeapsa propusă, modul de executare și consecințele asupra despăgubirilor.

<!-- START RO 04 -->

# Avocat pentru acord de recunoaștere a vinovăției

Ți s-a propus să recunoști fapta în schimbul unei anumite pedepse? Înainte să semnezi, cere să vezi exact cum este descrisă fapta, ce încadrare juridică accepți și ce se propune cu privire la executarea pedepsei.

Pot să studiez probele, să discut cu procurorul și să te asist la încheierea acordului și în fața instanței care îl verifică.

## Când poți încheia un acord cu procurorul?

Acordul poate fi inițiat de inculpat sau de procuror în cursul [urmăririi penale](/servicii/urmarire-penala), după punerea în mișcare a acțiunii penale. Asistența juridică este obligatorie la încheierea acordului.

Conform art. 480 din Codul de procedură penală, legea trebuie să prevadă pentru infracțiunea în discuție amenda sau închisoarea de cel mult 15 ani. Din probe trebuie să rezulte suficiente date despre existența faptei și vinovăția inculpatului. Verific și limitele stabilite prin avizul procurorului ierarhic superior.

## Ce verific înainte să accepți propunerea?

### Descrierea faptei și încadrarea juridică

Într-un dosar cu mai multe tranzacții, de exemplu, verific dacă acordul îți atribuie toate operațiunile sau numai pe cele la care ai participat. Dacă accepți că ai semnat un document, dar contești că știai că este fals, discutăm această diferență înainte de orice recunoaștere.

### Pedeapsa și modul de executare

Îți explic pedeapsa propusă, obligațiile pe care ar trebui să le respecți și eventualele interdicții. Verific dacă o condamnare anterioară poate schimba ceea ce vei avea efectiv de executat.

### Prejudiciul și bunurile tale

Verific ce sume au fost plătite și dacă există o tranzacție sau un acord de mediere privind despăgubirile. Discutăm separat despre confiscare și despre bunurile indisponibilizate.

Dacă propunerea include suspendarea sub supraveghere, e important să știi în ce împrejurări poți ajunge la [revocarea suspendării](/servicii/revocarea-suspendarii).

## Cu cât se reduc limitele de pedeapsă?

Pentru inculpatul major, art. 480 alin. (4) prevede reducerea cu o treime a limitelor închisorii și cu o pătrime a limitelor amenzii. Reducerea privește limitele prevăzute de lege. Pedeapsa concretă și modul de executare trebuie analizate separat.

## Ce se întâmplă după semnare?

Procurorul sesizează instanța. Aceasta poate admite acordul sau îl poate respinge în condițiile art. 485, inclusiv dacă soluția este nelegală ori nejustificat de blândă. În caz de respingere, dosarul se întoarce la procuror pentru continuarea urmăririi penale.

Pentru sentința pronunțată în această procedură, art. 488 prevede un termen de [apel](/servicii/apel-penal) de 10 zile de la comunicare.

## Întrebări frecvente

### Mai pot încheia acordul dacă am primit rechizitoriul?

Dacă ai fost trimis în judecată pentru acea faptă, acordul nu se mai negociază în etapa de judecată. Verific dacă poți solicita [procedura simplificată în instanță](/servicii/procedura-simplificata).

### Procurorul este obligat să accepte propunerea mea?

Nu. Pot formula o propunere motivată, însă încheierea acordului presupune ca tu și procurorul să ajungeți la o soluție în limitele legii.

### Dacă instanța admite acordul, mai pot fi obligat să plătesc despăgubiri?

Da. În lipsa unei tranzacții sau a unui acord de mediere, instanța care admite acordul de recunoaștere lasă nesoluționată acțiunea civilă. Pretențiile pot fi urmărite separat.

## Ai primit deja o propunere?

Spune-mi ce faptă ți se impută și când urmează să discuți cu procurorul. Un [avocat specializat în drept penal](/) te poate ajuta să compari propunerea cu opțiunile pe care le-ai avea la [judecarea dosarului în instanță](/servicii/aparare-instanta-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 478 CPP - Titularii acordului de recunoaștere a vinovăției și limitele acestuia | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-478)
- [Art. 480 CPP - Condițiile încheierii acordului de recunoaștere a vinovăției | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-480)
- [Art. 485 CPP - Soluțiile instanței | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-485)
- [Art. 488 CPP - Calea de atac | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-488)

## Servicii conexe

- [Camera preliminară](/servicii/camera-preliminara)
- [Judecata în primă instanță](/servicii/judecata-prima-instanta)
- [Recurs în casație](/servicii/recurs-in-casatie)
- [Contestație în anulare](/servicii/contestatie-in-anulare)
- [Revizuire penală](/servicii/revizuire-penala)
- [Redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal)

<!-- END RO 04 -->

---

## Configurare 05 | Procedura simplificată de judecată

- URL: /servicii/procedura-simplificata
- Title tag: Procedura simplificată în procesul penal | Bogdan Lamatic
- Meta description: Ce trebuie să recunoști și când poți cere procedura simplificată? Exemplu de calcul al reducerii limitelor de pedeapsă și diferența față de acord.

<!-- START RO 05 -->

# Procedura simplificată în procesul penal

Ai primit rechizitoriul și te gândești să recunoști faptele pentru a beneficia de reducerea limitelor de pedeapsă? Înainte de primul termen, citește descrierea fiecărei fapte și notează ce nu corespunde cu ce s-a întâmplat.

Putem compara acuzația cu declarațiile și documentele din dosar. Îți explic ce efecte poate avea recunoașterea și ce probe ar fi util să mai ceri dacă alegi judecata obișnuită.

## Ce trebuie să recunoști?

Procedura prevăzută de art. 374 alin. (4) și art. 375 din Codul de procedură penală presupune recunoașterea în totalitate a faptelor reținute în sarcina ta. Ea poate fi cerută dacă acțiunea penală nu vizează o infracțiune pentru care legea prevede detențiunea pe viață.

De exemplu, poți recunoaște că ai condus mașina, dar să contești ora la care procurorul susține că ai condus. Dacă ora contează pentru stabilirea alcoolemiei, diferența poate influența apărarea într-un dosar de [alcool la volan](/servicii/alcool-la-volan).

## Cum ceri judecata în procedură simplificată?

Discutăm opțiunea înainte de începerea cercetării judecătorești. Instanța te ascultă asupra cererii și decide dacă o admite, după ce ascultă concluziile procurorului și ale celorlalte părți. Legea permite și folosirea unui înscris autentic pentru recunoașterea faptelor și solicitarea acestei proceduri.

Dacă cererea este admisă, judecata se bazează pe probele administrate în urmărirea penală și pe înscrisurile prezentate în condițiile legii. Dacă ai nevoie să fie audiat un martor pentru a demonstra că fapta s-a petrecut altfel, discutăm înainte dacă este potrivită [judecata de drept comun](/servicii/judecata-prima-instanta).

## Cum se calculează reducerea pedepsei?

În condițiile art. 396 alin. (10), pentru un inculpat major, limitele închisorii se reduc cu o treime, iar limitele amenzii cu o pătrime.

**Exemplu de calcul.** Dacă limitele aplicabile sunt între 3 și 9 ani de închisoare, după reducerea cu o treime limitele devin 2 și 6 ani, presupunând că nu intervin alte cauze de modificare. Instanța stabilește pedeapsa concretă. Exemplul nu anticipează soluția unui dosar.

Dacă dosarul privește mai multe infracțiuni concurente, reducerea limitelor pentru fiecare faptă și [calculul sporului la contopire](/servicii/contopirea-pedepselor) sunt operațiuni diferite.

## Care este diferența față de acordul de recunoaștere a vinovăției?

La [acordul de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie), discuți cu procurorul în timpul urmăririi penale și accepți inclusiv încadrarea juridică și soluția convenită, supusă controlului instanței.

În procedura simplificată soliciți instanței să judece pe baza faptelor recunoscute. Nu ai o pedeapsă convenită în avans. Dacă problema privește doar încadrarea juridică, verificăm cum poate fi discutată fără a schimba faptele recunoscute.

## Întrebări frecvente

### Dacă recunosc faptele, primesc automat suspendare?

Nu. Suspendarea executării pedepsei sub supraveghere are condiții proprii. Verific inclusiv dacă legea o permite pentru infracțiunea din dosarul tău.

### Dacă instanța respinge cererea, pierd automat reducerea?

Nu în toate cazurile. Art. 396 alin. (10) acoperă și anumite situații în care cererea a fost respinsă, iar instanța reține aceeași situație de fapt pe care ai recunoscut-o. Verific motivul respingerii și soluția pronunțată.

### Mai pot face apel dacă am recunoscut faptele?

Da, în condițiile legii. Putem analiza prin [apel penal](/servicii/apel-penal), de exemplu, calculul limitelor de pedeapsă, individualizarea sau despăgubirile.

## Ai nelămuriri despre faptele descrise în rechizitoriu?

Arată-mi înainte de termen pasajul care îți ridică semne de întrebare. Ca [avocat penalist](/), îți explic ce consecințe are pentru [apărarea ta în instanță](/servicii/aparare-instanta-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 374 CPP - Aducerea la cunoștință a învinuirii, lămuriri și cereri | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-374)
- [Art. 375 CPP - Procedura în cazul recunoașterii învinuirii | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-375)
- [Art. 377 CPP - Cercetarea judecătorească în cazul recunoașterii învinuirii | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-377)
- [Art. 396 CPP - Rezolvarea acțiunii penale | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-396)

## Servicii conexe

- [Camera preliminară](/servicii/camera-preliminara)
- [Recurs în casație](/servicii/recurs-in-casatie)
- [Contestație în anulare](/servicii/contestatie-in-anulare)
- [Revizuire penală](/servicii/revizuire-penala)
- [Redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal)

<!-- END RO 05 -->

---

## Configurare 06 | Recurs în casație

- URL: /servicii/recurs-in-casatie
- Title tag: Recurs în casație în materie penală | Avocat Bogdan Lamatic
- Meta description: Ai primit decizia definitivă din apel? Verific dacă poți declara recurs în casație, termenul de 30 de zile și motivele prevăzute de art. 438 CPP.

<!-- START RO 06 -->

# Avocat pentru recurs în casație în materie penală

Ai primit decizia definitivă din apel și crezi că instanța a aplicat greșit legea? Trimite-mi data comunicării, sentința și decizia de apel. Dacă ai depus deja o cerere de recurs în casație, am nevoie și de ea.

Verific dacă hotărârea poate fi atacată la Înalta Curte de Casație și Justiție și dacă problema pe care o semnalezi se încadrează într-unul dintre cazurile prevăzute de lege.

## Ce hotărâri pot fi atacate?

Art. 434 din Codul de procedură penală permite atacarea deciziilor pronunțate în apel de curțile de apel și de Înalta Curte de Casație și Justiție, cu anumite excepții. Sunt excluse deciziile prin care s-a dispus rejudecarea cauzei. Există și alte excluderi, între care hotărârile pronunțate în materia executării pedepselor.

Contează și cine a formulat [apelul penal](/servicii/apel-penal), ce a cerut și în ce mod s-a schimbat soluția. Verific aceste aspecte înainte să îți propun redactarea recursului.

## Ce motive pot susține un recurs în casație?

### Fapta reținută de instanță nu este prevăzută de legea penală

Pornesc de la situația de fapt stabilită definitiv. Compar conduita descrisă în hotărâre cu cerințele legii penale. Dacă argumentul presupune ca judecătorii să creadă un alt martor sau să stabilească o altă cronologie, trebuie să analizăm limitele acestei căi de atac.

### Instanța a greșit în privința încetării procesului penal

Din 13 iunie 2026, art. 438 alin. (1) pct. 8, modificat prin Legea nr. 94/2026, privește atât încetarea dispusă greșit, cât și situația în care instanța trebuia să dispună încetarea și nu a făcut-o.

Verific motivele de apel și pasajul în care instanța a analizat problema. Dacă existau probe privind o cauză de încetare pe care instanța a omis să o examineze, verific separat și condițiile [contestației în anulare](/servicii/contestatie-in-anulare).

### Pedeapsa a fost stabilită în afara limitelor legale

Refac calculul pentru fiecare infracțiune și verific reducerile sau majorările aplicabile. O pedeapsă pe care o consideri prea severă, dar care se încadrează în limitele legii, nu justifică prin ea însăși motivul de la art. 438 alin. (1) pct. 12.

## Care este termenul și unde se depune cererea?

Termenul este de **30 de zile de la comunicarea deciziei instanței de apel**, potrivit art. 435. Cererea motivată și înscrisurile se depun la instanța a cărei hotărâre este atacată.

În cerere indic motivul legal, pasajele relevante din decizie și soluția solicitată. Înalta Curte verifică mai întâi admisibilitatea în principiu.

## Întrebări frecvente

### Recursul în casație suspendă executarea pedepsei?

Depunerea cererii nu suspendă automat executarea. În condițiile art. 441, instanța care admite în principiu cererea sau completul care judecă recursul poate dispune motivat suspendarea totală ori parțială.

### Ce fac dacă am descoperit o probă nouă?

Spune-mi ce fapt necunoscut la judecarea cauzei poate dovedi. În această situație verific dacă sunt îndeplinite condițiile pentru [revizuire penală](/servicii/revizuire-penala).

### Pot depune alt recurs dacă primul a fost respins?

Art. 438 alin. (3) împiedică persoana care a declarat recursul respins să formuleze o nouă cerere împotriva aceleiași hotărâri, indiferent de motiv. De aceea verific de la început toate motivele posibile.

## Ai decizia de apel și dovada comunicării?

Spune-mi ce parte din hotărâre consideri nelegală. Ca [avocat penalist din București](/), pot analiza dacă recursul este admisibil și ce alte [căi de atac în materie penală](/servicii/aparare-instanta-penala) merită verificate.

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 434 CPP - Hotărârile supuse recursului în casație | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-434)
- [Art. 435 CPP - Termenul de declarare a recursului în casație | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-435)
- [Art. 438 CPP - Cazurile în care se poate face recurs în casație | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-438)
- [Art. 441 CPP - Suspendarea executării | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-441)
- [Legea nr. 94/2026 privind modificarea art. 438 alin. (1) pct. 8 CPP](https://legislatie.juridice.ro/act/1996308197aa)

## Servicii conexe

- [Camera preliminară](/servicii/camera-preliminara)
- [Judecata în primă instanță](/servicii/judecata-prima-instanta)
- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Procedura simplificată de judecată](/servicii/procedura-simplificata)
- [Redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal)

<!-- END RO 06 -->

---

## Configurare 07 | Contestație în anulare

- URL: /servicii/contestatie-in-anulare
- Title tag: Contestație în anulare în materie penală | Bogdan Lamatic
- Meta description: Apelul s-a judecat fără să fii citat legal? Verific motivele, termenul de 30 de zile, excepțiile și instanța competentă pentru contestația în anulare.

<!-- START RO 07 -->

# Avocat pentru contestație în anulare în materie penală

Ai aflat că apelul s-a judecat fără să fii citat la adresa comunicată instanței? Sau judecata a avut loc fără avocat, deși asistența juridică era obligatorie?

Spune-mi data la care ai primit decizia de apel și ce s-a întâmplat la termenul pe care îl contești. Verific actele de citare, încheierile de ședință și motivarea deciziei.

## Când poți face contestație în anulare?

Art. 426 din Codul de procedură penală enumeră cazurile în care poate fi atacată o hotărâre penală definitivă. Iată câteva dintre situațiile pe care le verific.

### Nu ai fost citat legal în apel

Compar adresa declarată în dosar cu adresa la care s-a trimis citația, dovada de comunicare și mențiunile din încheiere. Dacă ai fost legal citat, verific dacă ai fost în imposibilitatea de a te prezenta și de a anunța instanța.

### Apelul s-a judecat fără apărarea obligatorie

Verific de ce era obligatorie asistența, cine a fost desemnat să te apere și cine a participat efectiv la ședință. Dacă avocatul tău a lipsit, caut și actele privind o eventuală substituire sau desemnarea unui avocat din oficiu.

### Existau probe privind o cauză de încetare a procesului

Identific documentele care existau la momentul condamnării și verific dacă instanța a examinat problema. Contează dacă judecătorii au omis să analizeze cauza de încetare sau dacă au analizat-o și au respins argumentul.

În această a doua situație verific inclusiv dacă este deschis un [recurs în casație](/servicii/recurs-in-casatie). Cele două cereri au condiții și termene proprii.

## În ce termen se depune contestația?

Potrivit art. 428, termenul depinde de litera din art. 426 pe care se întemeiază cererea.

- **30 de zile de la comunicarea deciziei instanței de apel** pentru cazurile de la lit. a) și c)-h), inclusiv pentru problema citării în apel.
- **Oricând** pentru cazurile de la lit. b) și i), privind existența probelor pentru o cauză de încetare, respectiv existența a două hotărâri definitive împotriva aceleiași persoane pentru aceeași faptă.

Dacă au trecut deja 30 de zile, trebuie să stabilim ce motiv se aplică în realitate. De exemplu, termenul pentru citarea nelegală în apel rămâne cel de 30 de zile.

## Unde se depune și ce urmează?

Cererea se introduce la instanța care a pronunțat hotărârea a cărei anulare se cere. Dacă se invocă autoritatea de lucru judecat, este competentă instanța la care a rămas definitivă ultima hotărâre.

Instanța examinează mai întâi admisibilitatea în principiu. În cerere identific actele din dosar și anexez dovezile pe care se sprijină motivul invocat.

## Întrebări frecvente

### Pot contesta din nou declarația unui martor?

Simplul dezacord cu aprecierea declarației nu este suficient. Dacă au apărut împrejurări necunoscute la judecată, verific dacă este posibilă [revizuirea hotărârii](/servicii/revizuire-penala).

### Ce fac dacă nu am știut deloc de proces?

Trebuie să refacem istoricul citării de la prima instanță până la apel. Dacă ai fost condamnat în lipsă, analizez și [redeschiderea procesului penal](/servicii/redeschiderea-procesului-penal).

### Se suspendă executarea dacă depun cererea?

Suspendarea trebuie analizată separat. Instanța o poate dispune în condițiile art. 430. Până la o asemenea decizie, simpla depunere a contestației nu oprește executarea.

## Ce documente ai primit de la instanță?

Pentru o primă discuție cu un [avocat de drept penal](/), pregătește decizia, plicul și dovada adresei comunicate instanței. Dacă ai primit o sentință care nu este definitivă, verifică mai întâi ce [căi de atac](/servicii/aparare-instanta-penala) ai la dispoziție.

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 426 CPP - Cazurile de contestație în anulare | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-426)
- [Art. 428 CPP - Termenul de introducere a contestației în anulare | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-428)
- [Art. 429 CPP - Instanța competentă | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-429)
- [Art. 430 CPP - Suspendarea executării | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-430)

## Servicii conexe

- [Camera preliminară](/servicii/camera-preliminara)
- [Judecata în primă instanță](/servicii/judecata-prima-instanta)
- [Apel penal](/servicii/apel-penal)
- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Procedura simplificată de judecată](/servicii/procedura-simplificata)

<!-- END RO 07 -->

---

## Configurare 08 | Revizuire penală

- URL: /servicii/revizuire-penala
- Title tag: Revizuirea unui dosar penal | Cerere, motive și termene
- Meta description: Ai descoperit un fapt nou după condamnare? Verific dacă poți cere revizuirea hotărârii definitive, ce dovezi sunt utile și unde se depune cererea.

<!-- START RO 08 -->

# Avocat pentru revizuirea unei hotărâri penale definitive

Ai găsit un document pe care instanța nu l-a avut sau ai aflat despre o împrejurare care ar putea schimba soluția din dosar? Păstrează originalul și notează când, de la cine și în ce condiții l-ai obținut.

Ca să verific dacă poți cere revizuirea, am nevoie de hotărârea definitivă și de explicația ta despre ce anume dovedește informația nouă.

## Ce înseamnă o împrejurare nouă pentru dosarul tău?

Imaginează-ți că instanța a reținut că tu ai ridicat o marfă de la un depozit. După condamnare, găsești în arhiva transportatorului o evidență a predării către altă persoană.

Verific dacă identitatea celui care a ridicat marfa era deja cunoscută instanței, dacă documentul privește transportul din dosar și dacă această împrejurare poate schimba concluzia pe care se bazează condamnarea.

Data la care ai obținut documentul este doar unul dintre repere. Contează ce fapt dovedește și dacă judecătorii îl cunoșteau la soluționarea cauzei.

## Pentru ce alte motive se poate cere revizuirea?

Art. 453 din Codul de procedură penală prevede și alte situații. Printre ele se află, în condițiile legii, următoarele cazuri.

- Un martor a săvârșit infracțiunea de mărturie mincinoasă, iar declarația a influențat soluția.
- Un înscris pe care s-a întemeiat hotărârea a fost declarat fals, iar falsul a influențat soluția.
- Două sau mai multe hotărâri penale definitive nu se pot concilia.

Pentru primele două situații verific inclusiv cum se poate dovedi motivul invocat, potrivit art. 454. Dacă un martor își schimbă declarația după proces, trebuie examinat ce explică schimbarea și ce alte acte o susțin.

## Care este termenul pentru revizuire penală?

În favoarea condamnatului, regula este că cererea poate fi formulată oricând, inclusiv după executarea pedepsei. Pentru cazul special de la art. 453 alin. (1) lit. f), termenul este de un an de la publicarea deciziei Curții Constituționale în Monitorul Oficial. Verific separat dacă acea decizie poate fi invocată în dosarul tău.

Pentru revizuirea în defavoarea persoanei se aplică alte reguli. Dacă ai primit o astfel de cerere, spune-mi data descoperirii împrejurării invocate și cine a formulat-o.

## Cum pregătesc cererea de revizuire?

Identific motivul legal și pasajul din hotărâre pe care îl poate afecta. Explic legătura dintre ele, indic probele și anexez înscrisurile relevante.

Cererea se adresează, de regulă, instanței care a judecat cauza în [primă instanță](/servicii/judecata-prima-instanta). Pentru hotărâri care nu se pot concilia, competența se stabilește potrivit regulilor speciale. Instanța verifică mai întâi admisibilitatea în principiu.

## Întrebări frecvente

### Poate familia să solicite revizuirea?

Da. Un membru de familie poate cere revizuirea în favoarea condamnatului, inclusiv după decesul acestuia.

### Pot cere revizuirea dacă instanța a aplicat greșit legea?

Trebuie identificat un caz legal de revizuire. Dacă problema privește exclusiv legalitatea unei decizii din apel, verific urgent și termenul pentru [recurs în casație](/servicii/recurs-in-casatie).

### Se suspendă executarea pedepsei?

Simpla cerere nu suspendă executarea. Odată cu admiterea în principiu sau ulterior, instanța poate dispune motivat suspendarea totală ori parțială.

## Ce ai descoperit după judecată?

Pentru o primă discuție cu un [avocat penalist](/), descrie pe scurt împrejurarea nouă. Dacă problema este că nu ai știut de proces, consultă și condițiile pentru [redeschiderea procesului](/servicii/redeschiderea-procesului-penal) sau pagina despre [apărare în instanță și căi de atac](/servicii/aparare-instanta-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 453 CPP - Cazurile de revizuire | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-453)
- [Art. 455 CPP - Persoanele care pot cere revizuirea | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-455)
- [Art. 457 CPP - Termenul de introducere a cererii | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-457)
- [Art. 459 CPP - Admiterea în principiu | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-459)

## Servicii conexe

- [Camera preliminară](/servicii/camera-preliminara)
- [Apel penal](/servicii/apel-penal)
- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Procedura simplificată de judecată](/servicii/procedura-simplificata)
- [Contestație în anulare](/servicii/contestatie-in-anulare)

<!-- END RO 08 -->

---

## Configurare 09 | Redeschiderea procesului penal

- URL: /servicii/redeschiderea-procesului-penal
- Title tag: Redeschiderea procesului penal după judecata în lipsă
- Meta description: Ai aflat despre o condamnare în România? Verific termenul de o lună, citarea și regulile aplicabile după extrădare sau predarea pe mandat european.

<!-- START RO 09 -->

# Redeschiderea procesului penal dacă ai fost judecat în lipsă

Ai aflat la un control de frontieră că ai fost condamnat în România? Spune-mi unde te afli, ce autoritate ți-a comunicat informația și dacă ai primit un document în care apare numărul dosarului.

Pentru a verifica termenul, am nevoie de data primei notificări oficiale și, dacă ai fost adus în România, de data la care ți-a fost comunicată hotărârea după revenirea în țară.

## Când ești considerat judecat în lipsă?

Art. 466 din Codul de procedură penală are în vedere două situații principale pentru persoana condamnată definitiv.

- Nu ai fost citat la proces și nici nu ai aflat în alt mod oficial despre acesta.
- Știai de proces, dar ai lipsit dintr-un motiv justificat și nu ai putut anunța instanța.

Verific la ce adresă au fost trimise citațiile, cine a primit actele și ce apare în încheierile de ședință. Dacă ai fost internat, de exemplu, trebuie să lămurim și ce te-a împiedicat să informezi instanța.

## Care este termenul pentru redeschiderea procesului penal?

Regula este de **o lună** din ziua în care ai aflat printr-o notificare oficială că împotriva ta s-a desfășurat un proces penal. Păstrează notificarea și dovada primirii. O lună calendaristică nu înseamnă întotdeauna 30 de zile.

### Dacă ai fost extrădat sau predat în România

Pentru persoana condamnată definitiv și judecată în lipsă, față de care un stat străin a dispus [extrădarea](/servicii/extradare) sau predarea în baza unui [mandat european de arestare](/servicii/mandat-european-arestare), art. 466 alin. (3) stabilește un reper special. Termenul curge de la comunicarea hotărârii de condamnare după aducerea în țară.

Dacă te-ai întors singur în România, spune-mi acest lucru. Trebuie verificat dacă sunt îndeplinite condițiile regulii speciale.

## Ce poate împiedica redeschiderea?

Verific dacă ai solicitat să fii judecat în lipsă. Verific și dacă ai desemnat un avocat ales sau un mandatar care s-a prezentat în proces. Contează cine l-a desemnat și la ce termen s-a prezentat.

O altă situație relevantă este comunicarea legală a sentinței urmată de nedeclararea [apelului](/servicii/apel-penal), renunțarea la declararea lui ori retragerea apelului. În aceste cazuri, art. 466 alin. (2) exclude calificarea ca persoană judecată în lipsă.

## Unde se depune cererea?

Cererea scrisă și motivată se adresează instanței care a judecat cauza în primă instanță. Dacă ești deținut, o poți depune și la administrația locului de deținere.

În funcție de motiv, pot folosi acte privind domiciliul din străinătate, dovezi de comunicare, documente medicale și actele de predare. Dacă instanța admite cererea, hotărârile pronunțate în lipsă se desființează de drept, iar judecata se reia din faza desfășurată în lipsa ta.

## Întrebări frecvente

### Pot începe verificările din străinătate?

Da. Spune-mi ce instanță a pronunțat condamnarea și ce acte ai primit. Pot verifica dosarul din România și pot discuta cu avocatul care te asistă în statul în care te afli.

### Am avut un avocat din oficiu. Mai pot cere redeschiderea?

Desemnarea din oficiu trebuie deosebită de alegerea unui avocat de către tine. Verific și citarea, notificările și eventualele declarații date în dosar.

### Dacă am lipsit doar la apel, ce pot face?

Analizez de ce ai lipsit și cum ai fost citat. În funcție de acte, poate fi relevantă și [contestația în anulare](/servicii/contestatie-in-anulare). Termenele trebuie verificate separat.

## Când ai aflat despre condamnare?

Dacă suni din străinătate, spune-mi și ora locală a următoarei ședințe. Ca [avocat penal în București](/), îți explic ce putem verifica în România și cum poate continua [apărarea în instanță](/servicii/aparare-instanta-penala).

## Temeiuri legale și surse

- [Codul de procedură penală, Legea nr. 135/2010 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Art. 466 CPP - Redeschiderea procesului penal în cazul judecării în lipsa persoanei condamnate | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-466)
- [Art. 467 CPP - Cererea de redeschidere a procesului penal | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-467)
- [Art. 469 CPP - Judecarea cererii de redeschidere a procesului | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-469)

## Servicii conexe

- [Camera preliminară](/servicii/camera-preliminara)
- [Judecata în primă instanță](/servicii/judecata-prima-instanta)
- [Acord de recunoaștere a vinovăției](/servicii/acord-recunoastere-vinovatie)
- [Procedura simplificată de judecată](/servicii/procedura-simplificata)
- [Recurs în casație](/servicii/recurs-in-casatie)
- [Revizuire penală](/servicii/revizuire-penala)

<!-- END RO 09 -->

---

## 6. Verificări de acceptanță înainte și după publicare

1. Rulează verificarea tipurilor, testele și build-ul complet. Compară fiecare bloc editorial cu textul sursă, inclusiv ancorele, cifrele, diacriticele și trimiterile legale. Nu înlocui numeralele automat și nu converti o lună în 30 de zile. 31 întrebări și 31 răspunsuri în total. Verifică menținerea distincției dintre art. 426 lit. b) și art. 438 alin. (1) pct. 8, în forma din 13 iunie 2026.
2. Pe domeniul principal, fă GET la fiecare URL, inclusiv fără JavaScript. Cere HTTP 200 direct, conținut complet, niciun noindex sau blocaj robots, canonical propriu, 1 main, 1 H1, title și description unice. Verifică și URL-urile din linkurile către paginile vechi și ancorele către cazuri. Pentru sursele externe care blochează solicitările automate, deschide manual și confirmă titlul actului. Nu declara validate linkurile inaccesibile.
3. Verifică separat cele 90 de legături orientate distincte între paginile noi în main, excluzând navigația globală și breadcrumbs. Din acestea 43 apar în paragrafe sau liste editoriale și 47 în Servicii conexe. Fiecare pagină are un link contextual spre homepage. Confirmă cele 11 trimiteri din 9 pagini vechi, caseta cu 10 destinații unice și lipsa linkurilor către sine în textele editoriale. Ignoră în acest calcul blocurile comune și sursele.
4. Verifică pe desktop 1440 px și pe mobil 390 px, în Chromium prin Playwright. Testează meniul, submeniul, Tab, Enter, Escape, footerul, butoanele de contact, FAQ, lungimea titlurilor, vizibilitatea CTA-urilor și lipsa scrollului orizontal. Verifică href-urile de contact fără să expediezi mesaje. Rulează axe-core. Verifică și o pagină EN pentru regresii.
5. Compară JSON-LD din HTML cu DOM după hidratare, apoi navighează din /servicii la pilon, către subpagini, înapoi și către o pagină veche. Verifică să nu rămână taguri, titluri sau entități din pagina precedentă. Validează Schema.org Validator și Google Rich Results Test dacă ai acces. Nu inventa ratinguri și nu confunda lipsa unui rezultat îmbogățit pentru Service cu o eroare de sintaxă.
6. Verifică egalitatea dintre lista vizibilă și ItemList în /servicii și /harta-site, fiecare poziție și URL. Verifică prezența în sitemap.xml. Reconfirmă cele 14 pagini de drept penal internațional fără meta keywords, cu hreflang și selector RO/EN intacte.
7. Predă un raport pentru fiecare URL cu testele reușite, erorile, verificările omise și starea reală pe domeniul principal. Indexabilitatea tehnică și indexarea Google se raportează separat. Nu modifica site-ul în afara elementelor specificate.

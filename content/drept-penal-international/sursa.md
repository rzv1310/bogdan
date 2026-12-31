# Lovable | Drept penal internațional | avocatpenalbucuresti.ro

## Instrucțiuni de implementare. Nu publica această parte ca text al paginii

Implementează integral cele 7 pagini RO din acest document. Păstrează textele, diacriticele, persoana întâi și ordinea secțiunilor. Nu rezuma, nu completa cu texte generice și nu modifica serviciile existente în afara legăturilor indicate. Nu crea pagini EN în această etapă.

### 1. Componente și structură

- Inspectează componentele reale, datele, rutele și procesul de prerandare. Reutilizează modelul paginii /servicii/masuri-preventive pentru P0 și /servicii/arest-preventiv pentru P1-P6. Păstrează antetul, culorile, lățimile, tipografia, fotografia, cardul avocatului, componentele de contact, comportamentul mobil și footerul existente.
- Fiecare delimitator „P0” până la „P6” începe o pagină. Numărul, câmpurile tehnice și marcajele dintre acolade duble sunt instrucțiuni interne. Nu le afișa. Primul titlu cu un singur # este H1. Folosește paragrafele dintre H1 și {{HERO}} în primul ecran. La {{HERO}} redă CTA-ul telefonic „Sună-mă acum - +40 745 506 443” cu tel:+40745506443, mesajul de asumare personală și cardul profesional din șablon. Preia datele și recenziile din sursa comună, fără valori introduse manual. Păstrează un singur H1 și un singur main.
- ## înseamnă H2, ### înseamnă H3. Pe P0 cele șase H3 din „În ce situație te afli?” sunt carduri, în ordinea dată. În FAQ folosește componenta existentă, cu câte un H3 pentru fiecare întrebare și răspuns prezent în HTML. La {{WA}} inserează o singură dată butonul „Scrie-mi pe WhatsApp” către https://wa.me/40745506443. Nu trimite automat detalii despre caz.
- La {{CONTACT}} redă titlul „Contact | Evaluare inițială gratuită”, paragraful imediat următor din document, apoi „Prima discuție este gratuită și confidențială.” și butoanele „Sună-mă acum” și „Scrie-mi pe WhatsApp”. Nu dubla paragraful standard. Păstrează formularul existent dacă șablonul îl include. După resurse, redă blocurile comune ale paginii de serviciu. Nu adăuga estimări de onorariu, promisiuni de rezultat, spețe, disponibilitate permanentă sau competențe profesionale străine.
- Adaugă sub fiecare secțiune de resurse aceeași notă discretă, o singură dată. „Informațiile sunt generale. Procedura și termenele depind de actele dosarului, de statele implicate și de legea aplicabilă. Dacă ai fost reținut sau ai primit o hotărâre, verifică imediat termenul indicat în act.”
- Redă linkurile Markdown ca ancore HTML reale. Resursele juridice se deschid pe site-ul sursă. Verifică și corectează numai destinația dacă sursa oficială s-a mutat. Nu inventa trimiteri.

### 2. Integrare în site

În /servicii, după „Crypto și active digitale”, înainte de „Alte cauze penale”, inserează în grupul „Criminalitate economică și dosare complexe” o casetă H3 identică vizual cu celelalte. Pe desktop, dacă rămâne singură pe rând, folosește lățimea rândului și două coloane de linkuri. Pe mobil folosește o singură coloană. Textul casetei este următorul.

**Drept penal internațional**

Asistență juridică în proceduri de extrădare, mandate europene de arestare, notificări INTERPOL și alte forme de cooperare judiciară internațională în materie penală.

- [Extrădare](/servicii/extradare)
- [Mandat european de arestare](/servicii/mandat-european-arestare)
- [Notificări roșii INTERPOL](/servicii/interpol)
- [Recunoașterea hotărârilor penale străine](/servicii/recunoastere-hotarari-penale-straine)
- [Transferul persoanelor condamnate](/servicii/transfer-persoane-condamnate)
- [Asistență penală pentru cetățeni străini](/servicii/avocat-cetateni-straini)

[Vezi pagina de drept penal internațional](/servicii/drept-penal-international)

Adaugă P0 în lista comună RO „Arii de practică” din footer. Nu modifica meniul principal. În cele două pagini de mai jos, adaugă câte o frază la sfârșitul secțiunii indicate, înaintea CTA-ului, numai dacă nu există deja un link echivalent.

- /servicii/arest-preventiv, la finalul secțiunii „În ce situație ești acum?” - „Dacă un alt stat din UE cere predarea ta, vezi ce presupune executarea unui [mandat european de arestare](/servicii/mandat-european-arestare).”
- /servicii/audiere-politie-parchet, la finalul secțiunii „Ce fac pentru tine înainte și în timpul audierii” - „Dacă nu înțelegi suficient limba română, vezi cum poți solicita un interpret și [asistență juridică pentru cetățeni străini](/servicii/avocat-cetateni-straini).”

### 3. SEO și publicare

- Păstrează URL-urile plate, fără slash final. Verifică rutele înainte de creare. Refolosește ruta dacă există deja. Nu crea aliasuri sau o pagină separată pentru cooperare judiciară. Setează exact title și description din fiecare fișă, fără sufix automat suplimentar. Canonical absolut propriu pe https://avocatpenalbucuresti.ro. Păstrează og:url, og:title, og:description, imaginea socială și metadatele Twitter conform șablonului.
- Breadcrumbs vizibile și BreadcrumbList identice. P0 are Acasă > Servicii > Drept penal internațional. P1-P6 au Acasă > Servicii > Drept penal internațional > eticheta proprie. Elementele anterioare paginii curente sunt linkuri, inclusiv P0. Folosește poziții consecutive de la 1.
- Reutilizează generatorul comun JSON-LD al serviciilor, cu aceleași @id pentru cabinet, avocat și WebSite, aceleași name și alternateName. WebPage și Service au URL-uri și identificatori proprii, provider trimite la cabinetul existent. Refolosește FAQPage numai conform șablonului, cu întrebări și răspunsuri identice textului vizibil. Dacă pagina pilon folosește ItemList, include cele șase destinații în ordinea vizibilă. Fără grafuri duplicate, ratinguri sau locații suplimentare.
- Actualizează lista de servicii, /harta-site, sitemap.xml, contoarele, ItemList și prerandarea. Păstrează intacte paginile EN. Nu declara hreflang en către homepage sau către o traducere inexistentă. Păstrează comportamentul selectorului pentru pagini fără corespondent. Nu schimba datele de publicare ale paginilor vechi. Folosește date reale la lansare.
- Publică toate cele 7 pagini împreună în producție prin același flux Netlify ca restul serviciilor. Pagini publice, indexabile, fără autentificare, fără noindex sau blocaj robots. Nu lăsa linkuri goale. Dacă nu ai acces la publicare, precizează exact ce ai implementat și ce nu ai putut verifica live. Verificările finale sunt la sfârșitul documentului.

---

## P0 | Fișă tehnică

URL /servicii/drept-penal-international  
Breadcrumb Drept penal internațional  
Title Avocat drept penal internațional | Bogdan Lamatic  
Description Ai un dosar penal în care sunt implicate două state? Verific procedura, actele și termenele pentru extrădare, mandat european de arestare sau transfer.

# Avocat de drept penal internațional în București

Ai fost oprit la frontieră sau ai aflat că un alt stat cere arestarea ta? Poate că o persoană apropiată execută o pedeapsă în străinătate și vrei să afli dacă se poate întoarce în România.

Spune-mi în ce țară se află persoana, ce autoritate a contactat-o și când are următorul termen. Îți explic ce se poate face în România și când trebuie să discutăm cu un avocat din celălalt stat.

{{HERO}}

## Ce verific imediat după ce mă contactezi

1. **Unde se află persoana.** Dacă este privată de libertate, identific locul de deținere și autoritatea în fața căreia urmează să fie prezentată.
2. **Care este actul de la care a pornit procedura.** Caut denumirea, autoritatea emitentă, numărul dosarului și scopul solicitării.
3. **Ce decizie urmează.** Verific dacă se discută arestarea, predarea, recunoașterea unei condamnări sau doar audierea unei persoane.
4. **Cât timp avem.** Verific ora pronunțării, data comunicării și calea de atac prevăzută pentru actul respectiv.

## În ce situație te afli?

### Extrădare

Un stat solicită României predarea unei persoane pentru o anchetă, o judecată sau executarea unei condamnări. Verific tratatul aplicabil și motivele pentru care te poți opune.

[Ce poți face dacă se cere extrădarea ta](/servicii/extradare)

### Mandat european de arestare

Ai fost oprit în România în baza unui mandat emis de o autoritate judiciară din alt stat al UE. Înainte de a decide dacă accepți predarea, trebuie să înțelegi ce efecte are declarația ta.

[Cum se judecă un mandat european de arestare](/servicii/mandat-european-arestare)

### Notificări roșii INTERPOL

Ai aflat despre o alertă la un control de frontieră sau ai obținut între timp o hotărâre prin care mandatul a fost retras. Verific ce demers poți face pentru accesul la date, corectarea sau ștergerea lor.

[Cum verifici și contești datele INTERPOL](/servicii/interpol)

### Recunoașterea hotărârilor penale străine

O instanță din străinătate a pronunțat o hotărâre care poate conta într-un dosar din România. Identific efectul urmărit și actele necesare pentru a-l solicita.

[Când ai nevoie de recunoașterea hotărârii](/servicii/recunoastere-hotarari-penale-straine)

### Transferul persoanelor condamnate

O persoană apropiată vrea să execute în România restul unei pedepse primite în străinătate. Verific situația executării și legăturile pe care le are cu România.

[Ce presupune transferul într-un penitenciar din România](/servicii/transfer-persoane-condamnate)

### Asistență penală pentru cetățeni străini

Ai primit o citație în limba română ori ai fost chemat la o audiere și ai nevoie de interpret. Te ajut să înțelegi în ce calitate participi și ce drepturi ai.

[Asistență pentru cetățeni străini în România](/servicii/avocat-cetateni-straini)

## Ce îmi poți trimite pentru prima evaluare

- Prima pagină a actului și partea în care apare măsura dispusă.
- Data și ora următoarei audieri sau ședințe de judecată.
- Datele de contact ale avocatului din străinătate, dacă ai unul și dorești să discutăm.

Dacă suni pentru cineva reținut și nu ai actele, spune-mi unde a avut loc oprirea și când ai vorbit ultima dată cu persoana respectivă.

{{WA}}

## Ce înseamnă cooperarea judiciară internațională în materie penală?

Într-un dosar penal, autoritățile dintr-un stat pot avea nevoie de probe, de predarea unei persoane sau de executarea unei hotărâri în alt stat. În România, Legea nr. 302/2004 reglementează aceste proceduri împreună cu instrumentele europene și tratatele aplicabile.

De exemplu, o autoritate judiciară dintr-un alt stat al UE poate solicita printr-un ordin european de anchetă audierea ta în România. Dacă actul cere doar audierea, din el nu rezultă că se solicită și predarea ta. Verific în ce calitate ai fost citat și ce măsură concretă trebuie efectuată.

## Cum pregătesc apărarea când dosarul implică două state

Separ demersurile care se fac în România de cele care țin de dosarul străin. Dacă mandatul a fost retras, de exemplu, solicit documentul care confirmă retragerea și verific dacă autoritatea română l-a primit înaintea termenului.

Dacă ai nevoie de un [avocat penalist în București](/), pot analiza actele românești și, cu acordul tău, pot discuta cu avocatul care te reprezintă în statul emitent.

## Întrebări frecvente

### Cum aflu dacă este vorba despre extrădare sau despre un mandat european?

Verificăm ce autoritate cere predarea și ce act a emis. Pentru predarea între statele UE se folosește, de regulă, mandatul european de arestare. În relația cu alte state trebuie verificat acordul aplicabil.

### Pot fi audiat în România într-un dosar deschis în străinătate?

Da. Verifică instituția care te citează, calitatea în care ești chemat și dacă audierea se face în persoană sau prin videoconferință.

### Pot să te contactez dacă sunt în străinătate?

Da. Spune-mi țara, ora locală a termenului și ce act ai primit din România. Dacă ai fost reținut în străinătate, cere imediat acces la un avocat acolo.

### Trebuie să traduc toate documentele înainte să te contactez?

Poți începe cu actul în limba în care l-ai primit. După ce identificăm procedura, îți spun ce documente trebuie traduse și în ce formă.

### Cât costă asistența într-un dosar internațional?

Contează câte acte trebuie analizate, urgența și termenele la care este necesară prezența mea. Îți comunic onorariul pentru activitatea din România și discutăm separat eventualele traduceri sau servicii ale unui avocat din alt stat.

{{CONTACT}}

Spune-mi ce stat a emis actul și unde se află acum persoana vizată. Dacă termenul este astăzi, începe cu ora și instanța.

## Resurse oficiale

- [Ministerul Justiției - proceduri și instrumente de cooperare judiciară](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [Directiva 2014/41/UE privind ordinul european de anchetă](https://eur-lex.europa.eu/legal-content/RO/TXT/PDF/?uri=CELEX%3A32014L0041)

---

## P1 | Fișă tehnică

URL /servicii/extradare  
Breadcrumb Extrădare  
Title Avocat extrădare București | Bogdan Lamatic  
Description Un stat cere extrădarea ta din România? Află ce verifică instanța, cum te poți opune și ce efecte are consimțământul la extrădare.

# Avocat pentru extrădare în București

Ai fost reținut în România la cererea altui stat? Dacă urmează să fii prezentat instanței, cere să discuți cu avocatul înainte să declari dacă ești de acord cu extrădarea.

Verific pe ce act se bazează cererea, ce termen ai pentru apărare și dacă există motive pentru a te opune extrădării sau arestării provizorii.

{{HERO}}

## În ce situație te afli acum?

### Ai fost oprit la frontieră

Întreabă ce stat a solicitat localizarea ta, ce măsură s-a dispus și unde vei fi dus. Dacă ți s-a vorbit despre o [notificare roșie INTERPOL](/servicii/interpol), este important să aflăm ce mandat sau hotărâre stă la baza ei.

### Ai primit o citație de la curtea de apel

Verific obiectul ședinței. Instanța poate discuta măsura arestării provizorii înainte să primească întreaga documentație necesară pentru soluționarea cererii de extrădare.

### România cere extrădarea ta din alt stat

Procedura de predare se desfășoară în statul în care ai fost găsit. Pot verifica în România actele care au stat la baza solicitării și pot comunica avocatului local informațiile relevante pentru apărare.

## Ce verific în cererea de extrădare

- Dacă datele de identificare coincid cu ale tale, inclusiv în cazul unor nume scrise diferit.
- Dacă statul solicitant urmărește judecarea ta sau executarea unei condamnări.
- Ce tratat se aplică și ce condiții impune în privința faptei și a pedepsei.
- Dacă există o hotărâre anterioară pentru aceleași fapte ori o problemă de prescripție.
- Dacă există un risc concret de tratament inuman sau degradant și ce documente îl pot demonstra.

Dacă actele sunt incomplete, identific informațiile pe care instanța le poate solicita înainte de a decide.

Dacă ai fost extrădat în România pentru executarea unei condamnări pronunțate în lipsă, păstrează dovada comunicării hotărârii după aducerea în țară. Poate fi esențială pentru [termenul de redeschidere a procesului penal](/servicii/redeschiderea-procesului-penal).

## Ce trebuie să-mi spui când mă suni

Spune-mi unde te afli, cetățenia ta, statul care cere extrădarea și ora ședinței. Dacă ai fost deja judecat, precizează dacă ai participat la proces și când ai aflat de hotărâre.

Dacă mă contactezi din partea familiei, este util să ai numărul dosarului de la curtea de apel. Putem discuta și dacă nu l-ai primit încă.

{{WA}}

## Cum te poți opune extrădării din România?

Poți contesta identitatea persoanei căutate sau poți arăta de ce condițiile extrădării nu sunt îndeplinite. Dacă susții că este vorba de altă persoană, compar datele din cerere cu actele tale. Dacă invoci o hotărâre anterioară, verific dacă privește efectiv aceleași fapte.

În procedura prevăzută de art. 49 alin. (2) din Legea nr. 302/2004, după audiere, dosarul este pus la dispoziția avocatului pentru formularea opoziției motivate în scris și indicarea probelor în termen de 8 zile. Verific imediat când a fost pus dosarul la dispoziție și ce a consemnat instanța.

Dacă ai primit deja cererea de extrădare, poți discuta cu un [avocat penal din București](/) pentru a identifica documentele și probele pe care le poți prezenta instanței în susținerea opoziției.

## Ce se întâmplă dacă accepți extrădarea?

Instanța verifică dacă ai înțeles consecințele și dacă există vreun impediment legal. Dacă admite extrădarea voluntară în condițiile art. 47 din Legea nr. 302/2004, sentința este definitivă.

Discutăm separat regula specialității. Ea limitează, cu anumite excepții, posibilitatea statului solicitant de a te urmări, judeca sau supune executării unei pedepse pentru alte fapte anterioare predării. Îți explic ce ar însemna să renunți la această protecție.

## Poți contesta hotărârea de extrădare?

În procedura obișnuită reglementată de art. 52 alin. (8) din Legea nr. 302/2004, termenul de contestație este de 5 zile de la pronunțare. Contestația se judecă la Înalta Curte de Casație și Justiție. Pentru arestarea provizorie verific separat actul și termenul aplicabil.

## Întrebări frecvente

### Un cetățean român poate fi extrădat din România?

Da, în anumite condiții. Verific cetățenia, convenția aplicabilă, reciprocitatea și celelalte cerințe legale în raport cu statul care solicită extrădarea.

### Dacă mă opun extrădării, instanța va decide dacă sunt vinovat?

Instanța română verifică îndeplinirea condițiilor extrădării. Apărarea față de acuzația propriu-zisă se pregătește în dosarul în care ești urmărit sau judecat.

### Orice solicitare din Europa este o cerere de extrădare?

Nu. Dacă o autoritate din alt stat al UE solicită predarea, verific mai întâi dacă a emis un [mandat european de arestare](/servicii/mandat-european-arestare).

### Dacă am probleme medicale, ce documente sunt utile?

Sunt utile scrisorile medicale recente, schema de tratament și o explicație a riscurilor pe care le-ar implica transportul sau întreruperea tratamentului. Importanța lor depinde de starea actuală și de etapa procedurii.

### Pot discuta cu tine dacă o rudă a fost reținută?

Da. Îmi poți transmite informațiile pe care le ai. Discut direct cu persoana vizată despre decizia de a accepta ori de a contesta extrădarea și respect confidențialitatea apărării.

{{CONTACT}}

Dacă ai deja o hotărâre, spune-mi data pronunțării. Pentru celelalte proceduri în care sunt implicate două state, vezi pagina de [drept penal internațional](/servicii/drept-penal-international).

## Resurse oficiale

- [Ministerul Justiției - extrădarea și tratatele aplicabile](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [Consiliul Europei - Convenția europeană de extrădare, nr. 024](https://www.coe.int/en/web/conventions/by-subject-matters1?module=treaty-detail&treatynum=024)

---

## P2 | Fișă tehnică

URL /servicii/mandat-european-arestare  
Breadcrumb Mandat european de arestare  
Title Avocat mandat european de arestare | Bogdan Lamatic  
Description Ai fost reținut în baza unui mandat european de arestare? Verific motivele de refuz, efectele consimțământului la predare și termenele de contestație.

# Avocat pentru mandat european de arestare în București

Un alt stat al Uniunii Europene cere predarea ta? La curtea de apel poți fi întrebat dacă ești de acord să fii predat. În procedura din România, consimțământul la predare este irevocabil.

Verific de ce a fost emis mandatul, dacă există motive pentru refuzul predării și ce consecințe are fiecare declarație pe care urmează să o dai.

{{HERO}}

## În ce situație te afli acum?

Dacă ți s-a comunicat că un alt stat solicită predarea ta, primul lucru pe care îl verific este dacă există un mandat european de arestare sau dacă se aplică [procedura de extrădare](/servicii/extradare). Condițiile și motivele pentru care te poți opune predării diferă.

### Mandatul a fost emis pentru urmărire penală sau judecată

Verific descrierea faptelor, perioada și locul în care se susține că ai fost implicat. Dacă ai primit anterior acte în acel dosar, le compar cu informațiile din mandat.

### Mandatul a fost emis pentru executarea unei pedepse

Caut hotărârea definitivă, pedeapsa aplicată și restul rămas de executat. Dacă ai fost judecat în lipsă, verific ce informații există despre citarea ta, reprezentarea prin avocat și posibilitatea de a obține o nouă judecată.

### România a emis mandatul și ai fost reținut în străinătate

Cere un avocat în statul în care ai fost reținut. În România pot identifica dosarul și hotărârea ori mandatul național care a stat la baza emiterii mandatului european. Pot transmite avocatului local documentele utile pentru termen.

Dacă la controlul de frontieră ți s-a comunicat că există și o [notificare roșie INTERPOL](/servicii/interpol), verific separat ce autoritate a solicitat-o și dacă privește același dosar.

Dacă România a emis mandatul pentru executarea unei condamnări pronunțate în lipsa ta, verific și condițiile în care ai putea cere [redeschiderea procesului penal în România](/servicii/redeschiderea-procesului-penal).

## Ce analizez înainte de ședința de judecată

1. Dacă tu ești persoana indicată în mandat și dacă actul conține informațiile necesare.
2. Dacă ai fost judecat definitiv pentru aceleași fapte și ce s-a întâmplat cu pedeapsa.
3. Dacă împrejurările dosarului permit invocarea unui motiv obligatoriu sau facultativ de refuz.
4. Dacă sunt necesare informații ori garanții suplimentare de la autoritatea emitentă.
5. Ce argumente și documente pot prezenta în privința măsurii care îți limitează libertatea.

Dacă ai și un dosar penal în România în care s-a dispus [arestarea preventivă](/servicii/arest-preventiv), verific în ce măsură această situație poate influența momentul predării către statul emitent.

Dacă România solicită predarea pentru o pedeapsă mai veche, verific separat actele care pot influența [prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei).

## Ce să pregătești pentru prima discuție

- Copia mandatului și traducerea primită, dacă sunt disponibile.
- Numele curții de apel, numărul dosarului și ora termenului.
- Hotărârea străină și dovada perioadelor de detenție, dacă există.
- Documentele privind locuința, familia și activitatea ta în România, dacă pot conta pentru cererea analizată.

{{WA}}

## Care este diferența dintre consimțământul la predare și renunțarea la regula specialității?

Prin consimțământ accepți predarea către autoritatea emitentă. Dacă ai consimțit, hotărârea asupra executării mandatului este definitivă în condițiile art. 110 alin. (2) din Legea nr. 302/2004.

Regula specialității privește ce se poate întâmpla după predare pentru alte fapte anterioare acesteia. De exemplu, dacă mandatul se referă la un dosar, dar știi că mai există unul în același stat, spune-mi înaintea audierii. Verific ce protecție ai și în ce situații legea permite excepții.

## Cât timp ai pentru contestație în România?

Contează ce a decis instanța. Art. 110 din Legea nr. 302/2004 prevede termene diferite.

- **24 de ore de la pronunțare** pentru încheierile indicate la art. 102 și art. 104 alin. (8) și (9).
- **5 zile de la pronunțare** pentru hotărârea asupra executării mandatului prevăzută la art. 109 alin. (1), dacă nu ai consimțit la predare.

Dacă familia a aflat doar că „s-a dat o soluție”, primul document pe care îl verific este minuta. Nu aștepta să primești motivarea pentru a discuta cu un [avocat specializat în drept penal](/) despre posibilitatea de a contesta hotărârea.

## Întrebări frecvente

### Dacă refuz predarea, procedura se oprește?

Nu. Curtea analizează condițiile de executare a mandatului și motivele de refuz aplicabile. Este important să explici de ce te opui și pe ce acte te bazezi.

### Pot avea avocat în ambele state?

Da. Avocatul din statul emitent poate obține informații și acte care să ajute apărarea din statul în care se judecă predarea.

### Dacă accept predarea, înseamnă că recunosc acuzația?

Consimțământul privește predarea. Poziția ta față de acuzație se discută separat în dosarul penal din statul emitent.

### Pot executa pedeapsa în România dacă am familie aici?

În anumite situații se poate analiza executarea în România. Legăturile familiale sunt doar unul dintre elemente. Verific și condițiile privind [recunoașterea hotărârii străine](/servicii/recunoastere-hotarari-penale-straine).

### Ce fac dacă nu înțeleg limba în care este redactat mandatul?

Cere interpret și semnalează ce document nu înțelegi. Poți consulta și pagina despre [asistența pentru cetățeni străini](/servicii/avocat-cetateni-straini).

{{CONTACT}}

Spune-mi dacă ai fost întrebat deja despre predare și ce ai declarat. Dacă nu știi ce act a fost emis, vezi și celelalte proceduri de [drept penal internațional](/servicii/drept-penal-international).

## Resurse oficiale

- [Ministerul Justiției - mandatul european de arestare](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [Decizia-cadru 2002/584/JAI privind mandatul european de arestare](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=celex%3A32002F0584)
- [Directiva 2013/48/UE privind accesul la avocat, art. 10](https://eur-lex.europa.eu/legal-content/RO/TXT/HTML/?uri=CELEX%3A32013L0048)

---

## P3 | Fișă tehnică

URL /servicii/interpol  
Breadcrumb Notificări roșii INTERPOL  
Title Avocat INTERPOL România | Notificări roșii și cereri CCF  
Description Ai aflat despre o notificare roșie INTERPOL? Află cum poți cere accesul la datele tale, corectarea sau ștergerea lor și ce se întâmplă cu mandatul național.

# Avocat pentru notificări roșii INTERPOL în România

Ai fost oprit la frontieră, dar numele tău nu apare pe site-ul INTERPOL? Sau dosarul din străinătate s-a închis, iar la un control recent ți s-a spus că încă figurezi ca persoană căutată?

Verific ce autoritate a emis actul inițial, ce informații ai despre alertă și dacă este utilă o cerere către Comisia de Control al Fișierelor INTERPOL (CCF).

{{HERO}}

## În ce situație te afli?

### Ai aflat verbal că figurezi în evidențele INTERPOL

Notează data, țara, locul controlului și ce ți s-a comunicat. Dacă ai primit un document, caut denumirea sistemului în care apare semnalarea. O alertă din Sistemul de Informații Schengen (SIS) și o notificare INTERPOL au proceduri diferite de verificare.

### Mandatul a fost retras sau hotărârea a fost desființată

Verific documentul prin care s-a dispus măsura și dacă privește exact dosarul din notificare. Când există mai multe mandate, retragerea unuia poate lăsa celelalte acte în vigoare.

### Crezi că ai fost confundat cu altă persoană

Comparăm numele, data și locul nașterii, cetățenia și celelalte elemente de identificare disponibile. Alegem documentele care explică diferențele, inclusiv variantele de scriere a numelui în alfabete diferite.

## Ce este o notificare roșie INTERPOL?

Prin notificarea roșie, autoritățile de poliție sunt solicitate să localizeze o persoană și să o aresteze provizoriu în vederea extrădării, predării sau unei proceduri similare. La baza notificării se află un mandat ori o decizie judiciară din statul solicitant.

Notificarea roșie nu este, în sine, un mandat internațional de arestare. Fiecare stat decide în condițiile propriei legi dacă poate dispune arestarea. Dacă ai fost reținut, apărarea în procedura locală trebuie pregătită imediat, chiar dacă ai trimis deja o cerere la CCF.

## Ce poți solicita Comisiei de Control al Fișierelor INTERPOL?

### Acces la date

Când nu știi ce informații există, poți cere acces la datele care te privesc. Răspunsul poate fi limitat de regulile de confidențialitate. Nu presupune că vei primi întregul dosar penal.

### Corectarea sau ștergerea datelor

Dacă o informație este greșită, identific exact ce trebuie corectat și documentul care arată eroarea. Pentru ștergere, explic de ce păstrarea sau utilizarea datelor contravine regulilor INTERPOL și anexez dovezile relevante.

CCF verifică prelucrarea datelor de către INTERPOL. Anularea mandatului național se solicită autorității competente din statul emitent.

## Cum se depune cererea la CCF?

Pentru o cerere nouă, accesează [portalul de depunere de pe pagina oficială CCF](https://www.interpol.int/Who-we-are/Commission-for-the-Control-of-INTERPOL-s-Files-CCF/How-to-submit-a-request). Comisia acceptă alte modalități de transmitere numai în împrejurările excepționale pe care le admite potrivit propriilor reguli.

Verific cerințele de identificare și reprezentare, pregătesc cronologia și leg fiecare solicitare de documentul care o susține. Păstrează confirmarea depunerii și numărul de înregistrare al cererii.

## Ce îmi poți spune la primul contact

Spune-mi unde ai aflat despre alertă, ce stat ar fi cerut-o și dacă ai primit vreo soluție în dosarul inițial. Pentru primul mesaj este suficientă o descriere scurtă. Stabilim apoi cum transmiți documentele de identitate și actele sensibile.

Dacă intenționezi să călătorești și ai motive să crezi că există o alertă pe numele tău, poți discuta înainte de plecare cu un [avocat penalist](/) despre verificările pe care le poți face și riscurile unei eventuale opriri la frontieră.

{{WA}}

## Întrebări frecvente

### Dacă nu apar pe lista publică, înseamnă că nu există o notificare?

Nu. Doar o parte dintre notificările roșii sunt publicate pe site. O căutare după nume nu îți poate confirma că poți călători fără riscul unei opriri.

### Cât costă o cerere la CCF?

Comisia nu percepe taxă pentru accesul la date sau pentru contestarea lor. Dacă îmi soliciți asistența, discutăm separat onorariul și eventualele cheltuieli de traducere.

### Cât durează examinarea unei cereri?

CCF indică, în mod obișnuit, 4 luni pentru decizia privind accesul și 9 luni pentru corectare sau ștergere. Termenele curg de la declararea cererii ca admisibilă. Comunicarea rezultatului poate avea loc ulterior.

### Cererea de ștergere suspendă extrădarea?

Nu te baza pe o suspendare automată. Dacă există o [cerere de extrădare](/servicii/extradare), termenele și măsurile din acel dosar trebuie verificate separat.

### Dacă INTERPOL șterge datele, mai poate exista un mandat european?

Da. Verifică separat situația [mandatului european de arestare](/servicii/mandat-european-arestare) și a semnalărilor din alte sisteme.

{{CONTACT}}

Spune-mi ce s-a întâmplat la ultimul control și dacă ai un termen în instanță. Pentru a identifica procedura aplicabilă, poți consulta și pagina de [drept penal internațional](/servicii/drept-penal-international).

## Resurse oficiale

- [INTERPOL - ce înseamnă o notificare roșie](https://www.interpol.int/How-we-work/Notices/Red-Notices)
- [CCF - depunerea cererilor prin portal](https://www.interpol.int/Who-we-are/Commission-for-the-Control-of-INTERPOL-s-Files-CCF/How-to-submit-a-request)
- [CCF - costuri, admisibilitate și termene](https://www.interpol.int/Who-we-are/Commission-for-the-Control-of-INTERPOL-s-Files-CCF/Frequently-Asked-Questions)

---

## P4 | Fișă tehnică

URL /servicii/recunoastere-hotarari-penale-straine  
Breadcrumb Recunoașterea hotărârilor penale străine  
Title Recunoașterea hotărârilor penale străine | Bogdan Lamatic  
Description Ai o condamnare în străinătate? Verific dacă hotărârea poate produce efecte în România și ce acte sunt necesare pentru perioadele executate în alt stat.

# Avocat pentru recunoașterea hotărârilor penale străine

Ai executat o pedeapsă în altă țară și vrei ca perioada respectivă să fie luată în calcul într-un dosar din România? Sau ai primit o citație prin care afli că o instanță română urmează să recunoască o condamnare străină?

Primul lucru pe care îl verific este ce efect ar avea hotărârea în România. De acest răspuns depind procedura, autoritatea competentă și documentele necesare.

{{HERO}}

## De ce ai nevoie de recunoașterea hotărârii?

### Există deja un proces penal în România

Verific dacă problema recunoașterii poate fi soluționată în dosarul aflat în curs. Compar faptele, datele și soluțiile din cele două state, inclusiv atunci când denumirea infracțiunii diferă.

### Ai terminat de executat pedeapsa în străinătate

Dacă soliciți deducerea unei perioade de detenție, am nevoie de confirmarea oficială a executării și de datele exacte ale privării de libertate. Data liberării și data la care statul străin consideră pedeapsa executată pot fi diferite.

### Alt stat cere executarea pedepsei în România

Verific ce hotărâre a fost transmisă, dacă este definitivă și executorie, durata pedepsei și ce perioade sunt deja recunoscute ca executate. Dacă persoana se află încă în detenție în străinătate, verific și procedura de [transfer al persoanei condamnate](/servicii/transfer-persoane-condamnate).

Dacă pentru executarea aceleiași pedepse a fost emis și un [mandat european de arestare](/servicii/mandat-european-arestare), analizez în ce condiții condamnarea poate fi recunoscută și pedeapsa executată în România.

## Ce documente verific

- Hotărârea integrală și soluția dată în calea de atac, dacă a existat una.
- Dovada caracterului definitiv și, când se cere executarea, a caracterului executoriu.
- Certificatul sau adresa autorității străine privind executarea pedepsei.
- Actele despre arest, încarcerare, liberare și eventualele modificări ale pedepsei.
- Citația sau actul din dosarul român în care vrei să folosești hotărârea.

Dacă ai doar un extras de cazier, putem identifica împreună ce documente lipsesc. Înainte de a plăti traducerea întregului dosar, verificăm ce acte sunt necesare.

Înainte să suporți costurile traducerii întregului dosar din străinătate, poți consulta un [avocat de drept penal](/) pentru a stabili ce documente sunt necesare în procedura din România.

{{WA}}

## Cererea se depune separat sau în dosarul existent?

Pentru alte efecte decât executarea pedepsei în detenție, art. 147 din Legea nr. 302/2004 permite, în condițiile sale, două modalități de recunoaștere.

**Pe cale principală**, persoana interesată sau procurorul poate sesiza judecătoria competentă în funcție de domiciliul persoanei, în ipoteza reglementată de alin. (1).

**Pe cale incidentală**, problema recunoașterii se poate ridica într-un proces penal în curs. În faza urmăririi penale o examinează procurorul, iar în faza judecății, instanța care soluționează cauza.

Dacă se solicită executarea în detenție a unei condamnări străine, verific procedura distinctă aplicabilă statului emitent și persoanei condamnate.

## Cum verific perioada executată în străinătate?

Întocmesc un tabel cu fiecare interval de detenție, dosarul pentru care ai fost privat de libertate și documentul care confirmă perioada. Îl compar cu perioadele deja deduse în România.

De exemplu, o adeverință de penitenciar poate indica numai ziua încarcerării după condamnare. Dacă ai fost arestat anterior în același dosar, caut actul care confirmă și acel interval.

În cazul art. 147 alin. (3), statul străin trebuie să confirme că pedeapsa a fost executată integral sau este considerată executată. Pentru deducere contează perioada efectiv executată. Verific și temeiul pentru care perioada poate fi dedusă în dosarul tău.

Dacă ai nevoie de un certificat de cazier pentru angajare, verific și ce efect are condamnarea din străinătate asupra [reabilitării](/servicii/reabilitare-cazier-judiciar).

## Întrebări frecvente

### O traducere autorizată este suficientă pentru recunoaștere?

Traducerea permite citirea actului. Pentru a stabili efectul lui juridic verific și soluția definitivă, procedura aplicabilă și, după caz, documentele de executare.

### Pot solicita recunoașterea dacă între cele două state nu există un tratat?

În situațiile prevăzute de art. 147 alin. (4), lipsa unui tratat nu împiedică întotdeauna recunoașterea. Trebuie explicat de ce este necesară în cauza respectivă sau cum poate contribui la îmbunătățirea situației persoanei ori la reintegrarea ei.

### Se judecă din nou acuzația în România?

În procedura de recunoaștere se verifică dacă hotărârea poate produce efectul solicitat. Dacă urmărești desființarea condamnării, trebuie analizate căile disponibile în statul în care a fost pronunțată.

### Am primit o citație, deși nu am depus nicio cerere. Este posibil?

Da. Procedura poate porni și la inițiativa autorităților. Verific cine a sesizat instanța, ce se cere și cum te poate afecta soluția.

### Dacă am două condamnări, perioadele de detenție se adună automat?

Nu. Verific raportul dintre fapte, datele hotărârilor, ce s-a executat și dacă vreun interval a fost deja valorificat. Două documente pot descrie aceeași perioadă.

{{CONTACT}}

Spune-mi ce rezultat urmărești în România și dacă există deja un dosar. Pentru alte proceduri între state, vezi pagina de [drept penal internațional](/servicii/drept-penal-international).

## Resurse oficiale

- [Ministerul Justiției - cooperarea în materie penală](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [Decizia-cadru 2008/909/JAI - recunoașterea hotărârilor privind pedepse privative de libertate în UE](https://eur-lex.europa.eu/eli/dec_framw/2008/909/oj/ron/pdf)

---

## P5 | Fișă tehnică

URL /servicii/transfer-persoane-condamnate  
Breadcrumb Transferul persoanelor condamnate  
Title Transferul persoanelor condamnate în România | Bogdan Lamatic  
Description O persoană apropiată execută o pedeapsă în străinătate? Află ce acte sunt utile pentru transferul în România și cum se verifică restul de pedeapsă.

# Transferul persoanelor condamnate în România

Cineva din familie execută o pedeapsă în străinătate și vrea să fie mai aproape de casă? Pentru a verifica dacă poate continua executarea în România, am nevoie de țara în care se află, hotărârea de condamnare și situația actuală a pedepsei.

Dacă a depus deja o cerere în penitenciar, spune-mi când a depus-o și ce răspuns a primit. Așa putem identifica autoritatea care a primit ultima solicitare.

{{HERO}}

## În ce etapă se află cererea de transfer?

### Persoana condamnată vrea să înceapă procedura

Verific dacă hotărârea este definitivă, cât a rămas de executat și ce legături are persoana cu România. În funcție de stat, identific unde poate fi exprimată dorința de transfer și cine poate transmite oficial hotărârea.

### Cererea a fost depusă, dar familia nu a primit răspuns

Pornesc de la dovada depunerii. O cerere înregistrată la penitenciar nu înseamnă că documentele au ajuns deja în România. Verific dacă s-a luat o decizie privind transmiterea lor și dacă există o referință a autorității destinatare.

### Există un dosar în România

Verific hotărârea străină, certificatul sau documentele echivalente și datele privind detenția. Dacă între timp persoana a mai executat o parte din pedeapsă, verific dacă este necesară o situație actualizată.

## Ce condiții contează pentru transfer?

În relația dintre statele UE verific regulile privind recunoașterea și executarea pedepselor privative de libertate. Pentru alte state verific convenția, protocoalele sau acordul bilateral aplicabil. Aceeași listă de condiții nu se aplică tuturor statelor.

Analizez în special cetățenia, locul în care persoana trăia înainte de condamnare, unde urmează să locuiască după liberare și sprijinul pe care îl poate primi aici. Dacă există o decizie de expulzare, verific statul de destinație și efectele deciziei asupra procedurii.

Transferul unei persoane condamnate și [procedura de extrădare](/servicii/extradare) au scopuri diferite. Prin transfer se urmărește continuarea executării unei pedepse în alt stat, în timp ce extrădarea poate fi solicitată inclusiv pentru desfășurarea urmăririi penale sau a judecății.

## Ce acte poate pregăti familia?

- Hotărârea de condamnare și dovada că a rămas definitivă.
- Denumirea penitenciarului, referința cererii și răspunsurile primite.
- Documentul care arată începutul detenției, perioadele deduse și restul de executat.
- Acte privind domiciliul sau reședința și relația cu membrii familiei din România.
- Dacă este relevantă, decizia privind expulzarea după executarea pedepsei.

Dacă nu ai acces la actele din penitenciar, spune-mi ce a primit persoana condamnată. Stabilim ce putem solicita și în baza cărui mandat.

Dacă un membru al familiei tale execută o pedeapsă în străinătate, mă poți contacta direct, [avocat Bogdan Lamatic](/), pentru a discuta despre posibilitatea transferului și documentele pe care le poți obține din România.

Dacă persoana execută deja pedeapsa în România și are o problemă medicală gravă, verific dacă actele disponibile pot susține o [cerere de întrerupere a executării](/servicii/intreruperea-executarii-pedepsei).

{{WA}}

## Cum se stabilește cât mai rămâne de executat?

Compar durata pedepsei cu perioadele de detenție confirmate de autoritatea străină. Verific dacă arestarea anterioară condamnării a fost deja inclusă și dacă documentul arată data până la care s-a făcut calculul.

În procedura europeană, perioada de privare de libertate executată în legătură cu pedeapsa respectivă se deduce din durata totală. Dacă natura sau durata sancțiunii ridică o problemă de compatibilitate cu legea română, verific limitele în care instanța o poate adapta.

[Recunoașterea hotărârii penale străine](/servicii/recunoastere-hotarari-penale-straine) și deplasarea efectivă între penitenciare sunt etape distincte. După soluția instanței verific ce mai trebuie transmis pentru organizarea transferului.

După transfer, pentru [liberarea condiționată](/servicii/liberare-conditionata) verific situația actualizată a zilelor executate și modul în care au fost luate în calcul perioadele din străinătate.

## Întrebări frecvente

### Pot cere eu transferul soțului meu?

Poți pregăti acte despre familie și locuință și poți cere informații în limitele permise. Verificăm separat cine poate iniția formal procedura și dacă este necesară declarația soțului tău.

### Este obligatoriu acordul persoanei condamnate?

Depinde de instrumentul aplicabil. În UE există situații în care transferul se poate face și fără consimțământ. Verific cetățenia, statul în care persoana trăiește și eventualele măsuri de expulzare înainte de a trage o concluzie.

### Transferul garantează o liberare mai rapidă?

Nu. Trebuie verificate regulile de executare aplicabile după transfer. O dată estimată pentru liberarea condiționată în statul de condamnare nu devine automat data liberării în România.

### Pot alege penitenciarul din România?

Poți documenta unde locuiește familia și ce dificultăți întâmpină la vizite. Transferul în România nu garantează repartizarea într-un anumit penitenciar.

### Dacă persoana este încă în arest preventiv, se aplică această procedură?

Procedura prezentată aici privește executarea unei condamnări definitive. Dacă procesul continuă, verificăm ce măsură este în vigoare și ce demersuri sunt posibile în statul respectiv.

### Cât durează transferul?

Depinde de procedura aplicabilă și de etapa la care s-a ajuns. Pentru a estima ce urmează, verific data transmiterii oficiale, eventualele solicitări de completare și dacă hotărârea din România a rămas definitivă.

{{CONTACT}}

Spune-mi în ce țară se află penitenciarul și data ultimului răspuns scris. Dacă întrebarea privește o altă procedură între state, vezi pagina de [drept penal internațional](/servicii/drept-penal-international).

## Resurse oficiale

- [Ministerul Justiției - transferarea persoanelor condamnate](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [Decizia-cadru 2008/909/JAI - transmiterea hotărârii, consimțământul și executarea pedepsei](https://eur-lex.europa.eu/eli/dec_framw/2008/909/oj/ron/pdf)

---

## P6 | Fișă tehnică

URL /servicii/avocat-cetateni-straini  
Breadcrumb Asistență penală pentru cetățeni străini  
Title Avocat penal pentru cetățeni străini în România | Bogdan Lamatic  
Description Ai fost citat sau reținut în România și nu înțelegi limba română? Află cum soliciți un interpret, ce acte se traduc și cum poți contacta consulatul.

# Avocat penal pentru cetățeni străini în România

Ai fost chemat la Poliție sau la Parchet în România și nu înțelegi ce scrie în citație? Dacă urmează să fii audiat, spune autorității în ce limbă poți înțelege întrebările și cere un interpret dacă ai nevoie.

Spune-mi unde te afli, la ce oră trebuie să te prezinți și ce limbă vorbești. Verific în ce calitate ai fost chemat și cum te pot asista.

{{HERO}}

## În ce situație te afli acum?

### Ai primit o citație în limba română

Caut în document instituția, numărul dosarului și calitatea în care ești chemat. Un martor, un suspect și o persoană vătămată au drepturi și obligații diferite. Dacă citația nu lămurește situația, verific ce informații putem obține înainte de [audierea la Poliție sau la Parchet](/servicii/audiere-politie-parchet).

### Ai fost reținut în România

Cere să ți se explice motivul măsurii într-o limbă pe care o înțelegi și să discuți cu un avocat. Dacă dorești să fie anunțat consulatul, comunică acest lucru autorității. Spune-mi ora la care ai fost privat de libertate și unde te afli acum.

Dacă ai fost reținut la solicitarea altui stat, îți pot acorda [asistență juridică în procedura de extrădare](/servicii/extradare) și pot verifica motivele pe care le poți invoca pentru a te opune extrădării.

### Ai fost oprit la intrarea sau ieșirea din țară

Verific dacă este vorba despre un dosar penal român, o restricție de deplasare ori o solicitare a altui stat. Dacă există un [mandat european de arestare](/servicii/mandat-european-arestare), trebuie pregătită și discuția despre predare.

Dacă polițiștii de frontieră ți-au spus că figurezi în evidențele INTERPOL, verific dacă este vorba despre o [notificare roșie INTERPOL](/servicii/interpol) și ce demersuri poți face pentru corectarea sau ștergerea datelor.

### Ai fost victima unei infracțiuni în România

Te pot ajuta să descrii faptele, să identifici probele care trebuie păstrate și să stabilești cum vei primi comunicările dacă pleci din România. Pentru cererea de despăgubiri, vezi cum te pot [reprezenta ca persoană vătămată](/servicii/reprezentarea-victimelor-in-procese-penale).

## Ce verific înainte de audiere

- Dacă ți s-a comunicat în ce calitate participi și, când ești acuzat, ce faptă ți se impută.
- Dacă înțelegi suficient limba în care se desfășoară audierea și dacă a fost solicitat un interpret.
- Ce acte ai primit, ce ai semnat și dacă ai primit un exemplar.
- Dacă există o măsură care îți limitează deplasările sau îți impune să te prezinți la anumite date.

## Ce să-mi comunici la primul contact

Spune-mi localitatea, autoritatea, limba în care poți discuta și ora următoarei întâlniri. Dacă suni din străinătate pentru un membru al familiei, precizează când ai vorbit ultima dată cu el și de unde te-a sunat.

Nu este nevoie să trimiți fotografia pașaportului în primul mesaj.

Dacă te afli în străinătate și ai primit o citație din România, poți discuta cu un [avocat penalist în București](/) înainte de a-ți organiza deplasarea, pentru a clarifica în ce calitate ai fost chemat și ce presupune audierea.

Dacă ești încă în străinătate, putem discuta actele într-o [consultație juridică online](/servicii/consultanta-penala-online) înainte de deplasare.

{{WA}}

## Ce poți spune dacă ai nevoie de interpret?

Dacă nu înțelegi suficient limba română, poți arăta persoanei care te audiază următorul text. Completează spațiul cu limba pe care o înțelegi.

> Nu înțeleg suficient limba română. Am nevoie de un interpret de limba ________. Vreau să discut cu un avocat înainte de audiere.

Pentru un suspect sau inculpat care nu înțelege limba procedurii, interpretarea necesară exercitării dreptului la apărare este gratuită. Dacă nu înțelegi interpretarea ori o frază a fost redată greșit, spune imediat ce nu ai înțeles și cere să fie consemnată problema.

## Ce documente se traduc?

Pentru suspecți și inculpați, dreptul la traducere privește documentele esențiale pentru apărare. Printre acestea se află decizia privind privarea de libertate, actul de acuzare și hotărârea instanței. Dacă ai nevoie și de alte acte, explic de ce sunt importante pentru apărare și solicit traducerea lor în condițiile legii.

Înainte să semnezi o declarație, cere să îți fie redat integral conținutul într-o limbă pe care o înțelegi. Dacă o dată, un nume sau o explicație a fost consemnată greșit, cere corectarea înainte de semnare.

## Întrebări frecvente

### Am nevoie de interpret dacă vorbesc puțin românește?

Contează dacă poți înțelege întrebările, acuzația și consecințele declarației tale. Dacă te descurci în conversații obișnuite, dar nu înțelegi actele sau termenii folosiți, explică această dificultate și cere interpret.

### Pot cere să fie anunțat consulatul dacă sunt reținut?

Da. Dacă ești cetățean străin privat de libertate, poți cere informarea autorităților consulare și comunicarea cu acestea. Dacă ai solicitat protecție internațională ori te temi să fie contactate autoritățile țării de origine, spune-i imediat avocatului.

### Pot pleca din România după audiere?

Verific dacă există o interdicție de deplasare, limite teritoriale sau obligații de prezentare. Dacă ești sub [control judiciar](/servicii/control-judiciar), trebuie citite obligațiile exacte din actul prin care s-a dispus măsura.

### Poate familia mea din străinătate să contacteze avocatul?

Da. Familia poate transmite informații despre locul în care te afli și actele primite. Discut cu tine ce informații pot comunica mai departe.

### Dacă am semnat deja o declarație pe care nu am înțeles-o, ce pot face?

Notează când și unde ai semnat, cine a participat și ce explicații ai primit. Verific declarația, cum s-a asigurat interpretarea și ce cereri se pot formula în etapa actuală a dosarului.

{{CONTACT}}

Dacă audierea este astăzi, spune-mi ora din România și limba în care ai nevoie de interpret. Pentru o solicitare venită din alt stat, vezi pagina de [drept penal internațional](/servicii/drept-penal-international).

## Resurse oficiale

- [Directiva 2010/64/UE - interpretarea și traducerea în procedurile penale](https://eur-lex.europa.eu/legal-content/RO/TXT/?toc=OJ%3AL%3A2010%3A280%3AFULL&uri=uriserv%3AOJ.L_.2010.280.01.0001.01.RON)
- [Directiva 2013/48/UE - accesul la avocat și comunicarea cu autoritățile consulare](https://eur-lex.europa.eu/legal-content/RO/TXT/HTML/?uri=CELEX%3A32013L0048)

---

## Sfârșitul textelor publice | Verificări pentru Lovable

1. Rulează verificarea tipurilor, testele și buildul complet. Compară inventarul anterior cu cel nou. Pentru rute integral noi diferența trebuie să fie +7 pagini RO, fără dubluri și fără modificarea numărului de pagini EN. Păstrează toate rutele existente.
2. Verifică sursa HTML inițială pentru fiecare pagină. Confirmă title, descriere, canonical, H1, textul integral, întrebările și răspunsurile, ancorele și JSON-LD. Nicio etichetă internă, instrucțiune sau variabilă de lucru în textul public. Verifică absența textelor standard duplicate.
3. Verifică /servicii, cardurile P0, cele 6 legături contextuale spre pilon, linkurile între servicii, cele două legături din paginile vechi și footerul. Verifică fiecare destinație, inclusiv linkurile externe. Pentru site-uri oficiale care resping cereri automate, verifică în browser și raportează separat orice rezultat neconcludent.
4. Verifică în Chromium cu Playwright la 390 și 1440 px, apoi navigarea directă și prin router. Parcurge /servicii > P0 > P2 > P4 > P5 > P0 > P3, apoi P1 și P6. La fiecare trecere verifică titlul, canonical, breadcrumb, FAQ și eliminarea datelor JSON-LD ale paginii anterioare. Testează și înapoi/înainte, refresh și selectorul RO/EN.
5. Testează apăsarea CTA-urilor fără inițierea efectivă a apelurilor sau trimiterea de mesaje. Verifică linkurile tel și WhatsApp, focusul, navigarea din tastatură, contrastul, FAQ-urile, bara mobilă și textele lungi. Rulează axe-core. Fără suprapuneri sau scroll orizontal.
6. Validează JSON-LD în Schema.org Validator și tipurile acceptate în Google Rich Results Test pentru fiecare pagină, dacă sunt accesibile. Nu raporta eligibilitate garantată pentru FAQ sau Service. Dacă un test extern nu poate fi efectuat, precizează acest lucru.
7. După deploy, verifică prin solicitări GET directe cele 7 URL-uri de producție, status 200 real, conținut distinct, canonical propriu, lipsa noindex inclusiv în X-Robots-Tag, accesul pentru crawlere, harta HTML și XML. Verifică și versiunea mobilă live. Nu considera un deploy preview sau răspunsul generic al aplicației confirmare de publicare.
8. Returnează un tabel cu cele 7 linkuri live, status HTTP, H1, canonical, linkuri, schema, mobile, axe și orice verificare rămasă. Confirmă separat actualizarea /servicii și a celor două hărți. Distinge publicarea și indexabilitatea de indexarea efectivă în Google.


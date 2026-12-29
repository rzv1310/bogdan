# Lovable | Executarea pedepselor și reabilitare | RO

Implementează integral acest document pe avocatpenalbucuresti.ro. Publică toate cele 10 pagini în aceeași versiune de producție, prin fluxul Netlify folosit pentru Apărare în instanță și căi de atac. Paginile sunt publice, LIVE și indexabile. Nu le lăsa în preview sau draft. Dacă nu ai acces la publicare, precizează acest lucru și separă rezultatele de build de verificările pe domeniul principal.

## 1. Reguli editoriale și de implementare

- Fișierul conține instrucțiuni, configurări și conținut. Publică numai textele indicate pentru casetă, linkurile editoriale din paginile vechi și blocurile delimitate START RO / END RO. Nu afișa marcajele, identificatorii, tabelele tehnice sau instrucțiunile. Transformă Markdown în HTML semantic. Redă textele integral, inclusiv întrebările, paragrafele, listele și linkurile. Nu scurta conținutul și nu adăuga texte comerciale.
- Folosește template-ul RO pentru /servicii/aparare-instanta-penala și /servicii/apel-penal, componentele comune și stilurile existente. Reutilizează registrul de servicii, mecanismul de prerandare și generatoarele existente. Nu edita manual doar HTML-ul compilat. Nu modifica paginile EN. Nu crea URL-uri pentru sinonime, modele, etape sau variante geografice.
- Fiecare pagină are un main, un H1, apoi exact cele două paragrafe introductive. Butonul vizibil imediat sub introducere este „Sună-mă acum - +40 745 506 443” cu href="tel:+40745506443". Sub acesta, „Mă ocup personal de dosar”. Reutilizează profilul, fotografia și datele profesionale existente. În blocul de profil, numele „Avocat Bogdan Lamatic” trimite la /despre-mine. Păstrează harta în zona dedicată locației. Nu adăuga rezultate, clienți, cifre, tarife sau promisiuni. Nu introduce recenzii statice.
- Păstrează H2 și H3 exact la nivelurile indicate. Grupează vizual situațiile de sub primul H2 al pilonului ca pe pagina despre apărarea în instanță. FAQ se afișează deschis, cu fiecare întrebare H3 urmată de răspuns în HTML, în stilul actual. Nu duplica întrebările cu un alt modul.
- Ultima secțiune de contact din fiecare text este H2. După paragraful său, inserează o singură dată „Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale.” Apoi butoanele „Sună-mă acum” și „Scrie-mi pe WhatsApp” cu tel:+40745506443 și https://wa.me/40745506443. Nu dubla CTA-urile prin montarea simultană a unui bloc generic. Păstrează bara mobilă și mecanismul de consimțământ. Nu precompleta WhatsApp cu date de dosar și nu trimite informații sensibile în analytics.
- În „Temeiuri legale și surse” afișează lista din fiecare bloc. Portalul Legislativ este sursa oficială. JURIDICE.ro este un reper editorial cu linkuri direct la articolele din versiunea consultată. Sub listă afișează „Informațiile sunt generale. Pentru calculul unui termen trebuie verificate actul primit, modul de comunicare și regulile aplicabile dosarului tău.” Nu afișa o dată fictivă de verificare profesională. Dacă observi o modificare legislativă, raporteaz-o punctual pentru verificare de către avocat.
- Pentru fiecare subpagină, după surse, afișează „Servicii conexe” cu lista dată. Pe pilon, cele nouă proceduri sunt deja legate în text. Nu le repeta la final. Toate linkurile interne se deschid în aceeași filă, cu href real inclus în HTML, fără UTM, nofollow, sponsored sau ugc. Păstrează stilul actual fără a îngroșa automat ancorele.
- Exemplele de calcul, situațiile de fapt și cifrele din exemple au rol ilustrativ. Nu le prezenta ca dosare ale cabinetului. Nu transforma exemplele în spețe reale.

- Document autonom. Include cele 10 texte, logica de calcul, testele, câmpurile generatorului și textele pentru 7 modele în Word și PDF. Marcajele dintre acolade duble sunt instrucțiuni de montare, nu conținut vizibil. Dacă împarți implementarea în etape, păstrează o singură lansare completă. Nu publica butoane inactive, simulări incomplete sau linkuri către documente încă negenerate. Dacă poți doar salva codul, raportează exact ce ai făcut. Nu pretinde că ai confirmat domeniul.
- Păstrează H2, H3, textele, cifrele și ancorele. Corectează orice eroare tehnică de randare fără a schimba textul juridic. Înainte de lansare verifică forma în vigoare a articolelor. Semnalează diferențele pentru avocat, fără a pretinde că Bogdan a aprobat conținutul sau formulele.

## 2. Caseta din /servicii și navigarea

Păstrează cele patru casete actuale de la „Asistență și apărare în dosare penale”. Inserează ca al cincilea card, imediat după „Drept penal internațional” și înainte de următorul H2 „Criminalitate economică și dosare complexe”. Pe desktop ocupă toată lățimea grilei cu bullets pe două coloane, ordine DOM 01-09. Pe mobil folosește o singură coloană. Copiază stilul cardului Apărare în instanță, inclusiv contur, fundal și spațieri.

H3: Executarea pedepselor și reabilitare

Paragraf: Ai primit un mandat de executare sau vrei să afli când poți cere liberarea condiționată ori reabilitarea? Verific hotărârea, termenele și actele de care ai nevoie.

Bullets în această ordine, apoi linkul de la baza cardului, fără alt link pe H3.

- [Liberare condiționată](/servicii/liberare-conditionata)
- [Reabilitare și ștergere cazier judiciar](/servicii/reabilitare-cazier-judiciar)
- [Contestație la executare penală](/servicii/contestatie-executare-penala)
- [Contopirea pedepselor](/servicii/contopirea-pedepselor)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei)
- [Prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei)
- [Revocarea suspendării executării pedepsei](/servicii/revocarea-suspendarii)

[Vezi toate serviciile privind executarea pedepselor și reabilitarea](/servicii/executarea-pedepselor)

În dropdownul Servicii RO desktop și mobil și în footer RO, după Drept penal internațional și înainte de Criminalitate economică, adaugă doar „Executarea pedepselor și reabilitare” spre /servicii/executarea-pedepselor, o singură dată în fiecare listă. Folosește sursa comună. Asigură derulare în meniu pe ecrane scurte. Nu crea butoane separate în header.

## 3. Linkuri editoriale din paginile vechi

Adaugă textul după ultimul paragraf din secțiunea H2 indicată, înaintea H2 următor. Nu modifica liste, CTA, surse sau FAQ. Evită dublurile. Nu schimba URL-urile vechi. Verifică titlul blocului în proiect în cazul unor diferențe de punctuație.

### /servicii/aparare-instanta-penala

H2 „Ce poți face după o hotărâre definitivă?”

Dacă hotărârea este clară, dar ai întrebări despre mandat, durata pedepsei sau cazier, vezi ce pot verifica în etapa de [executare a pedepselor](/servicii/executarea-pedepselor).

### /servicii/apel-penal

H2 „Ce poate decide instanța de apel?”

Dacă decizia este definitivă și apare o nelămurire la punerea ei în aplicare, verific dacă poți formula o [contestație la executare penală](/servicii/contestatie-executare-penala). În cazul unei condamnări cu executare, o problemă medicală gravă poate impune verificarea condițiilor pentru [amânarea executării](/servicii/amanarea-executarii-pedepsei) înainte de încarcerare.

### /servicii/judecata-prima-instanta

H2 „Ce soluție putem cere instanței?”

Când legea permite [suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei), îți explic ce documente pot susține această solicitare și ce obligații ar urma.

### /servicii/procedura-simplificata

H2 „Cum se calculează reducerea pedepsei?”

Dacă dosarul privește mai multe infracțiuni concurente, reducerea limitelor pentru fiecare faptă și [calculul sporului la contopire](/servicii/contopirea-pedepselor) sunt operațiuni diferite.

### /servicii/acord-recunoastere-vinovatie

H2 „Ce verific înainte să accepți propunerea?”

Dacă propunerea include suspendarea sub supraveghere, e important să știi în ce împrejurări poți ajunge la [revocarea suspendării](/servicii/revocarea-suspendarii).

### /servicii/transfer-persoane-condamnate

H2 „Cum se stabilește cât mai rămâne de executat?”

După transfer, pentru [liberarea condiționată](/servicii/liberare-conditionata) verific situația actualizată a zilelor executate și modul în care au fost luate în calcul perioadele din străinătate.

### /servicii/mandat-european-arestare

H2 „Ce analizez înainte de ședința de judecată”

Dacă România solicită predarea pentru o pedeapsă mai veche, verific separat actele care pot influența [prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei).

### /servicii/recunoastere-hotarari-penale-straine

H2 „Cum verific perioada executată în străinătate?”

Dacă ai nevoie de un certificat de cazier pentru angajare, verific și ce efect are condamnarea din străinătate asupra [reabilitării](/servicii/reabilitare-cazier-judiciar).

### /servicii/transfer-persoane-condamnate

H2 „Ce acte poate pregăti familia?”

Dacă persoana execută deja pedeapsa în România și are o problemă medicală gravă, verific dacă actele disponibile pot susține o [cerere de întrerupere a executării](/servicii/intreruperea-executarii-pedepsei).

## 4. Implementare SEO și tehnică

- Rute plate, fără slash final. Canonical absolut propriu pe fiecare pagină sub https://avocatpenalbucuresti.ro. Un singur title, description, canonical și H1. Fără meta keywords pe cele 10 pagini, inclusiv după hidratare, navigare SPA și revenire. Nu modifica regula keywords pe rutele existente. Păstrează OG, Twitter și imaginea de distribuire conform template-ului, cu metadatele specifice paginii. Nu anexa automat încă un sufix la title.
- Numai RO în această etapă. Folosește html lang="ro" și inLanguage="ro-RO". Nu inventa perechi EN. Păstrează mecanismul actual pentru paginile fără traducere, fără hreflang en către homepage, /en/services sau rute inexistente. Nu prezenta o pagină generică drept traducere. Nu schimba hreflang pe perechile existente.
- Breadcrumbs vizibile: Acasă → Servicii → Executarea pedepselor și reabilitare → eticheta paginii. Pe pilon oprește traseul la categorie. Folosește /, /servicii și URL-ul pilonului. Ultimul element este pagina curentă. Folosește aceleași etichete și poziții în BreadcrumbList, URL-uri absolute.
- Reutilizează generatorul de date structurate RO. Un singur script application/ld+json în head, @context https://schema.org și un singur @graph, la acces direct și după navigare. WebPage (#webpage) cu url, name, description, inLanguage, isPartOf, publisher, breadcrumb și mainEntity. Service (#service) cu url, name, serviceType, description, provider și mainEntityOfPage. Legături reciproce WebPage-Service prin @id. BreadcrumbList (#breadcrumb) cu poziții de la 1. Reutilizează WebSite https://avocatpenalbucuresti.ro/#website, LegalService https://avocatpenalbucuresti.ro/#legalservice și Person https://avocatpenalbucuresti.ro/despre-mine#person. Provider și publisher trimit la cabinet. Folosește datele centrale, păstrează name și alternateName. Nu genera alte firme, sedii, review-uri, note, tarif zero sau FAQPage suplimentar.
- /servicii rămâne CollectionPage cu ItemList. Construiește lista din ordinea reală a linkurilor către servicii, inclusiv caseta nouă, fără navigație globală. Verifică fiecare pereche poziție-URL, nu doar numărul. Primul inventar are 76 servicii RO, noul inventar ar avea 86 dacă nu au apărut alte modificări. /en/services rămâne cu 76.
- În /sitemap.xml include fiecare URL nou o singură dată, cu data reală a modificării. Total de referință 179 + 10 = 189. În /harta-site introdu paginile RO, fără propria adresă a hărții, actualizează contorul și ItemList în aceeași ordine (188 la inventarul de referință). /en/sitemap rămâne neschimbat. Nu fixa numere în cod. Nu schimba artificial lastmod pentru tot site-ul.
- Dacă un URL propus există deja la implementare, verifică ce conține, evită suprascrierea și semnalează conflictul. Nu crea duplicate cu „-2”.

- Nu marca întregul serviciu drept WebApplication și nu crea oferte fictive pentru calculator. Nu folosi date din formulare în titluri, canonical, JSON-LD, evenimente sau URL-uri. Păstrează /en/sitemap la 95 dacă restul inventarului este identic. Cele 10 pagini de servicii sunt singurele URL-uri HTML noi.
- Paginile 01, 02, 04 și 08 trebuie să rămână utile și fără JS. Păstrează în HTML explicațiile, exemplele și linkurile reale la fișiere. În noscript scrie „Pentru calculul interactiv activează JavaScript. Poți consulta regulile și descărca modelul fără să activezi JavaScript.”

## 5. Rute și etichete pentru navigare, breadcrumbs și Service.name

| ID | Etichetă | URL |
|---|---|---|
| 00 | Executarea pedepselor și reabilitare | /servicii/executarea-pedepselor |
| 01 | Liberare condiționată | /servicii/liberare-conditionata |
| 02 | Reabilitare și ștergere cazier judiciar | /servicii/reabilitare-cazier-judiciar |
| 03 | Contestație la executare penală | /servicii/contestatie-executare-penala |
| 04 | Contopirea pedepselor | /servicii/contopirea-pedepselor |
| 05 | Amânarea executării pedepsei | /servicii/amanarea-executarii-pedepsei |
| 06 | Întreruperea executării pedepsei | /servicii/intreruperea-executarii-pedepsei |
| 07 | Suspendarea executării pedepsei sub supraveghere | /servicii/suspendarea-executarii-pedepsei |
| 08 | Prescripția executării pedepsei | /servicii/prescriptia-executarii-pedepsei |
| 09 | Revocarea suspendării executării pedepsei | /servicii/revocarea-suspendarii |

## 6. Implementarea celor patru calculatoare

Înlocuiește fiecare marcaj CALC cu componenta aferentă. Folosește aspectul calculatorului din /blog/plangere-prealabila. H2 și introducerea fiecărei secțiuni rămân deasupra instrumentului. Sub primul profil din paginile 01, 02, 04, 08 adaugă o linie compactă de ancore către secțiunile din aceeași pagină, „Calculează”, „Descarcă modelul” și, numai la 02, „Completează online”. Fără butoane concurente în hero și fără al doilea H1. Folosește id="calculator", id="model-cerere", id="completeaza-online" pe blocurile respective și scroll-margin-top potrivit headerului. Fără pagini independente pentru aceste ancore.

### Contract comun

Implementează funcțiile din modulul de mai jos local, cu tipuri și teste. Nu apela un serviciu pentru a calcula și nu folosi AI la rulare. Înainte de rezultat, fiecare condiție de aplicabilitate de mai jos trebuie verificată explicit în interfață, prin câmpuri fără valoare implicită, cu „Da”, „Nu”, „Nu știu” după caz. Nu cere utilizatorului să decidă singur dacă are un caz simplu. Parametrul simplu este calculat intern și devine true numai după răspunsuri complete și compatibile. Absența răspunsului nu înseamnă „Nu”. Nu permite introducerea directă a acestui parametru din query sau dintr-un câmp ascuns.

- Doar persoane fizice majore la data faptelor, regimul actual al Codului penal. Oprește calculul pentru minori la data faptei, măsuri educative, regim anterior sau tranzitoriu incert, măsuri de siguranță, hotărâri străine neclarificate, grațiere, detențiune pe viață inclusiv comutată, date contradictorii sau lipsă. La fiecare oprire explică motivul exact din răspuns și indică documentul relevant. Nu afișa un număr vechi. Oferă „Discută cu avocatul” către contactul local. Modelele necompletate rămân disponibile separat.
- Duratele se introduc ca ani și luni întregi, cu luni între 0 și 11, apoi se convertesc prin 12 × ani + luni. Dacă pedeapsa include zile distincte, nu le ignora, trimite la analiză individuală. Excepție la CALC1, unde sursa este numărul oficial de zile. Nu accepta sume, date sau durate imposibile, câmp gol convertit la 0, cifre negative ori zecimale. Date reale, fără conversie la fusul utilizatorului. Blochează o plată, definitivare ori executare declarată ca realizată în viitor. Pentru data de final a supravegherii încă în curs permite doar simularea etichetată „Dacă supravegherea se încheie la data indicată”.
- Pe date aplică art. 186 CP, calendar civil, cu o zi înainte de ziua corespunzătoare. Nu împrumuta logica de prelungire pentru zile nelucrătoare din calculatorul plângerii. La lipsa zilei corespondente se oprește calculul automat. Formatează rezultatul zz.ll.aaaa. Afișează baza, operația, rezultatul, ipotezele și art. aplicabil. Nu da verdicte de eligibilitate.
- Butoane „Calculează” și „Resetează”. Orice modificare șterge imediat rezultatul anterior și mesajele neactuale. Folosește label, fieldset, legend, instrucțiuni asociate, focus pe prima eroare și aria-live="polite" doar pe rezultat. Pe mobil toate câmpurile încap fără scroll orizontal.
- Sub fiecare calculator, inclusiv înaintea calculului, textul „Rezultatul este orientativ și depinde de datele introduse. Pentru o concluzie în dosarul tău trebuie verificate hotărârea și actele de executare.” Nu afișa bannere de succes verzi pentru situații juridice.

### CALC1 | Liberare

Câmpuri „Durata totală din evidența penitenciarului, în zile”, „Zile executate efectiv, inclusiv deducerile deja recunoscute”, „Zile recunoscute suplimentar, fără zilele efective”, „Pedeapsa depășește 10 ani?” și „Persoana a împlinit deja 60 de ani la data situației folosite?”. Folosește date din aceeași zi, fără dublarea arestului și fără conversia anilor în blocuri de 365 de zile. Dacă lipsesc datele din fișa penitenciarului, arată fracțiile din text și cere defalcarea. Dacă există mandate neclarificate, perioade în dispută, întreruperi neoperate în fișă ori termen de reînnoire încă în curs, cere verificare individuală. Dacă încadrarea față de 10 ani contrazice fișa, oprește. Peste 9.739 de zile oprește estimarea automată și explică verificarea plafonului de 20 de ani și a regulii de vârstă, fără aplicarea unui plafon fix în zile.

Returnează „Fracția totală”, „Minimul efectiv când se valorifică zile suplimentare”, „Zile lipsă la fiecare prag” și „Diferența estimată în zile, fără alte zile câștigate”. Pentru credit 0 explică faptul că ținta este fracția totală. Numără zilele întregi până la atingerea matematică a fracției, rotunjind prudent în sus. Spune explicit „Rotunjirea este orientativă. Verifică fracțiile înscrise de penitenciar.” La împlinirea a 60 de ani trebuie refăcut calculul. La zero afișează „Pragurile aritmetice sunt atinse în această simulare. Instanța verifică și celelalte condiții.” Nu calcula o dată de punere în libertate.

### CALC2 | Reabilitare

Opțiuni „Amendă penală achitată integral”, „Închisoare executată”, „Închisoare cu suspendare sub supraveghere”. Cere durata închisorii și numai data corespunzătoare tipului ales, respectiv plata integrală, sfârșitul executării sau împlinirea supravegherii. Pentru liberare condiționată cere confirmarea datei considerării pedepsei ca executată, distinctă de ieșirea din penitenciar. Oprește la condamnări multiple, amendă plus închisoare, executare prescrisă, o altă infracțiune sau proceduri penale noi neclarificate, revocare, anulare, lipsa unui reper verificabil. Nu echivala amânarea aplicării pedepsei cu suspendarea.

Rezultat „Forma de reabilitare analizată”, „Termen”, „Data de la care curge”, „Data orientativă a împlinirii”. La reabilitare de drept arată „În situația indicată, verifică mai întâi mențiunile din cazier. Cererea de reabilitare judecătorească nu este procedura obișnuită pentru acest caz.” Nu recomanda generatorul în rezultat. La cea judecătorească, după calcul, afișează separat lista de verificare pentru art. 168 și link la #model-cerere. Lipsa dovezilor sau un termen viitor nu justifică un mesaj de tip „Depune acum”. Nu precompleta generatorul cu date din calculator.

### CALC4 | Contopire

Solicită confirmarea concursului deja stabilit sau ipoteza didactică „Simulez doar formula pentru infracțiuni concurente”. Cere pedepse individuale, niciodată rezultante. Două rânduri inițiale, „Adaugă o pedeapsă” și „Elimină”. Oprește pentru pedepse mixte, configurații cu recidivă, pluralitate intermediară, spor anterior nedesfăcut, zile distincte, revocări, pedepse pe legi diferite sau depășirea maximului general. Arată pedeapsa de bază o singură dată inclusiv la egalitate, suma celorlalte, sporul și rezultanta în ani, luni și zile. La restul împărțirii folosește conversia din art. 186, exclusiv pentru spor. Nu scădea perioade de arest. Mesaj „Rezultatul estimează pedeapsa rezultantă. Durata rămasă de executat se stabilește separat.”

### CALC8 | Prescripție

„Amendă penală” sau „Închisoare cu executare”, durata de executat și data rămânerii definitive. Pentru infracțiuni contra umanității, de genocid, de război, omor, omor calificat sau infracțiuni intenționate urmate de moartea victimei, oprește înainte de formulă și explică art. 161 și necesitatea verificării legii aplicabile în timp. Cere răspuns distinct despre executarea începută inclusiv plăți parțiale, înlocuirea amenzii, o nouă infracțiune, suspendări, întreruperi, amânări, sustragere după începerea executării, revocări, anulări, mandate și proceduri internaționale, modificări ale pedepsei ori acte cu efect necunoscut. Orice incident sau răspuns incert exclude calculul datei. Afișează numai tabelul general din pagină. Nu declara că simpla emitere a oricărui mandat întrerupe termenul.

La cazul simplu arată „Durata de bază”, „Reper calendaristic teoretic” și permanent „Acest rezultat nu confirmă prescripția, anularea mandatului sau posibilitatea de a călători fără risc.” Nu folosi un indicator de tip expirat sau un cronometru.

### Modul de referință pentru calcule

Codul și testele sunt pentru proiect. Nu le reda ca blocuri de cod în pagini. Folosește versiunea locală a proiectului pentru validare. Nu expune interfața fără toate filtrele descrise mai sus.


```js
// Funcții pure. UI validează separat situația juridică și limitele de utilizare.
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const stop=(motiv)=>({manual:true,motiv});
const review=()=>stop("Situația necesită verificarea actelor. Nu pot calcula automat un reper sigur.");
function data(iso,luni){
 if(typeof iso!=="string"||!/^\d{4}-\d\d-\d\d$/.test(iso))return review();
 const d=new Date(iso+"T00:00:00Z");
 if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==iso||iso<"2014-02-01"||iso>"2100-12-31")return review();
 const zi=d.getUTCDate();
 d.setUTCMonth(d.getUTCMonth()+luni);
 if(d.getUTCDate()!==zi)return stop("Luna finală nu are ziua corespunzătoare. Verifică data individual.");
 d.setUTCDate(zi-1);
 return {luni,reper:d.toISOString().slice(0,10)};
}
export function reabilitare({tip,luni,start,simplu}){
 if(simplu!==true)return review();
 let ani;
 if(tip==="amenda")ani=3;
 else if(tip==="suspendare"&&int(luni,1,36))ani=3;
 else if(tip==="inchisoare"&&int(luni,1,360))ani=luni<=24?3:luni<=60?4:luni<=120?5:7;
 else return review();
 const r=data(start,ani*12);
 return r.manual?r:{...r,ani,procedura:ani===3?"de drept":"judecătorească"};
}
export function prescriptie({tip,luni,start,simplu}){
 if(simplu!==true)return review();
 if(tip==="amenda")return data(start,36);
 if(tip==="inchisoare"&&int(luni,1,360))return data(start,luni>180?240:Math.min(180,60+luni));
 return review();
}
export function contopire({pedepse,simplu}){
 if(simplu!==true||!Array.isArray(pedepse)||pedepse.length<2||pedepse.length>100||!Array.from(pedepse).every(x=>int(x,1,360)))return review();
 const baza=Math.max(...pedepse),rest=pedepse.reduce((a,b)=>a+b,0)-baza;
 const sporLuni=Math.floor(rest/3),sporZile=(rest%3)*10;
 if(baza+rest/3>360)return review();
 return {baza,rest,sporLuni,sporZile,totalLuni:baza+sporLuni,totalZile:sporZile};
}
export function liberare({total,efectiv,credit,peste10,senior,simplu}){
 if(simplu!==true||!int(total,1,10958)||!int(efectiv,0,total)||!int(credit,0,total-efectiv)||
 typeof peste10!=="boolean"||typeof senior!=="boolean")return review();
 if((peste10&&total<3653)||(!peste10&&total>3653)||total>9739)return review();
 // Zona plafonului de 20 de ani se examinează individual.
 const [a,b,c,d]=senior?(peste10?[2,3,1,2]:[1,2,1,3]):(peste10?[3,4,2,3]:[2,3,1,2]);
 const prag=Math.ceil(total*a/b),minim=Math.ceil(total*c/d);
 const restPrag=Math.max(0,prag-efectiv-credit),restMinim=Math.max(0,minim-efectiv);
 return {fractie:a+"/"+b,fractieMinima:c+"/"+d,prag,minim,restPrag,restMinim,ramase:Math.max(restPrag,restMinim)};
}
```

### Teste unitare de bază pentru modulul calc.mjs

```js
import {liberare,reabilitare,contopire,prescriptie} from './calc.mjs';
import assert from 'node:assert/strict';
const b={simplu:true,start:"2020-03-15",tip:"inchisoare"};
for(const [luni,ani] of [[24,3],[25,4],[60,4],[61,5],[120,5],[121,7]])assert.equal(reabilitare({...b,luni}).ani,ani);
assert.equal(reabilitare({...b,luni:36,tip:"suspendare"}).reper,"2023-03-14");
for(const [luni,r] of [[12,72],[120,180],[180,180],[181,240]])assert.equal(prescriptie({...b,luni}).luni,r);
assert.equal(prescriptie({...b,tip:"amenda"}).luni,36);
assert.equal(reabilitare({...b,tip:"amenda",start:"2024-02-29"}).manual,true);
for(const [pedepse,m,z] of [[[36,24,12],48,0],[[12,12],16,0],[[24,10],27,10],[[24,11],27,20]]){let x=contopire({...b,pedepse});assert.deepEqual([x.totalLuni,x.totalZile],[m,z])}
const l={simplu:true,total:1800,efectiv:800,credit:400,peste10:false,senior:false};
assert.equal(liberare(l).ramase,100);
assert.equal(liberare({...l,senior:true}).ramase,0);
for(const [senior,prag,minim] of [[true,3200,2400],[false,3600,3200]]){
let x=liberare({...l,total:4800,peste10:true,senior});assert.deepEqual([x.prag,x.minim],[prag,minim])}
for(const f of [liberare,contopire,reabilitare,prescriptie]) assert.equal(f({...l,...b,luni:36,pedepse:[36,12],simplu:false}).manual,true);
assert(liberare({...l,credit:-1}).manual);
assert(contopire({...b,pedepse:[360,90]}).manual);
assert(prescriptie({...b,luni:10,start:"2023-02-30"}).manual);
```

## 7. Modele și generator

Creează la build șapte perechi DOCX și PDF din cele șapte texte de mai jos. Sunt surse editoriale complete incluse în acest document. Generează fișierele reale, nu aștepta alte atașamente. Folosește biblioteca și sistemul de descărcări care funcționează acum pentru plângeri. Fiecare marcaj MODEL urmat de numărul paginii se înlocuiește cu „Descarcă model Word” și „Descarcă PDF”, apoi „Model orientativ. Completează rubricile și verifică instanța, anexele, data și semnătura înainte de depunere. În Word, șterge indicațiile dintre paranteze și variantele care nu se aplică. În PDF-ul tipărit, bifează varianta aplicabilă acolo unde există căsuțe.” Nu oferi formulare generice de revocare în numele persoanei condamnate.

Folosește /modele/executare/{slug}.docx și .pdf pe domeniul principal, după slugul din antetul fiecărui șablon. Denumirile fișierelor să coincidă cu aceste sluguri, fără spații, fragmente aleatorii sau parametri. Servire GET direct cu HTTP 200, fără redirect către index.html, MIME corect, Content-Disposition attachment cu numele complet, X-Robots-Tag noindex numai pe documente. Fără PDF sau DOCX în sitemap. A4, margini de 2 cm, font cu diacritice încorporat în PDF, text selectabil. Titlul din antetul șablonului apare centrat sub destinatar. Nu include numărul șablonului sau slugul în document. Modelele pe hârtie au spațiu de completare și linii suplimentare pentru cronologii. În toate documentele, după ultimul paragraf și înaintea anexelor, adaugă o singură dată rubricile „Data [zi/lună/an]” și „Semnătura [semnătură]”. Fără sigla instanței, date ale cabinetului, reprezentare prezumată sau afirmații factuale precompletate.

### GEN2 | Completează cererea de reabilitare online

Doar pe pagina 02, după descărcări. Titlu H3 „Completează cererea de reabilitare online”. Buton „Începe completarea”. Sub buton „Gratuit · Fără cont · Direct în browser”. Text „Generezi un proiect de cerere. Documentul nu este transmis instanței. Îl verifici, îl semnezi și îl depui separat.”

Reutilizează izolarea formularului de plângeri. Nicio cerere de rețea din formular, stocare persistentă, jurnalizare, telemetrie, captură de sesiune, încărcare de documente, servicii de traducere sau transmitere prin postMessage a valorilor ori documentului. Nu expune câmpurile în URL sau în analytics. Include fonturile și bibliotecile local în resursa izolată, fără CDN. Blochează conexiunile externe și trimiterea de formulare, permite doar funcțiile necesare de descărcare locală. Nu colecta CNP. Afișează „Datele rămân în acest formular până îl închizi sau îl resetezi. Fișierele descărcate rămân pe dispozitiv.” Aplică formularelor autocomplete off, spellcheck false și curățare la resetare/închidere, inclusiv la revenirea din istoricul browserului. Nu adăuga urmărire a acțiunilor pentru aceste instrumente.

- Pasul 1 „Este potrivit acest model?” Doar pentru persoana condamnată care formulează în nume propriu pentru o singură condamnare la închisoare executată mai mare de 2 ani, fără regim special. Întreabă explicit asupra acestor condiții și dacă există alte condamnări sau incidente. La amendă, suspendare ori închisoare de maximum 2 ani trimite la secțiunea reabilitării de drept. Pentru situații incerte, cerere după deces, prescripție, cumul, condamnare străină ori caz special, oferă verificare individuală și modelul necompletat. Nu solicita date personale înaintea acestui pas.
- Pasul 2 „Instanța și condamnarea”. Câmpuri distincte pentru instanță, identitate, domiciliu, hotărâre, definitivare, faptă, încadrare, pedeapsă, modul de executare, data încheierii și dovada executării. Bifă „Voi completa datele personale de mână, după tipărire”. Apoi întrebările calculatorului care nu au fost puse la pasul 1, fără răspuns preselectat.
- Pasul 3 „Perioade și documente”. Data cererii este limita perioadelor și reperul pentru termen. Două liste repetabile, de localități și locuri de muncă cu adresa angajatorului. Intervalele inversate sau ulterioare cererii se resping. Golurile și suprapunerile se semnalează. Termenul se calculează cu aceeași funcție ca în CALC2. Înainte de împlinire, în ziua-limită, la date lipsă sau la o situație care nu poate fi verificată, se oferă numai un document marcat „Proiect pentru verificare”. Declarațiile rămân exact cum le scrie solicitantul.
- Pasul 4 „Verifică cererea”. Previzualizare integrală pe baza modelului 2, editare prin revenire, „Descarcă Word”, „Descarcă PDF”, „Șterge datele”. Confirmă resetarea numai dacă există date. Textul utilizatorului se tratează ca text simplu, fără interpretare HTML. Exportul cu diacritice și paginarea trebuie să funcționeze fără internet după inițializare. Păstrează spațiul pentru semnătură, fără simularea unei semnături digitale. Nu prezenta proiectul ca verificat de avocat.

### Textele pentru fișiere

Convenții: `**Rubrică**` urmată de indicația dintre paranteze; `{n}` arată câte rânduri de scris primește PDF-ul; `☐` este o căsuță de bifat; `==` este un subtitlu; `=== ` începe o anexă pe pagină nouă, după semnătură.

#### MODEL1 | liberare-conditionata | Cerere de liberare condiționată

Către [denumirea completă a judecătoriei] {1}

**Numele și prenumele solicitantului**
[nume și prenume] {1}

**Locul de deținere**
[penitenciarul] {1}

**Pedeapsa în executare**
[durata, instanța, numărul hotărârii și al dosarului, data rămânerii definitive, numărul mandatului] {3}

Solicit liberarea condiționată în temeiul art. 100 Cod penal și art. 587 CPP.

**Data și documentul din care rezultă situația executării**
[zi/lună/an, documentul] {1}

**Durata totală a pedepsei**
[zile] {1}

**Zile executate efectiv**
[inclusiv perioadele deduse] {1}

**Zile considerate executate suplimentar**
[separat de zilele efective] {1}

**Regimul de executare**
[regimul] {1}

**Procesul-verbal al comisiei**
[numărul, data întocmirii și concluziile, dacă există] {2}

**Data la care mi s-a adus la cunoștință procesul-verbal, sub semnătură (dacă este cazul)**
[zi/lună/an] {1}

**Cererea anterioară de liberare condiționată**
[hotărârea, data rămânerii definitive și termenul stabilit pentru reînnoire, dacă este cazul] {2}

**Conduita și planul de reintegrare**
[conduita, activitățile, recompensele, eventualele sancțiuni și evoluția, sprijinul și planul de reintegrare] {8}

**Situația obligațiilor civile**
[sume, plăți și dovezi ori circumstanțele concrete ale imposibilității și probele] {4}

Solicit obținerea situației actualizate a executării și a caracterizării, dacă lipsesc.

**Probele solicitate**
[lista și relevanța] {3}

**Anexe**
[lista documentelor] {4}

#### MODEL2 | reabilitare-judecatoreasca | Cerere de reabilitare judecătorească

Către [instanța competentă] {1}

**Numele și prenumele solicitantului**
[nume și prenume] {1}

**Domiciliul**
[adresa completă] {2}

Solicit reabilitarea judecătorească pentru condamnarea identificată mai jos, în temeiul art. 166-168 Cod penal și art. 529-530 CPP.

**Hotărârea de condamnare**
[felul, numărul și data] {1}

**Instanța și numărul dosarului**
[instanța de fond și numărul dosarului] {1}

**Rămânerea definitivă a hotărârii**
[modalitatea și data] {1}

**Pedeapsa aplicată**
[felul și durata] {1}

**Fapta și încadrarea juridică**
[fapta și articolul din hotărâre] {2}

**Modul de executare a pedepsei principale**
[modalitatea] {1}

**Data încheierii executării**
[zi/lună/an] {1}

**Dovada executării**
[documentul] {1}

Solicit instanței să verifice îndeplinirea condițiilor de reabilitare.

**Temeiul legal și calculul termenului**
[articolul, durata, data de la care curge și calculul] {4}

**Localitățile în care am locuit**
[interval și localitate, de la executarea pedepsei până la introducerea cererii] {8}

**Locurile de muncă și perioadele fără serviciu**
[interval, angajator și adresa lui sau situația, de la executarea pedepsei până la introducerea cererii] {8}

**Declarația privind săvârșirea altor infracțiuni**
[situația reală și eventualele proceduri relevante] {3}

**Situația cheltuielilor judiciare**
[sume, plăți și dovezi] {2}

**Situația obligațiilor civile**
[sume, plăți, dovezi, eventuală imposibilitate justificată ori renunțarea părții civile] {3}

**Informații utile pentru identificarea dosarului și soluționarea cererii**
[detalii] {2}

**Probele solicitate**
[probele] {2}

**Anexe**
[lista documentelor care dovedesc îndeplinirea condițiilor] {3}

=== Anexa 1. Continuarea istoricului

**Localitățile în care am locuit**
[interval și localitate] {12}

**Locurile de muncă și perioadele fără serviciu**
[interval, angajator și adresa lui sau situația] {12}

#### MODEL3 | contestatie-executare-penala | Contestație la executare penală

Către [instanța competentă] {1}

**Numele și prenumele contestatorului**
[nume și prenume] {1}

**Adresa și locul de deținere, dacă este cazul**
[adresa, penitenciarul] {2}

**Calitatea**
[calitatea în care formulezi contestația] {1}

Formulez contestație la executare cu privire la hotărârea și actele de mai jos.

**Hotărârea și actele vizate**
[hotărârea, instanța, dosarul, mandatul și actul contestat] {3}

**Dispoziția relevantă a hotărârii**
[pasaj] {3}

**Împrejurările pe care se întemeiază contestația**
[fapte și date] {8}

**Motivul legal**
[litera aplicabilă din art. 598 alin. (1) CPP, de ce situația se încadrează în acest temei și consecința asupra executării] {4}

**Solicitarea concretă**
[măsura pe care o ceri instanței] {3}

**Actele a căror verificare o solicit**
[lista] {2}

**Probele solicitate**
[descriere] {2}

**Anexe**
[hotărâri, mandat și alte documente relevante] {3}

#### MODEL4 | contopire-pedepse | Cerere de contopire a pedepselor

Către [instanța competentă] {1}

**Numele și prenumele solicitantului**
[nume și prenume] {1}

**Adresa și locul de deținere, dacă este cazul**
[adresa, penitenciarul] {2}

Solicit constatarea concursului de infracțiuni și contopirea pedepselor de mai jos, în temeiul art. 38-40 Cod penal și art. 585 alin. (1) lit. a) CPP.

== Prima hotărâre

**Instanța și numărul dosarului**
[instanța, dosarul] {1}

**Numărul și data hotărârii**
[numărul, data] {1}

**Data faptei**
[zi/lună/an] {1}

**Data rămânerii definitive**
[zi/lună/an] {1}

**Pedepsele individuale și eventualul spor**
[fiecare pedeapsă, separat] {2}

**Mandatul de executare**
[numărul, data] {1}

**Perioadele executate**
[intervale, dovezi] {2}

== A doua hotărâre

**Instanța și numărul dosarului**
[instanța, dosarul] {1}

**Numărul și data hotărârii**
[numărul, data] {1}

**Data faptei**
[zi/lună/an] {1}

**Data rămânerii definitive**
[zi/lună/an] {1}

**Pedepsele individuale și eventualul spor**
[fiecare pedeapsă, separat] {2}

**Mandatul de executare**
[numărul, data] {1}

**Perioadele executate**
[intervale, dovezi] {2}

== Motivele și solicitările

Pentru alte hotărâri se completează anexa 1.

**Motivele pentru care consider că există concurs**
[cronologia faptelor și a condamnărilor definitive] {6}

Solicit, după caz, repunerea pedepselor componente în individualitatea lor, stabilirea rezultantei și deducerea perioadelor prevăzute de lege.

**Perioadele pentru care solicit deducerea**
[intervale, dosare, dovezi] {3}

Solicit măsurile corespunzătoare privind mandatele de executare și atașarea hotărârilor cu datele definitivării, precum și a situației executării.

**Anexe**
[lista documentelor] {4}

=== Anexa 1. Altă hotărâre

[Repetă această pagină pentru fiecare hotărâre suplimentară.]

**Instanța și numărul dosarului**
[instanța, dosarul] {1}

**Numărul și data hotărârii**
[numărul, data] {1}

**Data faptei**
[zi/lună/an] {1}

**Data rămânerii definitive**
[zi/lună/an] {1}

**Pedepsele individuale și eventualul spor**
[fiecare pedeapsă, separat] {2}

**Mandatul de executare**
[numărul, data] {1}

**Perioadele executate**
[intervale, dovezi] {2}

#### MODEL5 | amanare-executare-pedeapsa | Cerere de amânare a executării pedepsei

Către [denumirea instanței de executare] {1}

[Pentru motivul medical, cererea se depune la judecătorul delegat cu executarea din cadrul instanței de executare.]

**Numele și prenumele solicitantului**
[nume și prenume] {1}

**Domiciliul**
[adresa completă] {2}

**Hotărârea de condamnare**
[hotărârea, instanța, dosarul și data rămânerii definitive] {2}

**Pedeapsa și mandatul de executare**
[durata, numărul mandatului, dacă este cunoscut] {1}

Solicit amânarea executării pedepsei în temeiul art. 589 alin. (1) și art. 591 CPP, pentru motivul bifat mai jos.

☐ Motiv medical, art. 589 alin. (1) lit. a) CPP

☐ Sarcină, art. 589 alin. (1) lit. b) CPP

☐ Copil mai mic de un an, art. 589 alin. (1) lit. b) CPP

**Situația executării la data cererii**
[precizați] {2}

**Perioada pentru care solicit amânarea**
[perioada justificată la motivul medical; până la încetarea cauzei la sarcină sau copil] {1}

**Descrierea motivului**
[situația medicală, tratamentul necesar și condițiile de asigurare a acestuia ori sarcina sau situația copilului] {8}

**Dovezile pe care mă bazez**
[împrejurări și dovezi specifice motivului bifat] {3}

Bifează rândul următor numai dacă invoci motivul medical.

☐ Solicit efectuarea expertizei medico-legale cu privire la condițiile prevăzute la art. 589 alin. (1) lit. a) CPP.

**Adresa pe perioada amânării**
[adresa] {2}

**Anexe**
[înscrisuri medicale sau de stare civilă și celelalte acte relevante] {3}

#### MODEL6 | intrerupere-executare-pedeapsa | Cerere de întrerupere a executării pedepsei

Către [instanța competentă de la locul de deținere] {1}

[Instanța de același grad cu instanța de executare, în a cărei circumscripție se află locul de deținere.]

**Numele și prenumele solicitantului**
[nume și prenume] {1}

**Domiciliul și locul de deținere**
[adresa, penitenciarul] {2}

**Pedeapsa în executare**
[durata, hotărârea, instanța, dosarul, data rămânerii definitive și mandatul] {3}

**Data la care a început executarea**
[zi/lună/an] {1}

Solicit întreruperea executării în temeiul art. 592 și 593 CPP, coroborate cu art. 589 alin. (1) lit. [a sau b] CPP, pentru motivul bifat mai jos.

☐ Motiv medical, art. 589 alin. (1) lit. a) CPP

☐ Sarcină, art. 589 alin. (1) lit. b) CPP

☐ Copil mai mic de un an, art. 589 alin. (1) lit. b) CPP

**Durata pentru care solicit întreruperea**
[durata motivată sau până la încetarea cauzei, după caz] {1}

**Descrierea motivului**
[descriere concretă, cronologie, situația medicală ori date privind sarcina sau copilul] {10}

Bifează rândul următor numai dacă invoci motivul medical.

☐ Solicit obținerea evidențelor medicale și efectuarea expertizei medico-legale privind condițiile prevăzute la art. 589 alin. (1) lit. a) CPP.

**Unitatea care deține evidențele medicale (dacă este cazul)**
[unitatea] {1}

**Adresa pe perioada întreruperii**
[adresa] {2}

**Întreruperile anterioare**
[date și soluții, dacă există] {2}

**Anexe**
[lista documentelor relevante] {4}

#### MODEL8 | contestatie-prescriptie-executare | Contestație la executare privind prescripția executării pedepsei

Către [instanța competentă] {1}

**Numele și prenumele contestatorului**
[nume și prenume] {1}

**Adresa și locul de deținere, dacă este cazul**
[adresa, penitenciarul] {2}

**Condamnarea**
[instanța, dosarul, hotărârea, data și modalitatea rămânerii definitive] {3}

**Fapta și data săvârșirii**
[fapta, zi/lună/an] {1}

**Pedeapsa principală**
[felul și durata] {1}

**Actele de executare cunoscute**
[mandate, date, demersuri interne și internaționale] {3}

Solicit constatarea prescripției executării pedepsei principale și dispunerea măsurilor legale privind actele de executare indicate, în temeiul art. 598 alin. (1) lit. d) CPP și art. 161-164 Cod penal.

**Durata termenului invocat**
[ani și luni] {1}

**Temeiul legal al duratei**
[articolul] {1}

**Data de la care curge termenul**
[data și justificarea ei] {2}

**Evenimentele ulterioare**
[cronologic, date și acte relevante pentru întrerupere sau suspendare] {8}

**Calculul și argumentele**
[efectul fiecărui eveniment și data la care consideri că s-a împlinit termenul] {6}

Solicit atașarea dosarului de executare.

**Informațiile a căror obținere o solicit**
[autoritatea, documentul, relevanța] {3}

**Anexe**
[lista documentelor] {4}

## 8. Textele celor zece pagini

## Configurare 00 | Executarea pedepselor și reabilitare

- URL: /servicii/executarea-pedepselor
- Title tag: Avocat executarea pedepselor și reabilitare București
- Meta description: Ai un mandat de executare, o citație sau o condamnare în cazier? Verific ce procedură poți folosi și ce acte sunt necesare în cazul tău.

<!-- START RO 00 -->

# Avocat pentru executarea pedepselor și reabilitare în București

Ai primit un mandat de executare, o citație de la instanță sau o adresă de la probațiune? Spune-mi ce scrie în document, când l-ai primit și dacă executarea pedepsei a început.

Sunt [Bogdan Lamatic, avocat penalist în București](/). Verific hotărârea definitivă și actele de executare. Îți explic ce poți cere instanței, cine poate face cererea și ce documente îți lipsesc.

## Ce ai nevoie să rezolvi?

### Ai primit o hotărâre și vrei să știi ce urmează

Caută în ultima parte a hotărârii mențiunea despre calea de atac. Dacă sentința poate fi atacată, verific mai întâi termenul pentru [apel penal](/servicii/apel-penal). Dacă a rămas definitivă, citesc separat dispozițiile privind pedeapsa, despăgubirile și eventualele interdicții.

Dacă mandatul indică o altă persoană sau nu se înțelege ce trebuie executat, verific dacă este cazul să formulezi o [contestație la executare penală](/servicii/contestatie-executare-penala).

### O persoană apropiată este în penitenciar

Pentru [liberarea condiționată](/servicii/liberare-conditionata) contează atât timpul executat, cât și conduita, regimul de executare și obligațiile civile. Dacă există mai multe condamnări, verific întâi dacă sunt îndeplinite condițiile pentru [contopirea pedepselor](/servicii/contopirea-pedepselor).

### Există o problemă medicală gravă sau un copil mai mic de un an

Dacă executarea nu a început, poate fi relevantă [amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei). Dacă persoana este deja în penitenciar, verific dacă poate cere [întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei). Spune-mi unde se află acum și ce documente ai.

### Ai primit o pedeapsă cu suspendare

În hotărâre sunt trecute separat pedeapsa și termenul de supraveghere. Îți explic ce ai de făcut în perioada de [suspendare sub supraveghere](/servicii/suspendarea-executarii-pedepsei). Dacă ai primit o citație pentru [revocarea suspendării](/servicii/revocarea-suspendarii), verific motivul sesizării și actele cu care poți răspunde.

### Condamnarea este mai veche

Dacă pedeapsa a rămas neexecutată, refacem cronologia pentru a verifica [prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei). Dacă ai terminat de executat pedeapsa și ai nevoie de cazier pentru angajare, verificăm condițiile pentru [reabilitare și ștergerea mențiunii din cazier](/servicii/reabilitare-cazier-judiciar).

## Ce documente să pregătești pentru prima discuție?

- Sentința și, dacă a existat apel, decizia din apel.
- Mandatul de executare, citația ori adresa primită, cu data comunicării.
- Documentele privind perioadele de detenție, plățile sau obligațiile despre care vrei să discutăm.

Dacă îți lipsește un act, începe cu numărul dosarului și instanța. Pot identifica documentul de care avem nevoie înainte să faci alte demersuri.

## Întrebări frecvente

### Pot să sun pentru un membru al familiei?

Da. Spune-mi unde este deținut și când are termen. Îți explic ce poți pregăti și cum pot lua legătura cu el. Discut detaliile confidențiale ale dosarului în limitele mandatului primit.

### Pot contesta din nou condamnarea?

Dacă problema privește vinovăția, verific separat [căile de atac disponibile după judecată](/servicii/aparare-instanta-penala). În procedura de executare, instanța are atribuții limitate la situațiile prevăzute de lege.

### Cât costă asistența?

Pot analiza actele, redacta cererea sau asigura și reprezentarea la termen. Îți spun ce include onorariul înainte să hotărăști dacă lucrăm împreună.

## Ce act ai primit?

Spune-mi titlul documentului și data următorului termen. Dacă persoana condamnată este în penitenciar, precizează și unitatea în care se află.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 100, 162, 165 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 585, 587, 598 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 100 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-100)
- [Art. 585 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-585)

<!-- END RO 00 -->

## Configurare 01 | Liberare condiționată

- URL: /servicii/liberare-conditionata
- Title tag: Liberare condiționată - calculator și model de cerere
- Meta description: Calculează fracția și minimul de zile executate efectiv. Descarcă modelul de cerere și află cum poți contesta respingerea liberării condiționate.

<!-- START RO 01 -->

# Liberare condiționată. Calculator și model de cerere

Vrei să afli câte zile mai are de executat cineva apropiat până la împlinirea fracției? Ai nevoie de trei cifre din evidența penitenciarului. Le poți verifica mai jos.

Ca [avocat de drept penal în București](/), pot analiza procesul-verbal al comisiei, pregăti cererea și susține în instanță de ce se justifică liberarea.

## Calculator de liberare condiționată

Folosește durata totală în zile, zilele executate efectiv și zilele recunoscute suplimentar. Dacă ai un total care include deja zilele câștigate, cere defalcarea înainte să completezi formularul. Altfel, riști să le numeri de două ori.

{{CALC1}}

## Ce fracție trebuie executată?

Pentru o pedeapsă de cel mult 10 ani, fracția obișnuită este de două treimi. Peste 10 ani, fracția este de trei pătrimi, cu plafonul de 20 de ani. Pentru persoana care a împlinit 60 de ani, fracțiile sunt de o jumătate, respectiv două treimi.

Când se iau în calcul zile recunoscute pentru muncă, există și un minim de executare efectivă. Pentru cele două categorii de pedepse, acesta este de o jumătate, respectiv două treimi. După împlinirea vârstei de 60 de ani, minimele sunt de o treime, respectiv o jumătate.

De exemplu, la 1.800 de zile, pentru o persoană sub 60 de ani, două treimi înseamnă 1.200 de zile. Cu 800 de zile executate efectiv și 400 recunoscute suplimentar, totalul ajunge la 1.200. Persoana a executat efectiv 800 de zile. Pentru a atinge pragul minim de 900 de zile, mai are de executat 100 de zile.

## Ce verifică instanța în afară de durată?

Verific dacă persoana se află în regim deschis sau semideschis, dacă a îndeplinit obligațiile civile ori poate dovedi că nu a avut nicio posibilitate să le îndeplinească. Instanța trebuie să fie convinsă și că persoana s-a îndreptat și se poate reintegra în societate.

Pot fi utile evaluările din penitenciar, activitățile urmate, dovezile plăților și o ofertă reală de muncă. Dacă între timp a intervenit [contopirea pedepselor](/servicii/contopirea-pedepselor), cer situația actualizată a executării.

## Model de cerere de liberare condiționată

Cererea persoanei condamnate se adresează judecătoriei în raza căreia se află locul de deținere la data formulării. Completează numai împrejurările pe care le poți susține.

{{MODEL1}}

Termenul de 3 zile pentru cererea adresată judecătoriei după o evaluare nefavorabilă a comisiei curge de la data la care ți s-a adus la cunoștință, sub semnătură, procesul-verbal. Termenul de 3 zile pentru contestație curge de la comunicarea hotărârii judecătoriei.

Dacă ai mai multe mandate, începem cu o [verificare a situației executării](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Pot cere liberarea dacă propunerea comisiei este nefavorabilă?

Da. Dacă membrii comisiei constată că nu îndeplinești condițiile pentru liberare, poți depune o cerere la judecătoria în a cărei circumscripție se află penitenciarul. Ai 3 zile de la data la care ți s-a adus la cunoștință, sub semnătură, procesul-verbal al comisiei. Dacă o instanță ți-a respins deja o cerere, verifică și termenul stabilit pentru reînnoirea ei.

Dacă ai primit deja hotărârea judecătoriei și vrei să o contești, termenul este tot de 3 zile, dar curge de la comunicarea hotărârii.

### Ce fac dacă judecătoria a respins cererea?

Hotărârea poate fi contestată în 3 zile de la comunicare. Dacă rămâne definitivă soluția de respingere, verifică termenul stabilit pentru o nouă cerere. Acesta nu poate depăși un an și curge de la rămânerea definitivă.

### Termenul de reabilitare începe în ziua liberării?

De regulă, trebuie să identifici data la care pedeapsa se consideră executată. Pentru [calculul termenului de reabilitare](/servicii/reabilitare-cazier-judiciar), contează și restul rămas la liberare.

## Ai procesul-verbal al comisiei sau hotărârea judecătoriei?

Spune-mi ce soluție s-a dat și când a fost comunicată. Verific întâi dacă mai poți formula contestație.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 100, 106 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 587 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 100 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-100)
- [Legea nr. 254/2013, art. 97 alin. (11) | JURIDICE.ro](https://legislatie.juridice.ro/act/112b79254ff4#art-97)
- [Art. 587 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-587)
- [Legea nr. 254/2013 privind executarea pedepselor și a măsurilor privative de libertate, art. 96 și 97](https://legislatie.juridice.ro/act/b99cead162f0#art-97)

## Servicii conexe

- [Contestație la executare penală](/servicii/contestatie-executare-penala)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei)
- [Prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei)
- [Revocarea suspendării executării pedepsei](/servicii/revocarea-suspendarii)

<!-- END RO 01 -->

## Configurare 02 | Reabilitare și ștergere cazier judiciar

- URL: /servicii/reabilitare-cazier-judiciar
- Title tag: Reabilitare cazier judiciar - model cerere și calculator
- Meta description: Verifică termenul de reabilitare de drept sau judecătorească. Descarcă modelul de cerere în Word sau PDF ori completează-l direct în browser.

<!-- START RO 02 -->

# Reabilitarea și ștergerea mențiunii din cazierul judiciar. Calculator și model de cerere

Ai terminat de executat pedeapsa și condamnarea apare încă în cazier? Verifică mai întâi dacă reabilitarea intervine de drept sau trebuie cerută instanței.

Sunt [Bogdan Lamatic, avocat penalist](/). Pot verifica data de la care curge termenul, actele privind despăgubirile și instanța căreia îi poți adresa cererea.

## Calculator pentru termenul de reabilitare

Alege pedeapsa din hotărârea definitivă. Dacă ai avut suspendare, pregătește data la care s-a împlinit termenul de supraveghere. Dacă ai fost liberat condiționat, verifică data la care pedeapsa s-a considerat executată.

{{CALC2}}

## Model de cerere de reabilitare judecătorească pentru cazierul judiciar

Poți descărca modelul necompletat sau îl poți completa aici, direct în browser. Cererea se folosește pentru reabilitarea judecătorească. Dacă situația ta intră la reabilitarea de drept, citește mai întâi ce poți face când mențiunea apare încă în cazier.

{{MODEL2}}

{{GEN2}}

## După cât timp se șterge condamnarea din cazier?

### Reabilitarea de drept

În cazul amenzii penale, al închisorii de cel mult 2 ani sau al [închisorii cu suspendare sub supraveghere](/servicii/suspendarea-executarii-pedepsei), termenul este de 3 ani. Condiția este să nu fi săvârșit o altă infracțiune în acest interval.

Pentru amendă contează momentul achitării integrale sau al stingerii executării în alt mod. Pentru suspendare contează împlinirea termenului de supraveghere. La închisoarea executată, verific data terminării executării, inclusiv ce s-a întâmplat după [liberarea condiționată](/servicii/liberare-conditionata).

De exemplu, dacă supravegherea s-a încheiat la 15 martie 2023, termenul de 3 ani se împlinește la 14 martie 2026, în ipoteza simplă descrisă mai sus.

### Reabilitarea judecătorească

Pentru o pedeapsă cu închisoarea executată, termenele obișnuite sunt de 4 ani pentru mai mult de 2 ani și cel mult 5 ani, de 5 ani pentru mai mult de 5 ani și cel mult 10 ani și de 7 ani pentru o pedeapsă mai mare de 10 ani.

Instanța verifică și dacă ai săvârșit o altă infracțiune în intervalul legal, dacă ai achitat cheltuielile de judecată și dacă ai îndeplinit obligațiile civile. Dacă nu ai putut plăti sau partea civilă a renunțat la despăgubiri, trebuie să poți dovedi situația pe care o invoci.

## Unde depui cererea și ce acte pregătești?

Poți sesiza instanța care a judecat cauza în primă instanță sau instanța corespunzătoare de la domiciliu. Dacă locuiești în străinătate, verific și ultimul domiciliu din țară.

Pregătește hotărârile, dovada executării, documentele privind plățile și o listă cronologică a localităților în care ai locuit și a locurilor de muncă. Include perioadele fără serviciu. Dacă a intervenit [prescripția executării](/servicii/prescriptia-executarii-pedepsei), istoricul pentru cerere începe de la rămânerea definitivă a hotărârii.

Dacă nu ai dovada datei la care s-a încheiat pedeapsa, începem cu [actele de executare](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Ce fac dacă am dreptul la reabilitare de drept, dar mențiunea apare în certificat?

Ștergerea mențiunii se face din oficiu dacă sunt îndeplinite condițiile. Compar certificatul recent cu hotărârea și dovada executării. Dacă datele sunt greșite, verific procedura de rectificare la unitatea de poliție care a emis certificatul.

### Am două condamnări. Calculez separat?

Pentru condamnări succesive, termenul se stabilește în raport cu pedeapsa cea mai grea și curge de la executarea ultimei pedepse. Am nevoie de toate hotărârile, inclusiv de o eventuală hotărâre de [contopire](/servicii/contopirea-pedepselor).

### Reabilitarea șterge și obligația de a plăti despăgubiri?

Nu. Dacă ai o chitanță, un ordin de plată sau o declarație de renunțare, păstrează documentul pentru a stabili ce obligații mai există.

## Ai nevoie de cazier pentru angajare?

Spune-mi ce condamnare apare în certificat, cum s-a executat pedeapsa și până când ai nevoie de document.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 165, 166, 167, 168, 169, 186 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 528, 529, 530, 532 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 165 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-165)
- [Art. 528 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-528)
- [Legea nr. 290/2004 privind cazierul judiciar, art. 15 și 32](https://legislatie.juridice.ro/act/c4dab9a2a50f#art-32)

## Servicii conexe

- [Contestație la executare penală](/servicii/contestatie-executare-penala)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Revocarea suspendării executării pedepsei](/servicii/revocarea-suspendarii)

<!-- END RO 02 -->

## Configurare 03 | Contestație la executare penală

- URL: /servicii/contestatie-executare-penala
- Title tag: Contestație la executare penală - model și art. 598 CPP
- Meta description: Află când poți contesta executarea unei hotărâri penale, ce instanță verifică mandatul și cum formulezi cererea. Model în Word și PDF.

<!-- START RO 03 -->

# Contestație la executare penală. Când poți sesiza instanța?

Mandatul de executare indică o pedeapsă diferită de cea din hotărârea definitivă? Dacă ai mai multe hotărâri, îți explic ce pedeapsă trebuie să execuți.

Ca [avocat de drept penal](/), compar dispozitivul sentinței, decizia din apel și actele de executare. Identific exact ce dispoziție trebuie lămurită și instanța care poate interveni.

## Când poți face contestație la executare potrivit art. 598 CPP?

- A început executarea unei hotărâri care nu era definitivă.
- Executarea privește o altă persoană decât cea condamnată.
- Există o nelămurire privind hotărârea executată sau un obstacol la executare.
- Invoci amnistia, [prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei), grațierea ori o altă cauză de stingere sau de micșorare a pedepsei.

Dacă susții că martorii au descris greșit fapta, verific ce [căi de atac](/servicii/aparare-instanta-penala) ar putea fi disponibile. Dacă două condamnări definitive privesc fapte concurente, poate fi necesară o [cerere de contopire](/servicii/contopirea-pedepselor).

## La ce instanță depui contestația?

Pentru o nelămurire privind hotărârea, contează instanța care a pronunțat dispoziția respectivă. Dacă formularea neclară apare în decizia din apel, verific acea decizie înainte să adresez cererea primei instanțe.

Pentru celelalte cazuri, competența poate reveni instanței de executare sau instanței corespunzătoare în grad de la locul de deținere, după situație.

## Model de contestație la executare penală

Transcrie pasajul relevant, precizează în ce constă problema și arată ce soluție ceri. Anexează documentul care permite verificarea diferenței semnalate.

{{MODEL3}}

Pentru alte demersuri, vezi [procedurile privind executarea pedepselor](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Pot cere să mi se scadă o perioadă de arest?

Verific dacă acea perioadă a fost deja dedusă, la ce dosar se referă și cum s-a reflectat în mandat. O perioadă petrecută în alt stat poate impune verificarea unor [hotărâri penale străine](/servicii/recunoastere-hotarari-penale-straine).

### Depunerea cererii oprește executarea?

Simpla depunere nu suspendă automat executarea. Respectă dispozițiile în vigoare până când primești o soluție care le modifică.

### Este aceeași procedură ca la poprirea contului?

O poprire instituită de executorul judecătoresc pentru recuperarea unei datorii ridică o problemă diferită. Spune-mi cine a emis actul înainte să folosești modelul.

## Ce diferență ai observat între hotărâre și mandat?

Spune-mi numărul dosarului, instanța și pasajul care îți ridică probleme. Dacă ai mai formulat o contestație, am nevoie și de soluția primită.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 162 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 597, 598, 599 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 162 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-162)
- [Art. 597 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-597)

## Servicii conexe

- [Liberare condiționată](/servicii/liberare-conditionata)
- [Reabilitare și ștergere cazier judiciar](/servicii/reabilitare-cazier-judiciar)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei)
- [Revocarea suspendării executării pedepsei](/servicii/revocarea-suspendarii)

<!-- END RO 03 -->

## Configurare 04 | Contopirea pedepselor

- URL: /servicii/contopirea-pedepselor
- Title tag: Contopirea pedepselor - calculator și model de cerere
- Meta description: Verifică dacă faptele sunt concurente, cum se calculează sporul de o treime și ce acte îți trebuie pentru contopire. Descarcă modelul de cerere.

<!-- START RO 04 -->

# Contopirea pedepselor. Calculator și model de cerere

Ai două condamnări definitive în dosare diferite? Începe cu datele faptelor și cu data primei condamnări definitive. Ordinea în care s-au judecat dosarele poate fi diferită de ordinea faptelor.

Sunt [Bogdan Lamatic, avocat penalist în București](/). Verific dacă infracțiunile sunt concurente, ce pedepse intră în calcul și ce perioade au fost deja executate.

## Calculator pentru contopirea pedepselor

Introdu separat fiecare pedeapsă cu închisoarea stabilită pentru o infracțiune. Dacă una dintre hotărâri conține deja un spor, caută pedepsele individuale din dispozitiv înainte să completezi calculatorul.

{{CALC4}}

## Cum se calculează sporul de o treime?

În cazul obișnuit al unui concurs de infracțiuni sancționate numai cu închisoare, pornești de la pedeapsa cea mai grea. Adaugi o treime din suma celorlalte pedepse.

De exemplu, pentru 3 ani, 2 ani și 1 an, pedeapsa cea mai grea este de 3 ani. Celelalte însumează 3 ani, iar sporul este de 1 an. Rezultatul este de 4 ani. Perioadele executate se verifică separat.

Dacă ai comis a doua faptă după ce prima condamnare a rămas definitivă, verific dacă pedeapsa anterioară fusese deja executată sau considerată executată. În funcție de cronologie și de celelalte condiții legale, poate exista recidivă sau, înainte ca pedeapsa să fie executată ori considerată executată, pluralitate intermediară. O condamnare anterioară cu suspendare poate ridica și problema [anulării sau revocării suspendării](/servicii/revocarea-suspendarii).

## Model de cerere pentru contopirea pedepselor

În procedura de după condamnare verific instanța de executare a ultimei hotărâri. Dacă persoana este deținută, contează instanța corespunzătoare de la locul de deținere. În cerere identific toate hotărârile și perioadele pentru care solicit deducerea.

{{MODEL4}}

Dacă una dintre pedepse a fost deja pusă în executare, verificăm și [situația mandatelor](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Dacă am două pedepse egale, una dispare?

Nu. De exemplu, la două pedepse de câte 12 luni, una formează baza, iar din cealaltă se adaugă 4 luni, în ipoteza de calcul de mai sus.

### Pot include o condamnare din străinătate?

Trebuie verificat dacă și în ce condiții hotărârea poate produce efecte în România. Pentru început am nevoie de hotărâre, dovada caracterului definitiv și actele privind [recunoașterea condamnării](/servicii/recunoastere-hotarari-penale-straine).

### Se schimbă data liberării condiționate?

O pedeapsă rezultantă diferită poate schimba fracția sau numărul de zile necesare. Pentru [calculul liberării condiționate](/servicii/liberare-conditionata), folosește situația actualizată de penitenciar.

## Ai hotărârile din toate dosarele?

Spune-mi datele faptelor, pedepsele individuale și când a rămas definitivă fiecare condamnare. Dacă ai doar mandatele, putem începe cu acestea.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 38, 39, 40, 41, 44, 186 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 585 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 38 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-38)
- [Art. 585 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-585)

## Servicii conexe

- [Reabilitare și ștergere cazier judiciar](/servicii/reabilitare-cazier-judiciar)
- [Contestație la executare penală](/servicii/contestatie-executare-penala)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei)
- [Prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei)

<!-- END RO 04 -->

## Configurare 05 | Amânarea executării pedepsei

- URL: /servicii/amanarea-executarii-pedepsei
- Title tag: Amânarea executării pedepsei - condiții și model de cerere
- Meta description: Află când poți cere amânarea înainte de încarcerare, ce documente medicale sunt utile și unde se depune cererea. Model în Word și PDF.

<!-- START RO 05 -->

# Amânarea executării pedepsei cu închisoarea

Ai primit un mandat de executare și există o problemă medicală gravă, o sarcină sau un copil mai mic de un an? Spune-mi dacă persoana condamnată se află încă în libertate și ce acte sunt disponibile.

Ca [avocat penalist în București](/), verific dacă situația intră în cazurile de amânare, pregătesc cererea și te asist în fața instanței de executare.

## În ce situații poți solicita amânarea?

### O boală care împiedică executarea imediată

Instanța are nevoie de o expertiză medico-legală. Trebuie lămurit dacă boala face imposibilă executarea imediată și nu poate fi tratată în rețeaua sanitară penitenciară. Se verifică și dacă specificul bolii împiedică tratamentul într-o unitate a Ministerului Sănătății cu pază permanentă.

Instanța verifică și dacă lăsarea în libertate ar prezenta un pericol pentru ordinea publică. Legea exclude anumite situații, inclusiv sustragerea de la expertiză și provocarea propriei stări de boală în condițiile art. 589 alin. (2) CPP.

### Sarcina sau un copil mai mic de un an

Verific documentele medicale ori certificatul de naștere și situația persoanei condamnate. În acest caz, amânarea poate dura până la încetarea cauzei care a determinat-o. Spune-mi data nașterii copilului, chiar dacă ai menționat deja vârsta lui.

## Unde depui cererea de amânare a executării pedepsei?

Cererea poate fi formulată de persoana condamnată sau de procuror. Competența aparține instanței de executare. Pentru motivul medical, cererea se depune la judecătorul delegat cu executarea, împreună cu înscrisurile medicale.

{{MODEL5}}

Dacă executarea a început între timp, spune-mi imediat. Verific ce demers este necesar pentru [întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei) și unde se află persoana deținută.

Dacă nu știi ce fel de act ai primit, consultă [ghidul pentru executarea pedepselor](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Pot amâna executarea pentru a termina un proiect sau a-mi organiza familia?

Aceste motive nu constituie, singure, cazuri de amânare potrivit art. 589 CPP. Spune-mi dacă există o împrejurare medicală sau familială dintre cele prevăzute de lege.

### Pot aștepta acasă după ce am depus cererea?

Depunerea nu oprește mandatul. Respectă obligațiile de prezentare și dispozițiile autorităților. Dacă instanța admite cererea, verifică perioada și obligațiile din hotărâre.

### Este același lucru cu amânarea aplicării pedepsei?

Nu. Amânarea aplicării pedepsei se discută la soluționarea acuzației. Aici există o pedeapsă de executat. Și [suspendarea sub supraveghere](/servicii/suspendarea-executarii-pedepsei) are alte condiții și efecte.

## Ai primit deja mandatul?

Spune-mi data hotărârii definitive, dacă executarea a început și care este ultimul document medical sau de stare civilă pe care îl ai.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 589, 590, 591 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 589 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-589)

## Servicii conexe

- [Liberare condiționată](/servicii/liberare-conditionata)
- [Reabilitare și ștergere cazier judiciar](/servicii/reabilitare-cazier-judiciar)
- [Contestație la executare penală](/servicii/contestatie-executare-penala)
- [Contopirea pedepselor](/servicii/contopirea-pedepselor)
- [Prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei)
- [Revocarea suspendării executării pedepsei](/servicii/revocarea-suspendarii)

<!-- END RO 05 -->

## Configurare 06 | Întreruperea executării pedepsei

- URL: /servicii/intreruperea-executarii-pedepsei
- Title tag: Întreruperea executării pedepsei - cerere și acte necesare
- Meta description: O persoană apropiată este în penitenciar? Vezi cine poate solicita întreruperea, ce acte sunt necesare și cum se stabilește instanța competentă.

<!-- START RO 06 -->

# Întreruperea executării pedepsei cu închisoarea

O persoană apropiată este în penitenciar și starea ei de sănătate s-a agravat? Pentru început, spune-mi în ce unitate se află, ce tratament primește și ce investigații recente există.

Sunt [Bogdan Lamatic, avocat de drept penal](/). Pot discuta cu persoana condamnată, pregăti documentele pentru expertiză și susține cererea de întrerupere în fața instanței.

## Ce trebuie dovedit când motivul este medical?

Scrisoarea medicală poate arăta ce tratament este necesar. Pentru instanță contează și unde poate fi administrat, în ce condiții și dacă boala împiedică executarea pedepsei.

Expertiza medico-legală trebuie să lămurească posibilitățile de tratament în sistemul penitenciar și într-o unitate a Ministerului Sănătății cu pază permanentă. Instanța verifică și pericolul pentru ordinea publică. Într-o urgență medicală, cere imediat asistență personalului unității.

Se aplică și celelalte condiții prevăzute pentru [amânarea executării](/servicii/amanarea-executarii-pedepsei), inclusiv cele privind sarcina sau existența unui copil mai mic de un an. Diferența este că persoana a început deja executarea.

## Cine poate cere întreruperea și la ce instanță?

Cererea poate fi formulată de persoana condamnată sau de procuror. Pentru motivul medical o poate face și administrația penitenciarului. Familia poate pregăti actele și contacta avocatul.

Cererea se adresează instanței de același grad cu instanța de executare, în a cărei circumscripție se află locul de deținere. Dacă a avut loc un transfer, precizează data și unitatea în care se afla persoana la formularea cererii.

{{MODEL6}}

## Ce se întâmplă dacă instanța admite cererea?

Verificăm durata, obligațiile stabilite și data revenirii la penitenciar. Contestația procurorului suspendă executarea hotărârii de întrerupere. Perioada întreruperii nu se socotește ca pedeapsă executată.

Poți verifica și celelalte [demersuri pe durata executării pedepsei](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Pot folosi acte medicale anterioare încarcerării?

Da, pot arăta evoluția bolii. Sunt utile și documentele recente din penitenciar, mai ales dacă tratamentul a fost schimbat sau amânat.

### Pot rămâne acasă dacă tratamentul continuă după termen?

Respectă data de revenire din hotărâre. Dacă problema persistă, trebuie analizată din timp posibilitatea unei noi cereri. Continuarea tratamentului nu prelungește automat întreruperea.

### Întreruperea schimbă calculul liberării condiționate?

Da. Pentru [liberarea condiționată](/servicii/liberare-conditionata) trebuie folosite zilele din evidența actualizată. Dacă există o diferență între acte, verific dacă este necesară o [contestație la executare](/servicii/contestatie-executare-penala).

## Ce s-a schimbat de la ultima evaluare medicală?

Spune-mi unde se află persoana, când a fost consultată și dacă s-a efectuat deja o expertiză medico-legală.

## Temeiuri legale și surse

- [Codul de procedură penală, art. 589, 592, 593, 594 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 589 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-589)

## Servicii conexe

- [Reabilitare și ștergere cazier judiciar](/servicii/reabilitare-cazier-judiciar)
- [Contopirea pedepselor](/servicii/contopirea-pedepselor)
- [Suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei)
- [Prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei)
- [Revocarea suspendării executării pedepsei](/servicii/revocarea-suspendarii)

<!-- END RO 06 -->

## Configurare 07 | Suspendarea executării pedepsei sub supraveghere

- URL: /servicii/suspendarea-executarii-pedepsei
- Title tag: Închisoare cu suspendare - termen și obligații la probațiune
- Meta description: Ai primit o pedeapsă cu suspendare? Verifică durata supravegherii, regulile pentru deplasări, obligațiile civile și ce faci dacă ai lipsit de la probațiune.

<!-- START RO 07 -->

# Închisoare cu suspendare. Ce obligații ai sub supraveghere?

Dacă în hotărâre apar 2 ani de închisoare și 3 ani de supraveghere, pe care dintre cele două perioade trebuie să o urmărești? Pedeapsa este de 2 ani, iar obligațiile de supraveghere se întind, în acest exemplu, pe 3 ani.

Ca [avocat penalist în București](/), te pot ajuta să înțelegi hotărârea, să pregătești documentele pentru probațiune sau să ceri modificarea unei obligații când situația ta s-a schimbat.

## Când poate instanța să dispună suspendarea?

Pedeapsa aplicată, inclusiv cea rezultată dintr-un [concurs de infracțiuni](/servicii/contopirea-pedepselor), trebuie să fie de cel mult 3 ani de închisoare. Instanța verifică antecedentele, acordul pentru munca în folosul comunității, conduita și posibilitățile de îndreptare.

Verific și dacă legea exclude suspendarea pentru fapta concretă. Dacă dosarul este încă în [judecată în primă instanță](/servicii/judecata-prima-instanta), putem pregăti dovezile privind locul de muncă, responsabilitățile familiale și eforturile de reparare a prejudiciului.

## Ce ai de făcut după condamnarea definitivă?

Termenul de supraveghere este de 2 până la 4 ani și nu poate fi mai scurt decât pedeapsa aplicată. Începe la data la care hotărârea rămâne definitivă. Notează separat termenele pentru fiecare obligație.

- Prezintă-te la probațiune la datele stabilite și primește vizitele consilierului.
- Anunță dinainte schimbarea locuinței și orice deplasare care depășește 5 zile. Comunică schimbarea locului de muncă.
- Furnizează documentele cerute pentru verificarea mijloacelor de existență.
- Verifică programul de muncă în folosul comunității și obligațiile individuale din hotărâre.
- Îndeplinește integral obligațiile civile cel târziu cu 3 luni înainte de sfârșitul supravegherii. Păstrează dovezile plăților.

## Poți pleca la muncă în străinătate?

Citește exact ce a dispus instanța. Anunțarea deplasării și obținerea acordului instanței pentru a părăsi România sunt lucruri diferite. Dacă hotărârea impune acordul instanței, discutăm înainte să cumperi biletele.

Pentru alte aspecte ale hotărârii, vezi ce presupune [executarea pedepselor penale](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Am lipsit de la o întâlnire. Ce fac?

Contactează consilierul, explică motivul și păstrează dovada. Dacă ai primit o citație pentru [revocarea suspendării](/servicii/revocarea-suspendarii), verificăm ce anume ți se reproșează.

### Pot cere schimbarea unei obligații?

Când apar motive noi, instanța poate modifica obligațiile în condițiile art. 95 Cod penal. Pregătește actele privind schimbarea și respectă în continuare hotărârea în vigoare.

### Când se șterge condamnarea din cazier?

Dacă suspendarea s-a încheiat fără incidente care să schimbe situația, verifică [termenul pentru reabilitarea de drept](/servicii/reabilitare-cazier-judiciar) pornind de la data încheierii supravegherii.

## Ai o obligație pe care nu o mai poți respecta?

Spune-mi cum este formulată în hotărâre, ce s-a schimbat și când trebuie să te prezinți la probațiune.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 91, 92, 93, 95, 96, 98 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 583 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 91 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-91)
- [Art. 583 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-583)

## Servicii conexe

- [Liberare condiționată](/servicii/liberare-conditionata)
- [Contestație la executare penală](/servicii/contestatie-executare-penala)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei)

<!-- END RO 07 -->

## Configurare 08 | Prescripția executării pedepsei

- URL: /servicii/prescriptia-executarii-pedepsei
- Title tag: Prescripția executării pedepsei - calculator și termene
- Meta description: Calculează termenul de bază pentru amendă penală sau închisoare. Vezi ce poate schimba data și cum invoci prescripția prin contestație la executare.

<!-- START RO 08 -->

# Prescripția executării pedepsei. Cum se calculează termenul?

Ai o condamnare definitivă în România și ai aflat că există încă un mandat de executare? Anul condamnării, luat separat, nu îți spune dacă pedeapsa mai poate fi executată.

Sunt [Bogdan Lamatic, avocat penalist](/). Verific hotărârea și actele ulterioare care ar fi putut întrerupe sau suspenda cursul prescripției.

## Calculator pentru prescripția executării pedepsei

Calculatorul pornește de la regulile generale pentru persoane fizice. Dacă nu știi ce măsuri au fost luate după condamnare, consultă termenele generale de mai jos. Nu lua decizii de călătorie pe baza lui.

{{CALC8}}

## În cât timp se prescrie executarea?

Pentru o pedeapsă principală supusă prescripției, art. 162 Cod penal prevede următoarele termene de bază.

- Amendă penală, 3 ani.
- Închisoare de cel mult 15 ani, 5 ani plus durata pedepsei care trebuie executată, cu un plafon de 15 ani.
- Închisoare mai mare de 15 ani sau detențiune pe viață, 20 de ani.

De exemplu, pentru 4 ani de închisoare, termenul de bază este de 9 ani. Pentru 12 ani, suma ar fi 17 ani, dar se aplică plafonul de 15 ani. Pentru exact 15 ani de închisoare rămâne aplicabil plafonul.

Există infracțiuni pentru care executarea nu se prescrie, între care omorul și omorul calificat, cu verificarea regulilor aplicabile în timp. Pedepsele complementare și măsurile de siguranță au regim distinct.

## Ce poate schimba calculul?

În situația obișnuită, termenul pornește de la rămânerea definitivă a hotărârii. După [revocarea suspendării](/servicii/revocarea-suspendarii) trebuie verificată data rămânerii definitive a hotărârii de revocare.

Cursul prescripției se întrerupe când începe executarea sau când persoana condamnată săvârșește o nouă infracțiune. Întreruperea poate face să curgă un termen nou. La suspendarea cursului prescripției se păstrează timpul scurs anterior și calculul se reia după încetarea cauzei.

Dacă executarea a început, iar persoana condamnată se sustrage ulterior de la executare, un nou termen curge de la data sustragerii. În cazul amenzii, înlocuirea obligației de plată cu munca neremunerată în folosul comunității întrerupe și ea cursul prescripției. În aceste cazuri, termenul trebuie verificat individual.

Dacă locuiești în străinătate, verific documentele privind un eventual [mandat european de arestare](/servicii/mandat-european-arestare) sau o cerere de [extrădare](/servicii/extradare), inclusiv datele transmiterii și autoritățile implicate.

## Cum invoci prescripția în fața instanței?

Pot formula o [contestație la executare](/servicii/contestatie-executare-penala) în care prezint cronologia și ce rezultă din fiecare document. Înainte de a folosi modelul, verifică dacă ai toate actele relevante.

{{MODEL8}}

Dacă ai primit și alte acte, vezi cum le deosebești în [ghidul privind executarea pedepselor](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Prescripția răspunderii penale este același lucru?

Nu. Aceasta privește tragerea la răspundere pentru faptă. Aici discutăm despre executarea unei pedepse stabilite printr-o hotărâre definitivă.

### Pot verifica un mandat numai cu numărul dosarului?

Numărul ajută la identificarea hotărârii. Pentru situația actuală pot fi necesare informații din dosarul de executare și de la autoritățile implicate.

### Dispare automat și mențiunea din cazier?

Prescripția executării și [reabilitarea](/servicii/reabilitare-cazier-judiciar) au efecte și termene distincte. Trebuie stabilit mai întâi dacă și când s-a prescris executarea.

## Ce s-a întâmplat după condamnare?

Spune-mi când a rămas definitivă hotărârea, dacă executarea a început și ce document ai primit cel mai recent, în România sau în străinătate.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 161, 162, 163, 164, 186 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 598 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 161 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-161)
- [Art. 598 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-598)

## Servicii conexe

- [Liberare condiționată](/servicii/liberare-conditionata)
- [Contopirea pedepselor](/servicii/contopirea-pedepselor)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Suspendarea executării pedepsei sub supraveghere](/servicii/suspendarea-executarii-pedepsei)

<!-- END RO 08 -->

## Configurare 09 | Revocarea suspendării executării pedepsei

- URL: /servicii/revocarea-suspendarii
- Title tag: Revocarea suspendării sub supraveghere - art. 96 Cod penal
- Meta description: Ai primit citație pentru revocarea suspendării? Află ce probe poți prezenta pentru absențe, obligații civile neplătite sau o nouă acuzație.

<!-- START RO 09 -->

# Revocarea suspendării executării pedepsei sub supraveghere

Ai primit o citație pentru revocarea suspendării? Caută în document instanța, data termenului și motivul sesizării. O absență de la probațiune, neplata despăgubirilor și o nouă faptă se analizează diferit.

Ca [avocat de drept penal în București](/), verific sesizarea, discut cu tine fiecare incident și pregătesc înscrisurile pe care le putem prezenta instanței.

## De ce a fost sesizată instanța?

### Ai lipsit de la probațiune sau nu ai respectat o obligație

Pentru încălcările prevăzute de art. 96 alin. (1) Cod penal, instanța verifică reaua-credință. Dacă ai fost internat, contează perioada exactă, când ai putut anunța consilierul și ce ai făcut după externare. Păstrează inclusiv mesajele prin care ai cerut reprogramarea.

### Nu ai achitat integral despăgubirile

Verific suma restantă, plățile făcute și veniturile pe care le-ai avut pe durata supravegherii. Dacă susții că nu ai avut nicio posibilitate de plată, pregătește dovezile privind veniturile, starea de sănătate și demersurile făcute pentru a obține resurse. O plată parțială nu garantează menținerea suspendării.

La expirarea termenului de supraveghere, dacă nu ai îndeplinit integral obligațiile civile, instanța revocă suspendarea, cu excepția cazului în care dovedești că nu ai avut nicio posibilitate să le îndeplinești.

### Există un dosar pentru o altă faptă

Verific data săvârșirii, data descoperirii, forma de vinovăție și soluția. Pentru o infracțiune comisă în perioada de supraveghere și descoperită până la împlinirea ei, o condamnare la închisoare poate atrage revocarea chiar dacă intervine ulterior. Pentru fapta din culpă, instanța poate menține sau revoca suspendarea.

## Care este diferența dintre revocare și anulare?

Dacă fapta a fost comisă înainte de rămânerea definitivă a hotărârii prin care s-a dispus [suspendarea sub supraveghere](/servicii/suspendarea-executarii-pedepsei), verific condițiile anulării. Contează inclusiv dacă fapta a fost descoperită în termenul de supraveghere și dacă s-a aplicat închisoarea.

În funcție de cronologie, pot deveni relevante regulile privind [contopirea pedepselor](/servicii/contopirea-pedepselor), recidiva sau pluralitatea intermediară. Nu aduna singur pedepsele din cele două sentințe.

## Cum pregătim apărarea la termen?

Pun în ordine hotărârea inițială, calendarul probațiunii și actele referitoare la fiecare incident. Dacă lipsesc documente relevante, identific instituția de la care le putem solicita. În instanță răspund punctual motivelor sesizării.

Dacă instanța a dispus deja executarea, verificăm și [ce urmează după o condamnare definitivă](/servicii/executarea-pedepselor).

## Întrebări frecvente

### Citația înseamnă că voi merge la penitenciar?

Citația arată că instanța urmează să examineze sesizarea. Citește și orice alt act primit odată cu ea, mai ales dacă apare o măsură distinctă.

### Sesizarea consilierului de probațiune decide revocarea?

Nu. Instanța decide. Poți prezenta explicații și înscrisuri privind împrejurările menționate în sesizare.

### Am primit deja hotărârea. Mai pot face ceva?

Păstrează dovada comunicării. Verific imediat calea de atac indicată și termenul. O [contestație la executare](/servicii/contestatie-executare-penala) are un obiect diferit de atacarea hotărârii de revocare.

## Când ai termen pentru revocare?

Spune-mi data ședinței, ce obligație apare în sesizare și dacă ai primit și raportul serviciului de probațiune.

## Temeiuri legale și surse

- [Codul penal, Legea nr. 286/2009, art. 93, 96, 97 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/109855)
- [Codul de procedură penală, art. 583 | Portalul Legislativ](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Art. 93 Cod penal | JURIDICE.ro](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-93)
- [Art. 583 CPP | JURIDICE.ro](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-583)

## Servicii conexe

- [Liberare condiționată](/servicii/liberare-conditionata)
- [Reabilitare și ștergere cazier judiciar](/servicii/reabilitare-cazier-judiciar)
- [Amânarea executării pedepsei](/servicii/amanarea-executarii-pedepsei)
- [Întreruperea executării pedepsei](/servicii/intreruperea-executarii-pedepsei)
- [Prescripția executării pedepsei](/servicii/prescriptia-executarii-pedepsei)

<!-- END RO 09 -->

## 9. Verificări de acceptanță înainte și după publicare

1. Verifică tipurile și build-ul, cele 30 de FAQ, ancorele, cifrele, diacriticele și toate marcajele. Nu înlocui parantezele articolelor de lege cu rute. Niciun marcaj intern nu rămâne în HTML. Rulează testele unitare din document și adaugă teste UI pentru fiecare cauză de oprire, resetare, modificarea datelor după calcul, lipsă răspuns, dată invalidă, schimbare de lună și an bisect. Nu declara validate juridic rezultatele pe baza testelor aritmetice.
2. Pe domeniul principal confirmă 200 direct pentru toate paginile și documentele. Verifică GET fără JS, canonical unic, robots, lipsa noindex pe HTML, un main, un H1, title, description, OG, Twitter, lipsa keywords. Verifică manual destinațiile juridice externe și forma actuală a legii. În caz de blocaj anti-bot raportează testul neconfirmat.
3. Cu Python și BeautifulSoup verifică 90 de legături orientate distincte între pagini, 42 în corp și 48 în Servicii conexe, câte 9 destinații pe pagină. Separat, 10 linkuri spre homepage, 10 ancore editoriale din 8 pagini vechi, caseta cu 10 destinații. Nu număra meniul, footerul, breadcrumbs sau linkurile de salt. Testează toate linkurile interne.
4. Verifică pe desktop 1440 px și pe mobil 390 px, în Chromium prin Playwright. Testează meniul, submeniul, Tab, Enter, Escape, footerul, butoanele de contact, FAQ, lungimea titlurilor, vizibilitatea CTA-urilor și lipsa scrollului orizontal. Verifică href-urile de contact fără să expediezi mesaje. Rulează axe-core. Verifică și o pagină EN pentru regresii.
5. Compară JSON-LD din HTML cu DOM după hidratare, apoi navighează din /servicii la pilon, către subpagini, înapoi și către o pagină veche. Verifică să nu rămână taguri, titluri sau entități din pagina precedentă. Validează Schema.org Validator și Google Rich Results Test dacă ai acces. Nu inventa ratinguri și nu confunda lipsa unui rezultat îmbogățit pentru Service cu o eroare de sintaxă.
6. Compară fiecare poziție și destinație din ItemList cu listele HTML. Raportează numerele reale și orice diferență. Verifică cele 10 perechi precedente RO/EN pentru regresii de hreflang, inclusiv după hidratare.
7. Testează efectiv toate cele 14 descărcări în Chromium mobil și desktop. Verifică semnătura PDF, integritatea ZIP a DOCX, document.xml, deschiderea fișierelor, fonturile și diacriticele. Confirmă că niciun link nu întoarce aplicația HTML. Testează separat ambele exporturi ale generatorului cu date fictive lungi, texte cu diacritice și caractere speciale, inclusiv după trecerea offline. Confirmă zero solicitări de rețea din formular, zero date introduse în storage, erori, URL-uri sau analytics și resetarea după închidere. Nu trimite formulare, e-mailuri ori mesaje.
8. Raportează separat rezultatele locale și producția, URL-urile publicate, versiunea, testele trecute, eșuate și neexecutate. Nu declara indexarea în Google pe baza indexabilității tehnice.

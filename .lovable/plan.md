# Butoanele din zona de sus a paginii /blog/plangere-penala

## Ce se schimbă

Doar grupul de butoane de sub introducere, pe `/blog/plangere-penala`. Cele 3 butoane bej de acum (Word, PDF, Completează online) devin 2 butoane.

### 1. „Descarcă modelul gratuit” (buton principal cu listă)

- Fundal plin în culoarea principală a site-ului (bleumarin închis), text deschis, pictogramă de descărcare în stânga și săgeată în jos în dreapta, care se rotește la deschidere.
- La click se deschide sub buton o listă cu 3 opțiuni, în această ordine:
  1. Descarcă Word - Model editabil - `/documente/plangeri/penala.docx`
  2. Descarcă PDF - Gata de tipărit - `/documente/plangeri/penala.pdf`
  3. Vezi toate cele 12 modele - În funcție de infracțiune - `#modele`
- Fiecare opțiune: pictogramă în stânga, titlu semibold, subtitlu mic și discret, toată suprafața apăsabilă, linii fine între opțiuni, colțuri rotunjite, chenar discret, umbră subtilă, efect la trecerea cursorului și la focus.
- Lista plutește peste pagină (nu împinge conținutul), are cel puțin lățimea butonului, pe mobil exact lățimea lui, și rămâne în ecran.
- Se închide la alegerea unei opțiuni, la click în afară, la Escape (focusul revine pe buton) sau la un nou click pe buton. Animație de 150 ms, fără animație când vizitatorul a cerut mișcare redusă.

### 2. „Completează plângerea online →” (buton secundar)

- Contur și text în culoarea principală, fundal transparent, săgeată în dreapta, aceeași înălțime și aceleași colțuri ca butonul principal, efect discret la trecerea cursorului.
- Duce la `#completeaza-online`, cu derularea lină existentă.
- Dedesubt, centrat, la 6-8 px: „Gratuit · Fără cont · Direct în browser” (13 px, greutate normală, gri discret cu contrast AA).

### 3. Așezare

- De la 768 px în sus: cele 2 butoane pe același rând, descărcarea în stânga, 12-16 px între ele, aliniate sus, astfel încât textul mic să stea doar sub al doilea buton.
- Pe mobil: unul sub altul, pe toată lățimea, 12 px între ele, textul mic sub al doilea.

### 4. Ce rămâne neschimbat

Titlul, introducerea, fotografia, blocul de contact telefonic și schimbarea lui după descărcare, formularul online, cele 12 modele, restul articolului, bara de jos de pe mobil, pagina `/blog/plangere-prealabila`, titlul și descrierea paginii, adresa canonică, datele structurate și toate celelalte pagini.

- Blocul de contact se schimbă în continuare numai după alegerea „Descarcă Word” sau „Descarcă PDF”. Deschiderea listei și „Vezi toate cele 12 modele” nu îl schimbă.
- Cele 2 legături către fișiere și cea către `#modele` sunt legături obișnuite, fără `nofollow` (regula `nofollow` privește doar legăturile externe).

## De reținut

- Regula ta anterioară („butoanele Descarcă… și Completează… să fie bej”) rămâne valabilă peste tot în restul articolelor; cele 2 butoane din zona de sus a acestei pagini devin excepția cerută acum (plin bleumarin și contur bleumarin). O notez în memoria proiectului.
- Publicarea pe avocatpenalbucuresti.ro nu o pot face eu: site-ul se publică prin Netlify, din codul salvat. Salvez modificarea, iar după ce apare pe domeniu rulez aceleași verificări acolo și confirm.

## Verificare

La 360, 390, 768 și 1440 px, în preview:

- deschidere și închidere (click, click în afară, Escape, al doilea click, alegerea unei opțiuni);
- descărcarea efectivă a fișierelor Word și PDF;
- saltul la `#modele` și la `#completeaza-online`;
- cele 3 legături prezente în pagina generată, cu lista închisă și JavaScript dezactivat;
- un singur bloc de contact după descărcare, neschimbat la deschiderea listei și la „Vezi toate cele 12 modele”;
- nicio deplasare a conținutului la deschiderea listei, nicio depășire orizontală;
- tastatură: Tab nu ajunge la opțiuni cât lista e închisă, Enter/Space deschid, săgețile și Tab parcurg opțiunile, Escape închide și readuce focusul;
- testele existente plus teste noi pentru regulile de mai sus, apoi compilarea completă.

## Detalii tehnice

- Componentă nouă `src/components/plangeri/HeroActions.tsx`, folosită numai pentru grupul de acțiuni din hero pe `/blog/plangere-penala`; `ActionGroup` rămâne neschimbat pentru restul.
- Lista nu folosește `DropdownMenu`/`Popover` din Radix, pentru că acestea scot conținutul din DOM când sunt închise. Este un panou propriu, mereu randat (deci prezent în HTML-ul prerandat), poziționat `absolute` sub buton într-un container `relative`, ascuns cu `visibility: hidden` + `opacity-0` (scos astfel din ordinea de Tab), afișat prin tranziție de opacitate și translație de 150 ms, `motion-reduce:transition-none`.
- Buton cu `aria-expanded` și `aria-controls`; ascultători pentru `pointerdown` în exterior și `keydown` Escape; `<a href download>` pentru Word și PDF.
- Textele noi (etichete, subtitluri, nota de sub buton) în `src/lib/plangeri/ui.ts`; linia de acțiuni din `content/plangeri/plangere-penala.md` devine un marcaj `<!-- ACTIUNI-HERO -->`, urmat de `node scripts/build-plangeri.mjs`.
- Click pe Word/PDF apelează `note()` cu un grup `hero-*`, ca acum; butonul și opțiunea `#modele` nu.
- Culori: `bg-primary text-primary-foreground hover:bg-primary/90` și `border-primary text-primary bg-transparent hover:bg-primary/5`; `min-h-11 rounded-md` ca la celelalte acțiuni.
- Se elimină `fullWidthActionsOnMobile`, rămas fără utilizare.
- Memorie (`features/plangeri-articole.md`) și `roadmap.md` actualizate; commit la final.

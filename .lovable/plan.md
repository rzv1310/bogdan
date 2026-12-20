# Un singur CTA în zona de sus a articolelor despre plângeri

## Ce am constatat

- Pe `/blog/plangere-penala`, zona de sus conține butoanele „Descarcă model Word”, „Descarcă PDF”, „Completează plângerea online”, apoi CTA-ul „Ai nevoie de ajutor înainte să depui plângerea?” cu butonul de telefon.
- Pe `/blog/plangere-prealabila`, zona de sus conține butoanele de descărcare și calculul termenului, apoi CTA-ul „Nu ești sigur de când curge termenul?”, cu numărul de telefon ca link în text.
- După click pe Word sau PDF, sub butoane apare un al doilea mesaj („Vrei să discutăm înainte să depui plângerea? ...”), iar CTA-ul inițial rămâne pe loc. De aici dublarea.
- Același mecanism de mesaj este folosit și la descărcările din interiorul articolului; acolo rămâne neschimbat.

## Ce se schimbă

1. CTA-ul din zona de sus devine un singur bloc, în același loc, cu două stări:
   - **Inițial**: exact CTA-ul actual al fiecărei pagini (text, aspect, poziție, telefon), prezent în HTML-ul prerandat.
   - **După click pe Word sau PDF din zona de sus**: conținutul blocului este înlocuit cu textele trimise de tine.

   ```text
   /blog/plangere-penala
     Vrei să verific plângerea înainte să o depui?        (bold)
     Spune-mi ce s-a întâmplat și ce documente ai. Îți explic ce probe
     ar putea fi utile și ce trebuie să ai în vedere înainte de
     depunerea plângerii.
     [ Sună-mă la 0745 506 443 ]  -> tel:+40745506443
     Prima discuție telefonică și analiza preliminară a actelor sunt
     gratuite și confidențiale.

   /blog/plangere-prealabila
     Nu ești sigur dacă mai ești în termen?               (bold)
     Spune-mi când ai aflat despre faptă și ce demersuri ai făcut până
     acum. Îți explic ce trebuie verificat înainte de depunerea
     plângerii prealabile.
     [ Sună-mă la 0745 506 443 ]  -> tel:+40745506443
     Prima discuție telefonică și analiza preliminară a actelor sunt
     gratuite și confidențiale.
   ```

2. Mesajul suplimentar de sub butoanele din zona de sus dispare complet. În orice moment există un singur CTA acolo.
3. Butonul de telefon din starea nouă folosește stilul butonului de telefon existent pe pagină (același font, culoare, dimensiune).
4. Descărcarea pornește normal, fără pași în plus. Clickurile repetate pe Word sau PDF nu mai adaugă nimic.
5. Schimbarea se face cu o apariție discretă de cel mult 200 ms; la „mișcare redusă” schimbarea este instantanee.
6. Blocul își păstrează cel puțin înălțimea avută înainte de schimbare, ca textul de dedesubt să nu sară.
7. Mesajul nou este anunțat cititoarelor de ecran (`aria-live="polite"`), fără mutarea focusului, fără fereastră peste pagină și fără derulare automată.
8. La reîncărcare pagina revine la starea inițială. Nu se salvează nimic în browser (fără localStorage, sessionStorage, cookies).

## Ce nu se atinge

- Textele articolelor din `content/plangeri`, cele 32 de fișiere, datele structurate, titlul, descrierea, canonical, sitemap.
- Mesajele de după descărcare din interiorul articolului, formularul online, calculatorul, bara de jos de pe mobil.
- Paragraful cu 112 de pe prima pagină rămâne sub CTA, ca acum.

## Verificare

- Test automat nou: stare inițială, click pe Word, click pe PDF, clickuri repetate, un singur CTA și un singur link de telefon în bloc, pe ambele pagini.
- În browser, pe ambele pagini la 360, 390, 768 și 1440 px: starea inițială, Word, PDF, clickuri repetate, reîncărcare, linkul `tel:+40745506443`, lipsa dublurilor și a suprapunerilor, descărcarea efectivă a fișierelor, mișcare redusă.
- Compilarea completă cu validările SEO și verificarea că HTML-ul prerandat conține CTA-ul inițial.

## Publicare și verificarea pe domeniu

- Publicarea pe avocatpenalbucuresti.ro urmează fluxul obișnuit: modificarea se salvează la finalul mesajului meu, apoi Netlify o publică singur.
- Din acest motiv nu pot confirma pe domeniul principal în același mesaj în care fac modificarea. După ce apare pe site, scrie-mi „verifică live” și rulez aceleași 7 verificări direct pe avocatpenalbucuresti.ro, împreună cu verificările rămase deschise de la retușurile anterioare.

## Detalii tehnice

- `src/components/plangeri/PlangeriArticle.tsx`: componentă nouă `HeroCta` cu stare React (`useState`), care primește blocurile CTA inițiale din zona de sus (paragraful cu întrebarea bold și, pe prima pagină, grupul cu butonul `tel:`) și le randează într-un singur container `aria-live="polite"`. Identificarea: blocurile de după grupul de descărcări care conțin linkul `tel:`, plus paragraful bold care îl precede.
- Starea se schimbă din click-ul pe linkurile de descărcare din zona de sus; `Nudge` nu se mai randează pentru grupul din hero. Evidența existentă „un mesaj per tip” rămâne neschimbată, deci comportamentul din articol este identic cu cel de acum.
- Textele stării a doua stau într-o constantă pe rută în `src/lib/plangeri/ui.ts` (text de interfață, nu text de articol), fără a intra în `plangeri.json`.
- Înălțime: la schimbare se fixează `min-height` la înălțimea măsurată a containerului.
- Fade: animație de opacitate de 200 ms în `src/index.css`, anulată în `@media (prefers-reduced-motion: reduce)`.
- `PlangeriArticle.test.tsx`: testele noi; `roadmap.md` și memoria articolelor despre plângeri se actualizează cu regula noului CTA.

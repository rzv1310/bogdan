# Linkuri din paginile de servicii către Cazuri reprezentative

## Ce se schimbă

Adaug cele 13 paragrafe din document, cuvânt cu cuvânt, pe cele 12 pagini de servicii în română. Fiecare paragraf conține un singur link către cazul indicat din pagina „Cazuri reprezentative”, deschis în aceeași filă, în stilul linkurilor deja folosite în text.

| Nr. | Pagina | Unde apare paragraful | Cazul |
|---|---|---|---|
| 01 | Dare / luare de mită | după lista despre interceptări, înaintea casetei „În dosar există interceptări...” | 01 |
| 02 | Abuz în serviciu | după „Contest atât existența, cât și întinderea pagubei...” | 02 |
| 03 | Spălare de bani | după „Identific faptele-sursă...” (pasul 1) | 03 |
| 04 | Sechestru asigurător | după „Chiar dacă măsura a fost luată legal...”, înainte de „Situații întâlnite frecvent:” | 03 |
| 05 | Avocat DIICOT | după lista „Ce fac pentru tine într-un dosar DIICOT” | 04 |
| 06 | Delapidare | după „Prejudiciul poate fi redus sau înlăturat...” | 05 |
| 07 | Urmărire penală | după lista numerotată, înaintea butonului de apel | 05 |
| 08 | Reprezentarea victimelor | după „D) Reprezentare în instanță...”, în același card | 06 |
| 09 | Fraudă informatică | după „Datele furnizate de platforme...” | 07 |
| 10 | Corupție și funcția publică | după lista „Cum te apăr, concret”, în același card | 08 |
| 11 | Criminalitate economică | după „Scopul meu este să îți ofer o apărare solidă...” | 09 |
| 12 | Spălare de bani | după „Pentru sectoare reglementate...” (pasul 5), înaintea butonului | 10 |
| 13 | Înșelăciune / fraudă | după „Documente, calități sau date financiare...” | 03 |

## Ce rămâne neschimbat

- Toate linkurile interne existente, inclusiv cele către homepage.
- Meniul, footerul, întrebările frecvente, titlurile, metadatele, sitemap-ul, schema JSON-LD și paginile în engleză.
- Textele ancorelor rămân exact cele din document, chiar dacă unele sunt mai lungi decât regula obișnuită de 2-5 cuvinte.

## Verificări

1. Build complet de producție, fără erori, plus testele existente.
2. În HTML-ul generat al fiecărei pagini: paragraful apare o singură dată, în locul indicat, în conținutul paginii, cu adresa exactă a linkului; numărul celorlalte linkuri interne este același ca înainte.
3. În browser, pe calculator și pe telefon, pentru fiecare dintre cele 13 linkuri: click, pagina se oprește pe cazul corect cu titlul vizibil sub meniul fix, la fel după refresh, iar butonul înapoi revine în pagina de serviciu.
4. Dacă poziționarea pe caz nu ține în vreuna dintre situații, corectez derularea astfel încât fragmentul din adresă să aibă prioritate.
5. După salvare, verific pe avocatpenalbucuresti.ro că cele 12 pagini și „Cazuri reprezentative” răspund corect și conțin linkurile noi. Raportez separat ce am verificat în build și ce pe domeniul public.

## Publicare

Domeniul public este actualizat de Netlify din versiunea salvată a proiectului. Nu am acces la contul Netlify, deci dacă linkurile nu apar pe domeniu în câteva minute, îți spun exact ce trebuie apăsat acolo.

## Detalii tehnice

- Șapte inserări în `src/lib/subServices/ro.ts`, ca paragrafe din segmente cu `to: "/cazuri-reprezentative#..."`: în `paragraphsAfterBullets` (01, 05), în `paragraphs` ale secțiunii (04) sau ale subsecțiunii (02, 06, 09, 13).
- Șase inserări JSX `<p>` cu `<a href>` în stilul existent (`text-primary underline underline-offset-2`) în cinci fișiere din `src/pages/services`: spălare de bani (2), urmărire penală, reprezentarea victimelor, corupție, criminalitate economică.
- Toate cele zece id-uri de destinație există deja în `cazuri-reprezentative.json`; articolele au `scroll-mt-24`, iar `Layout.tsx` derulează deja la fragment după montare, cu reîncercări. Îl modific doar dacă testele arată o problemă.
- Fără schimbări în `schema-servicii.ts`, `routes.mjs`, `en.ts` sau `validate-seo.mjs`.

# Cele 10 pagini în engleză „Criminal trials and appeals”

## Ce se construiește

Zece pagini noi în engleză, perechi ale celor zece pagini românești „Apărare în instanță și căi de atac”, cu textele din document publicate exact cum sunt scrise.

| Etichetă | Pagina în română | Pagina nouă în engleză |
|---|---|---|
| Criminal trials and appeals | /servicii/aparare-instanta-penala | /en/services/criminal-court-defense |
| Preliminary chamber | /servicii/camera-preliminara | /en/services/preliminary-chamber |
| Trial at first instance | /servicii/judecata-prima-instanta | /en/services/criminal-trial |
| Criminal appeal | /servicii/apel-penal | /en/services/criminal-appeal |
| Plea agreement | /servicii/acord-recunoastere-vinovatie | /en/services/plea-agreement |
| Simplified trial procedure | /servicii/procedura-simplificata | /en/services/simplified-criminal-procedure |
| Appeal in cassation | /servicii/recurs-in-casatie | /en/services/appeal-in-cassation |
| Challenge for annulment | /servicii/contestatie-in-anulare | /en/services/challenge-for-annulment |
| Revision of a criminal judgment | /servicii/revizuire-penala | /en/services/revision-criminal-judgment |
| Reopening a trial in absentia | /servicii/redeschiderea-procesului-penal | /en/services/trial-in-absentia |

## Cum arată fiecare pagină

Același șablon ca la „International criminal law”, cu aceleași lățimi, culori și spațieri:

1. Traseul Home → Services → Criminal trials and appeals → pagina curentă (pe pagina principală, fără ultimul pas).
2. Titlul, primele două paragrafe ca introducere, apoi o singură dată butonul „Call now - +40 745 506 443” și mesajul „I handle your case personally”. Fără rândul cu recenzii Google.
3. Blocul existent „Lawyer Bogdan Lamatic”, cu fotografia și legătura către /en/about, fără cifre sau afirmații noi.
4. Secțiunile din document, la nivelurile de titlu din document. Primul grup de subtitluri apare în casete de situații, ca pe pagina românească pereche; pe pagina principală secțiunea „Which document have you received?” are fundal bej, ca perechea ei. Restul sunt paragrafe și liste obișnuite.
5. „Frequently asked questions”: trei întrebări pe pagină, 30 în total, cu linkurile din răspunsuri păstrate.
6. „Contact - free initial assessment” ca titlu de nivel 2: textul paginii, apoi o dată fraza despre primul apel gratuit, apoi trei butoane (telefon, „Message me on WhatsApp” fără mesaj precompletat, „Contact me by email”).
7. „Legal sources” cu lista din document și nota generală.
8. „Related services” doar pe cele nouă subpagini, exact lista din document. Pagina principală nu repetă lista.

Cei 11 termeni românești scriși cursiv în document (de exemplu „rechizitoriu”, „camera preliminară”, „cu drept de apel”) rămân cursivi și sunt marcați ca text în limba română.

## Restul site-ului

- **/en/services**: titlul primului grup devine „Criminal defense and representation”. Grupul are patru casete, două pe rând pe desktop și una pe rând pe mobil, în ordinea: Questioning and criminal investigation, Detention, arrest and preventive measures, Criminal trials and appeals (nouă, cu textul, cele nouă linkuri și linkul de bază din document), International criminal law. Celelalte grupuri și casete rămân neschimbate.
- **Meniul și footerul în engleză**: „Criminal trials and appeals” o singură dată, după „Preventive measures” și înainte de „International criminal law”. Subpaginile nu intră în meniu.
- **Comutatorul de limbă**: duce direct la pereche, în ambele sensuri, pe toate cele zece perechi.
- **Paginile românești**: textele rămân neatinse; se schimbă doar asocierea cu perechea în engleză.
- **Pagini vechi în engleză**: cele nouă paragrafe din document (zece linkuri), fiecare o dată, la sfârșitul secțiunii indicate: Criminal investigation (două fraze în același paragraf), Home search, Police or prosecutor questioning, Victim representation, Drunk driving, European arrest warrant, Extradition, Pre-trial detention, Criminal defense for foreign nationals. Toate secțiunile indicate există cu titlurile din document.
- **Hărți**: fiecare adresă nouă o dată în sitemap.xml, în „English Pages” din /harta-site și în lista de servicii din /en/sitemap, cu totalurile recalculate din lista reală (așteptat: 179, 178, 95).
- **Motoare de căutare**: titlu și descriere din document, adresă canonică proprie, pereche ro/en/x-default reciprocă, fără keywords pe cele 20 de pagini, date structurate după modelul paginii Extradition, fără FAQPage, recenzii sau ratinguri. Lista din /en/services ajunge la 76 de destinații în ordinea vizibilă; /servicii rămâne la 76.

## Diferențe pe care le semnalez

1. **Întrebările frecvente.** Documentul cere acordeonul site-ului, cu răspunsurile prezente în pagină și când sunt închise. Paginile „International criminal law” afișează întrebările deschise. Urmez documentul: acordeon pe aceste zece pagini, celelalte pagini rămân cum sunt.
2. **Titlul surselor.** Aici este „Legal sources”, cum scrie în document; la „International criminal law” rămâne „Official resources”.
3. **Notele salvate** spun că paginile „Apărare în instanță” nu au versiune în engleză. Le actualizez, fiindcă cererea de acum le înlocuiește.
4. **Un rând tăiat în document**: propoziția despre datele structurate se oprește la „Nu adăuga review, aggregateRating,”. O aplic în sensul regulii existente: fără recenzii, ratinguri sau tarife.
5. **Numărătoarea legăturilor**: am numărat în document 47 de legături în text și 43 în „Related services”, în total 90, fiecare pagină trimițând o dată spre fiecare dintre celelalte nouă. Corespunde cu cifrele din verificări.

## Verificări

1. Verificarea tipurilor, toate testele, validarea rutelor și compilarea completă. Fără marcaje, etichete de configurare sau cratime lungi în pagini.
2. Comparația fiecărui bloc din document cu pagina generată și cu pagina încărcată în browser, inclusiv cele 30 de răspunsuri.
3. Cu Python și BeautifulSoup: cele 90 de legături (47 + 43), fără autolinkuri, cele zece linkuri spre /en, cele zece linkuri din nouă pagini vechi, toate destinațiile interne.
4. Chromium la 390 și 1440 px, cu axe-core: caseta, meniurile (Tab, Enter, Escape, închidere la navigare), footerul, întrebările, contrastul, focusul, butoanele (doar adresele, fără apeluri sau mesaje), bara mobilă, fără suprapuneri. Toate cele 20 de comutări de limbă, cu înapoi și reîncărcare. Cele șapte perechi internaționale ca regresie.
5. Datele structurate la încărcare și după treceri între două servicii, pagina principală, catalog, română și engleză.
6. Ordinea listelor față de linkurile vizibile, unicitatea adreselor în sitemap.xml, perechile de limbă reciproce.
7. Sursele juridice: fiecare link răspunde, iar trimiterile la articole, mai ales 410, 428, 438 și 466, se compară cu textul surselor. Orice diferență o semnalez pentru Bogdan, fără să schimb textul.

## Publicare și raport

Salvez modificările într-un commit, pe care fluxul Netlify existent îl preia după încheierea mesajului. Verific apoi domeniul principal și raportez separat, pentru fiecare dintre cele zece adrese: codul de răspuns, rezultatul fiecărui grup de teste local și live, commitul și ce nu am putut verifica. Nu confirm producția doar din compilare. Probabil rămân neexecutate: Schema.org Validator și Google Rich Results Test (au fost blocate anterior) și indexarea în Google.

## Detalii tehnice

- Documentul se copiază verbatim în `content/criminal-trials-appeals/source.md`; un script nou `scripts/build-criminal-trials-appeals.mjs` (după `build-international-criminal-law.mjs`) scrie `src/lib/schemas/criminal-trials-appeals.json` cu `{ card, pages }`. Parserul inline primește suport pentru `*termen*` → segment cursiv cu `lang="ro"`; `ContentBlocks`/`Inline` îl redau ca `<em lang="ro">`.
- `src/lib/criminalTrialsAppeals.ts` (date, constante, `ctaSubService(path)` cu `keywords: null`, `heroReviews: false`, `contactTitleLevel: "h2"`, `resourcesTitle: "Legal sources"`, `faqAccordion: true`), pagina principală `src/pages/en/services/criminal-court-defense.tsx` și nouă fișiere scurte cu `SubServicePage`.
- `ServiceFaq` primește o variantă acordeon (Radix `Accordion` existent, `forceMount` + `hidden` când e închis, pentru HTML prerandat); `SubServicePage` o activează prin câmp opțional.
- Înregistrări: `src/routes.tsx`, `scripts/routes.mjs`, `scripts/lastmod.json`, `scripts/langPairs.mjs`, scoaterea celor zece rute din `RO_ONLY`, `altPath`/alternates pe paginile RO (`aparareInstanta.ts` și pagina principală RO), `schema-en.ts` (`routes`, `servicePaths`, `mapLinks`), `servicesEn`, `relatedServices.ts`, `enServiceGroups` (titlu, casetă nouă, ICL fără `wideWhenAlone`), grila 2 coloane în `src/pages/en/services/index.tsx`, `src/pages/en/sitemap.tsx`, `englishPagesRo` în `schema-pagini-informative.ts`.
- Paragrafe noi: `criminal-investigation.tsx`, `victim-representation-in-criminal-cases.tsx`, `src/lib/subServices/en.ts` (home search, questioning, drunk driving, pre-trial detention) și trei fraze în `content/international-criminal-law/source.md` (regenerat).
- Teste: `src/lib/criminalTrialsAppeals.test.tsx` nou; actualizări în `aparareInstanta.test.tsx`, `internationalCriminalLaw.test.tsx`, `services.test.ts`.
- `AGENTS.md`, memoria `features/aparare-instanta.md`, `index.md`, `seo/schema-architecture.md` și `roadmap.md` se actualizează.

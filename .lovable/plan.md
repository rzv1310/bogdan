# Cele șapte pagini în engleză de drept penal internațional

## Ce se construiește

Șapte pagini noi în engleză, perechi directe ale celor șapte pagini românești existente, cu textele din document redate integral și fără reformulări.

| Nr. | Pagina în engleză | Perechea în română | Etichetă |
|---|---|---|---|
| 01 | /en/services/international-criminal-law | /servicii/drept-penal-international | International criminal law |
| 02 | /en/services/extradition | /servicii/extradare | Extradition |
| 03 | /en/services/european-arrest-warrant | /servicii/mandat-european-arestare | European Arrest Warrant |
| 04 | /en/services/interpol-red-notice | /servicii/interpol | INTERPOL Red Notices |
| 05 | /en/services/recognition-foreign-criminal-judgments | /servicii/recunoastere-hotarari-penale-straine | Recognition of foreign criminal judgments |
| 06 | /en/services/prisoner-transfer-to-romania | /servicii/transfer-persoane-condamnate | Prisoner transfer to Romania |
| 07 | /en/services/criminal-defense-foreigners | /servicii/avocat-cetateni-straini | Criminal defense for foreign nationals |

## Cum arată fiecare pagină

- Același șablon ca pagina românească pereche: pagina 01 după modelul paginii principale „Drept penal internațional”, paginile 02-07 după modelul subpaginilor.
- Sus: titlul, primele două paragrafe ca introducere, butonul „Call now - +40 745 506 443” și mesajul „I handle your case personally”, fiecare o singură dată.
- Blocul existent „Lawyer Bogdan Lamatic”, cu fotografia și linkul către /en/about, fără cifre sau afirmații noi.
- Primul grup de subtitluri apare în blocurile de situații folosite pe pagina românească pereche; restul secțiunilor sunt paragrafe și liste obișnuite.
- Trei întrebări frecvente pe pagină, în acordeonul site-ului, cu răspunsurile prezente în pagină și când sunt închise.
- „Contact - free initial assessment”: textul din document, apoi fraza „The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.”, apoi butoanele „Call now - +40 745 506 443”, „Message me on WhatsApp” și „Contact me by email” (adresa de contact existentă).
- „Official resources” cu lista din document și nota „This page provides general information. The applicable procedure and deadlines depend on the documents in your case.”
- „Related services” doar pe paginile 02-07, cu exact linkurile din document; pagina 01 nu are această listă.
- Fraza românească pentru interpret de pe pagina 07 rămâne în română și este marcată ca text românesc.
- Fără buton WhatsApp în mijlocul textului, fără cuprins, formular sau alte îndemnuri adăugate automat.

## Integrarea în site

- **Pagina /en/services**: casetă nouă „International criminal law” la sfârșitul grupului care conține „Detention, arrest and preventive measures”, înainte de „Economic crime and complex cases”, cu descrierea din document, cele șase linkuri în ordinea 02-07 și linkul final „Explore international criminal law services”. Structura casetei este cea din /servicii.
- **Meniul în engleză** (desktop și mobil) și footerul: un singur element nou, „International criminal law”, imediat după „Preventive measures”. Meniul românesc rămâne neschimbat.
- **Comutatorul de limbă**: cele șapte perechi duc direct una la cealaltă, în ambele sensuri.
- **Cele patru linkuri din pagini vechi în engleză**, fiecare ca paragraf separat, exact cu textul din document: „Pre-trial detention”, „Police or prosecutor questioning”, „Judicial control” și „Victim representation in criminal cases”.
- **Hărțile site-ului**: cele șapte adrese apar o singură dată în sitemap.xml, în /en/sitemap și în secțiunea engleză din /harta-site, cu totalurile recalculate automat.
- **Paginile românești**: textele rămân neatinse; se adaugă doar legătura de limbă către perechea în engleză.

## Diferențe și alegeri de semnalat

1. Documentul spune „înainte de «Financial crime»” în meniu; în meniul actual acel element se numește „Economic crime”. Noul element va sta între „Preventive measures” și „Economic crime”, fără redenumiri.
2. Pe /servicii, caseta românească stă în grupul „Criminalitate economică și dosare complexe”. Pe /en/services, caseta va sta în grupul anterior, cum cere documentul. Cele două pagini vor avea deci poziții diferite ale casetei.
3. Secțiunea „Which procedure applies to you?” (pagina 01) și „What happened at the border?” (pagina 04) vor avea fundal bej, ca perechile lor românești.
4. Datele structurate nu vor conține întrebările frecvente, ratinguri, recenzii sau prețuri, conform regulii site-ului și a documentului.
5. Notele salvate ale proiectului spun acum „fără versiune engleză”; le actualizez, fiindcă cererea de față le înlocuiește.
6. Verific articolele din Legea nr. 302/2004 (47, 49, 52, 110, 147), canalul CCF și termenele din surse publice. Dacă găsesc o neconcordanță, o raportez punctual, fără să schimb textul.

## Publicare și verificări

- Publicarea se face prin fluxul existent Netlify, care pornește după încheierea mesajului meu. Confirmarea pe avocatpenalbucuresti.ro se face separat, după ce apare versiunea nouă; nu voi raporta nimic ca „live” fără această verificare.
- Local, pe paginile compilate: răspuns direct fără JavaScript, conținut complet, un singur titlu principal, titlu și descriere unice, adresă canonică proprie, indexabilitate, perechile de limbă în ambele sensuri, traseul de navigare identic cu cel din datele structurate.
- Linkuri: cele 42 de legături între cele șapte pagini, cele 7 linkuri către /en, cele 4 din paginile vechi, cele 7 destinații din casetă; fără nofollow, UTM sau deschidere în filă nouă pentru linkurile interne; sursele externe verificate și manual unde resping cereri automate.
- În browser, la 390 și 1440 px: meniu, footer, întrebări frecvente, telefon, WhatsApp, email, comutator de limbă, suprapuneri, focus de tastatură, verificare automată de accesibilitate; plus paginile românești atinse de componentele comune.
- Compilare completă, teste și verificare de tipuri.
- Raport final pe fiecare adresă, cu testele neexecutate numite ca atare (Schema.org Validator și Google Rich Results Test nu pot fi rulate din mediul meu).

## Detalii tehnice

- Documentul se păstrează verbatim în `content/international-criminal-law/source.md`; un script nou, după modelul `scripts/build-drept-penal-international.mjs`, generează `src/lib/schemas/international-criminal-law.json`. Un test vitest pică la orice diferență față de document.
- `src/lib/internationalCriminalLaw.ts`: date pentru pagina pilon și `SubServicePageData` pentru subpagini (`lang: "en"`, `altPath`, `relatedExclude`, listă fixă „Related services”, `cardClassName` bej pe INTERPOL).
- `SubServicePage.tsx`: câmpuri opționale pentru eticheta butonului din hero, eticheta butonului de email și marcajul `lang="ro"` pe citat; fără schimbări pentru paginile existente.
- Șapte fișiere în `src/pages/en/services`; rute în `src/routes.tsx` și `scripts/routes.mjs`; `scripts/lastmod.json`.
- `scripts/langPairs.mjs` (7 perechi); cele 7 rute românești ies din `RO_ONLY` în `validate-seo.mjs`; paginile românești primesc `altPath` (hreflang ro, en, x-default către română).
- `src/lib/schema-en.ts`: 7 intrări în `routes` (trail prin pilon), `servicePaths`, `mapLinks`; JSON-LD doar prin `useEnglishSEO` / `englishGraph`.
- `src/lib/serviceGroups.ts` (casetă EN nouă, `wideWhenAlone` dacă rămâne singură pe rând), `MAIN_SERVICE_PATHS` în `src/pages/en/services/index.tsx`, `src/lib/services.ts` (`servicesEn`), `relatedServices.ts`, `src/pages/en/sitemap.tsx`, `schema-pagini-informative.ts` (`englishPagesRo`).
- Cele patru paragrafe: trei în `src/lib/subServices/en.ts`, unul în `victim-representation-in-criminal-cases.tsx`.
- Actualizări: `AGENTS.md` (sursa unică a textelor EN), memoria `features/drept-penal-international.md`, `seo/schema-architecture.md`, `roadmap.md`.

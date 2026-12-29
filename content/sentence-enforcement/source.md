# Lovable | Sentence enforcement and rehabilitation | EN

Implementează integral și publică pe https://avocatpenalbucuresti.ro cele zece pagini EN de mai jos, împreună cu patru calculatoare, un generator izolat și cele 14 descărcări EN. Folosește fluxul Netlify al paginilor Criminal trials and appeals. Scopul este producția publică, indexabilă, fără pagini rămase în preview. Nu confirma publicarea dacă poți verifica numai buildul. Nu modifica domeniul, DNS-ul sau fluxul de deploy.

Citește până la final. Textele publice sunt în engleză. Păstrează paragrafele, etichetele și linkurile, fără rezumări. Nu publica analize, instrucțiuni, URL-uri de configurare ca text, comentarii, cod ori marcaje. Folosește cele 14 fișiere furnizate din assets ca atare. Dacă lipsesc, semnalează exact fișierul înainte de publicare, fără butoane fictive. Modulele de referință de la final sunt și în arhivă. Integrează-le o singură dată în componentele existente, cu tipurile proiectului.

## Interfața comună

- Reutilizează template-ul /en/services/criminal-appeal și ordinea elementelor interactive din pagina RO pereche. Un main, un H1. Primele două paragrafe sunt introducerea din hero. Urmează „Call now - +40 745 506 443” către tel:+40745506443 și „I handle your case personally”. Apoi blocul existent Lawyer Bogdan Lamatic cu fotografie, link /en/about și „Member of the Bucharest Bar since 2007”. Păstrează stilurile, butonul mobil și comportamentul comun. Fără statistici noi.
- Păstrează listele și linkurile din text. FAQ în acordeon accesibil cu toate cele trei răspunsuri prerandate. Ultimul H2 dinainte de Legal sources este CTA-ul personalizat. După paragraful său inserează o dată „The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.” Apoi „Call now - +40 745 506 443”, „Message me on WhatsApp” către https://wa.me/40745506443 și „Contact” către /en/contact. Nu precompleta mesaje cu informații din instrumente.
- Sub surse adaugă „This page provides general information about Romanian law. The applicable procedure and deadlines depend on your documents.” Apoi lista Related services din text, o singură dată. Pe pilon toate serviciile apar contextual.
- Sub profil, numai la paginile cu calculator, ancore „Calculate” (#calculator), „Download the form” (#application-form) și la 02 și „Prepare a draft” (#prepare-online). Aplică scroll-margin-top. La activare mută focusul la titlul potrivit. Nu porni automat generatorul.
- Date în engleză fără ambiguitate, de exemplu 13 March 2029. Nu folosi formatul american pentru exporturi. Păstrează ortografia US folosită de site. Evită în template linia lungă interzisă de build.

## Caseta și meniul

În /en/services, grupul Criminal defense and representation, imediat după International criminal law, adaugă a cincea casetă în același format ca Executarea pedepselor și reabilitare din /servicii. Respectă grila RO inclusiv la ultima casetă. Pe mobil o singură coloană. H3 fără link duplicat, descriere, nouă bullets și link final.

### Sentence enforcement and rehabilitation

Has a Romanian conviction become final? Check a prison term, a probation obligation or the date when you can apply for rehabilitation.

- [Parole and conditional release](/en/services/parole)
- [Criminal record rehabilitation](/en/services/criminal-record-rehabilitation)
- [Challenging enforcement](/en/services/sentence-enforcement-challenge)
- [Combining prison sentences](/en/services/combined-sentences)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)
- [Suspended sentences and probation](/en/services/suspended-sentence)
- [Time limits for enforcing a sentence](/en/services/sentence-enforcement-limitation)
- [Revocation of a suspended sentence](/en/services/revocation-of-suspended-sentence)

[Explore sentence enforcement and rehabilitation](/en/services/criminal-sentence-enforcement)

În meniul Services EN pe desktop și mobil și în footer EN, inserează doar pilonul „Sentence enforcement and rehabilitation”, după International criminal law. Un singur element per listă vizibilă. Fără subpagini în meniul global. Verifică deschiderea cu tastatura și atingere, focus, Escape, scroll și accesul la ultima opțiune la înălțime mică.

## Rute și etichete

| ID | Etichetă | RO | EN |
|---|---|---|---|
| 00 | Sentence enforcement and rehabilitation | /servicii/executarea-pedepselor | /en/services/criminal-sentence-enforcement |
| 01 | Parole and conditional release | /servicii/liberare-conditionata | /en/services/parole |
| 02 | Criminal record rehabilitation | /servicii/reabilitare-cazier-judiciar | /en/services/criminal-record-rehabilitation |
| 03 | Challenging enforcement | /servicii/contestatie-executare-penala | /en/services/sentence-enforcement-challenge |
| 04 | Combining prison sentences | /servicii/contopirea-pedepselor | /en/services/combined-sentences |
| 05 | Postponement of a prison sentence | /servicii/amanarea-executarii-pedepsei | /en/services/postponement-of-sentence |
| 06 | Interruption of a prison sentence | /servicii/intreruperea-executarii-pedepsei | /en/services/interruption-of-sentence |
| 07 | Suspended sentences and probation | /servicii/suspendarea-executarii-pedepsei | /en/services/suspended-sentence |
| 08 | Time limits for enforcing a sentence | /servicii/prescriptia-executarii-pedepsei | /en/services/sentence-enforcement-limitation |
| 09 | Revocation of a suspended sentence | /servicii/revocarea-suspendarii | /en/services/revocation-of-suspended-sentence |

- Înregistrează cele zece perechi în registrul comun, routeMap, langPairs, prerender, build, head, selector și sitemap. Fără slash final. Păstrează paginile RO intacte în afara asocierilor de limbă. Nu modifica modelele originale sau calculatoarele RO. Selectorul trebuie să facă toate cele 20 de comutări direct între perechi.
- Canonical absolut propriu pe fiecare pagină. hreflang ro și en reciproce, inclusiv propria versiune, x-default către corespondentul RO. html lang=en pe EN, lang=ro pe RO. Păstrează OG, Twitter, imaginea reală, fără meta keywords. Nu folosi URL-uri englezești ale instrumentelor ca pagini independente în index.
- Breadcrumbs vizibile identice cu BreadcrumbList. Home (/en), Services (/en/services), Sentence enforcement and rehabilitation (00), apoi eticheta copilului. Pe pilon oprește traseul la categorie. Ultimul element este pagina curentă.
- Un singur script JSON-LD în head în sursa inițială și după navigare. Reutilizează WebPage #webpage (inLanguage en, url, name, description, isPartOf, breadcrumb, mainEntity), Service #service (name conform tabelului, description, url, provider), BreadcrumbList #breadcrumb cu poziții consecutive. Păstrează WebSite https://avocatpenalbucuresti.ro/#website, LegalService https://avocatpenalbucuresti.ro/#legalservice și Person https://avocatpenalbucuresti.ro/despre-mine#person, numele și aliasurile existente. Provider este cabinetul. Fără FAQPage, rating, recenzii sau ofertă de reprezentare gratuită. Instrumentele rămân componente ale paginii de serviciu. Curăță graful la navigare SPA.
- Include paginile în /en/services și ItemList, /harta-site în English Pages cu lang=en, /en/sitemap și ambele ItemList corespunzătoare, sitemap.xml cu lastmod real. Dacă baza nu s-a schimbat, /en/services trece de la 76 la 86, /harta-site de la 188 la 198, /en/sitemap de la 95 la 105, XML de la 189 la 199. Recalculează după rutele reale și filtrele fiecărei hărți, fără valori codificate manual. Nu adăuga în XML fișiere, hash-uri sau iframe-uri.
- Inserează la sfârșitul secțiunilor următoare, înainte de următorul H2, câte un paragraf. Păstrează ancorele Markdown drept linkuri HTML. Dacă headingul s-a schimbat, caută secțiunea echivalentă. Nu dubla linkul dacă fraza există deja.

1. /en/services/criminal-court-defense | H2 „Which document have you received?”

If the decision is already final, check the [rules on sentence enforcement](/en/services/criminal-sentence-enforcement) before choosing a remedy.

2. /en/services/criminal-trial | H2 „How do we prepare for the first hearing?”

If a [suspended sentence](/en/services/suspended-sentence) is a realistic option, we can discuss the supervision obligations and the documents the court may need.

3. /en/services/criminal-appeal | H2 „Can the appeal court increase the sentence?”

If a previous judgment concerns another offense, the dates may affect [how the sentences are combined](/en/services/combined-sentences).

4. /en/services/criminal-appeal | H2 „Where do you file an appeal?”

If the final order is unclear or the wrong person is named in enforcement records, ask about a [challenge to enforcement](/en/services/sentence-enforcement-challenge).

5. /en/services/trial-in-absentia | H2 „Who qualifies as having been tried in absentia?”

A separate issue is whether [the time limit for enforcing the sentence](/en/services/sentence-enforcement-limitation) has been interrupted or suspended.

6. /en/services/extradition | H2 „Where is the person being sought?”

If the request concerns an old Romanian sentence, obtain the records needed to [check the enforcement limitation period](/en/services/sentence-enforcement-limitation).

7. /en/services/european-arrest-warrant | H2 „Which country issued the warrant?”

If Romania issued the warrant after conviction, I can also review [the underlying sentence and enforcement documents](/en/services/criminal-sentence-enforcement).

8. /en/services/recognition-foreign-criminal-judgments | H2 „How do you prove time already served?”

If an eligible period is missing from the Romanian record, I can check the procedure for [challenging enforcement](/en/services/sentence-enforcement-challenge).

9. /en/services/prisoner-transfer-to-romania | H2 „How much time would remain?”

Once the Romanian prison has updated the record, use its figures to [estimate the parole thresholds](/en/services/parole).

10. /en/services/prisoner-transfer-to-romania | H2 „What can the family prepare?”

If a serious illness prevents continued imprisonment in Romania, ask what evidence is needed for [a temporary interruption](/en/services/interruption-of-sentence).

## Contract pentru documente

Copiază fișierele în public/forms/sentence-enforcement/ cu numele din arhivă. Înlocuiește blocurile de descărcare de mai jos cu componentele RO stilizate, păstrând linkurile și textele EN. ID application-form pe H2 corespunzător. Linkurile EN sunt cele principale. Linkul Romanian version trimite la modelul de pe pagina RO asociată. Verifică ID-ul efectiv și adaptează doar fragmentul dacă diferă. Nu redirecționa utilizatorul fără click.

Linkuri a href directe din HTML, download cu numele real și resurse pe același domeniu. Netlify trebuie să livreze fișierul înainte de fallback SPA, HTTP 200 direct, application/pdf sau application/vnd.openxmlformats-officedocument.wordprocessingml.document, Content-Disposition attachment cu filename, X-Robots-Tag noindex. Permite accesul crawlerului la antet. Păstrează fișierele EN distincte de cele RO. Nu trimite datele completate la niciun serviciu.

## Cele patru calculatoare

Reutilizează componentele RO corectate cu dicționar EN. Marcajele CALC1, CALC2, CALC4 și CALC8 se înlocuiesc exact în poziția lor. ID calculator pe H2. Modulele de mai jos dau rezultatele numerice. UI controlează separat aplicabilitatea. Orice criteriu incert oprește calculul personalizat. Nu trimite simplu=true implicit. Nu modifica regulile românești pentru țara vizitatorului.

Butoane „Calculate” și „Reset”. „Yes”, „No”, „Not sure”, fără răspuns implicit. Câmpuri „Years” și „Months (0 to 11)” pentru durată, conversie în luni întregi. Nicio valoare goală convertită implicit în zero. Respinge date inexistente, durate negative, fracții, rânduri incomplete sau date viitoare prezentate ca evenimente deja petrecute. Pentru simularea unei durate permite exemplul ipotetic explicit. Date civile ISO, fără efecte de fus orar. Modificarea unui input șterge imediat rezultatul. Afișează baza, operația, rezultatul, ipotezele și articolul. aria-live polite pentru rezultate, focus pe prima eroare. Sub fiecare instrument afișează „This estimate uses the information you enter. It does not establish eligibility or replace a review of the court and prison records.”

Înainte de calcul cere confirmarea aplicabilității prin întrebări separate. „Was the person an adult at the time of each offense?”, „Does only the Romanian Criminal Code in force since 1 February 2014 apply?”, „Is there any foreign judgment requiring review, pardon, life sentence, educational measure or safety measure?” Primele două trebuie să fie Yes, ultima No. Pentru termene în luni verifică și „Does the sentence include extra days beyond whole years and months?” Dacă da, nu trunchia. La oprire păstrează răspunsul problematic și afișează „We cannot estimate this safely from the information provided. Please check the documents with a lawyer.” Nicio dată sau cifră reziduală.

### CALC1 | Article 100

„Total sentence in days on the prison record”, „Days actually served, including custody already credited”, „Additional credited days, excluding actual time served”, „Is the sentence longer than 10 years?”, „Was the person at least 60 on the date of the record?” Cere „Are all figures from the same prison record and free of disputed periods, unrecorded interruptions or unresolved warrants?” și „Is an earlier court restriction on reapplying still in force?” Necesare Yes și No. Fără conversie ani × 365. Peste 9.739 zile cere verificarea plafonului de 20 de ani și a vârstei. Folosește liberare. Afișează „Total time threshold”, „Minimum actual time when additional credits are used”, „Shortfall for each threshold”, „Additional actual days needed at the current credit balance”. Rotunjire prudentă în sus. Dacă ramase=0, „Both numerical thresholds are met on these figures. The court must still assess the other conditions.” Nicio dată garantată.

### CALC2 | Articles 165 to 168 and 186

„Criminal fine paid in full” (amenda), „Prison sentence served” (inchisoare), „Suspended prison sentence under supervision” (suspendare). Cere numai data adecvată „Date of full payment”, „Date the sentence was completed or legally deemed served”, „End of supervision”. Pentru liberare condiționată cere confirmarea datei de considerare ca executată. Verifică separat „More than one conviction?”, „Fine and imprisonment together?”, „Enforcement time-barred?”, „Another offense or unresolved criminal proceedings?”, „Revocation or annulment?”, „Is the starting date uncertain?” Orice Yes sau Not sure oprește calculul. Nu asimila amânarea aplicării pedepsei suspendării. Folosește reabilitare. Afișează „Type of rehabilitation”, „Waiting period”, „Estimated last day of the waiting period”. Automatic → „A judicial application is generally unnecessary. If the entry remains, check the certificate and the record.” Judicial → „Check the remaining conditions and documents before applying.” Link intern la #prepare-online doar în a doua situație, fără precompletare sau transfer.

### CALC4 | Articles 38 to 40 and 186

Cere alegerea „The offenses have been confirmed as concurrent under Romanian law” sau „I only want to simulate the formula”. 2 până la 100 de rânduri „Individual prison term”, „Add a sentence”, „Remove”. Oprește dacă sunt amenzi, recidivă, pluralitate intermediară, pedepse deja contopite, revocări, legi diferite, zile suplimentare, rezultat peste maxim. Folosește contopire. „Longest individual term”, „Sum of remaining terms”, „One-third addition”, „Combined term before deductions”. Separă ani, luni și zile cu plural corect. „Time left to serve must be calculated separately.” Nu deduce arestul.

### CALC8 | Articles 161 to 164 and 186

„Criminal fine” sau „Prison term to be enforced”, „Date the judgment became final”. Cere separat „Does the conviction involve genocide, crimes against humanity, war crimes, murder, aggravated murder or an intentional offense resulting in death?” și confirmarea supunerii la prescripție. Pentru orice incertitudine oprește și arată articolul 161. Pune fiecare situație separat în checklist Yes/No/Not sure sub „Has any of the following occurred?” - „Enforcement started or a partial payment was made”, „Fine replaced with community work”, „Another offense”, „Suspension or interruption of the limitation period”, „Postponement of enforcement”, „Evasion after enforcement began”, „Revocation or annulment”, „A warrant or international proceedings”, „Change in the sentence”, „Any other act with an uncertain effect”. Numai toate No permit prescriptie. Altfel rămâne doar tabelul general din text. „Basic limitation period”, „Estimated end date under the stated assumptions”, „This result does not confirm the status of a warrant. Do not rely on it for travel.” Nu afirma că orice mandat întrerupe automat termenul.

## Generator EN pe pagina 02

La GEN montează butonul „Start preparing my draft” și „Free · No account · In your browser”. Afișează „Your answers stay in this form until you close or reset it. Downloaded files remain on your device. Nothing is sent to a court.” Creează versiunea EN a componentei RO actuale cu exportatorii ei DOCX și PDF. Păstrează aplicația izolată. Logica generator.mjs este modul de referință, fără interfață grafică autonomă. Adaptează interfața la structura de intrări de mai jos. Nu importa fragmente din generatorul RO vechi.

- Iframe separat la /tools/judicial-rehabilitation.html, lang=en, title „Judicial rehabilitation application form”, sandbox „allow-scripts allow-downloads”, fără allow-same-origin. noindex prin headers. Încarcă la click. Bundle local complet cu fonturi și exportatori. CSP ca în varianta RO, cu hash recalculat, connect-src 'none', form-action 'none', fără dependențe externe. Fără cookies, localStorage, baze de date, tracking, loguri sau istoric de formular. Păstrează protocolul minimal existent pentru înălțime și închidere. Fără date juridice sau personale în URL, postMessage, analytics ori erori raportate. Resetarea golește starea, la închidere distruge cadrul. Nu cere CNP sau încărcare de documente.
- Etichete comune „Step {n} of 4”, „Back”, „Continue”, „Clear my answers”, „Clear all answers?”, „Cancel”, „Close form”. Folosește ID-uri unice, label/fieldset/legend, focus la schimbarea pasului și mesaje accesibile. Toate textele și erorile locale în engleză. Boolean doar pentru Yes/No, null pentru Not sure. Nu confunda răspunsul negativ cu lipsa răspunsului.
- Pas 1 „Is this the right form?” Întrebare „What sentence was imposed?” Opțiuni „Prison term served, over 2 years” (long), „Prison term served, up to 2 years” (short), „Suspended prison sentence” (suspended), „Criminal fine” (fine), „Not sure” (unknown). Urmează questions[0..5] din modul. Dacă tipul indică reabilitare de drept, explică și oferă „Read about automatic rehabilitation” către secțiunea relevantă prin butonul gazdei, fără export. Oprește cazurile incompatibile.
- Pas 2 „Court and conviction”. Folosește labels din modul, de la court până la proof. Opțiune hand „I will add my name and address by hand after printing”, golire efectivă a câmpurilor ascunse. Exemple pentru hotărâre „Criminal judgment”, pentru definitivare „No appeal filed, or appeal decision number and date”. Moduri „Served in full”, „Conditional release”, „Other”, „Not sure”. Pentru Conditional release cere deemed „Have you confirmed when the sentence was legally deemed served, rather than the day you left prison?” Urmează questions[6..9]. Verifică asocierea cu pragul de 2 ani și ordinea cronologică. La schimbarea tipului curăță valorile incompatibile.
- Pas 3 „History and supporting documents”. Câmp date. Liste homes și jobs, minim un rând fiecare. Pentru fiecare rând start, end, current, details, pentru jobs și unemployed. „From”, „To”, „Up to the application date”, „Place of residence”, „Employer and address”, „Not employed”, „Add a residence”, „Add a work period”, „Remove”. La current folosește data cererii. Cere istoricul de la executare până la cerere inclusiv în străinătate. Verifică perioadele înainte de a permite exportul. Apoi labels de la basis până la attachments. Nu completa automat declarația despre alte infracțiuni, sume sau renunțarea la despăgubiri.
- Pas 4 „Review your application”. Afișează note și verificările „Check whether you committed another offense during the waiting period. Verify court costs and civil obligations. If you could not pay or compensation was waived, keep the evidence.” Pentru blocked oprește exporturile inclusiv prin tastatură. Pentru date lipsă cere „Continue with a draft for review” și listează lipsurile. Pentru draft afișează „DRAFT FOR REVIEW” în preview și vizibil în ambele exporturi. Butoane „Download draft Word”, „Download draft PDF”, nume draft-for-review-judicial-rehabilitation. Pentru standard „Download Word”, „Download PDF”, nume judicial-rehabilitation-en. Extensii reale. Păstrează în ambele cazuri avertismentul că este un document EN de lucru.
- Singura sursă pentru previzualizare și export este rows din evaluate recalculat la fiecare modificare. Eticheta și valoarea au paragrafe separate, fără punct adăugat automat. Folosește text simplu, escape XML, diacritice Unicode, alineate, paginare reală, o semnătură. Nu introduce concluzia că termenul s-a împlinit. Text final „No lawyer has reviewed this draft. It has not been filed. Check the facts and prepare the Romanian version before signing and filing.” Nu prezenta exemplul ca traducere autorizată.

## Configurare 00 | Sentence enforcement and rehabilitation

- URL: /en/services/criminal-sentence-enforcement
- Title tag: Criminal Sentence Enforcement in Romania | Bogdan Lamatic
- Meta description: Received a Romanian enforcement warrant or probation notice? Find the right procedure, documents and court for a final criminal sentence.

<!-- START EN 00 -->

# Criminal sentence enforcement and rehabilitation in Romania

Have you received a Romanian warrant, a probation notice or a court summons after a conviction? Tell me the title of the document, when you received it and whether the sentence has started.

I’m [Bogdan Lamatic, a criminal defense lawyer in Bucharest](/en). I can compare the court order with the enforcement records and explain which application, if any, fits your case.

## Which document do you have?

### A warrant to serve a prison sentence

Look for the words *mandat de executare a pedepsei închisorii*. Write down the issuing court, judgment number and sentence. If the warrant names the wrong person or the order is unclear, I will check the grounds for [challenging enforcement](/en/services/sentence-enforcement-challenge). If two judgments cover offenses committed before either conviction became final, ask about [combining the sentences](/en/services/combined-sentences).

### A letter from a Romanian prison

A commission report about [conditional release](/en/services/parole) may require action within days. Keep the date the person signed for it. If the immediate concern is a serious illness, tell me where the person is receiving treatment. The procedure for [interrupting a sentence already in progress](/en/services/interruption-of-sentence) differs from [postponing the start of imprisonment](/en/services/postponement-of-sentence).

### A notice from probation

Check the next reporting date and any restrictions on leaving Romania. I can explain the [conditions of a suspended sentence](/en/services/suspended-sentence) or prepare your response if the court is considering [revocation](/en/services/revocation-of-suspended-sentence).

## An old conviction has come up abroad

If you have learned of an outstanding warrant, I will check what happened after the judgment became final. The [enforcement limitation period](/en/services/sentence-enforcement-limitation) can change because of later events. If the sentence has already been served and an entry still appears on a Romanian certificate, start with [criminal record rehabilitation](/en/services/criminal-record-rehabilitation).

For a sentence imposed outside Romania, the first question may instead be [whether Romania has recognized the foreign judgment](/en/services/recognition-foreign-criminal-judgments).

## What should I have ready?

Keep the operative part of the judgment, any appeal decision, proof of service and the latest record from the prison or probation office. If a date is missing, tell me which documents you have. You can call before collecting the rest.

## Frequently asked questions

### Can I call for someone in prison?

Yes. Tell me the prison and the next known hearing date. I will explain what I can discuss with you and what I need to confirm directly with the person concerned.

### Can a final conviction still be challenged?

An error in enforcement and a challenge to the conviction follow different procedures. I need to see the judgment and the specific reason you believe it is wrong before advising on available remedies.

### Can you review documents while I am abroad?

Yes. Start with the country where you are, the issuing authority and any deadline. I will tell you which pages I need and how to provide them.

## Have you received a document you cannot read?

Tell me the Romanian heading and the date of receipt. I can help you identify the next step.

## Legal sources

- [Romanian Criminal Code, Articles 100, 162, 165 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-100)
- [Romanian Code of Criminal Procedure, Articles 585, 587, 598 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-585)

<!-- END EN 00 -->

## Configurare 01 | Parole and conditional release

- URL: /en/services/parole
- Title tag: Parole in Romania | Calculator and Application Form
- Meta description: Check both time thresholds for conditional release, download an application and learn which three-day period applies to the document you received.

<!-- START EN 01 -->

# Parole in Romania. Conditional release calculator and application

A prison report may show enough credited days for parole even though the person still has to serve more time. Check both thresholds below. If the commission has already issued a report, check the date of notification first.

As a [criminal defense lawyer in Romania](/en), I can review the prison calculation and present the application to the court.

## Which three-day period applies?

If the prison commission finds that the conditions have not been met, the prisoner can apply to the district court covering the prison within **3 days of being informed of the report against signature**. Record that date separately from the date printed on the report. Check any earlier court order restricting when an application may be renewed.

If the district court has already ruled, a separate **3-day period from communication of the court decision** applies to a challenge before the competent tribunal. Keep both documents.

## Romanian parole calculator

Use the figures on the prison record. Enter credited custody only once. Additional days credited for qualifying activities belong in a separate field.

{{CALC1}}

## How much of the sentence must be served?

For a fixed term of up to 10 years, the ordinary threshold is two thirds. Above 10 years it is three quarters, subject to the statutory 20-year cap. For someone aged 60 or over, the respective thresholds are one half and two thirds.

When additional days count, the ordinary minimum actually served is one half or two thirds respectively. For a person aged 60 or over it is one third or one half. Life imprisonment has separate rules.

For example, on a sentence of 1,800 days, 800 days served plus 400 extra days reach 1,200. A prisoner under 60 still needs 100 actual days to reach the minimum of 900. A disputed deduction may require a [challenge to enforcement](/en/services/sentence-enforcement-challenge).

## What else does the court examine?

The court considers the open or semi-open regime, civil obligations or proof of inability to meet them, and evidence of rehabilitation and prospects for reintegration. Bring the conduct report, work and program records, payment evidence and a realistic plan for housing and work.

## Sample application for conditional release

[Download Word](/forms/sentence-enforcement/parole.docx) · [Download PDF](/forms/sentence-enforcement/parole.pdf) · [Romanian version](/servicii/liberare-conditionata#model-cerere)

Use this English template to organize the facts. Court documents in Romanian criminal proceedings are drawn up in Romanian. Prepare the Romanian text before filing and check the court, deadline, supporting evidence and signature. This sample is not a certified translation.

## Frequently asked questions

### Does the commission decide who leaves prison?

The court decides. Even a favorable proposal does not guarantee release.

### Can I apply again after refusal?

Read the decision. The court sets a renewal period of up to one year running from the date the refusal becomes final.

### Does the release date start the rehabilitation period?

Usually the remaining term must first expire and the sentence must be deemed served. Check the [rehabilitation calculation](/en/services/criminal-record-rehabilitation) against the release decision and subsequent history.

## Has the commission issued its report?

Tell me the prison, the date of signed notification and whether there was a previous refusal. I can check the [enforcement record](/en/services/criminal-sentence-enforcement) before the next deadline.

## Legal sources

- [Romanian Criminal Code, Articles 100, 106 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-100)
- [Romanian Code of Criminal Procedure, Articles 587, 12 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-587)
- [Law 254/2013, Article 97(11) (in Romanian)](https://legislatie.juridice.ro/act/112b79254ff4#art-97)

## Related services

- [Combining prison sentences](/en/services/combined-sentences)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)
- [Suspended sentences and probation](/en/services/suspended-sentence)
- [Time limits for enforcing a sentence](/en/services/sentence-enforcement-limitation)
- [Revocation of a suspended sentence](/en/services/revocation-of-suspended-sentence)

<!-- END EN 01 -->

## Configurare 02 | Criminal record rehabilitation

- URL: /en/services/criminal-record-rehabilitation
- Title tag: Criminal Record Rehabilitation in Romania | Calculator
- Meta description: Estimate your rehabilitation date, distinguish automatic from judicial rehabilitation and prepare a draft application for a Romanian conviction.

<!-- START EN 02 -->

# Criminal record rehabilitation in Romania. Calculator and application

Does a completed Romanian sentence still appear on your criminal record certificate? Start with the type of sentence and the date it was served. The conviction date alone may give you the wrong answer.

I’m [Bogdan Lamatic, a criminal lawyer in Bucharest](/en). I can check whether rehabilitation takes effect by law, whether you need a court application or whether the record itself needs correcting.

## Romanian rehabilitation calculator

Use the final judgment and proof of completion. For a criminal fine, locate the record of full payment. For a suspended sentence, find the end of supervision.

{{CALC2}}

## When does rehabilitation take effect automatically?

For a criminal fine, imprisonment of up to 2 years or a sentence suspended under supervision, the usual period is 3 years without another offense during that interval. For [a suspended sentence](/en/services/suspended-sentence), it runs from the end of supervision. For [conditional release](/en/services/parole), check when the sentence was legally deemed served.

If an entry remains, obtain a recent certificate and compare it with the judgment and proof of completion. Incorrect data may require a correction request to the police authority. A judicial rehabilitation application is a different procedure.

## When do you need a court decision?

For a single fixed prison term served under the current rules, the usual waiting periods are:

- More than 2 years and up to 5 years - 4 years.
- More than 5 years and up to 10 years - 5 years.
- More than 10 years - 7 years.

Life sentences and special situations need individual review. With successive convictions, the most severe sentence and the date the last sentence was served matter. If enforcement may have [become time-barred](/en/services/sentence-enforcement-limitation), the starting date and any evasion of enforcement need separate examination.

The court checks for further offenses and examines court costs and civil obligations. If payment was impossible or the civil party waived compensation, provide the relevant evidence. A premature application can be rejected and submitted again once the period has elapsed.

## Sample application for judicial rehabilitation

[Download Word](/forms/sentence-enforcement/criminal-record-rehabilitation.docx) · [Download PDF](/forms/sentence-enforcement/criminal-record-rehabilitation.pdf) · [Romanian version](/servicii/reabilitare-cazier-judiciar#model-cerere)

Use this English template to organize the facts. Court documents in Romanian criminal proceedings are drawn up in Romanian. Prepare the Romanian text before filing and check the court, deadline, supporting evidence and signature. This sample is not a certified translation.

## Prepare your application online

Gather the judgment, proof of completion, places of residence, employers and their addresses, periods without work, and proof of payment. Include periods spent outside Romania.

{{GEN}}

The draft is in English. It is not filed with the court. You will need to review the facts and prepare the Romanian text separately.

## Where do I apply?

The court that heard the case at first instance or the corresponding court for your domicile may have jurisdiction. If you live abroad, identify the original court and check jurisdiction before filing. The court named on an appeal decision may be different.

## Frequently asked questions

### Will this clear a UK or US background check?

This procedure concerns a Romanian conviction. Foreign disclosure, visa and employment questions depend on the rules and wording used by the authority asking.

### Do I need the certificate or the judgment?

The certificate shows the entry. The judgment and enforcement records establish the sentence, dates and obligations. Bring both if available.

### Can I apply if I changed jobs several times?

Yes. List each employer, address and period in order. Account for gaps, including unemployment or work abroad.

## Is an old conviction delaying a job application?

Tell me what appears on the certificate and when the sentence ended. I can review the [Romanian enforcement documents](/en/services/criminal-sentence-enforcement) and explain which procedure applies.

## Legal sources

- [Romanian Criminal Code, Articles 165, 166, 167, 168, 169, 186 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-165)
- [Romanian Code of Criminal Procedure, Articles 528, 529, 530, 532, 12 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-528)
- [Criminal records legislation, Law 290/2004 (in Romanian)](https://legislatie.juridice.ro/act/c4dab9a2a50f#art-32)

## Related services

- [Challenging enforcement](/en/services/sentence-enforcement-challenge)
- [Combining prison sentences](/en/services/combined-sentences)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)
- [Revocation of a suspended sentence](/en/services/revocation-of-suspended-sentence)

<!-- END EN 02 -->

## Configurare 03 | Challenging enforcement

- URL: /en/services/sentence-enforcement-challenge
- Title tag: Challenge to Sentence Enforcement in Romania | Lawyer
- Meta description: Check an enforcement warrant, identify missing custody credits or an unclear order and download a sample challenge under Article 598.

<!-- START EN 03 -->

# How to challenge enforcement of a criminal sentence in Romania

Does the warrant show a different term from the final judgment? Is a period of detention missing from the calculation? Put the two documents side by side and mark the exact discrepancy.

As a [criminal defense lawyer in Bucharest](/en), I can identify the ground for a *contestație la executare* and the court that should hear it.

## What can you challenge under Article 598?

- An order is being enforced before it has become final.
- Enforcement is directed against someone other than the person named in the decision.
- The order is unclear or there is an obstacle to enforcement.
- Amnesty, [a limitation period](/en/services/sentence-enforcement-limitation), a pardon or another legal ground may extinguish or reduce the sentence.

If you already have a first-instance enforcement ruling, check the date of service immediately. Under Article 597(7), the usual period for challenging that ruling is 3 days from communication. This is separate from filing the initial application.

If the issue is whether a witness told the truth at trial, I will first check the judgment and any [criminal appeal](/en/services/criminal-appeal). An enforcement challenge does not ordinarily reopen the evidence on guilt.

## Which court should receive the challenge?

If an order needs clarification, identify the court that issued the disputed provision. Where the wording comes from the appellate decision, check that decision first. Other grounds may fall to the enforcement court or the corresponding court for the place of detention. Include any recent prison transfer.

## How to document missing time

List each period with start and end dates, the authority and case number. For detention abroad, explain the connection to the Romanian warrant. If the record contains several judgments, I will check whether [the sentences need to be combined](/en/services/combined-sentences) before addressing the deduction.

## Sample enforcement challenge

[Download Word](/forms/sentence-enforcement/sentence-enforcement-challenge.docx) · [Download PDF](/forms/sentence-enforcement/sentence-enforcement-challenge.pdf) · [Romanian version](/servicii/contestatie-executare-penala#model-cerere)

Use this English template to organize the facts. Court documents in Romanian criminal proceedings are drawn up in Romanian. Prepare the Romanian text before filing and check the court, deadline, supporting evidence and signature. This sample is not a certified translation.

## Frequently asked questions

### Does filing stop enforcement?

Do not assume it does. Check whether a separate order has been made before changing any arrangements.

### Can I use this form to challenge a debt collector?

A civil enforcement dispute follows different rules. Identify who issued the document and which obligation it concerns.

### Can a missing period affect parole?

Yes. A correction can affect the figures used in the [parole calculation](/en/services/parole). Keep the original and updated records.

## Which line in the warrant looks wrong?

Tell me the court, the sentence in the judgment and the figure used for [enforcement](/en/services/criminal-sentence-enforcement).

## Legal sources

- [Romanian Criminal Code, Articles 162 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-162)
- [Romanian Code of Criminal Procedure, Articles 597, 598, 599, 12 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-597)

## Related services

- [Criminal record rehabilitation](/en/services/criminal-record-rehabilitation)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)
- [Suspended sentences and probation](/en/services/suspended-sentence)
- [Revocation of a suspended sentence](/en/services/revocation-of-suspended-sentence)

<!-- END EN 03 -->

## Configurare 04 | Combining prison sentences

- URL: /en/services/combined-sentences
- Title tag: Combined Sentences in Romania | Prison Sentence Calculator
- Meta description: Compare offense dates with final judgments. Calculate a combined Romanian prison term and download a sample application for concurrent offenses.

<!-- START EN 04 -->

# Combining prison sentences in Romania

Two prison terms in separate judgments do not tell you how much time will be served. First compare the dates of the offenses with the date the first conviction became final.

I’m a [criminal defense lawyer in Romania](/en). I can reconstruct the chronology, separate earlier combined terms and identify time already served.

## When can the court combine sentences?

A common example is two offenses committed before either conviction became final. The judgments may have been delivered years apart. If the second offense occurred after a final conviction, I need to check the earlier term, whether it had been served or deemed served, and the rules on repeat offending or intermediate plurality.

Where one conviction involved supervision, the court may also have to examine [annulment or revocation of the suspension](/en/services/revocation-of-suspended-sentence).

## Combined prison sentence calculator

Enter the individual prison terms for qualifying offenses. If a judgment already combines several terms, find the individual sentences before using this tool.

{{CALC4}}

## How the one-third rule works

For qualifying prison terms of 3 years, 2 years and 1 year, start with 3 years. The other terms total 3 years. One third adds 1 year, giving a combined term of 4 years before deductions.

Two separate terms, one of 2 years and one of 11 months, give 2 years, 3 months and 20 days. The calculation uses one third of the separate 11-month sentence.

## What should accompany the application?

Provide each judgment, its finality date, all warrants and records of detention or time served. Identify overlapping periods. The court may need to obtain records from other courts or prisons. A dispute about an existing warrant may instead call for [an enforcement challenge](/en/services/sentence-enforcement-challenge).

## Sample application to combine sentences

[Download Word](/forms/sentence-enforcement/combined-sentences.docx) · [Download PDF](/forms/sentence-enforcement/combined-sentences.pdf) · [Romanian version](/servicii/contopirea-pedepselor#model-cerere)

Use this English template to organize the facts. Court documents in Romanian criminal proceedings are drawn up in Romanian. Prepare the Romanian text before filing and check the court, deadline, supporting evidence and signature. This sample is not a certified translation.

## Frequently asked questions

### Can the court combine sentences after both decisions are final?

Yes, where the statutory conditions are met. Article 585 provides a procedure for modifying a sentence during enforcement in the cases it covers.

### Should I enter a fine as months?

No. Mixed penalties require a separate calculation.

### Does the result show a release date?

It gives the combined term before deductions. Use the updated prison record for [conditional release](/en/services/parole).

## Do you have two warrants?

Give me the offense dates and the date each conviction became final. I will check which [sentence enforcement procedure](/en/services/criminal-sentence-enforcement) fits.

## Legal sources

- [Romanian Criminal Code, Articles 38, 39, 40, 186 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-38)
- [Romanian Code of Criminal Procedure, Articles 585, 12 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-585)

## Related services

- [Criminal record rehabilitation](/en/services/criminal-record-rehabilitation)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)
- [Suspended sentences and probation](/en/services/suspended-sentence)
- [Time limits for enforcing a sentence](/en/services/sentence-enforcement-limitation)

<!-- END EN 04 -->

## Configurare 05 | Postponement of a prison sentence

- URL: /en/services/postponement-of-sentence
- Title tag: Postponing a Prison Sentence in Romania | Application
- Meta description: Find out which medical and family circumstances can justify postponement before imprisonment starts and what evidence to provide.

<!-- START EN 05 -->

# Postponing the start of a prison sentence in Romania

Has a Romanian court issued a warrant while you are seriously ill, pregnant or caring for a child under one year old? Tell me whether imprisonment has already begun. The answer determines which application to consider.

As a [criminal lawyer in Bucharest](/en), I can review the warrant, identify the available ground and prepare an application to the enforcement court.

## Which medical circumstances qualify?

A diagnosis alone does not establish that imprisonment must be postponed. A forensic medical assessment must address whether the illness makes immediate enforcement impossible, whether the prison health service can treat it and whether treatment in the Ministry of Health system is possible under permanent guard.

The court also assesses danger to public order. Avoiding the assessment or deliberately causing the condition in the circumstances specified by Article 589(2) can exclude this ground.

## Pregnancy or a child under one year old

Provide confirmation of pregnancy or the child’s birth certificate. Identify the convicted person and explain the relationship to the child. The court can postpone enforcement until the reason ceases. For a medical postponement the court sets a defined period.

## What to do before reporting

Keep the warrant, hospital records, treatment schedule and contact details of the treating unit. The convicted person or the prosecutor may apply. A medical application goes to the judge responsible for enforcement at the enforcement court. If imprisonment starts, tell me immediately so I can check the procedure for [interrupting a sentence](/en/services/interruption-of-sentence).

## Sample request for postponement

[Download Word](/forms/sentence-enforcement/postponement-of-sentence.docx) · [Download PDF](/forms/sentence-enforcement/postponement-of-sentence.pdf) · [Romanian version](/servicii/amanarea-executarii-pedepsei#model-cerere)

Use this English template to organize the facts. Court documents in Romanian criminal proceedings are drawn up in Romanian. Prepare the Romanian text before filing and check the court, deadline, supporting evidence and signature. This sample is not a certified translation.

## Frequently asked questions

### Can I wait at home after filing?

Filing alone does not authorize you to disregard the warrant. Check the actual court order.

### Can work or financial hardship justify postponement?

Those circumstances alone are not among the grounds in Article 589.

### Is this a suspended sentence?

No. [Suspension under supervision](/en/services/suspended-sentence) is a sentencing decision. Postponement concerns when enforcement starts.

## When is enforcement due to start?

Tell me when you received the warrant and which supporting document is available. I will check the [enforcement procedure](/en/services/criminal-sentence-enforcement) and the court to contact.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 589, 590, 591, 12 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-589)

## Related services

- [Parole and conditional release](/en/services/parole)
- [Criminal record rehabilitation](/en/services/criminal-record-rehabilitation)
- [Challenging enforcement](/en/services/sentence-enforcement-challenge)
- [Combining prison sentences](/en/services/combined-sentences)
- [Time limits for enforcing a sentence](/en/services/sentence-enforcement-limitation)
- [Revocation of a suspended sentence](/en/services/revocation-of-suspended-sentence)

<!-- END EN 05 -->

## Configurare 06 | Interruption of a prison sentence

- URL: /en/services/interruption-of-sentence
- Title tag: Interruption of a Prison Sentence in Romania | Application
- Meta description: A relative is already in prison in Romania. Check the grounds for a temporary interruption, the competent court and the medical evidence needed.

<!-- START EN 06 -->

# Temporary interruption of a prison sentence in Romania

If a relative is already in a Romanian prison and their health has deteriorated, ask which unit is treating them and when they were last examined. In a medical emergency, alert prison staff immediately.

I’m [Bogdan Lamatic, a criminal defense lawyer in Bucharest](/en). I can speak with the person in custody, identify the medical records needed and present the request to the court.

## What must the medical evidence show?

A specialist letter helps explain the treatment required. A forensic medical assessment must address whether the illness prevents continued imprisonment and whether treatment is possible in the prison system or in a Ministry of Health facility under permanent guard. The court also considers public safety.

The statutory grounds for [postponement before imprisonment](/en/services/postponement-of-sentence) apply correspondingly, including pregnancy or having a child under one year old. Tell me which ground applies so that the application asks for the right evidence.

## Which court deals with the request?

Identify the prison where the sentence is being served when the request is made. The competent court is the court for that location corresponding in level to the enforcement court. If there has been a transfer, include the dates and names of both institutions.

## What happens during an interruption?

Time spent on interruption does not count towards the prison term. A request to extend an existing interruption goes to the court that granted it. Read the decision for the duration, reporting requirements, restrictions and arrangements for returning to custody. If your records show different dates, ask about [challenging enforcement](/en/services/sentence-enforcement-challenge). Keep proof of treatment and notify the relevant authority of changes as required. Check the revised sentence record before estimating [parole eligibility](/en/services/parole).

## Sample application for interruption

[Download Word](/forms/sentence-enforcement/interruption-of-sentence.docx) · [Download PDF](/forms/sentence-enforcement/interruption-of-sentence.pdf) · [Romanian version](/servicii/intreruperea-executarii-pedepsei#model-cerere)

Use this English template to organize the facts. Court documents in Romanian criminal proceedings are drawn up in Romanian. Prepare the Romanian text before filing and check the court, deadline, supporting evidence and signature. This sample is not a certified translation.

## Frequently asked questions

### Can I file for my relative?

You can help collect documents. The sentenced person or prosecutor may apply, and the prison administration may also apply on medical grounds. I will confirm who can act in the particular case.

### Is a hospital transfer the same as an interruption?

No. Treatment under guard can take place while the sentence continues.

### What if an earlier interruption has ended?

Provide the previous decision, dates and evidence of what has changed. A new request does not extend an expired order.

## Is a family member receiving treatment in prison?

Tell me where the person is held and what treatment has been recommended. I can check the medical evidence alongside the [enforcement file](/en/services/criminal-sentence-enforcement).

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 589, 592, 593, 594, 595, 12 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-589)

## Related services

- [Criminal record rehabilitation](/en/services/criminal-record-rehabilitation)
- [Combining prison sentences](/en/services/combined-sentences)
- [Suspended sentences and probation](/en/services/suspended-sentence)
- [Time limits for enforcing a sentence](/en/services/sentence-enforcement-limitation)
- [Revocation of a suspended sentence](/en/services/revocation-of-suspended-sentence)

<!-- END EN 06 -->

## Configurare 07 | Suspended sentences and probation

- URL: /en/services/suspended-sentence
- Title tag: Suspended Sentences and Probation in Romania | Lawyer
- Meta description: Understand supervision, travel abroad, compensation deadlines and what to do if you miss a probation appointment in Romania.

<!-- START EN 07 -->

# Suspended sentences and probation in Romania

A Romanian judgment may allow you to remain in the community while serving a period of supervision. Look for *suspendarea executării pedepsei sub supraveghere* and the list of obligations in the final order.

As a [criminal defense lawyer in Romania](/en), I can go through that list with you in English and explain what to do before a trip, change of address or missed appointment.

## How long does supervision last?

The supervision period runs from the date the judgment becomes final. It lasts 2 to 4 years and cannot be shorter than the prison term imposed. A two-year prison sentence can therefore carry three years of supervision.

A prison term of up to 3 years meets only one of the conditions for suspension. Prior convictions, statutory exclusions, consent to community work and the court’s assessment also matter. If the judgment is still open to [appeal](/en/services/criminal-appeal), check the deadline immediately.

## Your probation checklist

- Attend scheduled meetings and receive visits from the probation officer.
- Give advance notice of a change of residence or a trip lasting more than 5 days. Report a change of employment.
- Provide documents showing how you support yourself.
- Follow the community work schedule and any court-ordered programs or treatment.
- Meet civil obligations in full no later than 3 months before supervision ends. Keep receipts.

## Can I leave Romania?

Check whether the judgment requires prior court permission to leave Romania. If it does, notifying probation alone is insufficient even for a short trip. If work requires a move abroad, ask for a review before making arrangements.

## Frequently asked questions

### What if I miss a meeting?

Contact your officer promptly, explain the reason and keep proof. If you have a [revocation hearing](/en/services/revocation-of-suspended-sentence), bring the notice and correspondence.

### Can obligations change?

The court can modify or end certain obligations in the circumstances covered by Article 95. Continue complying until the relevant decision takes effect.

### Will the conviction disappear when supervision ends?

The end of supervision and [automatic rehabilitation](/en/services/criminal-record-rehabilitation) are separate milestones. Check the applicable waiting period.

## Are you planning to travel?

Tell me when you intend to leave, for how long and what your order says. I can check the restrictions in your [enforcement documents](/en/services/criminal-sentence-enforcement).

## Legal sources

- [Romanian Criminal Code, Articles 91, 92, 93, 95, 96, 98 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-91)
- [Romanian Code of Criminal Procedure, Articles 583 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-583)

## Related services

- [Parole and conditional release](/en/services/parole)
- [Challenging enforcement](/en/services/sentence-enforcement-challenge)
- [Combining prison sentences](/en/services/combined-sentences)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)
- [Time limits for enforcing a sentence](/en/services/sentence-enforcement-limitation)

<!-- END EN 07 -->

## Configurare 08 | Time limits for enforcing a sentence

- URL: /en/services/sentence-enforcement-limitation
- Title tag: Romanian Sentence Enforcement Time Limits | Calculator
- Meta description: Estimate the basic limitation period for enforcing a Romanian criminal sentence. Check which events could change it before relying on a date.

<!-- START EN 08 -->

# Time limits for enforcing a criminal sentence in Romania

An old Romanian conviction has surfaced during a border check or a background inquiry. Before relying on the year of conviction, find out whether enforcement started, stopped or was pursued abroad.

I’m [Bogdan Lamatic, a criminal lawyer in Bucharest](/en). I can examine the judgment, enforcement file and international correspondence to see whether a limitation argument is available.

## Sentence enforcement limitation calculator

This estimates the basic period after conviction. It cannot confirm whether a warrant is active. Do not make travel decisions based on this estimate.

{{CALC8}}

## Which time limit applies?

For an adult individual and a principal sentence subject to limitation, the ordinary periods are:

- Criminal fine - 3 years.
- Imprisonment of up to 15 years - 5 years plus the term to be enforced, capped at 15 years.
- Imprisonment exceeding 15 years or life imprisonment - 20 years.

A 4-year term gives a basic period of 9 years. A term of exactly 15 years stays within the cap. Some offenses, including murder and aggravated murder, are subject to rules excluding limitation. Check the applicable law over time. Ancillary consequences and safety measures need separate review.

## Which events change the calculation?

The ordinary starting point is the final judgment. After [revocation of a suspension](/en/services/revocation-of-suspended-sentence), check when the revocation decision became final. Starting enforcement or committing another offense interrupts the period. If someone evades enforcement after it has begun, a fresh period runs from evasion. Replacing a criminal fine with unpaid community work also interrupts the period.

A suspension of the limitation clock preserves time already elapsed. Obtain the documents showing when the cause began and ended. For a [European Arrest Warrant](/en/services/european-arrest-warrant) or [extradition request](/en/services/extradition), check where, when and how it was transmitted.

## Sample challenge based on limitation

[Download Word](/forms/sentence-enforcement/sentence-enforcement-limitation.docx) · [Download PDF](/forms/sentence-enforcement/sentence-enforcement-limitation.pdf) · [Romanian version](/servicii/prescriptia-executarii-pedepsei#model-cerere)

Use this English template to organize the facts. Court documents in Romanian criminal proceedings are drawn up in Romanian. Prepare the Romanian text before filing and check the court, deadline, supporting evidence and signature. This sample is not a certified translation.

## Frequently asked questions

### Can the court confirm that enforcement is time-barred?

The issue can be raised through a [challenge to enforcement](/en/services/sentence-enforcement-challenge). Include the chronology and identify the records the court should obtain.

### Is this the deadline for prosecuting an offense?

No. This calculation concerns enforcement of a final sentence. The rules governing prosecution address a different stage.

### Will my record be cleared automatically on this date?

Do not assume that. [Rehabilitation](/en/services/criminal-record-rehabilitation) has separate rules, including special considerations where enforcement became time-barred.

## Do you have a warrant number but no judgment?

Tell me the issuing authority and where you learned of the warrant. I can identify which [enforcement records](/en/services/criminal-sentence-enforcement) to request.

## Legal sources

- [Romanian Criminal Code, Articles 161, 162, 163, 164, 186 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-161)
- [Romanian Code of Criminal Procedure, Articles 598, 12 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-598)

## Related services

- [Parole and conditional release](/en/services/parole)
- [Combining prison sentences](/en/services/combined-sentences)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)
- [Suspended sentences and probation](/en/services/suspended-sentence)

<!-- END EN 08 -->

## Configurare 09 | Revocation of a suspended sentence

- URL: /en/services/revocation-of-suspended-sentence
- Title tag: Revocation of a Suspended Sentence in Romania | Lawyer
- Meta description: Received a court summons about probation, unpaid compensation or a new offense? Check the dates, evidence and possible consequences in Romania.

<!-- START EN 09 -->

# Revocation of a suspended sentence in Romania

If your summons says *revocarea suspendării*, check the hearing date and the reason given. The documents needed for a missed meeting differ from the evidence needed to explain unpaid compensation or a new criminal case.

As a [criminal defense lawyer in Bucharest](/en), I can review the probation referral and prepare your response for the hearing.

## What triggered the hearing?

### Missing appointments or breaching an obligation

For breaches under Article 96(1), the court examines bad faith. If you were in hospital, bring admission and discharge dates, messages to the probation officer and any request to rearrange the meeting. Compare them with your [supervision obligations](/en/services/suspended-sentence).

### Unpaid civil obligations

Payment is due no later than 3 months before supervision ends. At expiry, if civil obligations remain unmet, the court revokes suspension unless you prove that you had no possibility of meeting them. Show your income, health, assets, payments and efforts to obtain funds throughout supervision. Partial payment alone does not settle the issue.

### A further offense

Check when it was committed and discovered, whether it was negligent and what sentence was imposed. For an intentional offense committed during supervision and discovered before it ends, a prison sentence can trigger mandatory revocation even if imposed later. For negligent offending, the court may maintain or revoke suspension.

## Revocation or annulment?

If the other offense predates the final suspended sentence, annulment may be the relevant issue. Check discovery during supervision and any later prison sentence. The chronology also affects [how the sentences are combined](/en/services/combined-sentences). Do not simply add the two terms.

## Frequently asked questions

### Can a probation officer order imprisonment?

The court decides. Ask to see the referral so you can address the specific allegations.

### Does opening another investigation automatically revoke suspension?

An investigation alone does not establish the conditions for revocation based on a further conviction. Continue complying with the order.

### What if the court has already ruled?

Keep the decision and proof of communication. I will check the available challenge and the effect on [sentence enforcement](/en/services/criminal-sentence-enforcement), including any [limitation issue](/en/services/sentence-enforcement-limitation).

## When is the hearing?

Tell me the date, which court sent the notice and whether it mentions a missed obligation, money owed or another case.

## Legal sources

- [Romanian Criminal Code, Articles 93, 96, 97 (in Romanian)](https://legislatie.juridice.ro/act/a22fa8e1cbc2#art-93)
- [Romanian Code of Criminal Procedure, Articles 583 (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-583)

## Related services

- [Parole and conditional release](/en/services/parole)
- [Criminal record rehabilitation](/en/services/criminal-record-rehabilitation)
- [Challenging enforcement](/en/services/sentence-enforcement-challenge)
- [Postponement of a prison sentence](/en/services/postponement-of-sentence)
- [Interruption of a prison sentence](/en/services/interruption-of-sentence)

<!-- END EN 09 -->

## Verificări înainte de publicare și după deploy

1. Rulează node test.mjs în același director cu cele două module, apoi testele integrate ale proiectului, typecheck, verificarea dublurilor și build complet. Nu folosi textele tehnice drept copy. Confirmă că nu au rămas marcaje CALC, FORM sau GEN vizibile. Verifică restaurarea focusului după închiderea generatorului.
2. Pe domeniul principal verifică prin GET și în Chromium toate cele 10 pagini la 390 și 1440 px, apoi axe-core. Verifică 200 direct, canonical, head inițial și după navigare, un singur main, un H1, trei FAQ, surse și CTA. Confirmă 42 linkuri în text + 48 conexe = 90 de perechi orientate distincte între pagini. Exclude meniuri, breadcrumbs și footer. Confirmă cele 10 inserții din 8 pagini EN vechi și 10 linkuri spre /en. Testează toate cele 20 de comutări de limbă, meniul mobil inclusiv la zoom, footerul fără dubluri, caseta și ordinea ItemList.
3. Verifică JSON-LD în Schema.org Validator și breadcrumbs în Google Rich Results Test dacă ai acces. Nu echivala rezultatele cu indexarea efectivă. Verifică robots, cele două hărți HTML, XML și eventualele cache-uri. Nu trimite formulare, apeluri sau mesaje reale.
4. Descarcă prin click și tap toate cele 14 resurse pe ambele dimensiuni. Pentru fiecare compară octeții cu fișierul furnizat, antetul, numele și conținutul descărcării. Deschide DOCX și PDF, verifică fonturi, bife, anexe, paginare și lipsa tăierilor. Retestează cele 14 originale RO. Nu marca un click ca salvare confirmată.
5. În interfață, 1.800/800/400 trebuie să dea 100 zile sub 60 ani și 0 la cel puțin 60. La 4.800/2.700/900 sub 60 așteaptă 500. Pentru reabilitare verifică 24/25/60/61/120/121 luni cu 3/4/4/5/5/7 ani. Pentru contopire verifică 36+24+12 luni = 48 și 24+11 = 27 luni și 20 zile. La prescripție 4/10/15 ani și 15 ani plus o lună dau 9/15/15/20 ani. Verifică amendă, 29 februarie fără zi corespondentă, conversie UTC, date incerte și resetare. Nicio diferență neexplicată față de RO.
6. Cu date fictive, pedeapsă de 3 ani, executare integrală 14.03.2025, cerere 01.01.2026, 12 sau 13.03.2029 → doar DRAFT FOR REVIEW cu reper 13.03.2029. La 14.03.2029, cu toate datele valide, permite document standard fără verdict de admitere. Încearcă perioade inversate, peste data cererii, câmpuri lipsă, costuri neplătite și declarații cu/fără punct. Verifică texte lungi și diacritice în preview, Word și PDF. Repetă exportul offline după inițializare. Confirmă în Network și storage că datele nu ies din iframe. Verifică ștergerea la închidere și la schimbarea limbii.
7. Raportează distinct verificări locale și de producție. Dă URL-urile finale, rezultatele pe fiecare grup și problemele rămase. Nu pretinde că ai efectuat teste la care nu ai avut acces.

## Anexă tehnică internă

### calc.mjs

```js
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const stop=(motiv)=>({manual:true,motiv});
const review=()=>stop("These records need individual review. No reliable estimate is available.");
function data(iso,luni){
 if(typeof iso!=="string"||!/^\d{4}-\d\d-\d\d$/.test(iso))return review();
 const d=new Date(iso+"T00:00:00Z");
 if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==iso||iso<"2014-02-01"||iso>"2100-12-31")return review();
 const zi=d.getUTCDate();
 d.setUTCMonth(d.getUTCMonth()+luni);
 if(d.getUTCDate()!==zi)return stop("The corresponding calendar date does not exist. Check the date individually.");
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
 return r.manual?r:{...r,ani,procedura:ani===3?"automatic":"judicial"};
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

### generator.mjs

```js
// Feed from isolated EN component only. No persistence or data transfer.
import {reabilitare} from './calc.mjs';
export const questions=[
'Are you applying for yourself?',
'Does the application concern a single conviction?',
'Was the sentence served without enforcement becoming time-barred?',
'Are there other convictions, another offense or pending criminal proceedings?',
'Was this a foreign conviction?',
'Do any special circumstances apply, including a juvenile offense, a life term, a pardon, revocation, annulment or a fine alongside imprisonment?',
'Does the conviction fall entirely under the Romanian Criminal Code in force since 1 February 2014?',
'Does the decision include an educational or safety measure?',
'Does the prison term include additional days beyond the years and months?',
'Do you have a document confirming the completion date?'];
export const labels={
court:'Court to which you are applying',name:'Full name',address:'Home address',kind:'Type of judgment',number:'Judgment number',judgment:'Date of judgment',trial:'Trial court',file:'Case number',how:'How the judgment became final',final:'Date it became final',offense:'Offense',law:'Legal classification',years:'Years',months:'Months (0 to 11)',mode:'How the principal sentence was served',start:'Date the sentence was completed or legally deemed served',proof:'Evidence of completion',date:'Application date',basis:'Legal basis and waiting period',math:'Your calculation and starting date',other:'Declaration concerning other offenses and proceedings',costs:'Court costs and evidence of payment',civil:'Civil obligations, payments, inability to pay or waiver and supporting evidence',info:'Further information (optional)',evidence:'Evidence requested',attachments:'Attachments'};
const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
const fmt=x=>date(x)?x.split('-').reverse().join('/'):x;
const neat=x=>String(x??'').trim();
const missing='[To be completed]';
export function evaluate(s){
 const errors=[],gaps=[],rows=[];
 const block=m=>({status:'blocked',errors:[m],rows:[]});
 if(['fine','suspended','short'].includes(s.type))return block('Automatic rehabilitation may apply. Check the waiting period and conditions before using a court application.');
 if(s.type!=='long'||![true,true,true,false,false,false].every((v,i)=>s.answers?.[i]===v))return block('This form cannot determine the appropriate procedure for these circumstances. Ask for an individual review.');
 for(const [k,l] of Object.entries(labels)){
  if(k==='info'||(s.hand&&['name','address'].includes(k)))continue;
  if(!neat(s[k]))gaps.push(l);
 }
 const months=Number(s.years)*12+Number(s.months);
 if(['years','months'].some(k=>neat(s[k])&&!/^\d+$/.test(neat(s[k])))||Number(s.months)>11||Number(s.years)>30)return block('Enter whole years and months within range.');
 const validTerm=!!(neat(s.years)&&neat(s.months));
 if(validTerm&&(months<=24||months>360))return block('The term must be over 2 years and no more than 30 years for this form.');
 const dates=['judgment','final','start','date'].map(k=>s[k]).filter(Boolean);
 if(dates.some((v,i)=>!date(v)||(i&&v<dates[i-1])))return block('Check the order of the judgment, finality, completion and application dates.');
 const periods={};
 for(const [key,title] of [['homes','Places of residence'],['jobs','Employment history']]){
  const list=s[key]||[];periods[title]=[];
  if(!list.length)gaps.push(title);
  let prev;
  for(const [i,r] of list.entries()){
   const end=r.current?s.date:r.end,a=r.start,details=r.unemployed&&key==='jobs'?'Not employed':neat(r.details);
   if(!a||!end||!details)gaps.push(title+' '+(i+1));
   if((a&&!date(a))||(end&&!date(end))||(a&&end&&end<a)||(s.date&&(a>s.date||end>s.date)))errors.push(title+' '+(i+1)+'. Check the interval against the application date.');
   if((i===0&&s.start&&a>s.start)||(prev&&a&&Date.parse(a)-Date.parse(prev)>86400000)||(i===list.length-1&&s.date&&end<s.date))gaps.push(title+' has an uncovered period');
   if(prev&&end&&end<prev)errors.push(title+'. List the periods in date order.');
   prev=end;
   periods[title].push([fmt(a)||missing,fmt(end)||missing,details||missing].join(' / '));
  }
 }
 if(errors.length)return {status:'blocked',errors,rows:[]};
 const standard=[true,false,false,true].every((v,i)=>s.answers[i+6]===v)&&['Served in full','Conditional release'].includes(s.mode)&&(s.mode!=='Conditional release'||s.deemed===true);
 const r=reabilitare({tip:'inchisoare',luni:months,start:s.start,simplu:standard&&validTerm});
 const ref=r.reper;
 const note=!ref||!s.date?'The waiting period cannot be checked automatically for this case.':s.date<ref?'The waiting period appears incomplete on the application date. Estimated completion is '+fmt(ref)+'. Check before filing.':s.date===ref?'Your application date is the estimated last day of the waiting period, '+fmt(ref)+'. Confirm the date before filing.':'Estimated completion of the waiting period is '+fmt(ref)+'. The court must also consider the other conditions.';
 const project=!!(gaps.length||!ref||!s.date||s.date<=ref);
 if(project)rows.push(['DRAFT FOR REVIEW',note],...(gaps.length?[['Missing or incomplete information',gaps.join('\n')]]:[]));
 rows.push(['Application for judicial rehabilitation','English working draft only. Prepare the Romanian text before filing.']);
 const line=k=>rows.push([labels[k],(s.hand&&['name','address'].includes(k))?'____________________':(['judgment','final','start','date'].includes(k)?fmt(s[k]):neat(s[k]))||missing]);
 ['court','name','address'].forEach(line);
 rows.push(['Request','I request judicial rehabilitation for the conviction identified below under Articles 166 to 168 of the Romanian Criminal Code and Articles 529 and 530 of the Code of Criminal Procedure.']);
 ['kind','number','judgment','trial','file','how','final','offense','law','years','months','mode','start','proof'].forEach(line);
 rows.push(['Assessment','I ask the court to determine whether the conditions for rehabilitation have been met.']);
 ['basis','math'].forEach(line);
 for(const [label,lines] of Object.entries(periods))rows.push([label,lines.join('\n')||missing]);
 ['other','costs','civil','info','evidence','attachments','date'].filter(k=>k!=='info'||neat(s.info)).forEach(line);
 rows.push(['Signature','____________________']);
 return {status:project?'draft':'standard',note,rows,gaps,errors,ref};
}
```

### test.mjs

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
import {evaluate,labels} from './generator.mjs';
const a={...Object.fromEntries(Object.keys(labels).map(k=>[k,'Test.'])),answers:[true,true,true,false,false,false,true,false,false,true],type:'long',mode:'Served in full',years:3,months:0,judgment:'2022-01-01',final:'2022-02-01',start:'2025-03-14',date:'2026-01-01',homes:[{start:'2025-03-14',current:true,details:'Test'}],jobs:[{start:'2025-03-14',current:true,unemployed:true}]};
for(const [date,status] of [['','draft'],['2026-01-01','draft'],['2029-03-12','draft'],['2029-03-13','draft'],['2029-03-14','standard']]){
 let z=evaluate({...a,date});assert.equal(z.status,status);assert.equal(z.ref,'2029-03-13');assert(!JSON.stringify(z.rows).includes('Test..'));
}
for(const end of ['2025-01-01','2026-01-02'])assert.equal(evaluate({...a,homes:[{start:a.start,end}]}).status,'blocked');
for(const type of ['short','suspended','fine','unknown'])assert.equal(evaluate({...a,type}).status,'blocked');
assert.equal(evaluate({...a,date:'2029-04-01',mode:'Conditional release'}).status,'draft');
assert.equal(evaluate({...a,date:'2029-04-01',jobs:[]}).status,'draft');
console.log('PASS');
```


# Lovable | Criminal law consultations and legal assistance | EN

Implementează integral și publică cele zece pagini EN pe https://avocatpenalbucuresti.ro prin fluxul Netlify folosit la Property crimes. Toate trebuie să fie publice, LIVE și indexabile, fără draft sau preview. „DRAFT FOR REVIEW” este o mențiune în documentele englezești, nu o setare de publicare. Nu schimba DNS sau mecanismul de deploy. Dacă deploy-ul este automat ori nu ai acces la acesta, separă starea buildului de rezultatele verificărilor ulterioare pe domeniul principal.

## 1. Ce se publică

Arhiva conține acest fișier, trei fișiere HTML în tools, opt documente în assets și SHA256.txt. Verifică inventarul înainte să începi. Folosește exact fișierele din pachet. Păstrează integral textele în engleză, ordinea, diacriticele românești, H2, H3, listele și tabelul. Transformă Markdown în componentele native și HTML semantic. Afișează numai conținutul dintre START EN și END EN, textele pentru componente și frazele indicate. Înlocuiește marcajele {{...}}. Nu publica etichetele de configurare, instrucțiunile, manifestul sau arhiva.

- Reutilizează template-ul /en/services/criminal-appeal și ordinea elementelor interactive din pagina RO pereche. Un main, un H1. Primele două paragrafe sunt introducerea din hero. Urmează „Call now - +40 745 506 443” către tel:+40745506443 și „I handle your case personally”. Apoi blocul existent Lawyer Bogdan Lamatic cu fotografie, link /en/about și „Member of the Bucharest Bar since 2007”. Păstrează stilurile, butonul mobil și comportamentul comun. Fără statistici noi.
- Păstrează listele și linkurile din text. FAQ în acordeon accesibil cu toate cele trei răspunsuri prerandate. Ultimul H2 dinainte de Legal sources este CTA-ul personalizat. După paragraful său inserează o dată „The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.” Apoi „Call now - +40 745 506 443”, „Message me on WhatsApp” către https://wa.me/40745506443 și „Contact” către /en/contact. Nu precompleta mesaje cu informații din instrumente.
- Sub surse adaugă „This page provides general information about Romanian law. The applicable procedure and deadlines depend on your documents.” Apoi lista Related services din text, o singură dată. Pe pilon toate serviciile apar contextual.

- Reutilizează componentele de profil, poziționarea hărții și stilul de pe paginile existente. Dacă template-ul are deja un CTA identic, păstrează o singură instanță. Nu introduce recenzii sau statistici. Păstrează antetul semitransparent și selectorul de limbă cu starea activă bej.
- Pe paginile 02 și 03, după profil, folosește un singur salt „Start the checklist” către #checklist. Pe 06 folosește „Prepare a request” către #prepare-request și „Download forms” către #forms. Pe 08 pune „View request forms” către #forms. Atribuie ID-urile H2 relevante, cu scroll-margin-top și focus la activare. Nu deschide și nu completa automat formularul. Nu urmări răspunsurile.

## 2. Casetă, meniu, footer

Adaugă în /en/services, sub Criminal defense and representation, imediat după Sentence enforcement and rehabilitation, caseta EN corespondentă celei RO. Copiază structura vizuală și funcțională Property crimes. H3 linkat o singură dată la pilon, paragraf și nouă bullets linkate în ordinea de mai jos. Folosește grila și breakpoint-urile existente.

### [Criminal law consultations and legal assistance](/en/services/criminal-law-consultation)

Received a Romanian summons or need a second opinion? Choose the help you need for an interview, a document or a decision about your case.

- [Second opinion on a criminal case](/en/services/second-opinion-criminal-case)
- [Legal advice for witnesses](/en/services/witness-lawyer)
- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Case file access and review](/en/services/criminal-case-file-access)
- [Drafting a criminal complaint](/en/services/criminal-complaint)
- [Evidence requests and written submissions](/en/services/evidence-requests-and-submissions)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

În meniul Services EN pe desktop și mobil și în lista de practici din footer EN, inserează o dată „Criminal law consultations and legal assistance” cu destinația /en/services/criminal-law-consultation, imediat după Property crimes. Nu adăuga subpaginile în navigarea globală. Verifică să încapă eticheta pe două rânduri când e cazul, cu meniu scrollabil, ultima opțiune accesibilă, Escape, Tab, focus vizibil și închiderea meniului după selecție. Nu dubla footerul mobil.

## 3. Perechi și SEO tehnic

| Nr. | Etichetă EN | URL EN | URL RO |
|---|---|---|---|
| 01 | Criminal law consultations and legal assistance | /en/services/criminal-law-consultation | /servicii/consultanta-juridica-penala |
| 02 | Second opinion on a criminal case | /en/services/second-opinion-criminal-case | /servicii/a-doua-opinie-dosar-penal |
| 03 | Legal advice for witnesses | /en/services/witness-lawyer | /servicii/avocat-martor |
| 04 | Legal assistance for minors | /en/services/juvenile-criminal-lawyer | /servicii/avocat-minori |
| 05 | Changing your criminal lawyer | /en/services/change-criminal-lawyer | /servicii/schimbare-avocat |
| 06 | Case file access and review | /en/services/criminal-case-file-access | /servicii/studiu-dosar-penal |
| 07 | Drafting a criminal complaint | /en/services/criminal-complaint | /servicii/redactare-plangere-penala |
| 08 | Evidence requests and written submissions | /en/services/evidence-requests-and-submissions | /servicii/cereri-memorii-penale |
| 09 | Online criminal law consultation | /en/services/online-criminal-law-consultation | /servicii/consultanta-penala-online |
| 10 | Criminal defense for companies | /en/services/corporate-criminal-defense | /servicii/asistenta-penala-companii |

- Înregistrează cele zece perechi în registrul comun, routeMap, langPairs, prerender, build, head, selector și sitemap. Fără slash final. Păstrează paginile RO intacte în afara asocierilor de limbă. Nu modifica modelele originale sau instrumentele RO. Selectorul trebuie să facă toate cele 20 de comutări direct între perechi.
- Canonical absolut propriu pe fiecare pagină. hreflang ro și en reciproce, inclusiv propria versiune, x-default către corespondentul RO. html lang=en pe EN, lang=ro pe RO. Păstrează OG, Twitter, imaginea reală, fără meta keywords. Nu folosi URL-uri englezești ale instrumentelor ca pagini independente în index.
- Breadcrumbs vizibile identice cu BreadcrumbList. Home (/en), Services (/en/services), Criminal law consultations and legal assistance (01), apoi eticheta copilului. Pe pilon oprește traseul la categorie. Ultimul element este pagina curentă.
- Un singur script JSON-LD în head în sursa inițială și după navigare. Reutilizează WebPage #webpage (inLanguage en, url, name, description, isPartOf, breadcrumb, mainEntity), Service #service (name conform tabelului, description, url, provider), BreadcrumbList #breadcrumb cu poziții consecutive. Păstrează WebSite https://avocatpenalbucuresti.ro/#website, LegalService https://avocatpenalbucuresti.ro/#legalservice și Person https://avocatpenalbucuresti.ro/despre-mine#person, numele și aliasurile existente. Provider este cabinetul. Fără FAQPage, rating, recenzii sau ofertă de reprezentare gratuită. Instrumentele rămân componente ale paginii de serviciu. Curăță graful la navigare SPA.
- Include paginile în /en/services și ItemList, /harta-site în English Pages cu lang=en, /en/sitemap și ambele ItemList corespunzătoare, sitemap.xml cu lastmod real. Dacă baza nu s-a schimbat, /en/services trece de la 96 la 106, /harta-site de la 228 la 238, /en/sitemap de la 115 la 125, XML de la 229 la 239. Recalculează după rutele reale și filtrele fiecărei hărți, fără valori codificate manual. Nu adăuga în XML fișiere, hash-uri sau iframe-uri.

- Leagă Service.mainEntityOfPage de WebPage și WebPage.mainEntity de Service prin @id. Include serviceType și publisher din template. Folosește aceleași valori de limbă ca pe paginile EN existente. Nu adăuga FAQPage, SoftwareApplication, HowTo, review sau un cabinet separat. Nu schimba numele sau aliasurile cabinetului când traduci serviciile. Nu publica o dată fictivă de revizie juridică.
- HTTP 200 direct fără fallback de homepage, title și description din blocul respectiv, robots index,follow, canonical propriu. Listările trebuie să aibă numberOfItems egal cu numărul de elemente vizibile, fără duplicate și cu poziții consecutive în ordinea vizibilă. Nu include harta în propria listă. /servicii rămâne la 106 dacă baza actuală nu se schimbă. Nicio rescriere a paginilor RO, instrumentelor, descărcărilor ori legăturilor existente în afara perechilor, hărților și datelor de limbă aferente.
- Toate ancorele interne trebuie să existe în HTML înainte de JS, cu href real, fără UTM, nofollow, sponsored sau ugc. Păstrează linkurile în paragrafe și folosește Related services numai pentru destinațiile neacoperite deja în acea pagină. Nu repeta același link în listă. Nu crea URL-uri pentru DRAFT, modele sau chestionare.

## 4. Cele 15 linkuri de intrare din pagini EN existente

Inserează paragraful la finalul secțiunii H2 indicate, înaintea CTA-ului ori a următorului H2. În Useful pages păstrează stilul listei. Dacă există deja un link echivalent în aceeași secțiune, păstrează unul singur. Nu traduce aceste fraze în română.

**/en/contact** · H2 „Useful pages”

See which documents to prepare for a [criminal law consultation in Romania](/en/services/criminal-law-consultation).

**/en/services/criminal-appeal** · H2 „Where do you file an appeal?”

If you already have advice and want [a second opinion on an appeal](/en/services/second-opinion-criminal-case), confirm who will file it while the review is underway.

**/en/services/police-prosecutor-questioning** · H2 „What I do for you”

If your notice says “martor”, check [what to expect as a witness](/en/services/witness-lawyer) before the interview.

**/en/services/police-prosecutor-questioning** · H2 „Situations where I intervene most often”

If the summons is for your child, check [who should attend a minor’s interview](/en/services/juvenile-criminal-lawyer).

**/en/services/criminal-court-defense** · H2 „Which document have you received?”

If you plan to [change lawyers before a hearing](/en/services/change-criminal-lawyer), confirm who has the file and who will appear in court.

**/en/services/criminal-investigation** · H2 „What I do for you during the criminal investigation phase”

If you have only seen a summary, you can [request access to the case file and copies of records](/en/services/criminal-case-file-access).

**/en/services/victim-representation-in-criminal-cases** · H2 „Cases I take”

If you have yet to report the incident, I can help you [prepare a criminal complaint in Romanian](/en/services/criminal-complaint).

**/en/services/criminal-trial** · H2 „How do we prepare for the first hearing?”

When we [request evidence for trial](/en/services/evidence-requests-and-submissions), we identify the fact each witness or record could establish.

**/en/services/criminal-defense-foreigners** · H2 „What has happened?”

If you are abroad, we can [review your Romanian notice online](/en/services/online-criminal-law-consultation) before you make travel arrangements.

**/en/services/financial-crime** · H2 „Areas of defense in economic crime”

Where the company and a director both receive notices, check [who can instruct counsel for the company](/en/services/corporate-criminal-defense).

**/en/services/fraud-and-deception** · H2 „What situation are you in right now?”

If you made the payment, keep the original messages and payment confirmation for the lawyer [drafting your criminal complaint](/en/services/criminal-complaint).

**/en/services/preliminary-chamber** · H2 „How long do you have to object?”

If records are missing, [ask to inspect the file](/en/services/criminal-case-file-access) promptly and keep track of the deadline for objections.

**/en/services/home-search** · H2 „What I do for you”

If investigators are at a business address, check [who can represent the company during a search](/en/services/corporate-criminal-defense).

**/en/services/criminal-investigation** · H2 „How I help you | Working method”

If the records appear to contradict each other, we can explain the discrepancy in a [written submission to the prosecutor](/en/services/evidence-requests-and-submissions).

**/en/services/criminal-court-defense** · H2 „What if the decision says “definitivă”?”

If you are unsure which options remain, you may want [an independent review of the decision](/en/services/second-opinion-criminal-case).

## 5. Cele trei instrumente

- 02, {{OPINION}} folosește tools/second-opinion.html, title „Second opinion checklist”.
- 03, {{INTERVIEW}} folosește tools/interview.html, title „Interview preparation checklist”.
- 06, {{ACCESS}} folosește tools/file-access.html, title „Criminal case file access request generator”.

Importă HTML-ul local ca text brut la build, cu integrarea izolată de pe site-ul RO. Nu publica iframe-ul ca pagină de sine stătătoare. Fiecare iframe are srcDoc, title din listă, referrerPolicy="no-referrer", sandbox="allow-forms allow-scripts allow-downloads allow-modals". Păstrează allow-forms necesar evenimentului submit, preventDefault, CSP form-action 'none', connect-src 'none', default-src 'none'. Interzise allow-same-origin, popups, acces la pagina părinte, stocare, solicitări de rețea ori telemetrie din formular. Nu slăbi CSP globală. Redare cu lățime 100%, fără decupare la zoom sau deschiderea rezultatului. Reutilizează listenerul RO de redimensionare. Acceptă exclusiv event.source === iframe.contentWindow, tip „instrument-height” și valoare numerică finită în limitele componentei. Nu adăuga date la mesaj. Curăță listenerul la demontare. Nu recrea iframe-ul la o simplă rerandare. În noscript afișează „Enable JavaScript to use this tool.” Toate descărcările statice rămân accesibile și fără scripturi.

Chestionarele au câte cinci întrebări obligatorii. Păstrează Yes, No și Not sure și textele furnizate. Un rezultat conține introducerea și numai recomandările aplicabile. Este intenționat ca No la termenul apropiat în 02, respectiv la minor și interpret în 03 să nu adauge un mesaj separat. Nu adăuga scoruri, alerte fictive, formular de contact obligatoriu sau un al doilea buton de generare. La editare dispare rezultatul anterior.

Generatorul are interfață în engleză. Implicit English draft for review. Alternativ Romanian request. Verifică fiecare export în limba selectată. Traducerea privește numai textul fix și rolul/etapa. Câmpurile libere se reproduc întocmai. Modul EN trebuie să păstreze DRAFT FOR REVIEW. Cel RO trebuie să genereze textul românesc și data zz.ll.aaaa. Datele lipsă rămân de completat. Nu trimite, nu semna și nu pretinde că utilizatorul a obținut acces la dosar. Butonul PDF deschide dialogul nativ de tipărire. Nu folosi un serviciu PDF extern. Exclude instrumentele și conținutul lor din replay, loguri și analytics. Nu modifica măsurarea din articolele RO.

## 6. Documentele descărcabile

Copiază binar fișierele din assets/ la public/documente/consultanta/en/ cu aceleași nume. Verifică SHA-256. Cele opt ancore sunt în blocurile paginilor 06 și 08. Folosește <a href> cu download, nume accesibil care începe cu eticheta afișată și include tipul cererii. Fără gate, UTM sau deschidere printr-un endpoint de tracking. Folosește Content-Type application/pdf sau application/vnd.openxmlformats-officedocument.wordprocessingml.document, Content-Disposition attachment cu numele real și X-Robots-Tag noindex. Exclude fișierele din fallback SPA. Nu suprascrie variantele RO.

În fiecare model pagina 1 este ghidul EN, pagina 2 este formularul RO. Sunt două pagini de lucru independente. Nu transforma documentele într-o depunere bilingvă automată. Generatorul din 06 oferă separat o singură versiune la fiecare export.

## 7. Control obligatoriu și raportare

1. Rulează typecheck, testele existente, compilarea completă, validarea registrului de rute și a hărților. Compară fiecare H1, paragraf, FAQ, tabel și CTA cu textul furnizat. Detectează automat marcaje rămase în HTML, linkuri rupte și fallback-uri. Verifică în main 90 de perechi orientate distincte între paginile noi, incluzând Related services, 10 linkuri editoriale la /en și toate cele 15 legături din paginile vechi. Nu număra breadcrumbs sau meniuri.
2. Verifică cu Playwright și Chromium la 390 și 1440 px, apoi la 320 px pentru tabel și butoane. Testează meniurile și footerul prin click, Return și atingere, caseta și cele 20 de schimbări de limbă. Verifică navigare directă, SPA, Back, refresh și fără JS. Rulează axe-core inclusiv în conținutul iframe-urilor separat. Verifică lizibilitatea și lipsa scrollului orizontal.
3. Pe fiecare dimensiune principală verifică 243 combinații per chestionar inclusiv numai No, răspunsuri omise, schimbare răspuns, resetare și focus. Pentru generator testează cele 168 combinații inițiale incluzând opțiunea necompletată. Se acceptă numai adult în nume propriu, rol admis, etapă admisă și suspect doar în timpul urmăririi penale. Testează lipsa destinatarului sau numărului, spații, caractere XML și diacritice, toate câmpurile la maxim, schimbarea limbii și ștergerea. Verifică Network și Storage cu date fictive, inclusiv după navigare. Deschide DOCX și verifică previzualizarea de print în EN și RO pe A4, fără tăieri, fără controale și fără semnătura izolată.
4. Pe desktop și mobil descarcă efectiv fiecare dintre cele 8 fișiere. Compară hashurile cu manifestul, verifică MIME și antetele, apoi deschide-le. Confirmă două pagini A4, prima în engleză și a doua în română, inclusiv semnătura în interiorul fiecărei pagini.
5. În producție verifică HTML, canonical și hreflang în ambele sensuri, ItemList și sitemap.xml, un singur graf JSON-LD corect după navigare. Încearcă Schema.org Validator și Google Rich Results Test pentru cele 10 URL-uri. Raportează ce s-a verificat, ce este indisponibil și orice avertisment. Eligibilitatea tehnică nu confirmă indexarea Google.
6. După deploy repetă verificările pe domeniul principal. Separă explicit build local, live și neverificat. Enumeră URL-urile și rezultatele, fără a declara succes doar pentru că răspunsul este 200.

## 8. Copy final pentru publicare


---

### 01. Criminal law consultations and legal assistance

- URL /en/services/criminal-law-consultation
- Title Criminal Law Consultation in Romania | Bogdan Lamatic
- Meta description Received a Romanian summons, order or judgment? Find out what to bring to a consultation in English and how to arrange legal assistance in Bucharest.

START EN 01

# Criminal law consultations and legal assistance in Romania

A letter from Romania has arrived at your old address. The person who opened it says the police want to speak to you. Before booking a flight, find the name of the authority, the date you are expected to attend and the word that describes your role.

I am Bogdan Lamatic, a [criminal defense lawyer in Bucharest](/en). I can review the document with you in English, explain what it asks you to do and identify anything that needs attention before we meet.

## What kind of help do you need?

### Someone has been called for questioning

Look for the words “în calitate de” on the summons. The next few words may tell you whether the authority wants to hear you as a witness, a suspect or someone who suffered harm.

If the notice says “martor”, see how to [prepare for questioning as a witness](/en/services/witness-lawyer). If the person named is under 18, start with the [safeguards for children in criminal proceedings](/en/services/juvenile-criminal-lawyer).

### You have a decision to make in an existing case

If you have only seen a summary of the evidence, we can start by [requesting access to the case file](/en/services/criminal-case-file-access). If you have the records and want another assessment before deciding, you can ask for [a second opinion on your case](/en/services/second-opinion-criminal-case).

If you want someone else to take over, the first question is who will attend the next hearing. Here is how I approach [changing lawyers during proceedings](/en/services/change-criminal-lawyer).

### You want the authorities to investigate something

If you are reporting an incident that caused you harm, I can help you [draft a criminal complaint](/en/services/criminal-complaint). If a file already exists and you want the prosecutor to obtain a recording or consider a document, see the [evidence requests and written submissions](/en/services/evidence-requests-and-submissions) you can make.

### You live abroad or are contacting me for a company

We can arrange an [online consultation in English](/en/services/online-criminal-law-consultation) around the time difference. If the letter is addressed to your employer, check [who may instruct a lawyer for the company](/en/services/corporate-criminal-defense) before sending internal records.

## What should you bring to the first consultation?

- The complete notice or decision, including the last page and any attachments.
- The envelope, delivery record or original email. Note when you personally learned of the document as well.
- A short timeline and the question you need answered first.

If someone is in custody, call with their location and the authority involved as soon as you know them. You can gather the remaining documents later.

## What does the consultation cover?

We start with what the document establishes. A summons may confirm the time of an interview without telling us what evidence the investigator holds. I will tell you which questions I can answer now, what I still need to see and who should take the next step.

If you need me to attend an interview, study several volumes or act in court, we agree on the work, fee and expenses before I take it on.

## Frequently asked questions

### Can I speak to you before I have a case number?

Yes. Give me the authority’s name, the date and how it contacted you. Do not guess the number.

### Can I call for a relative who does not speak Romanian?

Yes. I can explain how to arrange contact. Before discussing the case, I need to establish who the client is and what I may share with you.

### Will calling a lawyer change my appointment?

No. Keep the date on the notice unless the authority confirms a change. Tell me immediately if attending may be difficult.

## What is the next date on your paperwork?

Tell me when you received the document and what you have been asked to do. We can start there even if you are still waiting for a translation.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 10, 89, 90, 93, 94](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Romanian rules governing the legal profession](https://unbr.ro/statutul-profesiei-de-avocat/)

END EN 01


---

### 02. Second opinion on a criminal case

- URL /en/services/second-opinion-criminal-case
- Title Second Opinion on a Romanian Criminal Case | Bogdan Lamatic
- Meta description Considering a plea, a challenge to evidence or an appeal? Use the checklist to prepare for an independent review of a criminal case in Romania.

START EN 02

# A second legal opinion on a criminal case in Romania

Your lawyer recommends accepting an agreement. You understand the proposed sentence, but you are unsure which facts you would be accepting or how the agreement could affect a claim for damages. Those are two separate questions worth checking before you decide.

As a [criminal defense lawyer in Bucharest](/en), I can review a specific recommendation while your current lawyer continues to act for you. We agree on the question, the records I will examine and when you need an answer.

## Which decisions can I review?

### Before you sign an agreement

I compare the proposed wording with your account and the evidence you give me. We identify what conduct you would acknowledge, how it is legally classified and what the proposed outcome would mean. If your document says “acord de recunoaștere a vinovăției”, read about the [Romanian plea agreement procedure](/en/services/plea-agreement).

### When a piece of evidence changes the advice

Suppose an expert report places your phone near a building. The issue may be whether the data identifies the device, its user or a precise location. I look at the material the expert actually examined. If the supporting data is missing, we can discuss a [request for additional evidence](/en/services/evidence-requests-and-submissions).

### When a judgment has arrived

I check what the court decided, what reasons are available and which part you want to contest. Send proof of communication promptly. An independent review does not extend an [appeal deadline](/en/services/criminal-appeal).

## Would a second opinion help you decide?

{{OPINION}}

## Which documents should I send?

Start with the exact proposal, order or judgment and the document that makes you question it. If a translation uses a term such as “admission”, include the Romanian passage. A single translated phrase may omit what was being admitted.

If an opinion depends on documents you have never seen, I will identify which ones matter and whether we should arrange [a review of the criminal case file](/en/services/criminal-case-file-access).

## What will you receive?

I explain which conclusions the available material supports, where I disagree or need more information and what could change the assessment. If you want a written opinion for use in a discussion with another lawyer, agree on the scope and delivery date with me in advance.

## Frequently asked questions

### Will I have to change lawyers?

No. You can limit my work to a consultation. If you later decide to [transfer representation](/en/services/change-criminal-lawyer), we will agree separately on the handover.

### Can you review only one part of a large file?

Yes, if the issue can be assessed in isolation. I will explain any limits that missing material places on the opinion.

### Who files an appeal while the review is underway?

Confirm in writing who is responsible for filing and by when. Asking me for an opinion does not give me instructions to file an appeal.

## What decision are you being asked to make?

For our [first conversation about your case](/en/services/criminal-law-consultation), give me the decision, the date it is due and the document you want checked.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 10, 89, 94, 100, 410, 478-488](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Romanian rules governing the legal profession](https://unbr.ro/statutul-profesiei-de-avocat/)

## Related services

- [Legal advice for witnesses](/en/services/witness-lawyer)
- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Drafting a criminal complaint](/en/services/criminal-complaint)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

END EN 02


---

### 03. Legal advice for witnesses

- URL /en/services/witness-lawyer
- Title Called as a Witness in Romania? Legal Advice in English
- Meta description Read your Romanian witness summons, check when you can have a lawyer with you and prepare for questions that could involve your own conduct.

START EN 03

# Called as a witness in a Romanian criminal case?

The summons says “martor”. You remember approving a payment, but the investigator may also ask why you approved it. Before the interview, it helps to distinguish what you witnessed from questions about your own conduct.

I am a [Bucharest criminal defense lawyer](/en). I can review the summons with you in English, explain the rights that apply to you and accompany you to questioning if we agree on that assistance.

## Can a witness have a lawyer present?

Under Article 118(4) of the Romanian Code of Criminal Procedure, a lawyer who accompanies a witness may attend the interview. I can explain the procedure and identify questions that raise a risk for you. Your account must come from you.

If your notice says “suspect” or “inculpat”, different rules apply. See [questioning by the police or prosecutor](/en/services/police-prosecutor-questioning). For a child, check the [rules for interviewing minors](/en/services/juvenile-criminal-lawyer).

## When can you decline to answer?

### A question could incriminate you

Article 118 protects a witness from having to give facts that would incriminate them. The authority must explain that right before questioning. If a question concerns your own possible involvement, raise the concern before answering and ask to discuss it with your lawyer.

### The case concerns someone close to you

Article 117 gives certain people, including specified family members, the right to decline to testify. Ask whether your relationship qualifies. Working with someone or knowing them socially is not enough on its own.

Neither issue should be treated as permission to ignore a summons.

## Prepare for your interview

{{INTERVIEW}}

## What should you check before signing?

Read the entire statement or have it interpreted. Pay particular attention to names, amounts, dates and words that suggest certainty. If you said you recognized a voice but the statement says you saw the speaker, ask for the difference to be recorded before signing.

If you need an interpreter, tell the authority early which language you understand. You can find [a short request in Romanian](/en/services/criminal-defense-foreigners) on the page for foreign nationals.

## Frequently asked questions

### What if I genuinely cannot remember?

Say what you remember and where your recollection ends. If a date comes from a calendar entry rather than memory, explain that distinction.

### Can my witness statement be used against me if my role changes?

Under Article 118(3), a statement given as a witness cannot be used against you in the same case if you held the status of suspect or defendant before giving the statement or acquired it afterwards. Other evidence needs separate assessment.

### My employer arranged a lawyer. Does that lawyer represent me?

Ask whom the lawyer is instructed to advise. If your personal interests may diverge from the company’s, consider [independent advice for employees and directors](/en/services/corporate-criminal-defense).

## When are you expected to attend?

To arrange [legal assistance before questioning](/en/services/criminal-law-consultation), tell me the authority, interview date and your role on the summons. You do not need to send a detailed account in your first message.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 114-120, 123, 124](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Second opinion on a criminal case](/en/services/second-opinion-criminal-case)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Case file access and review](/en/services/criminal-case-file-access)
- [Drafting a criminal complaint](/en/services/criminal-complaint)
- [Evidence requests and written submissions](/en/services/evidence-requests-and-submissions)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)

END EN 03


---

### 04. Legal assistance for minors

- URL /en/services/juvenile-criminal-lawyer
- Title Criminal Lawyer for Minors in Romania | Bogdan Lamatic
- Meta description Is your child a suspect, witness or injured person in Romania? Check who should attend questioning, what age matters and what to bring.

START EN 04

# Legal assistance for minors in Romanian criminal cases

A police officer has asked you to bring your child to an interview. Before you discuss the incident with your child, ask whether the authority wants to hear them as a witness, an injured person or a suspect. The answer determines which safeguards we need to check.

As a [criminal lawyer in Bucharest](/en), I can explain the procedure to you in English and help your child understand who will be present and what happens during the interview.

## Which age matters for criminal responsibility?

Romanian law looks at the child’s age when the alleged act occurred. Their age on the interview date can also matter for the arrangements made for questioning.

| Age at the time of the act | Rule under Article 113 of the Romanian Criminal Code |
|---|---|
| Under 14 | The child cannot be held criminally responsible. |
| From 14 until the 16th birthday | Criminal responsibility requires proof that the child acted with discernment. |
| From the 16th birthday until age 18 | Criminal responsibility is governed by the rules for minors. |

For acts committed at ages 14 or 15, Article 184 provides for a forensic psychiatric assessment. I examine how the assessment addresses the child’s understanding at the time of the particular act.

## Who should attend questioning?

### A minor suspect or defendant

Legal assistance is mandatory. During the investigation, Article 505 requires the authority to summon the parents or other persons specified by law and the local child protection authority for questioning or confrontation. Special rules apply when parental involvement could harm the child’s interests.

### A child witness

For a witness under 14, Article 124 provides for a psychologist and, as a rule, a parent or another person specified by law. Tell the investigator if a parent is also a witness. This can affect who may attend. See the [rights of witnesses](/en/services/witness-lawyer).

### A child who suffered harm

We check the child’s age, legal capacity, who can represent them and whether there is a conflict with an adult involved. Rules for interviewing an injured child differ from those for a suspect. I can also advise on [seeking compensation in the criminal case](/en/services/victim-representation-in-criminal-cases).

## How can a parent prepare?

Bring the notice, the child’s identification and any relevant guardianship documents. Explain where you are going without rehearsing answers. If the child needs an interpreter or help communicating, tell the authority in advance.

## Frequently asked questions

### Can I answer questions for my child?

The interviewer needs the child’s own account. Raise any difficulty with understanding a question and ask for it to be explained.

### Does a finding of responsibility mean detention?

The usual response is a noncustodial educational measure. A custodial measure requires the conditions set out in Article 114(2) of the Criminal Code.

### I live outside Romania. Can we speak before I travel?

We can arrange an [online consultation](/en/services/online-criminal-law-consultation). We should establish who is currently caring for the child and what the authority expects from you personally.

## What does the notice say about your child?

For the [initial consultation](/en/services/criminal-law-consultation), tell me the child’s age now and at the time of the incident, the role shown on the notice and the appointment date. Keep the child’s name and sensitive details out of the first message.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 90, 93, 111, 124, 184, 505](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Romanian Criminal Code, Articles 113-115](https://legislatie.just.ro/Public/DetaliiDocument/317405)

## Related services

- [Second opinion on a criminal case](/en/services/second-opinion-criminal-case)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Case file access and review](/en/services/criminal-case-file-access)
- [Drafting a criminal complaint](/en/services/criminal-complaint)
- [Evidence requests and written submissions](/en/services/evidence-requests-and-submissions)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

END EN 04


---

### 05. Changing your criminal lawyer

- URL /en/services/change-criminal-lawyer
- Title How to Change Criminal Lawyers in Romania | Bogdan Lamatic
- Meta description Check who will cover the next hearing, how to recover original documents and what happens to fees when you change lawyers in a Romanian criminal case.

START EN 05

# How to change your criminal lawyer in Romania

Your next hearing is on Monday. You want someone else to represent you, but your current lawyer holds the original documents and you are unsure whether a request for evidence has been filed. The immediate task is to establish who is covering Monday and what the court has received.

As a [criminal defense lawyer in Bucharest](/en), I check availability, possible conflicts and outstanding deadlines before I agree to take over. If you have doubts about one recommendation, a [second legal opinion](/en/services/second-opinion-criminal-case) may answer your question without changing the existing arrangement.

## What should happen before the handover?

1. **Identify the next deadline.** Send the most recent notice and proof of delivery. Tell me if anyone has promised to file a document or attend an interview.
2. **Check whether I can act.** I need enough information to check conflicts and estimate how much preparation the next step requires.
3. **Decide on the scope.** We can discuss one hearing, an appeal or the remainder of a particular stage. The agreement should identify the work and fee.
4. **Coordinate the change.** A lawyer taking over a matter must inform the previous lawyer before accepting the engagement under Article 148 of the Romanian professional rules. We also confirm who will notify the authority and provide proof of the new appointment.
5. **Account for documents.** We compare the material handed over with the procedural record and identify gaps.

## Which documents should you request?

Ask for original records you supplied, copies of submissions, proof of filing, decisions and pending correspondence. A folder of draft submissions may look complete even though the final versions were never sent. Where necessary, I can [check what is actually in the case file](/en/services/criminal-case-file-access).

If the case is already before a court, check whether you are in the [preliminary chamber](/en/services/preliminary-chamber) or at trial. Different issues need attention at each stage.

## What happens to the fee you have paid?

Ending the engagement does not cancel payment for work already performed or expenses incurred in your interest. Ask for a breakdown and compare it with your agreement and any advances paid. A dispute about fees should be handled separately from a deadline in the case.

## Frequently asked questions

### Do I need the previous lawyer’s permission?

You can end the engagement unilaterally. Keep a record of the notice and clarify which tasks are still being handled during the change.

### What if I have a court-appointed lawyer?

Under Article 91(4), the court-appointed lawyer’s mandate ends when your chosen lawyer appears. Confirm attendance before assuming someone else will be present.

### Will the court postpone my hearing?

Do not assume it will. We can assess whether to request preparation time, but plan for the existing date until the court decides otherwise.

## Who is covering your next hearing?

When you [contact me about taking over a case](/en/services/criminal-law-consultation), include the hearing date, the authority and the last action you know was completed.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 89-92, 410](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Romanian rules governing the legal profession, Articles 147-149](https://unbr.ro/statutul-profesiei-de-avocat/)

## Related services

- [Legal advice for witnesses](/en/services/witness-lawyer)
- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Drafting a criminal complaint](/en/services/criminal-complaint)
- [Evidence requests and written submissions](/en/services/evidence-requests-and-submissions)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

END EN 05


---

### 06. Case file access and review

- URL /en/services/criminal-case-file-access
- Title Access a Criminal Case File in Romania | Request Forms
- Meta description Check your access rights under Article 94, prepare a request in English or Romanian and download forms for inspection and copies in Word or PDF.

START EN 06

# How to access and review a criminal case file in Romania

You can see your case number on the court portal, but you cannot find the witness statement mentioned in a decision. A public hearing listing and access to the evidence are two different things.

As a [criminal lawyer in Bucharest](/en), I can request access under an agreed mandate, identify records that appear to be missing and explain in English what the documents show. You can also prepare your own access request below.

## Who can inspect a criminal case file?

Article 94 of the Romanian Code of Criminal Procedure covers lawyers acting for parties and the main procedural subjects. Paragraph 8 applies the access rules, as appropriate, to these participants personally.

Check whether the latest notice identifies you as a suspect, defendant, injured person, civil party or party liable for civil damages. Being a [witness](/en/services/witness-lawyer) or a defendant’s relative does not by itself give you access to the whole file.

Inspection includes studying the documents, making notes and obtaining photocopies at your expense. A request to review the records will not automatically produce a full set of copies.

## Where do you send the request?

During a [criminal investigation](/en/services/criminal-investigation), identify the prosecutor’s office conducting or supervising it. The prosecutor arranges the date and duration of access within a reasonable time and may delegate this task to the investigating authority.

The prosecutor may impose a reasoned restriction if access could prejudice the investigation. Once criminal action has been formally initiated, the restriction under Article 94(4) is limited to 10 days. That limit is not a general promise of an appointment within 10 days. A lawyer’s access to their own client’s statements cannot be restricted under this rule.

Once the file reaches court, check the court registry’s procedure. A separate application may be needed for electronic access.

## Prepare a request to inspect the file

Use this form if you are an adult applying for yourself. Copy the full number from a recent document. The court reference may differ from the prosecutor’s number.

{{ACCESS}}

## Download the blank forms

Each file includes an English review page and a separate Romanian template. Fill in the Romanian page before signing. Entries do not transfer between pages.

### Request to inspect a case file

Choose this if you want to examine the records and take notes. Identify any documents you especially need before an interview.

[Download Word](/documente/consultanta/en/file-access.docx) · [Download PDF](/documente/consultanta/en/file-access.pdf)

### Request for copies

Use this if you can identify the documents you need. Include the volume and page numbers if known, and ask about payment and delivery before traveling.

[Download Word](/documente/consultanta/en/file-copies.docx) · [Download PDF](/documente/consultanta/en/file-copies.pdf)

## What can a lawyer check during a review?

I compare the documents relied on in an order with the records in the file. If an expert quotes a spreadsheet, I look for the actual spreadsheet and the instructions given to the expert. If a necessary record is missing, we can consider a [request to obtain evidence](/en/services/evidence-requests-and-submissions).

## Frequently asked questions

### Does the generator submit my request?

No. It creates a document on your device. Check the recipient, complete any blank fields, sign and submit it through a channel accepted by the authority.

### Will I get a translation of the entire file?

Do not assume so. Identify the documents you need to understand now. We can check your translation rights and whether additional translation should be arranged.

### I already have copies. Can you assess one issue?

Yes. A [focused second opinion](/en/services/second-opinion-criminal-case) can cover a particular finding if the supporting material is available.

## Which record are you missing?

For a [consultation about the file](/en/services/criminal-law-consultation), tell me your role, where the case is pending and which statement, report or decision you need.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 77, 79, 81-83, 94, 95, 12](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Drafting a criminal complaint](/en/services/criminal-complaint)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

END EN 06


---

### 07. Drafting a criminal complaint

- URL /en/services/criminal-complaint
- Title File a Criminal Complaint in Romania | Bogdan Lamatic
- Meta description Find out what a Romanian lawyer checks before drafting a criminal complaint, who can sign it and how to preserve evidence when reporting from abroad.

START EN 07

# Filing a criminal complaint in Romania with a lawyer

You paid a supplier in Romania and the goods never arrived. The seller has stopped replying. Before you send the police a folder of screenshots, identify what the seller told you before you paid and what you later discovered was untrue.

As a [criminal lawyer in Bucharest](/en), I can review your evidence, draft the complaint in Romanian and explain it to you in English. We can agree separately on filing and assistance during the investigation.

## What should you preserve first?

Keep the original listing, complete message history, payment confirmation and any delivery information. Note when you discovered the problem. If a recording or online listing may disappear, point it out immediately.

A late delivery alone does not establish fraud. For a [suspected deception](/en/services/fraud-and-deception), I compare the statements that influenced your decision with what can be verified about the seller, goods and payment account.

## Is there a deadline for reporting the incident?

For certain offenses, Romanian law requires a specific complaint from the injured person, called a “plângere prealabilă”. The usual deadline is 3 months from the day the injured person learned of the act. Special rules may affect when time begins, particularly where a child is involved.

Do not wait to identify an unknown offender before checking the deadline. If you have already reported the matter, keep the exact text you submitted and any acknowledgment. We need to check what the authority actually received.

## What goes into the complaint?

I identify the competent authority, the complainant and the capacity in which they act. I set out events in date order, identify the alleged offender and evidence where known, and list the attachments. When records are held by someone else, I explain what should be requested and why.

If you also want compensation, we should discuss [joining the criminal case as a civil party](/en/services/victim-representation-in-criminal-cases). Reporting a loss does not by itself settle how damages will be claimed.

## Can I file from abroad?

A written complaint submitted personally must be signed. An electronic complaint must meet the applicable electronic signature requirements under Article 289(5). A scan attached to an ordinary email may leave a question about formal validity.

If I make the complaint on your behalf as your authorized representative, a special mandate is required and the power of attorney must be attached. We should agree on the paperwork before you arrange any overseas signing.

## Frequently asked questions

### Can I report someone whose real name I do not know?

Yes. Identify the account, phone number, payment details or other information you have. Distinguish confirmed information from assumptions.

### Can you review a complaint I wrote in English?

Yes. I can check the sequence of events, missing details and supporting documents before we agree on the Romanian text.

### What if I find more evidence after filing?

Keep your registration reference. If a file is already open, a [specific request for evidence](/en/services/evidence-requests-and-submissions) may be more useful than repeating the original complaint.

## How much will drafting cost?

At the [initial consultation](/en/services/criminal-law-consultation), tell me the number of transactions, the language of the documents and any urgent deadline. I will quote for the agreed work and explain whether filing, translations or attendance at interviews would involve separate costs.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 20, 81, 289, 295, 296, 12](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Second opinion on a criminal case](/en/services/second-opinion-criminal-case)
- [Legal advice for witnesses](/en/services/witness-lawyer)
- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Case file access and review](/en/services/criminal-case-file-access)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

END EN 07


---

### 08. Evidence requests and written submissions

- URL /en/services/evidence-requests-and-submissions
- Title Evidence Requests in Romania | Forms for Criminal Cases
- Meta description Ask for CCTV footage or a witness interview, or explain a discrepancy to a Romanian prosecutor. Download bilingual Word and PDF templates.

START EN 08

# Evidence requests and written submissions in Romanian criminal cases

A witness places you at a warehouse at 2:15 p.m. A gate log appears to show that you left earlier. You may want the prosecutor to obtain the original footage, understand the discrepancy or do both.

As a [criminal defense lawyer in Bucharest](/en), I can help you identify the fact that matters, who holds the evidence and which request is appropriate at the current stage.

## Which document should you use?

### Request to obtain or hear evidence

Ask for a specific procedural step. Identify the source, the fact it could establish and why that fact matters. If the record could be overwritten, say so at once.

For example, “Please obtain the footage from the camera facing the warehouse exit at [address] on 12 May [year], from 2:00 to 2:30 p.m. local time, to check when the vehicle left the premises.”

Where a clock may be inaccurate, explain why. If a vehicle has several drivers, footage showing the vehicle alone may not establish who drove it. Under Article 100, a decision granting or refusing a request for evidence must give reasons.

[Download Word](/documente/consultanta/en/evidence-request.docx) · [Download PDF](/documente/consultanta/en/evidence-request.pdf)

### Written submission to the prosecutor

Use a written submission, known in Romanian as a “memoriu”, to explain how existing records fit together. Give the date and title of each record, the relevant page if known, and the conclusion you ask the prosecutor to consider.

If the log uses UTC and the witness used Romanian local time, first compare the times on the same basis. Attach a copy showing the time zone. If you have only seen a summary, consider [inspecting the case file](/en/services/criminal-case-file-access) before relying on it.

[Download Word](/documente/consultanta/en/prosecutor-submission.docx) · [Download PDF](/documente/consultanta/en/prosecutor-submission.pdf)

Each download includes a working page in English and a separate Romanian template. Add numbered pages if you need more space. Keep copies of the final document and attachments.

## When is another procedure needed?

If you are reporting harm for the first time, start with [filing a criminal complaint](/en/services/criminal-complaint). If you received a decision closing the case, check the communication date and the formal challenge procedure immediately. A general submission may not protect your deadline.

In the [preliminary chamber](/en/services/preliminary-chamber), the legality of obtaining evidence can be at issue. At [trial](/en/services/criminal-trial), we can address what the evidence proves and what further evidence is needed.

## Frequently asked questions

### Can I request a witness interview without a home address?

Give the identifying information you have, such as the person’s workplace and shift, and explain what they personally observed.

### Can I combine an explanation with a request?

Yes. List each action separately so the authority can identify what you want done and why.

### Is a saved draft proof of filing?

No. Keep the final version, the list of attachments and proof of registration or dispatch.

## What fact do you need to establish?

For a [consultation on your next procedural step](/en/services/criminal-law-consultation), identify the disputed fact, the person holding the record and any risk that it may be lost.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 81, 83, 97, 100, 336-340, 342, 374, 12](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Second opinion on a criminal case](/en/services/second-opinion-criminal-case)
- [Legal advice for witnesses](/en/services/witness-lawyer)
- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

END EN 08


---

### 09. Online criminal law consultation

- URL /en/services/online-criminal-law-consultation
- Title Online Consultation With a Criminal Lawyer in Romania
- Meta description Discuss a Romanian criminal case in English from abroad. Arrange a call, prepare the notice you received and check when you may need to travel.

START EN 09

# Online consultation with a criminal lawyer in Romania

You live abroad and someone at your Romanian address has received a notice for you. You have a photo of the first page and need to know whether to travel.

You can speak to me in English about the Romanian proceedings. As a [criminal lawyer based in Bucharest](/en), I can review the notice, explain which steps may be handled through a lawyer and check whether you are expected in person.

## How do we arrange a consultation from abroad?

1. **Contact me to arrange a time.** Tell me your country or time zone and the date on the notice. We will confirm the appointment in both local times.
2. **Confirm whom I would advise.** I will ask for the information needed to check possible conflicts before you share sensitive details.
3. **Agree on the call and documents.** We will decide whether to use a phone or video call, how to share the relevant papers and the fee for any detailed review.
4. **Identify the next action.** During the call we clarify who will contact the authority, what needs signing and which dates still apply.

## What should you have in front of you?

For a summons, have all pages, the envelope and any delivery record. For a judgment, check whether you have the court’s reasoning or only the operative part. For [a second opinion on a decision](/en/services/second-opinion-criminal-case), write down the specific point you want checked.

Avoid sending the entire case history through a first message. Use a private place for the conversation and tell me in advance if you would like a relative or interpreter to join.

## Can a video call replace an interview in Romania?

A call with your lawyer does not change a summons. If you cannot travel, we can check what evidence explains the difficulty and how to notify the authority. Allow for the original appointment until a change is confirmed.

If you cannot understand the documents or the language of questioning, see [language assistance for foreign nationals](/en/services/criminal-defense-foreigners). An English consultation with me is separate from interpretation during official proceedings.

## Frequently asked questions

### Can I arrange a call for a relative?

Yes. First we need to establish who needs advice and what that person authorizes me to discuss with you.

### Is the full video appointment free?

The free initial contact covers the first phone call and preliminary document review. We agree on the cost of a detailed consultation before it takes place.

### Can you send a written assessment afterwards?

Tell me in advance if you need one. We will agree on the questions, documents, fee and delivery date.

## What time can you speak privately?

Send your time zone and next scheduled appointment. If you are unsure what to book, see [what a criminal law consultation covers](/en/services/criminal-law-consultation).

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 10, 12, 89, 90, 96, 120](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Romanian rules governing the legal profession](https://unbr.ro/statutul-profesiei-de-avocat/)

## Related services

- [Legal advice for witnesses](/en/services/witness-lawyer)
- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Case file access and review](/en/services/criminal-case-file-access)
- [Drafting a criminal complaint](/en/services/criminal-complaint)
- [Evidence requests and written submissions](/en/services/evidence-requests-and-submissions)
- [Criminal defense for companies](/en/services/corporate-criminal-defense)

END EN 09


---

### 10. Criminal defense for companies

- URL /en/services/corporate-criminal-defense
- Title Corporate Criminal Defense in Romania | Bogdan Lamatic
- Meta description A Romanian company has received a document request or faces a search. Check who can instruct counsel and when directors or employees need separate advice.

START EN 10

# Corporate criminal defense in Romania

Your Romanian subsidiary receives a request for records. Its managing director receives a separate summons. Before the group prepares one response for everyone, check the addressee and procedural role on each document.

As a [criminal defense lawyer in Bucharest](/en), I can advise the company on the Romanian proceedings, help identify who is authorized to instruct counsel and assess whether directors or employees need independent representation.

## The company has received a document request

Identify the authority, file reference, period covered, records requested and response date. Make a list of the people responsible for contracts, accounting records, email and document retention. Preserve originals and keep a record of what is handed over.

For a disputed payment, I compare the approval process with what actually happened. Who negotiated the transaction? Who could release the funds? Which records show delivery? See also the [financial crime practice](/en/services/financial-crime) for offense-specific issues.

## Investigators are at the company’s premises

Notify the company’s legal representative and counsel promptly. Do not obstruct the search, delete messages or change files. If investigators remove equipment needed for daily operations, identify each item and check how it is described in the official record.

I can review the scope of the authorization and the inventory during a [search of business premises](/en/services/home-search). Tell me if several companies share the same office or devices.

## When can the company itself face criminal liability?

Article 135 of the Romanian Criminal Code covers offenses committed in carrying out a legal entity’s activities, in its interest or in its name. The law excludes the state and public authorities and provides a specific exception for certain activities of public institutions.

For a business, I examine the transaction, actual responsibilities and controls in use at the time. Liability of the company does not exclude personal liability for an individual who contributed to the same offense.

## Who represents the company if the director is also involved?

The legal representative normally acts for the company. If criminal action has also been formally initiated against that representative for the same or related acts, Article 491 requires the company to appoint a representative for the proceedings. If it fails to do so, the competent judicial authority makes the appointment under the statutory procedure.

There is a separate question about legal advice. If the director attributes a decision to an employee who says they followed instructions, their interests may conflict.

## Frequently asked questions

### Does a document request mean the company is a suspect?

No. The company may hold evidence in an investigation concerning someone else. The wording and legal basis of the request matter.

### Does the company’s lawyer automatically represent an employee?

No. The engagement identifies the client. An employee called to give evidence may need [personal advice as a witness](/en/services/witness-lawyer).

### What if the company has suffered a loss?

We establish who can act for it, preserve the records and assess the loss. I can help [draft the company’s criminal complaint](/en/services/criminal-complaint) and prepare supporting material for a damages claim.

## Who received the notice and when is the response due?

When arranging [an initial consultation](/en/services/criminal-law-consultation), give your position, the entity named on the document and any action already underway. We can then establish who may instruct me and what needs attention first.

## Legal sources

- [Romanian Code of Criminal Procedure, Articles 94, 159, 170, 489, 491, 493](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [Romanian Criminal Code, Article 135](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian rules governing the legal profession](https://unbr.ro/statutul-profesiei-de-avocat/)

## Related services

- [Second opinion on a criminal case](/en/services/second-opinion-criminal-case)
- [Legal assistance for minors](/en/services/juvenile-criminal-lawyer)
- [Changing your criminal lawyer](/en/services/change-criminal-lawyer)
- [Case file access and review](/en/services/criminal-case-file-access)
- [Evidence requests and written submissions](/en/services/evidence-requests-and-submissions)
- [Online criminal law consultation](/en/services/online-criminal-law-consultation)

END EN 10

# Lovable | Criminal trials and appeals | EN

Implementează cele 10 pagini EN și publică-le împreună pe https://avocatpenalbucuresti.ro prin fluxul Netlify folosit pentru International criminal law. Publice, live, indexabile, fără preview sau draft ca stare finală. Dacă mediul tău permite doar salvarea codului, raportează separat commitul și starea deploy-ului. Nu confirma producția doar din build.

Publică exclusiv blocurile START EN / END EN, textele componentei comune și inserțiile EN indicate. Păstrează formulările și ancorele, fără rezumări sau traducere automată. Etichetele, marcajele și instrucțiunile nu apar în pagină. Nu publica analiza SEO. Aceasta este adaptarea pentru cititori anglofoni a procedurilor din România. Nu crea versiuni pe țări sau pagini duplicate pentru variantele defence/defense.

## Componente

1. Reutilizează template-ul serviciilor cu prerandare, un singur main, un singur H1, aceleași lățimi, tipografie, culori și spațieri. Nu crea o aplicație sau un layout separat. Primele două paragrafe după H1 formează introducerea din hero. Imediat sub ele pune butonul existent „Call now - +40 745 506 443” cu href="tel:+40745506443" și mesajul „I handle your case personally”. Afișează fiecare o singură dată în hero.
2. Păstrează blocul EN existent „Lawyer Bogdan Lamatic” după hero, cu fotografia, profilul /en/about și datele reale din componenta comună. Nu introduce cifre statice despre recenzii, experiență sau distincții, rezultate promise, sedii noi ori drept de reprezentare în alte jurisdicții. Nu adăuga afirmații despre limbi în afară de română și engleză.
3. Primul grup de H3 din fiecare pagină folosește blocurile de situații din pagina RO pereche. Secțiunile fără H3 sunt paragrafe sau liste normale. În FAQ folosește acordeonul accesibil al site-ului, trei întrebări și răspunsuri per pagină, prezente în HTML inclusiv când sunt închise. Păstrează linkurile din răspunsuri. Fără cuprins, formular sau CTA suplimentar introdus automat între paragrafe.
4. Sub textul fiecărei secțiuni „Contact - free initial assessment” adaugă o dată textul „The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.” Apoi butoanele „Call now - +40 745 506 443”, „Message me on WhatsApp” (https://wa.me/40745506443) și „Contact me by email” cu adresa existentă din componenta de contact EN. Păstrează bara mobilă existentă. Nu solicita încărcarea actelor. Nu trimite date despre speță prin analytics.
5. După contact afișează „Legal sources” și lista din bloc, apoi „This page provides general information. The applicable procedure and deadlines depend on the documents in your case.” Pe subpagini urmează „Related services”. Pe pilon nu repeta lista celor nouă linkuri. Păstrează headingurile din blocuri, inclusiv unde primul H2 nu are H3. Nu transforma exemplele în rezultate ale cabinetului. Marchează termenii românești cu lang="ro" când formează expresii distincte.

## Caseta și navigarea

În /en/services înlocuiește doar titlul primului grup „Do you urgently need a lawyer?” cu „Criminal defense and representation”. Reproduce grila RO 2 × 2, o coloană pe mobil. Ordinea DOM este Questioning and criminal investigation, Detention, arrest and preventive measures, Criminal trials and appeals, International criminal law. Păstrează intacte celelalte casete și secțiunea Economic crime and complex cases.

H3 nou: Criminal trials and appeals

Paragraf: Have you received an indictment or a court decision in Romania? Find out what you can challenge, which documents to keep and when you need to act.

Bullets în această ordine, apoi linkul de la baza casetei. Nu dubla linkul pe H3.

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Trial at first instance](/en/services/criminal-trial)
- [Criminal appeal](/en/services/criminal-appeal)
- [Plea agreement](/en/services/plea-agreement)
- [Simplified trial procedure](/en/services/simplified-criminal-procedure)
- [Appeal in cassation](/en/services/appeal-in-cassation)
- [Challenge for annulment](/en/services/challenge-for-annulment)
- [Revision of a criminal judgment](/en/services/revision-criminal-judgment)
- [Reopening a trial in absentia](/en/services/trial-in-absentia)

[Explore criminal trials and appeals](/en/services/criminal-court-defense)

În dropdownul Services desktop, meniul mobil și lista de servicii din footer EN, adaugă o singură dată „Criminal trials and appeals” către /en/services/criminal-court-defense, după Preventive measures și înainte de International criminal law. Nu introduce individual cele nouă subpagini în meniu sau footer. Verifică și tab/Enter, Escape, închiderea meniului la navigare și bara fixă mobilă.

## Rute și etichete pentru breadcrumbs, Service.name și hărțile HTML

| ID | Etichetă | RO | EN |
|---|---|---|---|
| 00 | Criminal trials and appeals | /servicii/aparare-instanta-penala | /en/services/criminal-court-defense |
| 01 | Preliminary chamber | /servicii/camera-preliminara | /en/services/preliminary-chamber |
| 02 | Trial at first instance | /servicii/judecata-prima-instanta | /en/services/criminal-trial |
| 03 | Criminal appeal | /servicii/apel-penal | /en/services/criminal-appeal |
| 04 | Plea agreement | /servicii/acord-recunoastere-vinovatie | /en/services/plea-agreement |
| 05 | Simplified trial procedure | /servicii/procedura-simplificata | /en/services/simplified-criminal-procedure |
| 06 | Appeal in cassation | /servicii/recurs-in-casatie | /en/services/appeal-in-cassation |
| 07 | Challenge for annulment | /servicii/contestatie-in-anulare | /en/services/challenge-for-annulment |
| 08 | Revision of a criminal judgment | /servicii/revizuire-penala | /en/services/revision-criminal-judgment |
| 09 | Reopening a trial in absentia | /servicii/redeschiderea-procesului-penal | /en/services/trial-in-absentia |

Înregistrează perechile în registrul serviciilor, routeMap, langPairs, build, prerender, metadate și generatorul sitemap. Păstrează URL-urile plate, fără slash final. Pe RO schimbă doar asocierea limbii, alternate, selectorul și navigarea dependentă de traduceri. Fără meta keywords pe cele 20 de pagini. Pe restul site-ului păstrează politica actuală.

Pe toate cele zece perechi, selectorul RO/EN trebuie să navigheze direct în ambele sensuri. Folosește canonical absolut către URL-ul propriu și hreflang ro, en și x-default reciproc în ambele versiuni, x-default către corespondentul RO conform site-ului. html lang="en" pe EN. Nu modifica textele paginilor RO. Păstrează convenția Open Graph și Twitter a site-ului, cu title, description, URL și imagine adecvate. Nu adăuga automat încă o dată numele avocatului în title.
- Breadcrumbs vizibile și BreadcrumbList identice. Pilonul are Home → Services → Criminal trials and appeals. Subpaginile adaugă la acest traseu eticheta proprie. Home duce la /en, Services la /en/services, categoria la pilon. Ultimul element este pagina curentă.
- Un singur script JSON-LD în head, în sursă și după navigare. Folosește generatorul EN existent. WebPage (#webpage, inLanguage en, url, name, description, isPartOf, breadcrumb, mainEntity), Service (#service, name, url, description, provider), BreadcrumbList (#breadcrumb), WebSite, LegalService și Person. ID-urile comune absolute rămân https://avocatpenalbucuresti.ro/#website, https://avocatpenalbucuresti.ro/#legalservice și https://avocatpenalbucuresti.ro/despre-mine#person. Păstrează name și alternateName ale cabinetului. Service.provider referă cabinetul. Nu adăuga review, aggregateRating, preț zero pentru reprezentare sau entități FAQ duplicate.

- Nu adăuga FAQPage pe aceste servicii. Folosește convenția de pe /en/services/extradition. Fără ID-uri inventate sau date de actualizare fictive. Toate linkurile interne sunt a href, în aceeași filă, accesibile în HTML prerandat, fără nofollow sau parametri. Fără dublarea automată a listei Related services.
- În /en/services sincronizează CollectionPage și ItemList cu cele 76 de destinații în ordinea vizibilă. În /servicii rămân 76. În /sitemap.xml adaugă o singură dată fiecare URL EN, cu perechile alternate actualizate după convenția site-ului. În /harta-site adaugă în secțiunea English Pages, iar în /en/sitemap în lista de servicii. Recalculează contorul vizibil, numberOfItems și pozițiile de la 1 fără goluri după lista reală, excluzând linkurile CTA. Cu inventarul actual rezultă 179 în XML, 178 în harta RO fără ea însăși și 95 în harta EN fără ea însăși. Calculează din rute, fără valori fixe.

## Linkuri din paginile EN existente

Inserează imediat după ultimul paragraf din secțiunea indicată, înainte de următorul H2. Fiecare frază este paragraf nou, o singură dată. În prima pagină folosește cele două fraze în același paragraf. Nu crea o rută EN pentru cazuri reprezentative. Dacă titlul diferă minor, identifică blocul echivalent prin conținut.

### /en/services/criminal-investigation

H2 care începe cu „How I help you”

If the prosecutor proposes a [plea agreement](/en/services/plea-agreement), I review the exact facts and sentence before you sign. If you receive an indictment instead, keep the notice setting your [preliminary chamber deadline](/en/services/preliminary-chamber).

### /en/services/home-search

H2 care începe cu „What happens after the search”

If an indictment relies on what officers seized, I compare the warrant and the search record before [challenging the evidence in the preliminary chamber](/en/services/preliminary-chamber).

### /en/services/police-prosecutor-questioning

H2 care începe cu „Situations where I intervene most often”

If you later receive a summons for a [criminal trial in Romania](/en/services/criminal-trial), bring a copy of your earlier statement and flag any translation you disputed.

### /en/services/victim-representation-in-criminal-cases

H2 care începe cu „How I help”

If the court awards less than you claimed, I check the ruling and your right to [appeal the civil part of the judgment](/en/services/criminal-appeal).

### /en/services/drunk-driving

H2 care începe cu „What I review immediately in a drunk driving case”

Before you request a [simplified trial](/en/services/simplified-criminal-procedure), check whether you agree with the driving time and the sequence of blood samples described in the indictment.

### /en/services/european-arrest-warrant

H2 care începe cu „Which country issued the warrant?”

If Romania seeks your surrender to serve a sentence imposed in your absence, keep the papers needed to assess [reopening the Romanian trial](/en/services/trial-in-absentia).

### /en/services/extradition

H2 care începe cu „Where is the person being sought?”

If you were extradited to Romania after a conviction in your absence, the date you received the judgment after your return can affect the [deadline to request a retrial](/en/services/trial-in-absentia).

### /en/services/pre-trial-detention

H2 care începe cu „Appeal deadlines”

If the court has also ruled on the charge, check the separate deadline for a [criminal appeal against the judgment](/en/services/criminal-appeal).

### /en/services/criminal-defense-foreigners

H2 care începe cu „Which documents should I ask to have translated?”

If you have a Romanian court document but cannot identify the procedure, use this [guide to criminal trials and appeals](/en/services/criminal-court-defense) to find the next step.

## Configurare 00 | Criminal trials and appeals

- URL: /en/services/criminal-court-defense
- Title tag: Criminal Trials and Appeals in Romania | Bogdan Lamatic
- Meta description: Received a Romanian indictment or judgment? Identify the next hearing, the deadline and the documents a criminal lawyer in Bucharest will need.

<!-- START EN 00 -->

# Criminal trials and appeals in Romania

Have you received a Romanian court document while living abroad? Look for the court name, the case number and the date you received it. Keep the envelope or the original email, even if you are still waiting for a translation.

I am [Bogdan Lamatic, a criminal lawyer in Bucharest](/en). I can review the document with you in English, identify what the court expects and prepare your defense in Romania.

## Which document have you received?

### An indictment or a summons

A *rechizitoriu* sets out the prosecutor’s charges. If it comes with a notice mentioning *camera preliminară*, the judge has set a period for [preliminary chamber objections](/en/services/preliminary-chamber). A hearing date printed elsewhere in the papers may be later than that deadline.

If the case has reached [trial at first instance](/en/services/criminal-trial), I check which witnesses the court plans to hear, what evidence we should request and whether you need to attend in person.

### A proposal to admit the facts

During the investigation, you may be offered a [plea agreement](/en/services/plea-agreement) that specifies a proposed outcome. Once an indictment reaches court, a [simplified trial](/en/services/simplified-criminal-procedure) involves a different decision. You admit the facts set out in the indictment and the judge decides the sentence if you are convicted.

### A first judgment

Look at the last paragraph for the words *cu drept de apel*. If the judgment allows a [criminal appeal](/en/services/criminal-appeal), the usual time limit for the parties is 10 days from the relevant service date. Tell me immediately if you received only a short record of the decision.

If the decision is already final, check the [rules on sentence enforcement](/en/services/criminal-sentence-enforcement) before choosing a remedy.

If you plan to [change lawyers before a hearing](/en/services/change-criminal-lawyer), confirm who has the file and who will appear in court.

## What if the decision says “definitivă”?

A final decision sharply limits the issues a court can examine. The reason you want to challenge it determines which documents I need.

- If the court applied a penalty outside the legal limits, I check whether an [appeal in cassation](/en/services/appeal-in-cassation) is available.
- If the appeal went ahead without lawful summons, I examine the grounds for a [challenge for annulment](/en/services/challenge-for-annulment).
- If you discovered a fact the court did not know, I assess whether it supports [revision of the judgment](/en/services/revision-criminal-judgment).
- If you learned about the conviction through an arrest abroad, I check the conditions for [reopening a trial held in your absence](/en/services/trial-in-absentia).

If you are unsure which options remain, you may want [an independent review of the decision](/en/services/second-opinion-criminal-case).

## Frequently asked questions

### Can my family contact you from abroad?

Yes. A relative can tell me where you are held and which authority contacted them. Before discussing the case file, I establish whom I represent and what I may disclose.

### What if I cannot read the summons?

Tell me which language you understand. I can explain the document in English and help you request an interpreter. See also [criminal defense for foreign nationals](/en/services/criminal-defense-foreigners).

### Can you take over after another lawyer handled the investigation?

Yes, subject to availability and a conflict check. I first review pending deadlines and the requests already filed so we can identify what remains open.

## Contact - free initial assessment

Tell me the heading on the first page, the date you received it and the next hearing date, if listed.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 342 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-342)
- [Article 374 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-374)
- [Article 410 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-410)
- [Article 478 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-478)

<!-- END EN 00 -->

## Configurare 01 | Preliminary chamber

- URL: /en/services/preliminary-chamber
- Title tag: Preliminary Chamber in Romania | Criminal Defense Lawyer
- Meta description: Received a rechizitoriu? See how to challenge unlawful evidence, check the deadline for written objections and prepare for the preliminary chamber.

<!-- START EN 01 -->

# Preliminary chamber proceedings in Romania

The letter accompanying your indictment may ask for *cereri și excepții*. This is your opportunity to raise specific legal objections before the trial. Keep the letter together with the indictment.

As a [criminal defense lawyer in Bucharest](/en), I review the prosecution file, identify the act you can challenge and explain what a successful objection could change.

## What does the preliminary chamber judge check?

### The charge described in the indictment

I compare the facts attributed to you with the prosecutor’s decision to send you to trial. If several people are accused of the same transaction, I check whether the indictment identifies your alleged role clearly enough for the court to determine what it must try.

### How the authorities obtained evidence

For a [home search](/en/services/home-search), I compare the address, scope and timing in the warrant with the search record. For data copied from a device, I check the authority for the examination and how the material entered the file.

A witness who gave two different accounts raises a separate question. The reliability of the accounts will usually be examined at the [trial on the merits](/en/services/criminal-trial).

## How long do you have to object?

Under Article 344, the judge sets a period of at least 20 days from service for written requests and objections. Check the actual period in your notice. If you have only a translation or an incomplete copy, tell me when each document arrived.

I identify the rule breached, the record that proves it and the remedy we can request. Where the law requires proof of prejudice, I explain how the irregularity affected your defense.

If records are missing, [ask to inspect the file](/en/services/criminal-case-file-access) promptly and keep track of the deadline for objections.

## What can happen next?

The judge may order the trial to begin or, in specific circumstances, return the case to the prosecutor. Excluding one item of evidence does not automatically end the case.

For orders covered by Article 347, the time limit for a challenge is three days from communication. This is separate from the [appeal against a trial judgment](/en/services/criminal-appeal). Keep the order and the proof of service together.

## Frequently asked questions

### Will the judge decide whether I committed the offense?

No. This stage concerns jurisdiction, the legality of the referral and how the investigation and evidence were handled.

### Can I wait until the first trial hearing?

You risk losing the opportunity to raise certain objections. I check the notice as soon as you receive it and explain the remaining [steps in the criminal proceedings](/en/services/criminal-court-defense).

### What if I am considering admitting the facts?

We can review the legality of the evidence before discussing a [simplified trial](/en/services/simplified-criminal-procedure). These decisions arise at different stages.

## Contact - free initial assessment

Tell me when the indictment arrived, how many days the notice gives you and whether you have access to the prosecution file.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 342 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-342)
- [Article 344 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-344)
- [Article 346 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-346)
- [Article 347 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-347)

## Related services

- [Plea agreement](/en/services/plea-agreement)
- [Appeal in cassation](/en/services/appeal-in-cassation)
- [Challenge for annulment](/en/services/challenge-for-annulment)
- [Revision of a criminal judgment](/en/services/revision-criminal-judgment)
- [Reopening a trial in absentia](/en/services/trial-in-absentia)

<!-- END EN 01 -->

## Configurare 02 | Trial at first instance

- URL: /en/services/criminal-trial
- Title tag: Criminal Trial Lawyer in Bucharest | Bogdan Lamatic
- Meta description: Preparing for a criminal trial in Romania? Find out what happens at the first hearing, how to request evidence and when to ask for an interpreter.

<!-- START EN 02 -->

# Criminal trial lawyer in Bucharest

Your summons may list several defendants, witnesses and a claim for damages. The entry beside your name tells us whether the court expects you to answer a charge, give evidence or pursue a claim.

I am [Bogdan Lamatic, a criminal defense lawyer in Romania](/en). I prepare you for the first hearing, request evidence and represent you throughout the trial.

## How do we prepare for the first hearing?

### Identify the facts you dispute

We read the indictment alongside your statements. Suppose you accept that money reached an account in your name but dispute that you controlled it. I would check who had access, when the transfers were authorized and which bank records might establish that.

If the papers still refer to the [preliminary chamber](/en/services/preliminary-chamber), I first check whether the judge has decided the objections about the investigation.

### Decide which evidence to request

For each witness, I identify what they saw or heard personally. For technical evidence, I review the expert’s instructions, the data used and any gaps that call for clarification. We discuss whether you wish to give a statement and how to exercise your right to remain silent.

If a [suspended sentence](/en/services/suspended-sentence) is a realistic option, we can discuss the supervision obligations and the documents the court may need.

When we [request evidence for trial](/en/services/evidence-requests-and-submissions), we identify the fact each witness or record could establish.

## What happens when the court reads the charge?

The judge explains the accusation and your rights. Before the court starts examining evidence, you may have to decide whether to request a [simplified procedure based on admitting the facts](/en/services/simplified-criminal-procedure). A disagreement about your role can be crucial even if you accept several parts of the account.

During an ordinary trial, I question witnesses, address new evidence and respond if the court considers a different legal classification. In closing submissions I deal separately with guilt, any sentence and the civil claim.

## What if you are claiming damages?

If you suffered a loss, tell me whether you have already made a civil claim. The ordinary deadline for joining as a civil party is before the judicial examination of evidence begins. I can review [your claim as an injured party](/en/services/victim-representation-in-criminal-cases) and the supporting records.

## Frequently asked questions

### Can I attend from another country?

I check the summons and whether the court requires your presence. Do not book travel on the assumption that a video link or attendance by counsel alone has been approved.

### Can I correct a translation during the hearing?

Raise the problem immediately. I can ask for clarification and for your objection to be recorded.

### What should I keep after judgment?

Keep the decision and proof of delivery. They help me assess a [criminal appeal](/en/services/criminal-appeal) and explain the remaining [options after trial](/en/services/criminal-court-defense).

## Contact - free initial assessment

Tell me the court, your role in the case and the date of the first hearing. Mention any travel or language difficulty now.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 12 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-12)
- [Article 20 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-20)
- [Article 374 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-374)
- [Article 375 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-375)
- [Article 386 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-386)

## Related services

- [Plea agreement](/en/services/plea-agreement)
- [Appeal in cassation](/en/services/appeal-in-cassation)
- [Challenge for annulment](/en/services/challenge-for-annulment)
- [Revision of a criminal judgment](/en/services/revision-criminal-judgment)
- [Reopening a trial in absentia](/en/services/trial-in-absentia)

<!-- END EN 02 -->

## Configurare 03 | Criminal appeal

- URL: /en/services/criminal-appeal
- Title tag: Criminal Appeal Lawyer in Romania | Bogdan Lamatic
- Meta description: Appealing a Romanian criminal judgment? Check the usual 10-day time limit, where to file and how to challenge findings, sentence or damages.

<!-- START EN 03 -->

# Criminal appeal lawyer in Romania

Have you received a Romanian judgment and want to challenge the conviction, sentence or damages? Keep the original message or envelope. The date on the judgment and the date it was served may differ.

As a [criminal lawyer in Bucharest](/en), I check the filing deadline first. I then compare the court’s reasons with the evidence and explain what I would ask the appeal court to change.

## When does the 10-day appeal period start?

For the prosecutor, injured person and parties, Article 410 generally allows 10 days unless a special rule applies. The starting event depends on what the court must communicate.

- In cases covered by Article 406(/en/services/preliminary-chamber), the period runs from service of the judgment.
- In the other cases, it runs from service of a copy of the *minută*, the formal record of the outcome.

A short document can therefore matter before you receive detailed reasons. If you found the case on the court portal, I check the official service record. If the time appears to have expired, I examine whether a justified impediment could support reinstatement under Article 411. This requires the appeal to be filed within 10 days after the impediment ends, and the appeal court must accept the reason for the delay.

## Where do you file an appeal?

The notice goes to the court that delivered the judgment under challenge. I confirm filing and keep proof. We then develop the grounds using the material from the [first-instance trial](/en/services/criminal-trial).

For example, if the judgment relies on one witness placing you at a meeting, I compare the exact testimony with travel records and explain why a new hearing or additional evidence could change the finding.

If the final order is unclear or the wrong person is named in enforcement records, ask about a [challenge to enforcement](/en/services/sentence-enforcement-challenge).

If you already have advice and want [a second opinion on an appeal](/en/services/second-opinion-criminal-case), confirm who will file it while the review is underway.

## Can the appeal court increase the sentence?

The court cannot make your position worse on your own appeal alone. A prosecution appeal against you can change that assessment. I check who appealed and what each appeal concerns before advising you.

If a previous judgment concerns another offense, the dates may affect [how the sentences are combined](/en/services/combined-sentences).

## Frequently asked questions

### Can I appeal only the damages?

Depending on your procedural role, you can challenge the civil part. I check the disputed amount, the evidence of loss and the relief requested.

### Can I appeal after a simplified trial?

A [simplified trial](/en/services/simplified-criminal-procedure) can still lead to an appeal. What you admitted and what the judge decided will shape the arguments.

### What if the decision already came from the appeal court?

I check whether a specific legal error permits [cassation](/en/services/appeal-in-cassation) or a procedural defect supports [annulment](/en/services/challenge-for-annulment). The [overview of criminal remedies](/en/services/criminal-court-defense) explains the other possibilities.

## Contact - free initial assessment

Tell me what you received, on which date and whether anyone else has appealed. Mention immediately if you are in custody.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 410 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-410)
- [Article 411 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-411)
- [Article 413 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-413)
- [Article 418 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-418)
- [Article 420 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-420)

## Related services

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Plea agreement](/en/services/plea-agreement)
- [Revision of a criminal judgment](/en/services/revision-criminal-judgment)
- [Reopening a trial in absentia](/en/services/trial-in-absentia)

<!-- END EN 03 -->

## Configurare 04 | Plea agreement

- URL: /en/services/plea-agreement
- Title tag: Plea Bargaining in Romania | Criminal Defense Lawyer
- Meta description: Considering a Romanian plea agreement? Review the facts you would admit, the proposed sentence, financial consequences and the court’s role.

<!-- START EN 04 -->

# Plea agreements in Romanian criminal cases

A prosecutor has suggested an *acord de recunoaștere a vinovăției*. Before you answer, check exactly what conduct you would admit and what the proposal says about the sentence and how it would be served.

As a [criminal defense lawyer in Romania](/en), I compare the proposed agreement with the evidence and explain in English what would remain unresolved after signature.

## When is a plea agreement available?

During the [criminal investigation](/en/services/criminal-investigation), after criminal proceedings have formally been initiated against you as a defendant, either side can propose an agreement. The prosecutor must agree and the law provides for supervision by a senior prosecutor.

Article 480 covers offenses punishable by a fine or a maximum prison term of up to 15 years. The file must contain sufficient evidence of the act and your guilt. Legal assistance is mandatory.

## What do I check before you sign?

### Your role and the legal classification

If a draft says you authorized every payment, but your job was to prepare invoices, we compare the proposed admission with signatures, access logs and instructions. The agreement includes acceptance of the legal classification as well as an admission of the act.

### The sentence and its consequences

The statutory sentencing limits are reduced by one third for imprisonment and one quarter for a fine. These reductions apply to the legal range. I check the proposed sentence, how it would be enforced, any restrictions and what happens to seized assets or outstanding damages.

## What does the court decide?

The judge checks the agreement and may accept or reject it. A judge can reject an unlawful outcome or one that is unjustifiably lenient. If the agreement is rejected, the case returns to the prosecutor for further investigation.

If you have already been indicted, check the [simplified trial procedure](/en/services/simplified-criminal-procedure). At that stage there is no negotiated sentence for the trial judge to approve.

## Frequently asked questions

### Can I insist on a plea bargain?

No. I can initiate discussions and explain why a particular proposal is justified. The prosecutor can decline.

### Does signing settle the victim’s claim?

A damages claim can remain unresolved. I check whether a separate settlement exists and which amounts it covers.

### What if I disagree with part of the accusation?

Identify the disputed sentence in the draft. We can examine an amendment and compare the [ordinary trial process](/en/services/criminal-trial) with the other [stages of a Romanian criminal case](/en/services/criminal-court-defense).

## Contact - free initial assessment

Tell me whether the proposal is written, which offense is listed and when you are expected to respond.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 478 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-478)
- [Article 480 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-480)
- [Article 482 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-482)
- [Article 485 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-485)
- [Article 486 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-486)

## Related services

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Criminal appeal](/en/services/criminal-appeal)
- [Appeal in cassation](/en/services/appeal-in-cassation)
- [Challenge for annulment](/en/services/challenge-for-annulment)
- [Revision of a criminal judgment](/en/services/revision-criminal-judgment)
- [Reopening a trial in absentia](/en/services/trial-in-absentia)

<!-- END EN 04 -->

## Configurare 05 | Simplified trial procedure

- URL: /en/services/simplified-criminal-procedure
- Title tag: Simplified Criminal Procedure in Romania | Bogdan Lamatic
- Meta description: What happens if you admit the facts in a Romanian indictment? Compare sentence ranges, evidence rules and the alternatives before the hearing.

<!-- START EN 05 -->

# Simplified criminal procedure in Romania

At the first hearing, the judge may ask whether you admit the facts in the indictment and want the case decided mainly on the evidence collected during the investigation. The Romanian term is *procedura simplificată*.

I am [Bogdan Lamatic, a criminal lawyer in Bucharest](/en). Before you answer, I go through the allegations with you and identify any fact that conflicts with your account.

## What exactly would you be admitting?

The procedure requires you to admit all the facts held against you in the indictment. It is unavailable where the charge concerns an offense punishable by life imprisonment. The request is made before the judicial examination of evidence begins, and the court decides whether to allow it.

Suppose you accept that you drove but dispute the time of driving. If that timing affects the interpretation of a blood test, agreeing to the entire account may conflict with your defense. I check the records before advising you.

## What evidence will the judge consider?

The court relies on the investigation file and documents submitted by the parties and the injured person. The judge hears you on the request. If your defense requires witnesses to be questioned about disputed events, we discuss an [ordinary criminal trial](/en/services/criminal-trial).

Admitting the facts can leave a legal issue open. I can argue that those facts call for a different legal classification. If a change requires further evidence, the way the trial proceeds may change too.

## How does the sentence reduction work?

Where Article 396(10) applies, the statutory limits for imprisonment fall by one third and those for a fine by one quarter. For example, an illustrative range of three to nine years would become two to six years before any other applicable adjustments. The judge still determines the outcome.

In a [plea agreement](/en/services/plea-agreement), the prosecutor and defendant agree on a proposed outcome during the investigation. A simplified trial gives you no advance agreement on the sentence.

## Frequently asked questions

### Is a police admission enough?

No. The court must consider the procedural request. I check your earlier statement against the final wording of the indictment.

### What happens if the judge refuses?

The trial can continue under ordinary rules. I review the reason for refusal because Article 396(10) also covers certain cases where the request was refused and the court ultimately finds the same facts.

### Can I challenge the judgment?

An [appeal](/en/services/criminal-appeal) may still be available. Keep the judgment so I can check the [next procedural step](/en/services/criminal-court-defense).

## Contact - free initial assessment

Tell me the date of the hearing and which part of the indictment you would describe differently.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 374 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-374)
- [Article 375 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-375)
- [Article 377 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-377)
- [Article 396 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-396)

## Related services

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Appeal in cassation](/en/services/appeal-in-cassation)
- [Challenge for annulment](/en/services/challenge-for-annulment)
- [Revision of a criminal judgment](/en/services/revision-criminal-judgment)
- [Reopening a trial in absentia](/en/services/trial-in-absentia)

<!-- END EN 05 -->

## Configurare 06 | Appeal in cassation

- URL: /en/services/appeal-in-cassation
- Title tag: Appeal in Cassation in Romania | Criminal Cases
- Meta description: Have you received a final appeal decision? Check the 30-day deadline, the decisions that qualify and the errors of law the High Court can examine.

<!-- START EN 06 -->

# Appeal in cassation in Romanian criminal cases

If the appeal court has issued a final decision, you may be wondering whether the High Court can hear the case again. A *recurs în casație* lets it examine specific errors of law within the limits of the Code.

As a [Romanian criminal defense lawyer](/en), I first check whether the decision is eligible and whether the error can be shown using the facts the courts have already established.

## Which decisions can be challenged?

I check the court that delivered the decision, whether it ruled on an [ordinary criminal appeal](/en/services/criminal-appeal) and what it ordered. Article 434 excludes certain decisions. An order sending the case back for retrial, for example, requires a different assessment from a final conviction.

## Which errors can the High Court examine?

### The conduct found by the court is outside the criminal law

I compare the facts as stated in the judgment with the legal requirements of the offense. If the argument depends on believing a different witness, cassation generally cannot resolve it. A genuinely unknown fact may call for [revision of the judgment](/en/services/revision-criminal-judgment).

### The sentence exceeds the legal range

I reconstruct the applicable limits and compare them with the penalty imposed. Asking for greater leniency within a lawful range is a different issue.

### The court made an error about ending proceedings

Following Law 94/2026, Article 438(/en/services/preliminary-chamber)(/en/services/revision-criminal-judgment) covers both wrongly ending proceedings and failing to end them when required. I review the relevant dates and the reasons already given by the appeal court before relying on this ground.

## What is the deadline?

Article 435 sets 30 days from service of the appeal court’s decision. The reasoned application and supporting documents go to the court that issued the decision under challenge. The High Court first examines admissibility.

## Frequently asked questions

### Does filing stop enforcement?

There is no automatic stay. I assess whether a separate request for suspension is available and what evidence supports it.

### What if I was never summoned to the appeal?

That issue may support a [challenge for annulment](/en/services/challenge-for-annulment). I check the service records and its separate time limit.

### Can I send only the final page?

It helps identify the decision, but I need the reasoning and the earlier judgment to assess the [available remedies](/en/services/criminal-court-defense).

## Contact - free initial assessment

Tell me which court decided the appeal, when its decision was served and the legal error you believe it contains.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 434 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-434)
- [Article 435 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-435)
- [Article 437 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-437)
- [Article 438 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-438)
- [Article 439 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-439)
- [Law 94/2026 | Amendment to Article 438 (in Romanian)](https://legislatie.juridice.ro/act/1996308197aa)

## Related services

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Trial at first instance](/en/services/criminal-trial)
- [Plea agreement](/en/services/plea-agreement)
- [Simplified trial procedure](/en/services/simplified-criminal-procedure)
- [Reopening a trial in absentia](/en/services/trial-in-absentia)

<!-- END EN 06 -->

## Configurare 07 | Challenge for annulment

- URL: /en/services/challenge-for-annulment
- Title tag: Challenge for Annulment in Romania | Criminal Judgments
- Meta description: Missed an appeal hearing in Romania? Check service records, the specific grounds for annulment and which filing deadline applies to your case.

<!-- START EN 07 -->

# Challenging a final Romanian criminal judgment by annulment

Did the appeal court decide your case while the summons was being sent to a different address? The court file should show where the summons went, who received it and what happened at the hearing.

As a [criminal lawyer in Romania](/en), I compare those records with the grounds for a *contestație în anulare*. The exact ground determines how much time you have.

## When can you seek annulment?

### You could not participate in the appeal

Article 426(a) concerns an appeal heard without lawful summons of a party. It can also apply if you were properly summoned but could neither attend nor tell the court why. In the latter situation, I look for evidence of both obstacles.

For example, hospital admission records may establish where you were. The timing of emergency treatment may help explain why you could not contact the court. If you were unaware of the proceedings altogether, I also check the conditions for [reopening a trial in absentia](/en/services/trial-in-absentia).

### A procedural safeguard was missing

Other grounds include an appeal heard without a lawyer where legal assistance was mandatory, or an unlawfully constituted appeal panel. I check the hearing record, the lawyers listed and the composition of the court across the relevant hearings.

## Is there a 30-day deadline?

For Article 426(a) and (c) through (h), Article 428 provides 30 days from service of the appeal decision. Grounds (b) and (i) can be raised at any time. They concern specific situations involving evidence of a reason to end proceedings or two final judgments against the same person for the same act.

I check what the [appeal court](/en/services/criminal-appeal) actually decided. A disagreement with its legal reasoning may instead call for an [appeal in cassation](/en/services/appeal-in-cassation).

## Where does the application go?

Generally, the court that delivered the challenged judgment examines the application. For conflicting final proceedings concerning the same act and person, the competent court is the one where the last judgment became final. The court first examines admissibility.

## Frequently asked questions

### Is an old address enough to prove defective service?

No. I check the address you supplied, any duty to report a change and the method of service used.

### Can I submit a new witness statement?

Tell me what it proves. A new fact about the underlying charge may be relevant to [revision](/en/services/revision-criminal-judgment).

### Can I ask the court to suspend enforcement?

Yes. Suspension requires a separate judicial decision. I discuss urgency when we review your [post-judgment options](/en/services/criminal-court-defense).

## Contact - free initial assessment

Tell me which hearing you missed, when you learned of the decision and what prevented you from attending.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 426 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-426)
- [Article 428 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-428)
- [Article 429 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-429)
- [Article 430 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-430)
- [Article 431 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-431)

## Related services

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Trial at first instance](/en/services/criminal-trial)
- [Plea agreement](/en/services/plea-agreement)
- [Simplified trial procedure](/en/services/simplified-criminal-procedure)

<!-- END EN 07 -->

## Configurare 08 | Revision of a criminal judgment

- URL: /en/services/revision-criminal-judgment
- Title tag: Revision of a Criminal Judgment in Romania | New Evidence
- Meta description: Found new evidence after a final Romanian conviction? See how to document an unknown fact, preserve the original and assess a revision request.

<!-- START EN 08 -->

# Revision of a final criminal judgment in Romania

Have you found a record that could change a fact on which your conviction depended? Preserve the original file, the message that delivered it and the date you obtained it.

I am [Bogdan Lamatic, a criminal defense lawyer in Bucharest](/en). I compare the discovery with the trial record to assess whether it supports *revizuire*, the Romanian procedure for reopening a final judgment on specific statutory grounds.

## What qualifies as a new fact?

Imagine the court found that you personally collected a shipment. The warehouse later recovers a separate access log identifying a different person. I would check how the system recorded entry, whether the record identifies the collector and whether the court already knew that fact.

A document created yesterday can repeat something the judges considered years ago. Conversely, an old record can reveal a previously unknown circumstance. The application must explain how the discovery undermines the judgment.

## What other grounds can apply?

Article 453 also covers specific cases involving false testimony, a forged document that influenced the outcome, misconduct amounting to an offense by certain judicial officials, or final judgments that cannot be reconciled. The required proof varies by ground.

If the problem concerns the legal effect of facts the court accepted, I check [cassation](/en/services/appeal-in-cassation). If it concerns how the appeal hearing took place, I examine [annulment](/en/services/challenge-for-annulment).

## When and where do you apply?

Revision in favor of a convicted person is generally available even after the sentence has been served. For the specific constitutional ground in Article 453(/en/services/preliminary-chamber)(f), the limit is one year from publication of the Constitutional Court decision in Romania’s Official Gazette. Different rules apply to applications against the person’s interests.

The written application normally goes to the court that heard the case at first instance. I identify the statutory ground, the passage in the judgment it affects and the evidence the court should examine.

## Frequently asked questions

### Can a witness simply withdraw an earlier statement?

A changed account alone may be insufficient. I check why it changed, what corroborates it and whether the statutory requirements are met.

### What if my appeal is still pending?

We should consider presenting the material in the [pending appeal](/en/services/criminal-appeal) while the court can still examine the facts.

### What if I found out about the whole case only yesterday?

If you were tried without knowing about the proceedings, we should check [reopening after conviction in absentia](/en/services/trial-in-absentia) immediately. The [available procedures](/en/services/criminal-court-defense) have different time limits.

## Contact - free initial assessment

Tell me what you discovered, when you obtained it and which finding in the judgment you believe it changes.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 453 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-453)
- [Article 456 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-456)
- [Article 457 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-457)
- [Article 458 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-458)
- [Article 459 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-459)

## Related services

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Trial at first instance](/en/services/criminal-trial)
- [Plea agreement](/en/services/plea-agreement)
- [Simplified trial procedure](/en/services/simplified-criminal-procedure)

<!-- END EN 08 -->

## Configurare 09 | Reopening a trial in absentia

- URL: /en/services/trial-in-absentia
- Title tag: Convicted in Absentia in Romania? Reopening a Criminal Trial
- Meta description: Learn when a Romanian conviction in absentia may be reopened, how official notice affects the deadline and what changes after surrender or extradition.

<!-- START EN 09 -->

# Convicted in absentia in Romania? How to request a retrial

You may have learned about a Romanian conviction when police abroad showed you a warrant. Write down when and where this happened and keep every document you received, including any translation.

As a [criminal defense lawyer in Romania](/en), I check whether you qualify for *redeschiderea procesului penal*, which notice starts the time limit and whether a court in another country is also dealing with your surrender.

## Who qualifies as having been tried in absentia?

I check whether you were summoned and whether you received official notice of the trial in another way. If you knew about the trial, I examine whether you had a justified reason for being absent and were unable to notify the court.

Living abroad throughout the case is only one part of that inquiry. I obtain the summons records, hearing minutes and documents showing who represented you.

A separate issue is whether [the time limit for enforcing the sentence](/en/services/sentence-enforcement-limitation) has been interrupted or suspended.

## When does the one-month period begin?

### You received official notice

Under Article 466, the general period is one month from the day an official notification made you aware that criminal proceedings had taken place against you. Keep the notice even if it gives little information. A calendar month can differ from 30 days.

### A foreign state ordered your return

If a foreign state ordered your [extradition](/en/services/extradition) or surrender under a [European Arrest Warrant](/en/services/european-arrest-warrant), Article 466(/en/services/criminal-appeal) sets a special starting point. The period runs from service of the conviction judgment after you have been brought to Romania. Keep the return record and proof of service separately.

## What can prevent reopening?

The Code excludes a person who asked to be tried in their absence. It also addresses appearances by a lawyer or representative you appointed and situations where the conviction was lawfully served and you did not appeal, waived the appeal or withdrew it.

I distinguish those situations from a missed [appeal hearing that may justify annulment](/en/services/challenge-for-annulment). The application for reopening goes to the court that conducted the [first-instance trial](/en/services/criminal-trial).

## Frequently asked questions

### Does a court-appointed lawyer count as a lawyer I chose?

The distinction matters. I check the appointment document and who actually appeared before drawing a conclusion.

### Should I wait until I return to Romania?

Contact a lawyer now. I can check whether the special rule applies and coordinate with counsel abroad. Proceedings in the other country have their own deadlines.

### What if the conviction is still open to appeal?

I first check the [ordinary appeal deadline](/en/services/criminal-appeal). A final conviction is a condition for this particular [post-trial remedy](/en/services/criminal-court-defense).

## Contact - free initial assessment

Tell me which country you are in, what the authorities handed you and whether a surrender or extradition hearing has been scheduled.

## Legal sources

- [Romanian Code of Criminal Procedure | Official legislation portal (in Romanian)](https://legislatie.just.ro/Public/DetaliiDocumentAfis/310738)
- [Article 466 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-466)
- [Article 467 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-467)
- [Article 468 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-468)
- [Article 469 | Code of Criminal Procedure, JURIDICE.ro (in Romanian)](https://legislatie.juridice.ro/act/bd06f5a2cfba#art-469)

## Related services

- [Preliminary chamber](/en/services/preliminary-chamber)
- [Plea agreement](/en/services/plea-agreement)
- [Simplified trial procedure](/en/services/simplified-criminal-procedure)
- [Appeal in cassation](/en/services/appeal-in-cassation)
- [Revision of a criminal judgment](/en/services/revision-criminal-judgment)

<!-- END EN 09 -->

## Verificări obligatorii și raport de producție

1. Rulează typecheck, testele, validarea rutelor și buildul complet. Confirmă că niciun text de configurare, placeholder, marcaj sau număr de link intern provizoriu nu s-a publicat. Compară fiecare bloc cu sursa prerandată și DOM-ul hidratat, inclusiv cele 30 de răspunsuri FAQ. Verifică sursele juridice și trimiterile la articole, mai ales art. 410, 428, 438 și 466. Semnalează orice diferență pentru verificarea lui Bogdan.
2. Pentru fiecare pagină confirmă pe domeniul principal răspuns 200 direct, fără soft 404, redirect, noindex sau blocaj robots, canonical unic, head complet, un main și un H1. Verifică separat GET fără JavaScript, încărcarea directă în Chromium și navigarea internă fără reîncărcare. Nu declara indexarea în Google pe baza acestor teste.
3. Cu Python și BeautifulSoup verifică în main, fără navigare și breadcrumbs, exact 90 de perechi orientate între cele 10 pagini, 47 în conținut și 43 în Related services, fără autolinkuri. Fiecare sursă trebuie să trimită o dată spre fiecare dintre celelalte nouă destinații. Separat, verifică cele 10 linkuri contextuale spre /en, cele 10 inserții din 9 pagini vechi, toate destinațiile interne și ancorele. Nu număra meniul în aceste valori.
4. Testează cu Playwright și Chromium la 390 și 1440 px, apoi axe-core. Verifică vizual caseta, meniurile, footerul fără dubluri, FAQ, tab, contrast, focus, CTA și lipsa suprapunerilor la scroll. Testează href fără a trimite mesaje sau apeluri. Testează toate cele 20 de comutări de limbă, inclusiv back și reload. Verifică cele 7 perechi internaționale ca regresie.
5. Verifică JSON-LD la încărcare și după treceri între două servicii, pilon, catalog, RO și EN. Controlează ID-urile, URL-urile absolute, limba, absența datelor rămase de la ruta anterioară și corespondența breadcrumbs. Rulează Schema.org Validator și Google Rich Results Test dacă sunt accesibile. Raportează separat testele neexecutate. Lipsa unui rezultat îmbogățit Service nu echivalează cu un JSON invalid.
6. Compară destinațiile canonice și ordinea ItemList cu cele vizibile în catalog și hărțile HTML. Verifică unicitatea loc în XML și reciprocitatea hreflang în head și, dacă este folosit, XML. Raportează separat pentru producție cele 10 URL-uri, codul HTTP, rezultatele pe fiecare grup de teste, eventualele erori, versiunea publicată și ce nu ai putut verifica. Nu modifica paginile fără legătură cu implementarea.

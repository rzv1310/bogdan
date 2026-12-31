# Lovable | Implementare EN pe avocatpenalbucuresti.ro

Implementează integral cele șapte pagini, apoi publică-le prin fluxul de producție existent pe https://avocatpenalbucuresti.ro. Trebuie să fie publice, indexabile și accesibile direct la URL-urile finale. Nu lăsa implementarea doar în preview. Nu confirma publicarea fără verificarea domeniului principal. Dacă nu ai acces la deploy, precizează starea reală.

## Convenția acestui fișier

Instrucțiunile în română, etichetele de configurare și separatoarele nu se publică. Fiecare bloc EN începe cu H1 și se termină la marcajul de final. Redă textele integral, fără rezumări, traduceri automate, completări comerciale ori modificări de sens. Convertește Markdown în elemente semantice și linkuri reale. Nu afișa sintaxa Markdown. Folosește literele mari din denumirile proprii exact cum apar. Pentru headinguri, textul vizibil are prioritate asupra capitalizării automate. Folosește pagina RO pereche ca reper de structură și componentele EN existente pentru interfață, date profesionale și design. Păstrează expresia românească din pagina 07 cu lang="ro".

## Componente comune tuturor paginilor

1. Reutilizează template-ul serviciilor cu prerandare, un singur main, un singur H1, aceleași lățimi, tipografie, culori și spațieri. Nu crea o aplicație sau un layout separat. Primele două paragrafe după H1 formează introducerea din hero. Imediat sub ele pune butonul existent „Call now - +40 745 506 443” cu href="tel:+40745506443" și mesajul „I handle your case personally”. Afișează fiecare o singură dată în hero.
2. Păstrează blocul EN existent „Lawyer Bogdan Lamatic” după hero, cu fotografia, profilul /en/about și datele reale din componenta comună. Nu introduce cifre statice despre recenzii, experiență sau distincții, rezultate promise, sedii noi ori drept de reprezentare în alte jurisdicții. Nu adăuga afirmații despre limbi în afară de română și engleză.
3. Primul grup de H3 din fiecare pagină folosește blocurile de situații din pagina RO pereche. Secțiunile fără H3 sunt paragrafe sau liste normale. În FAQ folosește acordeonul accesibil al site-ului, trei întrebări și răspunsuri per pagină, prezente în HTML inclusiv când sunt închise. Păstrează linkurile din răspunsuri. Fără cuprins, formular sau CTA suplimentar introdus automat între paragrafe.
4. Sub textul fiecărei secțiuni „Contact - free initial assessment” adaugă o dată textul „The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.” Apoi butoanele „Call now - +40 745 506 443”, „Message me on WhatsApp” (https://wa.me/40745506443) și „Contact me by email” cu adresa existentă din componenta de contact EN. Păstrează bara mobilă existentă. Nu solicita încărcarea actelor. Nu trimite date despre speță prin analytics.
5. După contact, afișează „Official resources” cu lista specificată și textul „This page provides general information. The applicable procedure and deadlines depend on the documents in your case.” Apoi „Related services”, doar acolo unde este indicat. Pe pilon, cele șase destinații sunt deja în corp, deci nu repeta lista la final. Pe subpagini completează în blocul de servicii conexe doar destinațiile din grup care lipsesc din paragrafe. Păstrează toate trimiterile contextuale către pilon și /en. Nu include link către pagina curentă.
6. Verifică elementele juridice sensibile în forma aplicabilă la data publicării, în special Legea nr. 302/2004 art. 47, 49, 52, 110 și 147, canalul CCF și termenele. Dacă apare o neconcordanță, semnaleaz-o punctual, fără să inventezi un termen sau să marchezi textul ca verificat de Bogdan. Nu introduce date fictive de verificare.

## Integrare în site

- În /en/services, la sfârșitul grupului care include „Detention, arrest and preventive measures”, înainte de „Economic crime and complex cases”, adaugă caseta „International criminal law”. Copiază structura casetei RO din /servicii, inclusiv nivelul semantic al titlului. Dacă gridul are două coloane, păstrează ordinea DOM și evită o coloană goală artificială.
- Descrierea casetei va fi „Has another country requested your arrest or return? Choose the procedure on your paperwork, or start with the overview if you are unsure.”
- Folosește în ordine cele șase etichete și URL-uri din tabel, rândurile 02-07, ca bullets. Ultimul link va fi „Explore international criminal law services” către pilon. O singură listare a fiecărei destinații în casetă.
- În meniul EN desktop și mobil, adaugă doar „International criminal law” imediat după „Preventive measures”, înainte de „Financial crime”. Folosește un singur element în sursa comună a listei EN și verifică footerul să aibă exact o apariție. Păstrează meniul RO. Testează scroll, Enter, Escape, Tab și atingere. Păstrează linkul crawlabil în HTML-ul inițial.
- Adaugă cele șapte rute în configurația comună de servicii EN, routeMap, langPairs, build, prerender, sitemap și sursele de metadate folosite efectiv în proiect. Nu crea variante ierarhice, slash final, redirecționări ori aliasuri. Păstrează /en pentru căutarea generală „criminal lawyer Bucharest”. Nu crea pagini geografice pentru cele șapte piețe.
- În cele șapte perechi, selectorul RO/EN trebuie să navigheze direct în ambele sensuri. Folosește canonical absolut către URL-ul propriu și hreflang ro, en și x-default reciproc în ambele versiuni, x-default către corespondentul RO conform site-ului. html lang="en" pe EN. Nu modifica textele paginilor RO. Păstrează convenția Open Graph și Twitter a site-ului, cu title, description, URL și imagine adecvate. Nu adăuga automat încă o dată numele avocatului în title.
- Breadcrumbs vizibile și BreadcrumbList identice. Pilonul are Home → Services → International criminal law. Subpaginile adaugă la acest traseu eticheta proprie. Home duce la /en, Services la /en/services, categoria la pilon. Ultimul element este pagina curentă.
- Un singur script JSON-LD în head, în sursă și după navigare. Folosește generatorul EN existent. WebPage (#webpage, inLanguage en, url, name, description, isPartOf, breadcrumb, mainEntity), Service (#service, name, url, description, provider), BreadcrumbList (#breadcrumb), WebSite, LegalService și Person. ID-urile comune absolute rămân https://avocatpenalbucuresti.ro/#website, https://avocatpenalbucuresti.ro/#legalservice și https://avocatpenalbucuresti.ro/despre-mine#person. Păstrează name și alternateName ale cabinetului. Service.provider referă cabinetul. Nu adăuga review, aggregateRating, preț zero pentru reprezentare sau entități FAQ duplicate.
- Pe /en/services actualizează CollectionPage și ItemList în ordinea reală din HTML. La inventarul verificat, 59 + 7 = 66 servicii EN. Poziții consecutive de la 1, număr calculat din listă. Include noile URL-uri o singură dată în /sitemap.xml, /en/sitemap și secțiunea EN din /harta-site. Respectă regulile proprii ale fiecărei hărți, inclusiv excluderea propriei adrese. Recalculează contoarele vizibile, numberOfItems și pozițiile. Sitemap XML de referință 152 + 7 = 159, dacă nu au apărut alte modificări. Nu fixa numere în cod.

## Linkuri suplimentare din pagini existente

Introdu fiecare paragraf o singură dată, în afara listelor și a FAQ. Nu modifica alte fraze. Dacă adresa este deja legată în același context, păstrează o singură ancoră.

1. /en/services/pre-trial-detention, la finalul „If the measure has already been ordered”, înainte de „Appeal deadlines”.

If the court order refers to surrender to another EU country, check the [European Arrest Warrant procedure](/en/services/european-arrest-warrant) before relying on the deadlines for detention in a Romanian criminal case.

2. /en/services/police-prosecutor-questioning, la finalul „Why a lawyer matters from the very first hearing”.

If you cannot follow the interview in Romanian, see [how to ask for an interpreter](/en/services/criminal-defense-foreigners) before you sign a statement.

3. /en/services/judicial-control, după „What obligations judicial control can involve”, înainte de următorul H2.

If you live abroad and need to return home, I can review your travel restrictions and explain the [assistance available to foreign nationals in Romania](/en/services/criminal-defense-foreigners).

4. /en/services/victim-representation-in-criminal-cases, la sfârșitul „Cases I take”, înainte de „How I help | Method of work”.

If you are visiting Romania and need to leave soon, see [legal assistance for foreign nationals](/en/services/criminal-defense-foreigners) for the steps we can take before you travel.

## Corespondența rutelor și etichetele vizibile

| ID | RO | EN | Etichetă EN |
|---|---|---|---|
| 01 | /servicii/drept-penal-international | /en/services/international-criminal-law | International criminal law |
| 02 | /servicii/extradare | /en/services/extradition | Extradition |
| 03 | /servicii/mandat-european-arestare | /en/services/european-arrest-warrant | European Arrest Warrant |
| 04 | /servicii/interpol | /en/services/interpol-red-notice | INTERPOL Red Notices |
| 05 | /servicii/recunoastere-hotarari-penale-straine | /en/services/recognition-foreign-criminal-judgments | Recognition of foreign criminal judgments |
| 06 | /servicii/transfer-persoane-condamnate | /en/services/prisoner-transfer-to-romania | Prisoner transfer to Romania |
| 07 | /servicii/avocat-cetateni-straini | /en/services/criminal-defense-foreigners | Criminal defense for foreign nationals |

---

## Configurare 01 | International criminal law

- URL /en/services/international-criminal-law
- Title tag: International Criminal Lawyer in Romania | Bogdan Lamatic
- Meta description: Facing a cross-border criminal case involving Romania? Get help with extradition, European Arrest Warrants, INTERPOL alerts and foreign sentences.

<!-- START EN 01 -->

# International criminal defense lawyer in Romania

Has someone been detained abroad on a Romanian warrant? Has a court in Romania asked you to attend a hearing about a foreign sentence? Tell me where the person is now, which country issued the document and when the next hearing is due.

I can check the Romanian case file, explain what the Romanian authorities are being asked to do and coordinate with your lawyer abroad.

## Which procedure applies to you?

### Another country is asking Romania to hand you over

Look at the heading on the document. If the document mentions a treaty, check how the court handles [extradition to or from Romania](/en/services/extradition). If a judicial authority in another EU country has issued a [European Arrest Warrant](/en/services/european-arrest-warrant), the Romanian court follows a separate surrender procedure.

### You were stopped at a border

Write down the words the officer used. An alert might concern a national warrant, the Schengen Information System or INTERPOL. If the officer mentioned a [Red Notice](/en/services/interpol-red-notice), I can explain how to request access to the data and what else needs checking.

### A foreign conviction matters in Romania

If you have served time abroad and need it taken into account in a Romanian case, see [recognition of foreign criminal judgments](/en/services/recognition-foreign-criminal-judgments). If a relative is still in prison abroad and wants to serve the rest of the sentence closer to home, see [prisoner transfers to Romania](/en/services/prisoner-transfer-to-romania).

### Romanian police want to speak to you

An investigation in Romania can involve a foreign national even when no other country has issued a warrant. Read about [legal assistance for foreign nationals in Romania](/en/services/criminal-defense-foreigners), including help with an interpreter and a police interview.

## What I check before the first hearing

- The authority that issued the document and the authority acting on it.
- Whether the immediate decision concerns custody, surrender, evidence or enforcement of a sentence.
- The date and time of any decision already announced, including a decision given in your absence.
- What needs to come from the foreign file and who can obtain it before the hearing.

## Have you received a request for evidence?

A witness in Bucharest may be asked about transactions under investigation elsewhere in the EU. A European Investigation Order can be used to obtain evidence across borders. Check whether the Romanian summons identifies you as a witness or a suspect. I can review it with you before [questioning by the police or prosecutor](/en/services/police-prosecutor-questioning).

## Are you instructing me from another country?

If you already have counsel abroad, send the court reference and the specific question about Romanian law. As a [criminal defense lawyer in Bucharest](/en), I can identify the Romanian proceedings, request documents where access is available and discuss the findings with counsel once you have authorised us to do so.

## Frequently asked questions

### Can a family member make the first call?

Yes. Tell me where the person is held and when you last spoke. We can discuss how to establish contact and what authority I need to act or share information.

### Do I need to translate the entire file?

Start with the title page, the decision and any hearing notice. I will tell you which documents need a translation for the next step.

### Can you handle a hearing outside Romania?

My role is to advise and represent you on the Romanian side. We can agree which issues to refer to a lawyer entitled to appear before the foreign court.

## Contact - free initial assessment

Tell me the two countries involved and the next date on the paperwork. If there is a hearing today, mention the local time and time zone first.

## Official resources

- [Romanian Ministry of Justice - international cooperation in criminal matters (Romanian)](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [European e-Justice Portal - European Arrest Warrant](https://e-justice.europa.eu/topics/court-procedures/criminal-cases/judicial-cooperation/european-arrest-warrant_en)
- [European Investigation Order - Directive 2014/41/EU](https://eur-lex.europa.eu/eli/dir/2014/41/oj/eng)

<!-- END EN 01 -->

---

## Configurare 02 | Extradition

- URL /en/services/extradition
- Title tag: Extradition Lawyer in Romania | Bogdan Lamatic
- Meta description: Has Romania requested your return, or are you detained in Romania? Check the grounds for opposing extradition, consent and court deadlines.

<!-- START EN 02 -->

# Extradition lawyer in Romania

If you have been detained in Romania at another country's request, ask to speak to a lawyer before deciding whether to agree to extradition. Tell me where you are being held and whether the court has set a hearing.

## Where is the person being sought?

### You are in Romania

Ask which country made the request and whether the hearing concerns provisional arrest or the extradition request itself. A court may be considering custody while further documents are still on their way. I check what the prosecutor has filed and what can be challenged at this hearing.

### You are abroad and Romania is seeking your return

Get a local lawyer for the proceedings where you are held. I can check the underlying Romanian warrant, obtain available court records and explain to your lawyer whether the case concerns a pending prosecution or a final sentence.

### Your family has only been told about an alert

Find out whether the police mentioned an [INTERPOL Red Notice](/en/services/interpol-red-notice). Ask for the name of the authority handling the case and the next court date. An alert alone tells us little about the legal basis for keeping someone in custody.

If you were extradited to Romania after a conviction in your absence, the date you received the judgment after your return can affect the [deadline to request a retrial](/en/services/trial-in-absentia).

If the request concerns an old Romanian sentence, obtain the records needed to [check the enforcement limitation period](/en/services/sentence-enforcement-limitation).

## How can I oppose extradition from Romania?

I read the request against the applicable treaty and Romanian Law No. 302/2004. The documents we need depend on the objection.

- **Mistaken identity.** I compare dates of birth, photographs and alternative spellings of the name.
- **Earlier proceedings.** I compare the conduct described in both files, including dates, places and the people involved.
- **Risks on return.** If you fear ill-treatment, tell me where you expect to be held and why you personally face that risk. Medical records, previous incidents and correspondence may be relevant.

Under Article 49(2), after the hearing, the file is made available to counsel, who has eight days to submit written objections and identify supporting evidence. I check when the file was made available to counsel and what the court recorded.

## What happens if you agree?

Before you decide, I explain what remains open to challenge. If the Romanian court grants voluntary extradition under Article 47, that judgment is final. A separate question is whether you waive protection under the rule of speciality, which can restrict proceedings for other earlier acts.

## How long do you have to challenge the decision?

For an ordinary extradition judgment under Article 52(8), the time limit is five days from pronouncement. A custody ruling may follow a different timetable. Ask for the operative part of the decision and contact a [criminal lawyer in Bucharest](/en) as soon as the outcome is announced.

## Frequently asked questions

### Is a request from another EU country an extradition request?

Check whether the document is a [European Arrest Warrant](/en/services/european-arrest-warrant). If so, the court is deciding surrender under the EU procedure. Different rules apply to challenges and consent.

### Can Romania extradite a Romanian citizen?

In certain circumstances, yes. I check citizenship, the requesting state, the applicable international agreement and the statutory conditions before advising you.

### What if I have a hearing tomorrow but no copy of the request?

Give me the court, the hearing time and the place of detention. I can start by identifying the file and arranging access to the available papers.

## Contact - free initial assessment

If you have already been to court, tell me exactly what you agreed to and when the decision was announced. For a different type of request, see [cross-border criminal proceedings in Romania](/en/services/international-criminal-law).

## Official resources

- [Romanian Ministry of Justice - international cooperation in criminal matters (Romanian)](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [European Convention on Extradition](https://rm.coe.int/1680064587)

## Related services

- [Recognition of foreign criminal judgments](/en/services/recognition-foreign-criminal-judgments)
- [Prisoner transfer to Romania](/en/services/prisoner-transfer-to-romania)
- [Criminal defense for foreign nationals](/en/services/criminal-defense-foreigners)

<!-- END EN 02 -->

---

## Configurare 03 | European Arrest Warrant

- URL /en/services/european-arrest-warrant
- Title tag: European Arrest Warrant Lawyer in Romania | Bogdan Lamatic
- Meta description: Arrested on a European Arrest Warrant involving Romania? Check surrender, consent and the Romanian deadlines for challenging a court ruling.

<!-- START EN 03 -->

# European Arrest Warrant lawyer in Romania

Are you about to appear before a Romanian Court of Appeal on a European Arrest Warrant (EAW)? Before you answer questions about surrender, ask for an interpreter if you need one and a chance to speak privately with your lawyer.

If the court has already ruled, tell me the time it announced the decision. Some challenges must be filed within 24 hours.

## Which country issued the warrant?

### Another EU country wants you surrendered by Romania

I check whether the warrant is for prosecution or enforcement of a sentence. For prosecution, we compare the alleged conduct with records that place you at a particular address or identify someone else. For enforcement, I need the judgment, the sentence and any record of time already served.

### Romania issued the warrant and you were arrested abroad

Your lawyer in the country of arrest handles the surrender hearing there. I can check the Romanian court file, identify the national warrant and obtain available records of service or representation. The Romanian deadlines below apply to proceedings before Romanian courts.

### The police mentioned several alerts

Tell me whether you were shown an EAW or told about an [INTERPOL Red Notice](/en/services/interpol-red-notice). I check which file each relates to. If the request falls outside the EAW system, you may need advice on [extradition](/en/services/extradition).

If Romania seeks your surrender to serve a sentence imposed in your absence, keep the papers needed to assess [reopening the Romanian trial](/en/services/trial-in-absentia).

If Romania issued the warrant after conviction, I can also review [the underlying sentence and enforcement documents](/en/services/criminal-sentence-enforcement).

## What can you raise at the hearing?

I check identity, previous final decisions concerning the same acts and any grounds for refusing surrender. If a trial took place without you, I ask how you learned about it, whether a lawyer represented you and what opportunity you have to seek a fresh hearing.

If you also face [pre-trial detention in a Romanian criminal case](/en/services/pre-trial-detention), tell me the case number. I will check how that case affects the timing of any surrender.

## What does consent to surrender mean?

Consent concerns your handover to the issuing state. You may also be asked about the rule of speciality. Before you consider waiving it, tell me about any other proceedings in that country for conduct predating surrender.

## How long do you have to challenge a Romanian ruling?

Article 110 of Law No. 302/2004 distinguishes between decisions.

- **24 hours from pronouncement** for the orders listed in Articles 102 and 104(8) and (9).
- **Five days from pronouncement** for the judgment under Article 109(1), unless you consented to surrender. In that case the judgment is final.

If your family has only heard the outcome by phone, ask for the court's written record of the ruling. Contact a [Romanian criminal defense lawyer](/en) promptly, even if you have yet to receive the full reasons.

## Frequently asked questions

### Does agreeing to surrender mean I admit the allegation?

No. You can agree to be handed over and still contest the allegation in the issuing country.

### Can I serve the sentence in Romania?

That may be possible in specific circumstances. I check the basis for [recognition and enforcement of the foreign judgment](/en/services/recognition-foreign-criminal-judgments), your residence and the evidence of your ties to Romania.

### What if I cannot understand the warrant?

Ask for an interpreter and identify the document you cannot read. See [help for foreign nationals in Romania](/en/services/criminal-defense-foreigners) for a short request you can show the authorities.

## Contact - free initial assessment

Tell me which country issued the warrant, where you are held and whether you have signed anything about surrender. For other procedures, see [international criminal law services](/en/services/international-criminal-law).

## Official resources

- [European e-Justice Portal - European Arrest Warrant](https://e-justice.europa.eu/topics/court-procedures/criminal-cases/judicial-cooperation/european-arrest-warrant_en)
- [European Arrest Warrant - Framework Decision 2002/584/JHA](https://eur-lex.europa.eu/eli/dec_framw/2002/584/oj/eng)
- [Romanian Ministry of Justice - international cooperation in criminal matters (Romanian)](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)

## Related services

- [Prisoner transfer to Romania](/en/services/prisoner-transfer-to-romania)

<!-- END EN 03 -->

---

## Configurare 04 | INTERPOL Red Notices

- URL /en/services/interpol-red-notice
- Title tag: INTERPOL Red Notice Lawyer in Romania | Bogdan Lamatic
- Meta description: Stopped at a border or concerned about an INTERPOL alert? Find out how to request access, correction or deletion and check the Romanian case.

<!-- START EN 04 -->

# INTERPOL Red Notice lawyer in Romania

Were you stopped at passport control even though your name is missing from INTERPOL's public website? Most Red Notices are restricted to law enforcement. A public search cannot tell you whether it is safe to travel.

I can help you request access to INTERPOL data and check what action is needed in Romania. If you have been detained, tell me where you are and when you are due in court.

## What happened at the border?

### An officer mentioned INTERPOL

Write down the date, country, crossing point and exact words used. Keep any record of the stop. I check whether it identifies INTERPOL, a Schengen Information System alert or a national warrant. Each requires a different enquiry.

### The original case has ended

Look for the order withdrawing the warrant, the final judgment or the prosecutor's decision. I compare the file number, issuing authority and dates with the information behind the notice. A decision in one case may leave a separate warrant in force.

### The person sought has a similar name

List previous spellings of your name and any differences in date or place of birth. We can then decide which identity records will help resolve the mismatch and how to provide them securely.

## Does a Red Notice authorise an arrest?

A Red Notice asks police to locate someone and seek provisional arrest pending extradition, surrender or similar action. Each country applies its own law. The notice itself is not an international arrest warrant.

If there is an [extradition request](/en/services/extradition) or a [European Arrest Warrant](/en/services/european-arrest-warrant), I check the hearing and challenge deadlines separately. A submission to INTERPOL does not suspend those proceedings.

## What can you ask the CCF to do?

The Commission for the Control of INTERPOL's Files (CCF) examines how INTERPOL processes personal data.

- **Access.** Ask what data, if any, INTERPOL can disclose about you.
- **Correction.** Identify the inaccurate entry and the record that supports the correction.
- **Deletion.** Explain why retaining the data would breach INTERPOL's rules and provide supporting evidence.

If the underlying Romanian warrant also needs to be challenged, I identify the competent Romanian authority and the available remedy.

## How do you submit a request?

Use the [official CCF submission page](https://www.interpol.int/Who-we-are/Commission-for-the-Control-of-INTERPOL-s-Files-CCF/How-to-submit-a-request) to open the online portal. Follow the identification and representation requirements. Keep your reference and a copy of the submission. Check with the Commission before relying on an exceptional alternative channel.

## Frequently asked questions

### Can you give me clearance to travel?

No. I can assess the records available and explain what remains uncertain. Even deletion from INTERPOL's files leaves other systems to be checked.

### Is there a fee for applying to the CCF?

The CCF does not charge for its procedure. If you want legal assistance, I explain the proposed fee and scope before starting.

### Should I send my passport by WhatsApp?

You can start with a short account of the stop. A [criminal lawyer in Romania](/en) can advise which documents are relevant before you share sensitive records.

## Contact - free initial assessment

Tell me where the alert surfaced, which country may have requested it and whether a hearing is pending. See [other cross-border procedures](/en/services/international-criminal-law) if the paperwork names a different system.

## Official resources

- [INTERPOL - Red Notices](https://www.interpol.int/How-we-work/Notices/Red-Notices)
- [CCF - how to submit a request](https://www.interpol.int/Who-we-are/Commission-for-the-Control-of-INTERPOL-s-Files-CCF/How-to-submit-a-request)
- [CCF - frequently asked questions](https://www.interpol.int/Who-we-are/Commission-for-the-Control-of-INTERPOL-s-Files-CCF/Frequently-Asked-Questions)

## Related services

- [Recognition of foreign criminal judgments](/en/services/recognition-foreign-criminal-judgments)
- [Prisoner transfer to Romania](/en/services/prisoner-transfer-to-romania)
- [Criminal defense for foreign nationals](/en/services/criminal-defense-foreigners)

<!-- END EN 04 -->

---

## Configurare 05 | Recognition of foreign criminal judgments

- URL /en/services/recognition-foreign-criminal-judgments
- Title tag: Recognition of Foreign Criminal Judgments in Romania
- Meta description: Need time served abroad taken into account in Romania? Check the recognition procedure, proof of detention and enforcement of a foreign sentence.

<!-- START EN 05 -->

# Recognition of foreign criminal judgments in Romania

Have you served time abroad that appears to be missing from a Romanian sentence calculation? Or has a Romanian court summoned you because another country wants a sentence enforced here?

Tell me what you need the Romanian authority to do. That determines which procedure to examine and which records to request first.

## What effect should the judgment have in Romania?

### You have a pending criminal case in Romania

I compare the facts and dates in both files. Offence names can differ across languages even when the proceedings concern the same conduct. The operative part of a judgment may leave out details that are clear from the reasons.

### You have already completed a sentence abroad

If you want credit for time spent in custody, look for official confirmation of the dates of detention and the status of the sentence. An expected release date alone cannot establish what you actually served.

### Another state wants Romania to enforce a sentence

I check whether the judgment is final and enforceable, what remains to be served and which certificate accompanied it. If you are still in custody abroad, see [transfer of sentenced persons to Romania](/en/services/prisoner-transfer-to-romania). If the authorities also issued a [European Arrest Warrant](/en/services/european-arrest-warrant), tell me when the surrender hearing is listed.

## Do you need to bring a separate application?

For legal effects other than enforcement of a custodial sentence in detention, Article 147 of Romanian Law No. 302/2004 provides two routes.

- **A separate application.** Under paragraph 1, the interested person or prosecutor may apply to the competent district court, subject to the applicable rules.
- **Recognition in existing proceedings.** Under paragraph 2, the prosecutor during the investigation or the court hearing the case may address recognition within those proceedings.

I check the applicable treaty, the purpose of recognition and whether any statutory exception applies before choosing a route.

## How do you prove time already served?

Suppose a prison certificate starts on the day of conviction, but police detained you several weeks earlier. I ask for the order covering the earlier period and confirmation of the file to which it relates. I then compare each interval with deductions already made in Romania.

Where Article 147(3) applies, the foreign state must confirm that the sentence was served in full or is treated as served. The actual period spent in detention matters for the deduction.

If an eligible period is missing from the Romanian record, I can check the procedure for [challenging enforcement](/en/services/sentence-enforcement-challenge).

## Which documents should you gather?

Start with the complete judgment, any appeal decision, confirmation of finality and the prison or release records. Before paying to translate a long file, ask a [criminal defense lawyer in Romania](/en) which parts the authority needs.

## Frequently asked questions

### Is the Romanian court deciding guilt again?

Recognition generally concerns the effect of an existing decision. If you want to contest the original conviction, we need to identify the remedies in the issuing country.

### Can a family member help?

Yes. A relative can help locate the court reference, release papers and correspondence. Obtaining confidential records may require specific authority.

### What if the countries have no treaty?

Article 147(4) provides for certain cases without a treaty. I check the intended legal effect and the statutory conditions before advising whether that exception applies.

## Contact - free initial assessment

Tell me the country of conviction, the outcome you need and whether you have a Romanian case number. See [international criminal law services](/en/services/international-criminal-law) for other requests involving two countries.

## Official resources

- [Romanian Ministry of Justice - international cooperation in criminal matters (Romanian)](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)
- [Recognition and enforcement of custodial sentences - Framework Decision 2008/909/JHA](https://eur-lex.europa.eu/eli/dec_framw/2008/909/oj/eng)

## Related services

- [Extradition](/en/services/extradition)
- [INTERPOL Red Notices](/en/services/interpol-red-notice)
- [Criminal defense for foreign nationals](/en/services/criminal-defense-foreigners)

<!-- END EN 05 -->

---

## Configurare 06 | Prisoner transfer to Romania

- URL /en/services/prisoner-transfer-to-romania
- Title tag: Prisoner Transfer to Romania | Bogdan Lamatic
- Meta description: Is a relative serving a prison sentence abroad? Check how to trace a transfer request, document family ties and verify the time left to serve.

<!-- START EN 06 -->

# Prisoner transfer to Romania

Is a family member serving a sentence abroad and asking to move closer to home? Start with the name of the prison, the country of conviction and the last written reply. I can check where the request stands and what the Romanian authorities still need.

## Who is dealing with the transfer?

### No application has been made

I check whether the judgment is final, how much of the sentence remains and what ties the person has to Romania. We can then identify the authority to approach and what the prisoner or family can ask it to do.

### The prison has registered a request

Ask for the date, reference number and recipient. A prison receipt shows where the request started. To find out whether it reached Romania, I look for the transmission date, the authority that sent it and any Romanian file number.

### A Romanian court has opened a case

I compare the judgment, the certificate or equivalent papers and the custody record. If the person has spent further time in prison since the certificate was issued, I check whether the court has current figures.

## What affects a transfer to Romania?

For EU cases, I examine the rules on recognition and enforcement of custodial sentences. For a sentence imposed outside the EU, I check which convention, protocol or bilateral agreement applies. Tell me the sentencing country even if the person has since moved to a different prison.

Evidence of a home, family support, language skills or work prospects can help explain how serving the sentence in Romania would support reintegration. If there is an expulsion order, I check its destination and effect.

If another country is seeking the person's return to face charges, you may need advice about [extradition](/en/services/extradition) instead.

## What can the family prepare?

- The judgment and any appeal ruling, with evidence of finality.
- The prison's contact details and all transfer correspondence.
- Confirmed dates of detention, including custody before conviction.
- Evidence of where the person would live after release and who could offer support.

If you only have a prison reference, a [criminal lawyer in Bucharest](/en) can help you identify which authority holds the missing records.

If a serious illness prevents continued imprisonment in Romania, ask what evidence is needed for [a temporary interruption](/en/services/interruption-of-sentence).

## How much time would remain?

I check the total sentence against detention already served in connection with it. In EU cases I also review whether any adaptation of the sentence is legally possible. A foreign estimate of early release may change under the rules applicable after transfer.

[Recognition of the foreign judgment](/en/services/recognition-foreign-criminal-judgments) and the physical move between prisons happen at different stages. Once the court has ruled, I check who is responsible for arranging the handover.

Once the Romanian prison has updated the record, use its figures to [estimate the parole thresholds](/en/services/parole).

## Frequently asked questions

### Can I request a transfer for my spouse?

You can gather records and ask for information. The prisoner's own participation and any required consent depend on the procedure. A relative's letter alone cannot secure a transfer.

### Can we choose a particular Romanian prison?

You can explain where the family lives and document difficulties with visits. A transfer to Romania does not guarantee placement in a particular prison.

### What if my relative is still awaiting trial?

This procedure concerns a final sentence. Tell me what custody order is in force so we can identify the appropriate route.

## Contact - free initial assessment

Tell me when the last reply arrived and which authority sent it. If you are unsure which procedure applies, see [cross-border criminal cases](/en/services/international-criminal-law).

## Official resources

- [Recognition and enforcement of custodial sentences - Framework Decision 2008/909/JHA](https://eur-lex.europa.eu/eli/dec_framw/2008/909/oj/eng)
- [Council of Europe - Convention on the Transfer of Sentenced Persons](https://rm.coe.int/1680079529)
- [Romanian Ministry of Justice - international cooperation in criminal matters (Romanian)](https://www.just.ro/cooperare-judiciara/cooperare-judiciara-internationala-in-materie-penala/)

## Related services

- [European Arrest Warrant](/en/services/european-arrest-warrant)
- [INTERPOL Red Notices](/en/services/interpol-red-notice)
- [Criminal defense for foreign nationals](/en/services/criminal-defense-foreigners)

<!-- END EN 06 -->

---

## Configurare 07 | Criminal defense for foreign nationals

- URL /en/services/criminal-defense-foreigners
- Title tag: Criminal Lawyer for Foreigners in Romania | Bogdan Lamatic
- Meta description: Summoned or detained in Romania? Find out how to ask for an interpreter in Romanian and speak to an English-speaking lawyer before questioning.

<!-- START EN 07 -->

# Criminal defense lawyer for foreign nationals in Romania

Have you received a Romanian police summons you cannot read? If you are due to be interviewed today, tell the officer which language you understand. Ask for an interpreter and a chance to speak to a lawyer before answering questions about the case.

Call me with the town, the name of the police station or prosecutor's office and the time you were given. We can discuss your case in English.

## What has happened?

### You received a summons

Look for the words “calitate” or “în calitate de”. A summons may describe you as a witness (martor), suspect (suspect), defendant (inculpat) or injured person (persoană vătămată). I can check your role before [a police or prosecution interview](/en/services/police-prosecutor-questioning).

### You have been detained

Ask where you are being taken. If you want your consulate informed, tell the authorities. When you reach me, say when you were detained and whether you have been told about [police custody in Romania](/en/services/police-custody-24-hours) or a request for [extradition](/en/services/extradition).

### You were stopped at the airport

I check whether the stop relates to a Romanian investigation, a travel restriction or a request from abroad. If an officer mentioned a [European Arrest Warrant](/en/services/european-arrest-warrant) or an [INTERPOL Red Notice](/en/services/interpol-red-notice), write down the country and reference number if available.

### You were the victim of a crime

If you are leaving Romania soon, we can identify evidence to preserve, arrange how you will receive correspondence and discuss [representation as an injured person](/en/services/victim-representation-in-criminal-cases).

If you are abroad, we can [review your Romanian notice online](/en/services/online-criminal-law-consultation) before you make travel arrangements.

## How do I ask for an interpreter in Romanian?

Show the officer this sentence and fill in the language you understand.

> Nu înțeleg suficient de bine limba română. Am nevoie de un interpret de limba ________. Doresc să discut cu un avocat înainte de audiere.

In English, this means “I do not understand Romanian well enough. I need an interpreter who speaks ________. I want to speak to a lawyer before the interview.”

## Which documents should I ask to have translated?

If you are a suspect or defendant who cannot understand the language of the proceedings, necessary interpretation is free. Essential documents can include a decision depriving you of liberty, the charge or indictment and the judgment.

Before you sign a statement, ask for the entire account to be read back in a language you understand. Point out any errors in names, dates or what you said and ask for them to be corrected.

If you have a Romanian court document but cannot identify the procedure, use this [guide to criminal trials and appeals](/en/services/criminal-court-defense) to find the next step.

## Frequently asked questions

### Can I leave Romania after my interview?

Check the written decision and any restrictions first. If you are under [judicial control](/en/services/judicial-control), I can review the geographical limits and whether you need permission to travel.

### Can my family call from another country?

Yes. Ask them to give your last known location, the time of your last call and any police or court reference. We can discuss what I need to contact you.

### Can I speak to a lawyer before travelling to Romania?

Yes. An [English-speaking criminal lawyer in Bucharest](/en) can review the summons with you and check what the authority expects. Do not assume a phone call changes your obligation to attend.

## Contact - free initial assessment

Tell me the interview time in Romania and which language you need. You can leave passport details out of the first message. For requests from abroad, see [international criminal law services](/en/services/international-criminal-law).

## Official resources

- [Right of access to a lawyer - Directive 2013/48/EU](https://eur-lex.europa.eu/eli/dir/2013/48/oj/eng)
- [Interpretation and translation - Directive 2010/64/EU](https://eur-lex.europa.eu/eli/dir/2010/64/oj/eng)

## Related services

- [Recognition of foreign criminal judgments](/en/services/recognition-foreign-criminal-judgments)
- [Prisoner transfer to Romania](/en/services/prisoner-transfer-to-romania)

<!-- END EN 07 -->

---

## Teste de acceptanță și raport către proprietar

- Verifică local și după publicare toate cele șapte URL-uri prin GET direct, fără cookie-uri și fără JavaScript. Cere HTTP 200 fără redirecționare, conținut complet, linkuri HTML, canonical propriu, 1 H1, 1 main, title și description unice. Verifică robots.txt, meta robots și X-Robots-Tag. Nu confunda indexabilitatea cu indexarea efectivă.
- Verifică în ambele sensuri cele 7 perechi EN/RO, inclusiv revenirea din browser, Open Graph, sitemap XML și ambele hărți HTML. Nu introduce referințe la /en/ cu slash final pentru homepage.
- Extrage din main, excluzând breadcrumbs, meniul și footerul, 42/42 legături orientate distincte între cele 7 pagini, inclusiv Related services. Raportează separat linkurile din paragrafe. Verifică 7/7 linkuri contextuale spre /en, cele 4 trimiteri din serviciile vechi și 7 destinații în caseta EN. Linkurile editoriale interne sunt fără nofollow, sponsored, UTM sau target blank. Pentru surse externe verifică manual destinațiile care blochează crawlerele.
- Verifică în Chromium cu Playwright la 390 și 1440 px, inclusiv meniu, footer, FAQ, telefon, WhatsApp, email, selector de limbă, lipsa suprapunerilor și focus. Nu expedia mesaje. Rulează axe-core. Verifică și paginile RO afectate de componente comune.
- Parsează JSON-LD la încărcare directă și la navigare SPA între servicii, /en/services, RO și înapoi. Validează cu Schema.org Validator și Google Rich Results Test dacă ai acces. Nu promite rezultate îmbogățite pentru Service. Rulează build complet, teste și verificări de tipuri. Păstrează conținutul celorlalte pagini.
- Raportează per adresă statusul live, canonical, perechea RO, H1, breadcrumb, schema, linkurile și orice test neexecutat. Nu raporta ca trecut un test omis.

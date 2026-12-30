# Lovable | Property crimes | EN

Implementează integral și publică pe https://avocatpenalbucuresti.ro cele zece pagini EN de mai jos, împreună cu două calculatoare, un chestionar și cele 10 descărcări EN. Folosește fluxul Netlify al paginilor Sentence enforcement and rehabilitation. Scopul este producția publică, indexabilă, fără pagini rămase în preview. Nu confirma publicarea dacă poți verifica numai buildul. Nu modifica domeniul, DNS-ul sau fluxul de deploy.

Citește până la final. Textele publice sunt în engleză. Păstrează paragrafele, etichetele și linkurile, fără rezumări. Nu publica analize, instrucțiuni, URL-uri de configurare ca text, comentarii, cod ori marcaje. Folosește cele 10 fișiere furnizate din assets ca atare. Dacă lipsesc, semnalează exact fișierul înainte de publicare, fără butoane fictive. Modulele de referință se găsesc în arhivă. Integrează-le o singură dată în componentele existente, cu tipurile proiectului.

## Interfața comună

- Reutilizează template-ul /en/services/criminal-appeal și ordinea elementelor interactive din pagina RO pereche. Un main, un H1. Primele două paragrafe sunt introducerea din hero. Urmează „Call now - +40 745 506 443” către tel:+40745506443 și „I handle your case personally”. Apoi blocul existent Lawyer Bogdan Lamatic cu fotografie, link /en/about și „Member of the Bucharest Bar since 2007”. Păstrează stilurile, butonul mobil și comportamentul comun. Fără statistici noi.
- Păstrează listele și linkurile din text. FAQ în acordeon accesibil cu toate cele trei răspunsuri prerandate. Ultimul H2 dinainte de Legal sources este CTA-ul personalizat. După paragraful său inserează o dată „The first phone call and preliminary review of your documents are free. I explain the fee for any further work before you decide.” Apoi „Call now - +40 745 506 443”, „Message me on WhatsApp” către https://wa.me/40745506443 și „Contact” către /en/contact. Nu precompleta mesaje cu informații din instrumente.
- Sub surse adaugă „This page provides general information about Romanian law. The applicable procedure and deadlines depend on your documents.” Apoi lista Related services din text, o singură dată. Pe pilon toate serviciile apar contextual.
- În hero, sub profil, adaugă numai scurtăturile care au o țintă pe pagina curentă. „Check the sentencing range” (#calculator) pe 01 și 02, „Theft or aggravated theft?” (#theft-guide) pe 01 și „Download a complaint form” (#complaint-form) pe 01, 04, 06, 07, 09. Linkuri discrete cu scroll-margin-top și focus pe titlul vizat. Niciun salt nu pornește calculul sau descărcarea. Nu adăuga generator, formular de colectare sau linkuri către generatorul RO.
- Folosește ortografia americană în textele noi. Păstrează exact URL-urile existente, inclusiv licence. Folosește tipografia site-ului, fără linii lungi în cod. Fiecare bloc START EN / END EN este conținut vizibil, fără delimitatori. Antetul tehnic conține URL relativ, title și meta description, fără sufix suplimentar. Primul titlu din bloc este H1. Transformă Markdown în HTML semantic și păstrează numerele de articol, exponenții și tabelele. Fără prefixe tehnice în pagină.

## Caseta și meniul

În /en/services, la „Other criminal cases”, imediat după „Violent Crime Defense Lawyer” și înainte de „Professional negligence and malpractice”, montează o singură casetă. Copiază aspectul casetei RO din /servicii pentru Infracțiuni contra patrimoniului. Link pe H3 către pilon, descriere și nouă bullets cu a href în HTML inițial. Două coloane dacă este loc, una pe mobil. Dacă template-ul are un link final către pilon, elimină dublura numai din această casetă.

### [Property crimes](/en/services/property-crimes)

Check the allegation, preserve evidence and find English complaint forms for incidents involving property in Romania.

- [Theft and aggravated theft](/en/services/theft)
- [Taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle)
- [Robbery and aggravated robbery](/en/services/robbery)
- [Criminal breach of trust](/en/services/breach-of-trust)
- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Criminal damage to property](/en/services/criminal-damage)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Keeping found property](/en/services/keeping-found-property)
- [Fraudulent management of assets](/en/services/fraudulent-management)

În meniul Services EN pe desktop și pe mobil și în footer EN, inserează o singură dată „Property crimes” după „Violent Crime Defense Lawyer”, cu link /en/services/property-crimes. Nu lista aici subpaginile. Menține activă categoria pe toate cele zece rute. Păstrează listele RO. Verifică separat navigarea prin tastatură, touch, scroll, Escape și accesul la ultima opțiune.

## Rute și etichete

| ID | Etichetă | RO | EN |
|---|---|---|---|
| 00 | Property crimes | /servicii/infractiuni-contra-patrimoniului | /en/services/property-crimes |
| 01 | Theft and aggravated theft | /servicii/furt | /en/services/theft |
| 02 | Taking a vehicle without consent | /servicii/furt-in-scop-de-folosinta | /en/services/unauthorized-use-of-a-vehicle |
| 03 | Robbery and aggravated robbery | /servicii/talharie | /en/services/robbery |
| 04 | Criminal breach of trust | /servicii/abuz-de-incredere | /en/services/breach-of-trust |
| 05 | Receiving stolen goods | /servicii/tainuire | /en/services/receiving-stolen-goods |
| 06 | Criminal damage to property | /servicii/distrugere | /en/services/criminal-damage |
| 07 | Unlawful occupation of land | /servicii/tulburare-de-posesie | /en/services/disturbance-of-possession |
| 08 | Keeping found property | /servicii/insusirea-bunului-gasit | /en/services/keeping-found-property |
| 09 | Fraudulent management of assets | /servicii/gestiune-frauduloasa | /en/services/fraudulent-management |

- Înregistrează cele zece perechi în registrul comun, routeMap, langPairs, prerender, build, head, selector și sitemap. Fără slash final. Păstrează paginile RO intacte în afara asocierilor de limbă. Nu modifica modelele originale sau calculatoarele RO. Selectorul trebuie să facă toate cele 20 de comutări direct între perechi.
- Canonical absolut propriu pe fiecare pagină. hreflang ro și en reciproce, inclusiv propria versiune, x-default către corespondentul RO. html lang=en pe EN, lang=ro pe RO. Păstrează OG, Twitter, imaginea reală, fără meta keywords. Nu folosi URL-uri englezești ale instrumentelor ca pagini independente în index.
- Breadcrumbs vizibile identice cu BreadcrumbList. Home (/en), Services (/en/services), Property crimes (00), apoi eticheta copilului. Pe pilon oprește traseul la categorie. Ultimul element este pagina curentă.
- Un singur script JSON-LD în head în sursa inițială și după navigare. Reutilizează WebPage #webpage (inLanguage en, url, name, description, isPartOf, breadcrumb, mainEntity), Service #service (name conform tabelului, description, url, provider), BreadcrumbList #breadcrumb cu poziții consecutive. Păstrează WebSite https://avocatpenalbucuresti.ro/#website, LegalService https://avocatpenalbucuresti.ro/#legalservice și Person https://avocatpenalbucuresti.ro/despre-mine#person, numele și aliasurile existente. Provider este cabinetul. Fără FAQPage, rating, recenzii sau ofertă de reprezentare gratuită. Instrumentele rămân componente ale paginii de serviciu. Curăță graful la navigare SPA.
- Include paginile în /en/services și ItemList, /harta-site în English Pages cu lang=en, /en/sitemap și ambele ItemList corespunzătoare, sitemap.xml cu lastmod real. Dacă baza nu s-a schimbat, /en/services trece de la 86 la 96, /harta-site de la 208 la 218, /en/sitemap de la 105 la 115, XML de la 209 la 219. Recalculează după rutele reale și filtrele fiecărei hărți, fără valori codificate manual. Nu adăuga în XML fișiere, hash-uri sau iframe-uri.
- Inserează la sfârșitul secțiunilor următoare, înainte de următorul H2, câte un paragraf. Păstrează ancorele Markdown drept linkuri HTML. Dacă headingul s-a schimbat, caută secțiunea echivalentă. Nu dubla linkul dacă fraza există deja.

## 15 linkuri contextuale din pagini existente

Folosește următoarele paragrafe pe pagina EN indicată, la finalul secțiunii H2 dintre ghilimele. Fără modificări de sens, fără înlocuirea altui paragraf. Pentru secțiunile cu două destinații păstrează ambele ancore.

- /en/services/police-prosecutor-questioning, „Situations where I intervene most often” — If police ask how an item came into your hands, check the differences between [property crimes in Romania](/en/services/property-crimes) before the interview.
- /en/services/criminal-investigation, „What I do for you during the criminal investigation phase” — In a [theft investigation](/en/services/theft), I can request footage covering the period before the item disappeared as well as the minutes that followed.
- /en/services/driving-without-a-licence, „What I review immediately in these cases” — If the owner also disputes permission to use the vehicle, I check the separate allegation of [taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle).
- /en/services/assault-and-bodily-injury, „What I check first” — If someone took property during the incident, the timing and purpose of the force can matter to a possible [robbery charge](/en/services/robbery).
- /en/services/offenses-against-persons, „Types of cases I defend” — A threat used to keep an item or escape after taking it can also raise a question of [robbery](/en/services/robbery).
- /en/services/fraud-and-deception, „What I review in a deception file” — If the item was handed over for a specific purpose and the dispute arose later, I check whether [criminal breach of trust](/en/services/breach-of-trust) is relevant.
- /en/services/money-laundering-and-asset-concealment, „“Asset concealment” vs other offenses” — For a secondhand purchase, the circumstances at the time of payment can be central to an allegation of [receiving stolen goods](/en/services/receiving-stolen-goods).
- /en/services/victim-representation-in-criminal-cases, „Cases I take” — If a fence was taken down and someone occupied part of your plot, document the [damage to the fence](/en/services/criminal-damage) separately from the [occupation of the land](/en/services/disturbance-of-possession).
- /en/services/fraud-and-deception, „What documents you should send me” — If money reached your account unexpectedly, keep the bank’s response and check the rules on [property received by mistake](/en/services/keeping-found-property).
- /en/services/embezzlement, „What I review immediately in an embezzlement file” — If the alleged loss arose from a management decision, I also examine the duties relevant to [fraudulent management of assets](/en/services/fraudulent-management).
- /en/services/pre-trial-detention, „What I analyse when detention is requested” — In an [aggravated theft case](/en/services/theft), I review the circumstances relied on for the charge separately from the reasons given for detention.
- /en/services/police-custody-24-hours, „What to tell me when you call about a detention” — If the allegation involves [robbery](/en/services/robbery), tell me whether anyone was injured and where the incident was recorded.
- /en/services/embezzlement, „What documents you should send me” — For other [property crime allegations](/en/services/property-crimes), keep any records showing who controlled the assets and when responsibility changed.
- /en/services/victim-representation-in-criminal-cases, „How I help | Method of work” — If someone refuses to return an item you entrusted to them, the [breach of trust complaint form](/en/services/breach-of-trust) can help you organize the dates and supporting records.

## Calculatoare și chestionar

Importă property.mjs din rădăcina arhivei sau transpune-l fidel în TypeScript. Reutilizează componentele vizuale RO. Nu înlocui motorul RO. Fișierul test.mjs este numai pentru teste. Nu publica marcajele {{CALC}}, {{GUIDE}} sau instrucțiunile.

1. În loc de {{CALC}} folosește H2 anterior cu id calculator. Pe 01 mode='normal' fix, legend „Article 228 or 229 without Article 230”. Pe 02 mode='vehicle' fix, legend „Article 230(1) with Article 228 or 229”. Select „Underlying provision in your document”, implicit „Choose an article and paragraph”, apoi bases în ordine, apoi „Not sure / other provision” cu valoare alt. Pentru alin. (2) al art. 230 nu calcula.
2. Afișează checks în ordine, cinci grupuri fieldset și legend. În ambele instrumente folosește „Yes”, „No”, „Not sure” mapate la true, false, null. Nicio opțiune implicită. Omisiunea rămâne undefined. „Calculate range” apelează calculate({base,mode,answers}). Afișează o dată message integral, cu alternativa amenzii numai la baza 228. La manual ascunde complet cifrele anterioare. Notă permanentă „This tool shows the statutory range for one completed offense committed by an adult. It cannot predict your sentence or account for other sentencing rules.”
3. În loc de {{GUIDE}} pe 01 setează id theft-guide pe H2 precedent, afișează questions în ordinea din modul, câte un grup de trei opțiuni cu cheie proprie. „Check the circumstances” apelează guide(object) cu cele nouă chei. Afișează message și doar pentru alternative construiește linkul din label și /en/services/ urmat de slug. Nu completa automat calculatorul și nu atribui vinovăție.
4. Ambele au „Start over” cu resetare independentă, focus la primul control, aria-live polite pentru rezultat, etichete asociate, tab și focus vizibil. Orice editare elimină rezultatul vechi. La schimbarea limbii sau paginii golește starea. Fără persistență, parametri URL, cookies, trimitere la server, loguri sau evenimente pentru răspunsuri și rezultate.
5. Rulează node test.mjs. În UI verifică în ordine 228, 229(1), (2), (3). Pentru 01 așteptăm 6–36, 12–60, 24–84 și 36–120 luni. Pentru 02 așteptăm 4–24, 8–40, 16–56 și 24–80 luni. Textul exprimă anii și lunile. Verifică fiecare răspuns negativ, nesigur, lipsă, pragul strict peste RON 2.000.000, articol necunoscut, resetare, fără cumul sau dublă reducere. La chestionar testează cazul de bază, toate cele trei alineate separat și combinate, lipsurile, contradicțiile și cele patru destinații.

## Documentele pentru descărcare

Copiază conținutul assets/ din ZIP în public/documente/plangeri/en/ fără redenumire sau reconversie. Păstrează fișierele RO. H2 pentru model primește id complaint-form. Linkurile Word și PDF din text devin butoane a href cu download și numele complet. Adaugă etichetă accesibilă începând cu textul vizibil, urmat de numele modelului. Nu adăuga alt CTA de descărcare după click.

Servește cele zece adrese înainte de fallback SPA, HTTP 200 direct, Content-Disposition attachment cu filename corect, X-Robots-Tag noindex numai pe documente, application/pdf sau application/vnd.openxmlformats-officedocument.wordprocessingml.document. Permite accesul crawlerului pentru citirea antetului. Verifică SHA-256 față de manifest.txt pentru fiecare răspuns complet. Manifestul și modulele de test nu devin pagini publice. Documentele sunt modele completabile local. Nu susține că folosirea lor depune automat plângerea și nu impune traducerea în română drept condiție universală.

## Recepția implementării

- Verifică sursele legislative la lansare. Semnalează orice diferență pentru Bogdan. Nu atribui o dată ori o aprobare profesională fictivă. Păstrează toate calificările privind termenul și sensul art. 289 alin. (11).
- Folosește URL-uri HTTPS absolute pentru canonical propriu, og:url, hreflang, schema și sitemap. Păstrează title și description individuale. Generează WebPage și Service cu referințe reciproce prin @id. Fără metadate rămase de la articolul anterior. Verifică Schema.org Validator și Google Rich Results Test pentru breadcrumbs când sunt accesibile.
- Include doar cele zece pagini HTML noi. /servicii rămâne la 96 dacă baza este neschimbată. Construiește ItemList după ordinea reală, titlul casetei înainte de copii, poziții de la 1 fără dubluri. În /harta-site sunt toate adresele XML minus adresa proprie. În /en/sitemap păstrează convenția de filtrare EN. Pune alternates reciproce și în XML conform componentelor existente.
- Compară sursa inițială fără JS cu DOM după navigare. Verifică 10 URL-uri cu HTTP 200 direct, index,follow, un main, H1 unic, 30 FAQ, 10 linkuri editoriale la /en și 90 de perechi direcționate între servicii prin conținut și Related services. Exclude meniul, breadcrumbs și footerul din numărătoare. Verifică și cele 15 ancore din pagini vechi. Nicio dublură de pilon în footer sau meniu vizibil.
- Rulează build, prerender, verificarea tipurilor, axe-core și Playwright Chromium la 390 și 1440 px. Testează caseta, meniurile, formularul de contact fără trimitere, CTA telefon și WhatsApp, legăturile, tabela pe mobil, scroll, browser back, ambele calculatoare, chestionarul și descărcările prin click. Verifică PDF-urile cu trei pagini, semnătura pe ultima, fără spații goale suplimentare, și deschide DOCX. La editarea Word numărul de pagini poate crește.
- După publicare repetă pe domeniul principal. Raportează separat buildul și verificările live, cu URL, HTTP, canonical, hreflang, H1, JSON-LD, status sitemap și linkuri per pagină. Enumeră omisiunile. Nu declara indexarea în Google pe baza accesibilității.

## Paginile finale

---

### EN 00 | Property crimes

- /en/services/property-crimes
- Property crime lawyer in Bucharest, Romania - Bogdan Lamatic
- Facing a Romanian property investigation or reporting a loss from abroad? Find the right procedure, evidence to preserve and English complaint templates.

START EN 00

# Property crime lawyer in Bucharest, Romania

A phone goes missing in a hotel. A customer keeps a rental car. A company director sells equipment below its book value. The first question I ask in each case is who had control of the property and what they were allowed to do with it.

I’m [Bogdan Lamatic, a criminal defense lawyer in Bucharest](/en). I can review a Romanian summons with you in English, prepare you for questioning or help you report a loss and seek compensation.

## Which situation describes yours?

### Property was taken without permission

If someone took an item from a bag, shop or building, start with [theft and aggravated theft](/en/services/theft). Keep the receipt or serial number and identify the shortest possible time window for checking security footage.

If the allegation is that someone took a car just to drive it, see [taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle). If an item was lost or delivered to the wrong address, the rules on [keeping found property](/en/services/keeping-found-property) may apply instead.

### Someone used force or made a threat

Tell me what happened immediately before and after the item changed hands. Even force used to escape after taking property can be relevant to [robbery](/en/services/robbery).

### You handed the item over voluntarily

If you lent someone equipment and they refused to return it, check [criminal breach of trust](/en/services/breach-of-trust). If you transferred money because someone misrepresented a fact, keep the statements made before payment for a possible [fraud investigation](/en/services/fraud-and-deception).

Where a person responsible for managing or safeguarding assets caused a loss, I examine their duties and the transaction for possible [fraudulent management](/en/services/fraudulent-management).

### Your property was damaged or someone occupied your land

For [criminal damage](/en/services/criminal-damage), preserve evidence of the condition before repairs. If a neighbor moved boundary markers and took over part of your plot, read about [unlawful occupation of land](/en/services/disturbance-of-possession).

### Police traced an item to you

If you bought the item secondhand, save the listing and the seller’s messages. Romanian law classifies [receiving stolen goods](/en/services/receiving-stolen-goods) as an offense against the administration of justice. I cover it here because the purchase often comes to light during a theft investigation.

## What should you do before leaving Romania?

Get the name of the police unit, the reference number and a reliable address for future correspondence. If a hotel or store holds footage, ask promptly for its preservation. The operator may have to provide it directly to investigators.

If you have a summons, check whether you are listed as a witness, injured party, suspect or defendant. Before a [police or prosecutor interview](/en/services/police-prosecutor-questioning), I can explain what that role means and help you request an interpreter.

## How do you claim compensation?

Keep separate records of the property recovered and any remaining loss. To [claim compensation in criminal proceedings](/en/services/victim-representation-in-criminal-cases), identify the type and amount of the claim, reasons and evidence. Under Article 20, the usual deadline to join as a civil party is before the trial court begins the judicial inquiry. Mentioning a loss in a police report may be insufficient.

## Frequently asked questions

### Can I report a crime in English?

If you do not speak or understand Romanian, Article 289(11) allows you to make a complaint in a language you understand. When filing, you can also request a translation of any summons.

### Do I have three months to report every property crime?

No. The three-month rule generally applies when the law specifically requires a prior complaint from the injured party. It usually starts when that person learns of the act. Special rules apply in some cases.

### Can you help if I am already abroad?

I can review a notice, check what the authority requires and explain which steps can be taken through a representative. Do not assume that appointing a lawyer excuses personal attendance.

## What document or deadline are you dealing with?

Tell me where the incident happened, what property is involved and whether anyone has given you a date to attend. I can then explain what needs attention first.

## Legal sources

- [Romanian Criminal Code, Articles 228, 229, 230, 231, 233, 238, 242, 243, 244, 253, 256, 270 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 20, 289, 295, 296 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

END EN 00

---

### EN 01 | Theft and aggravated theft

- /en/services/theft
- Theft lawyer in Romania - Theft penalties and calculator
- Check Romanian theft and aggravated theft penalties, shoplifting allegations and security tags. Use the sentencing range calculator or download a complaint form.

START EN 01

# Theft and aggravated theft lawyer in Romania

Were you stopped at a self-checkout in Bucharest or asked to explain why an item was in your luggage? Check whether the police paperwork mentions Article 228 or a specific paragraph of Article 229. The distinction affects the sentencing range.

As a [criminal defense lawyer in Bucharest](/en), I can review the accusation and the evidence before your first statement. If an item was taken from you, there is an English complaint template below.

## What makes theft aggravated in Romania?

Article 228 concerns taking movable property from another person’s possession or custody without consent, intending to appropriate it unlawfully. I look at what the person believed they were entitled to take, who controlled the item and whether anyone gave permission.

Article 229 covers specific circumstances. An inexpensive product can be the subject of aggravated theft. A high price alone does not establish an aggravating circumstance under Article 229.

## What are the penalties for theft?

| Romanian Criminal Code | Examples | Basic penalty |
|---|---|---|
| Article 228 | Theft without an Article 229 circumstance | 6 months to 3 years in prison or a criminal fine |
| Article 229(1) | At night, on public transport, by breaking in or by disabling a security system | 1 to 5 years in prison |
| Article 229(2) | Through unlawful entry into a home or professional premises, or while carrying a weapon | 2 to 7 years in prison |
| Article 229(3) | Certain infrastructure assets, including specified components of electricity networks | 3 to 10 years in prison |

These examples are not exhaustive. For Articles 228 and 229, material loss exceeding RON 2,000,000 increases the statutory limits by half under Articles 183 and 256¹. The calculator excludes that situation.

## Theft sentencing range calculator

Use the paragraph shown in the document. If it cites Article 228 together with Article 229, select the relevant paragraph of Article 229. If Article 230(1) also appears, use the [vehicle calculator](/en/services/unauthorized-use-of-a-vehicle).

{{CALC}}

## Is it theft or aggravated theft?

Answer using the facts you know. This guide identifies questions to check against the evidence. It cannot determine guilt or select the charge for you.

{{GUIDE}}

## First shoplifting allegation in Romania

If a product did not appear on the receipt, keep the receipt, payment record and any message from the checkout terminal. The position of the item in the cart, the sequence of scans and what you did when the machine gave an error may help explain the omission.

I would ask for footage covering the scanning process as well as the exit. If a security tag was removed or broken, I check the device and how it was attached. Romania’s High Court addressed that method of theft in Decision 6/2020 under Article 229(1)(e).

If it is alleged that you entered a shop unlawfully or remained there after closing, I also examine the allegation of theft involving unlawful entry into professional premises, under Article 229(2)(b). In Decision 36/2024, the High Court of Cassation and Justice held that commercial premises serving as a place of business of a legal entity are professional premises if corporate private life is conducted there.

Having no prior convictions does not guarantee a fine or dismissal. Before [police questioning](/en/services/police-prosecutor-questioning), check the exact allegation and request an interpreter if needed.

## When might a different offense apply?

Force used to keep the item or escape can raise a [robbery](/en/services/robbery) issue. Where the item was handed over for a particular purpose, check [breach of trust](/en/services/breach-of-trust). A genuinely lost object may fall under the rules on [found property](/en/services/keeping-found-property).

## English theft complaint template

List the serial number, last confirmed location and who had access. If the person is unknown, say so. Where Article 231 applies, check the prior complaint requirement promptly.

[Download Word](/documente/plangeri/en/theft-complaint.docx) · [Download PDF](/documente/plangeri/en/theft-complaint.pdf)

This English template does not file a complaint for you. If you do not speak or understand Romanian, Article 289(11) allows you to make a complaint in a language you understand. You can request a translation of any summons when you file.

## Frequently asked questions

### Can I steal something I own?

Yes. Article 228(2) can apply even to a wholly or partly owned item if another person lawfully possesses or holds it. Taking back a rented car without permission is one situation worth reviewing.

### Does paying the store end the case?

Payment and legal reconciliation have different effects. Article 231(2) permits reconciliation for Articles 228 and 230 subject to Article 159. It does not list Article 229. Withdrawal of a required prior complaint is a separate question.

### What if the allegation involves family or a houseguest?

Article 231(1) covers specified family, guardianship, shared household and hosting arrangements. A prior complaint may be required. The usual three months run from learning of the act, subject to special rules.

## What did the police or store give you?

Tell me the article number, the date of the next interview and whether a recording exists. I can check the allegation against the other [property offenses under Romanian law](/en/services/property-crimes).

## Legal sources

- [Romanian Criminal Code, Articles 158, 159, 183, 228, 229, 230, 231, 232, 256¹ (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 289, 295, 296 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)
- [High Court of Cassation and Justice, Decision 6/2020 on security devices (Romanian)](https://justify.ro/jurisprudenta/ril/6-2020)
- [High Court of Cassation and Justice, Decision 36/2024 on the concept of professional premises (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/286647)

## Related services

- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Criminal damage to property](/en/services/criminal-damage)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Fraudulent management of assets](/en/services/fraudulent-management)

END EN 01

---

### EN 02 | Taking a vehicle without consent

- /en/services/unauthorized-use-of-a-vehicle
- Taking a vehicle without consent in Romania - Article 230
- Check the Romanian rules on taking a vehicle for temporary use, how permission is proved and how the one-third reduction affects prison terms.

START EN 02

# Taking a vehicle without consent in Romania

Someone gives you the keys to move a car across a parking lot. You drive it to another town and return it that evening. The keys show you had access. The messages about the trip may show how far permission extended.

As a [criminal lawyer in Bucharest](/en), I check what was agreed before the vehicle moved, who could authorize its use and what the person intended at that point.

## What does Article 230(1) cover?

The Romanian term is furt în scop de folosință. The allegation is that a vehicle was taken for unauthorized use. The prosecution must still establish the underlying taking. A plan to bring the vehicle back may explain the purpose without making the journey lawful.

Where the alleged intention was to keep or sell the vehicle, I examine the evidence for [theft or aggravated theft](/en/services/theft). Where possession was already entrusted under a rental or loan agreement, [breach of trust](/en/services/breach-of-trust) may be relevant. A late rental return alone does not settle the issue.

## How can you show permission?

- Keep the entire conversation about the keys, including any later change of plan.
- Identify who was authorized to approve trips under the rental contract or employer’s policy.
- Preserve pickup and return records, GPS data you can lawfully access, toll receipts and fuel purchases.
- Record when the owner asked for the car back and what happened next.

For a company vehicle, I compare the written policy with earlier trips authorized by the same manager. For a family car, I check the actual living arrangements and whether Article 231 requires a prior complaint.

## Calculate the prison term range under Article 230(1)

The law reduces both limits of the underlying range by one third. For Article 228 the result is 4 months to 2 years, with a criminal fine also possible. For Article 229(1), the result is 8 months to 3 years and 4 months.

Select the underlying article cited alongside Article 230(1). If the document only mentions Article 230, ask which provision applies before using this tool.

{{CALC}}

## What if there was a collision or a license issue?

I check where the vehicle was driven, the driver’s entitlement and the records of any damage. [Driving without a valid license](/en/services/driving-without-a-licence) requires a separate assessment. An accident also needs to be distinguished from [criminal damage](/en/services/criminal-damage). The calculator does not combine offenses.

## Frequently asked questions

### Is returning the car a defense?

The time and manner of return may support your account of the original purpose. They do not prove that the owner consented.

### Is this the same as a UK taking-without-consent charge?

The English wording describes the situation. The Romanian authority must apply the requirements of Romanian law. Check the articles in your paperwork before relying on advice about another country.

### Why does my notice mention a communications device?

Article 230(2) also covers unauthorized use of another person’s communications terminal or use of a terminal unlawfully connected to a network, where loss results. The vehicle calculator excludes this situation.

## Who authorized the journey?

Tell me what the person handing over the keys said and whether any restrictions were recorded. I can review the trip in the context of a Romanian [property crime investigation](/en/services/property-crimes).

## Legal sources

- [Romanian Criminal Code, Articles 159, 228, 229, 230, 231, 238, 335 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 289, 295, 296 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Robbery and aggravated robbery](/en/services/robbery)
- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Keeping found property](/en/services/keeping-found-property)
- [Fraudulent management of assets](/en/services/fraudulent-management)

END EN 02

---

### EN 03 | Robbery and aggravated robbery

- /en/services/robbery
- Robbery lawyer in Bucharest - Romanian robbery penalties
- Find out when force after a theft can lead to robbery charges in Romania, which evidence matters and what to do before a police interview.

START EN 03

# Robbery and aggravated robbery lawyer in Bucharest

A store employee says a customer pushed past them after taking goods. The defense says the customer had already put the goods down and was trying to leave. A few seconds of footage may change how the incident is understood.

I’m a [criminal defense lawyer in Bucharest](/en). I help people accused of robbery and people injured during a taking understand what evidence to secure and what to expect at questioning.

## When does theft become robbery?

Under Article 233, robbery involves [theft](/en/services/theft) using violence, threats or a means of rendering the victim unconscious or unable to defend themselves. The same methods used after a theft can also qualify when used to retain the property, remove traces or escape.

I reconstruct three moments. Who had the item before the confrontation? What words or physical actions followed? What was the purpose of that conduct? An argument near the scene does not by itself establish the required connection.

## How serious is the allegation?

- Article 233 carries 2 to 7 years in prison.
- Article 234(1) carries 3 to 10 years. Examples include using a weapon, acting at night or exploiting the victim’s obvious vulnerability.
- Article 234(2) and (3) carry 5 to 12 years, including specified infrastructure property and bodily injury in the statutory sense.
- Under Article 236, robbery resulting in death carries 7 to 18 years.

These penalties also include disqualification from certain rights. For Articles 233 and 234, material loss exceeding RON 2,000,000 increases the statutory limits by half.

## What if several people were present?

I separate each person’s movements and words. Someone who drove the group, someone who used force and someone who later received an item may face very different allegations. The timing of an agreement can distinguish participation from [receiving stolen goods](/en/services/receiving-stolen-goods).

If the prosecutor seeks [pre-trial detention](/en/services/pre-trial-detention), tell me the hearing time and court immediately. I can review the grounds relied on for detention separately from the evidence about the incident.

## What if you were attacked?

Get to safety and seek medical care. If there is immediate danger in Romania, call 112. Once safe, note the route, camera locations, missing items and witnesses. Keep medical records and receipts for a possible [compensation claim](/en/services/victim-representation-in-criminal-cases).

## Frequently asked questions

### Is a weapon necessary?

No. A threat alone can be relevant if used for one of the purposes in Article 233. Tell me the words used and what happened immediately afterward.

### Is every injury aggravated robbery?

No. Article 234(3) requires the legally defined consequence. Medical records, forensic findings and causation matter.

### Does returning the property close the case?

No automatic closure follows. The return may affect the outstanding loss. The allegation about force still needs separate investigation.

## Is someone in custody?

Give me the police unit, the time the person was taken into custody and any hearing details. I can explain the immediate steps and how the case differs from other [property crime cases](/en/services/property-crimes).

## Legal sources

- [Romanian Criminal Code, Articles 183, 194, 233, 234, 236, 237, 256¹ (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 20, 81, 289 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle)
- [Criminal breach of trust](/en/services/breach-of-trust)
- [Criminal damage to property](/en/services/criminal-damage)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Keeping found property](/en/services/keeping-found-property)
- [Fraudulent management of assets](/en/services/fraudulent-management)

END EN 03

---

### EN 04 | Criminal breach of trust

- /en/services/breach-of-trust
- Criminal breach of trust in Romania - Article 238
- Was a vehicle or another item entrusted to someone who now refuses to return it? Check the complaint deadline and download an English template.

START EN 04

# Criminal breach of trust in Romania

You left equipment with a contractor in Bucharest. The job ended, but the contractor says the equipment will stay there until a disputed invoice is paid. Before deciding whether to complain, I would check the handover agreement and the reason given for keeping it.

As a [criminal lawyer in Bucharest](/en), I review both the evidence of entrustment and the explanation for what happened afterward. If you have received a demand for return, preserve it together with your reply.

## What does Article 238 require?

The Romanian offense of abuz de încredere concerns movable property belonging to another person, entrusted under a legal arrangement for a specific purpose. It covers unlawful appropriation, use or disposal of the item, as well as a refusal to return it. The penalty is 3 months to 2 years in prison or a criminal fine.

A dispute over a loan of money can be different from a dispute over an identifiable item. I check whether the agreement required return of the very same object, whether a right to retain it is claimed and when the duty to return arose.

## How did the person obtain the item?

- If someone took it without permission, check [theft](/en/services/theft). For a vehicle taken only for temporary use, see [Article 230](/en/services/unauthorized-use-of-a-vehicle).
- If an untrue statement induced the handover, preserve the communications from before it for a possible [fraud case](/en/services/fraud-and-deception).
- If the person was responsible for managing or safeguarding assets, the issue may be [fraudulent management](/en/services/fraudulent-management).

## When should you make a prior complaint?

Article 238 requires a prior complaint from the injured party. The usual period is three months from learning of the act. Record the agreed return date, each demand, the first clear refusal and any earlier discovery of a sale or misuse. Sending another demand does not automatically restart the period.

If you are abroad, keep the full message history with dates and time zones. Check the deadline before waiting for a courier receipt or another round of negotiations.

## English breach of trust complaint template

Identify the item, purpose of the handover, permitted use, return arrangements and response. Quote exact words where possible. If no demand was made, describe the conduct you actually discovered.

[Download Word](/documente/plangeri/en/breach-of-trust-complaint.docx) · [Download PDF](/documente/plangeri/en/breach-of-trust-complaint.pdf)

This English template does not file a complaint for you. If you do not speak or understand Romanian, Article 289(11) allows you to make a complaint in a language you understand. You can request a translation of any summons when you file.

## Frequently asked questions

### Can I complain without a written contract?

Messages, delivery records and witnesses may help establish the arrangement. Identify who heard the terms and who saw the handover.

### Does a missed return date prove a refusal?

A delay may have several explanations. I review any extension, request for collection, dispute over charges and the person’s ability to return the item.

### What if I have already returned the property?

Keep a dated acknowledgment of receipt, photographs of its condition and any record of outstanding claims. Return does not automatically end the proceedings.

## What was the item entrusted for?

Tell me what was agreed at handover and what changed. I can check the complaint deadline and whether another [property offense](/en/services/property-crimes) better fits the facts.

## Legal sources

- [Romanian Criminal Code, Articles 158, 238, 244 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 289, 295, 296 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Robbery and aggravated robbery](/en/services/robbery)
- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Criminal damage to property](/en/services/criminal-damage)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Keeping found property](/en/services/keeping-found-property)

END EN 04

---

### EN 05 | Receiving stolen goods

- /en/services/receiving-stolen-goods
- Receiving stolen goods in Romania - Article 270 defense
- Police traced a phone or vehicle to you after a purchase? Learn what Romanian investigators look for and which records to preserve before questioning.

START EN 05

# Receiving stolen goods in Romania

Police contact you about the serial number of a laptop you bought through a marketplace. You have the payment receipt, but the listing is gone. The first records I would look for are the original listing notification, seller profile and messages from before payment.

As a [criminal defense lawyer in Bucharest](/en), I help establish what you knew when you received the item and whether anything you did later needs a separate explanation.

## What does tăinuire mean?

Article 270 covers receiving, acquiring or transforming an item, or helping someone dispose of it, where the person knew or foresaw from the concrete circumstances that it came from conduct prohibited by criminal law. Knowing the exact underlying act is unnecessary.

Although it often arises in [property crime investigations](/en/services/property-crimes), Romanian law classifies this as an offense against the administration of justice. The underlying offense may be [theft](/en/services/theft), robbery or another criminal act.

## What did you know when you bought the item?

A low price is one piece of evidence. A damaged device sold below retail with photographs of the defect presents different questions from a sealed device with an altered serial number and an unexplained demand for immediate cash.

I compare the price with similar listings at the time, the seller’s explanation, any invoice or warranty, and whether the identifiers matched. Keep the original file rather than relying exclusively on a cropped screenshot.

If you later learned of a possible theft, preserve the message and record what you did next. Do not remove identifiers or arrange a resale while the item’s status is disputed.

## When can an earlier promise change the charge?

A promise made before or during the original offense to conceal the goods can amount to complicity under Article 48(2), even if the promise was never fulfilled. I check the timing of the first contact with the seller and what was actually agreed.

If the allegation concerns a chain of transfers intended to disguise criminal proceeds, I review the separate requirements for [money laundering](/en/services/money-laundering-and-asset-concealment).

## Frequently asked questions

### What penalty does Article 270 carry?

The range is 1 to 5 years in prison or a criminal fine. The sentence imposed cannot exceed the penalty provided by law for the underlying perpetrator’s act.

### What if the seller is a family member?

Article 270(3) provides that a family member’s act of receiving or concealing the property is not punishable. I check the statutory family relationship with the original offender and whether any separate participation is alleged.

### Can I be questioned even if I am an innocent buyer?

Yes. Ask what procedural role you have before the [police interview](/en/services/police-prosecutor-questioning). If the item is taken, request a record showing its condition and identifiers.

## When did you first hear the item might be stolen?

Tell me the purchase date, payment method and date of the first warning. Those three points help separate the circumstances of purchase from later events.

## Legal sources

- [Romanian Criminal Code, Articles 48, 177, 270 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 83, 108, 289 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle)
- [Robbery and aggravated robbery](/en/services/robbery)
- [Criminal breach of trust](/en/services/breach-of-trust)
- [Criminal damage to property](/en/services/criminal-damage)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Keeping found property](/en/services/keeping-found-property)
- [Fraudulent management of assets](/en/services/fraudulent-management)

END EN 05

---

### EN 06 | Criminal damage to property

- /en/services/criminal-damage
- Criminal damage to property in Romania - Lawyer and forms
- Check the distinction between an accident, intentional damage and a dangerous fire under Romanian law. Download an English complaint in Word or PDF.

START EN 06

# Criminal damage to property in Romania

A rental company sends you photographs of a scratched car after you have flown home. The invoice may establish a claimed repair cost. It does not show who caused the scratch, when it happened or whether anyone acted intentionally.

As a [criminal lawyer in Bucharest](/en), I compare the condition of the property before and after the incident. I can review a complaint against you or help document damage you have suffered.

## What does Article 253 cover?

Destroying, damaging or making another person’s property unusable can fall under Article 253(1). The provision also covers obstructing efforts to preserve or save it and removing measures taken for that purpose. The basic penalty is 3 months to 2 years in prison or a criminal fine.

Article 253(2) covers destruction of a privately signed document belonging at least partly to another person that proves a financial or property right, where loss results. The range is 6 months to 3 years or a criminal fine.

If property was taken as well as damaged, preserve evidence of how entry was gained for a possible [theft investigation](/en/services/theft). Where a fence was destroyed, record whether someone also [occupied part of the land](/en/services/disturbance-of-possession).

## Fire, accidental damage and serious consequences

A dent caused while parking does not automatically meet the conditions for negligent criminal damage. Article 255 addresses particular dangerous methods, such as a fire or explosion capable of endangering other people or property. The basic negligent form carries 3 months to 1 year in prison or a fine.

Intentional damage by a similarly dangerous method under Article 253(4) carries 2 to 7 years and can involve the person’s own property. Cultural heritage property has separate protection under Article 253(3).

Article 254 requires a legally defined disaster, including death or bodily injury to at least two people in the circumstances specified by law. It carries 7 to 15 years and disqualification from certain rights. An expensive repair alone does not meet that test.

## When is a prior complaint necessary?

Article 253(6) requires one for paragraphs (1) and (2). The usual period is three months from learning of the act. Do not wait for a final repair quotation if time is short. Other forms have different rules.

## English criminal damage complaint template

Include dated photographs, the inspection report and an explanation of how the item was used before the incident. If urgent repairs are necessary, record the original condition first when safe.

[Download Word](/documente/plangeri/en/criminal-damage-complaint.docx) · [Download PDF](/documente/plangeri/en/criminal-damage-complaint.pdf)

This English template does not file a complaint for you. If you do not speak or understand Romanian, Article 289(11) allows you to make a complaint in a language you understand. You can request a translation of any summons when you file.

## Frequently asked questions

### Can I repair the property before the case ends?

Safety comes first. Where possible, check whether investigators need to inspect it. Keep photographs, invoices and any replaced parts that can safely be retained.

### Can I request compensation for loss of use?

Document the period, reason and actual replacement costs. I can assess which losses to include in a [civil claim in the criminal case](/en/services/victim-representation-in-criminal-cases).

### What if the only record is a rental inspection form?

Check who signed it, when the photographs were taken and whether anyone used the item after return. Ask for the original files and the next inspection record.

## What changed between the two inspections?

Tell me when the damage was first recorded and who had access in the meantime. I can check what evidence matters in a Romanian [property crime case](/en/services/property-crimes).

## Legal sources

- [Romanian Criminal Code, Articles 253, 254, 255 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 20, 289, 295, 296 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle)
- [Robbery and aggravated robbery](/en/services/robbery)
- [Criminal breach of trust](/en/services/breach-of-trust)
- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Keeping found property](/en/services/keeping-found-property)
- [Fraudulent management of assets](/en/services/fraudulent-management)

END EN 06

---

### EN 07 | Unlawful occupation of land

- /en/services/disturbance-of-possession
- Land encroachment in Romania - Disturbance of possession
- A neighbor moved the boundary markers on your Romanian land? Check when occupation may be criminal and download an Article 256 complaint template.

START EN 07

# Land encroachment and disturbance of possession in Romania

You return to a property in Romania and find that the fence has moved. Your neighbor now uses a strip of land that you maintained for years. The key evidence may be an older photograph showing the boundary marker and who had access before the work.

As a [criminal lawyer in Bucharest](/en), I check whether the facts support a complaint under Article 256 or point to a civil boundary or possession dispute.

## When does occupation become a criminal matter?

Article 256 concerns unauthorized occupation of all or part of real property in another person’s possession, using violence or threats, or removing or relocating boundary markers. The penalty is 1 to 5 years in prison or a criminal fine.

I check three points separately. Who actually possessed the area? What part did the other person take over without a right to do so? How did the alleged violence, threat or change to a marker enable that occupation?

An incorrect cadastral line or a disagreement over a survey does not establish all these elements. A damaged fence may raise a separate [criminal damage](/en/services/criminal-damage) issue. If there was an [assault](/en/services/assault-and-bodily-injury), keep the medical records as well.

## What can you collect from abroad?

Ask the person caring for the property to preserve dated images taken from a safe, lawful position. Identify fixed reference points such as a building corner, a gate or an existing post. Obtain the land register extract, cadastral plan and earlier surveys.

Record who held the keys, maintained the plot, rented it or used the access road. If a surveyor attended, ask for the field notes and the date of the measurements. Avoid moving the markers yourself before their position is documented.

## When does the complaint period begin?

Article 256 requires a prior complaint. The usual period is three months from learning of the act. Record when you first heard of the occupation, when you received photographs and when you saw the survey. Do not assume the period starts again each day the fence remains in place.

## English prior complaint template for disturbance of possession

Specify the area occupied and the means used. A land registry number helps identify the plot, but the account should also explain possession immediately before the incident.

[Download Word](/documente/plangeri/en/disturbance-of-possession-complaint.docx) · [Download PDF](/documente/plangeri/en/disturbance-of-possession-complaint.pdf)

This English template does not file a complaint for you. If you do not speak or understand Romanian, Article 289(11) allows you to make a complaint in a language you understand. You can request a translation of any summons when you file.

## Frequently asked questions

### Is trespassing the same offense?

No. Brief entry and taking control of land are different factual situations. Entry into a home can raise separate legal issues.

### Can a tenant be affected?

Possession matters independently of the title deed. I review the lease, handover documents and the area the tenant actually controlled.

### Will a criminal complaint settle the boundary?

A criminal investigation addresses the alleged conduct. Establishing a disputed boundary or recovering possession may require a separate civil procedure with its own deadlines.

## When did you first see evidence of occupation?

Tell me who used the land, what marker changed and when you learned of it. I can check whether this belongs among the [property offenses](/en/services/property-crimes) investigated by Romanian authorities.

## Legal sources

- [Romanian Criminal Code, Articles 256 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 289, 295, 296 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Theft and aggravated theft](/en/services/theft)
- [Taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle)
- [Robbery and aggravated robbery](/en/services/robbery)
- [Criminal breach of trust](/en/services/breach-of-trust)
- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Keeping found property](/en/services/keeping-found-property)
- [Fraudulent management of assets](/en/services/fraudulent-management)

END EN 07

---

### EN 08 | Keeping found property

- /en/services/keeping-found-property
- Keeping found property in Romania - The 10-day rule
- Found a phone or received something by mistake in Romania? Check when the 10 days start, what counts as appropriation and how to document a return.

START EN 08

# Keeping found property in Romania and the 10-day rule

You find a phone in a taxi or receive a parcel meant for somebody else. What you do next matters. The 10-day period is especially easy to misunderstand if you are leaving Romania tomorrow.

As a [criminal lawyer in Bucharest](/en), I check whether the item was genuinely lost, when you knew it belonged to someone else and what record exists of your attempts to return it.

## When do the 10 days start?

For an item you find, Article 243(1) covers failure to hand it to the authorities or the person who lost it within 10 days of finding it. It also covers disposing of the item as your own. Selling a phone the next morning can therefore matter even though 10 days have not passed.

For someone else’s movable property that reaches you by mistake or by chance, Article 243(2) covers wrongful appropriation as well as failure to return it within 10 days of learning that it does not belong to you.

## How do you document a handover?

Record the time, location and distinguishing features of the item. If you hand it to the police, ask for a dated record identifying the item and receiving unit. If someone claims it directly, ask them to identify a feature you have not disclosed. Keep confirmation of the return.

If an unexpected transfer appears in your bank account, contact your bank through an official channel. Ask it to verify the transaction and keep the case reference. Avoid sending money to a different account supplied by a stranger. A payment notification alone cannot establish criminal liability.

## Was the item still in somebody’s possession?

A customer who steps outside a restaurant may leave a phone at a table with friends. The phone being unattended for a moment does not necessarily mean possession was lost. Taking it may raise a [theft](/en/services/theft) allegation.

If the phone was delivered to you for repair, check the handover and any obligation to return it under the rules on [breach of trust](/en/services/breach-of-trust).

## Frequently asked questions

### What is the penalty for keeping found property?

Both forms under Article 243 carry 1 to 3 months in prison or a criminal fine.

### Does returning the item end the case?

Returning property and legal reconciliation are separate. Article 243(3) allows reconciliation subject to Article 159. The timing and content of the parties’ statements matter.

### Can I report a missing item without naming anyone?

Yes. Give the last confirmed location, identifying details and possible sources of footage. Explain what you observed without assuming someone stole it.

## Have you already handed the item over?

Tell me when you found it, how the owner was identified and who acknowledged receipt. I can check the timeline against the relevant [Romanian property crime provisions](/en/services/property-crimes).

## Legal sources

- [Romanian Criminal Code, Articles 159, 228, 243 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 289 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle)
- [Robbery and aggravated robbery](/en/services/robbery)
- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Criminal damage to property](/en/services/criminal-damage)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Fraudulent management of assets](/en/services/fraudulent-management)

END EN 08

---

### EN 09 | Fraudulent management of assets

- /en/services/fraudulent-management
- Fraudulent management of assets in Romania - Article 242
- Check a manager’s authority, the loss and who may sign for a company. Compare fraudulent management with embezzlement and download a complaint template.

START EN 09

# Fraudulent management of assets in Romania

A Romanian subsidiary sells machinery below its original purchase price. The parent company discovers the transaction during an audit. To assess the allegation, I would first ask what the machinery was actually worth on the sale date and who had authority to approve the sale.

As a [criminal defense lawyer in Bucharest](/en), I review the manager’s duties, the available information at the time and the evidence of a loss. I can also advise an injured company on the steps for making a prior complaint.

## What must be established under Article 242?

Gestiune frauduloasă concerns loss caused while managing or safeguarding another person’s assets by someone responsible, or required to be responsible, for them. A job title alone says little about which assets the person controlled.

For the machinery sale, I would compare contemporaneous offers, service history, storage costs, approval limits and possible links to the buyer. An accounting loss alone does not establish criminal intent or prove what caused the loss.

## How does it differ from embezzlement?

For [embezzlement](/en/services/embezzlement), I check the required legal capacity and whether the person appropriated, used or traded assets under their control for their own or another person’s benefit.

For [breach of trust](/en/services/breach-of-trust), the starting point is an identifiable movable item entrusted for a particular purpose. Under Article 242, I focus on the management or safeguarding duty and how its exercise caused the loss.

## What penalties apply?

- The basic form carries 6 months to 3 years in prison or a criminal fine.
- For a judicial administrator, liquidator of a debtor’s estate or their representative or agent, the range is 1 to 5 years.
- Where the purpose was to obtain a financial or other material benefit, the range is 2 to 7 years.

Material loss exceeding RON 2,000,000 increases the statutory limits by half under Articles 183 and 256¹.

## English prior complaint template for fraudulent management

Article 242(4) requires a prior complaint. The usual three months run from the injured party learning of the act. Do not assume that signing the final audit report starts the period. Establish who learned what, when and in what corporate capacity.

[Download Word](/documente/plangeri/en/fraudulent-management-complaint.docx) · [Download PDF](/documente/plangeri/en/fraudulent-management-complaint.pdf)

This English template does not file a complaint for you. If you do not speak or understand Romanian, Article 289(11) allows you to make a complaint in a language you understand. You can request a translation of any summons when you file.

Identify the source of the duty, the disputed decision or omission and the calculation of loss. Mark provisional figures clearly and list the records needed to refine them.

## Frequently asked questions

### Can a shareholder sign on behalf of the company?

Share ownership alone does not establish authority to sign. Check the company’s representation rules, the identity of the injured party and any conflict involving the current representative.

### What should an accused manager preserve?

Keep the appointment documents, delegated limits, bids, original correspondence and records of dissent. Preserve only records you can lawfully access. Do not alter the original approval trail.

### Should the company wait for an independent valuation?

A completed private valuation is not a general prerequisite to filing. Identify the transaction and available evidence promptly. Expert evidence can be requested during the investigation.

## Which transaction is under review?

Tell me who authorized it, when the loss was first identified and whether a director or auditor raised concerns earlier. I can assess which [Romanian property crime rules](/en/services/property-crimes) may apply.

## Legal sources

- [Romanian Criminal Code, Articles 183, 242, 256¹, 295, 308 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/317405)
- [Romanian Code of Criminal Procedure, Articles 12, 20, 289, 295, 296 (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/120611)

## Related services

- [Theft and aggravated theft](/en/services/theft)
- [Taking a vehicle without consent](/en/services/unauthorized-use-of-a-vehicle)
- [Robbery and aggravated robbery](/en/services/robbery)
- [Receiving stolen goods](/en/services/receiving-stolen-goods)
- [Criminal damage to property](/en/services/criminal-damage)
- [Unlawful occupation of land](/en/services/disturbance-of-possession)
- [Keeping found property](/en/services/keeping-found-property)

END EN 09

# Linkuri contextuale și mai puține repetiții ale telefonului în FAQ-ul homepage-ului RO

## Modificări

Se editează exclusiv secțiunea „Întrebări frecvente ale clienților mei” din homepage-ul în română. Homepage-ul în engleză și celelalte pagini rămân neschimbate.

### 1. Linkurile contextuale

Se adaugă câte un link intern în fiecare dintre răspunsurile indicate, cu ajustări minime ale frazelor pentru ca ancorele să se integreze natural:

| FAQ | Anchor final | Destinație |
| --- | --- | --- |
| 3 | dosare penale privind drogurile | `/servicii/cauze-penale-privind-droguri` |
| 5 | drepturile din urmărirea penală | `/servicii/urmarire-penala` |
| 6 | asistență la audieri | `/servicii/audiere-politie-parchet` |
| 11 | reținerea pentru 24 de ore | `/servicii/retinere-24-ore` |
| 16 | conducerea sub efectul alcoolului | `/servicii/alcool-la-volan` |
| 17 | deținerea drogurilor pentru consum propriu | `/servicii/detinere-droguri-consum-propriu` |
| 19 | refuzul prelevării probelor biologice | `/servicii/refuz-prelevare-probe-biologice` |
| 20 | violență domestică | `/servicii/violenta-domestica` |
| 21 | audierea la poliție | `/servicii/audiere-politie-parchet` |
| 23 | măsura arestării preventive | `/servicii/arest-preventiv` |

Ancorele din FAQ 5, 16, 17 și 23 sunt singurele diversificate, conform alegerii confirmate, deoarece formulările inițiale erau deja folosite în alte pagini către aceleași destinații. Toate cele zece variante finale au fost verificate și nu apar în prezent ca ancore în site.

Linkurile se deschid în aceeași filă, fără `nofollow`, și folosesc stilul actual al linkurilor din răspunsuri.

### 2. Reducerea repetiției numărului de telefon

Numărul `+40 745 506 443` apare acum în 16 dintre cele 25 de răspunsuri. Rămâne doar în FAQ 1, 2, 9, 11, 15 și 25, unde costul, consultația gratuită sau contactul urgent sunt direct relevante.

Se elimină formularea redundantă cu numărul de telefon din FAQ 4, 5, 10, 13, 16, 17, 18, 19, 20 și 22, fără a elimina informațiile juridice din răspunsuri. La FAQ 22 rămâne îndemnul „Contactați imediat un avocat.”, după care textul continuă direct cu pașii apărării.

Rezultatul: numărul apare în 6 răspunsuri, nu în 16.

## Detalii tehnice

- Se actualizează `faqData` și funcția `renderTextWithLinks` din `src/pages/Index.tsx` pentru cele zece ancore interne.
- Se sincronizează toate răspunsurile modificate cu `FAQPage.mainEntity` din JSON-LD, astfel încât schema și textul vizibil să transmită același conținut, fără marcaj HTML în schema.
- Se păstrează funcționarea linkului telefonic `tel:+40745506443` în răspunsurile în care numărul rămâne.

## Verificare

- Se deschid toate cele zece linkuri din FAQ și se confirmă destinația fiecăruia.
- Se verifică caruselul FAQ pe mobil și desktop, inclusiv afișarea corectă a textelor modificate.
- Se confirmă că numărul de telefon a rămas numai în cele șase răspunsuri stabilite.
- Se compară răspunsurile vizibile cu schema FAQ și se rulează validările existente de construcție și SEO.

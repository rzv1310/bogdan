# Reorganizarea prezentării avocatului pe homepage

## Obiectiv
Reorganizăm doar blocul de prezentare de sub serviciile de pe homepage-ul românesc și pe homepage-ul englez `/en`. Păstrăm integral fotografia, toate textele, citatul, semnătura, linkurile și butonul de telefon din fiecare versiune. Adăugăm harta Google Maps furnizată în ambele versiuni.

## Ce am confirmat
În `src/pages/Index.tsx`, după „Vezi toate serviciile”, sunt fotografia, numele avocatului cu link Google Maps, cele două rânduri de prezentare, cinci paragrafe, citatul și semnătura. Sub acestea este butonul de telefon, în cadrul efectului vizual existent.

## Organizare pe desktop
Două coloane echilibrate, aliniate sus:
- Stânga: fotografia, apoi numele avocatului, cele două rânduri și toate cele cinci paragrafe de prezentare.
- Dreapta: harta, apoi citatul și semnătura, în aceeași coloană.
- Sub ambele coloane: butonul de telefon existent, centrat, cu linkul și efectul vizual păstrate.

```text
Fotografie                 Hartă Google Maps
Nume + prezentare          Citat
Toate paragrafele          Semnătură

              Buton telefon
```

## Organizare pe mobil
O singură coloană, în ordinea: fotografie, nume și prezentare completă, hartă, citat, semnătură, telefon.
- Fotografie centrată, mai restrânsă decât lățimea ecranului, fără deformare sau tăiere.
- Spații reduse între elemente, fără golul decorativ mare înainte de telefon.
- Text lizibil, fără ascundere, trunchiere, acordeoane sau eliminarea vreunui paragraf.
- Hartă pe toată lățimea disponibilă, cu înălțime aproximativ 250 px pe mobil și 340 px pe desktop.
- Citatul păstrează accentul auriu și semnătura actuală.

## Aspect
Păstrăm fundalul închis, culorile și stilul site-ului. Harta are colțuri rotunjite și o delimitare discretă; prezentarea are o aliniere mai clară și spațiere compactă. Nu modificăm cardurile serviciilor sau secțiunea de recenzii.

## Harta
Folosim exact adresa `src` a iframe-ului trimis, fără înlocuirea locației. Păstrăm încărcarea întârziată, afișarea pe tot ecranul și politica de referință `strict-origin-when-cross-origin`. Adăugăm un titlu accesibil: „Localizarea cabinetului Avocat Bogdan Lamatic” în română și „Avocat Bogdan Lamatic office location” în engleză. Dimensiunile se adaptează ecranului, nu rămân fixate la 600 px lățime.

## Ce rămâne neschimbat
- Fiecare text și fiecare destinație de link din bloc, inclusiv linkul de pe numele avocatului.
- Fotografia și descrierea ei, citatul și semnătura.
- Telefonul și efectul său vizual, cu ajustări doar de spațiere pentru mobil.
- Restul homepage-ului, datele structurate, adresa oficială și hărțile existente în alte secțiuni.
- Textele și linkurile homepage-ului englez `/en` rămân intacte; aceeași reorganizare și harta se aplică și aici.

## Verificare
- În browser, la 390 px și 1280 px: ordine, două coloane pe desktop, citat sub hartă în coloana dreaptă și telefon sub întregul bloc.
- La 360 px: fără derulare orizontală și fără text tăiat.
- Comparăm toate textele și destinațiile linkurilor din bloc înainte și după editare.
- Verificăm afișarea iframe-ului și adresa exactă folosită; dacă Google Maps nu se poate încărca în mediul de verificare, raportăm explicit limitarea.
- Repetăm verificările de organizare, hartă, texte și linkuri și pe `/en`; rulăm testele existente plus verificarea compilării.

## Detalii tehnice
Modificări de prezentare în `src/pages/Index.tsx`, fără dependențe noi sau schimbări de logică. Folosim grila adaptivă existentă în proiect, cu două coloane de la pragul desktop și o coloană sub acesta. Harta este iframe-ul Google Maps furnizat, nu o hartă nouă construită separat. Organizarea este comună versiunilor română și engleză, păstrând textele și linkurile fiecăreia.

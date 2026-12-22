# Mutarea secțiunii „Cazuri reprezentative”

## Modificare

Pe homepage-ul românesc `/`, mutăm întreaga secțiune „Cazuri reprezentative” imediat după cardurile de servicii și linkul „Vezi toate serviciile”, înainte de fotografia avocatului și hartă.

Secțiunea păstrează fundalul alb pe toată lățimea, cardurile bej, toate textele, linkurile și spațierea internă.

## Ordinea finală

```text
Servicii - fundal negru
  Carduri de servicii
  Vezi toate serviciile

Cazuri reprezentative - fundal alb
  Carduri, texte și linkuri existente

Prezentarea avocatului - fundal negru
  Fotografie și texte | Hartă, citat, semnătură și telefon

Recenzii - fundal alb

Întrebări frecvente
```

## Ce rămâne neschimbat

- Pagina engleză `/en`.
- Conținutul și linkurile tuturor secțiunilor.
- Prezentarea cu două coloane pe desktop și o singură coloană pe mobil.
- Fotografia centrată pe mobil și aliniată la stânga pe desktop.
- Harta de înălțimea fotografiei pe desktop, spațiul din dreapta textului și telefonul din coloana hărții.
- Spațiul de deasupra prezentării: 80 px pe desktop și 32 px pe mobil.

## Detalii tehnice

- În `src/pages/Index.tsx`, separăm serviciile și prezentarea în două secțiuni negre distincte, pentru a introduce între ele secțiunea albă existentă.
- Mutăm secțiunea existentă de cazuri, fără copie și fără schimbări în lista `homeCases`.
- Păstrăm spațiul de deasupra prezentării fără să dublăm spațierea la noua delimitare a secțiunilor.
- Nu modificăm datele structurate, adresele paginilor sau alte fișiere de conținut.

## Verificare

- În browser, la 390 și 1280 px: ordinea servicii, cazuri, prezentare, recenzii, FAQ.
- Confirmăm fundalul alb al cazurilor pe toată lățimea și fundalul negru al serviciilor și prezentării.
- Confirmăm o singură secțiune de cazuri, cu toate textele și destinațiile linkurilor păstrate.
- Verificăm că aspectul prezentării rămâne neschimbat și că nu apare derulare orizontală pe mobil.
- Verificăm compilarea după modificări.
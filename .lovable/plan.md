# Ajustări desktop pentru prezentarea avocatului

## Modificări

1. Pe ambele homepage-uri, `/` și `/en`, harta va avea aceeași înălțime vizibilă ca fotografia avocatului, inclusiv conturul hărții. Fotografia își păstrează dimensiunea și alinierea la stânga. La lățimea actuală a fotografiei de 280 px, înălțimea este aproximativ 396 px.
2. Pe homepage-ul românesc, blocul cu cele cinci propoziții care începe cu „Cabinetul de avocatură Bogdan Lamatic…” va avea 32 px spațiu liber în dreapta, în interiorul coloanei. Textul rămâne integral și aliniat la stânga; numele avocatului și cele două rânduri de prezentare de deasupra nu se modifică.

## Ce rămâne neschimbat

- Pe mobil: dimensiunile hărții, fotografiei și spațierea textelor.
- Toate textele, linkurile, fotografia și adresa hărții.
- Cele două coloane, citatul și semnătura de sub hartă, telefonul de sub întreaga secțiune.
- Spațiul de 80 px de deasupra secțiunii pe desktop.

## Detalii tehnice

- Ajustările se aplică de la pragul desktop existent `lg` (1024 px).
- Înălțimea exterioară a hărții se calculează din lățimea desktop a fotografiei și raportul imaginii originale, 1414 × 2000. Iframe-ul umple interiorul, fără ca bordura să adauge înălțime peste cea a fotografiei.
- Spațiul din dreapta se aplică doar paragrafului românesc cu cele cinci propoziții, nu întregii coloane.
- Schimbările rămân strict de aspect, în cele două pagini existente.

## Verificare

- În browser, la 1024 și 1280 px, pe `/` și `/en`: fotografia și cadrul hărții au aceeași înălțime, cu toleranță de maximum 1 px.
- Pe `/`, verificăm spațiul de 32 px din dreapta blocului indicat și păstrarea celor cinci propoziții.
- La 390 px, pe ambele pagini: aspectul mobil rămâne neschimbat, fără derulare orizontală.
- Verificăm compilarea după modificări.

# Poziționarea fotografiei și a butonului telefonic

## Modificări

Centrarea fotografiei pe mobil se aplică pe ambele homepage-uri, `/` și `/en`; mutarea butonului pe desktop se aplică numai pe `/`.

- Numai pe mobil, fotografia avocatului va fi centrată în coloana de prezentare. Textele de sub fotografie rămân aliniate la stânga.
- Numai pe desktop și numai pe homepage-ul românesc `/`, butonul telefonic va fi mutat în coloana din dreapta, sub hartă, citat și semnătură. Va fi centrat în această coloană, cu numărul, linkul și efectul vizual păstrate. Pe `/en`, poziția butonului rămâne neschimbată.
- Pe mobil, butonul rămâne la finalul secțiunii, după citat și semnătură, cu aspectul actual.

## Ce rămâne neschimbat

- Fotografia rămâne aliniată la stânga pe desktop.
- Harta și fotografia păstrează înălțimile egale pe desktop.
- Cele cinci propoziții românești păstrează spațiul de 32 px din dreapta pe desktop.
- Spațiul de deasupra secțiunii, toate textele, linkurile și dimensiunile fotografiei rămân neschimbate.

## Detalii tehnice

- Folosim pragul desktop existent `lg`, de la 1024 px; sub acest prag fotografia este centrată.
- Numai pe `/`, poziționăm blocul telefonic existent la finalul coloanei hărții, fără să creăm o copie a butonului. În organizarea cu o singură coloană, acesta rămâne ultimul element al prezentării.
- Păstrăm spațierea mobilă dintre semnătură și blocul telefonic; pe desktop, numai pe `/`, blocul ocupă doar lățimea coloanei din dreapta.
- Modificările sunt strict de aspect, în cele două pagini existente.

## Verificare

- La 390 px, pe ambele pagini: fotografia este centrată, textele rămân la stânga, butonul rămâne la final și nu apare derulare orizontală.
- La 1024 și 1280 px: fotografia rămâne la stânga și harta are aceeași înălțime ca fotografia pe ambele pagini; numai pe `/`, butonul este sub semnătură în coloana hărții. Pe `/en`, verificăm că poziția butonului rămâne neschimbată.
- Confirmăm că există un singur buton în această prezentare și că linkul său rămâne `tel:+40745506443`.
- Verificăm compilarea după modificări.
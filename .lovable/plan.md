# Poziționarea fotografiei și a butonului telefonic

## Modificări

Aplicăm ajustările pe ambele homepage-uri, `/` și `/en`.

- Numai pe mobil, fotografia avocatului va fi centrată în coloana de prezentare. Textele de sub fotografie rămân aliniate la stânga.
- Numai pe desktop, butonul telefonic va fi mutat în coloana din dreapta, sub hartă, citat și semnătură. Va fi centrat în această coloană, cu numărul, linkul și efectul vizual păstrate.
- Pe mobil, butonul rămâne la finalul secțiunii, după citat și semnătură, cu aspectul actual.

## Ce rămâne neschimbat

- Fotografia rămâne aliniată la stânga pe desktop.
- Harta și fotografia păstrează înălțimile egale pe desktop.
- Cele cinci propoziții românești păstrează spațiul de 32 px din dreapta pe desktop.
- Spațiul de deasupra secțiunii, toate textele, linkurile și dimensiunile fotografiei rămân neschimbate.

## Detalii tehnice

- Folosim pragul desktop existent `lg`, de la 1024 px; sub acest prag fotografia este centrată.
- Poziționăm blocul telefonic existent la finalul coloanei hărții, fără să creăm o copie a butonului. În organizarea cu o singură coloană, acesta rămâne ultimul element al prezentării.
- Păstrăm spațierea mobilă dintre semnătură și blocul telefonic; pe desktop, blocul ocupă doar lățimea coloanei din dreapta.
- Modificările sunt strict de aspect, în cele două pagini existente.

## Verificare

- La 390 px, pe ambele pagini: fotografia este centrată, textele rămân la stânga, butonul rămâne la final și nu apare derulare orizontală.
- La 1024 și 1280 px: fotografia rămâne la stânga, butonul este sub semnătură în coloana hărții, iar harta are aceeași înălțime ca fotografia.
- Confirmăm că există un singur buton în această prezentare și că linkul său rămâne `tel:+40745506443`.
- Verificăm compilarea după modificări.
# Ajustarea designului cazurilor cu fundal bej

## Ce am verificat

Am făcut capturi pe site-ul live pentru cazul 2, la 1280 px și la 360 px. Fundalul este bejul existent, dar blocul are 0 px spațiu interior lateral, astfel încât textul atinge marginile. Pagina existentă aplică același stil cazurilor 2, 4, 6, 8 și 10.

## Modificarea propusă

- Păstrez bejul actual și toate textele exact cum sunt.
- Adaug spațiu interior de 20 px pe telefon și 32 px pe ecrane mai mari pentru cazurile 2, 4, 6, 8 și 10.
- Folosesc 32 px de spațiu interior sus și jos și colțuri discret rotunjite, în acord cu restul paginii.
- Separ vizual blocurile bej de cazurile vecine, fără linii lipite de marginile lor.
- Păstrez aspectul cazurilor albe, ordinea, titlurile, linkurile și schema de indexare. Nu recreez pagina.

## Detalii tehnice

Ajustarea se face numai în prezentarea articolelor din `src/pages/CazuriReprezentative.tsx`. Stilul condițional pentru cazurile pare va include spațiul interior și colțurile rotunjite; regula `first:pt-0` nu trebuie să elimine spațiul superior al unui caz bej.

## Verificări înainte de finalizare

- Capturi înainte și după, fără mesajul de cookie-uri, pe calculator și telefon.
- Verific toate cele cinci cazuri bej, distanța textului față de margini și lipsa derulării orizontale.
- Verific că textele, linkurile, cele 10 articole și schema rămân neschimbate.
- Verific erorile raportate după modificare și salvez schimbarea pentru publicarea prin Netlify.
- Confirm separat aspectul pe domeniul live dacă publicarea a ajuns acolo; nu prezint previzualizarea drept rezultat live.

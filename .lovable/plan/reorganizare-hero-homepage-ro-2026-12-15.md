# Reorganizare hero homepage RO

## Structura și conținut

Pe homepage-ul RO, hero-ul va folosi un singur H1 și niciun H2:

1. H1: „Avocat Penal București - Bogdan Lamatic”.
2. Ratingul existent: „5,0 ⭐⭐⭐⭐⭐ din 46 de recenzii Google”, păstrând cele 46 de recenzii și în schema existentă.
3. Text nou: „18+ ani de experiență în drept penal · Baroul București · Legal 500”.
4. Fotografia actuală, cu cele cinci badge-uri Legal 500.
5. Întrebarea: „Ai fost chemat la poliție, ești cercetat penal sau ai pe cineva apropiat reținut?”.
6. Paragraful: „Te asist la audieri, percheziții și în fața instanțelor de judecată. Îți explic ce opțiuni ai, cum te pot ajuta și cât costă asistența juridică.”.
7. Butonul telefonic cu iconiță și textul „Sună-mă la 0745 506 443”, păstrând linkul `tel:+40745506443` și dimensiunea fixă de 240 × 44 px.
8. Textul: „Prima discuție este gratuită și confidențială.”.

Pe mobil, elementele vor fi în această ordine verticală. Pe desktop păstrez structura pe două coloane, cu fotografia în dreapta și conținutul textual în stânga.

## Dimensiuni și spațiere

| Element | Mobil | Desktop | Font weight |
|---|---:|---:|---:|
| H1 | 26 px | 36 px | 600 |
| Recenzii Google | 14 px | 14 px | 400 |
| Experiență și acreditări | 14 px | 16 px | 500 |
| Întrebarea principală | 18 px | 22 px | 600 |
| Paragraful descriptiv | 16 px | 18 px | 400 |
| Buton telefon | 17 px | 18 px | 600 |
| Prima discuție gratuită | 14 px | 14 px | 400 |

Spațiul dintre fotografie și întrebarea principală va fi de 16 px în loc de 25 px. Ajustez spațierea internă a butonului, dacă este necesar, ca noul text să încapă fără să modifice dimensiunea exterioară.

## Eliminări și mutarea citatului

- Elimin din hero ambele variante responsive ale citatului și ambele variante ale semnăturii „avocat Bogdan Lamatic”.
- Elimin vechiul text „Ești citat, cercetat sau reținut?”.
- În secțiunea RO cu H2 „Avocat Penal Bucuresti - Bogdan Lamatic”, imediat după cele cinci fraze de prezentare profesională și înaintea zonei cu numărul de telefon, adaug:
  - „Îți ascult povestea. Îți înțeleg temerile. Îți apăr drepturile ca și cum ar fi ale mele.”
  - „avocat Bogdan Lamatic”
- Păstrez neschimbat linkul Google Maps de pe H2 și restul secțiunilor homepage-ului.

## Implementare tehnică

- Modific `src/pages/Index.tsx` pentru ordinea elementelor, dimensiuni, spațiere și mutarea citatului.
- Actualizez textele RO din `src/lib/translations.ts`; varianta EN și `src/pages/en/Homepage.tsx` rămân neschimbate.
- Nu modific schema FAQ, datele NAP, headerul, footerul sau alte pagini.

## Verificare

- Verific în browser homepage-ul RO la 390 × 844 px și pe desktop: ordinea, fonturile, absența H2 din hero, cele 46 de recenzii și prezența unui singur H1.
- Măsor butonul la 240 × 44 px și testez apelul către `tel:+40745506443`.
- Dacă butonul nu este vizibil în primul ecran pe mobil, micșorez întâi fotografia; mut paragraful descriptiv sub mesajul de gratuitate doar dacă reducerea fotografiei nu este suficientă.
- Verific citatul și semnătura în noua poziție, apoi rulez construcția și validările SEO existente.

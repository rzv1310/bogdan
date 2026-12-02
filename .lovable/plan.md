# Hero pe desktop la fel ca pe telefon (RO + EN)

Pe calculator, hero-ul de pe prima pagină preia conținutul și ordinea de pe telefon. Poza rămâne în dreapta, cu insignele Legal 500, pentru că pe ecran lat textul și poza stau una lângă alta.

## Ce se schimbă pe desktop
1. **Recenziile sub titlu:** nota Google, stelele și numărul de recenzii se mută imediat sub titlu, aliniate la stânga. Nu mai apar sub buton.
2. **Citatul:** rămâne întreg pe desktop, ca acum, în română și în engleză.
3. **Semnătura:** doar „avocat Bogdan Lamatic” / „attorney Bogdan Lamatic”, fără rândul „- de 18 ani lângă tine !” / „- 18 years by your side !”.
4. **Deasupra butonului:** „Ești citat, cercetat sau reținut?” / „Questioned, investigated or detained?”.
5. **Sub buton:** „Discuția este gratuită și confidențială.” / „100% free and confidential”.
6. Butonul și textele din jurul lui sunt aliniate la stânga, sub citat, ca restul coloanei de text.

Pe telefon nu se schimbă nimic.

## Detalii tehnice
- `src/pages/Index.tsx` și `src/pages/en/Homepage.tsx`, doar blocul hero.
- Se scot clasele `md:hidden` de pe rating-ul de sub H1, textele de deasupra/sub CTA ; se șterg variantele `hidden md:*` (rating sub buton, semnătura pe două rânduri). Citatul desktop rămâne neschimbat.
- Pe desktop textele de lângă CTA primesc `md:text-left`, containerul CTA `md:justify-start`.
- Verificare în previzualizare la 1280px, RO și EN.

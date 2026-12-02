# Hero mobil în engleză, la fel ca în română

Doar pe telefon, prima pagină în engleză. Pe calculator nu se schimbă nimic.

## Ce se schimbă
1. **Recenziile sub titlu:** nota Google, stelele și „43 reviews" apar imediat sub titlu, aliniate la stânga, ca în română. Pe telefon dispar de sub buton.
2. **Deasupra butonului:** „Questioned, investigated or detained?" (bold, alb).
3. **Sub buton:** „Free phone consultation".
4. **Restul hero-ului pe telefon** urmează aceeași așezare ca în română: semnătura singură pe rând (fără „- 18 years by your side !" pe telefon), aceleași distanțe în jurul butonului, poza la aceeași mărime.

Titlul, citatul și textul butonului în engleză rămân aceleași.

## Detalii tehnice
- Fișier: `src/pages/en/Homepage.tsx`, doar blocul hero.
- Rating mobil: `md:hidden flex justify-start -mt-3 mb-2` după H1; blocul de sub buton devine `hidden md:flex`.
- Texte noi: `md:hidden mt-[19px] -mb-[10px] text-center font-semibold` deasupra; `md:hidden -mt-2 mb-2 text-center text-sm` dedesubt; containerul butonului `mt-0 md:mt-6`.
- Poza mobil `w-[90%]` ca în RO. Verificare în previzualizare la lățime de telefon.

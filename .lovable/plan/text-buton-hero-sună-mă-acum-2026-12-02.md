# Text buton hero: „Sună-mă acum”

Butonul de apel din hero-ul homepage (RO și EN, mobil și desktop) își schimbă textul.

## Ce se schimbă
- RO: „Sună acum” devine „Sună-mă acum”
- EN: „Call now” devine „Call me now” (aceeași formulare, la persoana întâi)

Linkul de telefon, culoarea și poziția butonului rămân la fel. Celelalte butoane de pe site nu se schimbă.

## Detalii tehnice
- `src/lib/translations.ts`: `callNow` RO → "Sună-mă acum", EN → "Call me now" (cheia e folosită doar în hero-ul celor două homepage-uri)
- `src/pages/Index.tsx` și `src/pages/en/Homepage.tsx`: `aria-label` al butonului actualizat la fel

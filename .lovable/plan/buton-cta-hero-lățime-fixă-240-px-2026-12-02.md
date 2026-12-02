# Buton CTA hero: lățime fixă 240 px

Butonul de apel din hero-ul homepage („Sună-mă acum” în RO, „Call me now” în EN) primește lățime fixă de 240 px și înălțime de 44 px, pe desktop și pe mobil. Textul și iconița rămân centrate. Nimic altceva nu se schimbă.

## Detalii tehnice
- `src/pages/Index.tsx` și `src/pages/en/Homepage.tsx`: pe `<Button>` din hero se adaugă `w-[240px] h-[44px]`.
- Verificare în browser: lățime 240 și înălțime 44 la 1280 px și 390 px, pe `/` și `/en`.

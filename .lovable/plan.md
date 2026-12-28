# Eticheta accesibilă a meniului mobil

## Schimbare
- În `src/components/layout/Header.tsx`, eticheta fixă `aria-label="Meniu"` a butonului hamburger va folosi traducerea existentă `t.nav.menu`.
- Rezultat: `aria-label="Meniu"` pe paginile românești și `aria-label="Menu"` pe paginile englezești, inclusiv după schimbarea limbii.
- Fără modificări de design, texte vizibile, structură HTML, navigație sau alte etichete.

## Verificare
- Verific în browser butonul pe o pagină RO și pe una EN, plus după comutarea limbii.
- Confirm că restul meniului și aspectul butonului rămân neschimbate.
- Verific rezultatul compilării după modificare.

# Text nou sub butonul din hero (telefon)

Pe prima pagină, pe telefon, textul de sub butonul de apel se schimbă:
- **Română:** „Discuția este gratuită și confidențială.” în loc de „Consultație telefonică gratuită”.
- **Engleză:** „The consultation is free and confidential.” în loc de „Free phone consultation”.

Aspectul rămâne același.

## Detalii tehnice
- `src/pages/Index.tsx` linia 934 și `src/pages/en/Homepage.tsx` (paragraful `md:hidden` de sub buton): doar textul.

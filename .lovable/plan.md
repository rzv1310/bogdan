# Review count 43 -> 46 everywhere

## Changes
- Romanian text: "din 43 de recenzii Google" -> "din 46 de recenzii Google"
- English text: "from 43 Google reviews" -> "from 46 Google reviews"
- Structured data (schema) on the RO and EN homepages: reviewCount 43 -> 46

Other places where the number 43 appears (phone number, legal references) stay unchanged.

## Technical details
- `src/lib/translations.ts` lines 50 and 141
- `src/components/services/GoogleReviewStars.tsx` lines 11 and 15
- `src/pages/Index.tsx` line 515 and `src/pages/en/Homepage.tsx` line 316 (`"reviewCount": 46`)
- After the edit, search with rg for "43 de recenzii", "43 Google" and `reviewCount": 43` to confirm nothing is left.

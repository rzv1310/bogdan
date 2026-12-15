# Eliminarea recenziilor din JSON-LD

## Modificări

- Elimin proprietatea `review`, inclusiv toate cele 16 obiecte `Review` generate, din schema `LegalService` a homepage-ului RO.
- Elimin proprietatea `aggregateRating` cu valoarea 5/5 și `reviewCount: 46` din aceeași schemă.
- Aplic aceeași eliminare în schema homepage-ului EN, unde există aceleași proprietăți.
- Elimin importul `googleReviews` din cele două fișiere, deoarece rămâne nefolosit după această schimbare.

Fișiere vizate:
- `src/pages/Index.tsx`
- `src/pages/en/Homepage.tsx`

Recenziile afișate vizibil, ratingul de 5,0 și textul „din 46 de recenzii Google” rămân neschimbate. Restul schemei `LegalService`, inclusiv NAP, serviciile și identificatorii entităților, rămâne intactă.

## Verificare

- Verific în browser că JSON-LD de pe `/` și `/en` nu mai conține `review`, `Review`, `aggregateRating` sau `AggregateRating`.
- Confirm că celelalte noduri din schema `LegalService` sunt păstrate și JSON-LD rămâne valid.
- Verific vizual că ratingul și caruselul de recenzii apar neschimbate pe ambele homepage-uri.
- Rulez verificarea statică pentru eliminarea completă a proprietăților și controlez construcția și validările SEO existente.

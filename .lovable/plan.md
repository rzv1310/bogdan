# Aliniere hero și lărgire buton

## Modificări vizuale

Pe homepage-ul în română:

- Pe desktop, toate textele din hero vor fi aliniate la stânga, pe aceeași linie verticală cu H1.
- Elimin indentarea de 24 px aplicată în prezent întrebării, paragrafului descriptiv, butonului și mesajului despre discuția gratuită.
- Păstrez fotografia în dreapta și ordinea actuală a elementelor din hero.
- Pe mobil și desktop, lățimea fixă a butonului telefonic crește cu 30%, de la 240 px la 312 px.
- Înălțimea butonului rămâne 44 px, iar iconița și textul „Sună-mă la 0745 506 443” vor fi centrate împreună în interior.
- Pe ecrane foarte înguste, butonul va putea folosi maximum lățimea disponibilă, ca să nu iasă în afara ecranului.
- Textele, linkul telefonic, fotografia, badge-urile și celelalte secțiuni rămân neschimbate. Homepage-ul în engleză rămâne neschimbat.

## Implementare tehnică

Modific doar clasele de aliniere și dimensiune din hero-ul `src/pages/Index.tsx`: elimin marginile orizontale de desktop, aplic aliniere la stânga și centrez conținutul butonului de 312 × 44 px.

## Verificare

Verific homepage-ul RO pe mobil și desktop: alinierea tuturor textelor cu H1, dimensiunea butonului de 312 × 44 px, centrarea textului și absența taierii sau depășirii ecranului. Rulez apoi construcția și validările existente.

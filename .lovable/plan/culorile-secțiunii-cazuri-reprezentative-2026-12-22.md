# Culorile secțiunii „Cazuri reprezentative”

Pe homepage-ul românesc, schimbăm doar culorile acestei secțiuni:
- Fundalul întregii secțiuni devine bej, în nuanța existentă `#faf0e6`.
- Fundalul celor trei carduri devine alb.
- Poziția secțiunii, textele, linkurile, spațierea și celelalte secțiuni rămân neschimbate.
- Modificarea se aplică pe mobil și desktop. Pagina engleză rămâne neschimbată.

## Detalii tehnice
În `src/pages/Index.tsx`, adăugăm `bg-[#faf0e6]` secțiunii identificate prin `aria-labelledby="cazuri-reprezentative-home"` și înlocuim `bg-[#faf0e6]` cu `bg-white` doar pe cardurile acesteia.

## Verificare
Verificăm în browser fundalul bej al secțiunii și fundalul alb al cardurilor, pe mobil și desktop, precum și compilarea după modificare.

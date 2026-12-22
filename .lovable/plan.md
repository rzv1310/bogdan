# Mutarea textului despre plângerea penală în FAQ

Pe homepage-ul românesc:

1. Adăugăm la finalul listei o nouă întrebare, numerotată în continuarea celor 25 existente:
   **26. Nu știi cum să redactezi o plângere penală?**
2. Răspunsul va fi exact:
   **Poți completa online o plângere penală și descărca documentul în Word sau PDF.**
3. Expresia **completa online o plângere penală** din răspuns va avea link către `/blog/plangere-penala`.
4. Eliminăm acest paragraf din secțiunea „Cazuri reprezentative”, astfel încât să rămână numai în FAQ.

Restul întrebărilor, textele și linkurile, fundalul bej al secțiunii și cardurile albe rămân neschimbate. Pagina engleză nu se modifică.

## Detalii tehnice
- În `src/pages/Index.tsx`, adăugăm întrebarea și răspunsul în `faqData`.
- Adăugăm expresia și adresa articolului în `faqInternalLinks`, folosind afișarea existentă a linkurilor din răspunsuri.
- Eliminăm doar paragraful corespunzător din secțiunea identificată prin `cazuri-reprezentative-home`.
- Nu modificăm JSON-LD: întrebările vizibile ale homepage-ului sunt independente de schema furnizată.

## Verificare
În browser, pe mobil și desktop, navigăm la noua întrebare din carusel și verificăm titlul cu diacritice, răspunsul integral și destinația linkului. Confirmăm că paragraful nu mai apare în „Cazuri reprezentative” și verificăm compilarea.

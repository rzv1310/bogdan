# Secțiune nouă pe pagina „Alcool la volan”

## Conținut și poziție

Pe `/servicii/alcool-la-volan`, adaug o secțiune între „Ce soluții pot exista în dosar” și „Greșeli frecvente după oprirea în trafic”, folosind textul integral din fișierul primit.

Secțiunea va avea:
- H2: „Dosar penal pentru alcool la volan: contează dacă e prima abatere?”, formularea confirmată din mesaj.
- Paragraful introductiv despre prima abatere, antecedente, probe și accident.
- H3: „Ce urmează după recoltarea probelor de sânge?”, cu explicația despre analiză, audiere și actele din dosar.
- H3: „Poți evita executarea unei pedepse în penitenciar?”, cu precizările despre renunțarea la urmărirea penală, suspendarea executării pedepsei sub supraveghere și imposibilitatea amânării aplicării pedepsei pentru faptele reglementate de legea actuală.
- Linkurile legislative furnizate pentru art. 318 Codul de procedură penală și Legea nr. 172/2024, art. III.
- Îndemnul final cu numărul `0745 506 443`, legat către `tel:+40745506443`.

## Armonizarea conținutului existent

- Elimin „amânarea aplicării pedepsei, cu termen de supraveghere” din lista „Ce soluții pot exista în dosar”.
- Actualizez răspunsul vizibil la întrebarea „Pot scăpa cu o pedeapsă neprivativă de libertate?”, astfel încât să menționeze doar renunțarea la urmărirea penală și suspendarea sub supraveghere, fără amânarea aplicării pedepsei.
- Nu modific schema JSON-LD: pagina nu include FAQPage, iar graful existent nu preia răspunsurile vizibile la întrebări.
- Nu modific celelalte pagini, versiunea engleză, titlurile SEO, descrierea sau aspectul general.

## Detalii tehnice

Modific doar datele paginii din `src/lib/subServices/ro.ts`, folosind structura existentă pentru secțiuni, subsecțiuni și linkuri.

## Verificare

- Verific în pagina randată poziția secțiunii, ierarhia H2/H3, textul integral și funcționarea linkurilor legislative și telefonice.
- Confirm că formularea despre amânarea aplicării pedepsei a dispărut din lista de soluții și din răspunsul FAQ al acestei pagini.
- Rulez verificările de construcție și SEO și verific absența erorilor în browser.

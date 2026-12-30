# Completarea paginii englezești „Theft”

## Scop

- Adaug pe `/en/services/theft` informația despre Decizia nr. 36/2024 și sursa oficială, astfel încât pagina engleză să conțină aceeași precizare juridică ca `/servicii/furt`.
- Nu modific pagina românească, celelalte pagini, calculatoarele, chestionarul, documentele, meniurile, linkurile de limbă sau configurarea SEO.

## Textul de adăugat

În secțiunea „First shoplifting allegation in Romania”, imediat după paragraful care se încheie cu „Decision 6/2020 under Article 229(1)(e).” și înainte de „Having no prior convictions…”, adaug:

> If it is alleged that you entered a shop unlawfully or remained there after closing, I also examine the allegation of theft involving unlawful entry into professional premises, under Article 229(2)(b). In Decision 36/2024, the High Court of Cassation and Justice held that commercial premises serving as a place of business of a legal entity are professional premises if corporate private life is conducted there.

În lista „Legal sources”, imediat după sursa pentru Decizia 6/2020, adaug:

> [High Court of Cassation and Justice, Decision 36/2024 on the concept of professional premises (Romanian)](https://legislatie.just.ro/Public/DetaliiDocument/286647)

Textul englezesc este o traducere nouă a paragrafului românesc, nu un text din arhiva inițială. El trebuie confirmat de Bogdan.

## Implementare tehnică

- Modific numai `content/property-crimes/source.md`, apoi rulez `node scripts/build-property-crimes.mjs` pentru regenerarea fișierelor JSON. Nu editez manual fișierele generate.
- Verific prin testul de concordanță că singura diferență editorială este adăugarea acestui paragraf și a acestei surse.
- Rulez toate testele și compilarea completă, apoi verific în browser, la 390 și 1440 px, paragraful, linkul, ordinea surselor și absența problemelor de afișare.
- Compar pagina cu versiunea anterioară pentru a confirma că nu s-au schimbat alte texte sau funcționalități.

## Publicare și verificări

Modificarea intră în același flux Netlify de publicare. Raportez separat rezultatele locale și cele de pe domeniul principal; nu declar modificarea live înainte să verific adresa publică, paragraful și linkul sursă.

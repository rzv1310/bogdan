# Bloc bio la finalul articolelor despre plângeri

## Domeniu

Modific `/blog/plangere-penala` și `/blog/plangere-prealabila`, în zona finală a fiecărui articol. Textele aprobate, modelele, formularul, calculatorul, celelalte articole și datele structurate rămân neschimbate.

## Modificare

- Imediat sub paragraful existent `Despre autor` și înainte de secțiunea `Surse`, adaug pe ambele pagini același bloc bio folosit la finalul celorlalte articole din Resurse.
- Blocul are poza rotundă de 72 x 72 px aleasă de componenta standard, cu textul alternativ `Avocat Bogdan Lamatic, drept penal București`.
- Apar exact rândurile standard:
  - `Avocat Bogdan Lamatic - Drept Penal Bucuresti`, cu link către Google Maps;
  - `Baroul București · 19+ ani experiență`;
  - `Legal 500 · White-Collar Crime`;
  - `5,0 ★★★★★ din 46 de recenzii Google`.
- Păstrez neschimbat paragraful `Despre autor` existent pe fiecare pagină și nu adaug o a doua descriere sau un alt bloc de recenzii.

## Detalii tehnice

- În `PlangeriArticle.tsx`, refolosesc `LawyerBioBlock` și `GoogleReviewStars`, cu `path={article.path}` și `lang="ro"`, inserate după paragraful asociat titlului `Despre autor`.
- `LawyerBioBlock` primește o opțiune pentru atributul `rel`, cu valoarea actuală implicită pe restul site-ului. Pe cele două articole transmit `noopener noreferrer nofollow`, astfel încât noul link Google Maps să respecte regula `nofollow` deja aplicată tuturor linkurilor externe din aceste pagini.
- Nu modific numărul de recenzii, componenta afișată pe celelalte pagini, textele sursă Markdown, fișierele generate sau schemele JSON-LD. Nu adaug rating sau recenzii în datele structurate.

## Verificări

- Rulez testele existente și build-ul complet, inclusiv regenerarea conținutului și validările SEO.
- Verific în browser la 390 px și 1440 px, pe ambele articole: blocul apare o singură dată, imediat după paragraful `Despre autor` și înainte de `Surse`, cu poza și toate rândurile cerute.
- Verific afișarea pozei, lizibilitatea pe mobil, absența derulării orizontale și funcționarea linkului Google Maps.
- Confirm că toate linkurile externe din cele două articole, inclusiv noul link, au `nofollow`, `noopener` și `noreferrer`, iar consola nu are erori.
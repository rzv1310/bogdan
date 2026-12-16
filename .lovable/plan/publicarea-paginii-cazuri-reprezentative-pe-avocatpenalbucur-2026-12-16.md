# Publicarea paginii /cazuri-reprezentative pe avocatpenalbucuresti.ro

## Ce am verificat acum

Pagina nu are nicio restricție de preview, autentificare sau feature flag. Este deja o pagină publică normală, la fel ca /despre-mine:

- este înregistrată în routerul principal, pe rândul imediat de sub /despre-mine, cu aceeași metodă;
- este în lista de prerandare, iar build-ul de producție generează fișierul static `cazuri-reprezentative/index.html` (57 KB);
- fișierul generat are `index, follow`, canonical propriu către `https://avocatpenalbucuresti.ro/cazuri-reprezentative`, cele 10 cazuri și schema JSON-LD;
- `netlify.toml`, redirecturile și `robots.txt` nu o exclud;
- linkurile există în meniul desktop și mobil, footer, homepage, Despre mine, sitemap.xml (143 de adrese) și /harta-site;
- pe `bogdan.lovable.app/cazuri-reprezentative` pagina răspunde deja 200, cu titlul, canonical și robots corecte.

Problema este doar pe Netlify:

- `avocatpenalbucuresti.ro/cazuri-reprezentative` răspunde 404, iar sitemap-ul live are 142 de adrese;
- domeniul afișează corect modificarea de azi de la 09:25 (fundalul bej de la „Alcool la volan”), dar nimic din ce a fost salvat de la 11:25 încoace;
- deci Netlify primea modificările automat până azi dimineață și s-a oprit exact la versiunea care a adăugat pagina nouă.

Cauza opririi nu o pot confirma de aici, pentru că nu am acces la contul Netlify. Varianta cea mai probabilă: build-ul Netlify al versiunii noi a eșuat (acea versiune a adăugat și uneltele de testare, iar fișierul de dependențe folosit de npm nu a fost actualizat odată cu ele), așa că Netlify a păstrat versiunea anterioară. A doua variantă: versiunea nouă nu a ajuns încă în depozitul din care citește Netlify.

## Pași

1. Reproduc build-ul exact ca pe Netlify: copie curată a proiectului, instalare de la zero a dependențelor (atât cu npm, cât și cu bun), apoi build-ul complet de producție. Dacă eșuează, repar cauza fără a atinge conținutul paginii.
2. Dacă instalarea cu npm eșuează din cauza uneltelor de testare adăugate, aduc lista de dependențe în starea în care Netlify o poate instala (sincronizez fișierul de dependențe prin managerul de pachete sau, dacă nu se poate, scot uneltele de testare din instalarea de producție).
3. Rulez build-ul complet și verific în rezultat: fișierul paginii, 200 la servire statică, `index, follow`, canonical, cele 10 cazuri, un singur JSON-LD identic cu cel aprobat, linkurile din homepage, Despre mine, /harta-site și sitemap.xml.
4. Salvez modificările, ca să ajungă în depozitul sincronizat.
5. Verific din nou domeniul live: 200 pe pagină, meniu, footer, homepage, Despre mine, /harta-site, sitemap.xml. Raportez „live” doar dacă domeniul confirmă.

## Ce ai de făcut tu (dacă domeniul tot nu se actualizează)

În Netlify: deschide site-ul → **Deploys**.

- Dacă ultimul deploy de azi apare cu **Failed**: apasă pe el și trimite-mi textul erorii din log.
- Dacă nu apare niciun deploy după ora 13:25 (ora României): apasă **Trigger deploy → Clear cache and deploy site**.
- Dacă nici așa nu apare versiunea nouă: în Lovable, verifică în setările proiectului că legătura cu GitHub este activă, iar în Netlify, la **Site configuration → Build & deploy → Branch to deploy**, că este selectat `main`.

## Ce nu se schimbă

Textele celor 10 cazuri, schema JSON-LD, designul paginii, celelalte pagini și versiunea în engleză.

## Detalii tehnice

- Rută: `src/routes.tsx` rândul 199; prerandare: `scripts/routes.mjs` rândul 10.
- Versiunea `ae0f845` a modificat `package.json` și `bun.lockb`, dar nu și `package-lock.json`; `npm ci` pe perechea curentă eșuează. Comanda de build a Netlify nu este în `netlify.toml`, deci este setată în interfața Netlify și nu o pot citi.
- `main` local este la `f412b83`; depozitul sincronizat era la `71a33db` la ultima citire.

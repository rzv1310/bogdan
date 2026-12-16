# Completarea secțiunii „English Pages” din /harta-site

## Ce am verificat

- Harta arată acum 117 pagini; secțiunea „English Pages” are 42 de linkuri.
- Fișierul primit conține 141 de pagini: cele 117 existente, în aceeași ordine și cu aceleași denumiri, plus exact cele 24 de linkuri englezești din instrucțiuni, în pozițiile cerute.
- Lista englezească din fișier are 66 de linkuri (42 existente + 24 noi), fără cele trei pagini juridice în engleză.
- Toate cele 24 de adrese noi există deja pe site și în sitemap.xml.
- sitemap.xml are 142 de adrese: 73 românești (inclusiv /harta-site) și 69 englezești. Fără /harta-site rămân 141, adică exact lista din fișier, fără lipsuri și fără adrese în plus.
- Fișierul nu conține liniuțe lungi.

## Ce se schimbă

1. Lista de pagini din modulul de schemă al paginilor informative
   - Lista de rezervă devine cea de 141 de pagini din fișierul primit.
   - Se adaugă lista completă „English Pages” (66 de linkuri), derivată din aceeași listă.
   - Numele cabinetului și al site-ului rămân luate din constanta comună; celelalte funcții existente rămân neschimbate. Nu apare un al doilea generator.

2. Pagina /harta-site
   - Secțiunea „English Pages” afișează cele 66 de linkuri din lista nouă, în locul celor 42 vechi (înlocuire, nu adăugare).
   - Textul linkurilor englezești primește marcajul de limbă engleză.
   - Aspectul, clasele, ordinea secțiunilor și cele trei pagini juridice în engleză din „Informații Legale” rămân la fel.
   - Contorul „Total pagini” și lista din schemă se calculează în continuare din toate secțiunile, în ordinea afișată: vor arăta 141.

3. Verificarea automată la construcția site-ului
   - Pe lângă regulile existente (schema egală cu linkurile vizibile, contor egal), se adaugă: lista hărții trebuie să conțină exact paginile din sitemap.xml fără /harta-site, fără dubluri, cu poziții consecutive de la 1.

## Ce nu se atinge

sitemap.xml, /en/sitemap, paginile individuale, titlurile și descrierile, canonical, hreflang, schema celorlalte pagini, structura vizuală. Nu se introduc redirecționări.

## Verificări după implementare

- HTML-ul construit al paginii: 141 de linkuri reale în conținut, 72 românești și 69 englezești; 66 în „English Pages”, 3 la „Informații Legale”.
- Contor vizibil = numberOfItems = număr de elemente din listă = 141; poziții 1-141 în ordinea vizibilă.
- Compararea adreselor din listă cu sitemap.xml minus /harta-site, cu raportarea oricărei diferențe.
- Un singur bloc de schemă în pagină, atât la încărcare directă, cât și după navigare din și către alte pagini.
- Linkurile din antet, subsol și butoanele de contact nu intră în listă.

## Detalii tehnice

- `src/lib/schema-pagini-informative.ts`: înlocuiesc `snapshot`, adaug `legalEn` și `export const englishPagesRo`; păstrez `schemaBusinessIdentity`, `infoGraph`, `infoPaths`, `infoJsonLd`.
- `src/pages/Sitemap.tsx`: șterg constanta locală `englishPages`, randez `englishPagesRo` (`href`/`name`) cu `<span lang="en">`; `sitemapLinks` = pagini principale + servicii + resurse + `englishPagesRo` + legale.
- `scripts/validate-seo.mjs`: în verificarea pentru `/harta-site`, compar mulțimea URL-urilor din `ItemList` cu `ROUTES` din `scripts/routes.mjs` minus `/harta-site`, verific unicitatea și pozițiile.
- `AGENTS.md`: completez regula existentă despre hartă cu noua verificare.

## De știut

Harta în engleză (/en/sitemap) are propria listă și nu se modifică, conform instrucțiunilor; dacă îi lipsesc aceleași pagini, rămâne așa până la o cerere separată.

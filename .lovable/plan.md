# Schema nouă pentru /servicii și cele 59 de pagini de servicii (RO)

## Ce am verificat

- Modulul `schema-servicii.ts` acoperă 59 de pagini, iar lista lor este identică cu cele 59 de pagini românești de sub `/servicii/` existente pe site. Nu lipsește și nu este în plus nicio pagină.
- Modulul nu conține linii lungi (em/en dash), deci respectă regula site-ului și poate fi copiat neschimbat.
- Astăzi, paginile de servicii își generează schema în trei feluri diferite:
  - pagina `/servicii` și paginile de subservicii, prin mecanismul comun de head (`useSEO`), cu `LegalService`, `BreadcrumbList` și `FAQPage`;
  - câteva pagini pilon, tot prin `useSEO`;
  - 8 pagini pilon au în plus 2-3 scripturi JSON-LD scrise direct în pagină (criminalitate economică, spălare de bani, cripto, reprezentarea victimelor, malpraxis, corupție, infracțiuni rutiere cu victime, incidente la locul de muncă).
- Verificarea automată de la build cere acum, pe orice pagină de servicii, `LegalService` cu descriere, `BreadcrumbList` și `FAQPage` acolo unde există întrebări vizibile. Ea ar respinge schema nouă, deci trebuie adaptată pentru aceste 60 de adrese.
- Verificarea NAP așteaptă pe aceste pagini numele „Avocat Bogdan Lamatic - Drept Penal Bucuresti” și adresa cu „Stefan”. Modulul folosește „Cabinet Avocat Bogdan Lamatic” și „Ștefan”, la fel ca homepage, Despre mine și Contact.

## Ce se schimbă

1. Modulul furnizat devine `src/lib/schema-servicii.ts`, copiat exact, fără modificări de conținut.
2. Pe `/servicii` și pe fiecare dintre cele 59 de pagini, schema veche este înlocuită integral cu graful generat de modul pentru adresa curentă. Titlul SEO și meta descrierea paginii sunt transmise modulului, astfel încât schema să urmeze modificările viitoare ale acestora.
3. Sunt eliminate toate blocurile JSON-LD vechi de pe aceste adrese: cele din mecanismul comun, cele scrise direct în cele 8 pagini pilon și `FAQPage`. Întrebările și răspunsurile vizibile rămân neatinse.
4. Schema ajunge în `<head>`, în HTML-ul prerandat (vizibilă în View Page Source), printr-un singur script per pagină. La navigare, schema paginii precedente este ștearsă și rămâne doar cea a adresei curente - comportament deja existent în mecanismul comun.
5. Pentru o adresă necunoscută modulul nu returnează nimic, deci nu se publică schema altei pagini.

## Ce nu se schimbă

- Homepage, Despre mine, Contact, toate paginile în engleză, blogul și restul site-ului.
- Titluri, meta descrieri, canonical, hreflang, Open Graph, texte, design, navigare, linkuri.
- Identificatorii `@id` pentru cabinet, persoană, WebSite și servicii, exact cum sunt în modul. `/servicii#lista-servicii` este lista celor 59 de pagini; `/servicii#catalog` rămâne catalogul celor 12 categorii de pe homepage.
- Fișierele TXT și JSON-LD din arhivă nu se adaugă în site; le folosesc doar pentru comparație la verificare.

## Verificare

- Compar schema generată pentru toate cele 60 de adrese cu exporturile din arhivă (`jsonld/*.jsonld`), ținând cont că titlul și descrierea vin din pagina curentă.
- Verific HTML-ul prerandat al celor 60 de adrese: un singur script JSON-LD, în `<head>`, cu graful corect.
- Testez în browser navigarea `/servicii` → `/servicii/urmarire-penala` → `/servicii/audiere-politie-parchet` → `/contact` → înapoi, confirmând un singur graf, cel al adresei curente.
- Confirm că întrebările frecvente vizibile, titlurile și meta descrierile sunt identice cu cele dinainte și că paginile în engleză și-au păstrat schema.

## Detalii tehnice

- Integrare prin `useSEO`, nu printr-un `<script>` separat în JSX: mecanismul existent scrie deja schema în `<head>` la prerandare și o înlocuiește la navigare. Paginile transmit `schemas: [serviceGraph(pathname, { title, description })]`; `serviceGraph` este exportat de modul și produce același conținut ca `serviceJsonLd`, serializat o singură dată de `useSEO`/prerender.
- Fișiere atinse: `SubServicePage.tsx`, `src/pages/servicii/index.tsx`, paginile pilon RO din `src/pages/services/` (inclusiv eliminarea scripturilor inline și a importurilor devenite inutile).
- `scripts/nap.mjs`: `ROUTE_NAP` se aplică și pentru `/servicii` și `/servicii/*`.
- `scripts/validate-seo.mjs`: pentru aceste 60 de adrese se cere exact un script JSON-LD cu nodurile `WebPage`/`CollectionPage`, `Service`/`ItemList`, `BreadcrumbList`, `WebSite`, `LegalService`, `Person`, cu `@id`-urile adresei curente și fără `FAQPage`; lista din `/servicii#lista-servicii` trebuie să coincidă cu paginile prerandate de sub `/servicii/`, astfel încât buildul să eșueze dacă se adaugă sau se redenumește o pagină fără actualizarea modulului. Regulile vechi rămân valabile pentru `/en/services/*`.
- Actualizez regula NAP din `AGENTS.md` și nota despre arhitectura schemelor din memorie.

## De reținut

- Pe aceste pagini dispare `FAQPage` din datele structurate, conform instrucțiunilor; întrebările rămân vizibile pe pagină.
- Modificările apar pe site-ul live doar după publicare.

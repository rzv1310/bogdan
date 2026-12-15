# Înlocuirea schemelor JSON-LD pe trei pagini RO

## Schemele aplicate

Înlocuiesc integral schemele existente, folosind exact structura `@context` + `@graph` din fișierele furnizate:

- `/`: `schema-homepage.txt`, cu nodurile WebPage, WebSite, LegalService și Person, inclusiv catalogul complet de servicii.
- `/despre-mine`: `schema-despre-mine.txt`, cu ProfilePage, WebSite, LegalService, Person și BreadcrumbList.
- `/contact`: `schema-contact.txt`, cu ContactPage, WebSite, LegalService, Person și BreadcrumbList.

Păstrez toate proprietățile, valorile, identificatorii `@id`, URL-urile absolute și relațiile dintre entități. Singura normalizare este înlocuirea caracterului `–` din `WebSite.name` cu cratima `-`, impusă de regula de conținut existentă a site-ului.

Schemele vor fi păstrate ca date JSON separate, câte un fișier-sursă pentru fiecare pagină, astfel încât HTML-ul prerandat și validarea automată să folosească aceeași structură.

## Eliminarea schemelor vechi și prerenderizarea

- În `src/pages/Index.tsx` elimin întregul graf vechi, inclusiv vechiul nod FAQPage din JSON-LD. Secțiunea vizibilă cu întrebări frecvente rămâne neschimbată.
- În `src/pages/About.tsx` folosesc noua schemă numai pentru varianta RO; schema și conținutul variantei EN rămân neschimbate.
- În `src/pages/Contact.tsx` elimin vechiul script Attorney din conținut și transmit noua schemă prin apelul `useSEO` existent, fără modificarea titlului, descrierii, canonicalului sau hreflang.
- Fiecare pagină va avea un singur script `application/ld+json`, în `<head>`, generat la build de mecanismul actual de prerenderizare. Nu adaug alte scheme automate.

## Navigarea între pagini

Ajustez gestionarea din `useSEO` astfel încât, la fiecare schimbare de pagină, scriptul JSON-LD gestionat al paginii precedente să fie eliminat înainte de inserarea schemei URL-ului curent. Curățarea va funcționa și atunci când pagina destinație nu are nicio schemă, fără modificarea conținutului sau al schemelor statice ale celorlalte pagini.

## Validările automate

- Actualizez regula care impunea vechiul FAQPage pe homepage și o înlocuiesc cu nodul WebPage furnizat.
- Adaptez validarea NAP strict pentru `/`, `/despre-mine` și `/contact`, astfel încât să accepte numele „Cabinet Avocat Bogdan Lamatic” și adresa „Strada Colonel Ștefan Stoika 22” din fișiere. Pentru toate celelalte pagini, valorile și regulile NAP rămân neschimbate.
- Pe `/despre-mine` și `/contact`, validatorul nu va mai impune proprietatea `description` pe LegalService, deoarece schemele furnizate nu o conțin și nu o voi adăuga.
- Adaug o comparație automată între fiecare JSON-LD prerandat și fișierul-sursă corespunzător, pentru a bloca omiterea sau adăugarea ulterioară de proprietăți și entități.

## Ce rămâne neschimbat

Nu modific textele vizibile, recenziile și ratingul afișat, întrebările frecvente vizibile, formularele, designul, metadata SEO, canonicalurile, hreflang sau linkurile interne. Nu modific `/en`, `/en/about`, `/en/contact` și nicio altă pagină RO sau EN.

## Verificare

- Rulez construcția și toate validările SEO existente.
- Inspectez HTML-ul generat pentru cele trei rute, fără executarea JavaScriptului: câte un singur JSON-LD în `<head>`, sintaxă validă și corespondență integrală cu fișierele-sursă.
- Testez în browser navigarea `/` → `/despre-mine` → `/contact` → alte pagini și înapoi, verificând că schema anterioară dispare și rămâne exclusiv cea a URL-ului curent.
- Compar titlurile, metadescrierile, canonicalurile, Open Graph, hreflang, conținutul vizibil și schemele paginilor EN înainte și după modificare.
- După publicare, schema va putea fi verificată și în „View Page Source” pe adresele live; până la publicare, confirmarea se face pe HTML-ul prerandat și în previzualizare.

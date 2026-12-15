# Corecții rămase: URL-ul /servicii și experiența 19+ ani

## 1. Uniformizarea /servicii/ → /servicii

Ce am constatat:
- Pe homepage-ul RO, linkul „Vezi toate serviciile” duce la `/servicii/` (cu slash la final). Este singurul link intern de acest fel; varianta EN duce deja corect la `/en/services`.
- Pe site-ul live, atât `/servicii` cât și `/servicii/` răspund cu 200, fără redirect. Același lucru se întâmplă și la subpagini (de exemplu `/servicii/alcool-la-volan/`). Canonicalul indică deja varianta fără slash.

Ce schimb:
- Linkul „Vezi toate serviciile” din homepage-ul RO va duce la `/servicii`.
- Redirect 301 de la orice adresă cu slash la final către varianta fără slash: `/servicii/` → `/servicii`, dar și subpaginile de servicii și restul paginilor (RO și EN), ca să nu rămână aceeași dublură în altă parte. Pagina principală `/` rămâne neatinsă. Parametrii din adresă se păstrează.
- O verificare automată la construire care oprește publicarea dacă apare din nou un link intern cu slash la final.

## 2. Experiența: 18+ → 19+ ani pe tot site-ul

Înlocuiesc toate cele aproximativ 55 de mențiuni, RO și EN:
- Titluri de pagină: titlul implicit al site-ului și titlul homepage-ului RO („... | 19+ ani experiență | Sector 1”).
- Meta descriptions (și, implicit, Open Graph și descrierile din JSON-LD, care preiau aceleași texte): paginile pilon și toate subserviciile RO și EN.
- Texte vizibile: rândul de sub recenzii din hero, blocul de prezentare de pe homepage și de pe paginile de servicii („Baroul București · 19+ ani experiență” / „Bucharest Bar · 19+ years of experience”), secțiunea „De ce să lucrezi cu un avocat specializat în drept penal”, footerul, introducerile paginilor de servicii.
- Formulări echivalente: „peste 18 ani” → „peste 19 ani”, „de 18 ani” → „de 19 ani”, „18 ani experiență” → „19 ani experiență”, „over 18 years” → „over 19 years”, „more than 18 years” → „more than 19 years”.

Ce nu ating:
- Referințele legale care conțin 18 (art. 18^1 - 18^5 din Legea 78/2000 etc.).
- Mențiunile „din 2007” (rămân corecte: 2007 + 19 = 2026).

## Verificare

- Căutare în tot proiectul: nicio mențiune de experiență cu 18 rămasă, nici în paginile generate (title, description, og:*, JSON-LD).
- Click pe „Vezi toate serviciile” în homepage: ajunge la `/servicii`.
- Redirectul 301 poate fi confirmat definitiv doar pe site-ul live, după publicare; îl verific local cât permite mediul și spun clar ce a rămas de confirmat.

## Detalii tehnice

- `src/pages/Index.tsx`: `to="/servicii/"` → `to="/servicii"`; title, textul din hero.
- Redirect: site-ul live rulează pe Netlify, iar paginile sunt generate ca `ruta/index.html` cu `pretty_urls = false`, deci ambele forme sunt servite. Regulile `[[redirects]]` din Netlify nu disting slash-ul final, așa că adaug o funcție edge `netlify/edge-functions/strip-trailing-slash.ts` (301, doar pentru cereri de pagini, fără fișiere cu extensie), declarată în `netlify.toml` pe `/*`. Ca plasă de siguranță pe găzduirea Lovable, o normalizare a adresei în aplicație (`replace`) pentru rutele cu slash final.
- `scripts/validate-seo.mjs`: eșec la build pentru `href` intern terminat în `/` (altul decât `/`).
- 19+: `index.html`, `src/lib/translations.ts`, `src/lib/subServices/{ro,en}.ts`, `src/components/services/LawyerBioBlock.tsx`, `src/components/layout/Footer.tsx`, paginile pilon din `src/pages/services/` și `src/pages/en/services/`.
- Actualizez memoria proiectului (blocul de bio: „19+ ani experiență”) și adaug o regulă în `AGENTS.md` pentru slash-ul final.

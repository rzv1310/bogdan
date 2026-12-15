# Corectarea regiunilor semantice și a elementelor main duplicate

## Stare confirmată

`src/components/layout/Layout.tsx` înconjoară deja conținutul fiecărei rute cu un `<main>`. În plus, 23 de fișiere de pagină declară încă 24 de elemente `<main>` proprii, inclusiv două variante în `About.tsx`. Bannerul de cookie-uri și controalele flotante de contact sunt afișate în afara unei regiuni semantice denumite.

## Modificări

### 1. Un singur landmark principal

- Păstrez `<main>` din `Layout.tsx` ca singurul landmark principal pentru toate rutele, între header și footer.
- Înlocuiesc elementele `<main>` din cele 23 de fișiere de pagină cu `<div>`, păstrând exact clasele, atributele, conținutul și comportamentul existente.
- Modificarea acoperă homepage-urile RO și EN, pagina Despre mine, serviciile cu element propriu, articolele, calculatoarele, paginile legale, hărțile site-ului și pagina 404.

### 2. Regiuni semantice pentru conținutul global

- Transform containerul bannerului de cookie-uri într-o regiune denumită prin titlul „Folosim cookie-uri” / „We use cookies”.
- Transform bara mobilă de contact într-un `<nav>` cu etichetă accesibilă RO/EN.
- Încadrez butonul flotant WhatsApp într-un `<aside>` denumit, fără să schimb poziția sau aspectul.

Nu modific textele vizibile, linkurile, formularele, stilurile, schema JSON-LD sau comportamentul consimțământului.

## Verificare

- Verific static că singurul `<main>` rămas în aplicație este cel din `Layout.tsx`.
- Rulez o verificare axe-core temporară, fără dependențe noi în proiect, pentru regulile `landmark-main-is-top-level`, `landmark-no-duplicate-main`, `landmark-unique` și `region`.
- Testez în browser pagini reprezentative RO și EN: homepage, Despre mine, serviciu, articol, calculator, pagină legală, hartă site și 404.
- Confirm pe mobil și desktop că bannerul de cookie-uri, butonul WhatsApp și bara de contact rămân vizual și funcțional neschimbate.
- Verific rezultatul construcției și validările SEO existente.

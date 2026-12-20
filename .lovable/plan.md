# Linkuri către începutul paginilor de plângeri

## Ce am constatat

- Există 18 linkuri cu ancora către cele două pagini: 1 pe homepage, 7 în paginile de servicii, 9 între cele două articole și 1 în formularul online.
- La o adresă fără ancora, navigarea existentă duce automat la începutul paginii. Nu este nevoie de o schimbare în mecanismul de derulare.

## Ce se schimbă

1. Toate cele 18 linkuri primesc adresa curată, fără fragment:
   - `/blog/plangere-penala`
   - `/blog/plangere-prealabila`
2. Se elimină numai partea de după `#`, inclusiv pentru `#completeaza-online`, `#model-...`, `#termen`, `#familie`, `#durata` și celelalte ancore de intrare.
3. Regula se aplică tuturor linkurilor din afara paginii-țintă, inclusiv celor dintre cele două articole și celui din formularul online.

## Ce rămâne neschimbat

- Textele linkurilor, propozițiile, aspectul și poziția lor.
- Ancorele și butoanele care navighează în interiorul aceleiași pagini de plângeri.
- Formularul, descărcările, datele structurate, canonical, sitemap și restul paginilor.

## Verificare

- Căutare automată după orice link rămas cu `#` către cele două pagini din afara paginii-țintă.
- În browser: click pe linkul din homepage, pe exemplele din servicii și pe linkurile dintre articole; fiecare deschide adresa curată și începutul paginii.
- Verificarea că ancorele interne ale articolelor funcționează în continuare.
- Testele existente și compilarea completă, inclusiv validările SEO și regenerarea fișierelor construite din surse.

## Detalii tehnice

- Se modifică adresele din `src/pages/Index.tsx`, `src/lib/subServices/ro.ts`, `content/plangeri/*.md` și `src/generator/App.tsx`.
- După modificarea textelor-sursă se regenerează `src/lib/schemas/plangeri.json`; după modificarea formularului se reconstruiește `public/instrumente/generator-plangere.html`, păstrând izolarea și lipsa urmăririi.
- Nu se schimbă `Layout.tsx`: acesta aduce deja pagina la poziția zero când adresa nu are fragment.

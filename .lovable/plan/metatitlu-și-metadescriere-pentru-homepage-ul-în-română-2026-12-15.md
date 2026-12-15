# Metatitlu și metadescriere pentru homepage-ul în română

## Ce se schimbă

- **Metatitlu** (homepage RO) devine:
  `Avocat Penal București - Bogdan Lamatic | 18+ ani experiență | Sector 1`
- **Metadescriere** (homepage RO) devine:
  `Avocat penal în București, membru al Baroului București din 2007. Asistență la audieri, percheziții, rețineri și procese penale. Sună la 0745 506 443.`

## Ce rămâne neschimbat

- Paginile în engleză și toate celelalte pagini în română
- Textele vizibile de pe homepage, butoanele, imaginile
- Schemele JSON-LD, cuvintele cheie, linkurile canonical și hreflang

## Detalii tehnice

- O singură modificare, în `src/pages/Index.tsx`, în blocul `useSEO` (liniile `title` și `description`).
- Valorile se propagă automat în `og:title`, `og:description`, `twitter:title`, `twitter:description` și în HTML-ul static generat la prerender, deci crawlers le văd.
- Titlul folosește cratima `-`, conform regulii de build care interzice cratima lungă; validarea SEO nu limitează lungimea titlului.
- Telefonul din descriere rămâne scris exact cum l-ai trimis (`0745 506 443`). Pe restul site-ului apare `+40 745 506 443` - spune-mi dacă vrei și aici formatul cu `+40`.

## Verificare

- Build fără erori.
- Căutare în cod ca să confirm că vechiul titlu și vechea descriere nu mai apar nicăieri.

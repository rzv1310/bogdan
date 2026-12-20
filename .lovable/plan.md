# Bloc WhatsApp în articolul despre plângerea penală

## Ce se schimbă

Doar pagina `/blog/plangere-penala` primește un bloc nou de contact pe WhatsApp.

Loc: la finalul secțiunii „Cum depui o plângere penală online?”, imediat după paragraful care se încheie cu „…mergi personal sau depune documentul semnat prin scrisoare recomandată.” și înainte de titlul „În cât timp poți depune o plângere penală?”.

Conținut, exact și numai atât:

- Titlu (paragraf, grosime 600, nu titlu de secțiune): „Vrei să mă ocup eu de plângerea ta penală?”
- Buton cu pictograma WhatsApp: „Scrie-mi pe WhatsApp”
- Text mic sub buton: „Prima discuție și analiza preliminară a actelor sunt gratuite și confidențiale.”

## Aspect

- Fundal bej, același ca în restul articolului (`#faf0e6`), contur subtil (`#e8d9c5`), colțuri rotunjite, fără umbră și fără animații.
- Spațiu interior 20 px pe mobil, 28 px pe desktop; 32 px distanță față de textul de deasupra și de dedesubt.
- Fotografia rotundă a lui Bogdan, cea folosită deja în blocul de autor: 64 px pe mobil, 80 px pe desktop.
- Desktop (de la 768 px): fotografia în stânga; titlul, butonul și textul mic în dreapta, aliniate la stânga.
- Mobil: fotografia centrată sus, titlul centrat, butonul pe toată lățimea, textul mic centrat.

```text
Desktop                                   Mobil
+--------------------------------------+  +----------------------+
| (foto)  Vrei să mă ocup eu de ...?   |  |        (foto)        |
|         [ WhatsApp  Scrie-mi pe ... ]|  |  Vrei să mă ocup ... |
|         Prima discuție și analiza ...|  | [ Scrie-mi pe WA   ] |
+--------------------------------------+  |  Prima discuție ...  |
                                          +----------------------+
```

## Butonul WhatsApp

- Text alb, grosime 600, pictograma WhatsApp albă în stânga, înălțime minimă 48 px, colțuri ca la celelalte butoane.
- Culoare: `#128C4A` cu text alb are contrast 4,31:1, sub pragul AA de 4,5:1. Folosesc `#11854A` (4,69:1), cea mai apropiată nuanță care trece, și `#0F7A42` la trecerea cu mouse-ul (5,41:1).
- Legătură obișnuită, deschisă în filă nouă, cu `rel="noopener noreferrer"` exact ca în cerință. Este excepția aleasă de tine de la regula „toate linkurile externe au nofollow”; celelalte linkuri externe rămân cu `nofollow`.
- Adresa exactă din cerință, către 40745506443, cu mesajul precompletat „Bună ziua, domnule avocat! Am nevoie de ajutor pentru redactarea și depunerea unei plângeri penale.” Mesajul nu se trimite singur.
- Fără widgeturi, scripturi sau biblioteci noi. Nimic din formularul online nu ajunge în adresă.

## Ce rămâne neschimbat

Zona de sus și lista de descărcare, celelalte blocuri de contact, formularul, toate textele articolului, cuprinsul, ierarhia titlurilor, bara de jos de pe mobil, titlul și descrierea paginii, adresa canonică, sitemap-ul, datele structurate, pagina `/blog/plangere-prealabila` și restul site-ului.

## Verificare

- În browser la 360, 390, 768 și 1440 px: poziția exactă, fotografia încărcată, contrastul butonului măsurat, numărul și mesajul precompletat decodat (inclusiv diacriticele), fără suprapuneri și fără derulare orizontală.
- Blocul și legătura există în pagina generată înainte de rularea scripturilor.
- Cuprinsul și datele structurate sunt identice cu cele dinainte; pagina plângerii prealabile nu conține blocul.
- Testele existente plus teste noi pentru bloc; compilarea completă cu validările SEO.

## Publicare

Nu pot publica eu pe avocatpenalbucuresti.ro: site-ul se actualizează prin Netlify din codul salvat. Salvez modificarea, iar după ce apare pe domeniu, la „verifică live” repet verificările direct acolo.

## Detalii tehnice

- `content/plangeri/plangere-penala.md`: un marcaj `<!-- WHATSAPP -->` după paragraful de la finalul secțiunii `depunere-online`; apoi `node scripts/build-plangeri.mjs` regenerează `plangeri.json` (`plangeri-meta.json` trebuie să rămână identic, deci JSON-LD neschimbat).
- Componentă nouă `src/components/plangeri/WhatsAppCta.tsx`, randată din ramura `marker` din `PlangeriArticle.tsx`; texte și adresă în `src/lib/plangeri/ui.ts`. Paragraf `<p class="font-semibold">`, fără `h2`/`h3`, deci fără intrare în cuprins.
- Imagine: `/lovable-uploads/avocat_bogdan_lamatic_headshot.webp`, `width`/`height` explicite, `loading="lazy"`, `decoding="async"`, `rounded-full object-cover`, `h-16 w-16 md:h-20 md:w-20`.
- Testul existent pentru `nofollow` pe linkurile externe exclude explicit acest buton; test nou verifică `href` exact, `target`, `rel` fără `nofollow`, poziția între paragraf și titlul următor și absența de pe cealaltă pagină.
- Memoria articolelor notează excepția de `rel`.

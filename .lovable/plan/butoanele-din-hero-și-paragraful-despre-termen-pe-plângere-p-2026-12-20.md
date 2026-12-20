# Butoanele din hero și paragraful despre termen pe Plângere prealabilă

## Rezultat

Pe `/blog/plangere-prealabila`:

- Paragraful care începe cu „Nu ești sigur de la ce dată se calculează termenul sau crezi că acesta a expirat?” va avea fundal bej `#faf0e6`, cu colțuri rotunjite și spațiere interioară. Textul și linkul telefonic rămân neschimbate.
- În zona de sus, cele 2 descărcări separate vor fi înlocuite de un singur buton „Descarcă model”.
- Butonul va deschide aceeași listă ca pe `/blog/plangere-penala`, dar numai cu „Descarcă Word” și „Descarcă PDF”, inclusiv pictogramele și descrierile „Model editabil” și „Gata de tipărit”.
- Al doilea buton va fi „Calculează termenul” și va duce în continuare la `#calculator`.
- Pe mobil, „Descarcă model” și „Calculează termenul” vor fi așezate unul sub altul și vor ocupa toată lățimea disponibilă, ca butoanele din pagina „Plângere penală”.
- Comportamentul listei rămâne același: deschidere și închidere din buton, închidere la Escape sau click în afară, navigare din tastatură și opțiuni reale de descărcare.
- După alegerea Word sau PDF, blocul de contact din hero se va schimba exact ca în prezent, fără un al doilea mesaj.

## Modificări

1. În textul sursă al articolului se schimbă numai eticheta „Calculează orientativ termenul” în „Calculează termenul”. Adresele Word, PDF și ancora calculatorului rămân neschimbate.
2. Componenta existentă pentru acțiunile din hero primește configurarea specifică articolului: eticheta butonului principal, acțiunea secundară și descrierile opțiunilor. Astfel, pagina „Plângere penală” își păstrează exact textele, lista cu 3 opțiuni, butonul pentru completare online și nota de sub acesta.
3. Se activează componenta și pentru hero-ul paginii „Plângere prealabilă”, cu lista de 2 formate și butonul separat către calculator.
4. Paragraful precizat este evidențiat individual în secțiunea calculatorului, fără să primească fundal și celelalte paragrafe.
5. Se regenerează datele articolului din Markdown. Documentele, calculatorul, datele structurate, celelalte texte și restul paginilor nu se modifică.

## Teste și verificare

- Se actualizează testul care spunea că articolul „Plângere prealabilă” nu folosește grupul special de butoane.
- Se adaugă verificări pentru eticheta „Descarcă model”, cele 2 opțiuni din listă, noul text „Calculează termenul”, păstrarea descărcărilor și schimbarea blocului de contact după descărcare.
- Se verifică fundalul bej numai pe paragraful cerut.
- Testele existente pentru pagina „Plângere penală” trebuie să rămână trecute, astfel încât aspectul și comportamentul ei să nu se schimbe.
- Se rulează toate testele și compilarea completă.
- În browser se verifică pagina la 390 px și 1440 px: lățimea butoanelor pe mobil, deschiderea listei, descărcările Word și PDF, saltul la calculator, navigarea din tastatură și absența derulării orizontale.

## Fișiere vizate

- `content/plangeri/plangere-prealabila.md`
- `src/components/plangeri/HeroActions.tsx`
- `src/components/plangeri/PlangeriArticle.tsx`
- `src/components/plangeri/PlangeriArticle.test.tsx`
- `src/lib/plangeri/ui.ts`
- `src/lib/schemas/plangeri.json`, regenerat din Markdown

# Linkuri contextuale către homepage

Adaug câte un singur link contextual nou către homepage pe fiecare dintre cele 18 pagini RO indicate în document. Folosesc frazele și pozițiile exacte din document, cu ancorele de mai jos. Pentru „Alcool la volan” folosesc fraza finală recomandată la sfârșitul documentului, nu varianta inițială din tabel.

| Pagină | Ancoră către homepage | Poziție |
|---|---|---|
| Audiere la poliție | avocat penal din București | La începutul secțiunii „Ce fac pentru tine înainte și în timpul audierii” |
| Reținere 24 de ore | avocat specializat în drept penal | După prima frază din „Ce îmi spui când mă contactezi pentru o reținere” |
| Arest preventiv | avocat penalist în București | La finalul secțiunii „Ce trebuie să-mi spui când mă suni”, după listă |
| Percheziție domiciliară | avocat de drept penal | Imediat după H2 „Percheziția are loc chiar acum?” |
| Percheziție informatică | avocat cu experiență în dosare penale | La finalul secțiunii despre telefonul sau laptopul ridicat |
| Urmărire penală | avocat penal în București | La finalul secțiunii „De ce riști dacă mergi singur la audiere” |
| Avocat DIICOT | avocat specializat în materie penală | După primul paragraf din secțiunea despre strategia dosarului DIICOT |
| Avocat DNA | avocat penalist | La finalul secțiunii „De ce primele etape ale dosarului sunt importante” |
| Trafic de droguri | avocat de drept penal din București | La finalul secțiunii despre traficul de droguri în legislația românească |
| Alcool la volan | avocat penal din Capitală | La finalul secțiunii „Ce trebuie să-mi trimiți”, după lista documentelor |
| Droguri la volan | avocat cu specializare penală | La finalul secțiunii „Ce analizez imediat într-un dosar de droguri la volan” |
| Evaziune fiscală | avocat penalist din București | La începutul secțiunii „Ce trebuie să-mi trimiți pentru prima evaluare” |
| Spălare de bani | avocat Bogdan Lamatic | La finalul introducerii, păstrând separat blocul și linkul Google Maps existent |
| Înșelăciune | avocat cu experiență în drept penal | La finalul secțiunii „Ce analizez într-un dosar de înșelăciune” |
| Control judiciar | avocat penal în Capitală | După primul paragraf din „Ce analizez în cazul controlului judiciar” |
| Delapidare | avocat pentru dosare penale | La finalul secțiunii „Ce analizez imediat într-un dosar de delapidare” |
| Șantaj | avocat penalist din Capitală | La finalul secțiunii „Șantaj sau simplă amenințare?” |
| Violență domestică | avocat cu experiență în penal | Imediat după H2 „Ai fost chemat la Poliție sau Parchet?” |

Ancorele repetate din document sunt diversificate doar pe „Alcool la volan”, „Droguri la volan”, „Control judiciar”, „Delapidare”, „Șantaj” și „Violență domestică”. Celelalte ancore rămân exact cele furnizate.

## Implementare tehnică

- Modific cele 15 obiecte RO corespunzătoare din `src/lib/subServices/ro.ts`, folosind segmentele de paragraf cu link intern deja suportate de `SubServicePage`.
- Modific separat `src/pages/services/urmarire-penala.tsx`, `src/pages/services/cauze-penale-privind-droguri.tsx` și `src/pages/services/spalare-de-bani-si-ascundere-de-bunuri.tsx`.
- Fiecare ancoră va randa un link intern cu `href="/"`, fără `nofollow`, `sponsored` sau `target="_blank"`, cu același stil vizual ca linkurile interne existente.
- Nu modific paginile EN, breadcrumb-urile, headerul, footerul, FAQ-urile sau datele Schema.org.

## Verificare

- Rulez construcția și validările SEO existente.
- Verific toate cele 18 pagini randate: fraza și poziția corectă, o singură inserare contextuală nouă, destinația `/` și absența atributelor interzise.
- Verific că ancorele către homepage sunt distincte și că linkul Google Maps de pe pagina „Spălare de bani” rămâne neschimbat.
- Formulările juridice trebuie validate de Bogdan înainte de publicare, conform notei din document.

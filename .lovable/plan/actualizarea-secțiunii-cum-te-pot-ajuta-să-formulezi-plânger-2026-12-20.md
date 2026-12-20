# Actualizarea secțiunii „Cum te pot ajuta să formulezi plângerea?”

## Modificarea cerută

Pe pagina `/blog/plangere-penala`, secțiunea va conține exact următorul text:

„Pentru o primă discuție, nu este nevoie să ai deja toate documentele. Spune-mi când ai aflat de faptă, ce s-a întâmplat și ce dovadă s-ar putea pierde dacă așteptăm.

În calitate de avocat penal în București, pot să analizez documentele, să redactez plângerea, să formulez cereri de administrare a probelor și să te asist la audieri. Dacă urmărești recuperarea prejudiciului, discutăm și despre reprezentarea ta ca persoană vătămată.”

Expresia „avocat penal în București” va fi un link intern către homepage. Linkul existent de pe „reprezentarea ta ca persoană vătămată” rămâne neschimbat.

Nu modific alte texte, linkuri, aspectul paginii sau datele structurate.

## Detalii tehnice

- Modific al doilea paragraf din `content/plangeri/plangere-penala.md`; primul paragraf este deja identic cu textul cerut.
- Regenerez conținutul articolului cu `node scripts/build-plangeri.mjs`.
- Verific în browser noul text și faptul că linkul deschide homepage-ul, apoi rulez testele și compilarea completă.

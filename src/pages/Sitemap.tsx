import { Link } from "react-router-dom";
import { useInfoSEO } from "@/hooks/useInfoSEO";
import { englishPagesRo, sitemapItems, type SitemapLink } from "@/lib/schema-pagini-informative";
import { Home, Briefcase, Phone, User, FileText, Globe, Shield, Cookie } from "lucide-react";

const mainPages = [
  { url: "/", title: "Pagina Principală - Avocat Penal București", icon: Home },
  { url: "/despre-mine", title: "Despre Mine - Avocat Bogdan Lamatic", icon: User },
  { url: "/cazuri-reprezentative", title: "Cazuri reprezentative", icon: FileText },
  { url: "/contact", title: "Contact - Consultații Juridice", icon: Phone },
];

const resourcePages = [
  { url: "/blog", title: "Resurse - Articole Juridice" },
  { url: "/calculator-despagubiri", title: "Calculator Despăgubiri" },
  { url: "/te-cheama-politia-prin-telefon", title: "Te cheamă poliția prin telefon?" },
  { url: "/cearta-loc-parcare-dosar-penal", title: "Ceartă pentru un loc de parcare" },
  { url: "/protest-bucuresti-amenda-sau-dosar-penal", title: "Protest București: amendă sau dosar penal" },
  { url: "/delapidare-universitatea-bucuresti-arestare", title: "Delapidare la Universitatea din București" },
  { url: "/blog/plangere-penala", title: "Plângere penală - Model Word și PDF" },
  { url: "/blog/plangere-prealabila", title: "Plângerea prealabilă - Termen și retragere" },
];

const services = [
  { url: "/servicii", title: "Toate serviciile" },
  { url: "/servicii/urmarire-penala", title: "Urmărire Penală - Apărare din Prima Oră" },
  { url: "/servicii/masuri-preventive", title: "Măsuri Preventive - Intervenție Imediată" },
  { url: "/servicii/infractiuni-contra-persoanei", title: "Infracțiuni Contra Persoanei - Apărare Penală" },
  { url: "/servicii/audiere-politie-parchet", title: "Audiere Poliție și Parchet - Asistență la Declarație" },
  { url: "/servicii/perchezitie-domiciliara", title: "Percheziție Domiciliară - Asistență Imediată" },
  { url: "/servicii/perchezitie-informatica", title: "Percheziție Informatică - Telefon, Laptop, Date" },
  { url: "/servicii/avocat-diicot", title: "Avocat DIICOT - Criminalitate Organizată" },
  { url: "/servicii/avocat-dna", title: "Avocat DNA - Dosare de Corupție" },
  { url: "/servicii/criminalitate-economica", title: "Criminalitate Economică - Servicii Juridice" },
  { url: "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice", title: "Infracțiuni de Corupție și Funcție Publică" },
  { url: "/servicii/investigatii-privind-activele-cripto", title: "Investigații Cripto - Active Digitale" },
  { url: "/servicii/cauze-penale-privind-droguri", title: "Cauze Penale Droguri - Apărare Juridică" },
  { url: "/servicii/spalare-de-bani-si-ascundere-de-bunuri", title: "Spălare de Bani și Ascundere Bunuri" },
  { url: "/servicii/neglijenta-profesionala-si-malpraxis", title: "Neglijență Profesională și Malpraxis" },
  { url: "/servicii/despagubiri-malpraxis-medical", title: "Despăgubiri malpraxis medical" },
  { url: "/servicii/raspundere-penala-medic", title: "Răspundere penală medic" },
  { url: "/servicii/comisia-de-malpraxis", title: "Comisia de malpraxis" },
  { url: "/servicii/vatamare-corporala-din-culpa-medicala", title: "Vătămare corporală din culpă medicală" },
  { url: "/servicii/ucidere-din-culpa-medicala", title: "Ucidere din culpă medicală" },
  { url: "/servicii/plangere-colegiul-medicilor", title: "Plângere Colegiul Medicilor" },
  { url: "/servicii/malpraxis-stomatologic", title: "Malpraxis stomatologic" },
  { url: "/servicii/infractiuni-rutiere-cu-victime", title: "Infracțiuni Rutiere cu Victime" },
  { url: "/servicii/raspundere-penala-incidente-locul-de-munca", title: "Răspundere Penală Locul de Muncă" },
  { url: "/servicii/reprezentarea-victimelor-in-procese-penale", title: "Reprezentarea Victimelor în Procese Penale" },
  { url: "/servicii/evaziune-fiscala", title: "Evaziune fiscală" },
  { url: "/servicii/inselaciune-frauda", title: "Înșelăciune și fraudă" },
  { url: "/servicii/delapidare", title: "Delapidare" },
  { url: "/servicii/fals-si-uz-de-fals", title: "Fals și uz de fals" },
  { url: "/servicii/bancruta-frauduloasa", title: "Bancrută frauduloasă" },
  { url: "/servicii/frauda-informatica", title: "Fraudă informatică" },
  { url: "/servicii/dare-luare-de-mita", title: "Dare și luare de mită" },
  { url: "/servicii/trafic-de-influenta", title: "Trafic de influență" },
  { url: "/servicii/abuz-in-serviciu", title: "Abuz în serviciu" },
  { url: "/servicii/neglijenta-in-serviciu", title: "Neglijență în serviciu" },
  { url: "/servicii/conflict-de-interese", title: "Conflict de interese" },
  { url: "/servicii/fonduri-europene", title: "Fonduri europene" },
  { url: "/servicii/sechestru-asigurator", title: "Sechestru asigurător" },
  { url: "/servicii/alcool-la-volan", title: "Alcool la volan" },
  { url: "/servicii/droguri-la-volan", title: "Droguri la volan" },
  { url: "/servicii/parasirea-locului-accidentului", title: "Părăsirea locului accidentului" },
  { url: "/servicii/refuz-prelevare-probe-biologice", title: "Refuz prelevare probe biologice" },
  { url: "/servicii/conducere-fara-permis", title: "Conducere fără permis" },
  { url: "/servicii/accident-rutier-cu-victime", title: "Accident rutier cu victime" },
  { url: "/servicii/confiscare", title: "Confiscare" },
  { url: "/servicii/despagubiri-accident-rutier", title: "Despăgubiri accident rutier" },
  { url: "/servicii/despagubiri-vatamare-corporala", title: "Despăgubiri vătămare corporală" },
  { url: "/servicii/loviri-vatamare-corporala", title: "Loviri și vătămare corporală" },
  { url: "/servicii/violenta-domestica", title: "Violență domestică" },
  { url: "/servicii/lipsire-de-libertate-amenintare", title: "Lipsire de libertate și amenințare" },
  { url: "/servicii/santaj-hartuire", title: "Șantaj și hărțuire" },
  { url: "/servicii/viol-agresiune-sexuala", title: "Viol și agresiune sexuală" },
  { url: "/servicii/omor-ucidere-din-culpa", title: "Omor și ucidere din culpă" },
  { url: "/servicii/detinere-droguri-consum-propriu", title: "Deținere droguri pentru consum propriu" },
  { url: "/servicii/grup-infractional-organizat", title: "Grup infracțional organizat" },
  { url: "/servicii/trafic-international-de-droguri", title: "Trafic internațional de droguri" },
  { url: "/servicii/retinere-24-ore", title: "Reținere 24 de ore" },
  { url: "/servicii/arest-preventiv", title: "Arest preventiv" },
  { url: "/servicii/control-judiciar", title: "Control judiciar" },
  { url: "/servicii/arest-la-domiciliu", title: "Arest la domiciliu" },
  { url: "/servicii/aparare-instanta-penala", title: "Apărare în instanță și căi de atac" },
  { url: "/servicii/camera-preliminara", title: "Camera preliminară" },
  { url: "/servicii/judecata-prima-instanta", title: "Judecata în primă instanță" },
  { url: "/servicii/apel-penal", title: "Apel penal" },
  { url: "/servicii/acord-recunoastere-vinovatie", title: "Acord de recunoaștere a vinovăției" },
  { url: "/servicii/procedura-simplificata", title: "Procedura simplificată de judecată" },
  { url: "/servicii/recurs-in-casatie", title: "Recurs în casație" },
  { url: "/servicii/contestatie-in-anulare", title: "Contestație în anulare" },
  { url: "/servicii/revizuire-penala", title: "Revizuire penală" },
  { url: "/servicii/redeschiderea-procesului-penal", title: "Redeschiderea procesului penal" },
  { url: "/servicii/drept-penal-international", title: "Drept penal internațional" },
  { url: "/servicii/extradare", title: "Extrădare" },
  { url: "/servicii/mandat-european-arestare", title: "Mandat european de arestare" },
  { url: "/servicii/interpol", title: "Notificări roșii INTERPOL" },
  { url: "/servicii/recunoastere-hotarari-penale-straine", title: "Recunoașterea hotărârilor penale străine" },
  { url: "/servicii/transfer-persoane-condamnate", title: "Transferul persoanelor condamnate" },
  { url: "/servicii/avocat-cetateni-straini", title: "Asistență penală pentru cetățeni străini" },
  { url: "/servicii/executarea-pedepselor", title: "Executarea pedepselor și reabilitare" },
  { url: "/servicii/liberare-conditionata", title: "Liberare condiționată" },
  { url: "/servicii/reabilitare-cazier-judiciar", title: "Reabilitare și ștergere cazier judiciar" },
  { url: "/servicii/contestatie-executare-penala", title: "Contestație la executare penală" },
  { url: "/servicii/contopirea-pedepselor", title: "Contopirea pedepselor" },
  { url: "/servicii/amanarea-executarii-pedepsei", title: "Amânarea executării pedepsei" },
  { url: "/servicii/intreruperea-executarii-pedepsei", title: "Întreruperea executării pedepsei" },
  { url: "/servicii/suspendarea-executarii-pedepsei", title: "Suspendarea executării pedepsei sub supraveghere" },
  { url: "/servicii/prescriptia-executarii-pedepsei", title: "Prescripția executării pedepsei" },
  { url: "/servicii/revocarea-suspendarii", title: "Revocarea suspendării executării pedepsei" },
  { url: "/servicii/infractiuni-contra-patrimoniului", title: "Infracțiuni contra patrimoniului" },
  { url: "/servicii/furt", title: "Furt și furt calificat" },
  { url: "/servicii/furt-in-scop-de-folosinta", title: "Furt în scop de folosință" },
  { url: "/servicii/talharie", title: "Tâlhărie și tâlhărie calificată" },
  { url: "/servicii/abuz-de-incredere", title: "Abuz de încredere" },
  { url: "/servicii/tainuire", title: "Tăinuire" },
  { url: "/servicii/distrugere", title: "Distrugere" },
  { url: "/servicii/tulburare-de-posesie", title: "Tulburare de posesie" },
  { url: "/servicii/insusirea-bunului-gasit", title: "Însușirea bunului găsit" },
  { url: "/servicii/gestiune-frauduloasa", title: "Gestiune frauduloasă" },
  { url: "/servicii/consultanta-juridica-penala", title: "Consultanță și asistență juridică penală" },
  { url: "/servicii/a-doua-opinie-dosar-penal", title: "A doua opinie juridică într-un dosar penal" },
  { url: "/servicii/avocat-martor", title: "Avocat pentru martori" },
  { url: "/servicii/avocat-minori", title: "Avocat pentru minori" },
  { url: "/servicii/schimbare-avocat", title: "Schimbarea avocatului" },
  { url: "/servicii/studiu-dosar-penal", title: "Studiul dosarului penal" },
  { url: "/servicii/redactare-plangere-penala", title: "Redactarea plângerilor penale" },
  { url: "/servicii/cereri-memorii-penale", title: "Cereri și memorii în dosare penale" },
  { url: "/servicii/consultanta-penala-online", title: "Consultanță juridică penală online" },
  { url: "/servicii/asistenta-penala-companii", title: "Asistență juridică penală pentru companii" },
];

const legalPages = [
  { url: "/termeni-si-conditii", title: "Termeni și Condiții", icon: FileText },
  { url: "/gdpr", title: "GDPR - Protecția Datelor", icon: Shield },
  { url: "/politica-cookies", title: "Politica de Cookies", icon: Cookie },
  { url: "/en/terms-and-conditions", title: "Terms and Conditions", icon: FileText },
  { url: "/en/gdpr", title: "GDPR - Data Protection", icon: Shield },
  { url: "/en/cookie-policy", title: "Cookie Policy", icon: Cookie },
];

/** Every link the page shows, in visible order; also the source of the JSON-LD ItemList. */
const toLink = ({ url, title }: { url: string; title: string }): SitemapLink => ({ href: url, name: title });
const sitemapLinks: SitemapLink[] = [
  ...[...mainPages, ...services, ...resourcePages].map(toLink),
  ...englishPagesRo,
  ...legalPages.map(toLink),
];
const totalPages = sitemapItems(sitemapLinks).length;

export default function Sitemap() {
  useInfoSEO("/harta-site", {
    keywords: "harta site avocat penal, pagini cabinet avocat, index site avocat bucuresti",
    title: "Sitemap | Avocat Penal București - Toate Paginile Site-ului",
    description: "Harta completă a site-ului avocat penal București. Găsește rapid toate serviciile juridice, informațiile de contact și resursele disponibile.",
    canonical: "/harta-site",
    alternates: { ro: "/harta-site", en: "/en/sitemap", xDefault: "/harta-site" },
  }, sitemapLinks);

  return (
    <div className="min-h-screen bg-hero text-hero-foreground">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12">
        <header className="text-center mb-12">
          <h1 className="text-2xl font-semibold mb-4">Sitemap</h1>
          <p className="text-xl text-hero-foreground/90 max-w-3xl mx-auto">
            Harta completă website avocatpenalbucuresti.ro
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* High Priority - Romanian Pages */}
          <section className="space-y-8">
            {/* Main Pages */}
            <div className="bg-hero-foreground/5 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Home className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-semibold">Pagini Principale</h2>
                <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-medium">Prioritate Maximă</span>
              </div>
              <ul className="space-y-3">
                {mainPages.map((page) => {
                  const IconComponent = page.icon;
                  return (
                    <li key={page.url}>
                      <Link 
                        to={page.url} 
                        className="flex items-center gap-3 text-hero-foreground/90 hover:text-accent transition-colors duration-200 group"
                      >
                        <IconComponent className="h-4 w-4 group-hover:text-accent" />
                        <span className="group-hover:underline">{page.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Services */}
            <div className="bg-hero-foreground/5 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-semibold">Servicii Avocat Penal</h2>
                <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-medium">Prioritate Maximă</span>
              </div>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.url}>
                    <Link 
                      to={service.url} 
                      className="text-hero-foreground/90 hover:text-accent transition-colors duration-200 hover:underline block"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Medium & Low Priority */}
          <section className="space-y-8">
            {/* Resources */}
            <div className="bg-hero-foreground/3 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="h-6 w-6 text-accent/80" />
                <h2 className="text-2xl font-semibold">Resurse</h2>
                <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm font-medium">Prioritate Medie</span>
              </div>
              <ul className="space-y-2">
                {resourcePages.map((page) => (
                  <li key={page.url}>
                    <Link
                      to={page.url}
                      className="text-hero-foreground/80 hover:text-accent/80 transition-colors duration-200 hover:underline block text-sm"
                    >
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* English Pages */}
            <div className="bg-hero-foreground/3 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="h-6 w-6 text-accent/80" />
                <h2 className="text-2xl font-semibold">English Pages</h2>
                <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm font-medium">Prioritate Medie</span>
              </div>
              <ul className="space-y-2">
                {englishPagesRo.map((page) => (
                  <li key={page.href}>
                    <Link 
                      to={page.href} 
                      className="text-hero-foreground/80 hover:text-accent/80 transition-colors duration-200 hover:underline block text-sm"
                    >
                      <span lang="en">{page.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Pages */}
            <div className="bg-hero-foreground/2 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="h-6 w-6 text-muted-foreground" />
                <h2 className="text-2xl font-semibold">Informații Legale</h2>
                <span className="bg-muted text-muted-foreground px-2 py-1 rounded text-sm font-medium">Prioritate Mică</span>
              </div>
              <ul className="space-y-2">
                {legalPages.map((page) => {
                  const IconComponent = page.icon;
                  return (
                    <li key={page.url}>
                      <Link 
                        to={page.url} 
                        className="flex items-center gap-2 text-hero-foreground/70 hover:text-accent/70 transition-colors duration-200 group text-sm"
                      >
                        <IconComponent className="h-3 w-3 group-hover:text-accent/70" />
                        <span className="group-hover:underline">{page.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>

        <footer className="mt-16 pt-8 border-t border-hero-foreground/10 text-center">
          <p className="text-hero-foreground/60">
            Ultima actualizare: {new Date().toLocaleDateString('ro-RO')} | 
            Total pagini: {totalPages}
          </p>
          <p className="text-hero-foreground/60 mt-2">
            Pentru consultații juridice, contactați{" "}
            <Link to="/contact" className="text-accent hover:underline">
              Avocat Bogdan Lamatic
            </Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
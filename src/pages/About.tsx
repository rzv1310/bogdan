import WhatsAppDocsCta from "@/components/services/WhatsAppDocsCta";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useLanguage } from "@/context/language";
import { translations } from "@/lib/translations";
import ServicesQuickLinks from "@/components/ServicesQuickLinks";
import aboutSchemaSource from "@/lib/schemas/about-ro.json";
import { withBusinessIdentity } from "@/lib/schemas/businessIdentity";

// Name and alternateName of the office and website come from the shared identity.
const aboutSchema = withBusinessIdentity(aboutSchemaSource);

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const unifiedSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://avocatpenalbucuresti.ro/despre-mine#person",
        "name": "Bogdan Lamatic",
        "alternateName": "Bogdan-Constantin Lamatic",
        "givenName": "Bogdan",
        "familyName": "Lamatic",
        "jobTitle": "Avocat specializat în drept penal",
        "url": "https://avocatpenalbucuresti.ro/despre-mine",
        "image": "https://avocatpenalbucuresti.ro/lovable-uploads/49019fba-928b-46d2-b2b3-fedace8aacf9.png",
        "email": "contact@avocatpenalbucuresti.ro",
        "telephone": "+40745506443",
        "worksFor": { "@id": "https://avocatpenalbucuresti.ro/#legalservice" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Strada Colonel Stefan Stoika 22",
          "addressLocality": "București",
          "addressRegion": "București",
          "postalCode": "012244",
          "addressCountry": "RO"
        },
        "affiliation": [
          { "@type": "Organization", "name": "Wolf Theiss" },
          { "@type": "Organization", "name": "Enache Pirtea & Asociații S.p.a.r.l." },
          { "@type": "Organization", "name": "Mușat & Asociații S.p.a.r.l." },
          { "@type": "Organization", "name": "Șerban & Asociații - Societate de Avocați" }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "Baroul București",
            "url": "https://www.baroul-bucuresti.ro/"
          },
          {
            "@type": "Organization",
            "name": "Uniunea Națională a Barourilor din România",
            "url": "https://www.unbr.ro/",
            "sameAs": [
              "https://ro.wikipedia.org/wiki/Uniunea_Na%C8%9Bional%C4%83_a_Barourilor_din_Rom%C3%A2nia"
            ]
          }
        ],
        "alumniOf": [
          { "@type": "CollegeOrUniversity", "name": "Universitatea Nicolae Titulescu din București" }
        ],
        "hasCredential": [
          {
            "@type": "EducationalOccupationalCredential",
            "credentialCategory": "Bachelor of Laws (LL.B.)",
            "datePublished": "2006",
            "recognizedBy": { "@type": "CollegeOrUniversity", "name": "Universitatea Nicolae Titulescu din București" }
          },
          {
            "@type": "EducationalOccupationalCredential",
            "credentialCategory": "Postgraduate Diploma in Criminal Law",
            "datePublished": "2015",
            "recognizedBy": { "@type": "CollegeOrUniversity", "name": "Universitatea Nicolae Titulescu din București" }
          }
        ],
        "award": [
          "Legal 500 - Rising Star (White-Collar Crime) 2020",
          "Legal 500 - Next Generation Partner (White-Collar Crime) 2021",
          "Legal 500 - Next Generation Partner (White-Collar Crime) 2022",
          "Legal 500 - Next Generation Partner (White-Collar Crime) 2023",
          "Legal 500 - Next Generation Partner (White-Collar Crime) 2024"
        ],
        "knowsAbout": {
          "@type": "ItemList",
          "itemListElement": [
            { "@type": "Thing", "name": "criminalitate economică (white-collar)" },
            { "@type": "Thing", "name": "investigații corporative" },
            { "@type": "Thing", "name": "conformitate (compliance)" },
            { "@type": "Thing", "name": "recuperarea activelor și executare internațională" },
            { "@type": "Thing", "name": "litigii" },
            { "@type": "Thing", "name": "drept penal" },
            { "@type": "Thing", "name": "apărare în cauze de criminalitate financiară" },
            { "@type": "Thing", "name": "reprezentare în infracțiuni de corupție și fapte legate de funcția publică" },
            { "@type": "Thing", "name": "asistență juridică în investigarea activelor cripto" },
            { "@type": "Thing", "name": "reprezentare în cauze penale privind drogurile" },
            { "@type": "Thing", "name": "apărare în dosare de spălare de bani și disimularea provenienței bunurilor" },
            { "@type": "Thing", "name": "gestionarea cazurilor de neglijență profesională și malpraxis" },
            { "@type": "Thing", "name": "reprezentare în infracțiuni rutiere cu vătămări corporale sau deces" },
            { "@type": "Thing", "name": "răspundere penală pentru incidente la locul de muncă" },
            { "@type": "Thing", "name": "reprezentarea victimelor în proceduri penale" }
          ]
        },
        "sameAs": [
          "https://www.baroul-bucuresti.ro/avocat/08624/lamatic-bogdan-constantin",
          "https://www.avocat365.ro/avocat/lamatic-bogdan-constantin",
          "https://www.wolftheiss.com/lawyer/bogdan-lamatic/",
          "https://profesionisti.juridice.ro/bogdan-lamatic",
          "https://www.google.com/maps/place/?q=place_id:ChIJKVqQ0cEBskAR194MtVZaSPc",
          "https://www.instagram.com/bogdanlamatic/",
          "https://www.linkedin.com/in/bogdan-lamatic-b36a2a1b8",
          "https://www.legal500.com/firms/11986-wolf-theiss-rechtsanwalte-gmbh-co-kg/c-romania/lawyers/4275126-bogdan-lamatic"
        ],
        "workLocation": {
          "@type": "Place",
          "name": "Avocat Bogdan Lamatic - Drept Penal Bucuresti",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Strada Colonel Stefan Stoika 22",
            "addressLocality": "București",
            "addressRegion": "București",
            "postalCode": "012244",
            "addressCountry": "RO"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 44.4572663,
            "longitude": 26.0635712
          },
          "hasMap": "https://www.google.com/maps/place/?q=place_id:ChIJKVqQ0cEBskAR194MtVZaSPc"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://avocatpenalbucuresti.ro/despre-mine#webpage",
        "url": "https://avocatpenalbucuresti.ro/despre-mine",
        "name": "Despre mine - Bogdan Lamatic",
        "inLanguage": "ro-RO",
        "about": { "@id": "https://avocatpenalbucuresti.ro/despre-mine#person" },
        "mainEntity": { "@id": "https://avocatpenalbucuresti.ro/despre-mine#person" },
        "isPartOf": { "@id": "https://avocatpenalbucuresti.ro/#website" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://avocatpenalbucuresti.ro/despre-mine#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Acasă",
            "item": "https://avocatpenalbucuresti.ro/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Despre mine",
            "item": "https://avocatpenalbucuresti.ro/despre-mine"
          }
        ]
      }
    ]
  } as const;

  // SEO
  useSEO({
    keywords: lang === "en"
      ? "criminal lawyer bucharest bogdan lamatic, attorney profile romania, criminal defense experience"
      : "avocat bogdan lamatic, experienta avocat penal, cabinet avocat penal bucuresti",
    title: lang === "en" ? "About me | Attorney Bogdan Lamatic" : "Despre mine | Avocat Bogdan Lamatic | Bucuresti",
    description:
      lang === "en"
        ? "About attorney Bogdan Lamatic: experience, recognitions, publications and professional background."
        : "Despre avocat Bogdan Lamatic - informații, experiență și prezentare profesională.",
    canonical: lang === "en" ? "/en/about" : "/despre-mine",
    alternates: { ro: "/despre-mine", en: "/en/about", xDefault: "/despre-mine" },
    locale: lang === "en" ? "en_US" : "ro_RO",
    schemas: [lang === "en" ? unifiedSchema : aboutSchema],
  });



  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-8 flex flex-col">
      <p className="sr-only">{lang === "en" ? "About me" : t.nav.about}</p>
      <Breadcrumb className="order-last mt-5 md:order-first md:mt-0">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">{lang === "en" ? "Home" : "Acasă"}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{lang === "en" ? "About me" : t.nav.about}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* EN: Europass CV */}
      {lang === "en" ? (
        <div className="mt-6 space-y-8">
          <header>
            <p className="text-sm text-muted-foreground">Curriculum vitae</p>
            <h1 className="text-2xl font-semibold tracking-tight">About Me</h1>
          </header>

          <section aria-labelledby="personal-info" className="grid gap-4">
            <h2 id="personal-info" className="text-xl font-medium">General information</h2>
            <dl className="grid gap-2 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted-foreground">First name/Last name</dt>
                <dd className="font-medium">Bogdan Lamatic</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Address</dt>
                <dd className="font-medium"><a href="https://www.google.com/maps/place/?q=place_id:ChIJKVqQ0cEBskAR194MtVZaSPc" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:no-underline">Strada Colonel Stefan Stoika 22, Bucuresti 012244</a></dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Social media</dt>
                <dd><SocialLinks className="flex flex-wrap gap-4 mt-1" linkClassName="text-primary hover:opacity-70 transition-opacity" /></dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">E-mail</dt>
                <dd className="font-medium">contact@avocatpenalbucuresti.ro</dd>
              </div>
            </dl>
            
            {/* Portrait image */}
            <div className="flex justify-center my-6">
              <img 
                src="/lovable-uploads/49019fba-928b-46d2-b2b3-fedace8aacf9.png" 
                alt="Criminal defense attorney Bogdan Lamatic portrait" 
                title="Criminal defense attorney Bucharest Bogdan Lamatic"
                className="w-full max-w-sm h-auto rounded-lg shadow-md"
              />
            </div>
          </section>

          {/* Call to Action Button */}
          <div className="flex flex-col items-center gap-4 p-6 bg-muted/30 rounded-lg border">
            <p className="text-center text-sm text-muted-foreground">Call me now:</p>
            <Button asChild size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white">
              <a href="tel:+40745506443" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +40 745 506 443
              </a>
            </Button>
          </div>

          <section aria-labelledby="recognition" className="grid gap-4">
            <h2 id="recognition" className="text-xl font-medium">Recognition</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Legal500 - Rising Star - 2020 Edition (White-Collar Crime)</li>
              <li>Legal500 - Next Generation Partner - 2021 Edition (White-Collar Crime)</li>
              <li>Legal500 - Next Generation Partner - 2022 Edition (White-Collar Crime)</li>
              <li>Legal500 - Next Generation Partner - 2023 Edition (White-Collar Crime)</li>
              <li>Legal500 - Next Generation Partner - 2024 Edition (White-Collar Crime)</li>
            </ul>
          </section>

          <section aria-labelledby="memberships" className="grid gap-4">
            <h2 id="memberships" className="text-xl font-medium">Affiliation</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><a href="https://www.baroul-bucuresti.ro/avocat/08624/lamatic-bogdan-constantin" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:no-underline">Member of the Bucharest Bar</a></li>
              <li>Member of the National Union of Romanian Bar Associations</li>
            </ul>
          </section>

          <section aria-labelledby="relevant-record" className="grid gap-4 rounded-lg p-6" style={{ backgroundColor: "#faf0e6" }}>
            <h2 id="relevant-record" className="text-xl font-medium scroll-mt-24">Representative Cases</h2>
            <ul className="list-disc list-inside space-y-2 text-sm leading-relaxed [&>li]:px-3 [&>li]:py-2 [&>li:nth-child(odd)]:bg-background [&>li:nth-child(odd)]:rounded-md">
              <li>Assisting a global private equity fund in a sensitive internal investigation concerning fraud at one of its Romanian subsidiaries and related actions to limit the potential exposure of several companies and shareholders, together with complex assistance in asset recovery, economic crime and compliance processes.</li>
              <li>Assisting a major European investment fund in connection with the proposed acquisition of a renewable energy project of over 100 MW and the assessment of the asset recovery and economic crime aspects relevant to the acquisition and the structuring of the transaction.</li>
              <li>Assisting a major European energy group in connection with an internal review and with asset recovery and other economic crime aspects concerning possible fraud and other irregularities.</li>
              <li>Assisting and advising a leading international logistics group in various internal investigations, compliance and remediation measures concerning subsidiaries in Romania and the CEE region, including the successful design and implementation of steps to protect the group from material risks in several jurisdictions.</li>
              <li>Assisting Health Tech Media GmbH in an investigation into an internal fraud, assessing asset recovery angles and other economic crime aspects; the case combines complex local elements with cross-border legal dimensions, while also coordinating non-legal expertise for the client (tax, accounting, IT).</li>
              <li>Assisting an international engineering, technology and infrastructure group in a sensitive internal corporate investigation and in investigations conducted by authorities in several jurisdictions, covering compliance, economic crime, regulatory, operational and cross-border cooperation matters.</li>
              <li>Assisting a listed energy player in a highly sensitive internal investigation into fraud and measures to limit the exposure of companies and shareholders, including complex assistance in asset recovery, economic crime and compliance processes (data access and processing, cybercrime, asset tracing, contractual matters).</li>
              <li>Assisting an international shipping group in a complex internal review and corporate investigation steps on potential compliance and economic crime issues, requiring the rapid structuring of the investigation and immediate multidisciplinary assistance (Compliance, Investigations, White-Collar Crime, Data Protection, Corporate M&A, Employment, etc.).</li>
              <li>Assisting a European life science group in stages of an internal investigation concerning its subsidiaries, successfully addressing compliance and economic crime aspects and implementing remediation measures to protect the group in Romania and other jurisdictions, with interaction with multiple authorities.</li>
              <li>Assisting the leader in electricity before the criminal investigation bodies in connection with various types of offences committed against the company or allegedly by employees (including recovery of the related damages).</li>
              <li>Representing an aviation authority in the criminal case handled by the Prosecutor's Office attached to the High Court of Cassation and Justice concerning an air accident that occurred in January 2014 in Romania.</li>
              <li>Assisting and representing the leader of the Romanian energy and gas market in various complex criminal cases, both before the criminal investigation bodies and the criminal courts, including the settlement of civil claims.</li>
              <li>Representing a global corporation (Spain), a leader in the manufacture and supply of rolling stock and railway solutions, in connection with corruption allegations against public officials concerning public procurement of over EUR 300 million.</li>
              <li>Representing one of the world's leading financial services providers in a multidisciplinary debt recovery project, including insolvency and economic crime investigations.</li>
              <li>Assisting one of Romania's industrial giants, specialised in consulting and trade for industrial projects (especially the metallurgical industry), before the criminal investigation bodies, concerning an alleged tax fraud of over EUR 2,500,000.</li>
              <li>Assisting and representing one of the largest insurance companies in Romania before the criminal investigation bodies and the courts, for the recovery or reduction of the compensation payable.</li>
              <li>Representing a pension fund in connection with criminal complaints filed by former business partners.</li>
              <li>Assisting the leading energy distribution company in internal investigations concerning employees, activities and procedures relating to the status of confidential or secret data and information.</li>
              <li>Assisting and representing a private Romanian company specialised in the import and distribution of metal construction products before the criminal investigation bodies.</li>
              <li>Assisting a provider of specialised medical services in internal investigations concerning potential acts of corruption or illicit practices.</li>
              <li>Assisting the members of the Board of a state-owned media company in connection with abuse of office allegations concerning the acquisition of Radio Chisinau (Republic of Moldova), consisting in the overvaluation of the share price and damage of over EUR 650,000 in public funds.</li>
              <li>Assisting and representing a former Secretary of State in the Ministry of Transport in connection with bribery allegations amounting to EUR 2 million.</li>
              <li>Assisting and representing a top-ranking politician (former MP, former deputy minister and former deputy mayor) investigated for corruption (influence peddling) in connection with his candidacy for Mayor of Bucharest.</li>
              <li>Assisting and representing a city mayor in connection with abuse of office allegations that caused significant damage to the local budget.</li>
              <li>Assisting and representing a former city mayor, investigated and tried for abuse of office concerning the allocation of local subsidies and funding exceeding EUR 400,000.</li>
              <li>Assisting and representing a Romanian businessman before the criminal investigation bodies and the court in a case concerning the setting up of an organised criminal group of about 30 persons and high-ranking public officials to commit economic offences in connection with the production and sale of petroleum products, with damage exceeding EUR 50,000,000.</li>
              <li>Assisting and representing the General Manager of a national pharmacy chain in a criminal investigation concerning the possible embezzlement of public funds and medicine subsidies, as well as forgery of documents, with damage of over EUR 4,000,000.</li>
              <li>Assisting and representing a former representative of the Romanian State in an international financial organisation regarding allegations of active bribery of judges to obtain a favourable ruling.</li>
            </ul>
          </section>
          <div>
            <WhatsAppDocsCta lang="en" label="Message me on WhatsApp" />
          </div>

          <section aria-labelledby="publications" className="grid gap-4">
            <h2 id="publications" className="text-xl font-medium">Publications</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
              <li>
                Theoretical aspects of cybercrime offences, 2026, Juridice.ro (in Romanian), {" "}
                <a href="https://www.juridice.ro/820855/aspecte-teoretice-legate-de-infractiunile-informatice.html" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Newest EU sanctions against Russia target military capabilities, propaganda tools and more, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/newest-eu-sanctions-against-russia-target-military-capabilities-propaganda-tools-and-more/" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Revised and improved whistleblowing law adopted in Romania, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/revised-and-improved-whistleblowing-law-adopted-in-romania/?trk=public_post-text" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Wolf Theiss Corporate Investigations Guide 2022, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/corporate-investigations-guide/" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Developments on whistleblowers protection in Romania, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/developments-on-whistleblowers-protection-in-romania/" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                EU sanctions against Russia and updates to compliance programmes, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/eu-sanctions-against-russia-and-updates-to-compliance-programmes/?trk=public_post_share-upda" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Article on the Whistleblower Directive, 2023, Bizlawyer.ro (in Romanian), {" "}
                <a href="https://bizlawyer.ro/avocat/bogdan-lamatic" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Article “Theoretical and practical aspects of preventive measures in the former and current Code of Criminal Procedure”, 2023, Juridice.ro (in Romanian), {" "}
                <a href="https://www.juridice.ro/695393/aspecte-teoretice-si-practice-legate-de-masurile-preventive-in-vechiul-si-actualul-cod-de-procedu" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>Various client alerts and articles on criminal law, compliance and whistleblowing law.</li>
            </ul>
          </section>

        </div>
      ) : (
        /* Romanian Version */
        <div className="mt-6 space-y-8">
          <header>
            <p className="text-sm text-muted-foreground">Curriculum vitae</p>
            <h1 className="text-2xl font-semibold tracking-tight">Despre mine</h1>
          </header>

          <section aria-labelledby="personal-info-ro" className="grid gap-4">
            <h2 id="personal-info-ro" className="text-xl font-medium">Informații generale</h2>
            <dl className="grid gap-2 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted-foreground">Prenume/Nume</dt>
                <dd className="font-medium">Bogdan Lamatic</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Adresă</dt>
                <dd className="font-medium"><a href="https://www.google.com/maps/place/?q=place_id:ChIJKVqQ0cEBskAR194MtVZaSPc" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:no-underline">Strada Colonel Stefan Stoika 22, București 012244</a></dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Social media</dt>
                <dd><SocialLinks className="flex flex-wrap gap-4 mt-1" linkClassName="text-primary hover:opacity-70 transition-opacity" /></dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">E-mail</dt>
                <dd className="font-medium">contact@avocatpenalbucuresti.ro</dd>
              </div>
            </dl>
            
            {/* Portrait image */}
            <div className="flex justify-center my-6">
              <img 
                src="/lovable-uploads/49019fba-928b-46d2-b2b3-fedace8aacf9.png" 
                alt="Portret avocat drept penal Bogdan Lamatic" 
                title="Avocat drept penal Bucuresti Bogdan Lamatic"
                className="w-full max-w-sm h-auto rounded-lg shadow-md"
              />
            </div>
          </section>

          {/* Call to Action Button */}
          <div className="flex flex-col items-center gap-4 p-6 bg-muted/30 rounded-lg border">
            <p className="text-center text-sm text-muted-foreground">Sună-mă acum:</p>
            <Button asChild size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white">
              <a href="tel:+40745506443" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +40 745 506 443
              </a>
            </Button>
          </div>

          <section aria-labelledby="recognition-ro" className="grid gap-4">
            <h2 id="recognition-ro" className="text-xl font-medium">Recunoașteri</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Legal500 - Rising Star - Ediția 2020 (Criminalitate economică)</li>
              <li>Legal500 - Next Generation Partner - Ediția 2021 (Criminalitate economică)</li>
              <li>Legal500 - Next Generation Partner - Ediția 2022 (Criminalitate economică)</li>
              <li>Legal500 - Next Generation Partner - Ediția 2023 (Criminalitate economică)</li>
              <li>Legal500 - Next Generation Partner - Ediția 2024 (Criminalitate economică)</li>
            </ul>
          </section>

          <section aria-labelledby="memberships-ro" className="grid gap-4">
            <h2 id="memberships-ro" className="text-xl font-medium">Afiliere</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><a href="https://www.baroul-bucuresti.ro/avocat/08624/lamatic-bogdan-constantin" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:no-underline">Membru al Baroului București</a></li>
              <li>Membru al Uniunii Naționale a Barourilor din România</li>
            </ul>
          </section>

          <section aria-labelledby="employment-ro" className="grid gap-4">
            <h2 id="employment-ro" className="text-xl font-medium">Experiență profesională</h2>
            <article className="rounded-md border p-4">
              <h3 className="font-semibold">Wolf Theiss - Societate civilă de avocați, București, România</h3>
              <p className="text-sm text-muted-foreground">Casă de avocatură, infracțiuni economice, conformitate, investigații corporative, drept civil și comercial, litigii</p>
              <p className="mt-1">Perioadă: 2022 - 2025</p>
            </article>
            <article className="rounded-md border p-4">
              <h3 className="font-semibold">„Enache Pirtea & Asociații” S.p.a.r.l., Str. Ion Negulici nr. 32, Sector 1, București, România</h3>
              <p className="text-sm text-muted-foreground">Casă de avocatură, criminalitate economică, drept civil și comercial, litigii</p>
              <p className="mt-1">Perioadă: 2020 - 2022</p>
              <p>Funcție: Partener</p>
            </article>
            <article className="rounded-md border p-4">
              <h3 className="font-semibold">„Mușat & Asociații” S.p.a.r.l., Bd. Aviatorilor nr. 43, Sector 1, București, România</h3>
              <p className="text-sm text-muted-foreground">Casă de avocatură, criminalitate economică, drept civil și comercial, litigii</p>
              <p className="mt-1">Perioadă: 2013 - 2020</p>
              <p>Funcție: 2013 - 2015: Avocat Senior; 2016 - 2020: Managing Associate</p>
            </article>
            <article className="rounded-md border p-4">
              <h3 className="font-semibold">Șerban & Asociații - Societate de Avocați, București</h3>
              <p className="text-sm text-muted-foreground">Casă de avocatură, criminalitate economică</p>
              <p className="mt-1">Perioadă: 2010 - 2013</p>
              <p>Funcție: Avocat Senior</p>
            </article>
            <article className="rounded-md border p-4">
              <h3 className="font-semibold">Cabinet de avocat Cristina Trelea, București</h3>
              <p className="text-sm text-muted-foreground">Cabinet de Avocat</p>
              <p className="mt-1">Perioadă: 2007 - 2010</p>
              <p>Funcție: Avocat</p>
            </article>
            <article className="rounded-md border p-4">
              <h3 className="font-semibold">Sova & Asociații - Societate de Avocați, București</h3>
              <p className="text-sm text-muted-foreground">Casă de avocatură</p>
              <p className="mt-1">Perioadă: ianuarie 2007 - noiembrie 2007</p>
              <p>Funcție: Avocat</p>
            </article>
          </section>

          <section aria-labelledby="relevant-record-ro" className="grid gap-4 rounded-lg p-6" style={{ backgroundColor: "#faf0e6" }}>
            <h2 id="relevant-record-ro" className="text-xl font-medium scroll-mt-24">Cazuri reprezentative</h2>
            <ul className="list-disc list-inside space-y-2 text-sm leading-relaxed [&>li]:px-3 [&>li]:py-2 [&>li:nth-child(odd)]:bg-background [&>li:nth-child(odd)]:rounded-md">
              <li>Asistență unui fond global de private equity într-o investigație internă sensibilă privind o fraudă în una dintre subsidiarele din România și acțiuni conexe de limitare a expunerii potențiale a mai multor companii și acționari, împreună cu asistență complexă în recuperarea de active, infracțiuni economice și procese de conformitate.</li>
              <li>Asistență unui mare fond de investiții european în legătură cu achiziția propusă a unui proiect de energie regenerabilă de peste 100 MW și evaluarea dimensiunilor de asset recovery și criminalitate economică relevante pentru achiziție și structurarea tranzacției.</li>
              <li>Asistență unui important grup energetic european în legătură cu o analiză internă și cu aspecte de recuperare de active și alte dimensiuni de criminalitate economică referitoare la posibile fraude și alte nereguli.</li>
              <li>Asistență și consiliere pentru un grup internațional de logistică de top în diverse investigații interne, conformitate și măsuri de remediere privind subsidiare din România și regiunea CEE, inclusiv proiectarea și implementarea cu succes a pașilor pentru protejarea grupului de riscuri materiale în mai multe jurisdicții.</li>
              <li>Asistență Health Tech Media GmbH într-o investigație privind o fraudă internă, cu evaluarea unghiurilor de recuperare de active și alte aspecte de criminalitate economică; cauza combină elemente locale complexe cu dimensiuni juridice transfrontaliere, coordonând totodată pentru client expertize non-juridice (fiscalitate, contabilitate, IT).</li>
              <li>Asistență unui grup internațional de inginerie, tehnologie și infrastructură într-o investigație corporativă internă sensibilă și în investigații derulate de autorități în mai multe jurisdicții, incluzând conformitate, infracțiuni economice, reglementare, operațional și cooperare transfrontalieră.</li>
              <li>Asistență unui jucător listat din energie într-o investigație internă foarte sensibilă privind fraude și măsuri de limitare a expunerii companiilor și acționarilor, inclusiv asistență complexă în recuperarea de active, criminalitate economică și procese de conformitate (accesare și prelucrare date, criminalitate informatică, urmărire active, chestiuni contractuale).</li>
              <li>Asistență unui grup internațional de shipping într-o analiză internă complexă și pași de investigație corporativă pe potențiale probleme de conformitate și infracțiuni economice, necesitând structurarea rapidă a investigației și asistență imediată multidisciplinară (Compliance, Investigations, White-Collar Crime, Protecția Datelor, Corporate M&A, Muncă etc.).</li>
              <li>Asistență unui grup european de life science în etape ale unei investigații interne privind subsidiarele sale, adresând cu succes aspecte de conformitate și criminalitate economică și implementând măsuri de remediere pentru protejarea grupului în România și alte jurisdicții, cu interacțiune cu autorități multiple.</li>
              <li>Asistență liderului din energie electrică în fața organelor de urmărire penală în legătură cu diverse tipuri de infracțiuni comise împotriva companiei sau, presupus, de către angajați (inclusiv recuperarea prejudiciilor aferente).</li>
              <li>Reprezentarea unei autorități din aviație în dosarul penal instrumentat de Parchetul de pe lângă Înalta Curte de Casație și Justiție, privind un accident aviatic produs în ianuarie 2014, în România.</li>
              <li>Asistență și reprezentare pentru liderul pieței de energie și gaze din România în diverse dosare penale complexe, atât în fața organelor de urmărire penală, cât și a instanțelor penale, incluzând soluționarea pretențiilor civile.</li>
              <li>Reprezentarea unei corporații globale (Spania), lider în producția și furnizarea de material rulant și soluții feroviare, în legătură cu acuzații de corupție aduse unor funcționari publici privind achiziții publice de peste 300 milioane EUR.</li>
              <li>Reprezentarea unuia dintre principalii furnizori mondiali de servicii financiare într-un proiect multidisciplinar de recuperare creanțe, incluzând insolvență și investigații privind infracțiuni economice.</li>
              <li>Asistență unuia dintre giganții industriali din România, specializat în consultanță și comerț pentru obiective industriale (în special industria metalurgică), în fața organelor de urmărire penală, privind o presupusă fraudă fiscală de peste 2.500.000 EUR.</li>
              <li>Asistență și reprezentare pentru una dintre cele mai mari companii de asigurări din România, în fața organelor de urmărire penală și a instanțelor, pentru recuperarea sau diminuarea valorii despăgubirilor de plătit.</li>
              <li>Reprezentarea unui fond de pensii în legătură cu plângeri penale formulate de foști parteneri de afaceri.</li>
              <li>Asistență companiei lider în distribuția de energie în investigații interne privind angajați, activități și proceduri referitoare la statutul datelor și informațiilor confidențiale sau secrete.</li>
              <li>Asistență și reprezentare a unei companii românești private, specializată în importul și distribuția de produse metalice pentru construcții, în fața organelor de urmărire penală.</li>
              <li>Asistență unui furnizor de servicii medicale specializate în investigații interne privind potențiale fapte de corupție sau practici ilicite.</li>
              <li>Asistență membrilor Consiliului unei companii media de stat în legătură cu acuzații de abuz în serviciu privind achiziția Radio Chișinău (Rep. Moldova), constând în supraevaluarea prețului acțiunilor și un prejudiciu de peste 650.000 EUR fonduri publice.</li>
              <li>Asistență și reprezentare a unui fost Secretar de Stat în Ministerul Transporturilor, în legătură cu acuzații de dare de mită în cuantum de 2 milioane EUR.</li>
              <li>Asistență și reprezentare a unui politician de prim rang (fost deputat, fost vice-ministru și fost viceprimar) cercetat pentru fapte de corupție (trafic de influență) în legătură cu candidatura la Primăria Municipiului București.</li>
              <li>Asistență și reprezentare a unui primar de municipiu în legătură cu acuzații de abuz în serviciu care au generat un prejudiciu semnificativ bugetului local.</li>
              <li>Asistență și reprezentare a unui fost primar de municipiu, cercetat și judecat pentru abuz în serviciu privind alocarea de subvenții și finanțări locale ce depășesc 400.000 EUR.</li>
              <li>Asistență și reprezentare a unui om de afaceri român în fața organelor de urmărire penală și a instanței într-o cauză privind constituirea unui grup infracțional organizat de circa 30 de persoane și funcționari publici de rang înalt pentru comiterea de infracțiuni economice în legătură cu producția și comercializarea de produse petroliere, prejudiciul depășind 50.000.000 EUR.</li>
              <li>Asistență și reprezentare a Directorului General al unui lanț național de farmacii într-o investigație penală privind posibila deturnare de fonduri publice și subvenții pentru medicamente, precum și fals în înscrisuri, cu un prejudiciu de peste 4.000.000 EUR.</li>
              <li>Asistență și reprezentare a unui fost reprezentant al Statului Român într-o organizație financiară internațională, cu privire la acuzații de corupție activă în raport cu magistrați, pentru obținerea unei hotărâri favorabile.</li>
            </ul>
          </section>
          <div>
            <WhatsAppDocsCta label="Scrie-mi in WhatsApp" />
          </div>

          <section aria-labelledby="publications-ro" className="grid gap-4">
            <h2 id="publications-ro" className="text-xl font-medium">Publicații</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
              <li>
                Aspecte teoretice legate de infracţiunile informatice, 2026, Juridice.ro, {" "}
                <a href="https://www.juridice.ro/820855/aspecte-teoretice-legate-de-infractiunile-informatice.html" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Cele mai noi sancțiuni UE împotriva Rusiei vizează capacitățile militare, instrumentele de propagandă și altele, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/newest-eu-sanctions-against-russia-target-military-capabilities-propaganda-tools-and-more/" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Legea avertizorilor revizuită și îmbunătățită, adoptată în România, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/revised-and-improved-whistleblowing-law-adopted-in-romania/?trk=public_post-text" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Wolf Theiss Corporate Investigations Guide 2022, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/corporate-investigations-guide/" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Evoluții privind protecția avertizorilor în România, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/developments-on-whistleblowers-protection-in-romania/" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Sancțiunile UE împotriva Rusiei și actualizări ale programelor de conformitate, 2022, Wolf Theiss, {" "}
                <a href="https://www.wolftheiss.com/insights/eu-sanctions-against-russia-and-updates-to-compliance-programmes/?trk=public_post_share-upda" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Articol despre Directiva privind Avertizorii de Integritate, 2023, Bizlawyer.ro, {" "}
                <a href="https://bizlawyer.ro/avocat/bogdan-lamatic" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>
                Articol „Aspecte teoretice și practice legate de măsurile preventive în vechiul și actualul Cod de procedură penală”, 2023, Juridice.ro, {" "}
                <a href="https://www.juridice.ro/695393/aspecte-teoretice-si-practice-legate-de-masurile-preventive-in-vechiul-si-actualul-cod-de-procedu" target="_blank" rel="nofollow noopener noreferrer" className="text-primary underline">link</a>
              </li>
              <li>Diverse alerte pentru clienți și articole pe teme de drept penal, conformitate și legea avertizorilor.</li>
            </ul>
          </section>

          {/* Call to Action */}
          <section className="mt-12 text-center">
            <h2 className="text-xl font-medium mb-4">Ai nevoie de asistență juridică?</h2>
            <p className="text-muted-foreground mb-6">
              Contactează-mă direct pentru consultanță de drept penal și reprezentare juridică.
            </p>
            <a href="tel:+40745506443" aria-label="Sună acum">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white border border-white">
                <Phone /> Sună acum: +40 745 506 443
              </Button>
            </a>
          </section>
        </div>
      )}
      <ServicesQuickLinks
        lang={lang === "en" ? "en" : "ro"}
        replace={{
          "/blog": { to: "/servicii/infractiuni-rutiere-cu-victime", label: "Avocat infracțiuni rutiere" },
          "/en/blog": { to: "/en/services/road-traffic-offenses", label: "Road traffic offenses with/without victims" },
        }}
      />
    </section>
  );
}


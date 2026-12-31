// Date de rezervă preluate din harta HTML la 16.12.2026.
import { schemaBusinessIdentity } from "./schemas/businessIdentity";

export type SitemapLink = { href: string; name: string };
const origin = 'https://avocatpenalbucuresti.ro';
const shared = [
  {
    "@type": "WebSite",
    "@id": "https://avocatpenalbucuresti.ro/#website",
    "url": "https://avocatpenalbucuresti.ro/",
    ...schemaBusinessIdentity,
    "inLanguage": [
      "ro-RO",
      "en"
    ],
    "publisher": {
      "@id": "https://avocatpenalbucuresti.ro/#legalservice"
    }
  },
  {
    "@type": "LegalService",
    "@id": "https://avocatpenalbucuresti.ro/#legalservice",
    ...schemaBusinessIdentity,
    "url": "https://avocatpenalbucuresti.ro/",
    "telephone": "+40745506443",
    "email": "contact@avocatpenalbucuresti.ro",
    "image": "https://avocatpenalbucuresti.ro/lovable-uploads/cabinet_avocat_bogdan_lamatic.jpeg",
    "address": {
      "@id": "https://avocatpenalbucuresti.ro/#address",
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
    "hasMap": "https://maps.app.goo.gl/zRNUysHANFEr1mhJ7",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "06:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Saturday",
          "Sunday"
        ],
        "opens": "09:00",
        "closes": "20:00"
      }
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "@id": "https://avocatpenalbucuresti.ro/#contactpoint",
      "contactType": "Programări și solicitări de asistență juridică",
      "telephone": "+40745506443",
      "email": "contact@avocatpenalbucuresti.ro",
      "url": "https://avocatpenalbucuresti.ro/contact",
      "availableLanguage": [
        "ro",
        "en"
      ]
    },
    "areaServed": {
      "@type": "City",
      "name": "București"
    }
  }
];
const pages: Record<string, object[]> = {
  "/harta-site": [
    {
      "@type": "CollectionPage",
      "@id": "https://avocatpenalbucuresti.ro/harta-site#webpage",
      "name": "Sitemap | Avocat Penal București - Toate Paginile Site-ului",
      "url": "https://avocatpenalbucuresti.ro/harta-site",
      "description": "Harta completă a site-ului avocat penal București. Găsește rapid toate serviciile juridice, informațiile de contact și resursele disponibile.",
      "inLanguage": "ro-RO",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/harta-site#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://avocatpenalbucuresti.ro/harta-site#lista-pagini"
      }
    },
    {
      "@type": "BreadcrumbList",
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
          "name": "Sitemap",
          "item": "https://avocatpenalbucuresti.ro/harta-site"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/harta-site#breadcrumb"
    }
  ],
  "/termeni-si-conditii": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/termeni-si-conditii#webpage",
      "name": "Termeni și Condiții - Cabinet Avocat Bogdan Lamatic",
      "url": "https://avocatpenalbucuresti.ro/termeni-si-conditii",
      "description": "Termenii și condițiile de utilizare ale site‑ului și regulile serviciilor juridice oferite.",
      "inLanguage": "ro-RO",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/termeni-si-conditii#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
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
          "name": "Termeni și Condiții",
          "item": "https://avocatpenalbucuresti.ro/termeni-si-conditii"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/termeni-si-conditii#breadcrumb"
    }
  ],
  "/gdpr": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/gdpr#webpage",
      "name": "GDPR - Protecția datelor | Cabinet Avocat Bogdan Lamatic",
      "url": "https://avocatpenalbucuresti.ro/gdpr",
      "description": "Află cum colectăm, folosim și protejăm datele tale personale conform GDPR.",
      "inLanguage": "ro-RO",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/gdpr#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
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
          "name": "GDPR",
          "item": "https://avocatpenalbucuresti.ro/gdpr"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/gdpr#breadcrumb"
    }
  ],
  "/politica-cookies": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/politica-cookies#webpage",
      "name": "Politica de Cookie-uri | Cabinet Avocat Bogdan Lamatic",
      "url": "https://avocatpenalbucuresti.ro/politica-cookies",
      "description": "Informații despre cookie-urile utilizate, scopurile lor și cum îți poți gestiona preferințele.",
      "inLanguage": "ro-RO",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/politica-cookies#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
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
          "name": "Politica de Cookie-uri",
          "item": "https://avocatpenalbucuresti.ro/politica-cookies"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/politica-cookies#breadcrumb"
    }
  ]
};
const snapshot: SitemapLink[] = [
  {
    "href": "/",
    "name": "Pagina Principală - Avocat Penal București"
  },
  {
    "href": "/despre-mine",
    "name": "Despre Mine - Avocat Bogdan Lamatic"
  },
  {
    "href": "/contact",
    "name": "Contact - Consultații Juridice"
  },
  {
    "href": "/servicii",
    "name": "Toate serviciile"
  },
  {
    "href": "/servicii/urmarire-penala",
    "name": "Urmărire Penală - Apărare din Prima Oră"
  },
  {
    "href": "/servicii/masuri-preventive",
    "name": "Măsuri Preventive - Intervenție Imediată"
  },
  {
    "href": "/servicii/infractiuni-contra-persoanei",
    "name": "Infracțiuni Contra Persoanei - Apărare Penală"
  },
  {
    "href": "/servicii/audiere-politie-parchet",
    "name": "Audiere Poliție și Parchet - Asistență la Declarație"
  },
  {
    "href": "/servicii/perchezitie-domiciliara",
    "name": "Percheziție Domiciliară - Asistență Imediată"
  },
  {
    "href": "/servicii/perchezitie-informatica",
    "name": "Percheziție Informatică - Telefon, Laptop, Date"
  },
  {
    "href": "/servicii/avocat-diicot",
    "name": "Avocat DIICOT - Criminalitate Organizată"
  },
  {
    "href": "/servicii/avocat-dna",
    "name": "Avocat DNA - Dosare de Corupție"
  },
  {
    "href": "/servicii/criminalitate-economica",
    "name": "Criminalitate Economică - Servicii Juridice"
  },
  {
    "href": "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice",
    "name": "Infracțiuni de Corupție și Funcție Publică"
  },
  {
    "href": "/servicii/investigatii-privind-activele-cripto",
    "name": "Investigații Cripto - Active Digitale"
  },
  {
    "href": "/servicii/cauze-penale-privind-droguri",
    "name": "Cauze Penale Droguri - Apărare Juridică"
  },
  {
    "href": "/servicii/spalare-de-bani-si-ascundere-de-bunuri",
    "name": "Spălare de Bani și Ascundere Bunuri"
  },
  {
    "href": "/servicii/neglijenta-profesionala-si-malpraxis",
    "name": "Neglijență Profesională și Malpraxis"
  },
  {
    "href": "/servicii/despagubiri-malpraxis-medical",
    "name": "Despăgubiri malpraxis medical"
  },
  {
    "href": "/servicii/raspundere-penala-medic",
    "name": "Răspundere penală medic"
  },
  {
    "href": "/servicii/comisia-de-malpraxis",
    "name": "Comisia de malpraxis"
  },
  {
    "href": "/servicii/vatamare-corporala-din-culpa-medicala",
    "name": "Vătămare corporală din culpă medicală"
  },
  {
    "href": "/servicii/ucidere-din-culpa-medicala",
    "name": "Ucidere din culpă medicală"
  },
  {
    "href": "/servicii/plangere-colegiul-medicilor",
    "name": "Plângere Colegiul Medicilor"
  },
  {
    "href": "/servicii/malpraxis-stomatologic",
    "name": "Malpraxis stomatologic"
  },
  {
    "href": "/servicii/infractiuni-rutiere-cu-victime",
    "name": "Infracțiuni Rutiere cu Victime"
  },
  {
    "href": "/servicii/raspundere-penala-incidente-locul-de-munca",
    "name": "Răspundere Penală Locul de Muncă"
  },
  {
    "href": "/servicii/reprezentarea-victimelor-in-procese-penale",
    "name": "Reprezentarea Victimelor în Procese Penale"
  },
  {
    "href": "/servicii/evaziune-fiscala",
    "name": "Evaziune fiscală"
  },
  {
    "href": "/servicii/inselaciune-frauda",
    "name": "Înșelăciune și fraudă"
  },
  {
    "href": "/servicii/delapidare",
    "name": "Delapidare"
  },
  {
    "href": "/servicii/fals-si-uz-de-fals",
    "name": "Fals și uz de fals"
  },
  {
    "href": "/servicii/bancruta-frauduloasa",
    "name": "Bancrută frauduloasă"
  },
  {
    "href": "/servicii/frauda-informatica",
    "name": "Fraudă informatică"
  },
  {
    "href": "/servicii/dare-luare-de-mita",
    "name": "Dare și luare de mită"
  },
  {
    "href": "/servicii/trafic-de-influenta",
    "name": "Trafic de influență"
  },
  {
    "href": "/servicii/abuz-in-serviciu",
    "name": "Abuz în serviciu"
  },
  {
    "href": "/servicii/neglijenta-in-serviciu",
    "name": "Neglijență în serviciu"
  },
  {
    "href": "/servicii/conflict-de-interese",
    "name": "Conflict de interese"
  },
  {
    "href": "/servicii/fonduri-europene",
    "name": "Fonduri europene"
  },
  {
    "href": "/servicii/sechestru-asigurator",
    "name": "Sechestru asigurător"
  },
  {
    "href": "/servicii/alcool-la-volan",
    "name": "Alcool la volan"
  },
  {
    "href": "/servicii/droguri-la-volan",
    "name": "Droguri la volan"
  },
  {
    "href": "/servicii/parasirea-locului-accidentului",
    "name": "Părăsirea locului accidentului"
  },
  {
    "href": "/servicii/refuz-prelevare-probe-biologice",
    "name": "Refuz prelevare probe biologice"
  },
  {
    "href": "/servicii/conducere-fara-permis",
    "name": "Conducere fără permis"
  },
  {
    "href": "/servicii/accident-rutier-cu-victime",
    "name": "Accident rutier cu victime"
  },
  {
    "href": "/servicii/confiscare",
    "name": "Confiscare"
  },
  {
    "href": "/servicii/despagubiri-accident-rutier",
    "name": "Despăgubiri accident rutier"
  },
  {
    "href": "/servicii/despagubiri-vatamare-corporala",
    "name": "Despăgubiri vătămare corporală"
  },
  {
    "href": "/servicii/loviri-vatamare-corporala",
    "name": "Loviri și vătămare corporală"
  },
  {
    "href": "/servicii/violenta-domestica",
    "name": "Violență domestică"
  },
  {
    "href": "/servicii/lipsire-de-libertate-amenintare",
    "name": "Lipsire de libertate și amenințare"
  },
  {
    "href": "/servicii/santaj-hartuire",
    "name": "Șantaj și hărțuire"
  },
  {
    "href": "/servicii/viol-agresiune-sexuala",
    "name": "Viol și agresiune sexuală"
  },
  {
    "href": "/servicii/omor-ucidere-din-culpa",
    "name": "Omor și ucidere din culpă"
  },
  {
    "href": "/servicii/detinere-droguri-consum-propriu",
    "name": "Deținere droguri pentru consum propriu"
  },
  {
    "href": "/servicii/grup-infractional-organizat",
    "name": "Grup infracțional organizat"
  },
  {
    "href": "/servicii/trafic-international-de-droguri",
    "name": "Trafic internațional de droguri"
  },
  {
    "href": "/servicii/retinere-24-ore",
    "name": "Reținere 24 de ore"
  },
  {
    "href": "/servicii/arest-preventiv",
    "name": "Arest preventiv"
  },
  {
    "href": "/servicii/control-judiciar",
    "name": "Control judiciar"
  },
  {
    "href": "/servicii/arest-la-domiciliu",
    "name": "Arest la domiciliu"
  },
  {
    "href": "/servicii/aparare-instanta-penala",
    "name": "Apărare în instanță și căi de atac"
  },
  {
    "href": "/servicii/camera-preliminara",
    "name": "Camera preliminară"
  },
  {
    "href": "/servicii/judecata-prima-instanta",
    "name": "Judecata în primă instanță"
  },
  {
    "href": "/servicii/apel-penal",
    "name": "Apel penal"
  },
  {
    "href": "/servicii/acord-recunoastere-vinovatie",
    "name": "Acord de recunoaștere a vinovăției"
  },
  {
    "href": "/servicii/procedura-simplificata",
    "name": "Procedura simplificată de judecată"
  },
  {
    "href": "/servicii/recurs-in-casatie",
    "name": "Recurs în casație"
  },
  {
    "href": "/servicii/contestatie-in-anulare",
    "name": "Contestație în anulare"
  },
  {
    "href": "/servicii/revizuire-penala",
    "name": "Revizuire penală"
  },
  {
    "href": "/servicii/redeschiderea-procesului-penal",
    "name": "Redeschiderea procesului penal"
  },
  {
    "href": "/servicii/drept-penal-international",
    "name": "Drept penal internațional"
  },
  {
    "href": "/servicii/extradare",
    "name": "Extrădare"
  },
  {
    "href": "/servicii/mandat-european-arestare",
    "name": "Mandat european de arestare"
  },
  {
    "href": "/servicii/interpol",
    "name": "Notificări roșii INTERPOL"
  },
  {
    "href": "/servicii/recunoastere-hotarari-penale-straine",
    "name": "Recunoașterea hotărârilor penale străine"
  },
  {
    "href": "/servicii/transfer-persoane-condamnate",
    "name": "Transferul persoanelor condamnate"
  },
  {
    "href": "/servicii/avocat-cetateni-straini",
    "name": "Asistență penală pentru cetățeni străini"
  },
  {
    "href": "/blog",
    "name": "Resurse - Articole Juridice"
  },
  {
    "href": "/calculator-despagubiri",
    "name": "Calculator Despăgubiri"
  },
  {
    "href": "/te-cheama-politia-prin-telefon",
    "name": "Te cheamă poliția prin telefon?"
  },
  {
    "href": "/cearta-loc-parcare-dosar-penal",
    "name": "Ceartă pentru un loc de parcare"
  },
  {
    "href": "/protest-bucuresti-amenda-sau-dosar-penal",
    "name": "Protest București: amendă sau dosar penal"
  },
  {
    "href": "/delapidare-universitatea-bucuresti-arestare",
    "name": "Delapidare la Universitatea din București"
  },
  {
    "href": "/en",
    "name": "Homepage - Criminal Lawyer Bucharest"
  },
  {
    "href": "/en/about",
    "name": "About - Attorney Bogdan Lamatic"
  },
  {
    "href": "/en/services",
    "name": "All services"
  },
  {
    "href": "/en/contact",
    "name": "Contact - Legal Consultations"
  },
  {
    "href": "/en/blog",
    "name": "Resources - Legal Articles"
  },
  {
    "href": "/en/sitemap",
    "name": "Sitemap - All Pages"
  },
  {
    "href": "/en/compensation-calculator",
    "name": "Compensation Calculator"
  },
  {
    "href": "/en/services/criminal-investigation",
    "name": "Criminal Investigation - Defense from the First Hour"
  },
  {
    "href": "/en/services/preventive-measures",
    "name": "Preventive Measures - Immediate Intervention"
  },
  {
    "href": "/en/services/police-custody-24-hours",
    "name": "Police Custody 24 Hours"
  },
  {
    "href": "/en/services/pre-trial-detention",
    "name": "Pre-trial Detention"
  },
  {
    "href": "/en/services/judicial-control",
    "name": "Judicial Control"
  },
  {
    "href": "/en/services/house-arrest",
    "name": "House Arrest"
  },
  {
    "href": "/en/services/international-criminal-law",
    "name": "International criminal law"
  },
  {
    "href": "/en/services/extradition",
    "name": "Extradition"
  },
  {
    "href": "/en/services/european-arrest-warrant",
    "name": "European Arrest Warrant"
  },
  {
    "href": "/en/services/interpol-red-notice",
    "name": "INTERPOL Red Notices"
  },
  {
    "href": "/en/services/recognition-foreign-criminal-judgments",
    "name": "Recognition of foreign criminal judgments"
  },
  {
    "href": "/en/services/prisoner-transfer-to-romania",
    "name": "Prisoner transfer to Romania"
  },
  {
    "href": "/en/services/criminal-defense-foreigners",
    "name": "Criminal defense for foreign nationals"
  },
  {
    "href": "/en/services/criminal-court-defense",
    "name": "Criminal trials and appeals"
  },
  {
    "href": "/en/services/preliminary-chamber",
    "name": "Preliminary chamber"
  },
  {
    "href": "/en/services/criminal-trial",
    "name": "Trial at first instance"
  },
  {
    "href": "/en/services/criminal-appeal",
    "name": "Criminal appeal"
  },
  {
    "href": "/en/services/plea-agreement",
    "name": "Plea agreement"
  },
  {
    "href": "/en/services/simplified-criminal-procedure",
    "name": "Simplified trial procedure"
  },
  {
    "href": "/en/services/appeal-in-cassation",
    "name": "Appeal in cassation"
  },
  {
    "href": "/en/services/challenge-for-annulment",
    "name": "Challenge for annulment"
  },
  {
    "href": "/en/services/revision-criminal-judgment",
    "name": "Revision of a criminal judgment"
  },
  {
    "href": "/en/services/trial-in-absentia",
    "name": "Reopening a trial in absentia"
  },
  {
    "href": "/en/services/criminal-sentence-enforcement",
    "name": "Sentence enforcement and rehabilitation"
  },
  {
    "href": "/en/services/parole",
    "name": "Parole and conditional release"
  },
  {
    "href": "/en/services/criminal-record-rehabilitation",
    "name": "Criminal record rehabilitation"
  },
  {
    "href": "/en/services/sentence-enforcement-challenge",
    "name": "Challenging enforcement"
  },
  {
    "href": "/en/services/combined-sentences",
    "name": "Combining prison sentences"
  },
  {
    "href": "/en/services/postponement-of-sentence",
    "name": "Postponement of a prison sentence"
  },
  {
    "href": "/en/services/interruption-of-sentence",
    "name": "Interruption of a prison sentence"
  },
  {
    "href": "/en/services/suspended-sentence",
    "name": "Suspended sentences and probation"
  },
  {
    "href": "/en/services/sentence-enforcement-limitation",
    "name": "Time limits for enforcing a sentence"
  },
  {
    "href": "/en/services/revocation-of-suspended-sentence",
    "name": "Revocation of a suspended sentence"
  },
  {
    "href": "/en/services/property-crimes",
    "name": "Property crimes"
  },
  {
    "href": "/en/services/theft",
    "name": "Theft and aggravated theft"
  },
  {
    "href": "/en/services/unauthorized-use-of-a-vehicle",
    "name": "Taking a vehicle without consent"
  },
  {
    "href": "/en/services/robbery",
    "name": "Robbery and aggravated robbery"
  },
  {
    "href": "/en/services/breach-of-trust",
    "name": "Criminal breach of trust"
  },
  {
    "href": "/en/services/receiving-stolen-goods",
    "name": "Receiving stolen goods"
  },
  {
    "href": "/en/services/criminal-damage",
    "name": "Criminal damage to property"
  },
  {
    "href": "/en/services/disturbance-of-possession",
    "name": "Unlawful occupation of land"
  },
  {
    "href": "/en/services/keeping-found-property",
    "name": "Keeping found property"
  },
  {
    "href": "/en/services/fraudulent-management",
    "name": "Fraudulent management of assets"
  },
  {
    "href": "/en/services/criminal-law-consultation",
    "name": "Criminal law consultations and legal assistance"
  },
  {
    "href": "/en/services/second-opinion-criminal-case",
    "name": "Second opinion on a criminal case"
  },
  {
    "href": "/en/services/witness-lawyer",
    "name": "Legal advice for witnesses"
  },
  {
    "href": "/en/services/juvenile-criminal-lawyer",
    "name": "Legal assistance for minors"
  },
  {
    "href": "/en/services/change-criminal-lawyer",
    "name": "Changing your criminal lawyer"
  },
  {
    "href": "/en/services/criminal-case-file-access",
    "name": "Case file access and review"
  },
  {
    "href": "/en/services/criminal-complaint",
    "name": "Drafting a criminal complaint"
  },
  {
    "href": "/en/services/evidence-requests-and-submissions",
    "name": "Evidence requests and written submissions"
  },
  {
    "href": "/en/services/online-criminal-law-consultation",
    "name": "Online criminal law consultation"
  },
  {
    "href": "/en/services/corporate-criminal-defense",
    "name": "Criminal defense for companies"
  },
  {
    "href": "/en/services/offenses-against-persons",
    "name": "Offenses Against Persons - Criminal Defense"
  },
  {
    "href": "/en/services/assault-and-bodily-injury",
    "name": "Assault and bodily harm"
  },
  {
    "href": "/en/services/domestic-violence",
    "name": "Domestic violence"
  },
  {
    "href": "/en/services/unlawful-detention-and-threats",
    "name": "Unlawful detention and threats"
  },
  {
    "href": "/en/services/blackmail-and-harassment",
    "name": "Blackmail and harassment"
  },
  {
    "href": "/en/services/rape-and-sexual-assault",
    "name": "Rape and sexual assault"
  },
  {
    "href": "/en/services/homicide-and-manslaughter",
    "name": "Homicide and manslaughter"
  },
  {
    "href": "/en/services/police-prosecutor-questioning",
    "name": "Police and Prosecutor Questioning"
  },
  {
    "href": "/en/services/home-search",
    "name": "Home Search - Immediate Assistance"
  },
  {
    "href": "/en/services/computer-search",
    "name": "Computer Search - Phone, Laptop, Data"
  },
  {
    "href": "/en/services/diicot-lawyer",
    "name": "DIICOT Lawyer - Organised Crime"
  },
  {
    "href": "/en/services/dna-lawyer",
    "name": "DNA Lawyer - Corruption Cases"
  },
  {
    "href": "/en/services/financial-crime",
    "name": "Financial Crime - Legal Services"
  },
  {
    "href": "/en/services/tax-evasion",
    "name": "Tax Evasion"
  },
  {
    "href": "/en/services/fraud-and-deception",
    "name": "Fraud and Deception"
  },
  {
    "href": "/en/services/embezzlement",
    "name": "Embezzlement"
  },
  {
    "href": "/en/services/forgery-and-use-of-forgery",
    "name": "Forgery and Use of Forgery"
  },
  {
    "href": "/en/services/fraudulent-bankruptcy",
    "name": "Fraudulent Bankruptcy"
  },
  {
    "href": "/en/services/computer-fraud",
    "name": "Computer Fraud"
  },
  {
    "href": "/en/services/bribery-giving-and-taking",
    "name": "Bribery"
  },
  {
    "href": "/en/services/influence-peddling",
    "name": "Influence peddling"
  },
  {
    "href": "/en/services/abuse-of-office",
    "name": "Abuse of office"
  },
  {
    "href": "/en/services/negligence-in-office",
    "name": "Negligence in office"
  },
  {
    "href": "/en/services/conflict-of-interest",
    "name": "Conflict of interest"
  },
  {
    "href": "/en/services/eu-funds-fraud",
    "name": "EU Funds Fraud"
  },
  {
    "href": "/en/services/corruption-and-public-office-offenses",
    "name": "Corruption and Public Office Offenses"
  },
  {
    "href": "/en/services/crypto-asset-investigations",
    "name": "Crypto Asset Investigations"
  },
  {
    "href": "/en/services/drug-offenses",
    "name": "Drug Offenses - Legal Defense"
  },
  {
    "href": "/en/services/drug-possession-personal-use",
    "name": "Drug Possession for Personal Use"
  },
  {
    "href": "/en/services/organized-crime-group",
    "name": "Organized Crime Group"
  },
  {
    "href": "/en/services/international-drug-trafficking",
    "name": "International Drug Trafficking"
  },
  {
    "href": "/en/services/money-laundering-and-asset-concealment",
    "name": "Money Laundering and Asset Concealment"
  },
  {
    "href": "/en/services/asset-freezing-order",
    "name": "Asset Seizure"
  },
  {
    "href": "/en/services/confiscation",
    "name": "Confiscation"
  },
  {
    "href": "/en/services/professional-negligence-and-malpractice",
    "name": "Professional Negligence and Malpractice"
  },
  {
    "href": "/en/services/medical-malpractice-compensation",
    "name": "Medical Malpractice Compensation"
  },
  {
    "href": "/en/services/doctor-criminal-liability",
    "name": "Doctor Criminal Liability"
  },
  {
    "href": "/en/services/malpractice-committee",
    "name": "Malpractice Committee"
  },
  {
    "href": "/en/services/medical-negligence-bodily-injury",
    "name": "Bodily Injury from Medical Negligence"
  },
  {
    "href": "/en/services/medical-negligence-manslaughter",
    "name": "Manslaughter from Medical Negligence"
  },
  {
    "href": "/en/services/complaint-college-of-physicians",
    "name": "Complaint to the College of Physicians"
  },
  {
    "href": "/en/services/dental-malpractice",
    "name": "Dental Malpractice"
  },
  {
    "href": "/en/services/road-traffic-offenses",
    "name": "Road Traffic Offenses"
  },
  {
    "href": "/en/services/drunk-driving",
    "name": "Drunk driving"
  },
  {
    "href": "/en/services/drug-driving",
    "name": "Drug driving"
  },
  {
    "href": "/en/services/leaving-the-accident-scene",
    "name": "Leaving the accident scene"
  },
  {
    "href": "/en/services/refusal-to-provide-biological-samples",
    "name": "Refusal to provide biological samples"
  },
  {
    "href": "/en/services/driving-without-a-licence",
    "name": "Driving without a licence"
  },
  {
    "href": "/en/services/road-accident-with-victims",
    "name": "Road accident with victims"
  },
  {
    "href": "/en/services/workplace-criminal-liability",
    "name": "Workplace Criminal Liability"
  },
  {
    "href": "/en/services/victim-representation-in-criminal-cases",
    "name": "Victim Representation in Criminal Cases"
  },
  {
    "href": "/en/services/road-accident-compensation",
    "name": "Road accident compensation"
  },
  {
    "href": "/en/services/bodily-injury-compensation",
    "name": "Bodily injury compensation"
  },
  {
    "href": "/termeni-si-conditii",
    "name": "Termeni și Condiții"
  },
  {
    "href": "/gdpr",
    "name": "GDPR - Protecția Datelor"
  },
  {
    "href": "/politica-cookies",
    "name": "Politica de Cookies"
  },
  {
    "href": "/en/terms-and-conditions",
    "name": "Terms and Conditions"
  },
  {
    "href": "/en/gdpr",
    "name": "GDPR - Data Protection"
  },
  {
    "href": "/en/cookie-policy",
    "name": "Cookie Policy"
  }
];

// Folosește această listă doar în secțiunea English Pages din /harta-site.
const legalEn = new Set(['/en/terms-and-conditions','/en/gdpr','/en/cookie-policy']);
export const englishPagesRo = snapshot.filter(({href}) =>
  (href === '/en' || href.startsWith('/en/')) && !legalEn.has(href)
);

export function sitemapItems(links: readonly SitemapLink[] = snapshot) {
  const unique = new Map<string,string>();
  for (const { href, name } of links) {
    if (!name.trim() || !href.trim() || href.startsWith('#')) continue;
    const url = new URL(href, origin);
    if (url.origin !== origin) continue;
    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (path === '/harta-site' || unique.has(path)) continue;
    unique.set(path, name.trim());
  }
  return Array.from(unique, ([path, name], i) => ({
    '@type': 'ListItem', position: i + 1, name, url: origin + path
  }));
}

export const infoPaths = Object.keys(pages);

/** The page graph as an object, for the shared head mechanism (useSEO / prerender). */
export function infoGraph(pathname: string, links?: readonly SitemapLink[]): { "@context": string; "@graph": object[] } | null {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '');
  if (!Object.prototype.hasOwnProperty.call(pages, path)) return null;
  const graph: object[] = [...pages[path], ...shared];
  if (path === '/harta-site') {
    const items = sitemapItems(links);
    if (!items.length) throw new Error('Harta site-ului nu conține linkuri interne.');
    graph.push({
      '@type': 'ItemList', '@id': origin + path + '#lista-pagini',
      name: 'Harta site-ului', numberOfItems: items.length, itemListElement: items
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function infoJsonLd(pathname: string, links?: readonly SitemapLink[]): string | null {
  const graph = infoGraph(pathname, links);
  return graph ? JSON.stringify(graph).replace(/</g,'\\u003c') : null;
}

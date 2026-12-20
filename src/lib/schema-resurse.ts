// Domeniu de aplicare: /blog, calculatorul și articolele românești de mai jos.
import { schemaBusinessIdentity } from "./schemas/businessIdentity";
import plangeriMeta from "./schemas/plangeri-meta.json";
type Entity = Record<string, unknown>;
const shared: Entity[] = [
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
      "streetAddress": "Strada Colonel Ștefan Stoika 22",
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
    "hasMap": "https://www.google.com/maps/place/?q=place_id:ChIJKVqQ0cEBskAR194MtVZaSPc",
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
    },
    "employee": {
      "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
    }
  },
  {
    "@type": "Person",
    "@id": "https://avocatpenalbucuresti.ro/despre-mine#person",
    "name": "Bogdan Lamatic",
    "alternateName": "Bogdan-Constantin Lamatic",
    "jobTitle": "Avocat",
    "url": "https://avocatpenalbucuresti.ro/despre-mine",
    "image": "https://avocatpenalbucuresti.ro/lovable-uploads/49019fba-928b-46d2-b2b3-fedace8aacf9.png",
    "worksFor": {
      "@id": "https://avocatpenalbucuresti.ro/#legalservice"
    },
    "sameAs": [
      "https://www.baroul-bucuresti.ro/avocat/08624/lamatic-bogdan-constantin",
      "https://www.linkedin.com/in/bogdan-lamatic-b36a2a1b8",
      "https://www.legal500.com/firms/11986-wolf-theiss-rechtsanwalte-gmbh-co-kg/c-romania/lawyers/4275126-bogdan-lamatic"
    ],
    "knowsAbout": [
      "Drept penal",
      "Drept procesual penal",
      "Criminalitate economică"
    ]
  }
];
const calculatorApplication: Entity = {
  "@type": "WebApplication",
  "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#app",
  "name": "Calculator despăgubiri",
  "alternateName": "Calculator despăgubiri victime accidente",
  "url": "https://avocatpenalbucuresti.ro/calculator-despagubiri",
  "description": "Estimează orientativ despăgubirile pentru accidente sau agresiuni. Calculează daunele materiale și morale în lei și descarcă estimarea în PDF.",
  "mainEntityOfPage": {
    "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#webpage"
  },
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "Any",
  "browserRequirements": "JavaScript",
  "inLanguage": "ro-RO",
  "isAccessibleForFree": true,
  "publisher": {
    "@id": "https://avocatpenalbucuresti.ro/#legalservice"
  },
  "offers": {
    "@type": "Offer",
    "price": 0,
    "priceCurrency": "RON",
    "url": "https://avocatpenalbucuresti.ro/calculator-despagubiri"
  },
  "featureList": [
    "Estimarea daunelor materiale și morale",
    "Ajustare în funcție de cota de vinovăție și plafonul poliței",
    "Afișarea unui interval estimativ în lei",
    "Descărcarea estimării în PDF"
  ]
};

const pages: Record<string, Entity[]> = {
  "/blog": [
    {
      "@type": "CollectionPage",
      "@id": "https://avocatpenalbucuresti.ro/blog#webpage",
      "name": "Resurse | Avocat Bogdan Lamatic",
      "url": "https://avocatpenalbucuresti.ro/blog",
      "inLanguage": "ro-RO",
      "description": "Articole și noutăți juridice publicate de avocat Bogdan Lamatic.",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/blog#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://avocatpenalbucuresti.ro/blog#lista-resurse"
      },
      "hasPart": [
        {
          "@id": "https://avocatpenalbucuresti.ro/blog#blog"
        },
        {
          "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#app"
        }
      ]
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
          "name": "Resurse",
          "item": "https://avocatpenalbucuresti.ro/blog"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/blog#breadcrumb"
    },
    {
      "@type": "ItemList",
      "@id": "https://avocatpenalbucuresti.ro/blog#lista-resurse",
      "name": "Resurse",
      "numberOfItems": 5,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#app"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#article"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#article"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#article"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#article"
          }
        }
      ]
    },
    {
      "@type": "Blog",
      "@id": "https://avocatpenalbucuresti.ro/blog#blog",
      "name": "Resurse",
      "url": "https://avocatpenalbucuresti.ro/blog",
      "inLanguage": "ro-RO",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "blogPost": [
        {
          "@type": "BlogPosting",
          "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#article",
          "url": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon",
          "headline": "Te sună poliția? Pune întrebarea asta înainte să spui „Da, vin”.",
          "author": {
            "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
          },
          "publisher": {
            "@id": "https://avocatpenalbucuresti.ro/#legalservice"
          }
        },
        {
          "@type": "BlogPosting",
          "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#article",
          "url": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal",
          "headline": "Cearta pentru un loc de parcare poate ajunge la dosar penal. Când depășești limita?",
          "author": {
            "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
          },
          "publisher": {
            "@id": "https://avocatpenalbucuresti.ro/#legalservice"
          }
        },
        {
          "@type": "BlogPosting",
          "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#article",
          "url": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal",
          "headline": "Doi participanți imobilizați la protestul din București: care este diferența dintre amendă și dosar penal?",
          "author": {
            "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
          },
          "publisher": {
            "@id": "https://avocatpenalbucuresti.ro/#legalservice"
          }
        },
        {
          "@type": "BlogPosting",
          "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#article",
          "url": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare",
          "headline": "Dosarul taxelor de la Universitatea din București: de ce o acuzație de delapidare nu înseamnă automat arestare",
          "author": {
            "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
          },
          "publisher": {
            "@id": "https://avocatpenalbucuresti.ro/#legalservice"
          }
        }
      ],
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      }
    },
    calculatorApplication
  ],
  "/calculator-despagubiri": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#webpage",
      "name": "Calculator despăgubiri | Avocat Bogdan Lamatic",
      "url": "https://avocatpenalbucuresti.ro/calculator-despagubiri",
      "inLanguage": "ro-RO",
      "description": "Estimează orientativ despăgubirile pentru accidente sau agresiuni. Calculează daunele materiale și morale în lei și descarcă estimarea în PDF.",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#app"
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
          "name": "Calculator despăgubiri",
          "item": "https://avocatpenalbucuresti.ro/calculator-despagubiri"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/calculator-despagubiri#breadcrumb"
    },
    calculatorApplication
  ],
  "/te-cheama-politia-prin-telefon": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#webpage",
      "name": "Te cheamă poliția prin telefon? Ce întrebi și ce drepturi ai",
      "url": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon",
      "inLanguage": "ro-RO",
      "description": "Te-a sunat poliția să mergi la secție? Află când este valabilă citarea telefonică și ce drepturi ai la audiere ca martor, suspect sau persoană vătămată.",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#article"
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
          "name": "Resurse",
          "item": "https://avocatpenalbucuresti.ro/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Te cheamă poliția prin telefon",
          "item": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#breadcrumb"
    },
    {
      "@type": "BlogPosting",
      "headline": "Te sună poliția? Pune întrebarea asta înainte să spui „Da, vin”.",
      "description": "Te-a sunat poliția să mergi la secție? Află când este valabilă citarea telefonică și ce drepturi ai la audiere ca martor, suspect sau persoană vătămată.",
      "inLanguage": "ro-RO",
      "datePublished": "2026-11-03",
      "dateModified": "2026-11-03",
      "mainEntityOfPage": {
        "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#webpage"
      },
      "author": {
        "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "video": {
        "@type": "VideoObject",
        "name": "Te sună poliția? Pune întrebarea asta înainte să spui „Da, vin”",
        "description": "Ce întrebi când te cheamă poliția prin telefon și ce drepturi ai la audiere.",
        "thumbnailUrl": "https://avocatpenalbucuresti.ro/media/te-suna-politia-poster.jpg",
        "uploadDate": "2026-11-03",
        "duration": "PT58S",
        "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#video",
        "inLanguage": "ro-RO",
        "contentUrl": "https://avocatpenalbucuresti.ro/media/te-suna-politia.mp4",
        "url": "https://avocatpenalbucuresti.ro/media/te-suna-politia.mp4"
      },
      "@id": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon#article",
      "url": "https://avocatpenalbucuresti.ro/te-cheama-politia-prin-telefon",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/blog#blog"
      },
      "citation": {
        "@type": "Legislation",
        "name": "Codul de procedură penală",
        "url": "https://lege5.ro/Gratuit/geztkobvha/codul-de-procedura-penala-din-2010"
      },
      "image": "https://avocatpenalbucuresti.ro/media/te-suna-politia-poster.jpg"
    },
    {
      "@type": "Blog",
      "@id": "https://avocatpenalbucuresti.ro/blog#blog",
      "url": "https://avocatpenalbucuresti.ro/blog",
      "name": "Resurse",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      }
    }
  ],
  "/cearta-loc-parcare-dosar-penal": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#webpage",
      "name": "Ceartă pentru un loc de parcare - când riști dosar penal",
      "url": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal",
      "inLanguage": "ro-RO",
      "description": "Un conflict pentru un loc de parcare poate ajunge la dosar penal. Află ce spune legea despre amenințări, lovire și distrugerea mașinii.",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#article"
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
          "name": "Resurse",
          "item": "https://avocatpenalbucuresti.ro/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Ceartă pentru un loc de parcare",
          "item": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#breadcrumb"
    },
    {
      "@type": "BlogPosting",
      "headline": "Cearta pentru un loc de parcare poate ajunge la dosar penal. Când depășești limita?",
      "description": "Un conflict pentru un loc de parcare poate ajunge la dosar penal. Află ce spune legea despre amenințări, lovire și distrugerea mașinii.",
      "inLanguage": "ro-RO",
      "datePublished": "2026-11-06",
      "dateModified": "2026-11-06",
      "mainEntityOfPage": {
        "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#webpage"
      },
      "author": {
        "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "citation": {
        "@type": "Legislation",
        "name": "Legea nr. 286/2009 privind Codul penal",
        "url": "https://lege5.ro/Gratuit/gezdmnrzgi/codul-penal-din-2009"
      },
      "video": {
        "@type": "VideoObject",
        "name": "Un loc de parcare. O reacție. Un posibil dosar penal.",
        "description": "Când o ceartă pentru un loc de parcare poate ajunge la dosar penal.",
        "thumbnailUrl": "https://i.ytimg.com/vi/2wDfRSde0PA/hqdefault.jpg",
        "embedUrl": "https://www.youtube-nocookie.com/embed/2wDfRSde0PA",
        "uploadDate": "2026-11-06",
        "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#video",
        "inLanguage": "ro-RO",
        "url": "https://www.youtube.com/shorts/2wDfRSde0PA"
      },
      "@id": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal#article",
      "url": "https://avocatpenalbucuresti.ro/cearta-loc-parcare-dosar-penal",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/blog#blog"
      },
      "image": "https://i.ytimg.com/vi/2wDfRSde0PA/hqdefault.jpg"
    },
    {
      "@type": "Blog",
      "@id": "https://avocatpenalbucuresti.ro/blog#blog",
      "url": "https://avocatpenalbucuresti.ro/blog",
      "name": "Resurse",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      }
    }
  ],
  "/protest-bucuresti-amenda-sau-dosar-penal": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#webpage",
      "name": "Protest București: amendă sau dosar penal? | Avocat Bogdan Lamatic",
      "url": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal",
      "inLanguage": "ro-RO",
      "description": "Imobilizat sau amendat la protestul din Parcul Izvor? Diferența dintre amendă, reținere și dosar penal, drepturile tale și termenul de contestare de 15 zile.",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#article"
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
          "name": "Resurse",
          "item": "https://avocatpenalbucuresti.ro/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Protest București: amendă sau dosar penal",
          "item": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#breadcrumb"
    },
    {
      "@type": "BlogPosting",
      "headline": "Doi participanți imobilizați la protestul din București: care este diferența dintre amendă și dosar penal?",
      "description": "Imobilizat sau amendat la protestul din Parcul Izvor? Diferența dintre amendă, reținere și dosar penal, drepturile tale și termenul de contestare de 15 zile.",
      "inLanguage": "ro-RO",
      "datePublished": "2026-11-16",
      "dateModified": "2026-11-16",
      "mainEntityOfPage": {
        "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#webpage"
      },
      "author": {
        "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "citation": [
        {
          "@type": "Legislation",
          "name": "Constituția României",
          "url": "https://lege5.ro/Gratuit/gy3donjs/constitutia-din-1991"
        },
        {
          "@type": "Legislation",
          "name": "OG nr. 2/2001 privind regimul juridic al contravențiilor",
          "url": "https://lege5.ro/Gratuit/gm2dmmbu/ordonanta-nr-2-2001-privind-regimul-juridic-al-contraventiilor"
        },
        {
          "@type": "Legislation",
          "name": "Legea nr. 61/1991",
          "url": "https://lege5.ro/Gratuit/gm3dcnzsgyyq/art-2-lege-61-1991?dp=gmytaobvgaztsni"
        },
        {
          "@type": "Legislation",
          "name": "Legea nr. 218/2002 privind organizarea și funcționarea Poliției Române",
          "url": "https://lege5.ro/Gratuit/gm3deojzgy4a/legea-nr-218-2002-privind-organizarea-si-functionarea-politiei-romane"
        },
        {
          "@type": "Legislation",
          "name": "Codul de procedură penală",
          "url": "https://lege5.ro/Gratuit/geztkobvha/codul-de-procedura-penala-din-2010"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal#article",
      "url": "https://avocatpenalbucuresti.ro/protest-bucuresti-amenda-sau-dosar-penal",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/blog#blog"
      }
    },
    {
      "@type": "Blog",
      "@id": "https://avocatpenalbucuresti.ro/blog#blog",
      "url": "https://avocatpenalbucuresti.ro/blog",
      "name": "Resurse",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      }
    }
  ],
  "/delapidare-universitatea-bucuresti-arestare": [
    {
      "@type": "WebPage",
      "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#webpage",
      "name": "Dosar de delapidare la Universitatea din București | Avocat Bogdan Lamatic",
      "url": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare",
      "inLanguage": "ro-RO",
      "description": "Dosarul taxelor de la Universitatea din București: ce trebuie dovedit la delapidare, de ce prejudiciul nu impune arestarea și ce presupune controlul judiciar.",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      },
      "breadcrumb": {
        "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#article"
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
          "name": "Resurse",
          "item": "https://avocatpenalbucuresti.ro/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Delapidare la Universitatea din București",
          "item": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare"
        }
      ],
      "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#breadcrumb"
    },
    {
      "@type": "BlogPosting",
      "headline": "Dosarul taxelor de la Universitatea din București: de ce o acuzație de delapidare nu înseamnă automat arestare",
      "description": "Dosarul taxelor de la Universitatea din București: ce trebuie dovedit la delapidare, de ce prejudiciul nu impune arestarea și ce presupune controlul judiciar.",
      "inLanguage": "ro-RO",
      "datePublished": "2026-11-16",
      "dateModified": "2026-11-16",
      "mainEntityOfPage": {
        "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#webpage"
      },
      "author": {
        "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
      },
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "citation": [
        {
          "@type": "Legislation",
          "name": "Codul penal",
          "url": "https://lege5.ro/Gratuit/gezdmnrzgi/codul-penal-din-2009"
        },
        {
          "@type": "Legislation",
          "name": "Codul de procedură penală",
          "url": "https://lege5.ro/Gratuit/geztkobvha/codul-de-procedura-penala-din-2010"
        },
        "https://unibuc.ro/precizari-ale-universitatii-din-bucuresti-cu-privire-la-informatiile-false-aparute-in-presa-despre-situatia-delapidarii-din-fondurile-universitatii-din-bucuresti/"
      ],
      "@id": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare#article",
      "url": "https://avocatpenalbucuresti.ro/delapidare-universitatea-bucuresti-arestare",
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/blog#blog"
      }
    },
    {
      "@type": "Blog",
      "@id": "https://avocatpenalbucuresti.ro/blog#blog",
      "url": "https://avocatpenalbucuresti.ro/blog",
      "name": "Resurse",
      "publisher": {
        "@id": "https://avocatpenalbucuresti.ro/#legalservice"
      },
      "isPartOf": {
        "@id": "https://avocatpenalbucuresti.ro/#website"
      }
    }
  ]
};

/**
 * /blog/plangere-penala și /blog/plangere-prealabila: graful se construiește
 * din src/lib/schemas/plangeri-meta.json (generat de scripts/build-plangeri.mjs
 * din textul articolelor), deci titlurile, documentele și sursele urmează pagina.
 */
const ORIGIN = "https://avocatpenalbucuresti.ro";
const PLANGERI_PUBLISHED = "2026-12-20T00:00:00+02:00";
const PLANGERI_SHORT: Record<string, string> = {
  "/blog/plangere-penala": "Plângere penală",
  "/blog/plangere-prealabila": "Plângere prealabilă",
};
const PLANGERI_LIST_NAMES: Record<string, string> = {
  "/blog/plangere-penala": "Modele de plângeri penale în Word și PDF",
  "/blog/plangere-prealabila": "Modele pentru plângerea prealabilă în Word și PDF",
};
const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
type PlangeriMeta = {
  path: string;
  title: string;
  description: string;
  h1: string;
  documents: { key: string; name: string }[];
  sources: { name: string; url: string }[];
};
const blogStub: Entity = {
  "@type": "Blog",
  "@id": `${ORIGIN}/blog#blog`,
  "url": `${ORIGIN}/blog`,
  "name": "Resurse",
  "publisher": { "@id": `${ORIGIN}/#legalservice` },
  "isPartOf": { "@id": `${ORIGIN}/#website` },
};
function plangeriNodes(meta: PlangeriMeta): Entity[] {
  const url = ORIGIN + meta.path;
  return [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      "name": meta.title,
      "url": url,
      "inLanguage": "ro-RO",
      "description": meta.description,
      "publisher": { "@id": `${ORIGIN}/#legalservice` },
      "isPartOf": { "@id": `${ORIGIN}/#website` },
      "breadcrumb": { "@id": `${url}#breadcrumb` },
      "mainEntity": { "@id": `${url}#article` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Acasă", "item": `${ORIGIN}/` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${ORIGIN}/blog` },
        { "@type": "ListItem", "position": 3, "name": PLANGERI_SHORT[meta.path], "item": url },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      "url": url,
      "headline": meta.h1,
      "description": meta.description,
      "inLanguage": "ro-RO",
      "datePublished": PLANGERI_PUBLISHED,
      "dateModified": PLANGERI_PUBLISHED,
      "mainEntityOfPage": { "@id": `${url}#webpage` },
      "author": { "@id": `${ORIGIN}/despre-mine#person` },
      "publisher": { "@id": `${ORIGIN}/#legalservice` },
      "image": `${ORIGIN}/lovable-uploads/49019fba-928b-46d2-b2b3-fedace8aacf9.png`,
      "isPartOf": { "@id": `${ORIGIN}/blog#blog` },
      "citation": meta.sources.map(({ name, url: source }) => ({ "@type": "CreativeWork", "name": name, "url": source })),
      "mentions": { "@id": `${url}#modele` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#modele`,
      "name": PLANGERI_LIST_NAMES[meta.path],
      "numberOfItems": meta.documents.length,
      "itemListElement": meta.documents.map(({ key, name }, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "DigitalDocument",
          "@id": `${url}#document-${key}`,
          "name": name,
          "inLanguage": "ro-RO",
          "isAccessibleForFree": true,
          "encoding": [
            { "@type": "MediaObject", "contentUrl": `${ORIGIN}/documente/plangeri/${key}.docx`, "encodingFormat": DOCX_MIME },
            { "@type": "MediaObject", "contentUrl": `${ORIGIN}/documente/plangeri/${key}.pdf`, "encodingFormat": "application/pdf" },
          ],
        },
      })),
    },
    blogStub,
  ];
}
const plangeri = Object.values(plangeriMeta as Record<string, PlangeriMeta>);
for (const meta of plangeri) pages[meta.path] = plangeriNodes(meta);

// The /blog hub lists the new articles too (ItemList + Blog.blogPost).
{
  const hub = pages["/blog"];
  const list = hub[2] as { numberOfItems: number; itemListElement: Entity[] };
  const blog = hub[3] as { blogPost: Entity[] };
  for (const meta of plangeri) {
    const url = ORIGIN + meta.path;
    list.itemListElement.push({ "@type": "ListItem", "position": list.itemListElement.length + 1, "item": { "@id": `${url}#article` } });
    blog.blogPost.push({
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      "url": url,
      "headline": meta.h1,
      "author": { "@id": `${ORIGIN}/despre-mine#person` },
      "publisher": { "@id": `${ORIGIN}/#legalservice` },
    });
  }
  list.numberOfItems = list.itemListElement.length;
}

/** Rutele acoperite de acest modul, în ordinea din sursă. */
export const resourcePaths = Object.keys(pages);

/** Graful paginii ca obiect, pentru mecanismul de head al proiectului (useSEO + prerender). */
export function resourcesGraph(pathname: string): { "@context": string; "@graph": Entity[] } | null {
  const path = pathname.split(/[?#]/)[0].replace(/\/$/, "");
  if (!Object.prototype.hasOwnProperty.call(pages, path)) return null;
  return { "@context": "https://schema.org", "@graph": [...pages[path], ...shared] };
}

export function resourcesJsonLd(pathname: string): string | null {
  const graph = resourcesGraph(pathname);
  return graph ? JSON.stringify(graph).replace(/</g, "\\u003c") : null;
}

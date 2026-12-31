import aparareInstanta from "./schemas/aparare-instanta.json";
import executarePedepse from "./schemas/executare-index.json";
import consultanta from "./schemas/consultanta-index.json";
import patrimoniu from "./schemas/patrimoniu-index.json";
/** JSON-LD pentru rutele românești de servicii. Funcționează și la prerandare. */
import { schemaBusinessIdentity } from "./schemas/businessIdentity";
import { roServiceIndexPaths } from "./serviceGroups";
type Trail = [label: string, slug: string][];
type PageData = {title: string; description: string; trail: Trail};
const root = "https://avocatpenalbucuresti.ro/";
const index = root + "servicii";
const ref = (id: string) => ({"@id": id});
const site = {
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
};
const firm = {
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
  },
  "employee": {
    "@id": "https://avocatpenalbucuresti.ro/despre-mine#person"
  }
};
const person = {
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
};
const rows: [string,string][] = [
  [
    "audiere-politie-parchet",
    "Audiere poliție sau parchet"
  ],
  [
    "perchezitie-domiciliara",
    "Percheziție domiciliară"
  ],
  [
    "perchezitie-informatica",
    "Percheziție informatică"
  ],
  [
    "avocat-diicot",
    "Avocat DIICOT"
  ],
  [
    "avocat-dna",
    "Avocat DNA"
  ],
  [
    "urmarire-penala",
    "Audieri și urmărire penală"
  ],
  [
    "retinere-24-ore",
    "Reținere 24 ore"
  ],
  [
    "arest-preventiv",
    "Arest preventiv"
  ],
  [
    "control-judiciar",
    "Control judiciar"
  ],
  [
    "arest-la-domiciliu",
    "Arest la domiciliu"
  ],
  [
    "drept-penal-international",
    "Drept penal internațional"
  ],
  [
    "extradare",
    "Extrădare"
  ],
  [
    "mandat-european-arestare",
    "Mandat european de arestare"
  ],
  [
    "interpol",
    "Notificări roșii INTERPOL"
  ],
  [
    "recunoastere-hotarari-penale-straine",
    "Recunoașterea hotărârilor penale străine"
  ],
  [
    "transfer-persoane-condamnate",
    "Transferul persoanelor condamnate"
  ],
  [
    "avocat-cetateni-straini",
    "Asistență penală pentru cetățeni străini"
  ],
  [
    "masuri-preventive",
    "Reținere, arest și măsuri preventive"
  ],
  [
    "evaziune-fiscala",
    "Evaziune fiscală"
  ],
  [
    "inselaciune-frauda",
    "Înșelăciune și fraudă"
  ],
  [
    "delapidare",
    "Delapidare"
  ],
  [
    "fals-si-uz-de-fals",
    "Fals și uz de fals"
  ],
  [
    "bancruta-frauduloasa",
    "Bancrută frauduloasă"
  ],
  [
    "frauda-informatica",
    "Fraudă informatică"
  ],
  [
    "fonduri-europene",
    "Fonduri europene"
  ],
  [
    "criminalitate-economica",
    "Criminalitate economică"
  ],
  [
    "dare-luare-de-mita",
    "Dare și luare de mită"
  ],
  [
    "trafic-de-influenta",
    "Trafic de influență"
  ],
  [
    "abuz-in-serviciu",
    "Abuz în serviciu"
  ],
  [
    "neglijenta-in-serviciu",
    "Neglijență în serviciu"
  ],
  [
    "conflict-de-interese",
    "Conflict de interese"
  ],
  [
    "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice",
    "Corupție și infracțiuni de serviciu"
  ],
  [
    "sechestru-asigurator",
    "Sechestru asigurător"
  ],
  [
    "confiscare",
    "Confiscare"
  ],
  [
    "spalare-de-bani-si-ascundere-de-bunuri",
    "Spălare de bani, sechestru și confiscare"
  ],
  [
    "investigatii-privind-activele-cripto",
    "Crypto și active digitale"
  ],
  [
    "detinere-droguri-consum-propriu",
    "Deținere pentru consum propriu"
  ],
  [
    "trafic-international-de-droguri",
    "Trafic internațional de droguri"
  ],
  [
    "grup-infractional-organizat",
    "Grup infracțional organizat"
  ],
  [
    "cauze-penale-privind-droguri",
    "Droguri și DIICOT"
  ],
  [
    "alcool-la-volan",
    "Alcool la volan"
  ],
  [
    "droguri-la-volan",
    "Droguri la volan"
  ],
  [
    "parasirea-locului-accidentului",
    "Părăsirea locului accidentului"
  ],
  [
    "refuz-prelevare-probe-biologice",
    "Refuz prelevare probe biologice"
  ],
  [
    "conducere-fara-permis",
    "Conducere fără permis"
  ],
  [
    "accident-rutier-cu-victime",
    "Accident rutier cu victime"
  ],
  [
    "infractiuni-rutiere-cu-victime",
    "Infracțiuni rutiere"
  ],
  [
    "loviri-vatamare-corporala",
    "Loviri / Vătămare corporală"
  ],
  [
    "violenta-domestica",
    "Violență domestică"
  ],
  [
    "lipsire-de-libertate-amenintare",
    "Lipsire de libertate / Amenințare"
  ],
  [
    "santaj-hartuire",
    "Șantaj / Hărțuire"
  ],
  [
    "viol-agresiune-sexuala",
    "Viol / Agresiune sexuală"
  ],
  [
    "omor-ucidere-din-culpa",
    "Omor / Ucidere din culpă"
  ],
  [
    "infractiuni-contra-persoanei",
    "Infracțiuni contra persoanei"
  ],
  [
    "despagubiri-malpraxis-medical",
    "Despăgubiri malpraxis medical"
  ],
  [
    "raspundere-penala-medic",
    "Răspundere penală medic"
  ],
  [
    "comisia-de-malpraxis",
    "Comisia de malpraxis"
  ],
  [
    "vatamare-corporala-din-culpa-medicala",
    "Vătămare corporală din culpă medicală"
  ],
  [
    "ucidere-din-culpa-medicala",
    "Ucidere din culpă medicală"
  ],
  [
    "plangere-colegiul-medicilor",
    "Plângere Colegiul Medicilor"
  ],
  [
    "malpraxis-stomatologic",
    "Malpraxis stomatologic"
  ],
  [
    "neglijenta-profesionala-si-malpraxis",
    "Malpraxis medical"
  ],
  [
    "raspundere-penala-incidente-locul-de-munca",
    "Accidente de muncă și răspundere penală SSM"
  ],
  [
    "despagubiri-accident-rutier",
    "Despăgubiri accident rutier"
  ],
  [
    "despagubiri-vatamare-corporala",
    "Despăgubiri vătămare corporală"
  ],
  [
    "reprezentarea-victimelor-in-procese-penale",
    "Victime și despăgubiri"
  ]
];
const pages: Record<string,PageData> = {
  "servicii": {
    "title": "Servicii avocat penal București - av. Bogdan Lamatic",
    "description": "Servicii de avocat penal în București: urmărire penală, măsuri preventive, criminalitate economică, corupție, spălare de bani, crypto, droguri, infracțiuni rutiere, malpraxis, accidente de muncă și reprezentarea victimelor.",
    "trail": []
  },
  "urmarire-penala": {
    "title": "Avocat Urmărire Penală București - Apărare din Prima Oră | Bogdan Lamatic",
    "description": "Avocat urmărire penală București - apărare din prima oră: audieri, reținere, arestare preventivă, percheziții. 19+ ani experiență. Sună acum!",
    "trail": [
      [
        "Urmărire penală",
        "urmarire-penala"
      ]
    ]
  },
  "masuri-preventive": {
    "title": "Avocat Măsuri Preventive București - Intervenție Imediată | Bogdan Lamatic",
    "description": "Avocat măsuri preventive București - reținere, control judiciar, arest la domiciliu, arestare preventivă. 19+ ani experiență. Sună acum!",
    "trail": [
      [
        "Măsuri preventive",
        "masuri-preventive"
      ]
    ]
  },
  "infractiuni-contra-persoanei": {
    "title": "Avocat Infracțiuni Contra Persoanei București - Îți Apăr Libertatea și Reputația | Bogdan Lamatic",
    "description": "Avocat infracțiuni contra persoanei București - violență, amenințare, vătămare corporală, infracțiuni sexuale. Experiență 19+ ani. Sună acum!",
    "trail": [
      [
        "Infracțiuni contra persoanei",
        "infractiuni-contra-persoanei"
      ]
    ]
  },
  "criminalitate-economica": {
    "title": "Avocat Infracțiuni Economice București | Specializat în \"White-Collar Crime\" | Bogdan Lamatic",
    "description": "Asistență și reprezentare în cauze de criminalitate economică.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ]
    ]
  },
  "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice": {
    "title": "Avocat Infracțiuni de corupție și fapte legate de exercitarea funcției publice - Bogdan Lamatic | București",
    "description": "Apărare în corupție și fapte de serviciu: mită, trafic de influență, abuz în serviciu, DNA. Avocat Bogdan Lamatic, București. Consultanță rapidă.",
    "trail": [
      [
        "Infracțiuni de corupție și fapte legate de exercitarea funcției publice",
        "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice"
      ]
    ]
  },
  "investigatii-privind-activele-cripto": {
    "title": "Avocat Crypto București Bogdan Lamatic | Investigații privind criptomonede și blockchain | NFT | Smart Contracts",
    "description": "Avocat Bogdan Lamatic - investigații criptoactive și blockchain: fraudă, cybercrime, AML, MiCA/TFR, fiscalitate. Asistență pentru persoane fizice și companii.",
    "trail": [
      [
        "Investigații privind activele cripto",
        "investigatii-privind-activele-cripto"
      ]
    ]
  },
  "cauze-penale-privind-droguri": {
    "title": "Avocat Trafic Droguri București - Bogdan Lamatic",
    "description": "Apărare profesionistă în dosare DIICOT de trafic de droguri. Avocat Bogdan Lamatic, București - 19 ani experiență în drept penal.",
    "trail": [
      [
        "Cauze penale privind droguri",
        "cauze-penale-privind-droguri"
      ]
    ]
  },
  "detinere-droguri-consum-propriu": {
    "title": "Avocat deținere droguri consum propriu București | Bogdan Lamatic",
    "description": "Ai fost găsit cu droguri pentru consum propriu sau ai fost chemat într-un dosar penal? Analizez rapid încadrarea, probele și riscul de trafic.",
    "trail": [
      [
        "Cauze penale privind droguri",
        "cauze-penale-privind-droguri"
      ],
      [
        "Deținere droguri pentru consum propriu",
        "detinere-droguri-consum-propriu"
      ]
    ]
  },
  "grup-infractional-organizat": {
    "title": "Avocat grup infracțional organizat București | DIICOT",
    "description": "Ești cercetat pentru constituire, aderare sau sprijinirea unui grup infracțional organizat? Analiză a rolului, probelor și acuzațiilor DIICOT.",
    "trail": [
      [
        "Cauze penale privind droguri",
        "cauze-penale-privind-droguri"
      ],
      [
        "Grup infracțional organizat",
        "grup-infractional-organizat"
      ]
    ]
  },
  "trafic-international-de-droguri": {
    "title": "Avocat trafic internațional de droguri | București",
    "description": "Acuzat de import, export sau introducere de droguri în țară? Apărare în dosare de trafic internațional, controale la frontieră și investigații DIICOT.",
    "trail": [
      [
        "Cauze penale privind droguri",
        "cauze-penale-privind-droguri"
      ],
      [
        "Trafic internațional de droguri",
        "trafic-international-de-droguri"
      ]
    ]
  },
  "spalare-de-bani-si-ascundere-de-bunuri": {
    "title": "Infracțiune spălare de bani | Ascundere de bunuri - avocat Bogdan Lamatic, București",
    "description": "Apărare în dosare de spălare de bani și ascundere de bunuri.",
    "trail": [
      [
        "Spălare de bani și ascundere de bunuri",
        "spalare-de-bani-si-ascundere-de-bunuri"
      ]
    ]
  },
  "sechestru-asigurator": {
    "title": "Avocat sechestru asigurător București | Bogdan Lamatic",
    "description": "Ți s-au blocat conturile sau imobilele într-un dosar penal? Contestarea sechestrului asigurător, ridicarea și restrângerea măsurii. 19+ ani experiență.",
    "trail": [
      [
        "Spălare de bani, sechestru și confiscare",
        "spalare-de-bani-si-ascundere-de-bunuri"
      ],
      [
        "Sechestru asigurător",
        "sechestru-asigurator"
      ]
    ]
  },
  "confiscare": {
    "title": "Avocat confiscare extinsă București | Bogdan Lamatic",
    "description": "Riști confiscarea bunurilor într-un dosar penal? Apărare împotriva confiscării speciale și a confiscării extinse, proba originii licite a bunurilor.",
    "trail": [
      [
        "Spălare de bani, sechestru și confiscare",
        "spalare-de-bani-si-ascundere-de-bunuri"
      ],
      [
        "Confiscare",
        "confiscare"
      ]
    ]
  },
  "neglijenta-profesionala-si-malpraxis": {
    "title": "Avocat Malpraxis Medical București - Bogdan Lamatic",
    "description": "Avocat malpraxis medical în București. Evaluare rapidă, strategie integrată civil & penal. Suna acum!",
    "trail": [
      [
        "Neglijență profesională și malpraxis",
        "neglijenta-profesionala-si-malpraxis"
      ]
    ]
  },
  "despagubiri-malpraxis-medical": {
    "title": "Avocat Despăgubiri Malpraxis Medical București | Lamatic",
    "description": "Ai fost prejudiciat printr-un act medical? Analizez dosarul, probele medicale și despăgubirile ce pot fi solicitate medicului, clinicii sau asigurătorului.",
    "trail": [
      [
        "Malpraxis medical",
        "neglijenta-profesionala-si-malpraxis"
      ],
      [
        "Despăgubiri malpraxis medical",
        "despagubiri-malpraxis-medical"
      ]
    ]
  },
  "raspundere-penala-medic": {
    "title": "Avocat Răspundere Penală Medic București | Bogdan Lamatic",
    "description": "Ești medic cercetat penal pentru un act medical? Analizez documentația, standardul profesional, expertizele și legătura dintre conduită și prejudiciu.",
    "trail": [
      [
        "Malpraxis medical",
        "neglijenta-profesionala-si-malpraxis"
      ],
      [
        "Răspundere penală medic",
        "raspundere-penala-medic"
      ]
    ]
  },
  "comisia-de-malpraxis": {
    "title": "Comisia de Malpraxis - Avocat București | Bogdan Lamatic",
    "description": "Asistență pentru sesizarea Comisiei de malpraxis, pregătirea dosarului, analiza expertizei și contestarea deciziei.",
    "trail": [
      [
        "Malpraxis medical",
        "neglijenta-profesionala-si-malpraxis"
      ],
      [
        "Comisia de malpraxis",
        "comisia-de-malpraxis"
      ]
    ]
  },
  "vatamare-corporala-din-culpa-medicala": {
    "title": "Vătămare din Culpă Medicală | Avocat Penal București",
    "description": "Dosar penal pentru vătămare corporală produsă printr-un act medical? Analiza culpei profesionale, expertizei și legăturii de cauzalitate.",
    "trail": [
      [
        "Malpraxis medical",
        "neglijenta-profesionala-si-malpraxis"
      ],
      [
        "Vătămare corporală din culpă medicală",
        "vatamare-corporala-din-culpa-medicala"
      ]
    ]
  },
  "ucidere-din-culpa-medicala": {
    "title": "Ucidere din Culpă Medicală | Avocat Penal București",
    "description": "Apărare și reprezentare în dosare de ucidere din culpă privind acte medicale. Analiza conduitei profesionale, cauzei decesului și expertizelor.",
    "trail": [
      [
        "Malpraxis medical",
        "neglijenta-profesionala-si-malpraxis"
      ],
      [
        "Ucidere din culpă medicală",
        "ucidere-din-culpa-medicala"
      ]
    ]
  },
  "plangere-colegiul-medicilor": {
    "title": "Plângere la Colegiul Medicilor | Avocat București",
    "description": "Asistență pentru redactarea unei plângeri la Colegiul Medicilor și reprezentare în procedura disciplinară privind conduita profesională a medicului.",
    "trail": [
      [
        "Malpraxis medical",
        "neglijenta-profesionala-si-malpraxis"
      ],
      [
        "Plângere Colegiul Medicilor",
        "plangere-colegiul-medicilor"
      ]
    ]
  },
  "malpraxis-stomatologic": {
    "title": "Avocat Malpraxis Stomatologic București | Bogdan Lamatic",
    "description": "Probleme după implanturi, extracții sau alte tratamente stomatologice? Analizez documentația, prejudiciul și opțiunile juridice în caz de malpraxis.",
    "trail": [
      [
        "Malpraxis medical",
        "neglijenta-profesionala-si-malpraxis"
      ],
      [
        "Malpraxis stomatologic",
        "malpraxis-stomatologic"
      ]
    ]
  },
  "infractiuni-rutiere-cu-victime": {
    "title": "Avocat infracțiuni rutiere București - Bogdan Lamatic",
    "description": "Avocat penal Bogdan Lamatic, București. Apărare în infracțiuni rutiere - alcool/droguri, fără permis, părăsire loc accident cu/fără victime. +40 745 506 443",
    "trail": [
      [
        "Infracțiuni rutiere cu / fără victime",
        "infractiuni-rutiere-cu-victime"
      ]
    ]
  },
  "raspundere-penala-incidente-locul-de-munca": {
    "title": "Avocat accidente de muncă București și răspundere penală SSM | av. Bogdan Lamatic",
    "description": "Asistență specializată în cauze penale privind accidentele de muncă și răspunderea penală pentru nerespectarea normelor de securitate.",
    "trail": [
      [
        "Răspundere penală pentru incidente la locul de muncă",
        "raspundere-penala-incidente-locul-de-munca"
      ]
    ]
  },
  "reprezentarea-victimelor-in-procese-penale": {
    "title": "Avocat victime infracțiuni București - Bogdan Lamatic",
    "description": "Reprezentare victime în procese penale. Despăgubiri pentru accidente rutiere și vătămări corporale. Evaluare rapidă și strategie completă!",
    "trail": [
      [
        "Reprezentarea victimelor în procese penale",
        "reprezentarea-victimelor-in-procese-penale"
      ]
    ]
  },
  "despagubiri-accident-rutier": {
    "title": "Avocat despăgubiri accident rutier București | Bogdan Lamatic",
    "description": "Ai fost rănit într-un accident rutier sau ai pierdut un membru al familiei? Te reprezint ca parte civilă pentru daune materiale și morale, inclusiv față de asigurătorul RCA.",
    "trail": [
      [
        "Reprezentarea victimelor",
        "reprezentarea-victimelor-in-procese-penale"
      ],
      [
        "Despăgubiri accident rutier",
        "despagubiri-accident-rutier"
      ]
    ]
  },
  "despagubiri-vatamare-corporala": {
    "title": "Avocat despăgubiri vătămare corporală | Bogdan Lamatic",
    "description": "Ai fost agresat sau ai suferit o vătămare corporală? Te reprezint ca parte civilă pentru daune materiale și morale, cu probe medicale și evaluare corectă a prejudiciului.",
    "trail": [
      [
        "Reprezentarea victimelor",
        "reprezentarea-victimelor-in-procese-penale"
      ],
      [
        "Despăgubiri vătămare corporală",
        "despagubiri-vatamare-corporala"
      ]
    ]
  },
  "loviri-vatamare-corporala": {
    "title": "Avocat Loviri și Vătămare Corporală București | Lamatic",
    "description": "Ești acuzat de lovire sau vătămare corporală? Apărare penală, analiză certificat medico-legal, probe și împrejurările conflictului.",
    "trail": [
      [
        "Infracțiuni contra persoanei",
        "infractiuni-contra-persoanei"
      ],
      [
        "Loviri și vătămare corporală",
        "loviri-vatamare-corporala"
      ]
    ]
  },
  "violenta-domestica": {
    "title": "Avocat Violență Domestică București | Bogdan Lamatic",
    "description": "Acuzat de violență domestică? Apărare penală în dosare de violență în familie, inclusiv când există ordin de protecție sau acuzații contradictorii.",
    "trail": [
      [
        "Infracțiuni contra persoanei",
        "infractiuni-contra-persoanei"
      ],
      [
        "Violență domestică",
        "violenta-domestica"
      ]
    ]
  },
  "lipsire-de-libertate-amenintare": {
    "title": "Avocat Lipsire de Libertate și Amenințare | București",
    "description": "Apărare în dosare de lipsire de libertate și amenințare. Analiza mesajelor, declarațiilor, contextului și probelor înainte de audiere.",
    "trail": [
      [
        "Infracțiuni contra persoanei",
        "infractiuni-contra-persoanei"
      ],
      [
        "Lipsire de libertate și amenințare",
        "lipsire-de-libertate-amenintare"
      ]
    ]
  },
  "santaj-hartuire": {
    "title": "Avocat Șantaj și Hărțuire București | Bogdan Lamatic",
    "description": "Acuzat de șantaj sau hărțuire? Analizez mesajele, înregistrările, presupusa constrângere, folosul urmărit și contextul complet al comunicărilor.",
    "trail": [
      [
        "Infracțiuni contra persoanei",
        "infractiuni-contra-persoanei"
      ],
      [
        "Șantaj și hărțuire",
        "santaj-hartuire"
      ]
    ]
  },
  "viol-agresiune-sexuala": {
    "title": "Avocat Viol și Agresiune Sexuală București | Lamatic",
    "description": "Apărare penală confidențială în acuzații de viol și agresiune sexuală. Analiza probelor, mesajelor, cronologiei și declarațiilor din dosar.",
    "trail": [
      [
        "Infracțiuni contra persoanei",
        "infractiuni-contra-persoanei"
      ],
      [
        "Viol și agresiune sexuală",
        "viol-agresiune-sexuala"
      ]
    ]
  },
  "omor-ucidere-din-culpa": {
    "title": "Avocat Omor și Ucidere din Culpă București | Lamatic",
    "description": "Apărare penală în dosare de omor, omor calificat și ucidere din culpă. Analiza intenției, cauzalității, expertizelor și probelor medico-legale.",
    "trail": [
      [
        "Infracțiuni contra persoanei",
        "infractiuni-contra-persoanei"
      ],
      [
        "Omor și ucidere din culpă",
        "omor-ucidere-din-culpa"
      ]
    ]
  },
  "audiere-politie-parchet": {
    "title": "Avocat Audiere Poliție București | Bogdan Lamatic",
    "description": "Avocat pentru audiere la Poliție sau Parchet în București. Asistență pentru suspect sau inculpat și pregătirea audierii. 19+ ani experiență.",
    "trail": [
      [
        "Urmărire penală",
        "urmarire-penala"
      ],
      [
        "Audiere Poliție/Parchet",
        "audiere-politie-parchet"
      ]
    ]
  },
  "perchezitie-domiciliara": {
    "title": "Avocat Percheziție Domiciliară București | Bogdan Lamatic",
    "description": "Avocat percheziție domiciliară București. Verific mandatul, te asist în timpul percheziției și protejez drepturile tale. Sună cât mai repede.",
    "trail": [
      [
        "Urmărire penală",
        "urmarire-penala"
      ],
      [
        "Percheziție domiciliară",
        "perchezitie-domiciliara"
      ]
    ]
  },
  "perchezitie-informatica": {
    "title": "Avocat Percheziție Informatică București | Bogdan Lamatic",
    "description": "Avocat percheziție informatică București pentru telefon, laptop și date ridicate într-un dosar penal. Verific mandatul și procedura. Sună acum.",
    "trail": [
      [
        "Urmărire penală",
        "urmarire-penala"
      ],
      [
        "Percheziție informatică",
        "perchezitie-informatica"
      ]
    ]
  },
  "avocat-diicot": {
    "title": "Avocat DIICOT București | Bogdan Lamatic",
    "description": "Avocat DIICOT București pentru audieri, percheziții și apărare în dosare de criminalitate organizată. Bogdan Lamatic - 19+ ani experiență penală.",
    "trail": [
      [
        "Urmărire penală",
        "urmarire-penala"
      ],
      [
        "Avocat DIICOT",
        "avocat-diicot"
      ]
    ]
  },
  "avocat-dna": {
    "title": "Avocat DNA București | Bogdan Lamatic",
    "description": "Avocat DNA București pentru audieri, percheziții și apărare în dosare de corupție. Bogdan Lamatic - 19+ ani experiență în drept penal.",
    "trail": [
      [
        "Urmărire penală",
        "urmarire-penala"
      ],
      [
        "Avocat DNA",
        "avocat-dna"
      ]
    ]
  },
  "evaziune-fiscala": {
    "title": "Avocat Evaziune Fiscală București | Bogdan Lamatic",
    "description": "Avocat evaziune fiscală București. Apărare în dosare penale de evaziune fiscală, control ANAF, sechestru și prejudiciu. 19+ ani experiență. Sună acum.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ],
      [
        "Evaziune fiscală",
        "evaziune-fiscala"
      ]
    ]
  },
  "inselaciune-frauda": {
    "title": "Avocat Înșelăciune și Fraudă București | Bogdan Lamatic",
    "description": "Avocat înșelăciune București. Apărare și reprezentare în dosare de înșelăciune, fraudă financiară și contracte neexecutate. Sună acum pentru o evaluare.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ],
      [
        "Înșelăciune și fraudă",
        "inselaciune-frauda"
      ]
    ]
  },
  "delapidare": {
    "title": "Avocat Delapidare București | Bogdan Lamatic",
    "description": "Avocat delapidare București. Apărare în dosare penale de delapidare, lipsuri în gestiune și însușire de bunuri. 19+ ani experiență. Sună acum.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ],
      [
        "Delapidare",
        "delapidare"
      ]
    ]
  },
  "fals-si-uz-de-fals": {
    "title": "Avocat Fals și Uz de Fals București | Bogdan Lamatic",
    "description": "Avocat fals și uz de fals București. Apărare în dosare penale privind falsul în înscrisuri și folosirea documentelor false. Sună acum pentru o evaluare.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ],
      [
        "Fals și uz de fals",
        "fals-si-uz-de-fals"
      ]
    ]
  },
  "bancruta-frauduloasa": {
    "title": "Avocat Bancrută Frauduloasă București | Bogdan Lamatic",
    "description": "Avocat bancrută frauduloasă București. Apărare în dosare penale privind insolvența, transferurile de active și evidențele contabile. Sună acum.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ],
      [
        "Bancrută frauduloasă",
        "bancruta-frauduloasa"
      ]
    ]
  },
  "frauda-informatica": {
    "title": "Avocat Fraudă Informatică București | Bogdan Lamatic",
    "description": "Avocat fraudă informatică București. Apărare în dosare cu probe digitale, dispozitive ridicate, conturi online și tranzacții cripto. Sună acum.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ],
      [
        "Fraudă informatică",
        "frauda-informatica"
      ]
    ]
  },
  "dare-luare-de-mita": {
    "title": "Avocat Dare și Luare de Mită București | Bogdan Lamatic",
    "description": "Avocat dare de mită și luare de mită în București. Apărare în dosare de corupție, flagrant, audieri și măsuri preventive. 19+ ani experiență.",
    "trail": [
      [
        "Infracțiuni de corupție",
        "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice"
      ],
      [
        "Dare și luare de mită",
        "dare-luare-de-mita"
      ]
    ]
  },
  "trafic-de-influenta": {
    "title": "Avocat Trafic de Influență București | Bogdan Lamatic",
    "description": "Avocat trafic de influență și cumpărare de influență în București. Apărare în dosare de corupție, interceptări și denunțuri. 19+ ani experiență.",
    "trail": [
      [
        "Infracțiuni de corupție",
        "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice"
      ],
      [
        "Trafic de influență",
        "trafic-de-influenta"
      ]
    ]
  },
  "abuz-in-serviciu": {
    "title": "Avocat Abuz în Serviciu București | Bogdan Lamatic",
    "description": "Avocat abuz în serviciu în București. Apărare pentru funcționari publici și administratori, prejudiciu, expertize și măsuri asigurătorii.",
    "trail": [
      [
        "Infracțiuni de corupție",
        "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice"
      ],
      [
        "Abuz în serviciu",
        "abuz-in-serviciu"
      ]
    ]
  },
  "neglijenta-in-serviciu": {
    "title": "Avocat Neglijență în Serviciu București | Bogdan Lamatic",
    "description": "Avocat neglijență în serviciu în București. Apărare pentru funcționari acuzați de încălcarea din culpă a atribuțiilor. 19+ ani experiență.",
    "trail": [
      [
        "Infracțiuni de corupție",
        "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice"
      ],
      [
        "Neglijență în serviciu",
        "neglijenta-in-serviciu"
      ]
    ]
  },
  "conflict-de-interese": {
    "title": "Avocat Conflict de Interese București | Bogdan Lamatic",
    "description": "Avocat conflict de interese în București. Apărare în dosare privind folosirea funcției pentru favorizarea unor persoane. 19+ ani experiență.",
    "trail": [
      [
        "Infracțiuni de corupție",
        "infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice"
      ],
      [
        "Conflict de interese",
        "conflict-de-interese"
      ]
    ]
  },
  "fonduri-europene": {
    "title": "Avocat Fraudă Fonduri Europene București | Bogdan Lamatic",
    "description": "Avocat fraudă fonduri europene București. Apărare în dosare DLAF și DNA privind proiecte finanțate din fonduri UE, nereguli și prejudiciu. Sună acum.",
    "trail": [
      [
        "Criminalitate economică",
        "criminalitate-economica"
      ],
      [
        "Fonduri europene",
        "fonduri-europene"
      ]
    ]
  },
  "alcool-la-volan": {
    "title": "Avocat alcool la volan București | Bogdan Lamatic",
    "description": "Dosar penal pentru alcool la volan? Analizez etilotestul, recoltarea probelor biologice și încadrarea juridică pe art. 336 Cod penal. 19+ ani experiență.",
    "trail": [
      [
        "Infracțiuni rutiere",
        "infractiuni-rutiere-cu-victime"
      ],
      [
        "Alcool la volan",
        "alcool-la-volan"
      ]
    ]
  },
  "droguri-la-volan": {
    "title": "Avocat droguri la volan București | Bogdan Lamatic",
    "description": "Ai fost testat pozitiv cu drug test în trafic? Analizez proba toxicologică, starea de influență și încadrarea pe art. 336 alin. (2) Cod penal.",
    "trail": [
      [
        "Infracțiuni rutiere",
        "infractiuni-rutiere-cu-victime"
      ],
      [
        "Droguri la volan",
        "droguri-la-volan"
      ]
    ]
  },
  "parasirea-locului-accidentului": {
    "title": "Avocat părăsirea locului accidentului | Bogdan Lamatic",
    "description": "Dosar de părăsire a locului accidentului? Analizez dacă fapta intră în art. 338 Cod penal, excepțiile legale și lipsa intenției. 19+ ani experiență.",
    "trail": [
      [
        "Infracțiuni rutiere",
        "infractiuni-rutiere-cu-victime"
      ],
      [
        "Părăsirea locului accidentului",
        "parasirea-locului-accidentului"
      ]
    ]
  },
  "refuz-prelevare-probe-biologice": {
    "title": "Avocat refuz prelevare probe biologice | Bogdan Lamatic",
    "description": "Ești cercetat pentru refuz probe biologice, art. 337 Cod penal? Verific legalitatea solicitării, informarea corectă și imposibilitatea medicală de recoltare.",
    "trail": [
      [
        "Infracțiuni rutiere",
        "infractiuni-rutiere-cu-victime"
      ],
      [
        "Refuz prelevare probe",
        "refuz-prelevare-probe-biologice"
      ]
    ]
  },
  "conducere-fara-permis": {
    "title": "Avocat conducere fără permis București | Bogdan Lamatic",
    "description": "Dosar penal pentru conducere fără permis, art. 335 Cod penal? Analizez situația permisului, categoria vehiculului și soluțiile posibile în dosar.",
    "trail": [
      [
        "Infracțiuni rutiere",
        "infractiuni-rutiere-cu-victime"
      ],
      [
        "Conducere fără permis",
        "conducere-fara-permis"
      ]
    ]
  },
  "accident-rutier-cu-victime": {
    "title": "Avocat accidente rutiere București | Bogdan Lamatic",
    "description": "Ești șofer cercetat penal după un accident cu victime? Apărare pentru vătămare corporală / ucidere din culpă, expertiză și pretenții civile. +40 745 506 443",
    "trail": [
      [
        "Infracțiuni rutiere",
        "infractiuni-rutiere-cu-victime"
      ],
      [
        "Accident rutier cu victime",
        "accident-rutier-cu-victime"
      ]
    ]
  },
  "retinere-24-ore": {
    "title": "Avocat Reținere 24 Ore București | Bogdan Lamatic",
    "description": "Avocat pentru reținere 24 de ore în București. Asistență imediată la audieri și pregătirea apărării pentru măsura care urmează. 19+ ani experiență.",
    "trail": [
      [
        "Măsuri preventive",
        "masuri-preventive"
      ],
      [
        "Reținere 24 ore",
        "retinere-24-ore"
      ]
    ]
  },
  "arest-preventiv": {
    "title": "Avocat Arest Preventiv București | Bogdan Lamatic",
    "description": "Avocat arest preventiv București - apărare la propunerea de arestare, contestație, prelungire și înlocuirea măsurii. 19+ ani experiență.",
    "trail": [
      [
        "Măsuri preventive",
        "masuri-preventive"
      ],
      [
        "Arest preventiv",
        "arest-preventiv"
      ]
    ]
  },
  "control-judiciar": {
    "title": "Avocat Control Judiciar București | Bogdan Lamatic",
    "description": "Avocat control judiciar București - obligații, plângere, modificarea restricțiilor, revocare și înlocuirea măsurii. Inclusiv control judiciar pe cauțiune.",
    "trail": [
      [
        "Măsuri preventive",
        "masuri-preventive"
      ],
      [
        "Control judiciar",
        "control-judiciar"
      ]
    ]
  },
  "arest-la-domiciliu": {
    "title": "Avocat Arest la Domiciliu București | Bogdan Lamatic",
    "description": "Avocat arest la domiciliu București - contestație, cereri de părăsire a imobilului, revocare, înlocuire cu control judiciar. 19+ ani experiență.",
    "trail": [
      [
        "Măsuri preventive",
        "masuri-preventive"
      ],
      [
        "Arest la domiciliu",
        "arest-la-domiciliu"
      ]
    ]
  },
  "drept-penal-international": {
    "title": "Avocat drept penal internațional | Bogdan Lamatic",
    "description": "Ai un dosar penal în care sunt implicate două state? Verific procedura, actele și termenele pentru extrădare, mandat european de arestare sau transfer.",
    "trail": [
      [
        "Drept penal internațional",
        "drept-penal-international"
      ]
    ]
  },
  "extradare": {
    "title": "Avocat extrădare București | Bogdan Lamatic",
    "description": "Un stat cere extrădarea ta din România? Află ce verifică instanța, cum te poți opune și ce efecte are consimțământul la extrădare.",
    "trail": [
      [
        "Drept penal internațional",
        "drept-penal-international"
      ],
      [
        "Extrădare",
        "extradare"
      ]
    ]
  },
  "mandat-european-arestare": {
    "title": "Avocat mandat european de arestare | Bogdan Lamatic",
    "description": "Ai fost reținut în baza unui mandat european de arestare? Verific motivele de refuz, efectele consimțământului la predare și termenele de contestație.",
    "trail": [
      [
        "Drept penal internațional",
        "drept-penal-international"
      ],
      [
        "Mandat european de arestare",
        "mandat-european-arestare"
      ]
    ]
  },
  "interpol": {
    "title": "Avocat INTERPOL România | Notificări roșii și cereri CCF",
    "description": "Ai aflat despre o notificare roșie INTERPOL? Află cum poți cere accesul la datele tale, corectarea sau ștergerea lor și ce se întâmplă cu mandatul național.",
    "trail": [
      [
        "Drept penal internațional",
        "drept-penal-international"
      ],
      [
        "Notificări roșii INTERPOL",
        "interpol"
      ]
    ]
  },
  "recunoastere-hotarari-penale-straine": {
    "title": "Recunoașterea hotărârilor penale străine | Bogdan Lamatic",
    "description": "Ai o condamnare în străinătate? Verific dacă hotărârea poate produce efecte în România și ce acte sunt necesare pentru perioadele executate în alt stat.",
    "trail": [
      [
        "Drept penal internațional",
        "drept-penal-international"
      ],
      [
        "Recunoașterea hotărârilor penale străine",
        "recunoastere-hotarari-penale-straine"
      ]
    ]
  },
  "transfer-persoane-condamnate": {
    "title": "Transferul persoanelor condamnate în România | Bogdan Lamatic",
    "description": "O persoană apropiată execută o pedeapsă în străinătate? Află ce acte sunt utile pentru transferul în România și cum se verifică restul de pedeapsă.",
    "trail": [
      [
        "Drept penal internațional",
        "drept-penal-international"
      ],
      [
        "Transferul persoanelor condamnate",
        "transfer-persoane-condamnate"
      ]
    ]
  },
  "avocat-cetateni-straini": {
    "title": "Avocat penal pentru cetățeni străini în România | Bogdan Lamatic",
    "description": "Ai fost citat sau reținut în România și nu înțelegi limba română? Află cum soliciți un interpret, ce acte se traduc și cum poți contacta consulatul.",
    "trail": [
      [
        "Drept penal internațional",
        "drept-penal-international"
      ],
      [
        "Asistență penală pentru cetățeni străini",
        "avocat-cetateni-straini"
      ]
    ]
  }
};
// "Apărare în instanță și căi de atac": names, titles and trails come from the approved document.
// The same holds for "Executarea pedepselor și reabilitare", "Infracțiuni contra patrimoniului" and "Consultanță și asistență juridică penală".
for (const [pillar, item] of [aparareInstanta, executarePedepse, patrimoniu, consultanta].flatMap(({ pages: list }) => list.map((page) => [list[0], page] as const))) {
  rows.push([item.slug, item.breadcrumb]);
  pages[item.slug] = {
    title: item.title,
    description: item.description,
    trail: item === pillar
      ? [[pillar.breadcrumb, pillar.slug]]
      : [[pillar.breadcrumb, pillar.slug], [item.breadcrumb, item.slug]],
  };
}
const names = new Map<string,string>(rows);
/** ItemList order = the order of the service links on /servicii (same data as the page cards). */
const listed = roServiceIndexPaths.map((path) => path.slice("/servicii/".length));


export function serviceGraph(pathname: string, meta: Partial<PageData> = {}) {
  const path = pathname.split(/[?#]/)[0].replace(/\/$/, "");
  const isIndex = path === "/servicii";
  const slug = path.slice("/servicii/".length);
  if (!isIndex && (!path.startsWith("/servicii/") || !names.has(slug))) return null;
  const url = root + path.slice(1);
  const source = pages[isIndex ? "servicii" : slug];
  const title = meta.title?.trim() || source.title;
  const description = meta.description?.trim() || source.description;
  const trail = isIndex ? [] : meta.trail ?? source.trail;
  const links: [string,string][] = [["Acasă",root],["Servicii",index],
    ...trail.map(([label,key]):[string,string] => [label,index+"/"+key])];
  const breadcrumb = {
    "@type":"BreadcrumbList", "@id":url+"#breadcrumb",
    itemListElement:links.map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))
  };
  const makeService = (key:string) => ({
    "@type":"Service", "@id":index+"/"+key+"#service", name:names.get(key)!,
    url:index+"/"+key, provider:ref(firm["@id"])
  });
  const primary = isIndex ? {
    "@type":"ItemList", "@id":index+"#lista-servicii",
    name:"Servicii de drept penal", numberOfItems:listed.length,
    itemListElement:listed.map((key,i)=>({"@type":"ListItem",position:i+1,item:makeService(key)}))
  } : {
    ...makeService(slug), description, serviceType:names.get(slug)!,
    mainEntityOfPage:ref(url+"#webpage")
  };
  const page = {
    "@type":isIndex?"CollectionPage":"WebPage", "@id":url+"#webpage",
    url, name:title, description, inLanguage:"ro-RO", isPartOf:ref(site["@id"]),
    publisher:ref(firm["@id"]), mainEntity:ref(primary["@id"]),
    breadcrumb:ref(breadcrumb["@id"])
  };
  return {"@context":"https://schema.org","@graph":[page,primary,breadcrumb,site,firm,person]};
}

/** Returnează doar conținutul sigur pentru script, fără taguri HTML. */
export function serviceJsonLd(pathname:string, meta:Partial<PageData> = {}):string|null {
  const graph=serviceGraph(pathname,meta);
  return graph ? JSON.stringify(graph).replace(/</g,"\\u003c") : null;
}

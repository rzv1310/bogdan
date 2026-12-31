// EN pages only. Keep the same firm, lawyer and website IDs as on the Romanian pages.
// Supplied module; the firm and website names come from the shared identity constant.
import { schemaBusinessIdentity } from "@/lib/schemas/businessIdentity";
import criminalTrialsAppeals from "@/lib/schemas/criminal-trials-appeals.json";
import consultations from "@/lib/schemas/consultations-index.json";
import propertyCrimes from "@/lib/schemas/property-crimes-index.json";
import sentenceEnforcement from "@/lib/schemas/sentence-enforcement-index.json";

export type EnglishLink = readonly [path: string, label: string];
/** Page-owned lists, in visible order; the module's own lists are the fallback. */
export type EnglishLists = { sitemap?: readonly EnglishLink[]; services?: readonly string[] };
type Link = [path: string, label: string];
type Route = { title: string; description: string; trail: [string,string][]; service?: string };
type Entity = Record<string, unknown>;
const website = {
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
const office = {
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
const lawyer = {
  "@type": "Person",
  "@id": "https://avocatpenalbucuresti.ro/despre-mine#person",
  "name": "Bogdan Lamatic",
  "alternateName": "Bogdan-Constantin Lamatic",
  "jobTitle": "Attorney",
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
    "Romanian criminal law",
    "Criminal procedure",
    "White-collar crime"
  ]
};
/** A group of pages taken from an approved document: title, description and trail, the first page being the pillar. */
const documentRoutes = (group: { path: string; label: string; title: string; description: string }[]): Record<string, Route> => Object.fromEntries(
  group.map((page, index, pages) => [
    page.path,
    {
      title: page.title,
      description: page.description,
      trail: [
        ["Home", "/en"],
        ["Services", "/en/services"],
        [pages[0].label, pages[0].path],
        ...(index > 0 ? [[page.label, page.path]] : []),
      ] as [string, string][],
      service: page.label,
    },
  ]),
);
const routes: Record<string, Route> = {
  ...documentRoutes(criminalTrialsAppeals.pages),
  ...documentRoutes(sentenceEnforcement.pages),
  ...documentRoutes(propertyCrimes.pages),
  ...documentRoutes(consultations.pages),
  "/en/services/international-criminal-law": {
    "title": "International Criminal Lawyer in Romania | Bogdan Lamatic",
    "description": "Facing a cross-border criminal case involving Romania? Get help with extradition, European Arrest Warrants, INTERPOL alerts and foreign sentences.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "International criminal law",
        "/en/services/international-criminal-law"
      ]
    ],
    "service": "International criminal law"
  },
  "/en/services/extradition": {
    "title": "Extradition Lawyer in Romania | Bogdan Lamatic",
    "description": "Has Romania requested your return, or are you detained in Romania? Check the grounds for opposing extradition, consent and court deadlines.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "International criminal law",
        "/en/services/international-criminal-law"
      ],
      [
        "Extradition",
        "/en/services/extradition"
      ]
    ],
    "service": "Extradition"
  },
  "/en/services/european-arrest-warrant": {
    "title": "European Arrest Warrant Lawyer in Romania | Bogdan Lamatic",
    "description": "Arrested on a European Arrest Warrant involving Romania? Check surrender, consent and the Romanian deadlines for challenging a court ruling.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "International criminal law",
        "/en/services/international-criminal-law"
      ],
      [
        "European Arrest Warrant",
        "/en/services/european-arrest-warrant"
      ]
    ],
    "service": "European Arrest Warrant"
  },
  "/en/services/interpol-red-notice": {
    "title": "INTERPOL Red Notice Lawyer in Romania | Bogdan Lamatic",
    "description": "Stopped at a border or concerned about an INTERPOL alert? Find out how to request access, correction or deletion and check the Romanian case.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "International criminal law",
        "/en/services/international-criminal-law"
      ],
      [
        "INTERPOL Red Notices",
        "/en/services/interpol-red-notice"
      ]
    ],
    "service": "INTERPOL Red Notices"
  },
  "/en/services/recognition-foreign-criminal-judgments": {
    "title": "Recognition of Foreign Criminal Judgments in Romania",
    "description": "Need time served abroad taken into account in Romania? Check the recognition procedure, proof of detention and enforcement of a foreign sentence.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "International criminal law",
        "/en/services/international-criminal-law"
      ],
      [
        "Recognition of foreign criminal judgments",
        "/en/services/recognition-foreign-criminal-judgments"
      ]
    ],
    "service": "Recognition of foreign criminal judgments"
  },
  "/en/services/prisoner-transfer-to-romania": {
    "title": "Prisoner Transfer to Romania | Bogdan Lamatic",
    "description": "Is a relative serving a prison sentence abroad? Check how to trace a transfer request, document family ties and verify the time left to serve.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "International criminal law",
        "/en/services/international-criminal-law"
      ],
      [
        "Prisoner transfer to Romania",
        "/en/services/prisoner-transfer-to-romania"
      ]
    ],
    "service": "Prisoner transfer to Romania"
  },
  "/en/services/criminal-defense-foreigners": {
    "title": "Criminal Lawyer for Foreigners in Romania | Bogdan Lamatic",
    "description": "Summoned or detained in Romania? Find out how to ask for an interpreter in Romanian and speak to an English-speaking lawyer before questioning.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "International criminal law",
        "/en/services/international-criminal-law"
      ],
      [
        "Criminal defense for foreign nationals",
        "/en/services/criminal-defense-foreigners"
      ]
    ],
    "service": "Criminal defense for foreign nationals"
  },
  "/en/services/asset-freezing-order": {
    "title": "Asset Seizure Lawyer Bucharest | Bogdan Lamatic",
    "description": "Bank accounts or real estate frozen in a criminal case? Challenging the seizure order, lifting and limiting precautionary measures. 19+ years of experience.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Money laundering, seizure and confiscation",
        "/en/services/money-laundering-and-asset-concealment"
      ],
      [
        "Asset seizure",
        "/en/services/asset-freezing-order"
      ]
    ],
    "service": "Asset seizure"
  },
  "/en/services/confiscation": {
    "title": "Extended Confiscation Lawyer Bucharest | Bogdan Lamatic",
    "description": "Do you risk confiscation of assets in a criminal case? Defence against special and extended confiscation and proof of the lawful origin of assets.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Money laundering, seizure and confiscation",
        "/en/services/money-laundering-and-asset-concealment"
      ],
      [
        "Confiscation",
        "/en/services/confiscation"
      ]
    ],
    "service": "Confiscation"
  },
  "/en/services/drunk-driving": {
    "title": "Drunk Driving Lawyer Bucharest | Bogdan Lamatic",
    "description": "Criminal case for drunk driving in Romania? I review the breath test, the blood sampling procedure and the charge under art. 336 of the Criminal Code.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Road traffic offences",
        "/en/services/road-traffic-offenses"
      ],
      [
        "Drunk driving",
        "/en/services/drunk-driving"
      ]
    ],
    "service": "Drunk driving"
  },
  "/en/services/drug-driving": {
    "title": "Drug Driving Lawyer Bucharest | Bogdan Lamatic",
    "description": "Tested positive with a roadside drug test in Romania? I review the toxicology report, the state of influence and the charge under art. 336 (2) Criminal Code.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Road traffic offences",
        "/en/services/road-traffic-offenses"
      ],
      [
        "Drug driving",
        "/en/services/drug-driving"
      ]
    ],
    "service": "Drug driving"
  },
  "/en/services/leaving-the-accident-scene": {
    "title": "Leaving the Accident Scene Lawyer | Bogdan Lamatic",
    "description": "Investigated for leaving the accident scene in Romania? I review whether art. 338 Criminal Code applies, the legal exceptions and the lack of intent.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Road traffic offences",
        "/en/services/road-traffic-offenses"
      ],
      [
        "Leaving the accident scene",
        "/en/services/leaving-the-accident-scene"
      ]
    ],
    "service": "Leaving the accident scene"
  },
  "/en/services/refusal-to-provide-biological-samples": {
    "title": "Refusal of Biological Samples Lawyer | Bogdan Lamatic",
    "description": "Charged under art. 337 Criminal Code for refusing biological samples? I review the legality of the request, the information given and medical impossibility.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Road traffic offences",
        "/en/services/road-traffic-offenses"
      ],
      [
        "Refusal of samples",
        "/en/services/refusal-to-provide-biological-samples"
      ]
    ],
    "service": "Refusal of samples"
  },
  "/en/services/driving-without-a-licence": {
    "title": "Driving Without a Licence Lawyer | Bogdan Lamatic",
    "description": "Criminal case for driving without a licence under art. 335 Criminal Code? I review the status of the licence, the vehicle category and the possible outcomes.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Road traffic offences",
        "/en/services/road-traffic-offenses"
      ],
      [
        "Driving without a licence",
        "/en/services/driving-without-a-licence"
      ]
    ],
    "service": "Driving without a licence"
  },
  "/en/services/road-accident-with-victims": {
    "title": "Car Accident Lawyer Bucharest | Bogdan Lamatic",
    "description": "Are you a driver under criminal investigation after an accident with victims? Defence on negligent injury and negligent homicide, fault, expert reports, claims.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Road traffic offences",
        "/en/services/road-traffic-offenses"
      ],
      [
        "Road accident with victims",
        "/en/services/road-accident-with-victims"
      ]
    ],
    "service": "Road accident with victims"
  },
  "/en": {
    "title": "Criminal Defense Lawyer in Bucharest, Romania | Bogdan Lamatic",
    "description": "Criminal defense lawyer in Bucharest, Romania. Strategic defense in white-collar crime, corruption, road traffic, crypto and malpractice cases.",
    "trail": []
  },
  "/en/about": {
    "title": "About me | Attorney Bogdan Lamatic",
    "description": "About attorney Bogdan Lamatic: experience, recognitions, publications and professional background.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "About Me",
        "/en/about"
      ]
    ]
  },
  "/en/blog": {
    "title": "Resources | Attorney Bogdan Lamatic",
    "description": "Legal articles and updates published by attorney Bogdan Lamatic.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Resources",
        "/en/blog"
      ]
    ]
  },
  "/en/contact": {
    "title": "Contact - Attorney Bogdan Lamatic",
    "description": "Get in touch for criminal defense and compensation evaluation.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Contact",
        "/en/contact"
      ]
    ]
  },
  "/en/terms-and-conditions": {
    "title": "Terms and Conditions - Attorney Bogdan Lamatic",
    "description": "Website terms of use and rules for the legal services offered.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Terms and Conditions",
        "/en/terms-and-conditions"
      ]
    ]
  },
  "/en/gdpr": {
    "title": "GDPR - Data Protection | Bogdan Lamatic Law Office",
    "description": "Learn how we collect, use, and protect your personal data in accordance with GDPR.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "GDPR",
        "/en/gdpr"
      ]
    ]
  },
  "/en/cookie-policy": {
    "title": "Cookie Policy | Bogdan Lamatic Law Office",
    "description": "Details about the cookies we use, their purposes, and how you can manage your preferences.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Cookie Policy",
        "/en/cookie-policy"
      ]
    ]
  },
  "/en/sitemap": {
    "title": "Sitemap | Criminal Lawyer Bucharest - All Website Pages",
    "description": "Complete sitemap of the criminal lawyer Bucharest website. Quickly find all legal services, contact details and available resources.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Sitemap",
        "/en/sitemap"
      ]
    ]
  },
  "/en/compensation-calculator": {
    "title": "Compensation Calculator | Attorney Bogdan Lamatic",
    "description": "Estimate compensation for accidents and injuries. Informative, non-official calculator by attorney Bogdan Lamatic, representing victims in criminal cases.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Resources",
        "/en/blog"
      ],
      [
        "Compensation Calculator",
        "/en/compensation-calculator"
      ]
    ]
  },
  "/en/services": {
    "title": "Criminal Law Services Bucharest - Attorney Bogdan Lamatic",
    "description": "Criminal defense services in Bucharest: financial crime, corruption, money laundering, crypto investigations, drug offenses, road traffic offenses, malpractice, workplace accidents and victim representation.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ]
    ]
  },
  "/en/services/criminal-investigation": {
    "title": "Criminal Investigation Lawyer Bucharest - Defense From the First Hour | Bogdan Lamatic",
    "description": "Criminal investigation lawyer in Bucharest - defense from the first hour: hearings, detention, pre-trial arrest, searches. 19+ years of experience. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal Investigation",
        "/en/services/criminal-investigation"
      ]
    ],
    "service": "Questioning and criminal investigation"
  },
  "/en/services/preventive-measures": {
    "title": "Preventive Measures Lawyer Bucharest - Immediate Intervention | Bogdan Lamatic",
    "description": "Preventive measures lawyer Bucharest - police custody, judicial control, house arrest, pre-trial detention. 19+ years of experience. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Preventive measures",
        "/en/services/preventive-measures"
      ]
    ],
    "service": "Detention, arrest and preventive measures"
  },
  "/en/services/offenses-against-persons": {
    "title": "Violent Crime Defense Lawyer Bucharest, Romania | Bogdan Lamatic",
    "description": "Offenses against persons lawyer Bucharest - assault, threats, bodily harm, sexual offenses. 19+ years of experience. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Offenses Against Persons",
        "/en/services/offenses-against-persons"
      ]
    ],
    "service": "Violent Crime Defense Lawyer"
  },
  "/en/services/financial-crime": {
    "title": "Economic crime lawyer | White-collar specialist | Bogdan Lamatic, Bucharest",
    "description": "Defense in fraud, embezzlement, tax evasion, AML cases.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Economic crime",
        "/en/services/financial-crime"
      ]
    ],
    "service": "Financial crime"
  },
  "/en/services/corruption-and-public-office-offenses": {
    "title": "Corruption offenses and acts related to the exercise of public office - Attorney Bogdan Lamatic | Bucharest",
    "description": "Bribery, influence peddling, abuse of office. DNA cases.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Corruption offenses and acts related to the exercise of public office",
        "/en/services/corruption-and-public-office-offenses"
      ]
    ],
    "service": "Corruption and public office offenses"
  },
  "/en/services/crypto-asset-investigations": {
    "title": "Crypto lawyer | Investigations into cryptocurrencies and blockchain | Bogdan Lamatic, Bucharest | NFT | Smart contracts",
    "description": "Blockchain, fraud, cybercrime, AML, MiCA/TFR compliance.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Investigations regarding crypto assets",
        "/en/services/crypto-asset-investigations"
      ]
    ],
    "service": "Crypto and digital assets"
  },
  "/en/services/drug-offenses": {
    "title": "Drug trafficking lawyer Bucharest - DIICOT defense | Bogdan Lamatic",
    "description": "Defense in drug trafficking/possession cases across Romania.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal cases regarding drugs",
        "/en/services/drug-offenses"
      ]
    ],
    "service": "Drug offenses and DIICOT"
  },
  "/en/services/drug-possession-personal-use": {
    "title": "Drug Possession for Personal Use Lawyer Bucharest | Bogdan Lamatic",
    "description": "Were you found with drugs for personal use or summoned in a criminal case? I quickly analyse the charge, the evidence and the trafficking risk.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Drug offenses",
        "/en/services/drug-offenses"
      ],
      [
        "Drug possession for personal use",
        "/en/services/drug-possession-personal-use"
      ]
    ],
    "service": "Drug possession for personal use"
  },
  "/en/services/organized-crime-group": {
    "title": "Organized crime group lawyer Bucharest | DIICOT",
    "description": "Investigated for setting up, joining or supporting an organized crime group? Analysis of your role, the evidence and the DIICOT charges.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Drug offenses",
        "/en/services/drug-offenses"
      ],
      [
        "Organized crime group",
        "/en/services/organized-crime-group"
      ]
    ],
    "service": "Organized crime group"
  },
  "/en/services/international-drug-trafficking": {
    "title": "International drug trafficking lawyer | Bucharest",
    "description": "Accused of importing, exporting or bringing drugs into the country? Defence in international trafficking cases, border controls and DIICOT investigations.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Drug offenses",
        "/en/services/drug-offenses"
      ],
      [
        "International drug trafficking",
        "/en/services/international-drug-trafficking"
      ]
    ],
    "service": "International drug trafficking"
  },
  "/en/services/money-laundering-and-asset-concealment": {
    "title": "Money laundering & asset concealment | Defense - Bogdan Lamatic",
    "description": "Defense in money laundering and asset concealment cases.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Money laundering and asset concealment",
        "/en/services/money-laundering-and-asset-concealment"
      ]
    ],
    "service": "Money laundering, seizure and confiscation"
  },
  "/en/services/professional-negligence-and-malpractice": {
    "title": "Medical malpractice lawyer | Bogdan Lamatic | Bucharest | Negligence in service",
    "description": "Defense and representation in medical malpractice cases.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ]
    ],
    "service": "Professional negligence and malpractice"
  },
  "/en/services/medical-malpractice-compensation": {
    "title": "Medical Malpractice Compensation Lawyer Bucharest | Lamatic",
    "description": "Have you been harmed by a medical act? I analyse the file, medical evidence and the damages that can be claimed from the doctor, clinic or insurer.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ],
      [
        "Medical malpractice compensation",
        "/en/services/medical-malpractice-compensation"
      ]
    ],
    "service": "Medical malpractice compensation"
  },
  "/en/services/doctor-criminal-liability": {
    "title": "Doctor Criminal Liability Lawyer Bucharest | Bogdan Lamatic",
    "description": "Are you a doctor under criminal investigation for a medical act? I analyse the documentation, professional standard, expert reports and the causal link between conduct and damage.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ],
      [
        "Doctor criminal liability",
        "/en/services/doctor-criminal-liability"
      ]
    ],
    "service": "Doctor criminal liability"
  },
  "/en/services/malpractice-committee": {
    "title": "Malpractice Committee - Lawyer Bucharest | Bogdan Lamatic",
    "description": "Assistance for submitting a complaint to the Malpractice Committee, preparing the file, analysing the expert report and challenging the decision.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ],
      [
        "Malpractice committee",
        "/en/services/malpractice-committee"
      ]
    ],
    "service": "Malpractice committee"
  },
  "/en/services/medical-negligence-bodily-injury": {
    "title": "Medical Negligence Bodily Injury Lawyer Bucharest",
    "description": "Criminal case for bodily injury caused by a medical act? Analysis of professional fault, the expert report and the causal link.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ],
      [
        "Bodily injury from medical negligence",
        "/en/services/medical-negligence-bodily-injury"
      ]
    ],
    "service": "Bodily injury from medical negligence"
  },
  "/en/services/medical-negligence-manslaughter": {
    "title": "Medical Negligence Manslaughter Lawyer Bucharest",
    "description": "Defence and representation in manslaughter cases concerning medical acts. Analysis of professional conduct, cause of death and expert reports.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ],
      [
        "Manslaughter from medical negligence",
        "/en/services/medical-negligence-manslaughter"
      ]
    ],
    "service": "Manslaughter from medical negligence"
  },
  "/en/services/complaint-college-of-physicians": {
    "title": "Complaint to the College of Physicians | Lawyer Bucharest",
    "description": "Assistance in drafting a complaint to the College of Physicians and representation in the disciplinary procedure concerning the doctor's professional conduct.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ],
      [
        "Complaint to the College of Physicians",
        "/en/services/complaint-college-of-physicians"
      ]
    ],
    "service": "Complaint to the College of Physicians"
  },
  "/en/services/dental-malpractice": {
    "title": "Dental Malpractice Lawyer Bucharest | Bogdan Lamatic",
    "description": "Problems after implants, extractions or other dental treatments? I analyse the documentation, the damage and the legal options in case of malpractice.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Professional negligence and malpractice",
        "/en/services/professional-negligence-and-malpractice"
      ],
      [
        "Dental malpractice",
        "/en/services/dental-malpractice"
      ]
    ],
    "service": "Dental malpractice"
  },
  "/en/services/road-traffic-offenses": {
    "title": "Road traffic offenses with/without victims | Bogdan Lamatic, Bucharest",
    "description": "DUIs, no license, leaving the scene; accidents with/without victims.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Road traffic offenses with victims",
        "/en/services/road-traffic-offenses"
      ]
    ],
    "service": "Road traffic offenses"
  },
  "/en/services/workplace-criminal-liability": {
    "title": "Criminal liability for incidents at the workplace | Criminal lawyer Bogdan Lamatic | Bucharest",
    "description": "Specialized assistance in criminal cases regarding workplace accidents and criminal liability for violating safety regulations.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal liability for incidents at the workplace",
        "/en/services/workplace-criminal-liability"
      ]
    ],
    "service": "Workplace accidents and criminal liability"
  },
  "/en/services/victim-representation-in-criminal-cases": {
    "title": "Personal Injury Lawyer Bucharest, Romania | Bogdan Lamatic",
    "description": "Compensation for traffic accidents and bodily harm.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Representation of victims in criminal proceedings",
        "/en/services/victim-representation-in-criminal-cases"
      ]
    ],
    "service": "Victims and compensation"
  },
  "/en/services/road-accident-compensation": {
    "title": "Car Accident Lawyer Bucharest, Romania | Compensation Claims",
    "description": "Injured in a road accident in Romania or lost a family member? I represent you as civil party for material and moral damages, including against the MTPL insurer.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Victim representation",
        "/en/services/victim-representation-in-criminal-cases"
      ],
      [
        "Road accident compensation",
        "/en/services/road-accident-compensation"
      ]
    ],
    "service": "Road accident compensation"
  },
  "/en/services/bodily-injury-compensation": {
    "title": "Bodily Injury Lawyer Bucharest | Assault Compensation Claims",
    "description": "Assaulted or injured in Romania? I represent you as civil party for material and moral damages, with medical evidence and a correct assessment of the loss.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Victim representation",
        "/en/services/victim-representation-in-criminal-cases"
      ],
      [
        "Bodily injury compensation",
        "/en/services/bodily-injury-compensation"
      ]
    ],
    "service": "Bodily injury compensation"
  },
  "/en/services/assault-and-bodily-injury": {
    "title": "Assault & Bodily Harm Lawyer Bucharest | Bogdan Lamatic",
    "description": "Accused of assault or bodily harm in Romania? Defense from the first questioning, with analysis of the forensic certificate, witnesses and full context.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Violent Crime Defense",
        "/en/services/offenses-against-persons"
      ],
      [
        "Assault and bodily harm",
        "/en/services/assault-and-bodily-injury"
      ]
    ],
    "service": "Assault and bodily harm"
  },
  "/en/services/domestic-violence": {
    "title": "Domestic Violence Lawyer Bucharest | Bogdan Lamatic",
    "description": "Accused of domestic violence in Romania? Defense in family violence files, including when a protection order is already in force.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Violent Crime Defense",
        "/en/services/offenses-against-persons"
      ],
      [
        "Domestic violence",
        "/en/services/domestic-violence"
      ]
    ],
    "service": "Domestic violence"
  },
  "/en/services/unlawful-detention-and-threats": {
    "title": "Unlawful Detention & Threats Lawyer Bucharest | Lamatic",
    "description": "Defense in files on unlawful deprivation of liberty and threats. Analysis of messages, statements, context and evidence before questioning.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Violent Crime Defense",
        "/en/services/offenses-against-persons"
      ],
      [
        "Unlawful detention and threats",
        "/en/services/unlawful-detention-and-threats"
      ]
    ],
    "service": "Unlawful detention and threats"
  },
  "/en/services/blackmail-and-harassment": {
    "title": "Blackmail & Harassment Lawyer Bucharest | Bogdan Lamatic",
    "description": "Accused of blackmail or harassment? I analyse the messages, recordings, the alleged constraint, the benefit sought and the full context.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Violent Crime Defense",
        "/en/services/offenses-against-persons"
      ],
      [
        "Blackmail and harassment",
        "/en/services/blackmail-and-harassment"
      ]
    ],
    "service": "Blackmail and harassment"
  },
  "/en/services/rape-and-sexual-assault": {
    "title": "Rape & Sexual Assault Defense Lawyer Bucharest | Lamatic",
    "description": "Confidential criminal defense in rape and sexual assault accusations. Analysis of evidence, messages, chronology and statements in the file.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Violent Crime Defense",
        "/en/services/offenses-against-persons"
      ],
      [
        "Rape and sexual assault",
        "/en/services/rape-and-sexual-assault"
      ]
    ],
    "service": "Rape and sexual assault"
  },
  "/en/services/homicide-and-manslaughter": {
    "title": "Homicide & Manslaughter Lawyer Bucharest | Bogdan Lamatic",
    "description": "Defense in homicide, aggravated murder and manslaughter files. Analysis of intent, causation, expert reports and forensic evidence.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Violent Crime Defense",
        "/en/services/offenses-against-persons"
      ],
      [
        "Homicide and manslaughter",
        "/en/services/homicide-and-manslaughter"
      ]
    ],
    "service": "Homicide and manslaughter"
  },
  "/en/services/police-prosecutor-questioning": {
    "title": "Police Questioning Lawyer Bucharest | Bogdan Lamatic",
    "description": "Police and prosecutor questioning lawyer in Bucharest - assistance with your statement, as suspect or defendant. 19+ years of experience. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal investigation",
        "/en/services/criminal-investigation"
      ],
      [
        "Police and prosecutor questioning",
        "/en/services/police-prosecutor-questioning"
      ]
    ],
    "service": "Police and prosecutor questioning"
  },
  "/en/services/home-search": {
    "title": "Home Search Lawyer Bucharest | Bogdan Lamatic",
    "description": "Home search lawyer Bucharest - I check the legality of the warrant and assist you during the search itself. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal investigation",
        "/en/services/criminal-investigation"
      ],
      [
        "Home search",
        "/en/services/home-search"
      ]
    ],
    "service": "Home search"
  },
  "/en/services/computer-search": {
    "title": "Computer Search Lawyer Bucharest | Bogdan Lamatic",
    "description": "Computer search lawyer Bucharest - phone, laptop or data seized in a criminal case. 19+ years of experience. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal investigation",
        "/en/services/criminal-investigation"
      ],
      [
        "Computer search",
        "/en/services/computer-search"
      ]
    ],
    "service": "Computer search"
  },
  "/en/services/diicot-lawyer": {
    "title": "DIICOT Lawyer Bucharest | Bogdan Lamatic",
    "description": "DIICOT lawyer Bucharest - defense in organised crime, terrorism and human trafficking cases. 19+ years of experience. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal investigation",
        "/en/services/criminal-investigation"
      ],
      [
        "DIICOT lawyer",
        "/en/services/diicot-lawyer"
      ]
    ],
    "service": "DIICOT lawyer"
  },
  "/en/services/dna-lawyer": {
    "title": "DNA Lawyer Bucharest | Bogdan Lamatic",
    "description": "DNA lawyer Bucharest - defense in corruption cases handled by the National Anticorruption Directorate. 19+ years of experience. Call now!",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Criminal investigation",
        "/en/services/criminal-investigation"
      ],
      [
        "DNA lawyer",
        "/en/services/dna-lawyer"
      ]
    ],
    "service": "DNA lawyer"
  },
  "/en/services/tax-evasion": {
    "title": "Tax Evasion Lawyer Bucharest | Bogdan Lamatic",
    "description": "Tax evasion lawyer in Bucharest. Defense in criminal tax evasion files, ANAF audits, damage assessment and asset freezing. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Financial crime",
        "/en/services/financial-crime"
      ],
      [
        "Tax evasion",
        "/en/services/tax-evasion"
      ]
    ],
    "service": "Tax evasion"
  },
  "/en/services/fraud-and-deception": {
    "title": "Fraud and Deception Lawyer Bucharest | Bogdan Lamatic",
    "description": "Fraud lawyer in Bucharest. Defense and representation in deception, financial fraud and unperformed contract cases. Call now for an assessment.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Financial crime",
        "/en/services/financial-crime"
      ],
      [
        "Fraud and deception",
        "/en/services/fraud-and-deception"
      ]
    ],
    "service": "Fraud and deception"
  },
  "/en/services/embezzlement": {
    "title": "Embezzlement Lawyer Bucharest | Bogdan Lamatic",
    "description": "Embezzlement lawyer in Bucharest. Defense in criminal files involving missing funds, inventory shortfalls and misappropriated assets. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Financial crime",
        "/en/services/financial-crime"
      ],
      [
        "Embezzlement",
        "/en/services/embezzlement"
      ]
    ],
    "service": "Embezzlement"
  },
  "/en/services/forgery-and-use-of-forgery": {
    "title": "Forgery Lawyer Bucharest | Bogdan Lamatic",
    "description": "Forgery lawyer in Bucharest. Defense in cases of forged documents, intellectual forgery and use of forged documents. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Financial crime",
        "/en/services/financial-crime"
      ],
      [
        "Forgery and use of forgery",
        "/en/services/forgery-and-use-of-forgery"
      ]
    ],
    "service": "Forgery and use of forgery"
  },
  "/en/services/fraudulent-bankruptcy": {
    "title": "Fraudulent Bankruptcy Lawyer Bucharest | Bogdan Lamatic",
    "description": "Fraudulent bankruptcy lawyer in Bucharest. Defense in criminal files on insolvency, falsified records and asset transfers. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Financial crime",
        "/en/services/financial-crime"
      ],
      [
        "Fraudulent bankruptcy",
        "/en/services/fraudulent-bankruptcy"
      ]
    ],
    "service": "Fraudulent bankruptcy"
  },
  "/en/services/computer-fraud": {
    "title": "Computer Fraud Lawyer Bucharest | Bogdan Lamatic",
    "description": "Computer fraud lawyer in Bucharest. Defense in cases involving fraudulent financial operations, online payments and computer data. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Financial crime",
        "/en/services/financial-crime"
      ],
      [
        "Computer fraud",
        "/en/services/computer-fraud"
      ]
    ],
    "service": "Computer fraud"
  },
  "/en/services/bribery-giving-and-taking": {
    "title": "Bribery Lawyer Bucharest | Bogdan Lamatic",
    "description": "Bribery lawyer in Bucharest. Defense in giving and taking bribe cases, flagrante delicto, questioning and preventive measures. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Corruption and public office offenses",
        "/en/services/corruption-and-public-office-offenses"
      ],
      [
        "Bribery",
        "/en/services/bribery-giving-and-taking"
      ]
    ],
    "service": "Bribery"
  },
  "/en/services/influence-peddling": {
    "title": "Influence Peddling Lawyer Bucharest | Bogdan Lamatic",
    "description": "Influence peddling and buying of influence lawyer in Bucharest. Defense in corruption files based on interceptions and reports. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Corruption and public office offenses",
        "/en/services/corruption-and-public-office-offenses"
      ],
      [
        "Influence peddling",
        "/en/services/influence-peddling"
      ]
    ],
    "service": "Influence peddling"
  },
  "/en/services/abuse-of-office": {
    "title": "Abuse of Office Lawyer Bucharest | Bogdan Lamatic",
    "description": "Abuse of office lawyer in Bucharest. Defense for public officials and directors, damage assessment, expert evidence and asset freezing.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Corruption and public office offenses",
        "/en/services/corruption-and-public-office-offenses"
      ],
      [
        "Abuse of office",
        "/en/services/abuse-of-office"
      ]
    ],
    "service": "Abuse of office"
  },
  "/en/services/negligence-in-office": {
    "title": "Negligence in Office Lawyer Bucharest | Bogdan Lamatic",
    "description": "Negligence in office lawyer in Bucharest. Defense for officials accused of negligent breach of their duties. 19+ years of experience.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Corruption and public office offenses",
        "/en/services/corruption-and-public-office-offenses"
      ],
      [
        "Negligence in office",
        "/en/services/negligence-in-office"
      ]
    ],
    "service": "Negligence in office"
  },
  "/en/services/conflict-of-interest": {
    "title": "Conflict of Interest Lawyer Bucharest | Bogdan Lamatic",
    "description": "Conflict of interest lawyer in Bucharest. Defense in files concerning the use of office to favour certain persons. 19+ years of experience.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Corruption and public office offenses",
        "/en/services/corruption-and-public-office-offenses"
      ],
      [
        "Conflict of interest",
        "/en/services/conflict-of-interest"
      ]
    ],
    "service": "Conflict of interest"
  },
  "/en/services/eu-funds-fraud": {
    "title": "EU Funds Fraud Lawyer Bucharest | Bogdan Lamatic",
    "description": "EU funds fraud lawyer in Bucharest. Defense in cases on misuse of EU funds, project irregularities and anti-fraud controls. Call now.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Financial crime",
        "/en/services/financial-crime"
      ],
      [
        "EU funds",
        "/en/services/eu-funds-fraud"
      ]
    ],
    "service": "EU funds"
  },
  "/en/services/police-custody-24-hours": {
    "title": "Police Custody Lawyer Bucharest - 24 Hours | Bogdan Lamatic",
    "description": "Police custody lawyer in Bucharest - immediate assistance during the 24-hour detention, at questioning and for the measure that follows. 19+ years of experience.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Preventive measures",
        "/en/services/preventive-measures"
      ],
      [
        "Police custody 24 hours",
        "/en/services/police-custody-24-hours"
      ]
    ],
    "service": "Police custody 24 hours"
  },
  "/en/services/pre-trial-detention": {
    "title": "Pre-Trial Detention Lawyer Bucharest | Bogdan Lamatic",
    "description": "Pre-trial detention lawyer in Bucharest - defence against the prosecutor's request, appeals, extensions and replacement of the measure. 19+ years of experience.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Preventive measures",
        "/en/services/preventive-measures"
      ],
      [
        "Pre-trial detention",
        "/en/services/pre-trial-detention"
      ]
    ],
    "service": "Pre-trial detention"
  },
  "/en/services/judicial-control": {
    "title": "Judicial Control Lawyer Bucharest | Bogdan Lamatic",
    "description": "Judicial control lawyer in Bucharest - obligations, appeals, changing restrictions, revocation and replacement, including judicial control on bail.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Preventive measures",
        "/en/services/preventive-measures"
      ],
      [
        "Judicial control",
        "/en/services/judicial-control"
      ]
    ],
    "service": "Judicial control"
  },
  "/en/services/house-arrest": {
    "title": "House Arrest Lawyer Bucharest | Bogdan Lamatic",
    "description": "House arrest lawyer in Bucharest - appeals, requests to leave the premises, revocation and replacement of the measure. 19+ years of experience.",
    "trail": [
      [
        "Home",
        "/en"
      ],
      [
        "Services",
        "/en/services"
      ],
      [
        "Preventive measures",
        "/en/services/preventive-measures"
      ],
      [
        "House arrest",
        "/en/services/house-arrest"
      ]
    ],
    "service": "House arrest"
  }
};
const mapLinks: Link[] = [
  [
    "/en",
    "Homepage - Criminal Lawyer Bucharest"
  ],
  [
    "/en/about",
    "About - Attorney Bogdan Lamatic"
  ],
  [
    "/en/contact",
    "Attorney Bogdan Lamatic"
  ],
  [
    "/en/blog",
    "Resources - Legal Articles"
  ],
  [
    "/en/compensation-calculator",
    "Compensation Calculator"
  ],
  [
    "/en/services",
    "All services"
  ],
  [
    "/en/services/criminal-investigation",
    "Criminal Investigation - Defense from the First Hour"
  ],
  [
    "/en/services/preventive-measures",
    "Preventive Measures - Immediate Intervention"
  ],
  [
    "/en/services/offenses-against-persons",
    "Offenses Against Persons - Criminal Defense"
  ],
  [
    "/en/services/police-prosecutor-questioning",
    "Police and Prosecutor Questioning"
  ],
  [
    "/en/services/home-search",
    "Home Search - Immediate Assistance"
  ],
  [
    "/en/services/computer-search",
    "Computer Search - Phone, Laptop, Data"
  ],
  [
    "/en/services/diicot-lawyer",
    "DIICOT Lawyer - Organised Crime"
  ],
  [
    "/en/services/dna-lawyer",
    "DNA Lawyer - Corruption Cases"
  ],
  [
    "/en/services/financial-crime",
    "Financial Crime - Legal Services"
  ],
  [
    "/en/services/corruption-and-public-office-offenses",
    "Corruption and Public Office Offenses"
  ],
  [
    "/en/services/bribery-giving-and-taking",
    "Bribery"
  ],
  [
    "/en/services/influence-peddling",
    "Influence Peddling"
  ],
  [
    "/en/services/abuse-of-office",
    "Abuse of Office"
  ],
  [
    "/en/services/negligence-in-office",
    "Negligence in Office"
  ],
  [
    "/en/services/conflict-of-interest",
    "Conflict of Interest"
  ],
  [
    "/en/services/crypto-asset-investigations",
    "Crypto Asset Investigations"
  ],
  [
    "/en/services/drug-offenses",
    "Drug Offenses - Legal Defense"
  ],
  [
    "/en/services/money-laundering-and-asset-concealment",
    "Money Laundering and Asset Concealment"
  ],
  [
    "/en/services/asset-freezing-order",
    "Asset Seizure"
  ],
  [
    "/en/services/drunk-driving",
    "Drunk driving"
  ],
  [
    "/en/services/drug-driving",
    "Drug driving"
  ],
  [
    "/en/services/leaving-the-accident-scene",
    "Leaving the accident scene"
  ],
  [
    "/en/services/refusal-to-provide-biological-samples",
    "Refusal to provide biological samples"
  ],
  [
    "/en/services/driving-without-a-licence",
    "Driving without a licence"
  ],
  [
    "/en/services/road-accident-with-victims",
    "Road accident with victims"
  ],
  [
    "/en/services/confiscation",
    "Confiscation"
  ],
  [
    "/en/services/road-accident-compensation",
    "Road accident compensation"
  ],
  [
    "/en/services/bodily-injury-compensation",
    "Bodily injury compensation"
  ],
  [
    "/en/services/assault-and-bodily-injury",
    "Assault and bodily harm"
  ],
  [
    "/en/services/domestic-violence",
    "Domestic violence"
  ],
  [
    "/en/services/unlawful-detention-and-threats",
    "Unlawful detention and threats"
  ],
  [
    "/en/services/blackmail-and-harassment",
    "Blackmail and harassment"
  ],
  [
    "/en/services/rape-and-sexual-assault",
    "Rape and sexual assault"
  ],
  [
    "/en/services/homicide-and-manslaughter",
    "Homicide and manslaughter"
  ],
  [
    "/en/services/professional-negligence-and-malpractice",
    "Professional Negligence and Malpractice"
  ],
  [
    "/en/services/medical-malpractice-compensation",
    "Medical Malpractice Compensation"
  ],
  [
    "/en/services/doctor-criminal-liability",
    "Doctor Criminal Liability"
  ],
  [
    "/en/services/malpractice-committee",
    "Malpractice Committee"
  ],
  [
    "/en/services/medical-negligence-bodily-injury",
    "Bodily Injury from Medical Negligence"
  ],
  [
    "/en/services/medical-negligence-manslaughter",
    "Manslaughter from Medical Negligence"
  ],
  [
    "/en/services/complaint-college-of-physicians",
    "Complaint to the College of Physicians"
  ],
  [
    "/en/services/dental-malpractice",
    "Dental Malpractice"
  ],
  [
    "/en/services/road-traffic-offenses",
    "Road Traffic Offenses"
  ],
  [
    "/en/services/workplace-criminal-liability",
    "Workplace Criminal Liability"
  ],
  [
    "/en/services/victim-representation-in-criminal-cases",
    "Victim Representation in Criminal Cases"
  ],
  [
    "/en/services/tax-evasion",
    "Tax Evasion"
  ],
  [
    "/en/services/fraud-and-deception",
    "Fraud and Deception"
  ],
  [
    "/en/services/embezzlement",
    "Embezzlement"
  ],
  [
    "/en/services/forgery-and-use-of-forgery",
    "Forgery and Use of Forgery"
  ],
  [
    "/en/services/fraudulent-bankruptcy",
    "Fraudulent Bankruptcy"
  ],
  [
    "/en/services/computer-fraud",
    "Computer Fraud"
  ],
  [
    "/en/services/eu-funds-fraud",
    "EU Funds Fraud"
  ],
  [
    "/en/services/drug-possession-personal-use",
    "Drug Possession for Personal Use"
  ],
  [
    "/en/services/organized-crime-group",
    "Organized Crime Group"
  ],
  [
    "/en/services/international-drug-trafficking",
    "International Drug Trafficking"
  ],
  [
    "/en/services/police-custody-24-hours",
    "Police Custody 24 Hours"
  ],
  [
    "/en/services/pre-trial-detention",
    "Pre-trial Detention"
  ],
  [
    "/en/services/judicial-control",
    "Judicial Control"
  ],
  [
    "/en/services/house-arrest",
    "House Arrest"
  ],
  [
    "/en/services/international-criminal-law",
    "International criminal law"
  ],
  [
    "/en/services/extradition",
    "Extradition"
  ],
  [
    "/en/services/european-arrest-warrant",
    "European Arrest Warrant"
  ],
  [
    "/en/services/interpol-red-notice",
    "INTERPOL Red Notices"
  ],
  [
    "/en/services/recognition-foreign-criminal-judgments",
    "Recognition of foreign criminal judgments"
  ],
  [
    "/en/services/prisoner-transfer-to-romania",
    "Prisoner transfer to Romania"
  ],
  [
    "/en/services/criminal-defense-foreigners",
    "Criminal defense for foreign nationals"
  ],
  ...criminalTrialsAppeals.pages.map((page): Link => [page.path, page.label]),
  ...sentenceEnforcement.pages.map((page): Link => [page.path, page.label]),
  ...propertyCrimes.pages.map((page): Link => [page.path, page.label]),
  ...consultations.pages.map((page): Link => [page.path, page.label]),
  [
    "/",
    "Pagina Principală - Avocat Penal București"
  ],
  [
    "/servicii",
    "Toate serviciile"
  ],
  [
    "/despre-mine",
    "Despre Mine - Avocat Bogdan Lamatic"
  ],
  [
    "/contact",
    "Contact - Consultații Juridice"
  ],
  [
    "/blog",
    "Resurse - Articole Juridice"
  ],
  [
    "/calculator-despagubiri",
    "Calculator Despăgubiri"
  ],
  [
    "/harta-site",
    "Harta site"
  ],
  [
    "/en/terms-and-conditions",
    "Terms and Conditions"
  ],
  [
    "/en/gdpr",
    "GDPR - Data Protection"
  ],
  [
    "/en/cookie-policy",
    "Cookie Policy"
  ],
  [
    "/termeni-si-conditii",
    "Termeni și Condiții"
  ],
  [
    "/gdpr",
    "GDPR - Protecția Datelor"
  ],
  [
    "/politica-cookies",
    "Politica de Cookies"
  ]
];
const servicePaths = [
  "/en/services/police-prosecutor-questioning",
  "/en/services/home-search",
  "/en/services/computer-search",
  "/en/services/diicot-lawyer",
  "/en/services/dna-lawyer",
  "/en/services/criminal-investigation",
  "/en/services/police-custody-24-hours",
  "/en/services/pre-trial-detention",
  "/en/services/judicial-control",
  "/en/services/house-arrest",
  "/en/services/preventive-measures",
  ...criminalTrialsAppeals.pages.slice(1).map((page) => page.path),
  criminalTrialsAppeals.pages[0].path,
  "/en/services/extradition",
  "/en/services/european-arrest-warrant",
  "/en/services/interpol-red-notice",
  "/en/services/recognition-foreign-criminal-judgments",
  "/en/services/prisoner-transfer-to-romania",
  "/en/services/criminal-defense-foreigners",
  "/en/services/international-criminal-law",
  ...sentenceEnforcement.pages.slice(1).map((page) => page.path),
  sentenceEnforcement.pages[0].path,
  ...consultations.pages.map((page) => page.path),
  "/en/services/tax-evasion",
  "/en/services/fraud-and-deception",
  "/en/services/embezzlement",
  "/en/services/forgery-and-use-of-forgery",
  "/en/services/fraudulent-bankruptcy",
  "/en/services/computer-fraud",
  "/en/services/eu-funds-fraud",
  "/en/services/financial-crime",
  "/en/services/bribery-giving-and-taking",
  "/en/services/influence-peddling",
  "/en/services/abuse-of-office",
  "/en/services/negligence-in-office",
  "/en/services/conflict-of-interest",
  "/en/services/corruption-and-public-office-offenses",
  "/en/services/asset-freezing-order",
  "/en/services/confiscation",
  "/en/services/money-laundering-and-asset-concealment",
  "/en/services/crypto-asset-investigations",
  "/en/services/drug-possession-personal-use",
  "/en/services/international-drug-trafficking",
  "/en/services/organized-crime-group",
  "/en/services/drug-offenses",
  "/en/services/drunk-driving",
  "/en/services/drug-driving",
  "/en/services/leaving-the-accident-scene",
  "/en/services/refusal-to-provide-biological-samples",
  "/en/services/driving-without-a-licence",
  "/en/services/road-accident-with-victims",
  "/en/services/road-traffic-offenses",
  "/en/services/assault-and-bodily-injury",
  "/en/services/domestic-violence",
  "/en/services/unlawful-detention-and-threats",
  "/en/services/blackmail-and-harassment",
  "/en/services/rape-and-sexual-assault",
  "/en/services/homicide-and-manslaughter",
  "/en/services/offenses-against-persons",
  ...propertyCrimes.pages.map((page) => page.path),
  "/en/services/medical-malpractice-compensation",
  "/en/services/doctor-criminal-liability",
  "/en/services/malpractice-committee",
  "/en/services/medical-negligence-bodily-injury",
  "/en/services/medical-negligence-manslaughter",
  "/en/services/complaint-college-of-physicians",
  "/en/services/dental-malpractice",
  "/en/services/professional-negligence-and-malpractice",
  "/en/services/workplace-criminal-liability",
  "/en/services/road-accident-compensation",
  "/en/services/bodily-injury-compensation",
  "/en/services/victim-representation-in-criminal-cases"
];
const categories = [
  "/en/services/criminal-investigation",
  "/en/services/preventive-measures",
  "/en/services/financial-crime",
  "/en/services/corruption-and-public-office-offenses",
  "/en/services/money-laundering-and-asset-concealment",
  "/en/services/crypto-asset-investigations",
  "/en/services/drug-offenses",
  "/en/services/road-traffic-offenses",
  "/en/services/offenses-against-persons",
  "/en/services/professional-negligence-and-malpractice",
  "/en/services/workplace-criminal-liability",
  "/en/services/victim-representation-in-criminal-cases"
];
const origin = "https://avocatpenalbucuresti.ro";
const id = (value:string) => ({"@id":value});
const provider=id(office["@id"]);
const personRef=id(lawyer["@id"]);
const service=(path:string)=>({
  "@type":"Service", "@id":origin+path+"#service", url:origin+path,
  name:routes[path].service!, provider
});
const calcPath="/en/compensation-calculator";
export function englishGraph(pathname:string, meta:Partial<Pick<Route,"title"|"description">> = {}, lists:EnglishLists = {}) {
  const path=pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  if (!Object.prototype.hasOwnProperty.call(routes,path)) return null;
  const route=routes[path], url=origin+path;
  const description=meta.description?.trim() || route.description;
  const type=path==="/en/about"?"ProfilePage":path==="/en/contact"?"ContactPage":
    ["/en/services","/en/blog","/en/sitemap"].includes(path)?"CollectionPage":"WebPage";
  const page:Entity={"@type":type, "@id":url+"#webpage",url,name:meta.title?.trim()||route.title,
    description,inLanguage:"en",isPartOf:id(website["@id"]),publisher:provider};
  const firm:Entity={...office},person:Entity={...lawyer};
  const nodes:Entity[]=[page,website,firm,person];
  if(route.trail.length) {
    page.breadcrumb=id(url+"#breadcrumb");
    nodes.push({"@type":"BreadcrumbList","@id":url+"#breadcrumb",
      itemListElement:route.trail.map(([name,p],i)=>({"@type":"ListItem",position:i+1,name,item:origin+p}))});
  }
  if(path==="/en"){
    page.mainEntity=provider;
    page.about=[provider,personRef];
    firm.hasOfferCatalog={"@type":"OfferCatalog","@id":origin+"/en/services#catalog",
      name:"Criminal law services",url:origin+"/en/services",numberOfItems:categories.length,
      itemListElement:categories.map(p=>({"@type":"Offer",url:origin+p,itemOffered:service(p)}))};
  }else if(path==="/en/about"){
    page.mainEntity=personRef;
    person.memberOf=[{"@type":"Organization",name:"Bucharest Bar",url:"https://www.baroul-bucuresti.ro/"},
      {"@type":"Organization",name:"National Union of Romanian Bar Associations",url:"https://www.unbr.ro/"}];
    person.award=["Legal 500 - Rising Star (White-Collar Crime) 2020",
      ...[2021,2022,2023,2024].map(y=>"Legal 500 - Next Generation Partner (White-Collar Crime) "+y)];
  }else if(path==="/en/contact"){
    page.mainEntity=provider;
    page.about=personRef;
  }else if(route.service){
    page.mainEntity=id(url+"#service");
    nodes.push({...service(path),description,serviceType:route.service,mainEntityOfPage:id(url+"#webpage")});
  }else if(type==="CollectionPage"){
    const isServices=path==="/en/services";
    const links:readonly EnglishLink[]=isServices?(lists.services??servicePaths).filter(p=>routes[p]?.service).map(p=>[p,routes[p].service!] as const):
      path==="/en/sitemap"?(lists.sitemap??mapLinks):[[calcPath,"Compensation calculator"]];
    page.mainEntity=id(url+"#list");
    nodes.push({"@type":"ItemList","@id":url+"#list",name:page.name,numberOfItems:links.length,
      itemListElement:links.map(([p,name],i)=>({"@type":"ListItem",position:i+1,
        ...(isServices?{item:service(p)}:{name,url:origin+p})}))});
  }else if(path===calcPath){
    page.mainEntity=id(url+"#app");
    nodes.push({"@type":"WebApplication","@id":url+"#app",name:"Compensation Calculator",
      url,description,mainEntityOfPage:id(url+"#webpage"),inLanguage:"en",publisher:provider,
      applicationCategory:"UtilitiesApplication",operatingSystem:"Any",browserRequirements:"JavaScript",
      isAccessibleForFree:true,offers:{"@type":"Offer",price:0,priceCurrency:"RON",url},
      featureList:["Estimated material and non-material damages","Adjustment for the victim's share of fault","Optional insurance policy limit"]});
  }
  return {"@context":"https://schema.org","@graph":nodes};
}
export function englishJsonLd(pathname:string, meta:Partial<Pick<Route,"title"|"description">> = {}, lists:EnglishLists = {}):string|null {
  const graph=englishGraph(pathname,meta,lists);
  return graph ? JSON.stringify(graph).replace(/</g,"\\u003c") : null;
}

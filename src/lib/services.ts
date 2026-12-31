export const services = [
  { label: "Urmărire penală", to: "/servicii/urmarire-penala" },
  { label: "Măsuri preventive", to: "/servicii/masuri-preventive" },
  { label: "Apărare în instanță și căi de atac", to: "/servicii/aparare-instanta-penala" },
  { label: "Drept penal internațional", to: "/servicii/drept-penal-international" },
  { label: "Executarea pedepselor și reabilitare", to: "/servicii/executarea-pedepselor" },
  { label: "Criminalitate economică", to: "/servicii/criminalitate-economica" },
  { label: "Infracțiuni de corupție", to: "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice" },
  { label: "Investigații criptomonede", to: "/servicii/investigatii-privind-activele-cripto" },
  { label: "Cauze penale privind droguri", to: "/servicii/cauze-penale-privind-droguri" },
  { label: "Dosare de spălare de bani și ascundere de bunuri", to: "/servicii/spalare-de-bani-si-ascundere-de-bunuri" },
  { label: "Malpraxis medical", to: "/servicii/neglijenta-profesionala-si-malpraxis" },
  { label: "Infracțiuni rutiere", to: "/servicii/infractiuni-rutiere-cu-victime" },
  { label: "Răspundere penală pentru incidente la locul de muncă", to: "/servicii/raspundere-penala-incidente-locul-de-munca" },
  { label: "Reprezentarea victimelor în procese penale", to: "/servicii/reprezentarea-victimelor-in-procese-penale" },
  { label: "Infracțiuni contra persoanei", to: "/servicii/infractiuni-contra-persoanei" },
  { label: "Infracțiuni contra patrimoniului", to: "/servicii/infractiuni-contra-patrimoniului" },
  { label: "Consultanță și asistență juridică penală", to: "/servicii/consultanta-juridica-penala" },
] as const;

export const servicesEn = [
  { label: "Criminal investigation", to: "/en/services/criminal-investigation" },
  { label: "Preventive measures", to: "/en/services/preventive-measures" },
  { label: "Criminal trials and appeals", to: "/en/services/criminal-court-defense" },
  { label: "International criminal law", to: "/en/services/international-criminal-law" },
  { label: "Sentence enforcement and rehabilitation", to: "/en/services/criminal-sentence-enforcement" },
  { label: "Economic crime", to: "/en/services/financial-crime" },
  { label: "Corruption offenses and acts related to the exercise of public office", to: "/en/services/corruption-and-public-office-offenses" },
  { label: "Investigations regarding crypto assets", to: "/en/services/crypto-asset-investigations" },
  { label: "Criminal cases regarding drugs", to: "/en/services/drug-offenses" },
  { label: "Cases of money laundering and concealment of assets", to: "/en/services/money-laundering-and-asset-concealment" },
  { label: "Medical malpractice", to: "/en/services/professional-negligence-and-malpractice" },
  { label: "Road traffic offenses with victims", to: "/en/services/road-traffic-offenses" },
  { label: "Criminal liability for incidents at the workplace", to: "/en/services/workplace-criminal-liability" },
  { label: "Representation of victims in criminal proceedings", to: "/en/services/victim-representation-in-criminal-cases" },
  { label: "Violent Crime Defense Lawyer", to: "/en/services/offenses-against-persons" },
  { label: "Property crimes", to: "/en/services/property-crimes" },
  { label: "Criminal law consultations and legal assistance", to: "/en/services/criminal-law-consultation" },
] as const;

/** Pages under a menu category that is highlighted for all of them (kept in step with the approved document by a test). */
const CATEGORY_PAGES: Record<string, string[]> = {
  "/servicii/infractiuni-contra-patrimoniului": [
    "/servicii/furt",
    "/servicii/furt-in-scop-de-folosinta",
    "/servicii/talharie",
    "/servicii/abuz-de-incredere",
    "/servicii/tainuire",
    "/servicii/distrugere",
    "/servicii/tulburare-de-posesie",
    "/servicii/insusirea-bunului-gasit",
    "/servicii/gestiune-frauduloasa",
  ],
  "/servicii/consultanta-juridica-penala": [
    "/servicii/a-doua-opinie-dosar-penal",
    "/servicii/avocat-martor",
    "/servicii/avocat-minori",
    "/servicii/schimbare-avocat",
    "/servicii/studiu-dosar-penal",
    "/servicii/redactare-plangere-penala",
    "/servicii/cereri-memorii-penale",
    "/servicii/consultanta-penala-online",
    "/servicii/asistenta-penala-companii",
  ],
  "/en/services/property-crimes": [
    "/en/services/theft",
    "/en/services/unauthorized-use-of-a-vehicle",
    "/en/services/robbery",
    "/en/services/breach-of-trust",
    "/en/services/receiving-stolen-goods",
    "/en/services/criminal-damage",
    "/en/services/disturbance-of-possession",
    "/en/services/keeping-found-property",
    "/en/services/fraudulent-management",
  ],
  "/en/services/criminal-law-consultation": [
    "/en/services/second-opinion-criminal-case",
    "/en/services/witness-lawyer",
    "/en/services/juvenile-criminal-lawyer",
    "/en/services/change-criminal-lawyer",
    "/en/services/criminal-case-file-access",
    "/en/services/criminal-complaint",
    "/en/services/evidence-requests-and-submissions",
    "/en/services/online-criminal-law-consultation",
    "/en/services/corporate-criminal-defense",
  ],
};

/** aria-current of a category in the menu: `page` on the category itself, `true` on a page under it. */
export const menuCurrent = (category: string, pathname: string): "page" | "true" | undefined => {
  if (!CATEGORY_PAGES[category]) return undefined;
  if (category === pathname) return "page";
  return CATEGORY_PAGES[category].includes(pathname) ? "true" : undefined;
};

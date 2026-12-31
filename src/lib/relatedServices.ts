import aparareInstanta from "./schemas/aparare-instanta.json";
import consultanta from "./schemas/consultanta-index.json";
import consultations from "./schemas/consultations-index.json";
import criminalTrialsAppeals from "./schemas/criminal-trials-appeals.json";
import executarePedepse from "./schemas/executare-index.json";
import patrimoniu from "./schemas/patrimoniu-index.json";
import propertyCrimes from "./schemas/property-crimes-index.json";
import sentenceEnforcement from "./schemas/sentence-enforcement-index.json";
import { services, servicesEn } from "./services";
import { roToEn } from "./routeMap";

/** Related-service map (RO paths). EN equivalents are derived via routeMap. */
export const relatedServices: Record<string, string[]> = {
  // "Servicii conexe" of the ten court defence pages: the exact lists of the approved document.
  ...Object.fromEntries(aparareInstanta.pages.map((page) => [page.path, page.related.map((link) => link.to)])),
  ...Object.fromEntries(executarePedepse.pages.slice(1).map((page) => [page.path, page.related.map((link) => link.to)])),
  ...Object.fromEntries(patrimoniu.pages.slice(1).map((page) => [page.path, page.related.map((link) => link.to)])),
  ...Object.fromEntries(consultanta.pages.slice(1).map((page) => [page.path, page.related.map((link) => link.to)])),
  "/servicii/drept-penal-international": [
    "/servicii/masuri-preventive",
    "/servicii/urmarire-penala",
    "/servicii/reprezentarea-victimelor-in-procese-penale",
    "/servicii/criminalitate-economica",
  ],
  "/servicii/urmarire-penala": [
    "/servicii/masuri-preventive",
    "/servicii/criminalitate-economica",
    "/servicii/cauze-penale-privind-droguri",
    "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice",
  ],
  "/servicii/masuri-preventive": [
    "/servicii/urmarire-penala",
    "/servicii/cauze-penale-privind-droguri",
    "/servicii/spalare-de-bani-si-ascundere-de-bunuri",
    "/servicii/criminalitate-economica",
  ],
  "/servicii/criminalitate-economica": [
    "/servicii/spalare-de-bani-si-ascundere-de-bunuri",
    "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice",
    "/servicii/investigatii-privind-activele-cripto",
    "/servicii/urmarire-penala",
  ],
  "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice": [
    "/servicii/criminalitate-economica",
    "/servicii/spalare-de-bani-si-ascundere-de-bunuri",
    "/servicii/urmarire-penala",
    "/servicii/investigatii-privind-activele-cripto",
  ],
  "/servicii/spalare-de-bani-si-ascundere-de-bunuri": [
    "/servicii/criminalitate-economica",
    "/servicii/investigatii-privind-activele-cripto",
    "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice",
    "/servicii/masuri-preventive",
  ],
  "/servicii/investigatii-privind-activele-cripto": [
    "/servicii/spalare-de-bani-si-ascundere-de-bunuri",
    "/servicii/criminalitate-economica",
    "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice",
    "/servicii/urmarire-penala",
  ],
  "/servicii/cauze-penale-privind-droguri": [
    "/servicii/masuri-preventive",
    "/servicii/urmarire-penala",
    "/servicii/infractiuni-contra-persoanei",
    "/servicii/criminalitate-economica",
  ],
  "/servicii/infractiuni-rutiere-cu-victime": [
    "/servicii/reprezentarea-victimelor-in-procese-penale",
    "/servicii/infractiuni-contra-persoanei",
    "/servicii/masuri-preventive",
    "/servicii/neglijenta-profesionala-si-malpraxis",
  ],
  "/servicii/infractiuni-contra-persoanei": [
    "/servicii/infractiuni-rutiere-cu-victime",
    "/servicii/reprezentarea-victimelor-in-procese-penale",
    "/servicii/masuri-preventive",
    "/servicii/neglijenta-profesionala-si-malpraxis",
  ],
  "/servicii/neglijenta-profesionala-si-malpraxis": [
    "/servicii/reprezentarea-victimelor-in-procese-penale",
    "/servicii/infractiuni-contra-persoanei",
    "/servicii/urmarire-penala",
    "/servicii/raspundere-penala-incidente-locul-de-munca",
  ],
  "/servicii/raspundere-penala-incidente-locul-de-munca": [
    "/servicii/neglijenta-profesionala-si-malpraxis",
    "/servicii/infractiuni-contra-persoanei",
    "/servicii/reprezentarea-victimelor-in-procese-penale",
    "/servicii/infractiuni-rutiere-cu-victime",
  ],
  "/servicii/reprezentarea-victimelor-in-procese-penale": [
    "/servicii/infractiuni-rutiere-cu-victime",
    "/servicii/infractiuni-contra-persoanei",
    "/servicii/neglijenta-profesionala-si-malpraxis",
    "/servicii/raspundere-penala-incidente-locul-de-munca",
  ],
};

/**
 * Sub-service groups: parent pillar page -> its sub-service pages (RO paths).
 * For sub-service pages the related list is derived automatically as
 * parent page + sibling sub-services.
 */
export const subServiceGroups: Record<string, string[]> = {
  [aparareInstanta.pages[0].path]: aparareInstanta.pages.slice(1).map((page) => page.path),
  [executarePedepse.pages[0].path]: executarePedepse.pages.slice(1).map((page) => page.path),
  [patrimoniu.pages[0].path]: patrimoniu.pages.slice(1).map((page) => page.path),
  [consultanta.pages[0].path]: consultanta.pages.slice(1).map((page) => page.path),
  "/servicii/urmarire-penala": [
    "/servicii/audiere-politie-parchet",
    "/servicii/perchezitie-domiciliara",
    "/servicii/perchezitie-informatica",
    "/servicii/avocat-diicot",
    "/servicii/avocat-dna",
  ],
  "/servicii/masuri-preventive": [
    "/servicii/retinere-24-ore",
    "/servicii/arest-preventiv",
    "/servicii/control-judiciar",
    "/servicii/arest-la-domiciliu",
  ],
  "/servicii/criminalitate-economica": [
    "/servicii/evaziune-fiscala",
    "/servicii/inselaciune-frauda",
    "/servicii/delapidare",
    "/servicii/fals-si-uz-de-fals",
    "/servicii/bancruta-frauduloasa",
    "/servicii/frauda-informatica",
    "/servicii/fonduri-europene",
  ],
  "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice": [
    "/servicii/dare-luare-de-mita",
    "/servicii/trafic-de-influenta",
    "/servicii/abuz-in-serviciu",
    "/servicii/neglijenta-in-serviciu",
    "/servicii/conflict-de-interese",
  ],
  "/servicii/spalare-de-bani-si-ascundere-de-bunuri": [
    "/servicii/sechestru-asigurator",
    "/servicii/confiscare",
  ],
  "/servicii/infractiuni-rutiere-cu-victime": [
    "/servicii/alcool-la-volan",
    "/servicii/droguri-la-volan",
    "/servicii/parasirea-locului-accidentului",
    "/servicii/refuz-prelevare-probe-biologice",
    "/servicii/conducere-fara-permis",
    "/servicii/accident-rutier-cu-victime",
  ],
  "/servicii/reprezentarea-victimelor-in-procese-penale": [
    "/servicii/despagubiri-accident-rutier",
    "/servicii/despagubiri-vatamare-corporala",
  ],
  "/servicii/infractiuni-contra-persoanei": [
    "/servicii/loviri-vatamare-corporala",
    "/servicii/violenta-domestica",
    "/servicii/lipsire-de-libertate-amenintare",
    "/servicii/santaj-hartuire",
    "/servicii/viol-agresiune-sexuala",
    "/servicii/omor-ucidere-din-culpa",
  ],
  "/servicii/drept-penal-international": [
    "/servicii/extradare",
    "/servicii/mandat-european-arestare",
    "/servicii/interpol",
    "/servicii/recunoastere-hotarari-penale-straine",
    "/servicii/transfer-persoane-condamnate",
    "/servicii/avocat-cetateni-straini",
  ],
  "/servicii/cauze-penale-privind-droguri": [
    "/servicii/avocat-diicot",
    "/servicii/detinere-droguri-consum-propriu",
    "/servicii/grup-infractional-organizat",
    "/servicii/trafic-international-de-droguri",
  ],
};



function subServiceTargets(roPath: string): string[] {
  for (const [parent, children] of Object.entries(subServiceGroups)) {
    if (children.includes(roPath)) {
      return [parent, ...children.filter((child) => child !== roPath)];
    }
  }
  return [];
}


const extraLabelsRo: Record<string, string> = {
  ...Object.fromEntries(aparareInstanta.pages.map((page) => [page.path, page.breadcrumb])),
  ...Object.fromEntries(executarePedepse.pages.map((page) => [page.path, page.breadcrumb])),
  ...Object.fromEntries(patrimoniu.pages.map((page) => [page.path, page.breadcrumb])),
  ...Object.fromEntries(consultanta.pages.map((page) => [page.path, page.breadcrumb])),
  "/servicii/audiere-politie-parchet": "Audiere Poliție și Parchet",
  "/servicii/perchezitie-domiciliara": "Percheziție domiciliară",
  "/servicii/perchezitie-informatica": "Percheziție informatică",
  "/servicii/avocat-diicot": "Avocat DIICOT",
  "/servicii/avocat-dna": "Avocat DNA",
  "/servicii/retinere-24-ore": "Reținere 24 ore",
  "/servicii/arest-preventiv": "Arest preventiv",
  "/servicii/control-judiciar": "Control judiciar",
  "/servicii/arest-la-domiciliu": "Arest la domiciliu",
  "/servicii/evaziune-fiscala": "Evaziune fiscală",
  "/servicii/inselaciune-frauda": "Înșelăciune și fraudă",
  "/servicii/delapidare": "Delapidare",
  "/servicii/fals-si-uz-de-fals": "Fals și uz de fals",
  "/servicii/bancruta-frauduloasa": "Bancrută frauduloasă",
  "/servicii/frauda-informatica": "Fraudă informatică",
  "/servicii/fonduri-europene": "Fraudă cu fonduri europene",
  "/servicii/dare-luare-de-mita": "Dare și luare de mită",
  "/servicii/trafic-de-influenta": "Trafic de influență",
  "/servicii/abuz-in-serviciu": "Abuz în serviciu",
  "/servicii/neglijenta-in-serviciu": "Neglijență în serviciu",
  "/servicii/conflict-de-interese": "Conflict de interese",
  "/servicii/detinere-droguri-consum-propriu": "Deținere droguri pentru consum propriu",
  "/servicii/grup-infractional-organizat": "Grup infracțional organizat",
  "/servicii/trafic-international-de-droguri": "Trafic internațional de droguri",
  "/servicii/sechestru-asigurator": "Sechestru asigurător",
  "/servicii/alcool-la-volan": "Alcool la volan",
  "/servicii/droguri-la-volan": "Droguri la volan",
  "/servicii/parasirea-locului-accidentului": "Părăsirea locului accidentului",
  "/servicii/refuz-prelevare-probe-biologice": "Refuz prelevare probe biologice",
  "/servicii/conducere-fara-permis": "Conducere fără permis",
  "/servicii/accident-rutier-cu-victime": "Accident rutier cu victime",
  "/servicii/confiscare": "Confiscare",
  "/servicii/despagubiri-accident-rutier": "Despăgubiri accident rutier",
  "/servicii/despagubiri-vatamare-corporala": "Despăgubiri vătămare corporală",
  "/servicii/loviri-vatamare-corporala": "Loviri și vătămare corporală",
  "/servicii/violenta-domestica": "Violență domestică",
  "/servicii/lipsire-de-libertate-amenintare": "Lipsire de libertate și amenințare",
  "/servicii/santaj-hartuire": "Șantaj și hărțuire",
  "/servicii/viol-agresiune-sexuala": "Viol și agresiune sexuală",
  "/servicii/omor-ucidere-din-culpa": "Omor și ucidere din culpă",
  "/servicii/despagubiri-malpraxis-medical": "Despăgubiri malpraxis medical",
  "/servicii/raspundere-penala-medic": "Răspundere penală medic",
  "/servicii/comisia-de-malpraxis": "Comisia de malpraxis",
  "/servicii/vatamare-corporala-din-culpa-medicala": "Vătămare corporală din culpă medicală",
  "/servicii/ucidere-din-culpa-medicala": "Ucidere din culpă medicală",
  "/servicii/plangere-colegiul-medicilor": "Plângere Colegiul Medicilor",
  "/servicii/malpraxis-stomatologic": "Malpraxis stomatologic",
  "/servicii/drept-penal-international": "Drept penal internațional",
  "/servicii/extradare": "Extrădare",
  "/servicii/mandat-european-arestare": "Mandat european de arestare",
  "/servicii/interpol": "Notificări roșii INTERPOL",
  "/servicii/recunoastere-hotarari-penale-straine": "Recunoașterea hotărârilor penale străine",
  "/servicii/transfer-persoane-condamnate": "Transferul persoanelor condamnate",
  "/servicii/avocat-cetateni-straini": "Asistență penală pentru cetățeni străini",
  "/calculator-despagubiri": "Calculator despăgubiri",

  "/despre-mine": "Despre mine",
  "/contact": "Contact",
};

const extraLabelsEn: Record<string, string> = {
  "/en/services/police-prosecutor-questioning": "Police and prosecutor questioning",
  "/en/services/home-search": "Home search",
  "/en/services/computer-search": "Computer search",
  "/en/services/diicot-lawyer": "DIICOT lawyer",
  "/en/services/dna-lawyer": "DNA lawyer",
  "/en/services/police-custody-24-hours": "Police custody 24 hours",
  "/en/services/pre-trial-detention": "Pre-trial detention",
  "/en/services/judicial-control": "Judicial control",
  "/en/services/house-arrest": "House arrest",
  ...Object.fromEntries(criminalTrialsAppeals.pages.map((page) => [page.path, page.label])),
  ...Object.fromEntries(sentenceEnforcement.pages.map((page) => [page.path, page.label])),
  ...Object.fromEntries(propertyCrimes.pages.map((page) => [page.path, page.label])),
  ...Object.fromEntries(consultations.pages.map((page) => [page.path, page.label])),
  "/en/services/extradition": "Extradition",
  "/en/services/european-arrest-warrant": "European Arrest Warrant",
  "/en/services/interpol-red-notice": "INTERPOL Red Notices",
  "/en/services/recognition-foreign-criminal-judgments": "Recognition of foreign criminal judgments",
  "/en/services/prisoner-transfer-to-romania": "Prisoner transfer to Romania",
  "/en/services/criminal-defense-foreigners": "Criminal defense for foreign nationals",
  "/en/services/tax-evasion": "Tax evasion",
  "/en/services/fraud-and-deception": "Fraud and deception",
  "/en/services/embezzlement": "Embezzlement",
  "/en/services/forgery-and-use-of-forgery": "Forgery and use of forgery",
  "/en/services/fraudulent-bankruptcy": "Fraudulent bankruptcy",
  "/en/services/computer-fraud": "Computer fraud",
  "/en/services/eu-funds-fraud": "EU funds fraud",

  "/en/services/bribery-giving-and-taking": "Bribery",
  "/en/services/influence-peddling": "Influence peddling",
  "/en/services/abuse-of-office": "Abuse of office",
  "/en/services/negligence-in-office": "Negligence in office",
  "/en/services/conflict-of-interest": "Conflict of interest",

  "/en/services/drug-possession-personal-use": "Drug possession for personal use",
  "/en/services/organized-crime-group": "Organized crime group",
  "/en/services/international-drug-trafficking": "International drug trafficking",
  "/en/services/asset-freezing-order": "Asset seizure",
  "/en/services/drunk-driving": "Drunk driving",
  "/en/services/drug-driving": "Drug driving",
  "/en/services/leaving-the-accident-scene": "Leaving the accident scene",
  "/en/services/refusal-to-provide-biological-samples": "Refusal to provide biological samples",
  "/en/services/driving-without-a-licence": "Driving without a licence",
  "/en/services/road-accident-with-victims": "Road accident with victims",
  "/en/services/confiscation": "Confiscation",
  "/en/services/road-accident-compensation": "Road accident compensation",
  "/en/services/bodily-injury-compensation": "Bodily injury compensation",
  "/en/services/assault-and-bodily-injury": "Assault and bodily harm",
  "/en/services/domestic-violence": "Domestic violence",
  "/en/services/unlawful-detention-and-threats": "Unlawful detention and threats",
  "/en/services/blackmail-and-harassment": "Blackmail and harassment",
  "/en/services/rape-and-sexual-assault": "Rape and sexual assault",
  "/en/services/homicide-and-manslaughter": "Homicide and manslaughter",
  "/en/services/medical-malpractice-compensation": "Medical malpractice compensation",
  "/en/services/doctor-criminal-liability": "Doctor criminal liability",
  "/en/services/malpractice-committee": "Malpractice committee",
  "/en/services/medical-negligence-bodily-injury": "Bodily injury from medical negligence",
  "/en/services/medical-negligence-manslaughter": "Manslaughter from medical negligence",
  "/en/services/complaint-college-of-physicians": "Complaint to the College of Physicians",
  "/en/services/dental-malpractice": "Dental malpractice",

  "/en/compensation-calculator": "Compensation calculator",

  "/en/about": "About me",
  "/en/contact": "Contact",
};

export type RelatedLink = { to: string; label: string };

/**
 * "Related services" of the English court, sentence enforcement, property crime and consultation pages: the exact lists of the approved
 * document, which differ from the lists of their Romanian pairs.
 */
const relatedServicesEn: Record<string, RelatedLink[]> = Object.fromEntries(
  [...criminalTrialsAppeals.pages.slice(1), ...sentenceEnforcement.pages.slice(1), ...propertyCrimes.pages.slice(1), ...consultations.pages.slice(1)].map((page) => [page.path, page.related.map((link) => ({ to: link.to, label: link.label }))]),
);

function labelRo(path: string): string | undefined {
  return services.find((s) => s.to === path)?.label ?? extraLabelsRo[path];
}

function labelEn(path: string): string | undefined {
  return servicesEn.find((s) => s.to === path)?.label ?? extraLabelsEn[path];
}

/**
 * Returns related internal links for a given page path.
 * Accepts either a RO service path or an EN service path.
 * `exclude` removes paths that are already linked contextually on the page.
 */
export function getRelatedServices(
  currentPath: string,
  lang: "ro" | "en" = "ro",
  exclude: string[] = []
): RelatedLink[] {
  const roPath = currentPath.startsWith("/en")
    ? Object.entries(roToEn).find(([, en]) => en === currentPath)?.[0] ?? currentPath
    : currentPath;

  const excluded = new Set(exclude);
  if (lang === "en" && relatedServicesEn[currentPath]) {
    return relatedServicesEn[currentPath].filter((link) => !excluded.has(link.to));
  }
  const targets = relatedServices[roPath] ?? subServiceTargets(roPath);

  return targets
    .map((target) => {
      if (lang === "en") {
        const enTarget = roToEn[target] ?? target;
        const label = labelEn(enTarget) ?? labelEn(target);
        return label ? { to: enTarget, label } : null;
      }
      const label = labelRo(target);
      return label ? { to: target, label } : null;
    })
    .filter((x): x is RelatedLink => Boolean(x))
    .filter((link) => !excluded.has(link.to));
}


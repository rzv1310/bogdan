import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Layout from "./components/layout/Layout";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import RouteFallback from "./components/RouteFallback";
import { lazyRoute } from "./lib/lazyRoute";


// Everything except the homepage is code-split, so the initial JS payload only
// carries the code needed for the landing page.
const NotFound = lazyRoute(() => import("./pages/NotFound"));
const About = lazyRoute(() => import("./pages/About"));
const CazuriReprezentative = lazyRoute(() => import("./pages/CazuriReprezentative"));
const Blog = lazyRoute(() => import("./pages/Blog"));
const Contact = lazyRoute(() => import("./pages/Contact"));
const CriminalitateEconomica = lazyRoute(() => import("./pages/services/criminalitate-economica"));
const CoruptieSiFunctiePublica = lazyRoute(
  () => import("./pages/services/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice"),
);
const InvestigatiiCripto = lazyRoute(() => import("./pages/services/investigatii-privind-activele-cripto"));
const CauzeDroguri = lazyRoute(() => import("./pages/services/cauze-penale-privind-droguri"));
const DetinereDroguriConsumPropriu = lazyRoute(
  () => import("./pages/services/detinere-droguri-consum-propriu"),
);
const GrupInfractionalOrganizat = lazyRoute(
  () => import("./pages/services/grup-infractional-organizat"),
);
const TraficInternationalDeDroguri = lazyRoute(
  () => import("./pages/services/trafic-international-de-droguri"),
);

const SpalareDeBani = lazyRoute(() => import("./pages/services/spalare-de-bani-si-ascundere-de-bunuri"));
const Malpraxis = lazyRoute(() => import("./pages/services/neglijenta-profesionala-si-malpraxis"));
const InfractiuniRutiere = lazyRoute(() => import("./pages/services/infractiuni-rutiere-cu-victime"));
const RaspunderePenalaMunca = lazyRoute(
  () => import("./pages/services/raspundere-penala-incidente-locul-de-munca"),
);
const ReprezentareaVictimelor = lazyRoute(
  () => import("./pages/services/reprezentarea-victimelor-in-procese-penale"),
);
const UrmarirePenala = lazyRoute(() => import("./pages/services/urmarire-penala"));
const MasuriPreventive = lazyRoute(() => import("./pages/services/masuri-preventive"));
const InfractiuniContraPersoanei = lazyRoute(() => import("./pages/services/infractiuni-contra-persoanei"));
const AudierePolitieParchet = lazyRoute(() => import("./pages/services/audiere-politie-parchet"));
const PerchezitieDomiciliara = lazyRoute(() => import("./pages/services/perchezitie-domiciliara"));
const PerchezitieInformatica = lazyRoute(() => import("./pages/services/perchezitie-informatica"));
const AvocatDiicot = lazyRoute(() => import("./pages/services/avocat-diicot"));
const AvocatDna = lazyRoute(() => import("./pages/services/avocat-dna"));
const Retinere24Ore = lazyRoute(() => import("./pages/services/retinere-24-ore"));
const ArestPreventiv = lazyRoute(() => import("./pages/services/arest-preventiv"));
const ControlJudiciar = lazyRoute(() => import("./pages/services/control-judiciar"));
const ArestLaDomiciliu = lazyRoute(() => import("./pages/services/arest-la-domiciliu"));
const AparareInstantaPenala = lazyRoute(() => import("./pages/services/aparare-instanta-penala"));
const CameraPreliminara = lazyRoute(() => import("./pages/services/camera-preliminara"));
const JudecataPrimaInstanta = lazyRoute(() => import("./pages/services/judecata-prima-instanta"));
const ApelPenal = lazyRoute(() => import("./pages/services/apel-penal"));
const AcordRecunoastereVinovatie = lazyRoute(() => import("./pages/services/acord-recunoastere-vinovatie"));
const ProceduraSimplificata = lazyRoute(() => import("./pages/services/procedura-simplificata"));
const RecursInCasatie = lazyRoute(() => import("./pages/services/recurs-in-casatie"));
const ContestatieInAnulare = lazyRoute(() => import("./pages/services/contestatie-in-anulare"));
const RevizuirePenala = lazyRoute(() => import("./pages/services/revizuire-penala"));
const RedeschidereaProcesuluiPenal = lazyRoute(() => import("./pages/services/redeschiderea-procesului-penal"));
const ExecutareaPedepselor = lazyRoute(() => import("./pages/services/executarea-pedepselor"));
const LiberareConditionata = lazyRoute(() => import("./pages/services/liberare-conditionata"));
const ReabilitareCazierJudiciar = lazyRoute(() => import("./pages/services/reabilitare-cazier-judiciar"));
const ContestatieExecutarePenala = lazyRoute(() => import("./pages/services/contestatie-executare-penala"));
const ContopireaPedepselor = lazyRoute(() => import("./pages/services/contopirea-pedepselor"));
const AmanareaExecutariiPedepsei = lazyRoute(() => import("./pages/services/amanarea-executarii-pedepsei"));
const IntrerupereaExecutariiPedepsei = lazyRoute(() => import("./pages/services/intreruperea-executarii-pedepsei"));
const SuspendareaExecutariiPedepsei = lazyRoute(() => import("./pages/services/suspendarea-executarii-pedepsei"));
const PrescriptiaExecutariiPedepsei = lazyRoute(() => import("./pages/services/prescriptia-executarii-pedepsei"));
const RevocareaSuspendarii = lazyRoute(() => import("./pages/services/revocarea-suspendarii"));
const InfractiuniContraPatrimoniului = lazyRoute(() => import("./pages/services/infractiuni-contra-patrimoniului"));
const Furt = lazyRoute(() => import("./pages/services/furt"));
const FurtInScopDeFolosinta = lazyRoute(() => import("./pages/services/furt-in-scop-de-folosinta"));
const Talharie = lazyRoute(() => import("./pages/services/talharie"));
const AbuzDeIncredere = lazyRoute(() => import("./pages/services/abuz-de-incredere"));
const Tainuire = lazyRoute(() => import("./pages/services/tainuire"));
const Distrugere = lazyRoute(() => import("./pages/services/distrugere"));
const TulburareDePosesie = lazyRoute(() => import("./pages/services/tulburare-de-posesie"));
const InsusireaBunuluiGasit = lazyRoute(() => import("./pages/services/insusirea-bunului-gasit"));
const GestiuneFrauduloasa = lazyRoute(() => import("./pages/services/gestiune-frauduloasa"));
const ConsultantaJuridicaPenala = lazyRoute(() => import("./pages/services/consultanta-juridica-penala"));
const ADouaOpinieDosarPenal = lazyRoute(() => import("./pages/services/a-doua-opinie-dosar-penal"));
const AvocatMartor = lazyRoute(() => import("./pages/services/avocat-martor"));
const AvocatMinori = lazyRoute(() => import("./pages/services/avocat-minori"));
const SchimbareAvocat = lazyRoute(() => import("./pages/services/schimbare-avocat"));
const StudiuDosarPenal = lazyRoute(() => import("./pages/services/studiu-dosar-penal"));
const RedactarePlangerePenala = lazyRoute(() => import("./pages/services/redactare-plangere-penala"));
const CereriMemoriiPenale = lazyRoute(() => import("./pages/services/cereri-memorii-penale"));
const ConsultantaPenalaOnline = lazyRoute(() => import("./pages/services/consultanta-penala-online"));
const AsistentaPenalaCompanii = lazyRoute(() => import("./pages/services/asistenta-penala-companii"));
const DreptPenalInternational = lazyRoute(() => import("./pages/services/drept-penal-international"));
const Extradare = lazyRoute(() => import("./pages/services/extradare"));
const MandatEuropeanArestare = lazyRoute(() => import("./pages/services/mandat-european-arestare"));
const Interpol = lazyRoute(() => import("./pages/services/interpol"));
const RecunoastereHotarariPenaleStraine = lazyRoute(() => import("./pages/services/recunoastere-hotarari-penale-straine"));
const TransferPersoaneCondamnate = lazyRoute(() => import("./pages/services/transfer-persoane-condamnate"));
const AvocatCetateniStraini = lazyRoute(() => import("./pages/services/avocat-cetateni-straini"));
const EvaziuneFiscala = lazyRoute(() => import("./pages/services/evaziune-fiscala"));
const InselaciuneFrauda = lazyRoute(() => import("./pages/services/inselaciune-frauda"));
const Delapidare = lazyRoute(() => import("./pages/services/delapidare"));
const FalsSiUzDeFals = lazyRoute(() => import("./pages/services/fals-si-uz-de-fals"));
const BancrutaFrauduloasa = lazyRoute(() => import("./pages/services/bancruta-frauduloasa"));
const FraudaInformatica = lazyRoute(() => import("./pages/services/frauda-informatica"));
const FonduriEuropene = lazyRoute(() => import("./pages/services/fonduri-europene"));
const TaxEvasionEn = lazyRoute(() => import("./pages/en/services/tax-evasion"));
const FraudAndDeceptionEn = lazyRoute(() => import("./pages/en/services/fraud-and-deception"));
const EmbezzlementEn = lazyRoute(() => import("./pages/en/services/embezzlement"));
const ForgeryEn = lazyRoute(() => import("./pages/en/services/forgery-and-use-of-forgery"));
const FraudulentBankruptcyEn = lazyRoute(() => import("./pages/en/services/fraudulent-bankruptcy"));
const ComputerFraudEn = lazyRoute(() => import("./pages/en/services/computer-fraud"));
const EuFundsFraudEn = lazyRoute(() => import("./pages/en/services/eu-funds-fraud"));
const CalculatorDespagubiri = lazyRoute(() => import("./pages/CalculatorDespagubiri"));
const TeCheamaPolitia = lazyRoute(() => import("./pages/blog/TeCheamaPolitiaPrinTelefon"));
const CeartaLocParcare = lazyRoute(() => import("./pages/blog/CeartaLocParcareDosarPenal"));
const DelapidareUB = lazyRoute(() => import("./pages/blog/DelapidareUniversitateaBucuresti"));
const ProtestBucuresti = lazyRoute(() => import("./pages/blog/ProtestBucurestiAmendaDosarPenal"));
const PlangerePenala = lazyRoute(() => import("./pages/blog/PlangerePenala"));
const PlangerePrealabila = lazyRoute(() => import("./pages/blog/PlangerePrealabila"));
const ServiciiPage = lazyRoute(() => import("./pages/servicii"));
const TermeniSiConditii = lazyRoute(() => import("./pages/termeni-si-conditii"));
const GDPR = lazyRoute(() => import("./pages/gdpr"));
const PoliticaCookies = lazyRoute(() => import("./pages/politica-cookies"));
const Sitemap = lazyRoute(() => import("./pages/Sitemap"));

// EN pages
const EnIndex = lazyRoute(() => import("./pages/en"));
const HomepageEN = lazyRoute(() => import("./pages/en/Homepage"));
const ContactEn = lazyRoute(() => import("./pages/en/contact"));
const BlogEn = lazyRoute(() => import("./pages/en/blog"));
const FinancialCrimeEn = lazyRoute(() => import("./pages/en/services/financial-crime"));
const CorruptionPublicOfficeEn = lazyRoute(
  () => import("./pages/en/services/corruption-and-public-office-offenses"),
);
const CryptoInvestigationsEn = lazyRoute(() => import("./pages/en/services/crypto-asset-investigations"));
const DrugOffensesEn = lazyRoute(() => import("./pages/en/services/drug-offenses"));
const MoneyLaunderingEn = lazyRoute(
  () => import("./pages/en/services/money-laundering-and-asset-concealment"),
);
const MalpracticeEn = lazyRoute(
  () => import("./pages/en/services/professional-negligence-and-malpractice"),
);
const DrugPossessionPersonalUseEn = lazyRoute(
  () => import("./pages/en/services/drug-possession-personal-use"),
);
const OrganizedCrimeGroupEn = lazyRoute(
  () => import("./pages/en/services/organized-crime-group"),
);
const SechestruAsigurator = lazyRoute(() => import("./pages/services/sechestru-asigurator"));
const Confiscare = lazyRoute(() => import("./pages/services/confiscare"));
const AssetFreezingOrderEn = lazyRoute(() => import("./pages/en/services/asset-freezing-order"));
const ConfiscationEn = lazyRoute(() => import("./pages/en/services/confiscation"));
const InternationalDrugTraffickingEn = lazyRoute(
  () => import("./pages/en/services/international-drug-trafficking"),
);
const RoadTrafficEn = lazyRoute(() => import("./pages/en/services/road-traffic-offenses"));


const WorkplaceLiabilityEn = lazyRoute(() => import("./pages/en/services/workplace-criminal-liability"));
const VictimRepresentationEn = lazyRoute(
  () => import("./pages/en/services/victim-representation-in-criminal-cases"),
);
const EnServicesPage = lazyRoute(() => import("./pages/en/services"));
const TermsAndConditionsEn = lazyRoute(() => import("./pages/en/terms-and-conditions"));
const GDPRen = lazyRoute(() => import("./pages/en/gdpr"));
const CookiePolicyEn = lazyRoute(() => import("./pages/en/cookie-policy"));
const SitemapEn = lazyRoute(() => import("./pages/en/sitemap"));
const CriminalInvestigationEn = lazyRoute(() => import("./pages/en/services/criminal-investigation"));
const PreventiveMeasuresEn = lazyRoute(() => import("./pages/en/services/preventive-measures"));
const DareLuareDeMita = lazyRoute(() => import("./pages/services/dare-luare-de-mita"));
const TraficDeInfluenta = lazyRoute(() => import("./pages/services/trafic-de-influenta"));
const AbuzInServiciu = lazyRoute(() => import("./pages/services/abuz-in-serviciu"));
const NeglijentaInServiciu = lazyRoute(() => import("./pages/services/neglijenta-in-serviciu"));
const ConflictDeInterese = lazyRoute(() => import("./pages/services/conflict-de-interese"));
const BriberyGivingAndTakingEn = lazyRoute(() => import("./pages/en/services/bribery-giving-and-taking"));
const InfluencePeddlingEn = lazyRoute(() => import("./pages/en/services/influence-peddling"));
const AbuseOfOfficeEn = lazyRoute(() => import("./pages/en/services/abuse-of-office"));
const NegligenceInOfficeEn = lazyRoute(() => import("./pages/en/services/negligence-in-office"));
const ConflictOfInterestEn = lazyRoute(() => import("./pages/en/services/conflict-of-interest"));
const OffensesAgainstPersonsEn = lazyRoute(() => import("./pages/en/services/offenses-against-persons"));
const PoliceQuestioningEn = lazyRoute(() => import("./pages/en/services/police-prosecutor-questioning"));
const HomeSearchEn = lazyRoute(() => import("./pages/en/services/home-search"));
const ComputerSearchEn = lazyRoute(() => import("./pages/en/services/computer-search"));
const DiicotLawyerEn = lazyRoute(() => import("./pages/en/services/diicot-lawyer"));
const DnaLawyerEn = lazyRoute(() => import("./pages/en/services/dna-lawyer"));
const PoliceCustody24HoursEn = lazyRoute(() => import("./pages/en/services/police-custody-24-hours"));
const PreTrialDetentionEn = lazyRoute(() => import("./pages/en/services/pre-trial-detention"));
const JudicialControlEn = lazyRoute(() => import("./pages/en/services/judicial-control"));
const HouseArrestEn = lazyRoute(() => import("./pages/en/services/house-arrest"));
const InternationalCriminalLawEn = lazyRoute(() => import("./pages/en/services/international-criminal-law"));
const ExtraditionEn = lazyRoute(() => import("./pages/en/services/extradition"));
const EuropeanArrestWarrantEn = lazyRoute(() => import("./pages/en/services/european-arrest-warrant"));
const InterpolRedNoticeEn = lazyRoute(() => import("./pages/en/services/interpol-red-notice"));
const RecognitionForeignCriminalJudgmentsEn = lazyRoute(() => import("./pages/en/services/recognition-foreign-criminal-judgments"));
const PrisonerTransferToRomaniaEn = lazyRoute(() => import("./pages/en/services/prisoner-transfer-to-romania"));
const CriminalDefenseForeignersEn = lazyRoute(() => import("./pages/en/services/criminal-defense-foreigners"));
const CriminalCourtDefenseEn = lazyRoute(() => import("./pages/en/services/criminal-court-defense"));
const PreliminaryChamberEn = lazyRoute(() => import("./pages/en/services/preliminary-chamber"));
const CriminalTrialEn = lazyRoute(() => import("./pages/en/services/criminal-trial"));
const CriminalAppealEn = lazyRoute(() => import("./pages/en/services/criminal-appeal"));
const PleaAgreementEn = lazyRoute(() => import("./pages/en/services/plea-agreement"));
const SimplifiedCriminalProcedureEn = lazyRoute(() => import("./pages/en/services/simplified-criminal-procedure"));
const AppealInCassationEn = lazyRoute(() => import("./pages/en/services/appeal-in-cassation"));
const ChallengeForAnnulmentEn = lazyRoute(() => import("./pages/en/services/challenge-for-annulment"));
const RevisionCriminalJudgmentEn = lazyRoute(() => import("./pages/en/services/revision-criminal-judgment"));
const TrialInAbsentiaEn = lazyRoute(() => import("./pages/en/services/trial-in-absentia"));
const CriminalSentenceEnforcementEn = lazyRoute(() => import("./pages/en/services/criminal-sentence-enforcement"));
const ParoleEn = lazyRoute(() => import("./pages/en/services/parole"));
const CriminalRecordRehabilitationEn = lazyRoute(() => import("./pages/en/services/criminal-record-rehabilitation"));
const SentenceEnforcementChallengeEn = lazyRoute(() => import("./pages/en/services/sentence-enforcement-challenge"));
const CombinedSentencesEn = lazyRoute(() => import("./pages/en/services/combined-sentences"));
const PostponementOfSentenceEn = lazyRoute(() => import("./pages/en/services/postponement-of-sentence"));
const InterruptionOfSentenceEn = lazyRoute(() => import("./pages/en/services/interruption-of-sentence"));
const SuspendedSentenceEn = lazyRoute(() => import("./pages/en/services/suspended-sentence"));
const SentenceEnforcementLimitationEn = lazyRoute(() => import("./pages/en/services/sentence-enforcement-limitation"));
const RevocationOfSuspendedSentenceEn = lazyRoute(() => import("./pages/en/services/revocation-of-suspended-sentence"));
const PropertyCrimesEn = lazyRoute(() => import("./pages/en/services/property-crimes"));
const TheftEn = lazyRoute(() => import("./pages/en/services/theft"));
const UnauthorizedUseOfAVehicleEn = lazyRoute(() => import("./pages/en/services/unauthorized-use-of-a-vehicle"));
const RobberyEn = lazyRoute(() => import("./pages/en/services/robbery"));
const BreachOfTrustEn = lazyRoute(() => import("./pages/en/services/breach-of-trust"));
const ReceivingStolenGoodsEn = lazyRoute(() => import("./pages/en/services/receiving-stolen-goods"));
const CriminalDamageEn = lazyRoute(() => import("./pages/en/services/criminal-damage"));
const DisturbanceOfPossessionEn = lazyRoute(() => import("./pages/en/services/disturbance-of-possession"));
const KeepingFoundPropertyEn = lazyRoute(() => import("./pages/en/services/keeping-found-property"));
const FraudulentManagementEn = lazyRoute(() => import("./pages/en/services/fraudulent-management"));
const CriminalLawConsultationEn = lazyRoute(() => import("./pages/en/services/criminal-law-consultation"));
const SecondOpinionCriminalCaseEn = lazyRoute(() => import("./pages/en/services/second-opinion-criminal-case"));
const WitnessLawyerEn = lazyRoute(() => import("./pages/en/services/witness-lawyer"));
const JuvenileCriminalLawyerEn = lazyRoute(() => import("./pages/en/services/juvenile-criminal-lawyer"));
const ChangeCriminalLawyerEn = lazyRoute(() => import("./pages/en/services/change-criminal-lawyer"));
const CriminalCaseFileAccessEn = lazyRoute(() => import("./pages/en/services/criminal-case-file-access"));
const CriminalComplaintEn = lazyRoute(() => import("./pages/en/services/criminal-complaint"));
const EvidenceRequestsAndSubmissionsEn = lazyRoute(() => import("./pages/en/services/evidence-requests-and-submissions"));
const OnlineCriminalLawConsultationEn = lazyRoute(() => import("./pages/en/services/online-criminal-law-consultation"));
const CorporateCriminalDefenseEn = lazyRoute(() => import("./pages/en/services/corporate-criminal-defense"));
const CompensationCalculatorEn = lazyRoute(() => import("./pages/en/compensation-calculator"));
const AlcoolLaVolan = lazyRoute(() => import("./pages/services/alcool-la-volan"));
const DrunkDrivingEn = lazyRoute(() => import("./pages/en/services/drunk-driving"));
const DroguriLaVolan = lazyRoute(() => import("./pages/services/droguri-la-volan"));
const DrugDrivingEn = lazyRoute(() => import("./pages/en/services/drug-driving"));
const ParasireaLoculuiAccidentului = lazyRoute(() => import("./pages/services/parasirea-locului-accidentului"));
const LeavingAccidentSceneEn = lazyRoute(() => import("./pages/en/services/leaving-the-accident-scene"));
const RefuzPrelevareProbe = lazyRoute(() => import("./pages/services/refuz-prelevare-probe-biologice"));
const RefusalBiologicalSamplesEn = lazyRoute(() => import("./pages/en/services/refusal-to-provide-biological-samples"));
const ConducereFaraPermis = lazyRoute(() => import("./pages/services/conducere-fara-permis"));
const DrivingWithoutLicenceEn = lazyRoute(() => import("./pages/en/services/driving-without-a-licence"));
const AccidentRutierCuVictime = lazyRoute(() => import("./pages/services/accident-rutier-cu-victime"));
const RoadAccidentWithVictimsEn = lazyRoute(() => import("./pages/en/services/road-accident-with-victims"));
const DespagubiriAccidentRutier = lazyRoute(() => import("./pages/services/despagubiri-accident-rutier"));
const RoadAccidentCompensationEn = lazyRoute(() => import("./pages/en/services/road-accident-compensation"));
const DespagubiriVatamareCorporala = lazyRoute(() => import("./pages/services/despagubiri-vatamare-corporala"));
const BodilyInjuryCompensationEn = lazyRoute(() => import("./pages/en/services/bodily-injury-compensation"));
const LoviriVatamareCorporala = lazyRoute(() => import("./pages/services/loviri-vatamare-corporala"));
const ViolentaDomestica = lazyRoute(() => import("./pages/services/violenta-domestica"));
const LipsireDeLibertateAmenintare = lazyRoute(() => import("./pages/services/lipsire-de-libertate-amenintare"));
const SantajHartuire = lazyRoute(() => import("./pages/services/santaj-hartuire"));
const ViolAgresiuneSexuala = lazyRoute(() => import("./pages/services/viol-agresiune-sexuala"));
const OmorUcidereDinCulpa = lazyRoute(() => import("./pages/services/omor-ucidere-din-culpa"));
const AssaultAndBodilyInjuryEn = lazyRoute(() => import("./pages/en/services/assault-and-bodily-injury"));
const DomesticViolenceEn = lazyRoute(() => import("./pages/en/services/domestic-violence"));
const UnlawfulDetentionAndThreatsEn = lazyRoute(() => import("./pages/en/services/unlawful-detention-and-threats"));
const BlackmailAndHarassmentEn = lazyRoute(() => import("./pages/en/services/blackmail-and-harassment"));
const RapeAndSexualAssaultEn = lazyRoute(() => import("./pages/en/services/rape-and-sexual-assault"));
const HomicideAndManslaughterEn = lazyRoute(() => import("./pages/en/services/homicide-and-manslaughter"));

// Malpractice sub-services
const DespagubiriMalpraxisMedical = lazyRoute(() => import("./pages/services/despagubiri-malpraxis-medical"));
const RaspunderePenalaMedic = lazyRoute(() => import("./pages/services/raspundere-penala-medic"));
const ComisiaDeMalpraxis = lazyRoute(() => import("./pages/services/comisia-de-malpraxis"));
const VatamareCorporalaDinCulpaMedicala = lazyRoute(() => import("./pages/services/vatamare-corporala-din-culpa-medicala"));
const UcidereDinCulpaMedicala = lazyRoute(() => import("./pages/services/ucidere-din-culpa-medicala"));
const PlangereColegiulMedicilor = lazyRoute(() => import("./pages/services/plangere-colegiul-medicilor"));
const MalpraxisStomatologic = lazyRoute(() => import("./pages/services/malpraxis-stomatologic"));
const MedicalMalpracticeCompensationEn = lazyRoute(() => import("./pages/en/services/medical-malpractice-compensation"));
const DoctorCriminalLiabilityEn = lazyRoute(() => import("./pages/en/services/doctor-criminal-liability"));
const MalpracticeCommitteeEn = lazyRoute(() => import("./pages/en/services/malpractice-committee"));
const MedicalNegligenceBodilyInjuryEn = lazyRoute(() => import("./pages/en/services/medical-negligence-bodily-injury"));
const MedicalNegligenceManslaughterEn = lazyRoute(() => import("./pages/en/services/medical-negligence-manslaughter"));
const ComplaintCollegeOfPhysiciansEn = lazyRoute(() => import("./pages/en/services/complaint-college-of-physicians"));
const DentalMalpracticeEn = lazyRoute(() => import("./pages/en/services/dental-malpractice"));


export default function AppRoutes() {
  return (
    <RouteErrorBoundary>
    <Suspense fallback={<RouteFallback />}>

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/despre-mine" element={<About />} />
          <Route path="/cazuri-reprezentative" element={<CazuriReprezentative />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/plangere-penala" element={<PlangerePenala />} />
          <Route path="/blog/plangere-prealabila" element={<PlangerePrealabila />} />
          <Route path="/calculator-despagubiri" element={<CalculatorDespagubiri />} />
          <Route path="/te-cheama-politia-prin-telefon" element={<TeCheamaPolitia />} />
          <Route path="/cearta-loc-parcare-dosar-penal" element={<CeartaLocParcare />} />
          <Route path="/delapidare-universitatea-bucuresti-arestare" element={<DelapidareUB />} />
          <Route path="/protest-bucuresti-amenda-sau-dosar-penal" element={<ProtestBucuresti />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/servicii" element={<ServiciiPage />} />
          <Route path="/servicii/urmarire-penala" element={<UrmarirePenala />} />
          <Route path="/servicii/masuri-preventive" element={<MasuriPreventive />} />
          <Route path="/servicii/infractiuni-contra-persoanei" element={<InfractiuniContraPersoanei />} />
          <Route path="/servicii/audiere-politie-parchet" element={<AudierePolitieParchet />} />
          <Route path="/servicii/perchezitie-domiciliara" element={<PerchezitieDomiciliara />} />
          <Route path="/servicii/perchezitie-informatica" element={<PerchezitieInformatica />} />
          <Route path="/servicii/avocat-diicot" element={<AvocatDiicot />} />
          <Route path="/servicii/avocat-dna" element={<AvocatDna />} />
          <Route path="/servicii/retinere-24-ore" element={<Retinere24Ore />} />
          <Route path="/servicii/arest-preventiv" element={<ArestPreventiv />} />
          <Route path="/servicii/control-judiciar" element={<ControlJudiciar />} />
          <Route path="/servicii/arest-la-domiciliu" element={<ArestLaDomiciliu />} />
          <Route path="/servicii/aparare-instanta-penala" element={<AparareInstantaPenala />} />
          <Route path="/servicii/camera-preliminara" element={<CameraPreliminara />} />
          <Route path="/servicii/judecata-prima-instanta" element={<JudecataPrimaInstanta />} />
          <Route path="/servicii/apel-penal" element={<ApelPenal />} />
          <Route path="/servicii/acord-recunoastere-vinovatie" element={<AcordRecunoastereVinovatie />} />
          <Route path="/servicii/procedura-simplificata" element={<ProceduraSimplificata />} />
          <Route path="/servicii/recurs-in-casatie" element={<RecursInCasatie />} />
          <Route path="/servicii/contestatie-in-anulare" element={<ContestatieInAnulare />} />
          <Route path="/servicii/revizuire-penala" element={<RevizuirePenala />} />
          <Route path="/servicii/redeschiderea-procesului-penal" element={<RedeschidereaProcesuluiPenal />} />
          <Route path="/servicii/drept-penal-international" element={<DreptPenalInternational />} />
          <Route path="/servicii/extradare" element={<Extradare />} />
          <Route path="/servicii/mandat-european-arestare" element={<MandatEuropeanArestare />} />
          <Route path="/servicii/interpol" element={<Interpol />} />
          <Route path="/servicii/recunoastere-hotarari-penale-straine" element={<RecunoastereHotarariPenaleStraine />} />
          <Route path="/servicii/transfer-persoane-condamnate" element={<TransferPersoaneCondamnate />} />
          <Route path="/servicii/avocat-cetateni-straini" element={<AvocatCetateniStraini />} />
          <Route path="/servicii/executarea-pedepselor" element={<ExecutareaPedepselor />} />
          <Route path="/servicii/liberare-conditionata" element={<LiberareConditionata />} />
          <Route path="/servicii/reabilitare-cazier-judiciar" element={<ReabilitareCazierJudiciar />} />
          <Route path="/servicii/contestatie-executare-penala" element={<ContestatieExecutarePenala />} />
          <Route path="/servicii/contopirea-pedepselor" element={<ContopireaPedepselor />} />
          <Route path="/servicii/amanarea-executarii-pedepsei" element={<AmanareaExecutariiPedepsei />} />
          <Route path="/servicii/intreruperea-executarii-pedepsei" element={<IntrerupereaExecutariiPedepsei />} />
          <Route path="/servicii/suspendarea-executarii-pedepsei" element={<SuspendareaExecutariiPedepsei />} />
          <Route path="/servicii/prescriptia-executarii-pedepsei" element={<PrescriptiaExecutariiPedepsei />} />
          <Route path="/servicii/revocarea-suspendarii" element={<RevocareaSuspendarii />} />
          <Route path="/servicii/infractiuni-contra-patrimoniului" element={<InfractiuniContraPatrimoniului />} />
          <Route path="/servicii/furt" element={<Furt />} />
          <Route path="/servicii/furt-in-scop-de-folosinta" element={<FurtInScopDeFolosinta />} />
          <Route path="/servicii/talharie" element={<Talharie />} />
          <Route path="/servicii/abuz-de-incredere" element={<AbuzDeIncredere />} />
          <Route path="/servicii/tainuire" element={<Tainuire />} />
          <Route path="/servicii/distrugere" element={<Distrugere />} />
          <Route path="/servicii/tulburare-de-posesie" element={<TulburareDePosesie />} />
          <Route path="/servicii/insusirea-bunului-gasit" element={<InsusireaBunuluiGasit />} />
          <Route path="/servicii/gestiune-frauduloasa" element={<GestiuneFrauduloasa />} />
          <Route path="/servicii/consultanta-juridica-penala" element={<ConsultantaJuridicaPenala />} />
          <Route path="/servicii/a-doua-opinie-dosar-penal" element={<ADouaOpinieDosarPenal />} />
          <Route path="/servicii/avocat-martor" element={<AvocatMartor />} />
          <Route path="/servicii/avocat-minori" element={<AvocatMinori />} />
          <Route path="/servicii/schimbare-avocat" element={<SchimbareAvocat />} />
          <Route path="/servicii/studiu-dosar-penal" element={<StudiuDosarPenal />} />
          <Route path="/servicii/redactare-plangere-penala" element={<RedactarePlangerePenala />} />
          <Route path="/servicii/cereri-memorii-penale" element={<CereriMemoriiPenale />} />
          <Route path="/servicii/consultanta-penala-online" element={<ConsultantaPenalaOnline />} />
          <Route path="/servicii/asistenta-penala-companii" element={<AsistentaPenalaCompanii />} />
          <Route path="/servicii/criminalitate-economica" element={<CriminalitateEconomica />} />
          <Route path="/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice" element={<CoruptieSiFunctiePublica />} />
          <Route path="/servicii/investigatii-privind-activele-cripto" element={<InvestigatiiCripto />} />
          <Route path="/servicii/cauze-penale-privind-droguri" element={<CauzeDroguri />} />
          <Route path="/servicii/detinere-droguri-consum-propriu" element={<DetinereDroguriConsumPropriu />} />
          <Route path="/servicii/grup-infractional-organizat" element={<GrupInfractionalOrganizat />} />
          <Route path="/servicii/trafic-international-de-droguri" element={<TraficInternationalDeDroguri />} />
          <Route path="/servicii/sechestru-asigurator" element={<SechestruAsigurator />} />
          <Route path="/servicii/confiscare" element={<Confiscare />} />
          <Route path="/servicii/alcool-la-volan" element={<AlcoolLaVolan />} />
          <Route path="/servicii/droguri-la-volan" element={<DroguriLaVolan />} />
          <Route path="/servicii/parasirea-locului-accidentului" element={<ParasireaLoculuiAccidentului />} />
          <Route path="/servicii/refuz-prelevare-probe-biologice" element={<RefuzPrelevareProbe />} />
          <Route path="/servicii/conducere-fara-permis" element={<ConducereFaraPermis />} />
          <Route path="/servicii/accident-rutier-cu-victime" element={<AccidentRutierCuVictime />} />

          <Route path="/servicii/spalare-de-bani-si-ascundere-de-bunuri" element={<SpalareDeBani />} />
          <Route path="/servicii/neglijenta-profesionala-si-malpraxis" element={<Malpraxis />} />
          <Route path="/servicii/despagubiri-malpraxis-medical" element={<DespagubiriMalpraxisMedical />} />
          <Route path="/servicii/raspundere-penala-medic" element={<RaspunderePenalaMedic />} />
          <Route path="/servicii/comisia-de-malpraxis" element={<ComisiaDeMalpraxis />} />
          <Route path="/servicii/vatamare-corporala-din-culpa-medicala" element={<VatamareCorporalaDinCulpaMedicala />} />
          <Route path="/servicii/ucidere-din-culpa-medicala" element={<UcidereDinCulpaMedicala />} />
          <Route path="/servicii/plangere-colegiul-medicilor" element={<PlangereColegiulMedicilor />} />
          <Route path="/servicii/malpraxis-stomatologic" element={<MalpraxisStomatologic />} />
          <Route path="/servicii/infractiuni-rutiere-cu-victime" element={<InfractiuniRutiere />} />
          <Route path="/servicii/raspundere-penala-incidente-locul-de-munca" element={<RaspunderePenalaMunca />} />
          <Route path="/servicii/reprezentarea-victimelor-in-procese-penale" element={<ReprezentareaVictimelor />} />
          <Route path="/servicii/despagubiri-accident-rutier" element={<DespagubiriAccidentRutier />} />
          <Route path="/servicii/despagubiri-vatamare-corporala" element={<DespagubiriVatamareCorporala />} />
          <Route path="/servicii/loviri-vatamare-corporala" element={<LoviriVatamareCorporala />} />
          <Route path="/servicii/violenta-domestica" element={<ViolentaDomestica />} />
          <Route path="/servicii/lipsire-de-libertate-amenintare" element={<LipsireDeLibertateAmenintare />} />
          <Route path="/servicii/santaj-hartuire" element={<SantajHartuire />} />
          <Route path="/servicii/viol-agresiune-sexuala" element={<ViolAgresiuneSexuala />} />
          <Route path="/servicii/omor-ucidere-din-culpa" element={<OmorUcidereDinCulpa />} />
          <Route path="/servicii/evaziune-fiscala" element={<EvaziuneFiscala />} />
          <Route path="/servicii/inselaciune-frauda" element={<InselaciuneFrauda />} />
          <Route path="/servicii/delapidare" element={<Delapidare />} />
          <Route path="/servicii/fals-si-uz-de-fals" element={<FalsSiUzDeFals />} />
          <Route path="/servicii/bancruta-frauduloasa" element={<BancrutaFrauduloasa />} />
          <Route path="/servicii/frauda-informatica" element={<FraudaInformatica />} />
          <Route path="/servicii/fonduri-europene" element={<FonduriEuropene />} />
          <Route path="/termeni-si-conditii" element={<TermeniSiConditii />} />
          <Route path="/gdpr" element={<GDPR />} />
          <Route path="/politica-cookies" element={<PoliticaCookies />} />
          <Route path="/harta-site" element={<Sitemap />} />

          {/* EN routes */}
          <Route path="/en" element={<EnIndex />}>
            <Route index element={<HomepageEN />} />
          </Route>
          <Route path="/en/about" element={<About />} />
          <Route path="/en/blog" element={<BlogEn />} />
          <Route path="/en/contact" element={<ContactEn />} />
          <Route path="/en/terms-and-conditions" element={<TermsAndConditionsEn />} />
          <Route path="/en/gdpr" element={<GDPRen />} />
          <Route path="/en/cookie-policy" element={<CookiePolicyEn />} />
          <Route path="/en/sitemap" element={<SitemapEn />} />
          <Route path="/en/compensation-calculator" element={<CompensationCalculatorEn />} />
          <Route path="/en/services" element={<EnServicesPage />} />
          <Route path="/en/services/criminal-investigation" element={<CriminalInvestigationEn />} />
          <Route path="/en/services/preventive-measures" element={<PreventiveMeasuresEn />} />
          <Route path="/servicii/dare-luare-de-mita" element={<DareLuareDeMita />} />
          <Route path="/servicii/trafic-de-influenta" element={<TraficDeInfluenta />} />
          <Route path="/servicii/abuz-in-serviciu" element={<AbuzInServiciu />} />
          <Route path="/servicii/neglijenta-in-serviciu" element={<NeglijentaInServiciu />} />
          <Route path="/servicii/conflict-de-interese" element={<ConflictDeInterese />} />
          <Route path="/en/services/bribery-giving-and-taking" element={<BriberyGivingAndTakingEn />} />
          <Route path="/en/services/influence-peddling" element={<InfluencePeddlingEn />} />
          <Route path="/en/services/abuse-of-office" element={<AbuseOfOfficeEn />} />
          <Route path="/en/services/negligence-in-office" element={<NegligenceInOfficeEn />} />
          <Route path="/en/services/conflict-of-interest" element={<ConflictOfInterestEn />} />
          <Route path="/en/services/offenses-against-persons" element={<OffensesAgainstPersonsEn />} />
          <Route path="/en/services/police-prosecutor-questioning" element={<PoliceQuestioningEn />} />
          <Route path="/en/services/home-search" element={<HomeSearchEn />} />
          <Route path="/en/services/computer-search" element={<ComputerSearchEn />} />
          <Route path="/en/services/diicot-lawyer" element={<DiicotLawyerEn />} />
          <Route path="/en/services/dna-lawyer" element={<DnaLawyerEn />} />
          <Route path="/en/services/police-custody-24-hours" element={<PoliceCustody24HoursEn />} />
          <Route path="/en/services/pre-trial-detention" element={<PreTrialDetentionEn />} />
          <Route path="/en/services/judicial-control" element={<JudicialControlEn />} />
          <Route path="/en/services/house-arrest" element={<HouseArrestEn />} />
          <Route path="/en/services/international-criminal-law" element={<InternationalCriminalLawEn />} />
          <Route path="/en/services/extradition" element={<ExtraditionEn />} />
          <Route path="/en/services/european-arrest-warrant" element={<EuropeanArrestWarrantEn />} />
          <Route path="/en/services/interpol-red-notice" element={<InterpolRedNoticeEn />} />
          <Route path="/en/services/recognition-foreign-criminal-judgments" element={<RecognitionForeignCriminalJudgmentsEn />} />
          <Route path="/en/services/prisoner-transfer-to-romania" element={<PrisonerTransferToRomaniaEn />} />
          <Route path="/en/services/criminal-defense-foreigners" element={<CriminalDefenseForeignersEn />} />
          <Route path="/en/services/criminal-court-defense" element={<CriminalCourtDefenseEn />} />
          <Route path="/en/services/preliminary-chamber" element={<PreliminaryChamberEn />} />
          <Route path="/en/services/criminal-trial" element={<CriminalTrialEn />} />
          <Route path="/en/services/criminal-appeal" element={<CriminalAppealEn />} />
          <Route path="/en/services/plea-agreement" element={<PleaAgreementEn />} />
          <Route path="/en/services/simplified-criminal-procedure" element={<SimplifiedCriminalProcedureEn />} />
          <Route path="/en/services/appeal-in-cassation" element={<AppealInCassationEn />} />
          <Route path="/en/services/challenge-for-annulment" element={<ChallengeForAnnulmentEn />} />
          <Route path="/en/services/revision-criminal-judgment" element={<RevisionCriminalJudgmentEn />} />
          <Route path="/en/services/trial-in-absentia" element={<TrialInAbsentiaEn />} />
          <Route path="/en/services/criminal-sentence-enforcement" element={<CriminalSentenceEnforcementEn />} />
          <Route path="/en/services/parole" element={<ParoleEn />} />
          <Route path="/en/services/criminal-record-rehabilitation" element={<CriminalRecordRehabilitationEn />} />
          <Route path="/en/services/sentence-enforcement-challenge" element={<SentenceEnforcementChallengeEn />} />
          <Route path="/en/services/combined-sentences" element={<CombinedSentencesEn />} />
          <Route path="/en/services/postponement-of-sentence" element={<PostponementOfSentenceEn />} />
          <Route path="/en/services/interruption-of-sentence" element={<InterruptionOfSentenceEn />} />
          <Route path="/en/services/suspended-sentence" element={<SuspendedSentenceEn />} />
          <Route path="/en/services/sentence-enforcement-limitation" element={<SentenceEnforcementLimitationEn />} />
          <Route path="/en/services/revocation-of-suspended-sentence" element={<RevocationOfSuspendedSentenceEn />} />
          <Route path="/en/services/property-crimes" element={<PropertyCrimesEn />} />
          <Route path="/en/services/theft" element={<TheftEn />} />
          <Route path="/en/services/unauthorized-use-of-a-vehicle" element={<UnauthorizedUseOfAVehicleEn />} />
          <Route path="/en/services/robbery" element={<RobberyEn />} />
          <Route path="/en/services/breach-of-trust" element={<BreachOfTrustEn />} />
          <Route path="/en/services/receiving-stolen-goods" element={<ReceivingStolenGoodsEn />} />
          <Route path="/en/services/criminal-damage" element={<CriminalDamageEn />} />
          <Route path="/en/services/disturbance-of-possession" element={<DisturbanceOfPossessionEn />} />
          <Route path="/en/services/keeping-found-property" element={<KeepingFoundPropertyEn />} />
          <Route path="/en/services/fraudulent-management" element={<FraudulentManagementEn />} />
          <Route path="/en/services/criminal-law-consultation" element={<CriminalLawConsultationEn />} />
          <Route path="/en/services/second-opinion-criminal-case" element={<SecondOpinionCriminalCaseEn />} />
          <Route path="/en/services/witness-lawyer" element={<WitnessLawyerEn />} />
          <Route path="/en/services/juvenile-criminal-lawyer" element={<JuvenileCriminalLawyerEn />} />
          <Route path="/en/services/change-criminal-lawyer" element={<ChangeCriminalLawyerEn />} />
          <Route path="/en/services/criminal-case-file-access" element={<CriminalCaseFileAccessEn />} />
          <Route path="/en/services/criminal-complaint" element={<CriminalComplaintEn />} />
          <Route path="/en/services/evidence-requests-and-submissions" element={<EvidenceRequestsAndSubmissionsEn />} />
          <Route path="/en/services/online-criminal-law-consultation" element={<OnlineCriminalLawConsultationEn />} />
          <Route path="/en/services/corporate-criminal-defense" element={<CorporateCriminalDefenseEn />} />
          <Route path="/en/services/financial-crime" element={<FinancialCrimeEn />} />
          <Route path="/en/services/tax-evasion" element={<TaxEvasionEn />} />
          <Route path="/en/services/fraud-and-deception" element={<FraudAndDeceptionEn />} />
          <Route path="/en/services/embezzlement" element={<EmbezzlementEn />} />
          <Route path="/en/services/forgery-and-use-of-forgery" element={<ForgeryEn />} />
          <Route path="/en/services/fraudulent-bankruptcy" element={<FraudulentBankruptcyEn />} />
          <Route path="/en/services/computer-fraud" element={<ComputerFraudEn />} />
          <Route path="/en/services/eu-funds-fraud" element={<EuFundsFraudEn />} />
          <Route path="/en/services/corruption-and-public-office-offenses" element={<CorruptionPublicOfficeEn />} />
          <Route path="/en/services/crypto-asset-investigations" element={<CryptoInvestigationsEn />} />
          <Route path="/en/services/drug-offenses" element={<DrugOffensesEn />} />
          <Route path="/en/services/drug-possession-personal-use" element={<DrugPossessionPersonalUseEn />} />
          <Route path="/en/services/organized-crime-group" element={<OrganizedCrimeGroupEn />} />
          <Route path="/en/services/international-drug-trafficking" element={<InternationalDrugTraffickingEn />} />
          <Route path="/en/services/asset-freezing-order" element={<AssetFreezingOrderEn />} />
          <Route path="/en/services/confiscation" element={<ConfiscationEn />} />

          <Route path="/en/services/money-laundering-and-asset-concealment" element={<MoneyLaunderingEn />} />
          <Route path="/en/services/professional-negligence-and-malpractice" element={<MalpracticeEn />} />
          <Route path="/en/services/medical-malpractice-compensation" element={<MedicalMalpracticeCompensationEn />} />
          <Route path="/en/services/doctor-criminal-liability" element={<DoctorCriminalLiabilityEn />} />
          <Route path="/en/services/malpractice-committee" element={<MalpracticeCommitteeEn />} />
          <Route path="/en/services/medical-negligence-bodily-injury" element={<MedicalNegligenceBodilyInjuryEn />} />
          <Route path="/en/services/medical-negligence-manslaughter" element={<MedicalNegligenceManslaughterEn />} />
          <Route path="/en/services/complaint-college-of-physicians" element={<ComplaintCollegeOfPhysiciansEn />} />
          <Route path="/en/services/dental-malpractice" element={<DentalMalpracticeEn />} />
          <Route path="/en/services/road-traffic-offenses" element={<RoadTrafficEn />} />
          <Route path="/en/services/drunk-driving" element={<DrunkDrivingEn />} />
          <Route path="/en/services/drug-driving" element={<DrugDrivingEn />} />
          <Route path="/en/services/leaving-the-accident-scene" element={<LeavingAccidentSceneEn />} />
          <Route path="/en/services/refusal-to-provide-biological-samples" element={<RefusalBiologicalSamplesEn />} />
          <Route path="/en/services/driving-without-a-licence" element={<DrivingWithoutLicenceEn />} />
          <Route path="/en/services/road-accident-with-victims" element={<RoadAccidentWithVictimsEn />} />
          <Route path="/en/services/workplace-criminal-liability" element={<WorkplaceLiabilityEn />} />
          <Route path="/en/services/victim-representation-in-criminal-cases" element={<VictimRepresentationEn />} />
          <Route path="/en/services/road-accident-compensation" element={<RoadAccidentCompensationEn />} />
          <Route path="/en/services/bodily-injury-compensation" element={<BodilyInjuryCompensationEn />} />
          <Route path="/en/services/assault-and-bodily-injury" element={<AssaultAndBodilyInjuryEn />} />
          <Route path="/en/services/domestic-violence" element={<DomesticViolenceEn />} />
          <Route path="/en/services/unlawful-detention-and-threats" element={<UnlawfulDetentionAndThreatsEn />} />
          <Route path="/en/services/blackmail-and-harassment" element={<BlackmailAndHarassmentEn />} />
          <Route path="/en/services/rape-and-sexual-assault" element={<RapeAndSexualAssaultEn />} />
          <Route path="/en/services/homicide-and-manslaughter" element={<HomicideAndManslaughterEn />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
    </RouteErrorBoundary>

  );
}

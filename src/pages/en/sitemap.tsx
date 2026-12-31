import { Link } from "react-router-dom";
import { useEnglishSEO } from "@/hooks/useEnglishSEO";
import type { EnglishLists } from "@/lib/schema-en";
import { Home, Briefcase, Phone, User, FileText, Globe, Shield, Cookie } from "lucide-react";

const mainPages = [
  { url: "/en", title: "Homepage - Criminal Lawyer Bucharest", icon: Home },
  { url: "/en/about", title: "About - Attorney Bogdan Lamatic", icon: User },
  { url: "/en/contact", title: "Contact - Legal Consultations", icon: Phone },
  { url: "/en/blog", title: "Resources - Legal Articles", icon: FileText },
  { url: "/en/compensation-calculator", title: "Compensation Calculator", icon: FileText },
];

const services = [
  { url: "/en/services", title: "All services" },
  { url: "/en/services/criminal-investigation", title: "Criminal Investigation - Defense from the First Hour" },
  { url: "/en/services/preventive-measures", title: "Preventive Measures - Immediate Intervention" },
  { url: "/en/services/offenses-against-persons", title: "Offenses Against Persons - Criminal Defense" },
  { url: "/en/services/police-prosecutor-questioning", title: "Police and Prosecutor Questioning" },
  { url: "/en/services/home-search", title: "Home Search - Immediate Assistance" },
  { url: "/en/services/computer-search", title: "Computer Search - Phone, Laptop, Data" },
  { url: "/en/services/diicot-lawyer", title: "DIICOT Lawyer - Organised Crime" },
  { url: "/en/services/dna-lawyer", title: "DNA Lawyer - Corruption Cases" },
  { url: "/en/services/financial-crime", title: "Financial Crime - Legal Services" },
  { url: "/en/services/corruption-and-public-office-offenses", title: "Corruption and Public Office Offenses" },
  { url: "/en/services/bribery-giving-and-taking", title: "Bribery" },
  { url: "/en/services/influence-peddling", title: "Influence Peddling" },
  { url: "/en/services/abuse-of-office", title: "Abuse of Office" },
  { url: "/en/services/negligence-in-office", title: "Negligence in Office" },
  { url: "/en/services/conflict-of-interest", title: "Conflict of Interest" },
  { url: "/en/services/crypto-asset-investigations", title: "Crypto Asset Investigations" },
  { url: "/en/services/drug-offenses", title: "Drug Offenses - Legal Defense" },
  { url: "/en/services/money-laundering-and-asset-concealment", title: "Money Laundering and Asset Concealment" },
  { url: "/en/services/asset-freezing-order", title: "Asset Seizure" },
  { url: "/en/services/drunk-driving", title: "Drunk driving" },
  { url: "/en/services/drug-driving", title: "Drug driving" },
  { url: "/en/services/leaving-the-accident-scene", title: "Leaving the accident scene" },
  { url: "/en/services/refusal-to-provide-biological-samples", title: "Refusal to provide biological samples" },
  { url: "/en/services/driving-without-a-licence", title: "Driving without a licence" },
  { url: "/en/services/road-accident-with-victims", title: "Road accident with victims" },
  { url: "/en/services/confiscation", title: "Confiscation" },
  { url: "/en/services/road-accident-compensation", title: "Road accident compensation" },
  { url: "/en/services/bodily-injury-compensation", title: "Bodily injury compensation" },
  { url: "/en/services/assault-and-bodily-injury", title: "Assault and bodily harm" },
  { url: "/en/services/domestic-violence", title: "Domestic violence" },
  { url: "/en/services/unlawful-detention-and-threats", title: "Unlawful detention and threats" },
  { url: "/en/services/blackmail-and-harassment", title: "Blackmail and harassment" },
  { url: "/en/services/rape-and-sexual-assault", title: "Rape and sexual assault" },
  { url: "/en/services/homicide-and-manslaughter", title: "Homicide and manslaughter" },
  { url: "/en/services/professional-negligence-and-malpractice", title: "Professional Negligence and Malpractice" },
  { url: "/en/services/medical-malpractice-compensation", title: "Medical Malpractice Compensation" },
  { url: "/en/services/doctor-criminal-liability", title: "Doctor Criminal Liability" },
  { url: "/en/services/malpractice-committee", title: "Malpractice Committee" },
  { url: "/en/services/medical-negligence-bodily-injury", title: "Bodily Injury from Medical Negligence" },
  { url: "/en/services/medical-negligence-manslaughter", title: "Manslaughter from Medical Negligence" },
  { url: "/en/services/complaint-college-of-physicians", title: "Complaint to the College of Physicians" },
  { url: "/en/services/dental-malpractice", title: "Dental Malpractice" },
  { url: "/en/services/road-traffic-offenses", title: "Road Traffic Offenses" },
  { url: "/en/services/workplace-criminal-liability", title: "Workplace Criminal Liability" },
  { url: "/en/services/victim-representation-in-criminal-cases", title: "Victim Representation in Criminal Cases" },
  { url: "/en/services/tax-evasion", title: "Tax Evasion" },
  { url: "/en/services/fraud-and-deception", title: "Fraud and Deception" },
  { url: "/en/services/embezzlement", title: "Embezzlement" },
  { url: "/en/services/forgery-and-use-of-forgery", title: "Forgery and Use of Forgery" },
  { url: "/en/services/fraudulent-bankruptcy", title: "Fraudulent Bankruptcy" },
  { url: "/en/services/computer-fraud", title: "Computer Fraud" },
  { url: "/en/services/eu-funds-fraud", title: "EU Funds Fraud" },
  { url: "/en/services/drug-possession-personal-use", title: "Drug Possession for Personal Use" },
  { url: "/en/services/organized-crime-group", title: "Organized Crime Group" },
  { url: "/en/services/international-drug-trafficking", title: "International Drug Trafficking" },
  { url: "/en/services/police-custody-24-hours", title: "Police Custody 24 Hours" },
  { url: "/en/services/pre-trial-detention", title: "Pre-trial Detention" },
  { url: "/en/services/judicial-control", title: "Judicial Control" },
  { url: "/en/services/house-arrest", title: "House Arrest" },
  { url: "/en/services/international-criminal-law", title: "International criminal law" },
  { url: "/en/services/extradition", title: "Extradition" },
  { url: "/en/services/european-arrest-warrant", title: "European Arrest Warrant" },
  { url: "/en/services/interpol-red-notice", title: "INTERPOL Red Notices" },
  { url: "/en/services/recognition-foreign-criminal-judgments", title: "Recognition of foreign criminal judgments" },
  { url: "/en/services/prisoner-transfer-to-romania", title: "Prisoner transfer to Romania" },
  { url: "/en/services/criminal-defense-foreigners", title: "Criminal defense for foreign nationals" },
  { url: "/en/services/criminal-court-defense", title: "Criminal trials and appeals" },
  { url: "/en/services/preliminary-chamber", title: "Preliminary chamber" },
  { url: "/en/services/criminal-trial", title: "Trial at first instance" },
  { url: "/en/services/criminal-appeal", title: "Criminal appeal" },
  { url: "/en/services/plea-agreement", title: "Plea agreement" },
  { url: "/en/services/simplified-criminal-procedure", title: "Simplified trial procedure" },
  { url: "/en/services/appeal-in-cassation", title: "Appeal in cassation" },
  { url: "/en/services/challenge-for-annulment", title: "Challenge for annulment" },
  { url: "/en/services/revision-criminal-judgment", title: "Revision of a criminal judgment" },
  { url: "/en/services/trial-in-absentia", title: "Reopening a trial in absentia" },
  { url: "/en/services/criminal-sentence-enforcement", title: "Sentence enforcement and rehabilitation" },
  { url: "/en/services/parole", title: "Parole and conditional release" },
  { url: "/en/services/criminal-record-rehabilitation", title: "Criminal record rehabilitation" },
  { url: "/en/services/sentence-enforcement-challenge", title: "Challenging enforcement" },
  { url: "/en/services/combined-sentences", title: "Combining prison sentences" },
  { url: "/en/services/postponement-of-sentence", title: "Postponement of a prison sentence" },
  { url: "/en/services/interruption-of-sentence", title: "Interruption of a prison sentence" },
  { url: "/en/services/suspended-sentence", title: "Suspended sentences and probation" },
  { url: "/en/services/sentence-enforcement-limitation", title: "Time limits for enforcing a sentence" },
  { url: "/en/services/revocation-of-suspended-sentence", title: "Revocation of a suspended sentence" },
  { url: "/en/services/property-crimes", title: "Property crimes" },
  { url: "/en/services/theft", title: "Theft and aggravated theft" },
  { url: "/en/services/unauthorized-use-of-a-vehicle", title: "Taking a vehicle without consent" },
  { url: "/en/services/robbery", title: "Robbery and aggravated robbery" },
  { url: "/en/services/breach-of-trust", title: "Criminal breach of trust" },
  { url: "/en/services/receiving-stolen-goods", title: "Receiving stolen goods" },
  { url: "/en/services/criminal-damage", title: "Criminal damage to property" },
  { url: "/en/services/disturbance-of-possession", title: "Unlawful occupation of land" },
  { url: "/en/services/keeping-found-property", title: "Keeping found property" },
  { url: "/en/services/fraudulent-management", title: "Fraudulent management of assets" },
  { url: "/en/services/criminal-law-consultation", title: "Criminal law consultations and legal assistance" },
  { url: "/en/services/second-opinion-criminal-case", title: "Second opinion on a criminal case" },
  { url: "/en/services/witness-lawyer", title: "Legal advice for witnesses" },
  { url: "/en/services/juvenile-criminal-lawyer", title: "Legal assistance for minors" },
  { url: "/en/services/change-criminal-lawyer", title: "Changing your criminal lawyer" },
  { url: "/en/services/criminal-case-file-access", title: "Case file access and review" },
  { url: "/en/services/criminal-complaint", title: "Drafting a criminal complaint" },
  { url: "/en/services/evidence-requests-and-submissions", title: "Evidence requests and written submissions" },
  { url: "/en/services/online-criminal-law-consultation", title: "Online criminal law consultation" },
  { url: "/en/services/corporate-criminal-defense", title: "Criminal defense for companies" },
];

const romanianPages = [
  { url: "/", title: "Pagina Principală - Avocat Penal București" },
  { url: "/servicii", title: "Toate serviciile" },
  { url: "/despre-mine", title: "Despre Mine - Avocat Bogdan Lamatic" },
  { url: "/contact", title: "Contact - Consultații Juridice" },
  { url: "/blog", title: "Resurse - Articole Juridice" },
  { url: "/calculator-despagubiri", title: "Calculator Despăgubiri" },
  { url: "/harta-site", title: "Harta site" },
];

const legalPages = [
  { url: "/en/terms-and-conditions", title: "Terms and Conditions", icon: FileText },
  { url: "/en/gdpr", title: "GDPR - Data Protection", icon: Shield },
  { url: "/en/cookie-policy", title: "Cookie Policy", icon: Cookie },
  { url: "/termeni-si-conditii", title: "Termeni și Condiții", icon: FileText },
  { url: "/gdpr", title: "GDPR - Protecția Datelor", icon: Shield },
  { url: "/politica-cookies", title: "Politica de Cookies", icon: Cookie },
];

/** Every link the page shows, in visible order; the schema ItemList is built from it. */
const sitemapLists: EnglishLists = {
  sitemap: [...mainPages, ...services, ...romanianPages, ...legalPages].map((page) => [page.url, page.title] as const),
};

export default function SitemapEn() {
  useEnglishSEO("/en/sitemap", {
    keywords: "sitemap criminal lawyer bucharest",
    locale: "en_GB",
    title: "Sitemap | Criminal Lawyer Bucharest - All Website Pages",
    description:
      "Complete sitemap of the criminal lawyer Bucharest website. Quickly find all legal services, contact details and available resources.",
    canonical: "/en/sitemap",
    alternates: { ro: "/harta-site", en: "/en/sitemap", xDefault: "/harta-site" },
  }, sitemapLists);

  return (
    <div className="min-h-screen bg-hero text-hero-foreground">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12">
        <header className="text-center mb-12">
          <h1 className="text-2xl font-semibold mb-4">Sitemap</h1>
          <p className="text-xl text-hero-foreground/90 max-w-3xl mx-auto">
            Complete map of the avocatpenalbucuresti.ro website
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <section className="space-y-8">
            <div className="bg-hero-foreground/5 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Home className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-semibold">Main Pages</h2>
                <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-medium">Top Priority</span>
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

            <div className="bg-hero-foreground/5 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-semibold">Criminal Law Services</h2>
                <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-medium">Top Priority</span>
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

          <section className="space-y-8">
            <div className="bg-hero-foreground/3 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="h-6 w-6 text-accent/80" />
                <h2 className="text-2xl font-semibold">Pagini în română</h2>
                <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm font-medium">Medium Priority</span>
              </div>
              <ul className="space-y-2">
                {romanianPages.map((page) => (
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

            <div className="bg-hero-foreground/2 rounded-lg p-6 border border-hero-foreground/10">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="h-6 w-6 text-muted-foreground" />
                <h2 className="text-2xl font-semibold">Legal Information</h2>
                <span className="bg-muted text-muted-foreground px-2 py-1 rounded text-sm font-medium">Low Priority</span>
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
            Total pages: {mainPages.length + services.length + romanianPages.length + legalPages.length}
          </p>
          <p className="text-hero-foreground/60 mt-2">
            For legal consultations, contact{" "}
            <Link to="/en/contact" className="text-accent hover:underline">
              Attorney Bogdan Lamatic
            </Link>
          </p>
        </footer>
      </div>
    </div>
  );
}

import { useServiceSEO } from "@/hooks/useServiceSEO";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { roServiceGroups } from "@/lib/serviceGroups";
import { CTA_CLASS } from "@/lib/cta";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import GoogleReviewStars from "@/components/services/GoogleReviewStars";
import WhatsAppDocsCta from "@/components/services/WhatsAppDocsCta";

const TITLE = "Servicii avocat penal București - av. Bogdan Lamatic";
const DESCRIPTION =
  "Servicii de avocat penal în București: urmărire penală, măsuri preventive, criminalitate economică, corupție, spălare de bani, crypto, droguri, infracțiuni rutiere, malpraxis, accidente de muncă și reprezentarea victimelor.";

const MAIN_SERVICE_PATHS = new Set([
  "/servicii/urmarire-penala",
  "/servicii/masuri-preventive",
  "/servicii/criminalitate-economica",
  "/servicii/infractiuni-de-coruptie-si-fapte-legate-de-exercitarea-functiei-publice",
  "/servicii/spalare-de-bani-si-ascundere-de-bunuri",
  "/servicii/investigatii-privind-activele-cripto",
  "/servicii/drept-penal-international",
  "/servicii/cauze-penale-privind-droguri",
  "/servicii/infractiuni-rutiere-cu-victime",
  "/servicii/infractiuni-contra-persoanei",
  "/servicii/neglijenta-profesionala-si-malpraxis",
  "/servicii/raspundere-penala-incidente-locul-de-munca",
  "/servicii/reprezentarea-victimelor-in-procese-penale",
]);

function CallCta({ label = "Discută cu avocatul" }: { label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button asChild variant="premium" size="lg" className={CTA_CLASS} aria-label={`${label} - avocat Bogdan Lamatic`}>
        <a href="tel:+40745506443">
          <Phone className="mr-2 h-4 w-4" /> {label}
        </a>
      </Button>
    </div>
  );
}

export default function ServiciiPage() {
  const filteredGroups = roServiceGroups
    .map((group) => ({ ...group, cards: group.cards.filter((card) => MAIN_SERVICE_PATHS.has(card.to)) }))
    .filter((group) => group.cards.length > 0);

  useServiceSEO({
    canonical: "/servicii",
    locale: "ro_RO",
    title: TITLE,
    description: DESCRIPTION,
    keywords: "servicii avocat penal",
    robotsDirectives: "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
    alternates: { ro: "/servicii", en: "/en/services", xDefault: "/servicii" },
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14">
        <div className="flex flex-col">
        <Breadcrumb className="order-last mt-5 md:order-first md:mt-0 md:mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Acasă</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Servicii</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Hero */}
        <section className="mb-12 md:mb-16">

          <h1 className="text-2xl font-semibold mb-4">Servicii avocat drept penal în București</h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Ofer asistență și reprezentare în dosare penale complexe, ca{" "}
            <Link to="/" className="text-muted-foreground underline underline-offset-2 transition-colors hover:text-accent">
              avocat penal în București
            </Link>
            , de la audieri, reținere și arest preventiv până la cauze DIICOT, criminalitate economică, corupție, infracțiuni rutiere și reprezentarea victimelor.
          </p>

          <LawyerBioBlock path="/servicii" lang="ro" className="mt-5" />
          <GoogleReviewStars lang="ro" className="mt-3" />
          <div className="mt-5">
            <CallCta label="Sună-mă acum!" />
          </div>
        </section>
        </div>

        {/* Service groups */}
        <div className="space-y-14 md:space-y-20">
          {filteredGroups.map((group, groupIndex) => (
            <section key={group.id}>
              <h2 className="text-xl md:text-2xl font-semibold mb-6">
                {group.title}
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.cards.map((card, cardIndex) => {
                  // A flagged last card that would sit alone on its row spans the row.
                  const isLast = card.wideWhenAlone && cardIndex === group.cards.length - 1;
                  const aloneOnTwo = isLast && group.cards.length % 2 === 1;
                  const aloneOnThree = isLast && group.cards.length % 3 === 1;
                  const spanClass = `${aloneOnTwo ? "sm:col-span-2" : ""} ${aloneOnThree ? "lg:col-span-3" : "lg:col-span-1"}`;
                  const listClass = `${aloneOnTwo ? "sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2.5 sm:space-y-0" : ""} ${
                    aloneOnThree ? "lg:grid lg:grid-cols-2 lg:gap-x-6 lg:gap-y-2.5 lg:space-y-0" : aloneOnTwo ? "lg:block lg:space-y-2.5" : ""
                  }`;
                  return (
                  <GlowCard key={card.to} customSize borderPx={1} blackBg borderRunner noShadow className={`w-full h-full hover:border-accent transition-colors ${spanClass}`}>
                    <article className="flex flex-col h-full text-hero-foreground">
                      <h3 className="text-lg font-semibold leading-snug mb-3">
                        {card.title}
                      </h3>
                      <p className="text-sm text-hero-foreground/80 leading-relaxed">{card.description}</p>
                      <ul className={`mt-4 space-y-2.5 text-sm text-hero-foreground/90 ${listClass}`}>
                        {card.subServices.map((sub) => (
                          <li key={sub.label} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {sub.to ? (
                              <Link
                                to={sub.to}
                                className="group inline-flex items-center gap-1 text-hero-foreground underline underline-offset-2 transition-colors hover:text-accent"
                              >
                                {sub.label}
                                <ArrowRight className="h-3 w-3 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            ) : (
                              <span>{sub.label}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={card.to}
                        className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:underline hover:underline-offset-2"
                      >
                        {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </article>
                  </GlowCard>
                  );
                })}
              </div>
              {groupIndex === 0 && (
                <div className="mt-6 flex justify-start">
                  <WhatsAppDocsCta lang="ro" />
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Final CTA */}
        <section className="mt-16 md:mt-20 rounded-2xl border border-border bg-muted/40 p-6 md:p-10 text-center">
          <h2 className="text-xl md:text-2xl font-semibold mb-3">Nu știi în ce categorie se încadrează situația ta?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Fiecare caz este diferit. Sună-mă direct și îți spun în câteva minute cum te pot ajuta și care este cea mai bună strategie pentru tine.
          </p>
          <div className="flex justify-center">
            <CallCta label="Sună avocatul" />
          </div>
        </section>
      </div>
    </div>
  );
}

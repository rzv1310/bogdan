
import { useEnglishSEO } from "@/hooks/useEnglishSEO";
import { CTA_CLASS } from "@/lib/cta";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import type { EnglishLists } from "@/lib/schema-en";
import { enServiceGroups } from "@/lib/serviceGroups";

const TITLE = "Criminal Law Services Bucharest - Attorney Bogdan Lamatic";
const DESCRIPTION =
  "Criminal defense services in Bucharest: financial crime, corruption, money laundering, crypto investigations, drug offenses, road traffic offenses, malpractice, workplace accidents and victim representation.";

const MAIN_SERVICE_PATHS = new Set([
  "/en/services/criminal-investigation",
  "/en/services/preventive-measures",
  "/en/services/criminal-court-defense",
  "/en/services/international-criminal-law",
  "/en/services/criminal-sentence-enforcement",
  "/en/services/criminal-law-consultation",
  "/en/services/financial-crime",
  "/en/services/corruption-and-public-office-offenses",
  "/en/services/money-laundering-and-asset-concealment",
  "/en/services/crypto-asset-investigations",
  "/en/services/drug-offenses",
  "/en/services/road-traffic-offenses",
  "/en/services/offenses-against-persons",
  "/en/services/property-crimes",
  "/en/services/professional-negligence-and-malpractice",
  "/en/services/workplace-criminal-liability",
  "/en/services/victim-representation-in-criminal-cases",
]);

function CallCta({ label = "Talk to the attorney" }: { label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button asChild variant="premium" size="lg" className={CTA_CLASS} aria-label={`${label} - attorney Bogdan Lamatic`}>
        <a href="tel:+40745506443">
          <Phone className="mr-2 h-4 w-4" /> {label}
        </a>
      </Button>
    </div>
  );
}

const filteredGroups = enServiceGroups
  .map((group) => ({ ...group, cards: group.cards.filter((card) => MAIN_SERVICE_PATHS.has(card.to)) }))
  .filter((group) => group.cards.length > 0);

/** Service pages in the order the cards link to them; the schema ItemList is built from it. */
const serviceLists: EnglishLists = {
  services: [
    ...new Set(
      filteredGroups.flatMap((group) =>
        group.cards.flatMap((card) => {
          const links = card.subServices.flatMap((sub) => (sub.to ? [sub.to] : []));
          return card.cta ? [...links, card.to] : [card.to, ...links];
        }),
      ),
    ),
  ],
};

export default function EnServicesPage() {
  useEnglishSEO("/en/services", {
    canonical: "/en/services",
    locale: "en_GB",
    title: TITLE,
    description: DESCRIPTION,
    keywords: "criminal law services romania",
    robotsDirectives: "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
    alternates: { ro: "/servicii", en: "/en/services", xDefault: "/servicii" },
  }, serviceLists);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14">
        <div className="flex flex-col">
        <Breadcrumb className="order-last mt-5 md:order-first md:mt-0 md:mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/en">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Services</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Hero */}
        <section className="mb-12 md:mb-16">

          <h1 className="text-2xl font-semibold mb-4">Criminal law services in Bucharest</h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Assistance and representation in complex criminal cases, from hearings, detention and preventive arrest to DIICOT cases, economic crime, corruption, road traffic offenses and victim representation.
          </p>
          <div className="mt-6">
            <CallCta />
          </div>
        </section>
        </div>

        {/* Service groups */}
        <div className="space-y-14 md:space-y-20">
          {filteredGroups.map((group) => (
            <section key={group.id}>
              <h2 className="text-xl md:text-2xl font-semibold mb-6">
                {group.title}
              </h2>
              <div className={`grid gap-5 sm:grid-cols-2 ${group.id === "urgent" ? "" : "lg:grid-cols-3"}`}>
                {group.cards.map((card, cardIndex) => {
                  const twoColumns = group.id === "urgent";
                  // A flagged last card that would sit alone on its row spans the row.
                  const isLast = card.wideWhenAlone && cardIndex === group.cards.length - 1;
                  const aloneOnTwo = isLast && group.cards.length % 2 === 1;
                  const aloneOnThree = isLast && !twoColumns && group.cards.length % 3 === 1;
                  const spanClass = card.fullRow ? "sm:col-span-2 lg:col-span-3" : `${aloneOnTwo ? "sm:col-span-2" : ""} ${aloneOnThree ? "lg:col-span-3" : aloneOnTwo && twoColumns ? "lg:col-span-2" : "lg:col-span-1"}`;
                  const listClass = card.fullRow ? "sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2.5 sm:space-y-0" : `${aloneOnTwo ? "sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2.5 sm:space-y-0" : ""} ${
                    aloneOnThree ? "lg:grid lg:grid-cols-2 lg:gap-x-6 lg:gap-y-2.5 lg:space-y-0" : aloneOnTwo && !twoColumns ? "lg:block lg:space-y-2.5" : ""
                  }`;
                  return (
                  <GlowCard key={card.to} customSize borderPx={1} blackBg borderRunner noShadow className={`w-full h-full hover:border-accent transition-colors ${spanClass}`}>
                    <article className="flex flex-col h-full text-hero-foreground">
                      <h3 className="text-lg font-semibold leading-snug mb-3">
                        {card.cta ? (
                          card.title
                        ) : (
                          <Link to={card.to} className="underline underline-offset-2 transition-colors hover:text-accent">
                            {card.title}
                          </Link>
                        )}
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
                      {card.cta && (
                        <Link
                          to={card.to}
                          className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:underline hover:underline-offset-2"
                        >
                          {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </article>
                  </GlowCard>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Final CTA */}
        <section className="mt-16 md:mt-20 rounded-2xl border border-border bg-muted/40 p-6 md:p-10 text-center">
          <h2 className="text-xl md:text-2xl font-semibold mb-3">Not sure which category fits your situation?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Every case is different. Call me directly and I will tell you in a few minutes how I can help and what the best strategy is for you.
          </p>
          <div className="flex justify-center">
            <CallCta label="Call the attorney" />
          </div>
        </section>
      </div>
    </div>
  );
}

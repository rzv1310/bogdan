import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { ServiceHeroCta } from "@/components/services/ServiceHeroCta";
import { useEnglishSEO } from "@/hooks/useEnglishSEO";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

import RelatedServices from "@/components/RelatedServices";
import ServiceSubServices from "@/components/services/ServiceSubServices";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import ServiceFaq from "@/components/services/ServiceFaq";
export default function VictimRepresentationEn() {
  useEnglishSEO("/en/services/victim-representation-in-criminal-cases", {
    keywords: "victim representation lawyer romania, civil party criminal case, injured party attorney",
    title: "Personal Injury Lawyer Bucharest, Romania | Bogdan Lamatic",
    description: "Compensation for traffic accidents and bodily harm.",
    alternates: { en: "/en/services/victim-representation-in-criminal-cases", ro: "/servicii/reprezentarea-victimelor-in-procese-penale" , xDefault: "/servicii/reprezentarea-victimelor-in-procese-penale"},
    locale: "en_US",
    canonical: "/en/services/victim-representation-in-criminal-cases",
  });

  return (
    <>

      <section className="mx-auto max-w-6xl px-4 md:px-6 py-8">
      <div className="flex flex-col">
        <Breadcrumb className="order-last mt-5 mb-5 md:order-first md:mt-0 md:mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/en">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/en/services">Services</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Representation of victims in criminal proceedings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl font-semibold mb-4">Personal Injury Lawyer in Bucharest, Romania</h1>

        <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
          <p className="text-foreground">
            <span className="block"><strong>As the victim of a crime, the first days matter most.</strong></span>
            <span className="block">The criminal complaint, joining the case as a civil party in time and the medical evidence gathered from the start can decide whether you obtain full compensation or lose that right for good.</span>
          </p>
        </div>

        <ServiceHeroCta lang="en" ariaLabel="Call now for a victim case consultation" />

        <LawyerBioBlock path="/en/services/victim-representation-in-criminal-cases" lang="en" />
      </div>

        <ServiceSubServices path="/en/services/victim-representation-in-criminal-cases" lang="en" />

        {/* Cases I take */}
        <Card className="mt-12 md:mt-14 border-accent">
          <CardHeader>
            <h2 className="text-2xl font-semibold leading-none tracking-tight">Cases I take</h2>
          </CardHeader>
          <CardContent className="text-base leading-relaxed space-y-3">
            <ol className="list-decimal pl-6 space-y-3">
              <li>
                <strong>Road accidents (RCA/CASCO, injuries, death).</strong> Coordination of the criminal investigation and civil action
                for victims and families: establishing liability, civil party, damage quantification, negotiation with the
                insurer under Romanian law.
              </li>
              <li>
                <strong>Bodily injury and assault.</strong> Cases concerning assault and battery and bodily injury - including aggravated
                forms or situations where prosecution is ex officio under recent amendments.
              </li>
              <li>
                <strong>Negligent injury / negligent homicide.</strong> Representation of victims (or families) - often related to traffic
                rules; careful medico-legal assessment and correlation with evidence.
              </li>
              <li>
                <strong>Work accidents / employer liability.</strong> Both criminal and civil limbs (damages, lost income, care, full repair).
              </li>
            </ol>
            <p>
              If you are visiting Romania and need to leave soon, see{" "}
              <Link to="/en/services/criminal-defense-foreigners" className="text-primary underline hover:text-primary/80">
                legal assistance for foreign nationals
              </Link>{" "}
              for the steps we can take before you travel.
            </p>
            <p>
              If a fence was taken down and someone occupied part of your plot, document the <Link to="/en/services/criminal-damage" className="text-primary underline hover:text-primary/80">damage to the fence</Link> separately from the <Link to="/en/services/disturbance-of-possession" className="text-primary underline hover:text-primary/80">occupation of the land</Link>.
            </p>
            <p>
              If you have yet to report the incident, I can help you <Link to="/en/services/criminal-complaint" className="text-primary underline hover:text-primary/80">prepare a criminal complaint in Romanian</Link>.
            </p>
          </CardContent>
        </Card>

        {/* Method of work */}
        <Card className="mt-8 border-accent">
          <CardHeader>
            <h2 className="text-2xl font-semibold leading-none tracking-tight">How I help | Method of work</h2>
          </CardHeader>
          <CardContent className="text-base leading-relaxed space-y-4">
            <div>
              <p>
                <strong>A) Quick factual-legal assessment.</strong> Review of medical documents, Police reports, witness statements,
                imaging, invoices/receipts to fix causality and proper legal framing.
              </p>
            </div>
            <div>
              <p>
                <strong>B) Dual procedural strategy.</strong>
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>
                  <strong>Criminal:</strong> complaints/evidence requests, medico-legal and accident reconstruction expert reports, full use
                  of victim rights.
                </li>
                <li>
                  <strong>Civil:</strong> civil party in the criminal case or separate action; rigorous quantification of material and moral
                  damages based on evidence.
                </li>
              </ul>
            </div>
            <div>
              <p>
                <strong>C) Negotiation with the insurer.</strong> Opening and following the claim file under Romanian law; negotiating the
                most advantageous solution (direct payment/settlement).
              </p>
            </div>
            <div>
              <p>
                <strong>D) Court representation.</strong> Full advocacy for integral reparation with support for technical/medico-legal
                evidence.
              </p>
            </div>
            <p>
              If the court awards less than you claimed, I check the ruling and your right to <Link to="/en/services/criminal-appeal" className="text-primary underline hover:text-primary/80">appeal the civil part of the judgment</Link>.
            </p>
            <p>
              If someone refuses to return an item you entrusted to them, the <Link to="/en/services/breach-of-trust" className="text-primary underline hover:text-primary/80">breach of trust complaint form</Link> can help you organize the dates and supporting records.
            </p>
          </CardContent>
        </Card>

        <ServiceFaq
          title="Frequently asked questions"
          ordered
          items={[
            {
              q: "Is a criminal trial mandatory to obtain compensation?",
              a: "Not necessarily. You can seek compensation as a civil party in the criminal trial or separately, in civil court - we choose the optimal strategy for time and result.",
            },
            {
              q: "What deadlines apply?",
              a: "Deadlines depend on the nature of the act (criminal/civil) and the applicable limitation periods; in road accidents we act quickly and notify the insurer promptly.",
            },
            {
              q: "What does it mean that \"the insurer pays\"?",
              a: "In road accidents, the RCA insurer covers the proven damage of third parties; the insurer has clear obligations for ascertainment and settlement of claims.",
            },
            {
              q: "Can I participate actively in the criminal investigation?",
              a: "Yes. As an injured person/civil party you can consult the file, make requests and question witnesses/experts (under the law).",
            },
          ]}
        />

        {/* Contact */}
        <Card className="mt-8 border-accent">
          <CardHeader>
            <h3 className="text-xl font-semibold leading-none tracking-tight">Contact | Initial evaluation</h3>
          </CardHeader>
          <CardContent className="text-base leading-relaxed space-y-2">
            <p>
              I offer an initial evaluation and action plan (evidence, legal framing, steps). Based in Bucharest, working
              nationwide.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild variant="premium" className="relative overflow-hidden border border-hero-foreground after:content-[''] after:absolute after:inset-[2px] after:rounded-md after:border after:border-hero-foreground after:pointer-events-none">
                <a href="tel:+40745506443"><Phone className="mr-2 h-4 w-4" /> Call now</a>
              </Button>
            </div>
          </CardContent>
        </Card>
        <RelatedServices current="/en/services/victim-representation-in-criminal-cases" lang="en" />

      </section>
    </>
  );
}

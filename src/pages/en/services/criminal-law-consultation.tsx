import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { CTA_CLASS } from "@/lib/cta";
import { useEnglishSEO } from "@/hooks/useEnglishSEO";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { ServiceHeroCta } from "@/components/services/ServiceHeroCta";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import WhatsAppDocsCta from "@/components/services/WhatsAppDocsCta";
import ServiceFaq from "@/components/services/ServiceFaq";
import ContentBlocks, { Inline } from "@/components/services/ContentBlocks";
import {
  SE_BIO,
  SE_CALL_LABEL,
  SE_CONTACT_NOTE,
  SE_CONTACT_PAGE,
  SE_FAQ_TITLE,
  SE_HERO_NOTE,
  SE_PROFILE_PATH,
  SE_RESOURCES_NOTE,
  SE_RESOURCES_TITLE,
  SE_WHATSAPP_LABEL,
} from "@/lib/sentenceEnforcement";
import { CON_EN_GROUPED_SECTION, conEnPillar as page } from "@/lib/consultations";

export default function CriminalLawConsultationEn() {
  useEnglishSEO(page.path, {
    canonical: page.path,
    locale: "en_GB",
    title: page.title,
    description: page.description,
    keywords: null,
    alternates: { ro: page.roPath, en: page.path, xDefault: page.roPath },
    robotsDirectives: "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  });

  return (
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
              <BreadcrumbPage>{page.label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl font-semibold mb-4">{page.h1}</h1>

        <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
          <p className="text-foreground">
            {page.intro.map((line, index) => (
              <span className="block" key={index}>
                {index === 0 ? (
                  <strong>
                    <Inline segments={line} />
                  </strong>
                ) : (
                  <Inline segments={line} />
                )}
              </span>
            ))}
          </p>
        </div>

        <ServiceHeroCta lang="en" note={SE_HERO_NOTE} reviews={false} />

        <LawyerBioBlock path={page.path} lang="en" profileTo={SE_PROFILE_PATH} text={SE_BIO} />
      </div>

      {page.sections.map((section) => {
        const grouped = section.h2 === CON_EN_GROUPED_SECTION;
        return (
          <Card key={section.h2} className={`mt-12 md:mt-16 border-accent${grouped ? " bg-[#faf0e6]" : ""}`}>
            <CardHeader className="pb-3">
              <h2 className="text-2xl font-semibold leading-none tracking-tight">
                {section.h2}
              </h2>
            </CardHeader>
            <CardContent className="text-base leading-relaxed space-y-3 pb-5">
              <ContentBlocks blocks={section.blocks} />
              {section.subsections.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.subsections.map((sub, index) => (
                    <div key={sub.h3} className={`flex flex-col space-y-2 rounded-lg border border-accent px-5 py-4${
                        index === section.subsections.length - 1 && index % 2 === 0 ? " sm:col-span-2" : ""
                      }`}>
                      <h3 className="text-lg font-semibold">{sub.h3}</h3>
                      <ContentBlocks blocks={sub.blocks} />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}

      <ServiceFaq
        title={SE_FAQ_TITLE}
        accordion
        items={page.faq.map((item) => ({ q: item.q, a: <p><Inline segments={item.a} /></p> }))}
      />

      <Card className="mt-12 md:mt-16 border-accent">
        <CardHeader className="pb-3">
          <h2 className="text-xl font-semibold leading-none tracking-tight">{page.contactTitle}</h2>
        </CardHeader>
        <CardContent className="text-base leading-relaxed space-y-2 pb-5">
          <p>
            <Inline segments={page.contact} />
          </p>
          <p>{SE_CONTACT_NOTE}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild variant="premium" className={CTA_CLASS}>
              <a href="tel:+40745506443">
                <Phone className="mr-2 h-4 w-4" /> {SE_CALL_LABEL}
              </a>
            </Button>
            <WhatsAppDocsCta lang="en" label={SE_WHATSAPP_LABEL} />
            <Button asChild variant="outline">
              <Link to={SE_CONTACT_PAGE.to}>{SE_CONTACT_PAGE.label}</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-12 md:mt-16 border-accent">
        <CardHeader className="pb-3">
          <h2 className="text-2xl font-semibold leading-none tracking-tight">{SE_RESOURCES_TITLE}</h2>
        </CardHeader>
        <CardContent className="text-base leading-relaxed pb-5">
          <ul className="list-disc pl-6 space-y-2">
            {page.resources.map((resource) => (
              <li key={resource.href}>
                <a href={resource.href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  {resource.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">{SE_RESOURCES_NOTE}</p>
        </CardContent>
      </Card>
    </section>
  );
}

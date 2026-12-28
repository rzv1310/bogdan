import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { CTA_CLASS } from "@/lib/cta";
import { useEnglishSEO } from "@/hooks/useEnglishSEO";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { ServiceHeroCta } from "@/components/services/ServiceHeroCta";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import WhatsAppDocsCta from "@/components/services/WhatsAppDocsCta";
import ServiceFaq from "@/components/services/ServiceFaq";
import ContentBlocks, { Inline } from "@/components/services/ContentBlocks";
import {
  iclPillar as page,
  ICL_BEIGE_SECTIONS,
  ICL_CALL_LABEL,
  ICL_CONTACT_NOTE,
  ICL_CONTACT_TITLE,
  ICL_EMAIL_LABEL,
  ICL_FAQ_TITLE,
  ICL_HERO_NOTE,
  ICL_RESOURCES_NOTE,
  ICL_RESOURCES_TITLE,
  ICL_WHATSAPP_LABEL,
} from "@/lib/internationalCriminalLaw";

export default function InternationalCriminalLawEn() {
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
              <span className="block" key={line}>
                {index === 0 ? <strong>{line}</strong> : line}
              </span>
            ))}
          </p>
        </div>

        <ServiceHeroCta lang="en" note={ICL_HERO_NOTE} reviews={false} />

        <LawyerBioBlock path={page.path} lang="en" />
      </div>

      {page.sections.map((section) => (
        <Card key={section.h2} className={`mt-12 md:mt-16 border-accent${ICL_BEIGE_SECTIONS.includes(section.h2) ? " bg-[#faf0e6]" : ""}`}>
          <CardHeader className="pb-3">
            <h2 className="text-2xl font-semibold leading-none tracking-tight">{section.h2}</h2>
          </CardHeader>
          <CardContent className="text-base leading-relaxed space-y-3 pb-5">
            <ContentBlocks blocks={section.blocks} />
            {section.subsections.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {section.subsections.map((sub) => (
                  <div key={sub.h3} className="flex flex-col space-y-2 rounded-lg border border-accent px-5 py-4">
                    <h3 className="text-lg font-semibold">{sub.h3}</h3>
                    <ContentBlocks blocks={sub.blocks} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      <ServiceFaq
        title={ICL_FAQ_TITLE}
        ordered
        items={page.faq.map((item) => ({ q: item.q, a: <p><Inline segments={item.a} /></p> }))}
      />

      <Card className="mt-12 md:mt-16 border-accent">
        <CardHeader className="pb-3">
          <h2 className="text-xl font-semibold leading-none tracking-tight">{ICL_CONTACT_TITLE}</h2>
        </CardHeader>
        <CardContent className="text-base leading-relaxed space-y-2 pb-5">
          <p>
            <Inline segments={page.contact} />
          </p>
          <p>{ICL_CONTACT_NOTE}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild variant="premium" className={CTA_CLASS}>
              <a href="tel:+40745506443">
                <Phone className="mr-2 h-4 w-4" /> {ICL_CALL_LABEL}
              </a>
            </Button>
            <WhatsAppDocsCta lang="en" label={ICL_WHATSAPP_LABEL} />
            <Button asChild variant="outline">
              <a href="mailto:contact@avocatpenalbucuresti.ro">{ICL_EMAIL_LABEL}</a>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-12 md:mt-16 border-accent">
        <CardHeader className="pb-3">
          <h2 className="text-2xl font-semibold leading-none tracking-tight">{ICL_RESOURCES_TITLE}</h2>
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
          <p className="mt-4 text-sm text-muted-foreground">{ICL_RESOURCES_NOTE}</p>
        </CardContent>
      </Card>
    </section>
  );
}

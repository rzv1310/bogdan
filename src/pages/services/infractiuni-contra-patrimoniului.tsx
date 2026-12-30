import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { CTA_CLASS } from "@/lib/cta";
import { useServiceSEO } from "@/hooks/useServiceSEO";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { ServiceHeroCta } from "@/components/services/ServiceHeroCta";
import RelatedServices from "@/components/RelatedServices";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import WhatsAppDocsCta from "@/components/services/WhatsAppDocsCta";
import ServiceFaq from "@/components/services/ServiceFaq";
import ContentBlocks, { Inline } from "@/components/services/ContentBlocks";
import {
  AI_CONTACT_NOTE,
  AI_PROFILE_PATH,
  AI_RESOURCES_TITLE,
  AI_WHATSAPP_LABEL,
} from "@/lib/aparareInstanta";
import { EP_BIO } from "@/lib/executarePedepse";
import { roToEn } from "@/lib/routeMap";
import { PAT_GROUPED_SECTION, PAT_RESOURCES_NOTE, patPillar as page } from "@/lib/patrimoniu";

export default function InfractiuniContraPatrimoniului() {
  useServiceSEO({
    canonical: page.path,
    locale: "ro_RO",
    title: page.title,
    description: page.description,
    keywords: null,
    alternates: { ro: page.path, en: roToEn[page.path], xDefault: page.path },
    robotsDirectives: "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  });

  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-8">
      <div className="flex flex-col">
        <Breadcrumb className="order-last mt-5 mb-5 md:order-first md:mt-0 md:mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Acasă</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/servicii">Servicii</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{page.breadcrumb}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl font-semibold mb-4">{page.h1}</h1>

        <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
          <p className="text-foreground">
            {page.intro.map((line, index) => (
              <span className="block" key={index}>
                {typeof line !== "string" ? <Inline segments={line} /> : index === 0 ? <strong>{line}</strong> : line}
              </span>
            ))}
          </p>
        </div>

        <ServiceHeroCta lang="ro" reviews={false} />

        <LawyerBioBlock path={page.path} lang="ro" profileTo={AI_PROFILE_PATH} text={EP_BIO} />
      </div>

      {page.sections.map((section) => {
        const grouped = section.h2 === PAT_GROUPED_SECTION;
        return (
          <Card key={section.h2} className={`mt-12 md:mt-16 border-accent${grouped ? " bg-[#faf0e6]" : ""}`}>
            <CardHeader className="pb-3">
              <h2 className="text-2xl font-semibold leading-none tracking-tight">{section.h2}</h2>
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
        title="Întrebări frecvente"
        ordered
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
          <p>{AI_CONTACT_NOTE}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild variant="premium" className={CTA_CLASS}>
              <a href="tel:+40745506443">
                <Phone className="mr-2 h-4 w-4" /> Sună-mă acum
              </a>
            </Button>
            <WhatsAppDocsCta lang="ro" label={AI_WHATSAPP_LABEL} />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-12 md:mt-16 border-accent">
        <CardHeader className="pb-3">
          <h2 className="text-2xl font-semibold leading-none tracking-tight">{AI_RESOURCES_TITLE}</h2>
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
          <p className="mt-4 text-sm text-muted-foreground">{PAT_RESOURCES_NOTE}</p>
        </CardContent>
      </Card>

      <RelatedServices current={page.path} />
    </section>
  );
}

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { CTA_CLASS } from "@/lib/cta";
import { useServiceSEO } from "@/hooks/useServiceSEO";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { ServiceHeroCta } from "@/components/services/ServiceHeroCta";
import RelatedServices from "@/components/RelatedServices";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import GoogleReviewCard from "@/components/services/GoogleReviewCard";
import WhatsAppDocsCta from "@/components/services/WhatsAppDocsCta";
import SubServiceLinkButton from "@/components/services/SubServiceLinkButton";
import ServiceFaq from "@/components/services/ServiceFaq";
import { roToEn } from "@/lib/routeMap";
import ContentBlocks, { Inline, type ContentBlock } from "@/components/services/ContentBlocks";
import {
  dpiPillar as page,
  DPI_CONTACT_NOTE,
  DPI_RESOURCES_NOTE,
  DPI_RESOURCES_TITLE,
  DPI_WHATSAPP_LABEL,
} from "@/lib/dreptPenalInternational";

/** A paragraph made of a single internal link is shown as the card's link button. */
const BEIGE_SECTION_H2 = "În ce situație te afli?";

function CardBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        const only = block.type === "p" && block.content.length === 1 ? block.content[0] : null;
        if (only?.to) {
          return (
            <div key={index} className="mt-auto pt-2">
              <SubServiceLinkButton to={only.to}>{only.text}</SubServiceLinkButton>
            </div>
          );
        }
        return <ContentBlocks key={index} blocks={[block]} />;
      })}
    </>
  );
}

export default function DreptPenalInternational() {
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
              <span className="block" key={line}>
                {index === 0 ? <strong>{line}</strong> : line}
              </span>
            ))}
          </p>
        </div>

        <ServiceHeroCta lang="ro" />

        <LawyerBioBlock path={page.path} lang="ro" />
      </div>

      {page.sections.map((section, sectionIndex) => (
        <div key={section.h2}>
          <Card className={`mt-12 md:mt-16 border-accent${section.h2 === BEIGE_SECTION_H2 ? " bg-[#faf0e6]" : ""}`}>
            <CardHeader className="pb-3">
              <h2 className="text-2xl font-semibold leading-none tracking-tight">{section.h2}</h2>
            </CardHeader>
            <CardContent className="text-base leading-relaxed space-y-3 pb-5">
              <ContentBlocks blocks={section.blocks} />
              {section.subsections.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {section.subsections.map((sub) => (
                    <div key={sub.h3} className="flex flex-col space-y-2 rounded-lg border border-accent px-5 py-4">
                      <h3 className="text-lg font-semibold">{sub.h3}</h3>
                      <CardBlocks blocks={sub.blocks} />
                    </div>
                  ))}
                </div>
              )}
              {section.whatsapp && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <WhatsAppDocsCta lang="ro" label={DPI_WHATSAPP_LABEL} />
                </div>
              )}
            </CardContent>
          </Card>
          {sectionIndex === 0 && <GoogleReviewCard lang="ro" />}
        </div>
      ))}

      <ServiceFaq
        title="Întrebări frecvente"
        ordered
        items={page.faq.map((item) => ({ q: item.q, a: <p><Inline segments={item.a} /></p> }))}
      />

      <Card className="mt-12 md:mt-16 border-accent">
        <CardHeader className="pb-3">
          <h3 className="text-xl font-semibold leading-none tracking-tight">Contact | Evaluare inițială gratuită</h3>
        </CardHeader>
        <CardContent className="text-base leading-relaxed space-y-2 pb-5">
          <p>
            <Inline segments={page.contact} />
          </p>
          <p>{DPI_CONTACT_NOTE}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild variant="premium" className={CTA_CLASS}>
              <a href="tel:+40745506443">
                <Phone className="mr-2 h-4 w-4" /> Sună-mă acum
              </a>
            </Button>
            <WhatsAppDocsCta lang="ro" label={DPI_WHATSAPP_LABEL} />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-12 md:mt-16 border-accent">
        <CardHeader className="pb-3">
          <h2 className="text-2xl font-semibold leading-none tracking-tight">{DPI_RESOURCES_TITLE}</h2>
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
          <p className="mt-4 text-sm text-muted-foreground">{DPI_RESOURCES_NOTE}</p>
        </CardContent>
      </Card>

      <RelatedServices current={page.path} />
    </section>
  );
}

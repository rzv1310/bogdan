import { Link } from "react-router-dom";
import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import {
  CAZURI_DESCRIPTION,
  CAZURI_PATH,
  CAZURI_TITLE,
  allCases,
  cazuri,
  cazuriGraph,
  type CaseSegment,
} from "@/lib/cazuriReprezentative";
import { caseCtaById } from "@/lib/cazuriCta";

// Stable reference: the head effect must not re-run on every render.
const schemas = [cazuriGraph()];

const linkClass =
  "text-primary underline underline-offset-2 hover:no-underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const renderSegments = (segments: CaseSegment[]) =>
  segments.map((segment, index) =>
    typeof segment === "string" ? (
      <span key={index}>{segment}</span>
    ) : (
      <Link key={index} to={segment.to} className={linkClass}>
        {segment.text}
      </Link>
    ),
  );

const caseNumber = (id: string) => String(allCases.findIndex((item) => item.id === id) + 1).padStart(2, "0");

function CaseCtaBlock({ caseId }: { caseId: string }) {
  const cta = caseCtaById.get(caseId)!;
  const Icon = cta.kind === "call" ? Phone : cta.kind === "whatsapp" ? MessageCircle : CalendarDays;
  const content = (
    <>
      <Icon className="h-4 w-4" aria-hidden="true" />
      {cta.label}
    </>
  );

  return (
    <div className="mt-6 border-t border-border/70 pt-5">
      <p className="text-sm leading-relaxed text-muted-foreground">{cta.text}</p>
      <Button asChild variant="premium" size="sm" className="mt-4 w-full sm:w-auto">
        {cta.kind === "contact" ? (
          <Link to={cta.href}>{content}</Link>
        ) : (
          <a
            href={cta.href}
            target={cta.kind === "whatsapp" ? "_blank" : undefined}
            rel={cta.kind === "whatsapp" ? "noopener noreferrer" : undefined}
          >
            {content}
          </a>
        )}
      </Button>
    </div>
  );
}

export default function CazuriReprezentative() {
  useSEO({
    title: CAZURI_TITLE,
    description: CAZURI_DESCRIPTION,
    canonical: CAZURI_PATH,
    locale: "ro_RO",
    robotsDirectives: "index, follow",
    schemas,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6 py-8">
      <div className="mx-auto max-w-[760px]">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Acasă</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{cazuri.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="mt-6">
          <h1 className="text-2xl font-semibold tracking-tight">{cazuri.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{renderSegments(cazuri.author)}</p>
          <div className="mt-6 space-y-4 leading-relaxed">
            {cazuri.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </header>

        <nav aria-label="Cuprins" className="mt-8 rounded-lg p-4" style={{ backgroundColor: "#faf0e6" }}>
          <ul className="flex flex-col gap-2 text-sm md:flex-row md:flex-wrap md:gap-x-6">
            {cazuri.groups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`} className={linkClass}>
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {cazuri.groups.map((group) => (
          <section key={group.id} aria-labelledby={group.id} className="mt-12">
            <h2 id={group.id} className="text-xl font-medium scroll-mt-24">
              {group.title}
            </h2>
            <div className="mt-6 divide-y divide-border">
              {group.cases.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  aria-labelledby={`${item.id}-titlu`}
                  className="scroll-mt-24 py-8 first:pt-0"
                >
                  <div className={allCases.findIndex((caseItem) => caseItem.id === item.id) % 2 === 1 ? "rounded-lg bg-[#faf0e6] px-5 py-8 md:px-8" : undefined}>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">
                      Caz reprezentativ {caseNumber(item.id)}
                    </p>
                    <h3 id={`${item.id}-titlu`} className="mt-1 text-lg font-semibold">
                      {item.title}
                    </h3>
                    <div className="mt-5 space-y-5">
                      {item.sections.map((section) => (
                        <div key={section.heading}>
                          <h4 className="text-sm font-semibold">{section.heading}</h4>
                          <p className="mt-1.5 leading-relaxed">{renderSegments(section.text)}</p>
                        </div>
                      ))}
                    </div>
                    <CaseCtaBlock caseId={item.id} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-12 flex flex-col items-center gap-4 rounded-lg border bg-muted/30 p-6 text-center">
          <p className="font-semibold">{cazuri.cta.title}</p>
          <p className="text-sm text-muted-foreground">{cazuri.cta.text}</p>
          <Button asChild size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white">
            <a href={cazuri.cta.phoneHref} className="flex items-center gap-2">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {cazuri.cta.phoneLabel}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

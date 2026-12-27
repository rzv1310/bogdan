import { Link } from "react-router-dom";
import { CalendarDays, Phone } from "lucide-react";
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

// Same glyph and green as the WhatsApp button used elsewhere on the site.
const whatsappGlyph = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.433 5.168L2 22l4.962-1.394A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.947 7.947 0 01-4.065-1.117l-.292-.174-2.946.829.79-2.848-.187-.302A7.948 7.948 0 014 12a8 8 0 1116 0 8 8 0 01-8 8zm4.106-5.99c-.223-.111-1.32-.65-1.524-.725-.204-.075-.353-.111-.502.112-.148.223-.575.725-.705.873-.13.149-.26.167-.483.056-.223-.112-.941-.348-1.792-1.107-.663-.591-1.11-1.32-1.24-1.543-.13-.223-.014-.344.098-.455.1-.1.223-.26.335-.39.112-.13.149-.223.223-.372.075-.149.038-.279-.018-.39-.056-.112-.502-1.21-.688-1.353-.181-.14-.38-.152-.502-.156-.13 0-.279.019-.427.019-.149 0-.39.055-.594.278-.204.223-.78.762-.78 1.858 0 1.097.799 2.157.91 2.306.112.148 1.57 2.4 3.803 3.28 1.86.734 2.238.588 2.641.55.404-.036 1.302-.53 1.487-1.042.186-.512.186-.95.13-1.042-.055-.093-.204-.148-.427-.26z" />
  </svg>
);

function CaseCtaBlock({ caseId }: { caseId: string }) {
  const cta = caseCtaById.get(caseId)!;

  if (cta.kind === "whatsapp") {
    return (
      <div className="mt-6 border-t border-border/70 pt-5">
        <p className="text-sm leading-relaxed text-muted-foreground">{cta.text}</p>
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex h-9 w-full items-center justify-center gap-2 rounded-md px-3 text-sm font-medium text-white transition-colors bg-whatsapp hover:bg-whatsapp-hover active:bg-whatsapp-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
        >
          {whatsappGlyph}
          {cta.label}
        </a>
      </div>
    );
  }

  const Icon = cta.kind === "call" ? Phone : CalendarDays;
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
          <a href={cta.href}>{content}</a>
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

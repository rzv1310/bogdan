import { createContext, Fragment, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Download, FileText, PenLine, Phone } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import GoogleReviewStars from "@/components/services/GoogleReviewStars";
import {
  SHORT_TITLES,
  docKeyOf,
  docxHref,
  pdfHref,
  plain,
  tocOf,
  type Article,
  type Block,
  type Inline,
} from "@/lib/plangeri/articles";
import { HERO_ACTIONS, HERO_CTA_AFTER_DOWNLOAD, requestGenerator } from "@/lib/plangeri/ui";
import TemplateBlock from "./TemplateBlock";
import HeroActions from "./HeroActions";
import WhatsAppCta from "./WhatsAppCta";
import PlangeriMobileBar from "./PlangeriMobileBar";

const linkClass =
  "text-primary underline underline-offset-2 hover:no-underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const actionBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&_svg]:size-4 [&_svg]:shrink-0";
const actionPrimary = `${actionBase} bg-accent text-accent-foreground hover:bg-accent/90`;
const actionOutline = `${actionBase} border border-input bg-background hover:bg-[#faf0e6]`;
const actionBeige = `${actionBase} border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover:bg-[#f3e4d0]`;

type NudgeKind = "plangere" | "retragere";
const nudgeKindOf = (key?: string): NudgeKind | null =>
  !key || key === "stadiu" ? null : key === "retragere" ? "retragere" : "plangere";

/** One discreet message per kind, next to the first download the reader clicked. */
const NudgeContext = createContext<{ shown: Partial<Record<NudgeKind, string>>; note: (kind: NudgeKind, group: string) => void }>({
  shown: {},
  note: () => {},
});

const isHeroGroup = (group: string) => group.startsWith("hero-");

function Nudge({ group }: { group: string }) {
  const { shown } = useContext(NudgeContext);
  // In the hero the single contact block changes its content instead (see HeroCta).
  if (isHeroGroup(group)) return null;
  const kinds = (["plangere", "retragere"] as NudgeKind[]).filter((kind) => shown[kind] === group);
  return (
    <div aria-live="polite">
      {kinds.map((kind) => (
        <p key={kind} className="mt-3 rounded-md bg-[#faf0e6] p-4 text-sm leading-relaxed">
          {kind === "plangere"
            ? "Vrei să discutăm înainte să depui plângerea? Spune-mi când ai aflat despre faptă și ce documente ai. Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale. "
            : "Vrei să discutăm efectele retragerii înainte să semnezi? "}
          <a href="tel:+40745506443" className={`${linkClass} font-medium`}>
            Sună-mă la 0745 506 443
          </a>
        </p>
      ))}
    </div>
  );
}

function useDownloadClick(group: string) {
  const { note } = useContext(NudgeContext);
  return useCallback(
    (key?: string) => {
      const kind = nudgeKindOf(key);
      if (kind) note(kind, group);
    },
    [note, group],
  );
}

function InlineLink({ node, group, className, children }: { node: Inline; group: string; className?: string; children?: ReactNode }) {
  const onDownload = useDownloadClick(group);
  const href = node.href!;
  const content = children ?? node.t;
  const key = docKeyOf(href);
  if (key)
    return (
      <a href={href} download className={className ?? linkClass} onClick={() => onDownload(key)}>
        {content}
      </a>
    );
  if (href.startsWith("#") || href.startsWith("tel:"))
    return (
      <a href={href} className={className ?? linkClass}>
        {content}
      </a>
    );
  if (href.startsWith("/"))
    return (
      <Link to={href} className={className ?? linkClass}>
        {content}
      </Link>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className={className ?? linkClass}>
      {content}
    </a>
  );
}

function InlineText({ nodes, group }: { nodes: Inline[]; group: string }) {
  return (
    <>
      {nodes.map((node, index) => {
        const inner = node.href ? <InlineLink node={node} group={group} /> : node.t;
        return node.b ? <strong key={index}>{inner}</strong> : <Fragment key={index}>{inner}</Fragment>;
      })}
    </>
  );
}

/** A paragraph made only of links (separated by " · ") is a group of actions. */
const isActionGroup = (nodes: Inline[]) =>
  nodes.some((node) => node.href) && nodes.every((node) => node.href || /^[\s·]*$/.test(node.t));

function ActionGroup({ nodes, group, centerMobile = false }: { nodes: Inline[]; group: string; centerMobile?: boolean }) {
  return (
    <div>
      <div className={`flex flex-wrap gap-3${centerMobile ? " justify-center md:justify-start" : ""}`}>
        {nodes
          .filter((node) => node.href)
          .map((node) => {
            const href = node.href!;
            const tel = href.startsWith("tel:");
            const doc = docKeyOf(href);
            const actionClass = tel ? actionPrimary : doc || href === "#completeaza-online" ? actionBeige : actionOutline;
            return (
              <InlineLink key={href + node.t} node={node} group={group} className={actionClass}>
                {tel ? <Phone aria-hidden="true" /> : doc ? <Download aria-hidden="true" /> : null}
                {node.t}
              </InlineLink>
            );
          })}
      </div>
      <Nudge group={group} />
    </div>
  );
}

/** FILE marker: the two real downloads plus "Completează online" for that situation. */
function FileActions({ modelKey, name, group }: { modelKey: string; name: string; group: string }) {
  const onDownload = useDownloadClick(group);
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <a href={docxHref(modelKey)} download className={actionBeige} aria-label={`Descarcă Word: ${name}`} onClick={() => onDownload(modelKey)}>
          <FileText aria-hidden="true" />
          Descarcă Word
        </a>
        <a href={pdfHref(modelKey)} download className={actionBeige} aria-label={`Descarcă PDF: ${name}`} onClick={() => onDownload(modelKey)}>
          <Download aria-hidden="true" />
          Descarcă PDF
        </a>
        <button type="button" className={actionBeige} aria-label={`Completează online: ${name}`} onClick={() => requestGenerator(modelKey)}>
          <PenLine aria-hidden="true" />
          Completează online
        </button>
      </div>
      <Nudge group={group} />
    </div>
  );
}

function Toc({ article }: { article: Article }) {
  const entries = useMemo(() => tocOf(article), [article]);
  return (
    <nav aria-labelledby="cuprins-titlu" className="rounded-lg bg-[#faf0e6] p-5">
      <p id="cuprins-titlu" className="font-semibold">
        Cuprins
      </p>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a href={`#${entry.id}`} className={`${linkClass} inline-block py-1`}>
              {entry.title}
            </a>
            {entry.children.length > 0 && (
              <details className="mt-1">
                <summary className="cursor-pointer rounded-sm py-1 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Modelele pe situații ({entry.children.length})
                </summary>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  {entry.children.map((child) => (
                    <li key={child.id}>
                      <a href={`#${child.id}`} className={`${linkClass} inline-block py-1`}>
                        {child.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The download list and secondary action in a complaint article hero. */
function HeroActionGroup({ path, nodes, group }: { path: string; nodes: Inline[]; group: string }) {
  const onDownload = useDownloadClick(group);
  return <HeroActions path={path} nodes={nodes} onDownload={onDownload} />;
}

export interface ArticleSlots {
  generator?: ReactNode;
  calculator?: ReactNode;
}

function BlockView({ block, group, article, slots, lastHeading, sectionTitle, heroActions = false }: { block: Block; group: string; article: Article; slots: ArticleSlots; lastHeading: string; sectionTitle: string; heroActions?: boolean }) {
  switch (block.type) {
    case "h":
      return block.level === 2 ? (
        <h2 id={block.id} className="scroll-mt-24 text-xl font-semibold text-foreground md:text-2xl">
          <InlineText nodes={block.text} group={group} />
        </h2>
      ) : (
        <h3 id={block.id} className="scroll-mt-24 pt-4 text-lg font-semibold text-foreground">
          <InlineText nodes={block.text} group={group} />
        </h3>
      );
    case "p":
      return isActionGroup(block.text) && heroActions && block.text.some((node) => docKeyOf(node.href)) ? (
        <HeroActionGroup path={article.path} nodes={block.text} group={group} />
      ) : isActionGroup(block.text) ? (
        <ActionGroup
          nodes={block.text}
          group={group}
          centerMobile={
            heroActions &&
            article.path === "/blog/plangere-penala" &&
            block.text.filter((node) => node.href).every((node) => node.href!.startsWith("tel:"))
          }
        />
      ) : (
        <>
          <p
            className={`leading-relaxed ${
              (article.path === "/blog/plangere-prealabila" &&
                sectionTitle === "Calculator termen plângere prealabilă" &&
                plain(block.text).startsWith("Nu ești sigur de la ce dată se calculează termenul sau crezi că acesta a expirat?")) ||
              (article.path === "/blog/plangere-penala" && plain(block.text).startsWith("Ai nevoie de ajutor înainte să depui plângerea?")) ||
              (article.path === "/blog/plangere-prealabila" && plain(block.text).startsWith("Nu ești sigur de când curge termenul?"))
                ? "rounded-lg bg-[#faf0e6] p-5 md:p-6"
                : ""
            }`}
          >
            <InlineText nodes={block.text} group={group} />
          </p>
          {lastHeading === "Despre autor" && (
            <div>
              <LawyerBioBlock path={article.path} lang="ro" externalRel="noopener noreferrer nofollow" headingTag="h4" />
              <GoogleReviewStars lang="ro" className="mt-3" />
            </div>
          )}
        </>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      // The five notes above the term calculator read at 14 px, like the note below it.
      const compact =
        article.path === "/blog/plangere-prealabila" &&
        sectionTitle === "Calculator termen plângere prealabilă" &&
        block.type === "ul";
      return (
        <List className={`${block.type === "ul" ? "list-disc" : "list-decimal"} space-y-2 pl-5 leading-relaxed${compact ? " text-sm" : ""}`}>
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineText nodes={item} group={group} />
            </li>
          ))}
        </List>
      );
    }
    case "quote":
      return (
        <blockquote className="space-y-3 rounded-lg border-l-4 border-accent bg-[#faf0e6] p-5 text-sm leading-relaxed">
          {block.paragraphs.map((paragraph, index) => (
            <p key={index}>
              <InlineText nodes={paragraph} group={group} />
            </p>
          ))}
        </blockquote>
      );
    case "table":
      return (
        <div role="region" aria-label={`Tabel: ${sectionTitle}`} tabIndex={0} className="overflow-x-auto rounded-lg border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead className="bg-[#faf0e6]">
              <tr>
                {block.head.map((cell, index) => (
                  <th key={index} scope="col" className="p-3 font-semibold align-top">
                    <InlineText nodes={cell} group={group} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t border-border">
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th key={index} scope="row" className="p-3 font-medium align-top">
                        <InlineText nodes={cell} group={group} />
                      </th>
                    ) : (
                      <td key={index} className="p-3 align-top leading-relaxed">
                        <InlineText nodes={cell} group={group} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "marker":
      if (block.kind === "CUPRINS") return <Toc article={article} />;
      if (block.kind === "FORMULAR" && block.key) return <TemplateBlock modelKey={block.key} />;
      if (block.kind === "FILE" && block.key) return <FileActions modelKey={block.key} name={lastHeading} group={group} />;
      if (block.kind === "GENERATOR") return <>{slots.generator}</>;
      if (block.kind === "CALCULATOR") return <>{slots.calculator}</>;
      if (block.kind === "WHATSAPP") return <WhatsAppCta />;
      return null;
  }
}

interface Section {
  id?: string;
  title: string;
  blocks: Block[];
}

/** The mandate answer is one highlighted question-and-answer block, not an accordion. */
function SectionBlocks({ section, render }: { section: Section; render: (block: Block) => ReactNode }) {
  const output: ReactNode[] = [];
  for (let index = 0; index < section.blocks.length; index++) {
    const block = section.blocks[index];
    if (block.type !== "h" || block.id !== "mandatar") {
      output.push(render(block));
      continue;
    }
    const grouped: Block[] = [block];
    let next = index + 1;
    while (next < section.blocks.length && section.blocks[next].type !== "h") grouped.push(section.blocks[next++]);
    output.push(
      <div key={`mandatar-${index}`} className="space-y-3 rounded-lg bg-[#faf0e6] p-5 md:p-6">
        {grouped.map(render)}
      </div>,
    );
    index = next - 1;
  }
  return <>{output}</>;
}

const hasHref = (block: Block, test: (href: string) => boolean) => block.type === "p" && block.text.some((node) => node.href && test(node.href));

/** The hero contact blocks: the ones with the phone link after the downloads, plus the bold question right before a phone-only button. */
function heroCtaRange(blocks: Block[]): [number, number] | null {
  const downloads = blocks.findIndex((block) => hasHref(block, (href) => Boolean(docKeyOf(href))));
  const tel = blocks.findIndex((block, index) => index > downloads && hasHref(block, (href) => href.startsWith("tel:")));
  if (downloads < 0 || tel < 0) return null;
  const telBlock = blocks[tel];
  const buttonOnly = telBlock.type === "p" && isActionGroup(telBlock.text);
  const start = buttonOnly && tel - 1 > downloads && blocks[tel - 1].type === "p" ? tel - 1 : tel;
  return [start, tel + 1];
}

/** One contact block in the hero: the article's own text first, the follow-up after a Word or PDF download from the hero. */
function HeroCta({ path, swapped, minHeight, containerRef, children }: { path: string; swapped: boolean; minHeight?: number; containerRef: React.RefObject<HTMLDivElement>; children: ReactNode }) {
  const after = HERO_CTA_AFTER_DOWNLOAD[path];
  return (
    <div ref={containerRef} aria-live="polite" data-plangeri-hero-cta={swapped && after ? "after-download" : "initial"} className="space-y-4" style={minHeight ? { minHeight } : undefined}>
      {swapped && after ? (
        <div className="plangeri-cta-fade space-y-4">
          <div className="space-y-1">
            <p className="leading-relaxed">
              <strong>{after.title}</strong>
            </p>
            <p className="leading-relaxed">{after.text}</p>
          </div>
          <div>
            <a href="tel:+40745506443" className={actionPrimary}>
              <Phone aria-hidden="true" />
              Sună-mă la 0745 506 443
            </a>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{after.note}</p>
        </div>
      ) : (
        children
      )}
    </div>
  );
}

function splitSections(blocks: Block[]) {
  const hero: Block[] = [];
  const sections: Section[] = [];
  for (const block of blocks) {
    if (block.type === "h" && block.level === 2) sections.push({ id: block.id, title: plain(block.text), blocks: [block] });
    else if (sections.length) sections[sections.length - 1].blocks.push(block);
    else hero.push(block);
  }
  return { hero, sections };
}

/** FAQ: every H3 with its answer becomes a details/summary pair; the answers stay in the HTML. */
function FaqSection({ section, render }: { section: Section; render: (block: Block) => ReactNode }) {
  const [heading, ...rest] = section.blocks;
  const items: { question: Block; answer: Block[] }[] = [];
  for (const block of rest) {
    if (block.type === "h" && block.level === 3) items.push({ question: block, answer: [] });
    else items[items.length - 1]?.answer.push(block);
  }
  return (
    <>
      {render(heading)}
      <div className="divide-y divide-border rounded-lg border border-border">
        {items.map((item, index) => (
          <details key={index} className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-semibold">{item.question.type === "h" ? plain(item.question.text) : null}</h3>
              <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="space-y-3 px-4 pb-4">{item.answer.map((block) => render(block))}</div>
          </details>
        ))}
      </div>
    </>
  );
}

export default function PlangeriArticle({ article, slots = {} }: { article: Article; slots?: ArticleSlots }) {
  useEffect(() => {
    document.documentElement.classList.add("plangeri-smooth-scroll");
    return () => document.documentElement.classList.remove("plangeri-smooth-scroll");
  }, []);

  const { hero, sections } = useMemo(() => splitSections(article.blocks), [article]);
  const [shown, setShown] = useState<Partial<Record<NudgeKind, string>>>({});
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const [heroCta, setHeroCta] = useState<{ swapped: boolean; minHeight?: number }>({ swapped: false });
  const note = useCallback((kind: NudgeKind, group: string) => {
    setShown((current) => (current[kind] ? current : { ...current, [kind]: group }));
    // Keep the height the block had, so the text below it does not jump.
    if (isHeroGroup(group)) setHeroCta((current) => (current.swapped ? current : { swapped: true, minHeight: heroCtaRef.current?.offsetHeight || undefined }));
  }, []);
  const nudge = useMemo(() => ({ shown, note }), [shown, note]);
  const shortTitle = SHORT_TITLES[article.path];
  const [h1, author, ...intro] = hero;

  const renderer = (prefix: string, sectionTitle: string, blocks: Block[], heroActions = false) => {
    let lastHeading = sectionTitle;
    const headings = blocks.map((block) => {
      if (block.type === "h") lastHeading = plain(block.text);
      return lastHeading;
    });
    return (block: Block) => {
      const index = blocks.indexOf(block);
      return (
        <BlockView key={`${prefix}-${index}`} block={block} group={`${prefix}-${index}`} article={article} slots={slots} lastHeading={headings[index] ?? sectionTitle} sectionTitle={sectionTitle} heroActions={heroActions} />
      );
    };
  };
  const heroRender = renderer("hero", shortTitle, intro, Boolean(HERO_ACTIONS[article.path]));
  const ctaRange = useMemo(() => heroCtaRange(intro), [intro]);

  return (
    <NudgeContext.Provider value={nudge}>
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Acasă</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/blog">Blog</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{shortTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <article>
          <header id="plangeri-hero" className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_260px] md:items-start lg:grid-cols-[minmax(0,760px)_300px] lg:justify-between">
            <div className="space-y-4">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{h1.type === "h" ? plain(h1.text) : null}</h1>
              {author.type === "p" && (
                <p className="hidden text-sm text-muted-foreground md:block">
                  <InlineText nodes={author.text} group="hero-author" />
                </p>
              )}
              {ctaRange ? (
                <>
                  {intro.slice(0, ctaRange[0]).map((block) => heroRender(block))}
                  <HeroCta path={article.path} swapped={heroCta.swapped} minHeight={heroCta.minHeight} containerRef={heroCtaRef}>
                    {intro.slice(ctaRange[0], ctaRange[1]).map((block) => heroRender(block))}
                  </HeroCta>
                  {intro.slice(ctaRange[1]).map((block) => heroRender(block))}
                </>
              ) : (
                intro.map((block) => heroRender(block))
              )}
            </div>
            <div>
              <Link
                to="/"
                className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <img
                  src="/lovable-uploads/avocat_drept_penal_Bucuresti_Bogdan_Lamatic.webp"
                  alt="Avocat Bogdan Lamatic, drept penal București"
                  width={644}
                  height={799}
                  decoding="async"
                  className="mx-auto h-auto w-full max-w-[240px] rounded-lg md:max-w-none"
                />
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:hidden">
                <Link to="/despre-mine" className={linkClass}>
                  Avocat Bogdan Lamatic
                </Link>{" "}
                · Baroul București · 19+ ani de experiență în drept penal
              </p>
            </div>
          </header>

          <div className="mt-12 max-w-[760px] space-y-12">
            {sections.map((section, sectionIndex) => {
              const render = renderer(`s${sectionIndex}`, section.title, section.blocks);
              return (
                <section
                  key={sectionIndex}
                  aria-labelledby={section.id}
                  data-plangeri-section={section.id}
                  className={section.id === "cost" ? "space-y-4 rounded-lg bg-[#faf0e6] p-5 md:p-6" : "space-y-4"}
                >
                  {section.id === "intrebari" ? <FaqSection section={section} render={render} /> : <SectionBlocks section={section} render={render} />}
                </section>
              );
            })}
          </div>
        </article>
      </div>
      <PlangeriMobileBar />
    </NudgeContext.Provider>
  );
}

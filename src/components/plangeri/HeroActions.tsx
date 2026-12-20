import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ChevronDown, Download, FileDown, FileText, FolderOpen, type LucideIcon } from "lucide-react";
import { docKeyOf, type Inline } from "@/lib/plangeri/articles";
import { HERO_ACTIONS } from "@/lib/plangeri/ui";

const buttonBase =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&_svg]:size-4 [&_svg]:shrink-0";

const iconOf = (href: string): LucideIcon => (href.endsWith(".docx") ? FileText : href.endsWith(".pdf") ? FileDown : FolderOpen);

/**
 * Hero actions of /blog/plangere-penala: one download button that opens a list
 * (Word, PDF, all models) and the separate "complete online" button.
 * The list is always in the HTML; when closed it is only hidden, so the links
 * are prerendered, but they cannot be reached with Tab. Visibility switches at
 * once on opening, so an option can take focus, and after the fade on closing.
 */
export default function HeroActions({ nodes, onDownload }: { nodes: Inline[]; onDownload: (key: string) => void }) {
  const links = nodes.filter((node) => node.href);
  const online = links.find((node) => node.href === "#completeaza-online");
  const options = links.filter((node) => node !== online);
  const [open, setOpen] = useState(false);
  const focusFirst = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    if (focusFirst.current) {
      focusFirst.current = false;
      panelRef.current?.querySelector("a")?.focus();
    }
    const onPointerDown = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!open) {
      focusFirst.current = true;
      setOpen(true);
      return;
    }
    const items = [...(panelRef.current?.querySelectorAll("a") ?? [])];
    const current = items.indexOf(document.activeElement as HTMLAnchorElement);
    const next = event.key === "ArrowDown" ? (current + 1) % items.length : (current - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-4" data-plangeri-hero-actions>
      <div
        ref={rootRef}
        className="relative w-full lg:w-auto"
        onKeyDown={onKeyDown}
        onBlur={(event) => {
          if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
        }}
      >
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          className={`${buttonBase} bg-primary text-primary-foreground hover:bg-primary/90`}
          onClick={() => setOpen((value) => !value)}
        >
          <Download aria-hidden="true" />
          {HERO_ACTIONS.download}
          <ChevronDown aria-hidden="true" className={`transition-transform duration-150 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
        </button>
        <div
          ref={panelRef}
          id={panelId}
          data-open={open}
          className={`absolute left-0 top-full z-30 mt-2 w-full origin-top divide-y divide-border overflow-hidden rounded-md border border-border bg-background shadow-lg duration-150 ease-out motion-reduce:transition-none lg:w-max lg:min-w-full ${
            open ? "visible translate-y-0 opacity-100 transition-[opacity,transform]" : "invisible -translate-y-1 opacity-0 transition-[opacity,transform,visibility]"
          }`}
        >
          {options.map((node) => {
            const href = node.href!;
            const key = docKeyOf(href);
            const Icon = iconOf(href);
            return (
              <a
                key={href}
                href={href}
                {...(key ? { download: true } : {})}
                className="flex min-h-11 items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#faf0e6] focus-visible:bg-[#faf0e6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                onClick={() => {
                  if (key) onDownload(key);
                  setOpen(false);
                }}
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">{node.t}</span>
                  <span className="text-xs text-muted-foreground">{HERO_ACTIONS.subtitles[href]}</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
      {online && (
        <div className="w-full lg:w-auto">
          <a href={online.href} className={`${buttonBase} border border-primary bg-transparent text-primary hover:bg-primary/5`}>
            {online.t}
            <ArrowRight aria-hidden="true" />
          </a>
          <p className="mt-1.5 text-center text-[13px] font-normal leading-snug text-muted-foreground">{HERO_ACTIONS.onlineNote}</p>
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export const REABILITARE_SRC = "/instrumente/generator-reabilitare.html";
/** Anchors of this page the form may ask the page to scroll to. Nothing else is accepted. */
const TARGETS = new Set(["completeaza-online", "model-cerere", "reabilitare-de-drept", "contact"]);

/**
 * Hosts the rehabilitation request form in a sandboxed frame with its own self-contained file:
 * no network, no storage, no access to this page. The frame only reports its height and which
 * anchor to scroll to. No typed value ever crosses the boundary.
 */
export default function ReabilitareFrame() {
  const frame = useRef<HTMLIFrameElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [height, setHeight] = useState(520);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!frame.current || event.source !== frame.current.contentWindow) return;
      const data = event.data as { type?: unknown; value?: unknown };
      if (data?.type === "reab-ready") setReady(true);
      else if (data?.type === "reab-height" && typeof data.value === "number" && Number.isFinite(data.value))
        setHeight(Math.min(Math.max(Math.ceil(data.value), 320), 30000));
      else if (data?.type === "reab-goto" && typeof data.value === "string" && TARGETS.has(data.value))
        document.getElementById(data.value)?.scrollIntoView({
          block: "start",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
    };
    // A page restored from the back/forward cache starts with the form closed and empty.
    const onPageShow = (event: PageTransitionEvent) => event.persisted && close();
    window.addEventListener("message", onMessage);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  const close = () => {
    setOpen(false);
    setReady(false);
    setHeight(520);
  };

  return (
    <div id="completeaza-online" className="scroll-mt-24 space-y-3 pt-3">
      <h3 className="text-xl font-semibold leading-snug tracking-tight">Completează cererea de reabilitare online</h3>
      <p>
        Generezi un proiect de cerere. Documentul nu este transmis instanței. Îl verifici, îl semnezi și îl depui separat.
      </p>
      <div className="rounded-lg border border-[#e8d9c5] bg-[#faf0e6] p-4 md:p-6">
        {!open ? (
          <>
            <Button ref={start} type="button" variant="premium" className="min-h-11" onClick={() => setOpen(true)}>
              Începe completarea
            </Button>
            <p className="mt-2 text-sm">Gratuit · Fără cont · Direct în browser</p>
          </>
        ) : (
          <>
            {!ready && (
              <p role="status" className="text-sm text-muted-foreground">
                Se încarcă formularul...
              </p>
            )}
            <iframe
              ref={frame}
              src={REABILITARE_SRC}
              title="Formular pentru completarea cererii de reabilitare"
              sandbox="allow-scripts allow-downloads"
              referrerPolicy="no-referrer"
              className="block w-full rounded-md border border-border bg-background"
              style={{ height: height + 2 }}
            />
            <Button
              type="button"
              variant="outline"
              className="mt-4 min-h-11"
              onClick={() => {
                close();
                requestAnimationFrame(() => start.current?.focus());
              }}
            >
              Închide formularul și șterge datele
            </Button>
          </>
        )}
        <p className="mt-4 text-sm">
          Datele rămân în acest formular până îl închizi sau îl resetezi. Fișierele descărcate rămân pe dispozitiv.
        </p>
      </div>
    </div>
  );
}

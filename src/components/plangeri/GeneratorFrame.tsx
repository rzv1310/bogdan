import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { getUi, setFormActive, subscribeUi } from "@/lib/plangeri/ui";

export const GENERATOR_SRC = "/instrumente/generator-plangere.html";
/** Anchors of this page the form may ask the page to scroll to. Nothing else is accepted. */
const ALLOWED_TARGETS = new Set(["depunere-online", "model", "modele"]);
const anchorBehavior = (): ScrollBehavior => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/**
 * Hosts the online form in a sandboxed frame with its own self-contained file:
 * no access to this page, no network, no storage. The page only tells the
 * frame which situation was picked; the frame only reports its height, whether
 * the reader is typing and which page anchor to scroll to. No typed value ever
 * crosses the boundary.
 */
export default function GeneratorFrame() {
  const { request } = useSyncExternalStore(subscribeUi, getUi, getUi);
  const frame = useRef<HTMLIFrameElement>(null);
  const [started, setStarted] = useState(false);
  const [initialKey, setInitialKey] = useState("");
  const [ready, setReady] = useState(false);
  const [height, setHeight] = useState(520);
  const [instance, setInstance] = useState(0);
  const handled = useRef(0);

  // "Completează online" next to a model.
  useEffect(() => {
    if (!request || request.nonce === handled.current) return;
    handled.current = request.nonce;
    if (!started) {
      setInitialKey(request.key);
      setStarted(true);
    } else {
      frame.current?.contentWindow?.postMessage({ type: "plg-select", key: request.key }, "*");
    }
    document.getElementById("completeaza-online")?.scrollIntoView({ block: "start", behavior: anchorBehavior() });
    frame.current?.focus();
  }, [request, started]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!frame.current || event.source !== frame.current.contentWindow) return;
      const data = event.data as { type?: unknown; value?: unknown };
      if (data?.type === "plg-ready") setReady(true);
      else if (data?.type === "plg-height" && typeof data.value === "number" && Number.isFinite(data.value))
        setHeight(Math.min(Math.max(Math.ceil(data.value), 320), 20000));
      else if (data?.type === "plg-active" && typeof data.value === "boolean") setFormActive(data.value);
      else if (data?.type === "plg-goto" && typeof data.value === "string" && ALLOWED_TARGETS.has(data.value))
        document.getElementById(data.value)?.scrollIntoView({ block: "start", behavior: anchorBehavior() });
    };
    // A page restored from the back/forward cache starts with a fresh, empty form.
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setReady(false);
      setInstance((value) => value + 1);
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("pageshow", onPageShow);
      setFormActive(false);
    };
  }, []);

  return (
    <div className="rounded-lg border border-[#e8d9c5] bg-[#faf0e6] p-4 md:p-6">
      <p className="text-sm leading-relaxed">
        Formularul este destinat adulților care depun plângerea în nume propriu. Pentru minori, firme sau reprezentare,
        cere îndrumare înainte de semnare.
      </p>
      {!started ? (
        <Button type="button" variant="outline" className="mt-4 min-h-11 border-[#e8d9c5] bg-[#faf0e6] text-foreground hover:bg-[#f3e4d0]" onClick={() => setStarted(true)}>
          Începe completarea
        </Button>
      ) : (
        <div className="mt-4">
          {!ready && (
            <p role="status" className="text-sm text-muted-foreground">
              Se încarcă formularul...
            </p>
          )}
          <iframe
            key={instance}
            ref={frame}
            src={`${GENERATOR_SRC}${initialKey ? `#${initialKey}` : ""}`}
            title="Formular pentru completarea plângerii penale"
            sandbox="allow-scripts allow-downloads allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
            className="block w-full rounded-md border border-border bg-background"
            // The frame reports its content height; the 1px border on each side comes on top.
            style={{ height: height + 2 }}
          />
        </div>
      )}
      <noscript>
        <p className="mt-3 text-sm">Formularul are nevoie de JavaScript. Poți folosi modelele Word și PDF de pe această pagină.</p>
      </noscript>
    </div>
  );
}

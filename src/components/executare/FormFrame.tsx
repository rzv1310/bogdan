import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export interface FormFrameTexts {
  start: string;
  free: string;
  loading: string;
  title: string;
  close: string;
  privacy: string;
}

/**
 * Hosts a rehabilitation request form in a sandboxed frame with its own self-contained file:
 * no network, no storage, no access to this page. The frame only reports its height and which
 * anchor to scroll to. No typed value ever crosses the boundary.
 */
export default function FormFrame({
  src,
  targets,
  texts,
  stepTarget,
}: {
  src: string;
  /** Anchors of this page the form may ask the page to scroll to. Nothing else is accepted. */
  targets: ReadonlySet<string>;
  texts: FormFrameTexts;
  /** Anchor used between the steps of the form. When set, every other target also receives the focus. */
  stepTarget?: string;
}) {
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
      else if (data?.type === "reab-goto" && typeof data.value === "string" && targets.has(data.value)) {
        const target = document.getElementById(data.value);
        target?.scrollIntoView({
          block: "start",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
        if (stepTarget && data.value !== stepTarget) target?.focus({ preventScroll: true });
      }
    };
    // A page restored from the back/forward cache starts with the form closed and empty.
    const onPageShow = (event: PageTransitionEvent) => event.persisted && close();
    window.addEventListener("message", onMessage);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [targets, stepTarget]);

  const close = () => {
    setOpen(false);
    setReady(false);
    setHeight(520);
  };

  return (
    <div className="rounded-lg border border-[#e8d9c5] bg-[#faf0e6] p-4 md:p-6">
      {!open ? (
        <>
          <Button ref={start} type="button" variant="premium" className="min-h-11" onClick={() => setOpen(true)}>
            {texts.start}
          </Button>
          <p className="mt-2 text-sm">{texts.free}</p>
        </>
      ) : (
        <>
          {!ready && (
            <p role="status" className="text-sm text-muted-foreground">
              {texts.loading}
            </p>
          )}
          <iframe
            ref={frame}
            src={src}
            title={texts.title}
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
            {texts.close}
          </Button>
        </>
      )}
      <p className="mt-4 text-sm">
        {texts.privacy}
      </p>
    </div>
  );
}

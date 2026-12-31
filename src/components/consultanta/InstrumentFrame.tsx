import { useEffect, useMemo, useRef, useState } from "react";

const MIN_HEIGHT = 200;
const MAX_HEIGHT = 8000;

// Only the look is adapted: the title repeats the section title, so it stays for screen readers only,
// and the last lines of a printed request are kept together with the signature.
const STYLE =
  "h1{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}main{max-width:none}legend{padding:0}input,select,textarea{font-weight:400!important;background:#fff}button{min-height:44px}output:focus,article:focus{outline:none}" +
  "@media print{article p{break-inside:avoid}article p:nth-last-child(2){break-after:avoid}}";
const REPORT_HEIGHT =
  "new ResizeObserver(()=>parent.postMessage({type:'instrument-height',value:Math.ceil(document.querySelector('main').getBoundingClientRect().height)},'*')).observe(document.querySelector('main'));";

export function frameDocument(html: string) {
  return html.replace("</style>", () => `${STYLE}</style>`).replace(/<\/script><\/html>\s*$/, () => `${REPORT_HEIGHT}\n</script></html>`);
}

/**
 * Shows one of the supplied instruments (src/instrumente/consultanta and consultations, kept exactly as received) in an isolated
 * frame: opaque origin, no network, no storage, no access to this page. The only message accepted is its height.
 * The English files already contain the look and the height report, so they are shown exactly as they are.
 */
export default function InstrumentFrame({ html, title, lang = "ro" }: { html: string; title: string; lang?: "ro" | "en" }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const srcDoc = useMemo(() => (lang === "en" ? html : frameDocument(html)), [html, lang]);
  // Mounted only in the browser, after the listener below exists, so the first height is never missed.
  const [mounted, setMounted] = useState(false);
  const [height, setHeight] = useState(640);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!frame.current || event.source !== frame.current.contentWindow) return;
      const data = event.data as { type?: unknown; value?: unknown } | null;
      if (data?.type !== "instrument-height" || typeof data.value !== "number" || !Number.isFinite(data.value)) return;
      setHeight(Math.min(Math.max(Math.ceil(data.value), MIN_HEIGHT), MAX_HEIGHT));
    };
    window.addEventListener("message", onMessage);
    setMounted(true);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="overflow-hidden rounded-lg border border-[#e8d9c5] bg-white">
      <noscript>
        <p className="p-4">{lang === "en" ? "Enable JavaScript to use this tool." : "Pentru a folosi acest instrument, activează JavaScript."}</p>
      </noscript>
      {mounted && (
        <iframe
          ref={frame}
          srcDoc={srcDoc}
          title={title}
          sandbox="allow-forms allow-scripts allow-downloads allow-modals"
          referrerPolicy="no-referrer"
          className="block w-full border-0"
          style={{ height }}
        />
      )}
    </div>
  );
}

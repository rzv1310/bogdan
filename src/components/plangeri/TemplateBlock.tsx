import { useRef, useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { modele } from "@/lib/plangeri/articles";

/** The empty model as text, with an explicit "copy" action. Only the blank template is copied. */
export default function TemplateBlock({ modelKey }: { modelKey: string }) {
  const paragraphs = modele[modelKey] ?? [];
  const box = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(paragraphs.join("\n\n"));
      setStatus("Modelul a fost copiat. Îl poți lipi într-un document.");
    } catch {
      const selection = window.getSelection();
      if (box.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(box.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setStatus("Copierea automată nu este disponibilă. Am selectat textul modelului, îl poți copia manual.");
    }
  };

  return (
    <div className="rounded-lg border border-border">
      <div ref={box} className="space-y-3 p-4 text-sm leading-relaxed md:p-6" aria-label="Textul modelului de plângere penală">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className={`whitespace-pre-wrap [overflow-wrap:anywhere] ${
              index === 0 ? "text-center text-base font-semibold" : /^\d{2}\s{2,}/.test(paragraph) ? "font-semibold" : ""
            }`}
          >
            {paragraph}
          </p>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-border p-4 md:px-6">
        <Button type="button" variant="outline" className="min-h-11" onClick={copy}>
          <Copy aria-hidden="true" />
          Copiază modelul
        </Button>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {status}
        </p>
      </div>
    </div>
  );
}

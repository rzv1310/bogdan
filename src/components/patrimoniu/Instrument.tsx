import { useEffect, useRef, useState, type ReactNode } from "react";
import { Alegere } from "@/components/executare/CalculatorShell";
import { Button } from "@/components/ui/button";
import type { Raspuns } from "@/lib/executare/filtre";

/** Labels of an instrument in the language of its page. */
export interface TexteInstrument {
  optiuni: [Raspuns, string][];
  reia: string;
  noscript: string;
}
export type Raspunsuri = Record<string, Raspuns>;
const VALORI: Record<Raspuns, boolean | null> = { da: true, nu: false, nustiu: null };
/** Yes, no and not sure as the calculation expects them; an omitted answer stays undefined. */
export const valoare = (raspuns?: Raspuns): boolean | null | undefined => (raspuns ? VALORI[raspuns] : undefined);

/** Questions, buttons and result area. Answers live only in component state: nothing is stored or sent. */
export default function Instrument({
  texte,
  nume,
  inainte,
  grupuri,
  raspunsuri,
  onRaspuns,
  actiune,
  onActiune,
  onReia,
  rezultat,
}: {
  texte: TexteInstrument;
  nume: string;
  inainte?: ReactNode;
  grupuri: [key: string, text: string][];
  raspunsuri: Raspunsuri;
  onRaspuns: (key: string, value: Raspuns) => void;
  actiune: string;
  onActiune: () => void;
  onReia: () => void;
  rezultat: ReactNode;
}) {
  const form = useRef<HTMLFormElement>(null);
  // Until the page is interactive the fields stay disabled, so no answer can end up in a plain form request.
  const [activ, setActiv] = useState(false);
  useEffect(() => setActiv(true), []);
  return (
    <>
      <noscript>
        <p className="rounded-lg border border-border bg-muted/40 p-4 text-sm">{texte.noscript}</p>
      </noscript>
      <form
        ref={form}
        noValidate
        autoComplete="off"
        aria-label={nume}
        className="rounded-lg border border-[#e8d9c5] bg-[#faf0e6] p-4 md:p-6"
        onSubmit={(event) => {
          event.preventDefault();
          onActiune();
        }}
      >
        <fieldset disabled={!activ} className="grid min-w-0 gap-5">
          <legend className="sr-only">{nume}</legend>
          {inainte}
          <div className="grid min-w-0 gap-x-8 gap-y-4 md:grid-cols-2">
            {grupuri.map(([key, text]) => (
              <Alegere key={key} legend={text} optiuni={texte.optiuni} value={raspunsuri[key]} onChange={(value) => onRaspuns(key, value)} />
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="premium" className="min-h-11">
              {actiune}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => {
                onReia();
                form.current?.querySelector<HTMLElement>("select, input")?.focus();
              }}
            >
              {texte.reia}
            </Button>
          </div>
        </fieldset>
        <div aria-live="polite" className="text-sm leading-relaxed">
          {rezultat && (
            <div data-rezultat className="mt-4 space-y-2 rounded-md bg-background p-4">
              {rezultat}
            </div>
          )}
        </div>
      </form>
    </>
  );
}

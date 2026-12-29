import { createContext, Fragment, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { filtreaza, intrebari, SET_RO, type SetIntrebari, type Instrument, type Motiv, type Raspuns, type Raspunsuri } from "@/lib/executare/filtre";

export const CALC_DISCLAIMER =
  "Rezultatul este orientativ și depinde de datele introduse. Pentru o concluzie în dosarul tău trebuie verificate hotărârea și actele de executare.";
export const CALC_NOSCRIPT =
  "Pentru calculul interactiv activează JavaScript. Poți consulta regulile și descărca modelul fără să activezi JavaScript.";
/** Anchor of the page's own contact section. */
export const CONTACT_ANCHOR = "#contact";

/** Every text of the shell, so the same component serves both languages. */
export interface TexteCalculator {
  set: SetIntrebari;
  variante: [Raspuns, string][];
  faraRaspuns: string;
  ani: string;
  luni: string;
  verifica: string;
  calculeaza: string;
  reseteaza: string;
  stop: string;
  act: string;
  contact: string;
  avertisment: string;
  noscript: string;
}
const TEXTE_RO: TexteCalculator = {
  set: SET_RO,
  variante: [
    ["da", "Da"],
    ["nu", "Nu"],
    ["nustiu", "Nu știu"],
  ],
  faraRaspuns: "Alege un răspuns.",
  ani: "Ani",
  luni: "Luni (0-11)",
  verifica: "Verifică dacă formula se aplică. Răspunde la fiecare întrebare.",
  calculeaza: "Calculează",
  reseteaza: "Resetează",
  stop: "Calculul automat se oprește aici.",
  act: "Document de verificat",
  contact: "Discută cu avocatul",
  avertisment: CALC_DISCLAIMER,
  noscript: CALC_NOSCRIPT,
};
export const TexteCalc = createContext<TexteCalculator>(TEXTE_RO);
const INPUT =
  "h-11 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-[invalid=true]:border-[#b91c1c]";

export type Erori = Record<string, string>;
export type Verificare = { erori: Erori } | { motive: Motiv[] } | { rezultat: ReactNode };
type Stare = { tip: "stop"; motive: Motiv[] } | { tip: "rezultat"; continut: ReactNode } | null;

/** Answers, field errors and outcome of one calculator. Everything stays in component state. */
export function useCalculator(instrument: Instrument, tip: string) {
  const texte = useContext(TexteCalc);
  const [raspunsuri, setRaspunsuri] = useState<Raspunsuri>({});
  const [erori, setErori] = useState<Erori>({});
  const [stare, setStare] = useState<Stare>(null);
  /** Any change removes the previous result and the messages that no longer apply. */
  const schimba = () => {
    setStare(null);
    setErori({});
  };
  return {
    instrument,
    tip,
    raspunsuri,
    erori,
    stare,
    schimba,
    raspunde: (id: string, value: Raspuns) => {
      setRaspunsuri((current) => ({ ...current, [id]: value }));
      schimba();
    },
    reset: () => {
      setRaspunsuri({});
      schimba();
    },
    /** `verifica` gets the internally computed `simplu`; it runs only when no answer stops the calculation. */
    calculeaza: (verifica: (simplu: boolean) => Verificare) => {
      const filtru = filtreaza(instrument, tip, raspunsuri, texte.set);
      if (tip && filtru.motive.length > 0) {
        setErori({});
        return setStare({ tip: "stop", motive: filtru.motive });
      }
      const rezultat = verifica(filtru.simplu);
      const lipsa = Object.fromEntries((tip ? filtru.lipsa : []).map((id) => [id, texte.faraRaspuns]));
      const toate = { ...("erori" in rezultat ? rezultat.erori : {}), ...lipsa };
      setErori(toate);
      if (Object.keys(toate).length > 0) return setStare(null);
      if ("motive" in rezultat) setStare({ tip: "stop", motive: rezultat.motive });
      else if ("rezultat" in rezultat) setStare({ tip: "rezultat", continut: rezultat.rezultat });
    },
  };
}
export type Calculator = ReturnType<typeof useCalculator>;

export function Eroare({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={id} className="mt-1 text-sm text-[#b91c1c]">
      {text}
    </p>
  ) : null;
}

export function Camp({
  label,
  hint,
  eroare,
  className,
  ...input
}: { label: string; hint?: string; eroare?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      {hint && (
        <p id={`${id}-h`} className="mt-1 text-sm text-foreground">
          {hint}
        </p>
      )}
      <input
        id={id}
        type="text"
        autoComplete="off"
        spellCheck={false}
        aria-invalid={eroare ? true : undefined}
        aria-describedby={[hint && `${id}-h`, eroare && `${id}-e`].filter(Boolean).join(" ") || undefined}
        className={`mt-1.5 ${INPUT}`}
        {...input}
      />
      <Eroare id={`${id}-e`} text={eroare} />
    </div>
  );
}

/** Years and whole months, as two separate fields. */
export function Durata({
  legend,
  ani,
  luni,
  onAni,
  onLuni,
  eroare,
  children,
}: {
  legend: string;
  ani: string;
  luni: string;
  onAni: (value: string) => void;
  onLuni: (value: string) => void;
  eroare?: string;
  children?: ReactNode;
}) {
  const id = useId();
  const texte = useContext(TexteCalc);
  const field = (key: string, label: string, value: string, change: (value: string) => void) => (
    <div className="w-24 min-w-0">
      <label htmlFor={`${id}-${key}`} className="block text-sm">
        {label}
      </label>
      <input
        id={`${id}-${key}`}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        aria-invalid={eroare ? true : undefined}
        aria-describedby={eroare ? `${id}-e` : undefined}
        onChange={(event) => change(event.target.value)}
        className={`mt-1 ${INPUT}`}
      />
    </div>
  );
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-1.5 flex flex-wrap items-end gap-3">
        {field("ani", texte.ani, ani, onAni)}
        {field("luni", texte.luni, luni, onLuni)}
        {children}
      </div>
      <Eroare id={`${id}-e`} text={eroare} />
    </fieldset>
  );
}

export function Alegere<T extends string>({
  legend,
  optiuni,
  value,
  onChange,
  eroare,
  coloana = false,
}: {
  legend: string;
  optiuni: [T, string][];
  value?: T | "";
  onChange: (value: T) => void;
  eroare?: string;
  coloana?: boolean;
}) {
  const id = useId();
  return (
    <fieldset className="min-w-0" aria-describedby={eroare ? `${id}-e` : undefined}>
      <legend className="text-sm font-medium leading-relaxed">{legend}</legend>
      <div className={`mt-1 flex ${coloana ? "flex-col" : "flex-wrap gap-x-6"}`}>
        {optiuni.map(([key, label]) => (
          <label key={key} className="flex min-h-11 items-center gap-2 text-sm">
            <input
              type="radio"
              name={id}
              checked={value === key}
              aria-invalid={eroare ? true : undefined}
              onChange={() => onChange(key)}
              className="h-5 w-5 shrink-0 accent-[hsl(var(--primary))]"
            />
            {label}
          </label>
        ))}
      </div>
      <Eroare id={`${id}-e`} text={eroare} />
    </fieldset>
  );
}

/** One row of a result. */
export function Rand({ label, children, principal }: { label: string; children: ReactNode; principal?: boolean }) {
  return (
    <div className={`grid gap-0.5 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-4 ${principal ? "border-t border-border pt-3" : ""}`}>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={principal ? "text-xl font-bold leading-snug text-foreground" : ""}>{children}</dd>
    </div>
  );
}

function Oprit({ motive, extra }: { motive: Motiv[]; extra?: ReactNode }) {
  const texte = useContext(TexteCalc);
  return (
    <div className="rounded-md bg-background p-4" data-calc="stop">
      <p className="font-semibold">{texte.stop}</p>
      <ul className="mt-2 list-disc space-y-2 pl-5">
        {motive.map((motiv) => (
          <li key={motiv.id}>
            {motiv.text} {motiv.act && <>{texte.act}: {motiv.act}.</>}
          </li>
        ))}
      </ul>
      {extra}
      <Button asChild variant="outline" className="mt-4 min-h-11">
        <a href={CONTACT_ANCHOR}>{texte.contact}</a>
      </Button>
    </div>
  );
}

export default function CalculatorShell({
  nume,
  calc,
  onCalculeaza,
  onReset,
  children,
  stopExtra,
}: {
  nume: string;
  calc: Calculator;
  onCalculeaza: () => void;
  onReset: () => void;
  children: ReactNode;
  /** Shown under the stop reasons. */
  stopExtra?: ReactNode;
}) {
  const texte = useContext(TexteCalc);
  const form = useRef<HTMLFormElement>(null);
  // Until the page is interactive the fields stay disabled, so nothing typed can end up in a plain form request.
  const [activ, setActiv] = useState(false);
  useEffect(() => setActiv(true), []);
  useEffect(() => {
    if (Object.keys(calc.erori).length > 0) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [calc.erori]);
  const lista = calc.tip ? intrebari(calc.instrument, calc.tip, calc.raspunsuri, texte.set) : [];

  return (
    <div className="space-y-4" data-calculator={calc.instrument}>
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
          onCalculeaza();
        }}
      >
        <fieldset disabled={!activ} className="grid min-w-0 gap-5">
          <legend className="sr-only">{nume}</legend>
          {children}
          {lista.length > 0 && (
            <div className="grid min-w-0 gap-x-8 gap-y-4 border-t border-[#e8d9c5] pt-5 md:grid-cols-2">
              <p className="text-sm font-semibold md:col-span-2">{texte.verifica}</p>
              {lista.map((item, index) => (
                <Fragment key={item.id}>
                  {item.grup && item.grup !== lista[index - 1]?.grup && <p className="text-sm font-semibold md:col-span-2">{item.grup}</p>}
                  <Alegere
                    legend={item.text}
                    optiuni={texte.variante}
                    value={calc.raspunsuri[item.id]}
                    onChange={(value) => calc.raspunde(item.id, value)}
                    eroare={calc.erori[item.id]}
                  />
                </Fragment>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="premium" className="min-h-11">
              {texte.calculeaza}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => {
                onReset();
                calc.reset();
              }}
            >
              {texte.reseteaza}
            </Button>
          </div>
        </fieldset>
        <div aria-live="polite" className="text-sm leading-relaxed [&>*]:mt-4">
          {calc.stare?.tip === "stop" && <Oprit motive={calc.stare.motive} extra={stopExtra} />}
          {calc.stare?.tip === "rezultat" && (
            <div className="space-y-4 rounded-md bg-background p-4" data-calc="rezultat">
              {calc.stare.continut}
            </div>
          )}
        </div>
      </form>
      <div className="flex gap-3 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
        <p>{texte.avertisment}</p>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import { Alegere } from "@/components/executare/CalculatorShell";
import { Button } from "@/components/ui/button";
import type { Raspuns } from "@/lib/executare/filtre";
import { calculeaza, conditii, intrebari, moduri, orienteaza, variante, type Mod, type Tristate } from "@/lib/patrimoniu/patrimoniu.mjs";
import index from "@/lib/schemas/patrimoniu-index.json";

export const CALC_NOTE =
  "Calculul este orientativ și privește o singură faptă consumată, comisă de un adult. Pentru alte situații, verifică încadrarea și legea aplicabilă împreună cu un avocat.";
const OPTIUNI: [Raspuns, string][] = [
  ["da", "Da"],
  ["nu", "Nu"],
  ["nustiu", "Nu știu"],
];
const VALORI: Record<Raspuns, Tristate> = { da: true, nu: false, nustiu: null };
/** "Nu știu / alt articol": shown as chosen, passed to the calculation as an empty value. */
const ALT_ARTICOL = "alt";

type Raspunsuri = Record<string, Raspuns>;
const valoare = (raspuns?: Raspuns): Tristate => (raspuns ? VALORI[raspuns] : undefined);

/** Questions, buttons and result area. Answers live only in component state: nothing is stored or sent. */
function Instrument({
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
        <p className="rounded-lg border border-border bg-muted/40 p-4 text-sm">Pentru acest instrument activează JavaScript.</p>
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
              <Alegere key={key} legend={text} optiuni={OPTIUNI} value={raspunsuri[key]} onChange={(value) => onRaspuns(key, value)} />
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
              Reia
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

/** Statutory limits for theft (art. 228-229) or, with `mod="vehicul"`, for art. 230 alin. (1). */
export function CalculatorFurt({ mod }: { mod: Mod }) {
  const [baza, setBaza] = useState("");
  const [raspunsuri, setRaspunsuri] = useState<Raspunsuri>({});
  const [mesaj, setMesaj] = useState("");
  const vehicul = mod === "vehicul";
  return (
    <div className="space-y-4" data-instrument={`calculator-${mod}`}>
      <Instrument
        nume="Calculator orientativ pentru limitele de pedeapsă"
        inainte={
          <>
            <p className="text-sm font-semibold">{moduri.find(([key]) => key === mod)?.[1]}</p>
            <div>
              <label htmlFor="incadrare-baza" className="block text-sm font-medium">
                Încadrarea de bază din act
              </label>
              {vehicul && (
                <p id="incadrare-baza-ajutor" className="mt-1 text-sm">
                  Alege articolul la care trimite art. 230 alin. (1).
                </p>
              )}
              <select
                id="incadrare-baza"
                value={baza}
                aria-describedby={vehicul ? "incadrare-baza-ajutor" : undefined}
                onChange={(event) => {
                  setBaza(event.target.value);
                  setMesaj("");
                }}
                className="mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:max-w-md"
              >
                <option value="">Alege articolul și alineatul</option>
                {variante.map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
                <option value={ALT_ARTICOL}>Nu știu / alt articol</option>
              </select>
            </div>
          </>
        }
        grupuri={conditii.map((text, i) => [String(i), text])}
        raspunsuri={raspunsuri}
        onRaspuns={(key, value) => {
          setRaspunsuri((current) => ({ ...current, [key]: value }));
          setMesaj("");
        }}
        actiune="Calculează limitele"
        onActiune={() =>
          setMesaj(calculeaza({ baza: baza === ALT_ARTICOL ? "" : baza, mod, raspunsuri: conditii.map((_, i) => valoare(raspunsuri[i])) }).mesaj)
        }
        onReia={() => {
          setBaza("");
          setRaspunsuri({});
          setMesaj("");
        }}
        rezultat={mesaj && <p>{mesaj}</p>}
      />
      <div className="flex gap-3 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
        <p>{CALC_NOTE}</p>
      </div>
    </div>
  );
}

/** "Furt simplu sau calificat?": says what has to be clarified, never a verdict, and does not fill in the calculator. */
export function GhidFurt() {
  const [raspunsuri, setRaspunsuri] = useState<Raspunsuri>({});
  const [rezultat, setRezultat] = useState<ReturnType<typeof orienteaza> | null>(null);
  const pagina = rezultat?.status === "alternativa" ? index.pages.find((page) => page.slug === rezultat.slug) : undefined;
  return (
    <div data-instrument="ghid">
      <Instrument
        nume="Furt simplu sau calificat? Verifică împrejurările"
        grupuri={intrebari}
        raspunsuri={raspunsuri}
        onRaspuns={(key, value) => {
          setRaspunsuri((current) => ({ ...current, [key]: value }));
          setRezultat(null);
        }}
        actiune="Verifică împrejurările"
        onActiune={() => setRezultat(orienteaza(Object.fromEntries(intrebari.map(([key]) => [key, valoare(raspunsuri[key])]))))}
        onReia={() => {
          setRaspunsuri({});
          setRezultat(null);
        }}
        rezultat={
          rezultat && (
            <>
              <p>{rezultat.mesaj}</p>
              {pagina && (
                <p>
                  <Link to={pagina.path} className="text-primary underline hover:text-primary/80">
                    {`Vezi pagina despre ${pagina.breadcrumb.charAt(0).toLowerCase()}${pagina.breadcrumb.slice(1)}`}
                  </Link>
                </p>
              )}
            </>
          )
        }
      />
    </div>
  );
}

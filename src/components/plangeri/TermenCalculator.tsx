import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { aziBucuresti, dataRo, reper, type Reper } from "@/lib/plangeri/termen";
import { setFormActive } from "@/lib/plangeri/ui";

const INDIVIDUAL = "Pentru această situație, punctul de plecare trebuie verificat individual.";

type Outcome = { kind: "result"; value: Reper } | { kind: "note"; text: string } | null;

/** Orientative three-month marker. Nothing is stored or sent anywhere. */
export default function TermenCalculator() {
  const id = useId();
  const [date, setDate] = useState("");
  const [simple, setSimple] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>(null);

  const calculate = () => {
    if (!simple) return setOutcome({ kind: "note", text: INDIVIDUAL });
    try {
      const value = reper(date, true, aziBucuresti());
      setOutcome(value ? { kind: "result", value } : { kind: "note", text: INDIVIDUAL });
    } catch (error) {
      setOutcome({ kind: "note", text: error instanceof Error ? error.message : "Verifică data." });
    }
  };
  const reset = () => {
    setDate("");
    setSimple(false);
    setOutcome(null);
  };

  return (
    <form
      noValidate
      autoComplete="off"
      className="rounded-lg border border-[#e8d9c5] bg-[#faf0e6] p-5 md:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        calculate();
      }}
      onFocus={() => setFormActive(true)}
      onBlur={() => setFormActive(false)}
    >
      <div className="grid gap-4">
        <div>
          <label htmlFor={`${id}-data`} className="block text-sm font-medium">
            Data la care ai aflat despre faptă
          </label>
          <input
            id={`${id}-data`}
            type="date"
            value={date}
            max={aziBucuresti()}
            onChange={(event) => {
              setDate(event.target.value);
              setOutcome(null);
            }}
            className="mt-1.5 h-11 w-full max-w-xs rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>
        <label htmlFor={`${id}-simplu`} className="flex min-h-11 items-start gap-3 text-sm leading-relaxed">
          <input
            id={`${id}-simplu`}
            type="checkbox"
            checked={simple}
            onChange={(event) => {
              setSimple(event.target.checked);
              setOutcome(null);
            }}
            className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]"
          />
          <span>Sunt adult, acționez în nume propriu și cunosc data la care am aflat despre o faptă punctuală.</span>
        </label>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" variant="premium" className="min-h-11">
            Calculează reperul
          </Button>
          <Button type="button" variant="outline" className="min-h-11" onClick={reset}>
            Resetează
          </Button>
        </div>
      </div>
      <div aria-live="polite" className="mt-4 text-sm leading-relaxed">
        {outcome?.kind === "note" && <p>{outcome.text}</p>}
        {outcome?.kind === "result" && (
          <div className="rounded-md bg-background p-4">
            <p>
              Reperul de trei luni este <strong>{dataRo(outcome.value.iso)}</strong>. Dacă această zi este nelucrătoare,
              termenul se împlinește la sfârșitul primei zile lucrătoare următoare. Verifică sărbătorile legale și
              programul registraturii.
            </p>
            {outcome.value.weekend && <p className="mt-2">Data cade în weekend.</p>}
            {outcome.value.atins && (
              <p className="mt-2">Reperul este astăzi sau a trecut. Verifică urgent termenul aplicabil.</p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}

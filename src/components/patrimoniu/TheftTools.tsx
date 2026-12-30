import { useState } from "react";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import { bases, calculate, checks, guide, questions, type Mode } from "@/lib/propertyCrimes/property.mjs";
import Instrument, { valoare, type Raspunsuri, type TexteInstrument } from "./Instrument";

export const CALC_NOTE_EN =
  "This tool shows the statutory range for one completed offense committed by an adult. It cannot predict your sentence or account for other sentencing rules.";
const TEXTS: TexteInstrument = {
  optiuni: [
    ["da", "Yes"],
    ["nu", "No"],
    ["nustiu", "Not sure"],
  ],
  reia: "Start over",
  noscript: "Enable JavaScript to use this tool.",
};
const LEGENDS: Record<Mode, string> = {
  normal: "Article 228 or 229 without Article 230",
  vehicle: "Article 230(1) with Article 228 or 229",
};

/** Statutory range for theft (Articles 228-229) or, with `mode="vehicle"`, under Article 230(1). */
export function TheftCalculator({ mode }: { mode: Mode }) {
  const [base, setBase] = useState("");
  const [answers, setAnswers] = useState<Raspunsuri>({});
  const [message, setMessage] = useState("");
  return (
    <div className="space-y-4" data-tool={`calculator-${mode}`}>
      <Instrument
        texte={TEXTS}
        nume="Sentencing range calculator"
        inainte={
          <fieldset className="min-w-0">
            <legend className="mb-3 text-sm font-semibold">{LEGENDS[mode]}</legend>
            <label htmlFor="underlying-provision" className="block text-sm font-medium">
              Underlying provision in your document
            </label>
            <select
              id="underlying-provision"
              value={base}
              onChange={(event) => {
                setBase(event.target.value);
                setMessage("");
              }}
              className="mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:max-w-md"
            >
              <option value="">Choose an article and paragraph</option>
              {bases.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
              <option value="alt">Not sure / other provision</option>
            </select>
          </fieldset>
        }
        grupuri={checks.map((text, i) => [String(i), text])}
        raspunsuri={answers}
        onRaspuns={(key, value) => {
          setAnswers((current) => ({ ...current, [key]: value }));
          setMessage("");
        }}
        actiune="Calculate range"
        onActiune={() => setMessage(calculate({ base, mode, answers: checks.map((_, i) => valoare(answers[i])) }).message)}
        onReia={() => {
          setBase("");
          setAnswers({});
          setMessage("");
        }}
        rezultat={message && <p>{message}</p>}
      />
      <div className="flex gap-3 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
        <p>{CALC_NOTE_EN}</p>
      </div>
    </div>
  );
}

/** Theft or aggravated theft: names what to check, never a verdict, and does not fill in the calculator. */
export function TheftGuide() {
  const [answers, setAnswers] = useState<Raspunsuri>({});
  const [result, setResult] = useState<ReturnType<typeof guide> | null>(null);
  return (
    <div data-tool="guide">
      <Instrument
        texte={TEXTS}
        nume="Is it theft or aggravated theft?"
        grupuri={questions}
        raspunsuri={answers}
        onRaspuns={(key, value) => {
          setAnswers((current) => ({ ...current, [key]: value }));
          setResult(null);
        }}
        actiune="Check the circumstances"
        onActiune={() => setResult(guide(Object.fromEntries(questions.map(([key]) => [key, valoare(answers[key])]))))}
        onReia={() => {
          setAnswers({});
          setResult(null);
        }}
        rezultat={
          result && (
            <>
              <p>{result.message}</p>
              {result.status === "alternative" && (
                <p>
                  <Link to={`/en/services/${result.slug}`} className="text-primary underline hover:text-primary/80">
                    {result.label}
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

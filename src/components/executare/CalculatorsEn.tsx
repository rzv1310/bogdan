import { useState, type ComponentType } from "react";
import { Button } from "@/components/ui/button";
import { aziBucuresti } from "@/lib/plangeri/termen";
import { contopire, liberare, MOTIV_ZI, oprit, prescriptie, reabilitare, type Oprire, type TipReabilitare } from "@/lib/executare/calc";
import { durata, intreg } from "@/lib/executare/filtre";
import { dateEn, daysEn, SET_EN, termEn } from "@/lib/executare/questions-en";
import CalculatorShell, { Alegere, Camp, Durata, Rand, TexteCalc, useCalculator, type Erori, type TexteCalculator, type Verificare } from "./CalculatorShell";

export const DISCLAIMER_EN =
  "This estimate uses the information you enter. It does not establish eligibility or replace a review of the court and prison records.";
export const STOP_EN = "We cannot estimate this safely from the information provided. Please check the documents with a lawyer.";
const CHOOSE = "Choose an answer.";
const TEXTS: TexteCalculator = {
  set: SET_EN,
  variante: [
    ["da", "Yes"],
    ["nu", "No"],
    ["nustiu", "Not sure"],
  ],
  faraRaspuns: CHOOSE,
  ani: "Years",
  luni: "Months (0 to 11)",
  verifica: "Check whether the formula applies. Answer every question.",
  calculeaza: "Calculate",
  reseteaza: "Reset",
  stop: STOP_EN,
  act: "Document to check",
  contact: "Contact",
  avertisment: DISCLAIMER_EN,
  noscript: "Enable JavaScript to use the calculator. You can read the rules and download the form without it.",
};
/** The Romanian calculator shell with the English texts and questions. */
const inEnglish = (Calculator: ComponentType) =>
  function EnglishCalculator() {
    return (
      <TexteCalc.Provider value={TEXTS}>
        <Calculator />
      </TexteCalc.Provider>
    );
  };

const WHOLE_DAYS = "Enter a whole number of days, without decimals or signs.";
const TERM = "Enter whole years and months. Months range from 0 to 11 and the term must be longer than zero.";
const JUDGMENT = "the final judgment and the enforcement warrant";
const stop = (id: string, text: string, act: string): Verificare => ({ motive: [{ id, text, act }] });
const OVER_30 = stop("maxim", "The term exceeds the general maximum of 30 years of imprisonment.", JUDGMENT);
const BEFORE_CODE = "The date is earlier than 1 February 2014, when the current Criminal Code entered into force.";
/** Reason of a formula that refused to calculate. */
const refused = (r: Oprire, act: string) =>
  stop(
    "manual",
    r.motiv === MOTIV_ZI
      ? "The corresponding calendar date does not exist. Check the date individually."
      : "These records need individual review. No reliable estimate is available.",
    act,
  );
function dateError(iso: string, future = false): string | null {
  if (!/^\d{4}-\d\d-\d\d$/.test(iso)) return "Enter a valid date.";
  if (!future && iso > aziBucuresti()) return "This date cannot be in the future.";
  return null;
}
const DAY_BEFORE = "Under Article 186(1) of the Criminal Code, a year ends one day before the corresponding date.";

/* Article 100 */
function Parole() {
  const empty = { total: "", efectiv: "", credit: "", peste10: "", senior: "" };
  const [v, setV] = useState(empty);
  const calc = useCalculator("liberare", "inchisoare");
  const set = (key: keyof typeof empty) => (value: string) => {
    setV((current) => ({ ...current, [key]: value }));
    calc.schimba();
  };
  const check = (simplu: boolean): Verificare => {
    const [total, efectiv, credit] = [intreg(v.total), intreg(v.efectiv), intreg(v.credit)];
    const erori: Erori = {};
    if (!total) erori.total = WHOLE_DAYS;
    if (efectiv === null) erori.efectiv = WHOLE_DAYS;
    if (credit === null) erori.credit = `${WHOLE_DAYS} If there are none, enter 0.`;
    if (!v.peste10) erori.peste10 = CHOOSE;
    if (!v.senior) erori.senior = CHOOSE;
    if (total && efectiv !== null && efectiv > total) erori.efectiv = "The days actually served exceed the total sentence.";
    else if (total && efectiv !== null && credit !== null && efectiv + credit > total)
      erori.credit = "Days served and additional days together exceed the total sentence. Check that none are counted twice.";
    if (Object.keys(erori).length > 0) return { erori };
    if (v.peste10 === "nustiu" || v.senior === "nustiu")
      return stop("incadrare", "The threshold depends on whether the sentence exceeds 10 years and on the person's age.", "the final judgment and an identity document");
    const peste10 = v.peste10 === "da";
    if (total! > 9739) return stop("plafon", "Above 9,739 days, the 20-year cap and the person's age must be checked individually.", "the prison record");
    if ((peste10 && total! < 3653) || (!peste10 && total! > 3653))
      return stop("contradictie", "The answer about 10 years does not match the total sentence in days.", "the prison record and the final judgment");
    const r = liberare({ total: total!, efectiv: efectiv!, credit: credit!, peste10, senior: v.senior === "da", simplu });
    if (oprit(r)) return refused(r, "the prison record");
    return {
      rezultat: (
        <>
          <dl className="space-y-3">
            <Rand label="Figures used">
              {daysEn(total!)} in total, {daysEn(efectiv!)} actually served, {daysEn(credit!)} credited additionally
            </Rand>
            <Rand label="Total time threshold">
              {r.fractie} of {daysEn(total!)} = {daysEn(r.prag)}
            </Rand>
            <Rand label="Minimum actual time when additional credits are used">
              {r.fractieMinima} of {daysEn(total!)} = {daysEn(r.minim)}
            </Rand>
            <Rand label="Shortfall for each threshold">
              Total time: {daysEn(r.restPrag)}. Actual time: {daysEn(r.restMinim)}.
            </Rand>
            <Rand label="Additional actual days needed at the current credit balance" principal>
              {daysEn(r.ramase)}
            </Rand>
          </dl>
          {r.ramase === 0 && <p>Both numerical thresholds are met on these figures. The court must still assess the other conditions.</p>}
          <p className="text-muted-foreground">
            Assumptions: all figures describe the same day and no further days are credited. Fractions of a day are rounded up. Legal basis: Article 100 of the
            Criminal Code. This is not a release date.
          </p>
        </>
      ),
    };
  };
  const options: [string, string][] = TEXTS.variante;
  const field = (key: "total" | "efectiv" | "credit", label: string, hint?: string) => (
    <Camp label={label} hint={hint} value={v[key]} inputMode="numeric" eroare={calc.erori[key]} onChange={(event) => set(key)(event.target.value)} className="max-w-md" />
  );
  return (
    <CalculatorShell nume="Romanian parole calculator" calc={calc} onCalculeaza={() => calc.calculeaza(check)} onReset={() => setV(empty)}>
      {field("total", "Total sentence in days on the prison record")}
      {field("efectiv", "Days actually served, including custody already credited")}
      {field("credit", "Additional credited days, excluding actual time served", "If there are none, enter 0.")}
      <Alegere legend="Is the sentence longer than 10 years?" optiuni={options} value={v.peste10} onChange={set("peste10")} eroare={calc.erori.peste10} />
      <Alegere legend="Was the person at least 60 on the date of the record?" optiuni={options} value={v.senior} onChange={set("senior")} eroare={calc.erori.senior} />
    </CalculatorShell>
  );
}

/* Articles 165 to 168 and 186 */
const REHABILITATION: [TipReabilitare, string][] = [
  ["amenda", "Criminal fine paid in full"],
  ["inchisoare", "Prison sentence served"],
  ["suspendare", "Suspended prison sentence under supervision"],
];
const START_LABEL: Record<TipReabilitare, string> = {
  amenda: "Date of full payment",
  inchisoare: "Date the sentence was completed or legally deemed served",
  suspendare: "End of supervision",
};
function Rehabilitation() {
  const empty = { tip: "" as TipReabilitare | "", ani: "", luni: "", data: "" };
  const [v, setV] = useState(empty);
  const calc = useCalculator("reabilitare", v.tip);
  const set = (patch: Partial<typeof empty>) => {
    setV((current) => ({ ...current, ...patch }));
    calc.schimba();
  };
  const check = (simplu: boolean): Verificare => {
    if (!v.tip) return { erori: { tip: "Choose the sentence in the judgment." } };
    const erori: Erori = {};
    const luni = v.tip === "amenda" ? undefined : durata(v.ani, v.luni);
    if (luni === null) erori.durata = TERM;
    const wrongDate = dateError(v.data, v.tip === "suspendare");
    if (wrongDate) erori.data = wrongDate;
    if (Object.keys(erori).length > 0) return { erori };
    if (v.tip === "suspendare" && luni! > 36)
      return stop("suspendare-3", "Suspension under supervision applies to prison terms of up to 3 years. The term entered does not match.", JUDGMENT);
    if (luni && luni > 360) return OVER_30;
    if (v.data < "2014-02-01") return stop("veche", BEFORE_CODE, "the judgment and proof of completion");
    const r = reabilitare({ tip: v.tip, luni: luni ?? undefined, start: v.data, simplu });
    if (oprit(r)) return refused(r, "proof of the date entered");
    const automatic = r.procedura === "de drept";
    return {
      rezultat: (
        <>
          {v.data > aziBucuresti() && <p className="font-semibold">Assuming that supervision ends on the date entered</p>}
          <dl className="space-y-3">
            <Rand label="Type of rehabilitation">{automatic ? "Automatic" : "Judicial"}</Rand>
            <Rand label="Waiting period">
              {r.ani} years{luni ? `, for a term of ${termEn(luni)}` : ", for a criminal fine"}
            </Rand>
            <Rand label="Calculation">
              {dateEn(v.data)} + {r.ani} years, minus one day
            </Rand>
            <Rand label="Estimated last day of the waiting period" principal>
              {dateEn(r.reper)}
            </Rand>
          </dl>
          {automatic ? (
            <p>A judicial application is generally unnecessary. If the entry remains, check the certificate and the record.</p>
          ) : (
            <p>
              Check the remaining conditions and documents before applying.{" "}
              <a href="#prepare-online" className="text-primary underline underline-offset-2">
                Prepare your application online
              </a>
            </p>
          )}
          <p className="text-muted-foreground">
            {DAY_BEFORE} Assumptions: a single conviction and no other offense during the period. Legal basis: {automatic ? "Article 165" : "Articles 166 and 168"} and
            Article 167 of the Criminal Code.
          </p>
        </>
      ),
    };
  };
  return (
    <CalculatorShell nume="Romanian rehabilitation calculator" calc={calc} onCalculeaza={() => calc.calculeaza(check)} onReset={() => setV(empty)}>
      <Alegere legend="Sentence in the final judgment" optiuni={REHABILITATION} value={v.tip} onChange={(tip) => set({ tip, data: "" })} eroare={calc.erori.tip} coloana />
      {v.tip && v.tip !== "amenda" && (
        <Durata legend="Length of the prison term" ani={v.ani} luni={v.luni} onAni={(ani) => set({ ani })} onLuni={(luni) => set({ luni })} eroare={calc.erori.durata} />
      )}
      {v.tip && (
        <Camp
          label={START_LABEL[v.tip]}
          type="date"
          value={v.data}
          max={v.tip === "suspendare" ? undefined : aziBucuresti()}
          eroare={calc.erori.data}
          onChange={(event) => set({ data: event.target.value })}
          className="max-w-xs"
        />
      )}
    </CalculatorShell>
  );
}

/* Articles 38 to 40 and 186 */
function CombinedSentences() {
  const row = (id: number) => ({ id, ani: "", luni: "" });
  const [mode, setMode] = useState<"" | "confirmed" | "simulation">("");
  const [rows, setRows] = useState([row(1), row(2)]);
  const calc = useCalculator("contopire", "inchisoare");
  const change = (id: number, patch: { ani?: string; luni?: string }) => {
    setRows((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
    calc.schimba();
  };
  const check = (simplu: boolean): Verificare => {
    const erori: Erori = {};
    if (!mode) erori.mod = "Choose one of the options.";
    const terms = rows.map((item) => durata(item.ani, item.luni));
    terms.forEach((months, index) => {
      if (months === null) erori[`rand-${rows[index].id}`] = TERM;
    });
    if (Object.keys(erori).length > 0) return { erori };
    const values = terms as number[];
    const longest = Math.max(...values);
    if (longest + (values.reduce((a, b) => a + b, 0) - longest) / 3 > 360) return OVER_30;
    const r = contopire({ pedepse: values, simplu });
    if (oprit(r)) return refused(r, "all judgments");
    return {
      rezultat: (
        <>
          <dl className="space-y-3">
            <Rand label="Longest individual term">{termEn(r.baza)}</Rand>
            <Rand label="Sum of remaining terms">{termEn(r.rest)}</Rand>
            <Rand label="One-third addition">
              {termEn(r.rest)} ÷ 3 = {termEn(r.sporLuni, r.sporZile)}
            </Rand>
            <Rand label="Combined term before deductions" principal>
              {termEn(r.totalLuni, r.totalZile)}
            </Rand>
          </dl>
          <p>Time left to serve must be calculated separately.</p>
          <p className="text-muted-foreground">
            Assumptions: {mode === "confirmed" ? "the offenses have been confirmed as concurrent" : "a simulation of the formula for concurrent offenses"} and every
            penalty is imprisonment.{r.sporZile > 0 && " For the remainder, a month counts as 30 days under Article 186 of the Criminal Code."} Legal basis: Articles 38 to
            40 of the Criminal Code.
          </p>
        </>
      ),
    };
  };
  return (
    <CalculatorShell
      nume="Combined prison sentence calculator"
      calc={calc}
      onCalculeaza={() => calc.calculeaza(check)}
      onReset={() => {
        setMode("");
        setRows([row(1), row(2)]);
      }}
    >
      <Alegere
        legend="What do you want to calculate?"
        optiuni={[
          ["confirmed", "The offenses have been confirmed as concurrent under Romanian law"],
          ["simulation", "I only want to simulate the formula"],
        ]}
        value={mode}
        onChange={(value) => {
          setMode(value);
          calc.schimba();
        }}
        eroare={calc.erori.mod}
        coloana
      />
      {rows.map((item, index) => (
        <Durata
          key={item.id}
          legend={`Individual prison term ${index + 1}`}
          ani={item.ani}
          luni={item.luni}
          onAni={(ani) => change(item.id, { ani })}
          onLuni={(luni) => change(item.id, { luni })}
          eroare={calc.erori[`rand-${item.id}`]}
        >
          {rows.length > 2 && (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              aria-label={`Remove individual prison term ${index + 1}`}
              onClick={() => {
                setRows((current) => current.filter((other) => other.id !== item.id));
                calc.schimba();
              }}
            >
              Remove
            </Button>
          )}
        </Durata>
      ))}
      {rows.length < 100 && (
        <div>
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => {
              setRows((current) => [...current, row(Math.max(...current.map((item) => item.id)) + 1)]);
              calc.schimba();
            }}
          >
            Add a sentence
          </Button>
        </div>
      )}
    </CalculatorShell>
  );
}

/* Articles 161 to 164 and 186 */
function Limitation() {
  const empty = { tip: "" as "" | "amenda" | "inchisoare", ani: "", luni: "", data: "" };
  const [v, setV] = useState(empty);
  const calc = useCalculator("prescriptie", v.tip);
  const set = (patch: Partial<typeof empty>) => {
    setV((current) => ({ ...current, ...patch }));
    calc.schimba();
  };
  const check = (simplu: boolean): Verificare => {
    if (!v.tip) return { erori: { tip: "Choose the sentence in the judgment." } };
    const erori: Erori = {};
    const luni = v.tip === "amenda" ? undefined : durata(v.ani, v.luni);
    if (luni === null) erori.durata = TERM;
    const wrongDate = dateError(v.data);
    if (wrongDate) erori.data = wrongDate;
    if (Object.keys(erori).length > 0) return { erori };
    if (luni && luni > 360) return OVER_30;
    if (v.data < "2014-02-01") return stop("veche", BEFORE_CODE, "the judgment and proof of its finality date");
    const r = prescriptie({ tip: v.tip, luni: luni ?? undefined, start: v.data, simplu });
    if (oprit(r)) return refused(r, "proof of the finality date");
    const operation =
      v.tip === "amenda"
        ? "3 years, the period for a criminal fine"
        : luni! > 180
          ? "20 years, the period for imprisonment exceeding 15 years"
          : `5 years + ${termEn(luni!)}${60 + luni! > 180 ? ", capped at 15 years" : ""}`;
    return {
      rezultat: (
        <>
          <dl className="space-y-3">
            <Rand label="Date the judgment became final">{dateEn(v.data)}</Rand>
            <Rand label="Calculation">{operation}</Rand>
            <Rand label="Basic limitation period">{termEn(r.luni)}</Rand>
            <Rand label="Estimated end date under the stated assumptions" principal>
              {dateEn(r.reper)}
            </Rand>
          </dl>
          <p>This result does not confirm the status of a warrant. Do not rely on it for travel.</p>
          <p className="text-muted-foreground">
            {DAY_BEFORE} Assumptions: enforcement has not started and none of the listed events occurred. Legal basis: Article 162 of the Criminal Code.
          </p>
        </>
      ),
    };
  };
  return (
    <CalculatorShell
      nume="Sentence enforcement limitation calculator"
      calc={calc}
      onCalculeaza={() => calc.calculeaza(check)}
      onReset={() => setV(empty)}
      stopExtra={
        <p className="mt-3">
          Article 161 of the Criminal Code lists the offenses for which enforcement of the principal sentence is not subject to limitation. You can still read the{" "}
          <a href="#general-periods" className="text-primary underline underline-offset-2">
            general limitation periods
          </a>
          .
        </p>
      }
    >
      <Alegere
        legend="Sentence in the final judgment"
        optiuni={[
          ["amenda", "Criminal fine"],
          ["inchisoare", "Prison term to be enforced"],
        ]}
        value={v.tip}
        onChange={(tip) => set({ tip })}
        eroare={calc.erori.tip}
        coloana
      />
      {v.tip === "inchisoare" && (
        <Durata legend="Length of the term to be enforced" ani={v.ani} luni={v.luni} onAni={(ani) => set({ ani })} onLuni={(luni) => set({ luni })} eroare={calc.erori.durata} />
      )}
      {v.tip && (
        <Camp
          label="Date the judgment became final"
          type="date"
          value={v.data}
          max={aziBucuresti()}
          eroare={calc.erori.data}
          onChange={(event) => set({ data: event.target.value })}
          className="max-w-xs"
        />
      )}
    </CalculatorShell>
  );
}

export const ParoleCalculator = inEnglish(Parole);
export const RehabilitationCalculator = inEnglish(Rehabilitation);
export const CombinedSentencesCalculator = inEnglish(CombinedSentences);
export const LimitationCalculator = inEnglish(Limitation);

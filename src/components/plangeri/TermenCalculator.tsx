import { useId, useState } from "react";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { aziBucuresti, dataRo, mesajUrgenta, reper } from "@/lib/plangeri/termen";
import { CALENDAR_ACTUALIZAT } from "@/lib/termene/sarbatori";
import { termenPeLuni, zileIntre, zileRo, ziuaSaptamanii, type NivelUrgenta, type RolZi, type Termen } from "@/lib/termene/termen";
import { setFormActive } from "@/lib/plangeri/ui";

const INDIVIDUAL = "Pentru această situație, punctul de plecare trebuie verificat individual.";

export const DISCLAIMER =
  "Acest calculator are caracter orientativ și nu înlocuiește consultanța juridică individuală. Calculul ține cont de weekenduri și de sărbătorile legale din România. Zilele libere suplimentare acordate personalului bugetar sunt semnalate separat, deoarece aplicabilitatea lor asupra termenelor procedurale poate varia. Data de la care începe să curgă termenul și data expirării acestuia pot depinde de circumstanțele concrete ale cazului și de dispozițiile legale aplicabile. Îți recomand să nu aștepți ultima zi pentru depunerea plângerii și să consulți un avocat dacă ai nelămuriri privind termenul legal.";

const LEGAL = [
  ["art. 269", "https://penal.ro/codul-de-procedura-penala/articolul/269"],
  ["art. 296", "https://penal.ro/codul-de-procedura-penala/articolul/296"],
  ["art. 139", "https://legislatie.just.ro/Public/DetaliiDocument/128647"],
] as const;

const linkClass =
  "text-primary underline underline-offset-2 hover:no-underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

// Text and background pairs with a contrast of at least 7:1.
const NIVEL: Record<NivelUrgenta, string> = {
  verde: "border-[#b7dfc3] bg-[#e8f5ec] text-[#14532d]",
  galben: "border-[#ecd98a] bg-[#fef9c3] text-[#713f12]",
  portocaliu: "border-[#f5c9a0] bg-[#ffedd5] text-[#7c2d12]",
  rosu: "border-[#f3b4b4] bg-[#fee2e2] text-[#7f1d1d]",
};

const MOTIV: Record<RolZi, string> = {
  ajustare: "termenul trece la ziua următoare",
  punte: "nu mută termenul estimat; este semnalată separat, ca posibilă prelungire",
  prelungire: "contează doar pentru posibila prelungire",
};

const zi = (iso: string) => `${ziuaSaptamanii(iso)}, ${dataRo(iso)}`;

type Outcome = { kind: "result"; value: Termen; azi: string } | { kind: "note"; text: string } | null;

function Rezultat({ termen, azi }: { termen: Termen; azi: string }) {
  const row = "grid gap-0.5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-4";
  const term = "text-muted-foreground";
  if (!termen.acoperit || !termen.principal)
    return (
      <div className="rounded-md bg-background p-4" data-termen="neacoperit">
        <dl className="space-y-3">
          <div className={row}>
            <dt className={term}>Data la care ai aflat despre faptă</dt>
            <dd>{zi(termen.start)}</dd>
          </div>
          <div className={row}>
            <dt className={term}>Împlinirea celor 3 luni calendaristice</dt>
            <dd>{zi(termen.reper)}</dd>
          </div>
        </dl>
        <p className={`mt-4 rounded-md border p-3 ${NIVEL.galben}`}>
          Anul {termen.anNeacoperit} nu este acoperit de calendarul verificat al zilelor nelucrătoare. Calculatorul nu
          afișează o ultimă zi estimată pentru această dată. Verifică separat weekendurile și sărbătorile legale.
        </p>
      </div>
    );

  const ramase = zileIntre(azi, termen.principal);
  const urgenta = mesajUrgenta(ramase);
  const mutat = termen.principal !== termen.reper;
  return (
    <div className="rounded-md bg-background p-4" data-termen="rezultat">
      <dl className="space-y-3">
        <div className={row}>
          <dt className={term}>Data la care ai aflat despre faptă</dt>
          <dd>{zi(termen.start)}</dd>
        </div>
        <div className={row}>
          <dt className={term}>Împlinirea celor 3 luni calendaristice</dt>
          <dd>{zi(termen.reper)}</dd>
        </div>
        <div className={row}>
          <dt className={term}>Zile nelucrătoare identificate</dt>
          <dd>
            {termen.zile.length === 0 ? (
              "Niciuna. Cele 3 luni se împlinesc într-o zi lucrătoare, iar termenul nu se mută."
            ) : (
              <>
                <ul className="space-y-1.5">
                  {termen.zile.map((item) => (
                    <li key={item.data}>
                      <span className="font-medium">{zi(item.data)}</span>: {item.etichete.join(" · ")} ({MOTIV[item.rol]}).
                    </li>
                  ))}
                </ul>
                {mutat && (
                  <p className="mt-2">
                    Termenul se împlinește la sfârșitul primei zile lucrătoare următoare: {zi(termen.principal)}.
                  </p>
                )}
              </>
            )}
          </dd>
        </div>
        <div className={`${row} border-t border-border pt-3`}>
          <dt className={term}>Ultima zi estimată pentru depunerea plângerii</dt>
          <dd className="text-xl font-bold leading-snug text-foreground md:text-2xl" data-termen-principal={termen.principal}>
            {zi(termen.principal)}
          </dd>
        </div>
        <div className={row}>
          <dt className={term}>Zile calendaristice rămase</dt>
          <dd data-termen-ramase={ramase}>
            {ramase >= 0 ? (ramase === 0 ? "0 zile" : zileRo(ramase)) : `0 zile (termen estimat depășit cu ${zileRo(ramase)})`}
          </dd>
        </div>
      </dl>
      <p className={`mt-4 rounded-md border p-3 font-medium ${NIVEL[urgenta.nivel]}`} data-termen-urgenta={urgenta.nivel}>
        {urgenta.mesaj}
      </p>
      {termen.punte && termen.prelungire && (
        <p className="mt-3 rounded-md border border-[#ecd98a] bg-[#fffbe0] p-3 text-foreground" data-termen-prelungire={termen.prelungire}>
          Atenție! Termenul estimat coincide cu o zi liberă acordată personalului bugetar. În funcție de aplicabilitatea
          acestei zile nelucrătoare, termenul s-ar putea prelungi până la {dataRo(termen.prelungire)}. Îți recomand să
          verifici situația înainte de a amâna depunerea plângerii.
        </p>
      )}
    </div>
  );
}

/** Three-month term with weekends and legal holidays. Calculated in the browser; nothing is stored or sent anywhere. */
export default function TermenCalculator() {
  const id = useId();
  const [date, setDate] = useState("");
  const [simple, setSimple] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>(null);

  const calculate = () => {
    if (!simple) return setOutcome({ kind: "note", text: INDIVIDUAL });
    try {
      const azi = aziBucuresti();
      const value = reper(date, true, azi);
      setOutcome(value ? { kind: "result", value: termenPeLuni(date, 3), azi } : { kind: "note", text: INDIVIDUAL });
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
    <div className="space-y-4">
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
              Calculează termenul
            </Button>
            <Button type="button" variant="outline" className="min-h-11" onClick={reset}>
              Resetează
            </Button>
          </div>
        </div>
        <div aria-live="polite" className="mt-4 text-sm leading-relaxed">
          {outcome?.kind === "note" && <p>{outcome.text}</p>}
          {outcome?.kind === "result" && <Rezultat termen={outcome.value} azi={outcome.azi} />}
        </div>
      </form>

      <div className="flex gap-3 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-foreground" data-termen-disclaimer>
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
        <div className="space-y-3">
          <p>{DISCLAIMER}</p>
          <p>
            Temei legal: <LegalLink index={0} /> și <LegalLink index={1} /> din Codul de procedură penală,{" "}
            <LegalLink index={2} /> din Codul muncii.
          </p>
          <p>Calendarul zilelor nelucrătoare a fost actualizat ultima dată la {dataRo(CALENDAR_ACTUALIZAT)}.</p>
        </div>
      </div>
    </div>
  );
}

function LegalLink({ index }: { index: number }) {
  const [label, href] = LEGAL[index];
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className={linkClass}>
      {label}
    </a>
  );
}

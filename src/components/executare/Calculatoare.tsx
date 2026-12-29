import { useState } from "react";
import { Button } from "@/components/ui/button";
import { aziBucuresti } from "@/lib/plangeri/termen";
import { contopire, liberare, oprit, prescriptie, reabilitare, type TipReabilitare } from "@/lib/executare/calc";
import { dataCifre, durata, durataText, intreg, zileText, type Motiv } from "@/lib/executare/filtre";
import CalculatorShell, { Alegere, Camp, Durata, Rand, useCalculator, type Erori, type Verificare } from "./CalculatorShell";

const NUMAR = "Scrie un număr întreg de zile, fără virgulă sau semn.";
const DURATA = "Completează anii și lunile cu numere întregi. Lunile sunt între 0 și 11, iar durata trebuie să fie mai mare de zero.";
const HOTARARE = "hotărârea definitivă și mandatul de executare";
const stop = (id: string, text: string, act: string): Verificare => ({ motive: [{ id, text, act }] });
const PESTE_30: Motiv = { id: "maxim", text: "Durata depășește maximul general de 30 de ani al închisorii.", act: HOTARARE };
const PREA_VECHE = "Data este anterioară lui 1 februarie 2014, când a intrat în vigoare actualul Cod penal. Legea aplicabilă trebuie verificată individual.";

/** Errors of a date that must exist and be in the past (unless `viitor`). */
function verificaData(iso: string, viitor = false): string | null {
  if (!/^\d{4}-\d\d-\d\d$/.test(iso)) return "Completează o dată validă.";
  if (!viitor && iso > aziBucuresti()) return "Alege o dată care nu este în viitor.";
  return null;
}
const ZI = "Potrivit art. 186 alin. (1) Cod penal, anul se socotește împlinit cu o zi înainte de ziua corespunzătoare.";

/* Liberare condiționată */
export function CalculatorLiberare() {
  const gol = { total: "", efectiv: "", credit: "", peste10: "", senior: "" };
  const [v, setV] = useState(gol);
  const calc = useCalculator("liberare", "inchisoare");
  const set = (key: keyof typeof gol) => (value: string) => {
    setV((current) => ({ ...current, [key]: value }));
    calc.schimba();
  };
  const verifica = (simplu: boolean): Verificare => {
    const [total, efectiv, credit] = [intreg(v.total), intreg(v.efectiv), intreg(v.credit)];
    const erori: Erori = {};
    if (!total) erori.total = NUMAR;
    if (efectiv === null) erori.efectiv = NUMAR;
    if (credit === null) erori.credit = `${NUMAR} Dacă nu există, scrie 0.`;
    if (!v.peste10) erori.peste10 = "Alege un răspuns.";
    if (!v.senior) erori.senior = "Alege un răspuns.";
    if (total && efectiv !== null && efectiv > total) erori.efectiv = "Zilele executate efectiv depășesc durata totală.";
    else if (total && efectiv !== null && credit !== null && efectiv + credit > total)
      erori.credit = "Zilele executate și cele suplimentare depășesc împreună durata totală. Verifică dacă nu sunt numărate de două ori.";
    if (Object.keys(erori).length > 0) return { erori };
    const FISA = "fișa cu situația executării, de la penitenciar";
    if (v.peste10 === "nustiu" || v.senior === "nustiu")
      return stop("incadrare", "Fracția depinde de durata pedepsei față de 10 ani și de vârsta persoanei. Ambele trebuie cunoscute.", "hotărârea definitivă și actul de identitate");
    const peste10 = v.peste10 === "da";
    if (total! > 9739)
      return stop(
        "plafon",
        "La peste 9.739 de zile trebuie verificate plafonul de 20 de ani și regula aplicabilă în funcție de vârstă. Nu aplic un plafon fix în zile.",
        FISA,
      );
    if ((peste10 && total! < 3653) || (!peste10 && total! > 3653))
      return stop("contradictie", "Răspunsul despre pragul de 10 ani nu se potrivește cu durata totală în zile.", `${FISA}, și hotărârea definitivă`);
    const r = liberare({ total: total!, efectiv: efectiv!, credit: credit!, peste10, senior: v.senior === "da", simplu });
    if (oprit(r)) return stop("manual", r.motiv, FISA);
    return {
      rezultat: (
        <>
          <dl className="space-y-3">
            <Rand label="Baza">
              {zileText(total!)} în total, {zileText(efectiv!)} executate efectiv, {zileText(credit!)} recunoscute suplimentar
            </Rand>
            <Rand label="Fracția totală">
              {r.fractie} din {zileText(total!)} = {zileText(r.prag)}
            </Rand>
            <Rand label="Minimul efectiv când se valorifică zile suplimentare">
              {credit === 0
                ? "Nu ai introdus zile suplimentare, așa că ținta este fracția totală."
                : `${r.fractieMinima} din ${zileText(total!)} = ${zileText(r.minim)}`}
            </Rand>
            <Rand label="Zile lipsă la fiecare prag">
              La fracția totală: {zileText(r.restPrag)}.{credit !== 0 && <> La minimul efectiv: {zileText(r.restMinim)}.</>}
            </Rand>
            <Rand label="Diferența estimată în zile, fără alte zile câștigate" principal>
              {zileText(credit === 0 ? r.restPrag : r.ramase)}
            </Rand>
          </dl>
          {(credit === 0 ? r.restPrag : r.ramase) === 0 && (
            <p>Pragurile aritmetice sunt atinse în această simulare. Instanța verifică și celelalte condiții.</p>
          )}
          <p>Rotunjirea este orientativă. Verifică fracțiile înscrise de penitenciar.</p>
          {v.senior === "nu" && <p>La împlinirea vârstei de 60 de ani calculul trebuie refăcut.</p>}
          <p className="text-muted-foreground">
            Ipoteze: cifrele sunt din aceeași zi și nu mai apar alte zile câștigate. Temei: art. 100 Cod penal. Rezultatul nu este o dată de punere în libertate.
          </p>
        </>
      ),
    };
  };
  const danu: [string, string][] = [["da", "Da"], ["nu", "Nu"], ["nustiu", "Nu știu"]];
  const camp = (key: "total" | "efectiv" | "credit", label: string, hint?: string) => (
    <Camp label={label} hint={hint} value={v[key]} inputMode="numeric" eroare={calc.erori[key]} onChange={(event) => set(key)(event.target.value)} className="max-w-md" />
  );
  return (
    <CalculatorShell nume="Calculator de liberare condiționată" calc={calc} onCalculeaza={() => calc.calculeaza(verifica)} onReset={() => setV(gol)}>
      {camp("total", "Durata totală din evidența penitenciarului, în zile")}
      {camp("efectiv", "Zile executate efectiv, inclusiv deducerile deja recunoscute")}
      {camp("credit", "Zile recunoscute suplimentar, fără zilele efective", "Dacă nu există, scrie 0.")}
      <Alegere legend="Pedeapsa depășește 10 ani?" optiuni={danu} value={v.peste10} onChange={set("peste10")} eroare={calc.erori.peste10} />
      <Alegere
        legend="Persoana a împlinit deja 60 de ani la data situației folosite?"
        optiuni={danu}
        value={v.senior}
        onChange={set("senior")}
        eroare={calc.erori.senior}
      />
    </CalculatorShell>
  );
}

/* Reabilitare */
const TIP_REABILITARE: [TipReabilitare, string][] = [
  ["amenda", "Amendă penală achitată integral"],
  ["inchisoare", "Închisoare executată"],
  ["suspendare", "Închisoare cu suspendare sub supraveghere"],
];
const DATA_REABILITARE: Record<TipReabilitare, string> = {
  amenda: "Data plății integrale",
  inchisoare: "Data la care s-a încheiat executarea",
  suspendare: "Data la care se împlinește termenul de supraveghere",
};
export function CalculatorReabilitare() {
  const gol = { tip: "" as TipReabilitare | "", ani: "", luni: "", data: "" };
  const [v, setV] = useState(gol);
  const calc = useCalculator("reabilitare", v.tip);
  const set = (patch: Partial<typeof gol>) => {
    setV((current) => ({ ...current, ...patch }));
    calc.schimba();
  };
  const verifica = (simplu: boolean): Verificare => {
    if (!v.tip) return { erori: { tip: "Alege pedeapsa din hotărâre." } };
    const erori: Erori = {};
    const luni = v.tip === "amenda" ? undefined : durata(v.ani, v.luni);
    if (luni === null) erori.durata = DURATA;
    const eroareData = verificaData(v.data, v.tip === "suspendare");
    if (eroareData) erori.data = eroareData;
    if (Object.keys(erori).length > 0) return { erori };
    if (v.tip === "suspendare" && luni! > 36)
      return stop("suspendare-3", "Suspendarea sub supraveghere privește o pedeapsă de cel mult 3 ani. Durata introdusă nu se potrivește.", HOTARARE);
    if (luni && luni > 360) return { motive: [PESTE_30] };
    if (v.data < "2014-02-01") return stop("veche", PREA_VECHE, "hotărârea și dovada executării");
    const r = reabilitare({ tip: v.tip, luni: luni ?? undefined, start: v.data, simplu });
    if (oprit(r)) return stop("manual", r.motiv, "dovada datei introduse");
    const viitor = v.data > aziBucuresti();
    return {
      rezultat: (
        <>
          {viitor && <p className="font-semibold">Dacă supravegherea se încheie la data indicată</p>}
          <dl className="space-y-3">
            <Rand label="Forma de reabilitare analizată">Reabilitare {r.procedura}</Rand>
            <Rand label="Termen">
              {r.ani} ani{luni ? `, pentru o pedeapsă de ${durataText(luni)}` : ", pentru amendă penală"}
            </Rand>
            <Rand label="Data de la care curge">{dataCifre(v.data)}</Rand>
            <Rand label="Operația">
              {dataCifre(v.data)} + {r.ani} ani, minus o zi
            </Rand>
            <Rand label="Data orientativă a împlinirii" principal>
              {dataCifre(r.reper)}
            </Rand>
          </dl>
          {r.procedura === "de drept" ? (
            <p>
              În situația indicată, verifică mai întâi mențiunile din cazier. Cererea de reabilitare judecătorească nu este procedura obișnuită pentru acest caz.
            </p>
          ) : (
            <div>
              <p className="font-semibold">Ce mai trebuie verificat potrivit art. 168 Cod penal</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Dacă nu a fost săvârșită o altă infracțiune în intervalul legal.</li>
                <li>Dacă au fost achitate integral cheltuielile de judecată.</li>
                <li>
                  Dacă au fost îndeplinite obligațiile civile ori există dovada că nu a fost posibil sau că partea civilă a renunțat la despăgubiri.
                </li>
              </ul>
              <p className="mt-3">
                <a href="#model-cerere" className="text-primary underline underline-offset-2">
                  Vezi modelul de cerere
                </a>
              </p>
            </div>
          )}
          <p className="text-muted-foreground">
            {ZI} Temei: {r.procedura === "de drept" ? "art. 165" : "art. 166"} și art. 167 Cod penal. Ipoteze: o singură condamnare și nicio altă infracțiune în interval.
          </p>
        </>
      ),
    };
  };
  return (
    <CalculatorShell nume="Calculator pentru termenul de reabilitare" calc={calc} onCalculeaza={() => calc.calculeaza(verifica)} onReset={() => setV(gol)}>
      <Alegere legend="Pedeapsa din hotărârea definitivă" optiuni={TIP_REABILITARE} value={v.tip} onChange={(tip) => set({ tip, data: "" })} eroare={calc.erori.tip} coloana />
      {v.tip && v.tip !== "amenda" && (
        <Durata legend="Durata închisorii" ani={v.ani} luni={v.luni} onAni={(ani) => set({ ani })} onLuni={(luni) => set({ luni })} eroare={calc.erori.durata} />
      )}
      {v.tip && (
        <Camp
          label={DATA_REABILITARE[v.tip]}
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

/* Contopire */
export function CalculatorContopire() {
  const rand = (id: number) => ({ id, ani: "", luni: "" });
  const [mod, setMod] = useState<"" | "stabilit" | "simulare">("");
  const [randuri, setRanduri] = useState([rand(1), rand(2)]);
  const calc = useCalculator("contopire", "inchisoare");
  const schimba = (id: number, patch: { ani?: string; luni?: string }) => {
    setRanduri((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
    calc.schimba();
  };
  const verifica = (simplu: boolean): Verificare => {
    const erori: Erori = {};
    if (!mod) erori.mod = "Alege una dintre variante.";
    const pedepse = randuri.map((item) => durata(item.ani, item.luni));
    pedepse.forEach((luni, index) => {
      if (luni === null) erori[`rand-${randuri[index].id}`] = DURATA;
    });
    if (Object.keys(erori).length > 0) return { erori };
    const valori = pedepse as number[];
    const baza = Math.max(...valori);
    const rest = valori.reduce((a, b) => a + b, 0) - baza;
    if (baza + rest / 3 > 360)
      return stop("maxim", "Rezultatul depășește maximul general de 30 de ani al închisorii. Trebuie aplicate reguli separate.", "toate hotărârile de condamnare");
    const r = contopire({ pedepse: valori, simplu });
    if (oprit(r)) return stop("manual", r.motiv, "toate hotărârile de condamnare");
    return {
      rezultat: (
        <>
          <dl className="space-y-3">
            <Rand label="Pedeapsa de bază">{durataText(r.baza)}</Rand>
            <Rand label="Suma celorlalte pedepse">{durataText(r.rest)}</Rand>
            <Rand label="Sporul de o treime">
              {durataText(r.rest)} : 3 = {durataText(r.sporLuni, r.sporZile)}
            </Rand>
            <Rand label="Pedeapsa rezultantă" principal>
              {durataText(r.totalLuni, r.totalZile)}
            </Rand>
          </dl>
          <p>Rezultatul estimează pedeapsa rezultantă. Durata rămasă de executat se stabilește separat.</p>
          <p className="text-muted-foreground">
            Ipoteze: {mod === "stabilit" ? "concursul de infracțiuni este deja stabilit" : "simulare a formulei pentru infracțiuni concurente"} și toate pedepsele sunt cu închisoarea.
            {r.sporZile > 0 && " Pentru restul împărțirii, luna este socotită de 30 de zile, potrivit art. 186 alin. (2) Cod penal."} Temei: art. 39 alin. (1) lit. b) Cod penal.
          </p>
        </>
      ),
    };
  };
  return (
    <CalculatorShell
      nume="Calculator pentru contopirea pedepselor"
      calc={calc}
      onCalculeaza={() => calc.calculeaza(verifica)}
      onReset={() => {
        setMod("");
        setRanduri([rand(1), rand(2)]);
      }}
    >
      <Alegere
        legend="Ce vrei să calculezi?"
        optiuni={[
          ["stabilit", "Concursul de infracțiuni este deja stabilit prin hotărâre"],
          ["simulare", "Simulez doar formula pentru infracțiuni concurente"],
        ]}
        value={mod}
        onChange={(value) => {
          setMod(value);
          calc.schimba();
        }}
        eroare={calc.erori.mod}
        coloana
      />
      {randuri.map((item, index) => (
        <Durata
          key={item.id}
          legend={`Pedeapsa ${index + 1}`}
          ani={item.ani}
          luni={item.luni}
          onAni={(ani) => schimba(item.id, { ani })}
          onLuni={(luni) => schimba(item.id, { luni })}
          eroare={calc.erori[`rand-${item.id}`]}
        >
          {randuri.length > 2 && (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              aria-label={`Elimină pedeapsa ${index + 1}`}
              onClick={() => {
                setRanduri((current) => current.filter((other) => other.id !== item.id));
                calc.schimba();
              }}
            >
              Elimină
            </Button>
          )}
        </Durata>
      ))}
      {randuri.length < 100 && (
        <div>
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => {
              setRanduri((current) => [...current, rand(Math.max(...current.map((item) => item.id)) + 1)]);
              calc.schimba();
            }}
          >
            Adaugă o pedeapsă
          </Button>
        </div>
      )}
    </CalculatorShell>
  );
}

/* Prescripția executării */
export function CalculatorPrescriptie() {
  const gol = { tip: "" as "" | "amenda" | "inchisoare", ani: "", luni: "", data: "" };
  const [v, setV] = useState(gol);
  const calc = useCalculator("prescriptie", v.tip);
  const set = (patch: Partial<typeof gol>) => {
    setV((current) => ({ ...current, ...patch }));
    calc.schimba();
  };
  const verifica = (simplu: boolean): Verificare => {
    if (!v.tip) return { erori: { tip: "Alege pedeapsa din hotărâre." } };
    const erori: Erori = {};
    const luni = v.tip === "amenda" ? undefined : durata(v.ani, v.luni);
    if (luni === null) erori.durata = DURATA;
    const eroareData = verificaData(v.data);
    if (eroareData) erori.data = eroareData;
    if (Object.keys(erori).length > 0) return { erori };
    if (luni && luni > 360) return { motive: [PESTE_30] };
    if (v.data < "2014-02-01") return stop("veche", PREA_VECHE, "hotărârea și dovada rămânerii definitive");
    const r = prescriptie({ tip: v.tip, luni: luni ?? undefined, start: v.data, simplu });
    if (oprit(r)) return stop("manual", r.motiv, "dovada rămânerii definitive");
    const operatie =
      v.tip === "amenda"
        ? "3 ani, termenul prevăzut pentru amendă"
        : luni! > 180
          ? "20 de ani, termenul pentru închisoarea mai mare de 15 ani"
          : `5 ani + ${durataText(luni!)}${60 + luni! > 180 ? ", limitat la 15 ani" : ""}`;
    return {
      rezultat: (
        <>
          <dl className="space-y-3">
            <Rand label="Data rămânerii definitive">{dataCifre(v.data)}</Rand>
            <Rand label="Operația">{operatie}</Rand>
            <Rand label="Durata de bază">{durataText(r.luni)}</Rand>
            <Rand label="Reper calendaristic teoretic" principal>
              {dataCifre(r.reper)}
            </Rand>
          </dl>
          <p className="text-muted-foreground">
            {ZI} Ipoteze: executarea nu a început și nu există nicio întrerupere, suspendare sau modificare. Temei: art. 162 Cod penal.
          </p>
        </>
      ),
    };
  };
  return (
    <div className="space-y-4">
      <CalculatorShell
        nume="Calculator pentru prescripția executării pedepsei"
        calc={calc}
        onCalculeaza={() => calc.calculeaza(verifica)}
        onReset={() => setV(gol)}
        stopExtra={
          <p className="mt-3">
            Poți consulta{" "}
            <a href="#termene-generale" className="text-primary underline underline-offset-2">
              termenele generale din pagină
            </a>
            .
          </p>
        }
      >
        <Alegere
          legend="Pedeapsa din hotărârea definitivă"
          optiuni={[
            ["amenda", "Amendă penală"],
            ["inchisoare", "Închisoare cu executare"],
          ]}
          value={v.tip}
          onChange={(tip) => set({ tip })}
          eroare={calc.erori.tip}
          coloana
        />
        {v.tip === "inchisoare" && (
          <Durata legend="Durata de executat" ani={v.ani} luni={v.luni} onAni={(ani) => set({ ani })} onLuni={(luni) => set({ luni })} eroare={calc.erori.durata} />
        )}
        {v.tip && (
          <Camp
            label="Data rămânerii definitive"
            type="date"
            value={v.data}
            max={aziBucuresti()}
            eroare={calc.erori.data}
            onChange={(event) => set({ data: event.target.value })}
            className="max-w-xs"
          />
        )}
      </CalculatorShell>
      <p className="text-sm font-medium">Acest rezultat nu confirmă prescripția, anularea mandatului sau posibilitatea de a călători fără risc.</p>
    </div>
  );
}

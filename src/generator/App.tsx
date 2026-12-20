/**
 * Online complaint form. It runs alone inside a sandboxed frame: no network,
 * no storage, no analytics. The state lives only in memory and is wiped on
 * reset, when the page is left and when it is restored from the bfcache.
 * The page around it only learns the frame height, whether the reader is
 * typing and which page anchor to scroll to.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  INFO_REQUEST_SENTENCE,
  PRIOR_SENTENCE,
  composeComplaint,
  emptyForm,
  fromText,
  styleOf,
  toText,
  type ComplaintForm,
} from "@/lib/plangeri/compose";
import { GENERAL_KEY, isSituation, situations } from "@/lib/plangeri/situations";
import { buildDocx, buildPdf, download } from "./export";

const STEPS = ["Ce s-a întâmplat?", "Cui îi adresezi plângerea?", "Când și unde?", "Descrie faptele", "Ce dovezi există?", "Verifică și descarcă"];
const tell = (message: Record<string, unknown>) => window.parent?.postMessage(message, "*");
const initialKey = () => {
  const key = decodeURIComponent(window.location.hash.slice(1));
  return isSituation(key) ? key : GENERAL_KEY;
};

type TextKey = { [K in keyof ComplaintForm]: ComplaintForm[K] extends string ? K : never }[keyof ComplaintForm];
type FlagKey = { [K in keyof ComplaintForm]: ComplaintForm[K] extends boolean ? K : never }[keyof ComplaintForm];
type Pending = { message: string; confirm: string; run: () => void } | null;

export default function App() {
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState(initialKey);
  const [form, setForm] = useState<ComplaintForm>(emptyForm);
  // Manual edits of the preview; null while the preview follows the answers.
  const [manual, setManual] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState<Pending>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [exportError, setExportError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const manualRef = useRef(manual);
  manualRef.current = manual;

  const situation = situations.find((item) => item.key === kind) ?? situations[0];
  const generated = useMemo(() => toText(composeComplaint(form)), [form]);
  const text = manual ?? generated;

  const reset = useCallback(() => {
    setStep(0);
    setKind(GENERAL_KEY);
    setForm(emptyForm());
    setManual(null);
    setEditing(false);
    setPending(null);
    setErrors({});
    setExportError(false);
    setStatus("");
  }, []);

  // Frame <-> page: height, typing state, situation picked next to a model.
  useEffect(() => {
    // The body height, not scrollHeight: the latter never drops below the frame itself.
    const report = () => tell({ type: "plg-height", value: Math.ceil(document.body.getBoundingClientRect().height) });
    const observer = new ResizeObserver(report);
    observer.observe(document.body);
    report();
    tell({ type: "plg-ready" });
    const onFocusIn = () => tell({ type: "plg-active", value: true });
    const onFocusOut = () => tell({ type: "plg-active", value: false });
    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      const data = event.data as { type?: unknown; key?: unknown };
      if (data?.type !== "plg-select" || !isSituation(data.key)) return;
      const key = data.key;
      const apply = () => {
        setManual(null);
        setEditing(false);
        setKind(key);
        setStep(0);
        setPending(null);
      };
      if (manualRef.current !== null)
        setPending({ message: "Ai modificat manual textul documentului. Dacă schimbi situația, modificările manuale se pierd. Răspunsurile din formular rămân.", confirm: "Schimbă situația", run: apply });
      else apply();
    };
    // Leaving the page or coming back from the bfcache always ends with an empty form.
    const onPageShow = (event: PageTransitionEvent) => event.persisted && reset();
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("message", onMessage);
    window.addEventListener("pagehide", reset);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("message", onMessage);
      window.removeEventListener("pagehide", reset);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [reset]);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [step]);

  const set = <K extends keyof ComplaintForm>(key: K, value: ComplaintForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] ? { ...current, [key]: "" } : current));
  };

  const validate = () => {
    const found: Record<string, string> = {};
    if (step === 1 && !form.personalOffline && form.cnp.trim() && !/^\d{13}$/.test(form.cnp.trim())) found.cnp = "CNP-ul are 13 cifre. Poți lăsa câmpul gol și îl completezi pe hârtie.";
    if (step === 3 && !form.descriere.trim()) found.descriere = "Descrie pe scurt ce s-a întâmplat, cu cuvintele tale.";
    setErrors(found);
    return !Object.keys(found).length;
  };
  const next = () => validate() && setStep((value) => Math.min(value + 1, STEPS.length - 1));
  const back = () => {
    const go = () => {
      setManual(null);
      setEditing(false);
      setPending(null);
      setStep((value) => Math.max(value - 1, 0));
    };
    if (step === STEPS.length - 1 && manual !== null)
      setPending({ message: "Ai modificat manual textul documentului. Dacă te întorci la întrebări, modificările manuale se pierd.", confirm: "Renunț la modificări", run: go });
    else go();
  };

  const run = async (format: "docx" | "pdf") => {
    setBusy(true);
    setExportError(false);
    setStatus("");
    try {
      const paragraphs = fromText(text);
      const blob = format === "docx" ? await buildDocx(paragraphs) : await buildPdf(paragraphs);
      download(blob, `plangere.${format}`);
      setStatus(format === "docx" ? "Fișierul Word a fost pregătit pentru descărcare." : "Fișierul PDF a fost pregătit pentru descărcare.");
    } catch {
      // No details are logged: the text of the complaint must stay in this frame.
      setExportError(true);
    } finally {
      setBusy(false);
    }
  };

  const textField = (key: TextKey, label: string, options: { hint?: string; area?: boolean; numeric?: boolean; rows?: number } = {}) => {
    const id = `f-${key}`;
    const common = {
      id,
      value: form[key],
      autoComplete: "off",
      autoCorrect: "off",
      autoCapitalize: "off",
      spellCheck: false,
      "aria-invalid": errors[key] ? true : undefined,
      "aria-describedby": [options.hint && `${id}-hint`, errors[key] && `${id}-error`].filter(Boolean).join(" ") || undefined,
    };
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        {options.hint && (
          <p className="hint" id={`${id}-hint`}>
            {options.hint}
          </p>
        )}
        {options.area ? (
          <textarea {...common} rows={options.rows ?? 5} onChange={(event) => set(key, event.target.value)} />
        ) : (
          <input
            {...common}
            type="text"
            inputMode={options.numeric ? "numeric" : undefined}
            maxLength={options.numeric ? 13 : undefined}
            onChange={(event) => set(key, options.numeric ? event.target.value.replace(/\D/g, "") : event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
          />
        )}
        {errors[key] && (
          <p className="error" id={`${id}-error`} role="alert">
            {errors[key]}
          </p>
        )}
      </div>
    );
  };
  const flag = (key: FlagKey, label: ReactNode) => (
    <label className="check" htmlFor={`f-${key}`}>
      <input id={`f-${key}`} type="checkbox" checked={form[key]} onChange={(event) => set(key, event.target.checked)} />
      <span>{label}</span>
    </label>
  );

  const body = [
    // 1
    <>
      <div className="warn">
        Dacă ești în pericol imediat, sună la <strong>112</strong>. Poți completa documentul după ce ești în siguranță.
      </div>
      <div className="field">
        <label htmlFor="f-kind">Alege situația cea mai apropiată</label>
        <p className="hint" id="f-kind-hint">
          Alegerea schimbă doar întrebările ajutătoare. Formularul nu stabilește încadrarea juridică a faptei.
        </p>
        <select id="f-kind" value={kind} aria-describedby="f-kind-hint" onChange={(event) => setKind(event.target.value)}>
          {situations.map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      {kind === "frauda-bancara" && (
        <div className="warn">Contactează imediat banca printr-un canal oficial și cere securizarea contului. Notează referința sesizării bancare.</div>
      )}
      <p className="note">
        Nu scrie niciodată în formular PIN-uri, parole, coduri de autentificare sau date complete de card. Formularul nu primește
        fișiere: probele le anexezi tu, la depunere.
      </p>
      <p className="note">
        Pentru unele fapte legea cere plângere prealabilă, cu termen de 3 luni.{" "}
        <a href="/blog/plangere-prealabila" target="_blank" rel="noopener">
          Vezi ghidul despre plângerea prealabilă (se deschide într-o filă nouă)
        </a>
        .
      </p>
    </>,
    // 2
    <>
      {textField("destinatar", "Unitatea de poliție sau parchetul", { hint: "De exemplu: Secția 5 Poliție București sau Parchetul de pe lângă Judecătoria Sectorului 1." })}
      {flag("destinatarUlterior", "Completez ulterior destinatarul")}
      {flag("personalOffline", "Voi completa datele personale de mână, după tipărire")}
      {form.personalOffline ? (
        <p className="note">
          Numele, CNP-ul, domiciliul și datele de contact rămân în document ca rubrici libere. Un câmp lăsat liber în proiect nu
          înseamnă că poate lipsi din actul final: plângerea pe care o depui trebuie să cuprindă datele tale de identificare.
        </p>
      ) : (
        <>
          <p className="note">
            Datele rămân doar în această pagină cât timp completezi. Rubricile pe care le lași goale apar în document ca spații de
            completat, iar actul final trebuie să le cuprindă.
          </p>
          {textField("nume", "Nume și prenume")}
          {textField("cnp", "CNP (opțional)", { numeric: true, hint: "CNP-ul trebuie să conțină 13 cifre. Acesta nu este verificat în baze de date externe." })}
          {textField("domiciliu", "Domiciliu")}
          {textField("adresaRaspuns", "Adresă pentru răspuns")}
          {textField("contact", "Telefon sau e-mail (opțional)")}
        </>
      )}
    </>,
    // 3
    <>
      {textField("moment", "Când s-a întâmplat", { hint: "Data, ora sau un interval aproximativ, cu cuvintele tale." })}
      {textField("dataAflarii", "Când ai aflat despre faptă")}
      {textField("loc", "Unde s-a întâmplat")}
      {textField("cumAflat", "Cum ai aflat")}
      {flag("autorNecunoscut", "Autor necunoscut")}
      {!form.autorNecunoscut && (
        <>
          {textField("autor", "Ce știi despre autor", { hint: "Nume, cont, număr de telefon sau alte date cunoscute. Nu prezenta o presupunere ca pe o certitudine." })}
          {textField("relatie", "Relația ta cu această persoană (opțional)")}
        </>
      )}
    </>,
    // 4
    <>
      {textField("descriere", "Descrierea faptelor", { area: true, rows: 9, hint: situation.facts })}
      {textField("urmari", "Urmări", { area: true, hint: situation.consequences })}
      {textField("prejudiciu", "Prejudiciu, dacă îl cunoști (opțional)")}
      <p className="note">Indicațiile de mai sus te ajută să completezi formularul. În document va fi inclus doar textul introdus de tine în această rubrică.</p>
    </>,
    // 5
    <>
      {flag("faraProbe", "Nu cunosc momentan probe pe care să le pot indica")}
      {!form.faraProbe && (
        <>
          {textField("probe", "Probe pe care le ai", { area: true, rows: 4, hint: "Înscrisuri, mesaje, fotografii. Nu se încarcă fișiere aici." })}
          {textField("martori", "Martori și date de contact cunoscute", { area: true, rows: 3 })}
          {textField("inregistrari", "Unde pot fi găsite înregistrări", { area: true, rows: 3, hint: "Adresa la care se află camera de supraveghere, direcția în care este orientată și intervalul orar relevant." })}
          {textField("anexe", "Anexele pe care le vei depune", { area: true, rows: 3, hint: "Sunt trecute în document doar anexele pe care le enumeri." })}
        </>
      )}
      {textField("verificari", "Verificări pe care le soliciți (opțional)", { area: true, rows: 3 })}
    </>,
    // 6
    <>
      <div className="note">
        <p>Formula din model care exprimă și voința de a depune plângere prealabilă este:</p>
        <p>
          <strong>{PRIOR_SENTENCE}</strong>
        </p>
        {flag("intentiePrealabila", "Confirm că vreau ca documentul să includă această declarație.")}
        {flag("cerereInformare", <>Adaugă și cererea de informare: „{INFO_REQUEST_SENTENCE}”</>)}
      </div>
      {!form.intentiePrealabila && (
        <div className="warn" role="status">
          Documentul nu include declarația privind plângerea prealabilă. Pentru fapte care cer plângere prealabilă, documentul poate
          fi insuficient.
        </div>
      )}
      {manual !== null && (form.intentiePrealabila || form.cerereInformare) && !text.includes(PRIOR_SENTENCE) && form.intentiePrealabila && (
        <div className="warn" role="status">
          Textul modificat manual nu mai conține declarația privind plângerea prealabilă.
        </div>
      )}
      {editing ? (
        <div className="field">
          <label htmlFor="f-preview">Textul documentului</label>
          <p className="hint" id="f-preview-hint">
            Paragrafele sunt separate printr-un rând gol. Data și semnătura rămân de completat pe document.
          </p>
          <textarea id="f-preview" className="preview" aria-describedby="f-preview-hint" value={text} spellCheck={false} autoComplete="off" onChange={(event) => setManual(event.target.value)} />
        </div>
      ) : (
        <div className="preview-box" aria-label="Previzualizarea documentului">
          {fromText(text).map((paragraph, index) => {
            const style = styleOf(paragraph, index);
            return (
              <p key={index} className={style === "title" || style === "heading" ? style : undefined}>
                {paragraph}
              </p>
            );
          })}
        </div>
      )}
      <p className="note">
        Documentul nu a fost trimis. Completează rubricile rămase, verifică termenul, semnează și depune plângerea la autoritatea
        competentă.{" "}
        <a
          href="/blog/plangere-penala"
          target="_blank"
          rel="noopener"
        >
          Vezi cum îl poți trimite electronic
        </a>
        .
      </p>
      {exportError && (
        <div className="warn" role="alert">
          Documentul nu a putut fi generat pe acest dispozitiv. Datele tale au rămas în pagină și poți încerca din nou. Poți descărca și
          modelul necompletat:{" "}
          <a href={`/documente/plangeri/${kind}.docx`} target="_blank" rel="noopener">
            model Word
          </a>{" "}
          sau{" "}
          <a href={`/documente/plangeri/${kind}.pdf`} target="_blank" rel="noopener">
            model PDF
          </a>
          .
        </div>
      )}
      <p className="sr" role="status">
        {status}
      </p>
    </>,
  ];

  const last = step === STEPS.length - 1;
  return (
    <main>
      <p className="step">
        Pasul {step + 1} din {STEPS.length}
      </p>
      <h2 ref={heading} tabIndex={-1}>
        {STEPS[step]}
      </h2>
      <div style={{ marginTop: 16 }}>{body[step]}</div>
      {pending && (
        <div className="warn" role="alertdialog" aria-label="Confirmare">
          <p>{pending.message}</p>
          <div className="row" style={{ marginTop: 0 }}>
            <button type="button" onClick={pending.run}>
              {pending.confirm}
            </button>
            <button type="button" onClick={() => setPending(null)}>
              Rămân aici
            </button>
          </div>
        </div>
      )}
      <div className="row">
        {step > 0 && (
          <button type="button" onClick={back}>
            Înapoi
          </button>
        )}
        {!last && (
          <button type="button" className="primary" onClick={next}>
            Continuă
          </button>
        )}
        {last && (
          <>
            <button type="button" onClick={() => (editing ? setEditing(false) : (setManual(text), setEditing(true)))}>
              {editing ? "Închide editarea" : "Modifică"}
            </button>
            <button type="button" className="download" disabled={busy} onClick={() => run("docx")}>
              Descarcă Word
            </button>
            <button type="button" className="download" disabled={busy} onClick={() => run("pdf")}>
              Descarcă PDF
            </button>
          </>
        )}
        <button
          type="button"
          onClick={() => setPending({ message: "Ștergi toate răspunsurile și textul documentului din această pagină? Fișierele pe care le-ai descărcat deja rămân pe dispozitivul tău.", confirm: "Șterge datele", run: reset })}
        >
          Șterge datele
        </button>
      </div>
    </main>
  );
}
